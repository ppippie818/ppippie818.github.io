# 삐삐의 일상

서수현 님의 개인 블로그입니다. 요리 기록, 여행 기록, 피클(AI 비서) 소개 글을 올립니다.
빌드 도구 없이 순수 HTML/CSS/JS로 동작하고, GitHub Pages에 그대로 올리면 됩니다.

- 주소(예정): https://ppippie818.github.io
- 저장소 이름: `ppippie818.github.io`

## 폴더 구조

```
ppippie818-blog/
├── index.html              첫 화면 (히어로 · 최근 기록 · 피클 배너 · 소개)
├── post.html               글 상세 (주소의 ?slug= 값으로 글을 고름)
├── about.html              소개 페이지
├── 404.html                없는 주소로 들어왔을 때
├── assets/
│   ├── css/style.css       전체 스타일
│   ├── js/config.js        블로그 이름·소개·추천 코드
│   ├── js/posts.js         ★ 글 목록 (여기만 고치면 됩니다)
│   ├── js/app.js           목록·필터·상세 렌더링
│   └── img/                표지 이미지 (jpg · 약 200KB 이하로 유지)
└── .nojekyll               GitHub Pages가 파일을 그대로 올리도록
```

## 새 글 추가하기

`assets/js/posts.js`의 `POSTS` 배열 **맨 위**에 아래 모양의 객체를 하나 붙이고 값을 바꾸면 됩니다.
목록은 `date` 최신순으로 자동 정렬됩니다.

```js
{
  slug: "sydney-march-2",              // 주소에 들어갈 영문/숫자 (겹치지 않게)
  category: "travel",                  // cooking | travel | pickle
  title: "3월의 시드니, 준비 기록 ② — 숙소를 정했습니다",
  subtitle: "한 줄 요약 (없으면 빈 문자열)",
  excerpt: "목록 카드에 보일 두 줄 요약.",
  date: "2026-12-12",                  // YYYY-MM-DD
  cover: "assets/img/sydney-hotel.jpg",
  coverAlt: "표지 사진 설명 (접근성용)",
  coverCaption: "사진 아래 작은 설명",
  body: `
<p>본문 첫 문단.</p>

<h2>소제목</h2>
<p>본문.</p>
`,
},
```

### 본문에서 쓸 수 있는 서식

| 목적 | 쓰는 법 |
| --- | --- |
| 소제목 | `<h2>제목</h2>`, `<h3>제목</h3>` |
| 목록 | `<ul><li>…</li></ul>` |
| 체크리스트 | `<ul class="checklist"><li class="done">한 일</li><li>남은 일<span class="check-note">설명</span></li></ul>` |
| 인용 | `<blockquote><p>문장</p></blockquote>` |
| 강조 | `<strong>굵게</strong>`, `<em>형광펜처럼</em>` |
| 팁 상자 | `<div class="tip"><strong>제목</strong>내용</div>` |
| 버튼 링크 | `<a class="btn btn--dark" href="주소">문구</a>` |

### 레시피 글은 이 틀을 복사해서 쓰세요

```html
<div class="recipe-card">
  <div class="recipe-card-head">요리 이름 <span>2인분 · 30분</span></div>
  <div class="recipe-card-body">
    <h3>재료</h3>
    <ul class="ingredient-list">
      <li>두부 <span>1모</span></li>
      <li>간장 <span>1큰술</span></li>
    </ul>
    <h3>만드는 법</h3>
    <ol class="steps">
      <li>두부를 1cm 두께로 썰어 물기를 뺍니다.</li>
      <li>달군 팬에 노릇하게 굽습니다.</li>
    </ol>
  </div>
</div>
```

### 이미지 넣는 법

지금 표지로 쓰인 사진 5장은 분위기를 보여 주려고 만든 임시 이미지입니다. 실제 사진이 생기면 같은 파일 이름으로 바꿔 넣거나, 아래처럼 새 파일을 추가하세요.

1. 사진을 `assets/img/`에 넣고 이름을 영문으로 바꿉니다 (`sydney-hotel.jpg`).
2. 가로 1400px, 300KB 이하로 줄입니다.
3. 글 객체의 `cover:`에 경로를 적고, 본문 중간에 넣고 싶으면
   `<figure><img src="assets/img/파일.jpg" alt="설명" loading="lazy"><figcaption>설명</figcaption></figure>`를 씁니다.

## 블로그 정보 바꾸기

- 이름·한 줄 소개·추천 코드: `assets/js/config.js`의 `SITE`
- 창 상단 제목과 검색·공유 설명: 각 HTML의 `<title>`, `<meta name="description">`, `og:` 태그
- 추천 코드는 `posts.js`의 피클 글 CTA(`#referral-code`)와 `about.html`·`index.html`·`post.html` 푸터 링크에도 들어 있습니다. 코드를 바꾸면 이 네 곳을 같이 고쳐 주세요.

## 로컬에서 보기

```bash
cd ppippie818-blog
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000
```

`index.html`을 파일로 바로 열어도 대부분 보이지만, 위 방식이 실제 배포와 가장 비슷합니다.

## GitHub Pages에 올리기 (아직 하지 않음 — 서수현 님 확인 후)

1. GitHub에 `ppippie818.github.io` 이름으로 **public** 저장소를 만듭니다.
2. 이 폴더의 파일 전체를 저장소 루트에 올립니다. (`ppippie818-blog` 폴더가 아니라 그 안의 내용)
3. 저장소 → Settings → Pages → Source를 `Deploy from a branch`, Branch를 `main` / `(root)`로 저장합니다.
4. 1~2분 뒤 https://ppippie818.github.io 에서 확인합니다.

```bash
cd ppippie818-blog
git init
git add .
git commit -m "삐삐의 일상 블로그 첫 배포"
git branch -M main
git remote add origin https://github.com/ppippie818/ppippie818.github.io.git
git push -u origin main
```

## 참고

- 외부에서 불러오는 것은 글꼴(Google Fonts, Pretendard CDN)뿐입니다. 인터넷이 없으면 시스템 글꼴로 보입니다. 방문자 통계나 광고 스크립트는 넣지 않았습니다.
- 글 상세 주소는 `post.html?slug=글주소` 형태입니다.
- `404.html`은 GitHub Pages에서 자동으로 쓰입니다. 저장소 주소(`ppippie818.github.io`)가 사이트 루트라서 이 파일 안의 경로만 `/assets/...` 처럼 앞에 `/`를 붙였습니다. 하위 폴더에 올린다면 상대 경로로 바꿔야 합니다.
- 같은 카테고리에 글이 하나뿐이면 「함께 읽으면 좋은 글」에 다른 카테고리 글이 대신 나옵니다.
