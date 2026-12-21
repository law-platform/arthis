// 立法沿革 (history/<法令ID>/)
//   フロー (flow.html): 区画の選択でその見出しへ移り、「改正のある条だけ」で改正のない条と見出しを隠す
//   条文 (<日付>.html): 時点の選択で、その時点の本文の頁へ移る
(() => {
  const ver = document.getElementById('hist-ver');
  if (ver) ver.addEventListener('change', () => { location.href = ver.value; });
  const table = document.querySelector('.hist-flow');
  if (!table) return;
  const jump = document.getElementById('hist-jump');
  const only = document.getElementById('hist-only');
  if (jump) jump.addEventListener('change', () => {
    const t = jump.value && document.getElementById(jump.value);
    if (only && only.checked) { only.checked = false; table.classList.remove('only-chg'); }
    (t || table).scrollIntoView();
  });
  if (only) only.addEventListener('change', () => table.classList.toggle('only-chg', only.checked));
})();
