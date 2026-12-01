# 윤태현 | 웹·앱 개발자 자기소개

> 배우는 속도는 빠르게, 만드는 결과물은 제대로

성결대학교 미디어소프트웨어학과 3학년 윤태현의 자기소개 페이지입니다.
React로 직접 만들었고, GitHub Pages로 배포했습니다.

- **사이트:** https://taehyeonee.github.io/portfolio_WepReact/
- **연락:** dbsxogus040820@sungkyul.ac.kr

## 페이지 구성

| 섹션 | 내용 |
|---|---|
| 소개 | 한 줄 소개와 프로필 카드 (누르면 뒤집혀 일하는 방식이 보여요) |
| 일하는 방식 | 빠르게 배우기 · 효율적으로 일하기 · 끝까지 제대로 만들기 |
| 이력 | 개발 · 학업 · 활동 이력 (종류별 필터) |
| 프로젝트 | FocusKeep, Team Bridge, Busted!, 컴프야V26 분석, 두베 현장실습 |
| 기술 | 써 본 기술, 자격, AI 활용 원칙 |

## 프로젝트 요약

- **FocusKeep** — 웹캠으로 집중·졸음·주의 산만을 실시간 분류하는 AI 웹앱 (Teachable Machine, TensorFlow.js, Web Audio API, Claude API) · [배포 사이트](https://firstteachablemachine.netlify.app/)
- **Team Bridge** — 대학생 팀플을 돕는 협업 웹/앱, 4인 팀에서 전체 화면 구현 담당 (HTML, CSS)
- **Busted!** — Unity 6 멀티플레이 졸업작품, 게임 기획 (수치·데이터 테이블·플로우차트)
- **컴프야V26 이용자 요구 분석** — 설문 설계부터 Python 분석, 웹 대시보드까지 단독 수행

## 폴더 구조

```
index.html   ← 빌드된 사이트 (GitHub Pages가 이 파일을 보여 줍니다)
app/         ← React 소스 코드
  src/data.js    페이지 내용(이력·프로젝트·기술)을 모아 둔 파일
  src/App.jsx    화면 컴포넌트
  src/styles.css 스타일
```

화면(컴포넌트)과 내용(데이터)을 나눠서, `src/data.js`만 고치면 페이지 내용이 바뀌도록 만들었습니다.

## 직접 실행하기

```bash
cd app
npm install
npm run dev      # 개발 서버
npm run build    # dist/index.html 한 파일로 빌드
```

빌드 결과 `app/dist/index.html`을 저장소 맨 위의 `index.html`로 바꾸면 사이트가 갱신됩니다.

## 사용 기술

React 19 · Vite · vite-plugin-singlefile · CSS (프레임워크 없이 직접 작성)

AI(Claude)의 도움을 받아 만들었고, 코드는 직접 읽고 실행해 확인했습니다.
