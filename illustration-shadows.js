/* A presentation layer turns painted faces into charcoal mannequins.
   It leaves lesson imagery, photos of objects and scientific labels intact. */
(() => {
 'use strict';
 const prefix=new URL('.',document.currentScript.src).pathname;
 const dir=window.lessonFaceShadows||{};
 const ns='http://www.w3.org/2000/svg';
 let n=0;
 function svg(tag,props){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(props))e.setAttribute(k,String(v));return e;}
 function add(img,a){
   const [w,h,faces]=a;if(!w||!h||!faces?.length)return;
   const overlay=svg('svg',{viewBox:`0 0 ${w} ${h}`,'aria-hidden':'true',focusable:'false'});
   overlay.classList.add('shadow-facial-overlay');
   const fit=getComputedStyle(img).objectFit;
   overlay.setAttribute('preserveAspectRatio',fit==='cover'?'xMidYMid slice':fit==='contain'?'xMidYMid meet':'none');
   const id='face-smoke-'+(++n);
   const defs=svg('defs',{}),g=svg('radialGradient',{id,cx:'.48',cy:'.47',r:'.5'});
   for(const [offset,color,alpha] of [['0%','#101719',1],['64%','#161e21',1],['79%','#182326',.96],['91%','#202b2a',.61],['100%','#28352f',0]])g.append(svg('stop',{offset,'stop-color':color,'stop-opacity':alpha}));
   defs.append(g);overlay.append(defs);
   // A narrow solid core removes features even on the retina preview.
   faces.forEach(([x,y,rx,ry])=>{
     overlay.append(svg('ellipse',{cx:x*w,cy:y*h,rx:rx*w*1.14,ry:ry*h*1.14,fill:`url(#${id})`}));
   });
   const holder=document.createElement('span');holder.className='shadowed-illustration';
   for(const c of ['course-art','catalogue-art','class-art','story-image'])if(img.classList.contains(c))holder.classList.add(c);
   holder.dataset.shadows=String(faces.length);img.dataset.shadowed='true';
   img.replaceWith(holder);holder.append(img,overlay);
 }
 function apply(img){
   if(img.dataset.shadowed)return;
   const path=new URL(img.getAttribute('src')||'',document.baseURI).pathname;
   if(path.startsWith(prefix)){const item=dir[decodeURI(path.slice(prefix.length))];if(item)add(img,item);}
 }
 function scan(node){if(node.matches?.('img[src]'))apply(node);node.querySelectorAll?.('img[src]').forEach(apply);}
 scan(document);
 new MutationObserver(list=>{
   for(const m of list){
     if(m.type==='attributes'&&m.target.matches('img[src]')){
       if(m.target.parentElement?.classList.contains('shadowed-illustration')){
         m.target.parentElement.replaceWith(m.target);delete m.target.dataset.shadowed;
       }
       apply(m.target);
     }else for(const node of m.addedNodes)scan(node);
   }
 }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});
})();
