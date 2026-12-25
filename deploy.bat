@echo off
cd /d C:\Users\aoj75\my-blog
git add .
git commit -m "更新博客 %date% %time%"
git push
pause