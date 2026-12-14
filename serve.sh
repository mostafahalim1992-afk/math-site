#!/usr/bin/env bash
# تشغيل الموقع على جهازك للمعاينة:  bash serve.sh  ثم افتح http://localhost:8080
cd "$(dirname "$0")" && python3 -m http.server 8080
