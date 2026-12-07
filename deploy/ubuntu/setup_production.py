#!/usr/bin/env python3
"""Prepare an Ubuntu MRTECHLMS host without importing development fixtures."""

from __future__ import annotations

import getpass
import os
import re
import secrets
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parents[2]
DOMAIN = "medhaxl.com"
DB_NAME = "mrtechlms"
APP_DB_USER = "mrtechlms_app"
KNOWN_DEMO_EMAILS = (
    "admin@lms.com",
    "student@lms.com",
    "trainer@lms.com",
    "manager@lms.com",
    "priya@lms.com",
    "james@lms.com",
    "aisha@lms.com",
    "carlos@lms.com",
    "superadmin@mrtechlms.com",
)


def run(command: list[str], *, env: dict[str, str] | None = None, input_text: str | None = None) -> None:
    print("+", " ".join(command))
    subprocess.run(command, cwd=PROJECT_ROOT, env=env, input=input_text, text=True, check=True)


def parse_env(path: Path) -> dict[str, str]:
    values: dict[str, str] = {}
    if not path.exists():
        return values
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        match = re.match(r"^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$", raw_line)
        if not match:
            continue
        value = match.group(2)
        if len(value) >= 2 and value[0] == value[-1] and value[0] in "\"'":
            value = value[1:-1]
        values[match.group(1)] = value
    return values


def write_env(path: Path, updates: dict[str, str]) -> None:
    original = path.read_text(encoding="utf-8").splitlines() if path.exists() else []
    written: set[str] = set()
    output: list[str] = []
    for line in original:
        match = re.match(r"^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=", line)
        if not match or match.group(1) not in updates:
            output.append(line)
            continue
        key = match.group(1)
        if key not in written:
            output.append(f"{key}={updates[key]}")
            written.add(key)
    for key, value in updates.items():
        if key not in written:
            output.append(f"{key}={value}")
    temp_path = path.with_suffix(path.suffix + ".new")
    temp_path.write_text("\n".join(output).rstrip() + "\n", encoding="utf-8")
    temp_path.chmod(0o600)
    temp_path.replace(path)
    path.chmod(0o600)


def mysql_as_admin(sql: str, db_admin: str, db_password: str) -> None:
    mysql = shutil.which("mysql")
    if not mysql:
        raise RuntimeError("MySQL client was not found. Install mysql-client and rerun this script.")
    if not re.fullmatch(r"[A-Za-z0-9_.-]+", db_admin):
        raise RuntimeError("MySQL administrator name contains unsupported characters.")
    if "\n" in db_password or "\r" in db_password:
        raise RuntimeError("Newlines are not supported in the MySQL administrator password.")

    # mysql reads this 0600 temporary file; the password is not put in argv or logs.
    escaped_password = db_password.replace("\\", "\\\\").replace('"', '\\"')
    with tempfile.NamedTemporaryFile("w", encoding="utf-8", prefix=".mrtechlms-mysql-", delete=False) as handle:
        credentials_path = Path(handle.name)
        handle.write(f'[client]\nuser={db_admin}\npassword="{escaped_password}"\n')
    credentials_path.chmod(0o600)
    try:
        subprocess.run(
            [mysql, f"--defaults-extra-file={credentials_path}", "--batch", "--skip-column-names"],
            cwd=PROJECT_ROOT,
            input=sql,
            text=True,
            check=True,
        )
    finally:
        credentials_path.unlink(missing_ok=True)


def mysql_literal(value: str) -> str:
    return "'" + value.replace("\\", "\\\\").replace("'", "''") + "'"


def mysql_identifier(value: str) -> str:
    if not re.fullmatch(r"[A-Za-z0-9_]+", value):
        raise RuntimeError("Unsafe MySQL identifier.")
    return f"`{value}`"


def install_schema_without_fixtures(db_admin: str, admin_password: str) -> None:
    sql_file = PROJECT_ROOT / "setup-database.sql"
    if not sql_file.exists():
        raise RuntimeError("setup-database.sql is missing from the project root.")
    content = sql_file.read_text(encoding="utf-8-sig")
    marker = "--   DUMMY DATA"
    if marker not in content:
        raise RuntimeError("Could not find the development-data boundary in setup-database.sql; refusing to import it.")
    schema_only = content.split(marker, 1)[0]
    mysql_as_admin(schema_only, db_admin, admin_password)


def configure_database(db_admin: str, admin_password: str, app_password: str) -> None:
    db = mysql_identifier(DB_NAME)
    app_user = mysql_literal(APP_DB_USER)
    app_host = mysql_literal("127.0.0.1")
    secret = mysql_literal(app_password)
    sql = f"""
CREATE DATABASE IF NOT EXISTS {db} CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
CREATE USER IF NOT EXISTS {app_user}@{app_host} IDENTIFIED BY {secret};
ALTER USER {app_user}@{app_host} IDENTIFIED BY {secret};
GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX, REFERENCES,
      CREATE TEMPORARY TABLES, LOCK TABLES ON {db}.* TO {app_user}@{app_host};
FLUSH PRIVILEGES;
"""
    mysql_as_admin(sql, db_admin, admin_password)


