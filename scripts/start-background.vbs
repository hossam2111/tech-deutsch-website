Dim shell, nodePath, scriptPath, cmd, exitCode
Set shell = CreateObject("WScript.Shell")
shell.CurrentDirectory = "J:\Tech Deutsch\website"
nodePath = "C:\Program Files\nodejs\node.exe"
scriptPath = "J:\Tech Deutsch\website\scripts\serve.mjs"
cmd = """" & nodePath & """ """ & scriptPath & """"
exitCode = shell.Run(cmd, 0, True)
WScript.Quit exitCode
