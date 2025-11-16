#!/bin/bash
# WaveMaster Pro Ultimate - 로컬 서버 시작 스크립트

echo "🚀 WaveMaster Pro Ultimate 서버를 시작합니다..."
echo ""
echo "서버 주소: http://localhost:8000"
echo "종료하려면 Ctrl+C를 누르세요"
echo ""
echo "----------------------------------------"
echo ""

# Python 3가 설치되어 있는지 확인
if command -v python3 &> /dev/null
then
    python3 -m http.server 8000
elif command -v python &> /dev/null
then
    python -m http.server 8000
else
    echo "❌ Python이 설치되어 있지 않습니다."
    echo ""
    echo "대안: index.html 파일을 브라우저에서 직접 여세요"
    echo "파일 위치: $(pwd)/index.html"
fi
