# Desk Clock
정적 웹앱입니다. GitHub Pages의 브랜치 루트(/)를 배포 소스로 지정하세요. 로컬에서는 `npx serve .`로 실행할 수 있습니다.

Pretendard 폰트와 라이선스는 assets에 포함했습니다. 비밀 키 없이 ipwho.is(IP 위치), Open-Meteo(날씨 및 도시 검색)를 호출합니다. 무료 API는 개인 비상업적 사용을 전제로 하며 제공사 제한과 중국 내 네트워크 접근에 영향을 받습니다.

검증: Node에서 JavaScript 문법 검사 통과. API 무료 조건 및 CORS는 공식 문서로 확인했습니다. 도시 전환/서울 독립성/IP 실패에 대한 모의 테스트와 실제 API 연동 검증은 아직 완료하지 않았습니다. 구형 Android의 Intl, dialog, Fullscreen API 지원도 별도 검증이 필요합니다. 스크린샷 생성은 Edge headless로 시도했습니다.

## 홈 화면에 추가

앱 이름은 **Desk Clock**입니다. 배포된 HTTPS 주소에 접속한 뒤 Android Chrome 메뉴의 **홈 화면에 추가 / 앱 설치**, iPhone Safari 공유 메뉴의 **홈 화면에 추가**를 사용하세요. 지원 브라우저에서는 주소창 없는 독립 창으로 실행됩니다. 기존 바로가기에 이전 아이콘이 남으면 삭제 후 다시 추가하세요.

아이콘은 차콜 배경의 아이보리 시계입니다. Android 192/512px 및 maskable 아이콘, iPhone 180px 아이콘을 포함합니다. manifest의 경로는 상대 경로이므로 GitHub Pages 저장소 하위 경로에서도 사용할 수 있습니다. 실제 기기 홈 화면 설치는 별도 확인이 필요합니다.
