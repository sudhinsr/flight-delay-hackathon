import subprocess, time
api = subprocess.Popen(["python", "server/app.py"])
time.sleep(2)
frontend = subprocess.Popen(["python", "-m", "http.server", "5500", "--directory", "frontend"])
print("API on http://localhost:5000  |  Frontend on http://localhost:5500")
api.wait()
frontend.terminate()