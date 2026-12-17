/* Independent views use equal geometric scales where the lesson requires them. */
window.MathBench=(()=>{
 const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function base(w,h,id='sheet'){
  return `<defs><linearGradient id="${id}-paper" x2="1" y2="1"><stop stop-color="#fcfaf0"/><stop offset="1" stop-color="#deece4"/></linearGradient><pattern id="${id}-dots" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".45" fill="#69988b" opacity=".22"/></pattern><linearGradient id="${id}-column" x2="1" y2="0"><stop stop-color="#6caa91"/><stop offset="1" stop-color="#367769"/></linearGradient><linearGradient id="${id}-strong" x2="1" y2="0"><stop stop-color="#397a76"/><stop offset="1" stop-color="#174c46"/></linearGradient></defs><rect width="${w}" height="${h}" rx="12" fill="url(#${id}-paper)"/><rect x="7" y="7" width="${w-14}" height="${h-14}" rx="8" fill="url(#${id}-dots)" stroke="#aac4b8"/>`;
 }
 function svg(fig,label,w=440,h=235){
  return `<svg class="math-figure" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${base(w,h)}${fig}</svg>`;
 }
 function intro(doc,summary){
  const n=doc.createElement('div');n.className='lab-instructions';
  const t=doc.createElement('b'),p=doc.createElement('p');t.textContent='Работа с моделью';p.className='muted';p.textContent=summary;n.append(t,p);return n;
 }
 function icon(type,index=1){
  const colors=['#397882','#ad6552','#78649d','#48724f','#be8541','#266451'],c=colors[(index-1)%colors.length];
  const pip=[[12,12],[7,7],[17,17],[17,7],[7,17],[7,12],[17,12]], layouts=[[0],[1,2],[0,1,2],[1,2,3,4],[0,1,2,3,4],[1,2,3,4,5,6]];
  const paths={shirt:`<path d="M7 4L9 3q3 4 6 0l2 1 5 4-3 5-2-2v10H7V11l-2 2-3-5Z" fill="${c}" stroke="#213f38"/><path d="M9 4q3 3 6 0M8 19h8" stroke="#fff9" fill="none"/>`,pants:`<path d="M6 3h12l1 18h-6l-1-11-1 11H5Z" fill="${c}" stroke="#213f38"/><path d="M7 6h10M9 8v3m6-3v3" stroke="#fff9"/>`,dice:`<rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#fffae9" stroke="${c}" stroke-width="1.5"/>${layouts[index-1].map(i=>`<circle cx="${pip[i][0]}" cy="${pip[i][1]}" r="1.5" fill="#254e47"/>`).join('')}`};
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[type]}</svg>`;
 }
 return {intro,base,svg,icon};
})();
