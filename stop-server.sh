#!/bin/bash

PID=$(lsof -ti:3000)
if [ ! -z "$PID" ]; then
  kill -9 $PID
  echo "Процесс на порту 3000 завершён"
else
  echo "Порт 3000 свободен"
fi