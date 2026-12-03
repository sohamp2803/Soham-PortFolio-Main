' Portfolio Backend auto-start (hidden)
Set WshShell = CreateObject("WScript.Shell")
WshShell.CurrentDirectory = "C:\Users\KING\Downloads\soham-portfolio-react\backend"
WshShell.Run "cmd /c node server.js > backend.log 2>&1", 0, False
