"""Deploy Thư Viện Cà Phê lên DNCloud CP-2 (thuviencaphe.com).

Cách dùng:
    # 1. Deploy toàn bộ static export `web/out/` ở chế độ STAGING (mặc định, giữ noindex):
    python scripts/deploy.py

    # 2. Deploy toàn bộ static export `web/out/` ở chế độ PRODUCTION (bật index):
    #    (Yêu cầu đã build với NEXT_PUBLIC_SITE_INDEXABLE=true và pass `npm run seo:check:prod`)
    python scripts/deploy.py --mode production

    # 3. Deploy 1 file HTML thử nghiệm đơn lẻ (chế độ cũ):
    python scripts/deploy.py --single-file prototype/atlas.html

Cấu hình FTP nằm trong scripts/deploy-config.json (đã gitignore).
"""
import argparse
import ftplib
import json
import os
import posixpath
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONFIG_PATH = os.path.join(ROOT, "scripts", "deploy-config.json")
OUT_DIR = os.path.join(ROOT, "web", "out")
STAGING_HTACCESS = os.path.join(ROOT, "scripts", "staging.htaccess")
PRODUCTION_HTACCESS = os.path.join(ROOT, "scripts", "production.htaccess")


def load_config():
    if not os.path.exists(CONFIG_PATH):
        sys.exit("Thiếu scripts/deploy-config.json (xem scripts/deploy-config.example.json).")
    with open(CONFIG_PATH, encoding="utf-8") as f:
        return json.load(f)


def ensure_remote_dir(ftp: ftplib.FTP, remote_dir: str, created_cache: set[str]):
    if remote_dir in created_cache or remote_dir in ("", "/"):
        return
    parts = [p for p in remote_dir.split("/") if p]
    current = ""
    for part in parts:
        current = f"{current}/{part}"
        if current in created_cache:
            continue
        try:
            ftp.mkd(current)
        except ftplib.error_perm:
            pass
        created_cache.add(current)


def upload_directory(ftp: ftplib.FTP, local_dir: str, remote_root: str):
    created_cache: set[str] = set()
    file_count = 0
    total_bytes = 0

    for dirpath, _, filenames in os.walk(local_dir):
        rel_dir = os.path.relpath(dirpath, local_dir).replace("\\", "/")
        remote_dir = remote_root if rel_dir == "." else posixpath.join(remote_root, rel_dir)
        ensure_remote_dir(ftp, remote_dir, created_cache)

        for filename in sorted(filenames):
            local_file = os.path.join(dirpath, filename)
            remote_file = posixpath.join(remote_dir, filename)
            size = os.path.getsize(local_file)
            with open(local_file, "rb") as f:
                ftp.storbinary(f"STOR {remote_file}", f)
            file_count += 1
            total_bytes += size

    return file_count, total_bytes


def verify_mode_safety(mode: str, source_dir: str):
    robots_file = os.path.join(source_dir, "robots.txt")
    if not os.path.isfile(robots_file):
        sys.exit(f"Thiếu {robots_file}. Hãy chạy `npm run build` trong thư mục web/ trước.")

    with open(robots_file, encoding="utf-8") as f:
        robots_txt = f.read()

    blocks_all = any(line.strip() == "Disallow: /" for line in robots_txt.splitlines())
    if mode == "production" and blocks_all:
        sys.exit(
            "CHẶN AN TOÀN: Chế độ production nhưng out/robots.txt vẫn đang `Disallow: /`.\n"
            "Hãy build lại với NEXT_PUBLIC_SITE_INDEXABLE=true và chạy `npm run seo:check:prod`."
        )
    if mode == "production" and os.path.isdir(os.path.join(source_dir, "mau-2")):
        sys.exit(
            "CHẶN AN TOÀN: Phát hiện thư mục thử nghiệm `out/mau-2/`.\n"
            "Hãy gỡ `web/src/app/mau-2/` trước khi deploy production."
        )


def main():
    parser = argparse.ArgumentParser(description="Deploy Thư Viện Cà Phê qua FTP.")
    parser.add_argument(
        "--mode",
        choices=["staging", "production"],
        default="staging",
        help="staging (mặc định, giữ noindex) hoặc production (bật index + cache + security headers).",
    )
    parser.add_argument(
        "--single-file",
        help="Upload 1 file HTML đơn lẻ lên index.html (luôn dùng staging.htaccess).",
    )
    args = parser.parse_args()

    cfg = load_config()
    remote_root = cfg["ftp_root"].rstrip("/")

    if args.single_file:
        source = os.path.abspath(args.single_file)
        if not os.path.isfile(source):
            sys.exit(f"Không tìm thấy file nguồn: {source}")
        size_kb = os.path.getsize(source) / 1024
        print(f"Upload {source} ({size_kb:.0f} KiB) -> {cfg['ftp_host']}:{remote_root}/index.html")
        with ftplib.FTP(cfg["ftp_host"], timeout=120) as ftp:
            ftp.login(cfg["ftp_user"], cfg["ftp_pass"])
            ftp.set_pasv(True)
            with open(source, "rb") as f:
                ftp.storbinary(f"STOR {remote_root}/index.html", f)
            with open(STAGING_HTACCESS, "rb") as f:
                ftp.storbinary(f"STOR {remote_root}/.htaccess", f)
        print(f"Xong (staging single-file). Mở {cfg['site_url']} để kiểm tra.")
        return

    if not os.path.isdir(OUT_DIR):
        sys.exit(f"Không tìm thấy {OUT_DIR}. Hãy chạy `npm run build` trong web/ trước.")

    verify_mode_safety(args.mode, OUT_DIR)
    htaccess_path = PRODUCTION_HTACCESS if args.mode == "production" else STAGING_HTACCESS

    print(f"Deploy web/out -> {cfg['ftp_host']}:{remote_root} [mode={args.mode}]")
    with ftplib.FTP(cfg["ftp_host"], timeout=120) as ftp:
        ftp.login(cfg["ftp_user"], cfg["ftp_pass"])
        ftp.set_pasv(True)
        count, total_bytes = upload_directory(ftp, OUT_DIR, remote_root)
        with open(htaccess_path, "rb") as f:
            ftp.storbinary(f"STOR {remote_root}/.htaccess", f)

    print(
        f"Xong! Đã upload {count} tệp ({total_bytes / 1024:.0f} KiB) "
        f"+ {os.path.basename(htaccess_path)} -> .htaccess."
    )
    print(f"Mở {cfg['site_url']} để kiểm tra.")


if __name__ == "__main__":
    main()
