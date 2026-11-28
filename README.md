# Alter Pictures 홈페이지

예전 alterpictures.co.kr(2025-04-04 저장본) 화면을 그대로 옮긴 정적 사이트입니다. 깃허브 페이지에 그대로 올릴 수 있습니다.

- `index.html` — 화면 전체(문구·메뉴·문의 양식)
- `css/style.css` — 모양
- `js/main.js` — 슬라이드, 메뉴, 영상 크게 보기, 견적 문의
- `assets/img/` — 이미지(첫 화면 5장, 분야별 작품 슬라이드, 영상 썸네일, 로고)
- `_원본자료/` — 옮기기 전 원본 HTML과 화면 캡처(사이트에는 쓰이지 않음, 올릴 때 제외)

## 견적 문의 받는 곳
`js/main.js` 맨 위 `FORM_ENDPOINT`가 비어 있으면 방문자의 메일 프로그램이 열려 alterpictures@naver.com 으로 보내게 됩니다.
문의 양식 서비스 주소를 넣으면 사이트 안에서 바로 접수됩니다.

## 내 컴퓨터에서 보기
이 폴더에서 `python3 -m http.server 8766` 실행 후 http://127.0.0.1:8766 접속.
