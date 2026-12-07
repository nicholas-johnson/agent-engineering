# Starts every service, each in its own process, and stops them all on Ctrl-C.
# Run from the module folder: uv run python app/start.py

import subprocess
import sys
from pathlib import Path

APP = Path(__file__).parent
SERVICES = {"purchasing": 8001, "invoices": 8002}

processes = [subprocess.Popen([sys.executable, str(APP / name / "main.py")]) for name in SERVICES]
for name, port in SERVICES.items():
    print(f"{name:>11}: http://127.0.0.1:{port}/docs")

try:
    for process in processes:
        process.wait()
except KeyboardInterrupt:
    for process in processes:
        process.terminate()
