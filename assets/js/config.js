/* ==========================================================================
   삐삐의 일상 — site config
   블로그 이름·소개·추천 코드처럼 여러 곳에서 쓰는 값을 여기서 관리합니다.
   ========================================================================== */

const SITE = {
  name: "삐삐의 일상",
  nameEn: "Ppipi's Days",
  mark: "삐",
  tagline: "요리하고, 떠나고, 남기는 기록",
  description:
    "평일엔 일하고, 쉬는 날엔 부엌에 서거나 어딘가로 떠납니다. 잘된 날의 레시피와 여행 준비 메모, 그리고 요즘 하루를 가볍게 만들어 준 AI 비서 피클 이야기.",
  author: "삐삐",
  handle: "@ppippie818",
  url: "https://ppippie818.github.io",
  since: 2026,
  referralUrl: "https://pickle.com/i/4ZMQ53QG2JYJ",
  referralCode: "4ZMQ53QG2JYJ",
  categories: {
    cooking: "요리",
    travel: "여행",
    trend: "트렌드",
    pickle: "피클",
  },
};

// app.js 에서 읽을 수 있게 전역에 올려 둡니다.
window.SITE = SITE;
