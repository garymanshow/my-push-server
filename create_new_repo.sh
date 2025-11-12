#!/bin/sh
# ------------------------------------------------------
# Создание репозитория для проекта my-push-server
# ------------------------------------------------------

cd ~/Project/my-push-server
#echo "# my-push-server" >> README.md
git init
git add .
git commit -m "first commit"
git branch -M main
# отправка с использованием SSH key ~/.ssh/id_ed25519.pub
git remote set-url origin git@github.com:garymanshow/my-push-server.git
#git remote add origin https://github.com/garymanshow/my-push-server.git
git push -u origin main