/* 구글 애널리틱스 (갑상선·경동맥·심장초음파, 갑상선 퀴즈 공통)
   Lab/bmd(골밀도)와 같은 측정 ID를 씁니다. 다른 속성으로 나누려면 아래 ID만 바꿉니다.
   이 파일은 Lab 폴더에 둡니다. 골밀도 페이지에는 코드가 이미 있으므로 넣지 않습니다. */
const GA_ID = 'G-WNHV54P615';

(() => {
  // ID를 아직 넣지 않았거나, 웹이 아니라 컴퓨터에서 연 파일이면 세지 않습니다.
  if (!/^G-[A-Z0-9]{6,}$/.test(GA_ID) || GA_ID === 'G-XXXXXXXXXX' || location.protocol !== 'https:') return;
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);

  // 메뉴별 사용 횟수: 프로그램_메뉴 이름으로 기록합니다. 예) carotid_quiz
  const folder = (location.pathname.match(/\/Lab\/([a-z]+)/) || [])[1] || 'lab';
  const prog = { quiz: 'tn5000' }[folder] || folder;
  const NAME = { '개념': 'concept', '등급 계산': 'grade_calc', '예시 사진': 'photos', '퀴즈': 'quiz', '증례': 'cases', '임상 적용': 'clinical', '임상 Q&A': 'clinical', '내 기록': 'records', '도플러 연습': 'doppler', '협착 계산': 'stenosis_calc', '계산': 'calc', '사진 보기': 'view' };
  const send = n => window.gtag('event', prog + '_' + n);
  const now = () => {
    const b = [...document.querySelectorAll('header [data-tab], header [data-m]')].find(b => b.offsetParent && b.classList.contains('on'));
    return b ? NAME[b.textContent.trim()] || 'other' : null;
  };
  let last = null;
  addEventListener('DOMContentLoaded', () => setTimeout(() => { last = now(); }, 0));
  addEventListener('click', e => {
    if (e.target.closest && e.target.closest('#howB, #hB')) return send('guide');
    setTimeout(() => { const n = now(); if (n && n !== last) send(n); last = n; }, 0);
  });
})();
