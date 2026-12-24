(function(G){
'use strict';
const base=new URL('./slide-packs/',document.currentScript.src), binaries=new Map(), current=new Map();
const el=(tag,c,txt)=>{const a=document.createElement(tag);if(c)a.className=c;if(txt!==undefined)a.textContent=txt;return a;};
const button=(txt,fn,c='gs-nav',label)=>{const b=el('button',c,txt);b.type='button';b.onclick=fn;if(label)b.setAttribute('aria-label',label);return b;};
const plainName=(b,index)=>b.kind==='pdf'?'Страница '+(index+1):'Слайд '+(index+1);
const ratio=([,,,w,h])=>w/h;
function getPack(name){
 if(!binaries.has(name)){
  const request=fetch(new URL(name,base)).then(r=>{if(!r.ok)throw Error('Слайды недоступны');return r.blob();}).catch(error=>{binaries.delete(name);throw error});
  binaries.set(name,request);if(binaries.size>7)binaries.delete(binaries.keys().next().value);
 }
 return binaries.get(name);
}
function setSlide(img,data,label,error){
 const [pack,start,end]=data;
 img.alt=data[5]?label+' · '+data[5]:label;
 img._seq=(img._seq||0)+1;const seq=img._seq;
 img._release?.();img.removeAttribute('src');error.hidden=true;
 getPack(pack).then(bytes=>{
  if(seq!==img._seq||!img.isConnected)return;
  if(bytes.size<end)throw Error('Неполный слайд');
  const url=URL.createObjectURL(bytes.slice(start,end,'image/webp'));
  img._release=()=>URL.revokeObjectURL(url);
  img.onerror=()=>{error.hidden=false};img.src=url;
 }).catch(()=>{if(seq===img._seq)error.hidden=false;});
}
function swipe(node,change){
 let start=null;
 node.addEventListener('touchstart',e=>{start=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null;},{passive:true});
 node.addEventListener('touchend',e=>{if(!start||e.changedTouches.length!==1)return;const x=e.changedTouches[0].clientX-start[0],y=e.changedTouches[0].clientY-start[1];start=null;if(Math.abs(x)>46&&Math.abs(x)>Math.abs(y)*1.6)change(x<0?1:-1);},{passive:true});
}
function viewer(data,l,step,opener,onPage){
 const d=document.getElementById('geoSlideViewer');
 const wrap=el('div','gs-view'), bar=el('div','gs-view-bar'), titleBox=el('div','gs-view-title'), title=el('h2','',l.title);
 title.id='geoSlideTitle';titleBox.append(el('small','',data.kind==='pdf'?'МАТЕРИАЛ УРОКА · PDF':'ПРЕЗЕНТАЦИЯ УРОКА'),title);
 const close=button('К уроку',()=>d.close(),'gs-close');bar.append(titleBox,close);
 const frame=el('div','gs-view-frame'), img=el('img',''), foot=el('div','gs-view-footer'), count=el('span','gs-count');
 const err=el('p','gs-error','Не удалось загрузить. Нажми, чтобы повторить.');err.hidden=true;
 const retry=button('Повторить загрузку',()=>draw(),'gs-nav');err.replaceChildren(retry);frame.append(img,err);count.setAttribute('aria-live','polite');
 const prev=button('←',()=>move(-1),'gs-nav','Предыдущий'),next=button('→',()=>move(1),'gs-nav','Следующий');
 const jump=el('select','gs-jump');jump.setAttribute('aria-label',data.kind==='pdf'?'Перейти к странице':'Перейти к слайду');
 data.pages.forEach((_,i)=>{const opt=el('option','',plainName(data,i));opt.value=String(i);jump.append(opt);});
 jump.onchange=()=>{step=Number(jump.value);draw();};
 foot.append(prev,count,next,jump);wrap.append(bar,frame,foot);d.replaceChildren(wrap);
 function draw(){
  setSlide(img,data.pages[step],plainName(data,step),err);
  count.textContent=(step+1)+' / '+data.pages.length;jump.value=String(step);
  prev.disabled=step===0;next.disabled=step===data.pages.length-1;
 }
 function move(delta){const n=step+delta;if(n<0||n>=data.pages.length)return;step=n;draw();}
 swipe(frame,move);d.onkeydown=e=>{
  if(e.target===jump)return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowRight'?1:-1);}
 };
 d.addEventListener('close',()=>{img._release?.();img._seq++;d.replaceChildren();if(opener.isConnected){opener.focus({preventScroll:true});onPage(step);}}, {once:true});
 draw();d.showModal();close.focus();
}
G.geoSlideDeck=function(host,l){
 const data=G.geoLessonSlides?.[l.n];
 if(!data?.pages.length)return;
 let index=current.get(l.n)||0, started=false, observer=null;
 const section=el('section','gs-deck'), h=el('div','gs-head'), caption=el('div','');
 const name=data.kind==='pdf'?'Страницы материала':'Презентация урока';
 caption.append(el('small','gs-kicker','ИСХОДНЫЙ МАТЕРИАЛ'),el('h2','',name));
 const open=button('На весь экран',()=>show(open),'gs-link');
 h.append(caption,open);
 const stack=el('div','gs-pages'), controls=el('div','gs-controls'), nav=el('div','gs-navigation'), count=el('span','gs-count');
 const prev=button('←',()=>step(-1),'gs-nav','Предыдущий'),next=button('→',()=>step(1),'gs-nav','Следующий');
 count.setAttribute('aria-live','polite');nav.append(prev,count,next);controls.append(nav,el('small','','Стрелки или свайп для перелистывания'));
 const err=button('Повторить загрузку',()=>draw(),'gs-error');err.hidden=true;
 const mount=(type,tag,fn)=>{const n=tag==='button'?button('',fn,'gs-slide '+type):el('div','gs-slide '+type);const pic=el('img','');pic.alt='';n.append(pic);if(tag==='div')n.setAttribute('aria-hidden','true');stack.append(n);return [n,pic];};
 const left=mount('left','div'),right=mount('right','div'),active=mount('active','button',()=>show(active[0]));
 stack.append(err);section.append(h,stack,controls);host.append(section);
 function draw(){
  for(const [delta,[layer,img]] of [[-1,left],[1,right],[0,active]]){
   const i=index+delta,item=data.pages[i];layer.hidden=!item;if(!item)continue;
   layer.style.setProperty('--gs-ratio',ratio(item));
   setSlide(img,item,delta===0?plainName(data,i):'',err);
  }
  counter();
 }
 function counter(){
  count.textContent=(index+1)+' / '+data.pages.length;prev.disabled=index===0;next.disabled=index===data.pages.length-1;
  active[0].setAttribute('aria-label','Развернуть: '+plainName(data,index));
  stack.style.setProperty('--gs-ratio',ratio(data.pages[index]));
 }
 function update(i){index=i;current.set(l.n,i);draw();}
 function step(dir){if(index+dir>=0&&index+dir<data.pages.length)update(index+dir);}
 function show(trigger){viewer(data,l,index,trigger,update);}
 swipe(stack,step);
 section.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowRight'?1:-1);}};
 counter();
 if('IntersectionObserver' in G){
  const io=new IntersectionObserver(x=>{if(x.some(y=>y.isIntersecting)){io.disconnect();if(!started){started=true;draw();}}},{rootMargin:'210px'});
  observer=io;io.observe(section);
 }else draw();
 return ()=>{observer?.disconnect();for(const [,img] of [left,right,active]){img._seq++;img._release?.();}};
};
})(globalThis);