def create_systemd_service(project_root: Path, node_path: str) -> None:
    user = getpass.getuser()
    unit = f"""[Unit]
Description=MRTECHLMS application server
After=network-online.target mysql.service
Wants=network-online.target
RequiresMountsFor={project_root}

[Service]
Type=simple
User={user}
Group={user}
WorkingDirectory={project_root}
EnvironmentFile={project_root}/.env.production
Environment=NODE_OPTIONS=--max-old-space-size=1536
ExecStart={node_path} {project_root}/build/server.cjs
Restart=on-failure
RestartSec=5
UMask=0027
NoNewPrivileges=true
PrivateTmp=true
MemoryMax=2G
CPUQuota=180%

[Install]
WantedBy=multi-user.target
"""
    with tempfile.NamedTemporaryFile("w", encoding="utf-8", prefix="mrtechlms-", suffix=".service", delete=False) as handle:
        unit_path = Path(handle.name)
        handle.write(unit)
    try:
        run(["sudo", "install", "-m", "0644", str(unit_path), "/etc/systemd/system/mrtechlms.service"])
    finally:
        unit_path.unlink(missing_ok=True)
    run(["sudo", "systemctl", "daemon-reload"])
    run(["sudo", "systemctl", "enable", "--now", "mrtechlms"])


def main() -> int:
    if sys.platform != "linux":
        print("Run this script on the Ubuntu server, not on Windows.", file=sys.stderr)
        return 2
    if os.geteuid() == 0:
        print("Run as the normal project user; the script requests sudo only for systemd.", file=sys.stderr)
        return 2
    if not (PROJECT_ROOT / "package.json").exists():
        print("Run from a checkout containing package.json.", file=sys.stderr)
        return 2

    node = shutil.which("node")
    npm = shutil.which("npm")
    if not node or not npm or not shutil.which("mysql"):
        print("Install Node.js, npm, and the MySQL client before running this setup.", file=sys.stderr)
        return 2
    node_version = subprocess.check_output([node, "--version"], text=True).strip()
    major_match = re.match(r"v?(\d+)", node_version)
    if not major_match or int(major_match.group(1)) < 20:
        print(f"Node.js 20 or newer is required; found {node_version}.", file=sys.stderr)
        return 2

    env_path = PROJECT_ROOT / ".env.production"
    existing = parse_env(env_path)
    app_password = existing.get("DB_PASSWORD", "")
    if len(app_password) < 32 or existing.get("DB_USER") != APP_DB_USER:
        app_password = secrets.token_urlsafe(48)
    jwt_secret = existing.get("JWT_SECRET", "")
    if len(jwt_secret) < 64 or jwt_secret.startswith("REPLACE_"):
        jwt_secret = secrets.token_urlsafe(64)

    updates = {
        "NODE_ENV": "production",
        "PORT": "3000",
        "HOST": "127.0.0.1",
        "APP_URL": f"https://{DOMAIN}",
        "CORS_ORIGIN": f"https://{DOMAIN},https://www.{DOMAIN}",
        "DB_HOST": "127.0.0.1",
        "DB_PORT": "3306",
        "DB_USER": APP_DB_USER,
        "DB_PASSWORD": app_password,
        "DB_NAME": DB_NAME,
        "JWT_SECRET": jwt_secret,
        "STORAGE_LOCAL_ROOT": str(PROJECT_ROOT / "assets"),
        "EMAIL_ENABLED": "false",
        "EMAIL_PROVIDER": "mock",
    }

    print(f"Project: {PROJECT_ROOT}")
    print(f"Domain: {DOMAIN}")
    print(f"Node: {node_version}; single Node process with a 2 GiB memory cap")
    print("Database setup will create missing tables only, skip the SQL demo-data section, and preserve existing rows.")
    print("The application will listen only on 127.0.0.1; Cloudflare Tunnel will be the public entry point.")
    confirmation = input("Type SETUP to continue: ").strip()
    if confirmation != "SETUP":
        print("Cancelled; no changes made.")
        return 0

    db_admin = input("MySQL administrator username [root]: ").strip() or "root"
    admin_password = getpass.getpass("MySQL administrator password: ")
    print("Preparing database schema and local-only application credentials…")
    install_schema_without_fixtures(db_admin, admin_password)
    configure_database(db_admin, admin_password, app_password)
    write_env(env_path, updates)
    admin_password = ""

    production_env = os.environ.copy()
    production_env.update(updates)
    run([npm, "ci"], env=production_env)
    run([npm, "run", "build"], env=production_env)
    run([npm, "run", "migrate"], env=production_env)

    if not os.access(PROJECT_ROOT / "assets", os.W_OK):
        raise RuntimeError(f"The application user cannot write to {PROJECT_ROOT / 'assets'}.")
    create_systemd_service(PROJECT_ROOT, node)
    print("\nLocal deployment is running. Check it with:")
    print("  curl --fail http://127.0.0.1:3000/api/health")
    print("  sudo systemctl status mrtechlms --no-pager")
    print("\nBefore publishing a Cloudflare route, reset or suspend the development accounts in the imported database.")
    print("Create your real administrator with: set -a; source .env.production; set +a; npm run create-admin")
    print("Then add medhaxl.com → http://127.0.0.1:3000 as a Cloudflare Tunnel published application route.")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except subprocess.CalledProcessError as error:
        print(f"Setup command failed with exit code {error.returncode}; see the command output above.", file=sys.stderr)
        raise SystemExit(error.returncode or 1)
    except Exception as error:
        print(f"Setup stopped safely: {error}", file=sys.stderr)
        raise SystemExit(1)
