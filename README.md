# Desk Clock
정적 웹앱입니다. GitHub Pages의 브랜치 루트(/)를 배포 소스로 지정하세요. 로컬에서는 `npx serve .`로 실행할 수 있습니다.

Pretendard 폰트와 라이선스는 assets에 포함했습니다. 비밀 키 없이 ipwho.is(IP 위치), Open-Meteo(날씨 및 도시 검색)를 호출합니다. 무료 API는 개인 비상업적 사용을 전제로 하며 제공사 제한과 중국 내 네트워크 접근에 영향을 받습니다.

검증: Node에서 JavaScript 문법 검사 통과. API 무료 조건 및 CORS는 공식 문서로 확인했습니다. 도시 전환/서울 독립성/IP 실패에 대한 모의 테스트와 실제 API 연동 검증은 아직 완료하지 않았습니다. 구형 Android의 Intl, dialog, Fullscreen API 지원도 별도 검증이 필요합니다. 스크린샷 생성은 Edge headless로 시도했습니다.

## 홈 화면에 추가

앱 이름은 **Desk Clock**입니다. 배포된 HTTPS 주소에 접속한 뒤 Android Chrome 메뉴의 **홈 화면에 추가 / 앱 설치**, iPhone Safari 공유 메뉴의 **홈 화면에 추가**를 사용하세요. 지원 브라우저에서는 주소창 없는 독립 창으로 실행됩니다. 기존 바로가기에 이전 아이콘이 남으면 삭제 후 다시 추가하세요.

아이콘은 차콜 배경의 아이보리 시계입니다. Android 192/512px 및 maskable 아이콘, iPhone 180px 아이콘을 포함합니다. manifest의 경로는 상대 경로이므로 GitHub Pages 저장소 하위 경로에서도 사용할 수 있습니다. 실제 기기 홈 화면 설치는 별도 확인이 필요합니다.

## 달력 휴일 색상

일요일과 선택 도시 국가의 전국 공휴일(Public + global)은 빨간색입니다. 토요일은 공휴일일 때만 빨간색이며 오늘 원은 유지합니다. Nager.Date의 무료 공개 API를 연도·국가별로 조회하고 하루 동안 캐시합니다. 설정에서 조회 상태와 갱신 시각을 확인할 수 있습니다. 조회 실패나 미지원 국가에서는 일요일만 표시하며 다른 국가의 자료를 재사용하지 않습니다. 기존 저장 도시에 국가 코드가 없다면 도시를 재선택하세요.

지역별 공휴일과 기업별 휴무는 제외합니다. 중국은 NateScarlet/holiday-cn의 국무원 일정 기반 공개 데이터를 사용해 추가 연휴 및 대체 근무일을 반영합니다. 근무일로 지정된 일요일은 일반 색으로 표시합니다.

검증: 실제 API에서 2026년 한국 공휴일 및 중국 일정 응답을 확인했습니다. 모의 테스트로 국가·지역 필터, 일요일, 평일 공휴일, 일반 토요일, 대체 근무일 처리와 JavaScript 문법을 확인했습니다. 실제 모바일 화면 확인은 별도 필요합니다.

## 화면 꺼짐 방지

설정의 **화면 계속 켜기**를 켜면 지원 브라우저에서 Screen Wake Lock을 요청합니다. 선택은 저장되며 앱으로 돌아오면 다시 요청합니다. 설정에서 실제 작동 여부를 확인할 수 있습니다. 기기에서 요청을 거절하거나 해제하면 상태를 안내하고 다음 탭에서 재시도합니다. HTTPS 또는 localhost가 필요하며 구형 Android에서는 기기 화면 자동 꺼짐 설정을 사용해야 할 수 있습니다. 앱이 백그라운드에 있거나 전원 버튼으로 잠근 화면을 강제로 켜지는 않습니다.

