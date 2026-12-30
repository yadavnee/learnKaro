@echo off
echo 🚀 Initializing Git and Pushing to LearnKaro GitHub...

cd /d "%~dp0"

:: Initialize Git
git init

:: Add all files (respecting .gitignore)
git add .

:: Initial commit
git commit -m "Initial commit of LearnKaro platform"

:: Rename branch
git branch -M main

:: Add remote
git remote add origin https://github.com/yadavnee/learnKaro.git

:: Push
echo ⬆️ Pushing to GitHub...
git push -u origin main

echo.
echo ✅ Done! Your code is now on GitHub.
pause
