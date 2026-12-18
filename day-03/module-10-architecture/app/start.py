# Starts every service, each in its own process, and stops them all on Ctrl-C.
# Run from the module folder: uv run python app/start.py

import socket
import subprocess
import sys
import time
from pathlib import Path

APP = Path(__file__).parent
SERVICES = {"purchasing": 8001, "invoices": 8002, "extraction": 8003, "disputes": 8004, "bff": 8000}


def listening(port):
    with socket.socket() as sock:
        return sock.connect_ex(("127.0.0.1", port)) == 0


processes = [subprocess.Popen([sys.executable, str(APP / name / "main.py")]) for name in SERVICES]

# Some take a few seconds to start: wait for them all, so nothing calls a service that isn't there yet.
while not all(listening(port) for port in SERVICES.values()):
    time.sleep(0.2)
for name, port in SERVICES.items():
    print(f"{name:>11}: http://127.0.0.1:{port}/docs", flush=True)
print("\nThe inbox: http://127.0.0.1:8000", flush=True)

try:
    for process in processes:
        process.wait()
except KeyboardInterrupt:
    for process in processes:
        process.terminate()
