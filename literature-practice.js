(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const squares = $('crossGrid'), clues = $('clues'), prompt = $('clueReader'), board = $('board');
  let chosen = -1;
  let highlighted = [];
  const path = w => [...w.word].map((_, j) =>
    squares.querySelector(`input[data-key="${w.r + (w.d === 'V' ? j : 0)},${w.c + (w.d === 'H' ? j : 0)}"]`)
  ).filter(Boolean);
  function select(index, focus) {
    const w = crosswordWords[index], row = clues.querySelector(`[data-word="${index}"]`);
    if (!w || !row) return;
    if (chosen !== index || !highlighted.every(element => element.isConnected)) {
      highlighted.forEach(element => element.parentElement?.classList.remove('clue-active'));
      const prev = clues.querySelector('.clue-selected');
      prev?.classList.remove('clue-selected');
      prev?.querySelector('button')?.removeAttribute('aria-current');
      chosen = index; highlighted = path(w);
      highlighted.forEach(element => element.parentElement.classList.add('clue-active'));
      row.classList.add('clue-selected');
      row.querySelector('button')?.setAttribute('aria-current','true');
      const direction = w.d === 'V' ? 'по вертикали' : 'по горизонтали';
      $('clueTitle').textContent = `Слово № ${index + 1} · ${direction} · ${w.word.length} букв`;
      $('clueQuestion').textContent = w.clue;
    }
    if (focus) (highlighted.find(e => !e.disabled && !e.value) || highlighted.find(e => !e.disabled))?.focus({preventScroll:true});
  }
  window.nextLiteratureCrossCell = input => {
    const i = highlighted.indexOf(input);
    return i < 0 ? undefined : highlighted.slice(i + 1).find(e => !e.disabled) || null;
  };
  function renderClues() {
    chosen = -1; highlighted = [];
    for (const row of clues.querySelectorAll('li[data-word]')) {
      const i = Number(row.dataset.word), entry = crosswordWords[i];
      if (!entry || row.querySelector('button')) continue;
      const number = row.querySelector('b');
      const opener = document.createElement('button');
      opener.type = 'button'; opener.className = 'clue-open';
      const text = document.createElement('span');
      text.textContent = entry.clue;
      opener.append(number,text);
      const old = row.firstChild; 
      if (old?.nodeType === Node.TEXT_NODE) old.remove();
      row.prepend(opener);
      opener.addEventListener('click',()=>select(i,true));
    }
    if (crosswordWords.length) select(0,false);
  }
  new MutationObserver(records => { if (records.some(r => r.target === clues)) renderClues(); })
    .observe(clues,{childList:true});
  squares.addEventListener('focusin',event => {
    const input=event.target.closest('input');
    if (!input || highlighted.includes(input)) return;
    const owner=crosswordOwners.get(input.dataset.key)?.[0];
    if (Number.isInteger(owner)) select(owner,false);
  });
  squares.addEventListener('keydown',event => {
    const e=event.target.closest('input[data-key]');
    if (!e) return;
    const arrow={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0]}[event.key];
    if (!arrow) return;
    const [row,col]=e.dataset.key.split(',').map(Number);
    const next=squares.querySelector(`input[data-key="${row+arrow[0]},${col+arrow[1]}"]:not(:disabled)`);
    if (next){event.preventDefault();next.focus();}
  });
  for (const btn of prompt.querySelectorAll('button[data-clue-step]')) btn.addEventListener('click',()=>{
    if (!crosswordWords.length) return;
    const index=chosen+Number(btn.dataset.clueStep);
    select((index+crosswordWords.length)%crosswordWords.length,false);
  });
  const sceneMap = {igor:'assets/igor-board-map-v3.webp',liza:'assets/bednaya-liza-board.png',gore:'assets/gore-ot-uma-map.png',laf:'assets/lafer-map.png'};
  window.paintLiteraryWork=function(work,data){
    const title=data?.title || '';
    $('factContext').textContent=title;
    $('routeWork').textContent=title;
    const image=(sceneMap[work]||data?.map||'');
    const factArt=$('factArt');
    if (/^assets\/[a-zA-Z0-9._-]+\.(?:png|webp|svg)$/.test(image)) factArt.style.backgroundImage=`linear-gradient(90deg,#161f2bde,#354b5b3b),url("${image}")`;
    else factArt.style.removeProperty('background-image');
  };
  const checkpoints=Array.from($('routeCheckpoints').children);
  function syncBoard() {
    const node=board.querySelector('.token')?.closest('.cell');
    const pos=Number(node?.dataset.cell)||1;
    const percent=(pos-1)*100/30;
    $('routePosition').textContent=`Клетка ${pos} из 31`;
    $('routeCompact').textContent=`${pos}/31`;
    $('routeTrack').value=pos-1;
    checkpoints.forEach(({classList},i)=>classList.toggle('passed',pos>=[1,8,16,24,31][i]));
    board.style.setProperty('--route-progress',percent+'%');
  }
  new MutationObserver(syncBoard).observe(board,{childList:true,subtree:true});
  syncBoard();
  if (clues.children.length) renderClues();
})();
