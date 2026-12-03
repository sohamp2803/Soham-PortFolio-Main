' Portfolio Frontend auto-start (hidden)
Set WshShell = CreateObject("WScript.Shell")
WshShell.CurrentDirectory = "C:\Users\KING\Downloads\soham-portfolio-react\soham-portfolio-react"
WshShell.Run "cmd /c node node_modules\vite\bin\vite.js > frontend.log 2>&1", 0, False
