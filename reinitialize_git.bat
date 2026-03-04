@echo off
rmdir /s /q .git
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/Pranav0931/Portfolio.git
git push -u origin main
