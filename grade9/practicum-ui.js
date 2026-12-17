/* Practice opens as a single task, never as a floating window over the chapter. */
(() => {
 const dialog=document.querySelector('#lab-dialog'), header=dialog?.querySelector('.dialog-head'), close=header?.querySelector('button');
 if(!dialog||!header||!close)return;
 dialog.classList.add('practice-expanded');
 close.title='Вернуться к параграфу';
 close.textContent='К параграфу';
 close.setAttribute('aria-label','Закрыть практикум и вернуться к параграфу');
 const content=dialog.querySelector('.dialog-inner');
 function polishBriefing(){
  const label=content?.firstElementChild;
  if(label?.classList.contains('tag')!==true || label.textContent.trim()!=='Что исследуем')return;
  const panel=document.createElement('section'), copy=document.createElement('div');
  panel.className='practice-opening';copy.className='practice-opening-copy';
  const picture=document.querySelector('.editorial-course .lesson-cover img.course-art');
  const parts=[...content.children];content.replaceChildren(panel);copy.append(...parts);panel.append(copy);
  if(picture){
   const img=picture.cloneNode(false);delete img.dataset.shadowed;
   img.loading='eager';img.alt='';
   panel.append(img);
  }
 }
 if(content)new MutationObserver(polishBriefing).observe(content,{childList:true});
 const sync=()=>document.body.classList.toggle('practice-active',dialog.open);
 new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['open']});
 dialog.addEventListener('close',sync);
 sync();
})();
