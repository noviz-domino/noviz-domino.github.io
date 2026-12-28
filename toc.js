// 스크롤 위치에 맞춰 목차에 지금 보고 있는 항목과 지나온 항목을 표시한다.
const toc = document.querySelector('.toc');
const links = [...toc.querySelectorAll('a')];
const targets = links.map((link) => document.querySelector(link.hash));

let current = -1;
let jump = 0; // 링크를 눌러 이동하는 동안 돌아가는 타이머. 0이면 스크롤을 따라간다.

function mark(index) {
  if (index === current) return;
  current = index;
  links.forEach((link, i) => {
    link.classList.toggle('passed', i < index);
    if (i === index) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });

  // 좁은 화면에서는 목차가 가로로 길어서 지금 항목이 가운데 오도록 옮긴다.
  const link = links[index];
  toc.scrollTo({ left: link.offsetLeft - (toc.clientWidth - link.offsetWidth) / 2 });
}

// 화면 위에서 40% 지점을 마지막으로 지나간 항목이 지금 보고 있는 곳이다.
function follow() {
  const line = innerHeight * 0.4;
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const index = targets.findLastIndex((target) => target.getBoundingClientRect().top <= line);
  mark(atEnd ? links.length - 1 : Math.max(index, 0));
}

// 끝부분은 짧아서 눌러도 맨 위까지 올라오지 못한다. 그래서 이동하는 동안에는
// 위치를 재지 않고 누른 항목을 그대로 표시한다. 스크롤이 멈추면 다시 따라간다.
function waitForStop() {
  clearTimeout(jump);
  jump = setTimeout(() => { jump = 0; }, 200);
}

function jumpTo(hash) {
  const index = links.findIndex((link) => link.hash === hash);
  if (index < 0) return;
  mark(index);
  waitForStop();
}

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (link) jumpTo(link.hash);
});
addEventListener('scroll', () => (jump ? waitForStop() : follow()), { passive: true });
addEventListener('resize', follow);

follow();
jumpTo(location.hash);