화면 계속 켜기 사용 시 조작 버튼 왼쪽에 배터리 잔량과 충전 표시를 제공합니다. 버튼과 함께 3초 후 사라지고 탭하면 다시 나타납니다. 충전 중이 아닌 20% 이하 잔량은 붉은색입니다. Battery Status API 미지원 또는 접근 거절 시 배터리 표시는 숨깁니다. 배터리 수치는 브라우저가 제공하는 값이며 실제 기기에서 확인이 필요합니다.

## OLED 화면 미세 이동

설정의 **OLED 화면 미세 이동**은 기본 켜짐이며 선택을 저장합니다. 시계·날씨·달력 영역만 1분마다 가로·세로 최대 4 CSS px 이동하고, 설정 창과 조작 버튼은 움직이지 않습니다. 이동은 즉시 적용되어 지속적인 애니메이션을 만들지 않으며 화면이 숨겨지면 타이머를 중단합니다. 끄면 즉시 원래 위치로 돌아옵니다. 바깥 프레임은 이동으로 인한 스크롤바를 방지합니다.

이 기능은 고정 위치 표시를 줄이는 보조 기능이며 OLED 번인 방지를 보장하지 않습니다. 낮은 밝기와 사용하지 않을 때 화면 끄기를 함께 권장합니다.

시계 크기는 기기 종류에 관계없이 실제 시계 영역 너비를 측정해 시·분·초가 들어가는 크기로 계산합니다. 창 크기 변경, 회전, 폰트 로드와 시계 스타일 변경 시 재계산하며 초 갱신마다 측정하지 않습니다. 가로·세로 화면의 배치 전환은 유지합니다.

## Interface update

The app interface is now English, including dates, weekday headings, settings and status messages. Flip clock is the default when no explicit clock style has been saved; existing Plain selections remain valid. The Seoul secondary clock has been removed. Earlier sections describe the implementation history and may refer to the former Korean interface.

## Clock font

Settings → Font offers Pretendard and Digital (DSEG7 Classic Regular). The selection is saved independently of Plain/Flip style and applies only to hours, minutes and seconds. The digital font and OFL license are bundled under assets, with no font CDN dependency at runtime. Digital flip cards have wider cells for the segment glyphs. Clock sizing recalculates when switching fonts and after a webfont finishes loading.

## Moon phase

A small moon icon appears beside the calendar month heading. It updates with the selected city's calendar date, without API calls. The eight-phase icon is a decorative approximation using a 29.530588853-day mean lunar cycle from the new moon of 2000-01-06 18:14 UTC, evaluated at nominal UTC noon for that calendar date. Hover or accessibility text provides the English phase name. It is not an exact astronomical event calculation or a location-specific view of lunar orientation.

## Focus timer

Settings → Focus timer switches only the left time display to a countdown. Choose 1 minute through 99 hours 59 minutes (default 9 hours), then Start / Restart. Pause / Resume preserves remaining time; Back to clock cancels the timer. The date, calendar and weather continue to use the selected city. The countdown always uses duration hours (not 12-hour clock formatting), preserves the selected font/style, and displays an end time and a slowly filling progress bar.

The session is saved locally and uses an absolute deadline, so sleeping tabs and reloading do not restart the countdown. Completion shows 00:00 with “Focus complete”; no sound or background notification is promised. Changing the device clock can affect the deadline. Tests cover a 9-hour session, progress, pause/resume, reload restoration, completion and returning to clock mode.

Bebas Neue is also available under Settings → Font. This condensed display font is bundled locally with its SIL OFL license, and uses slightly narrower flip cards. It applies to the time digits only; selection, restoration and font-load resizing work like the other clock fonts. Source: https://github.com/google/fonts/tree/main/ofl/bebasneue

## Daylight arc

A small, muted sunrise-to-sunset arc appears between weather and calendar. Its dot shows progress through the selected city's daylight hours; at night it sits below the horizon with Before sunrise / After sunset. Exact times are available through the graphic title and accessible SVG description. Data comes from the existing weather request and is checked against the city's local date. The arc is schematic, not a solar-altitude chart. It hides when the day's data is absent or sunrise/sunset is unavailable (including polar cases).
