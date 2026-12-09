<p align="center"><img src="icons/mascot.svg" alt="파킹 생각난다 대파 아이콘" width="140"></p>

<h1 align="center">파킹 생각난다 · Oh There</h1>

<p align="center"><b>주차한 곳, 3초면 생각난다.</b><br>
층·구역·번호를 세 번 눌러 저장하고, 나중에 큰 글씨로 바로 확인하는 무료 주차 위치 기억 웹앱</p>

<p align="center">🔗 <a href="https://oh-there-app.vercel.app">https://oh-there-app.vercel.app</a></p>

---

## ✨ 기능

- **3번 터치 저장** — 층 → 구역 → 번호. 큰 버튼과 숫자 키패드로 금방 끝나요. 모든 칸은 직접 입력도 돼요.
- **사진 인식(OCR)** — 기둥 표지판을 찍으면 기기 안에서 글자를 읽어 「B2 · A-23」처럼 자동으로 채워요. 틀리면 한 번 눌러 고치면 돼요.
- **내 주차장** — 자주 가는 주차장의 층·구역 표기를 저장해 두면 저장 화면 버튼이 그 표기로 바뀌어요. 빠른 구성(지하 B1~B3·A~F 등)을 한 번 눌러 저장할 수도 있어요.
- **기계식 주차·주차타워 모드** — 호기(1호기, 2호기, A동…)와 출고 번호(주차권 번호)를 저장하고, 홈에 「2호기 · 출고 1234」처럼 보여 줘요.
- **오프라인** — 한 번 열어 두면 지하처럼 신호가 없는 곳에서도 열리고 저장돼요.
- **기기 안에만 저장** — 서버도 계정도 없어요. 기록·사진·설정은 내 기기에만 남고, JSON으로 내보내기·가져오기를 할 수 있어요.
- **한국어 / English** — 브라우저 언어에 맞춰 자동으로 골라지고, 직접 바꿀 수도 있어요.

## 📲 홈 화면에 추가하기

설치 없이 링크만 열어도 바로 쓸 수 있어요. 앱처럼 쓰고 싶다면:

- **아이폰(사파리):** 아래 공유 버튼(□↑) → 「홈 화면에 추가」
- **안드로이드(크롬):** 오른쪽 위 메뉴(⋮) → 「홈 화면에 추가」 또는 「앱 설치」

## 🔒 개인정보

데이터는 기기 밖으로 나가지 않아요. 사진 속 글자 읽기도 기기 안에서 처리해요. 「현재 위치로 이름 제안」을 누를 때만 좌표가 OpenStreetMap에 전달돼요. 자세한 내용은 [개인정보 안내](https://oh-there-app.vercel.app/privacy/)를 보세요.

## 🛒 광고 안내 (한국어 화면만)

한국어 화면 하단에 쿠팡 파트너스 링크가 하나 있어요.

> 이 링크는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.

영어 화면에는 광고가 없어요.

## 🛠 개발

빌드 과정이 없는 정적 사이트예요. 아무 정적 서버로 열면 돼요.

```bash
python3 -m http.server 8000
```

사진 인식은 [tesseract.js](https://github.com/naptha/tesseract.js)를 쓰며 `vendor/tesseract`에 포함돼 있어요.

## 📄 라이선스

[MIT](LICENSE) © 2026 NadooAi

---

## English

<p align="center"><img src="icons/mascot.svg" alt="Oh There leek icon" width="90"></p>

**Oh There** is a free web app (PWA) that remembers where you parked. Save the level, zone and number in three taps — or snap the pillar sign and on-device OCR fills it in. No install, no account, no server: everything stays on your device and works offline.

- **Live:** https://oh-there-app.vercel.app
- **Features:** 3-tap save · photo OCR · My Lots presets with custom labels · mechanical / parking-tower mode (unit + pickup/ticket number) · offline · on-device storage with JSON export/import · Korean / English
- **Add to Home Screen:** iPhone Safari → Share → "Add to Home Screen"; Android Chrome → menu → "Add to Home screen" / "Install app"
- **Privacy:** no data leaves your device ([privacy page](https://oh-there-app.vercel.app/privacy/))
- **License:** MIT © 2026 NadooAi
