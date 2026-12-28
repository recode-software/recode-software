#!/usr/bin/env python3
"""Upload the built site (dist/) to the OVH web hosting over FTP.

Credentials come from an env file outside the repo (FTP_HOST, FTP_LOGIN, FTP_PASS), by default ~/.secrets/ovh.env, or the path in DEPLOY_ENV. A manifest with the SHA-256 of every uploaded file is kept in the hosting home directory (outside the web root), so each run uploads only new and changed files. Without a manifest the script reads the files on the server and compares them. Assets go first and HTML last, so a page never points at a file that is not there yet. Nothing is ever deleted: files on the server that are not in the build are only listed.

Usage: python3 scripts/deploy.py [--dry-run]   (build first: npm run build)
"""
import ftplib
import hashlib
import io
import json
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / 'dist'
REMOTE_ROOT = 'www/recode-software'
MANIFEST = '.deploy-manifest-recode-software.json'
ENV_FILE = Path(os.environ.get('DEPLOY_ENV', '~/.secrets/ovh.env')).expanduser()


def read_env(path: Path) -> dict:
    values = {}
    for line in path.read_text(encoding='utf-8').splitlines():
        if '=' in line and not line.lstrip().startswith('#'):
            key, value = line.removeprefix('export ').split('=', 1)
            values[key.strip()] = value.strip().strip('\'"')
    return values


def connect(env: dict) -> ftplib.FTP:
    # OVH shared hosting may refuse TLS, then this falls back to plain FTP
    try:
        ftp = ftplib.FTP_TLS(env['FTP_HOST'], timeout=60)
        ftp.login(env['FTP_LOGIN'], env['FTP_PASS'])
        ftp.prot_p()
        print('connected (FTPS)')
    except ftplib.all_errors:
        ftp = ftplib.FTP(env['FTP_HOST'], timeout=60)
        ftp.login(env['FTP_LOGIN'], env['FTP_PASS'])
        print('connected (FTP without TLS)')
    ftp.encoding = 'utf-8'
    ftp.voidcmd('TYPE I')
    return ftp


def read_remote(ftp: ftplib.FTP, path: str) -> bytes | None:
    buf = io.BytesIO()
    try:
        ftp.retrbinary(f'RETR {path}', buf.write)
    except ftplib.error_perm:
        return None
    return buf.getvalue()


def remote_sizes(ftp: ftplib.FTP, rel: str = '') -> dict:
    files = {}
    for name, facts in list(ftp.mlsd(f'{REMOTE_ROOT}/{rel}'.rstrip('/'))):
        if name in ('.', '..'):
            continue
        path = f'{rel}/{name}'.lstrip('/')
        if facts['type'] == 'dir':
            files.update(remote_sizes(ftp, path))
        else:
            files[path] = int(facts.get('size', -1))
    return files


def ensure_dirs(ftp: ftplib.FTP, rel: str, made: set) -> None:
    parts = rel.split('/')[:-1]
    for i in range(1, len(parts) + 1):
        d = f'{REMOTE_ROOT}/' + '/'.join(parts[:i])
        if d in made:
            continue
        try:
            ftp.mkd(d)
        except ftplib.error_perm:
            pass  # already exists
        made.add(d)


def main() -> None:
    dry = '--dry-run' in sys.argv
    if not (DIST / 'index.html').exists():
        sys.exit('dist/index.html is missing: run "npm run build" first')
    local = {p.relative_to(DIST).as_posix(): p.read_bytes() for p in sorted(DIST.rglob('*')) if p.is_file()}
    hashes = {p: hashlib.sha256(b).hexdigest() for p, b in local.items()}
    ftp = connect(read_env(ENV_FILE))
    sizes = remote_sizes(ftp)
    raw = read_remote(ftp, MANIFEST)
    if raw is None:
        print('no manifest on the server: comparing file contents')
        changed = [p for p, b in local.items() if sizes.get(p) != len(b) or read_remote(ftp, f'{REMOTE_ROOT}/{p}') != b]
    else:
        old = json.loads(raw)
        changed = [p for p, b in local.items() if old.get(p) != hashes[p] or sizes.get(p) != len(b)]

    # Assets first, HTML last, .htaccess at the very end
    changed.sort(key=lambda p: (p == '.htaccess', p.endswith('.html'), p))
    extra = sorted(p for p in sizes if p not in local)
    print(f'{len(changed)} to upload, {len(local) - len(changed)} unchanged, {len(extra)} only on the server (left alone)')
    if dry:
        for p in changed:
            print('  upload', p, '(new)' if p not in sizes else '')
        for p in extra:
            print('  only on the server', p)
        ftp.quit()
        return

    made: set = set()
    for i, rel in enumerate(changed, 1):
        ensure_dirs(ftp, rel, made)
        ftp.storbinary(f'STOR {REMOTE_ROOT}/{rel}', io.BytesIO(local[rel]))
        print(f'  [{i}/{len(changed)}] {rel}')
    ftp.storbinary(f'STOR {MANIFEST}', io.BytesIO(json.dumps(hashes, indent=0, sort_keys=True).encode('utf-8')))
    ftp.quit()
    print('done')


if __name__ == '__main__':
    main()
