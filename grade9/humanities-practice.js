/* Shared drawing primitives for the humanities practice boards. */
(()=>{"use strict";
const ns="http://www.w3.org/2000/svg";
const words=(s)=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function html(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
function figure(label,body,caption){const f=html("figure","hm-figure");f.innerHTML=body;
 if(caption)f.append(html("figcaption","",caption));const svg=f.querySelector("svg");if(svg&&!svg.hasAttribute('aria-label'))svg.setAttribute('aria-label',label);
 return f}
function svg(key,w,h,title,body){return `<svg xmlns="${ns}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${words(title)}"><defs><linearGradient id="${key}paper" x2="1" y2="1"><stop stop-color="#fff3d4"/><stop offset="1" stop-color="#cee3d4"/></linearGradient><pattern id="${key}grid" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0V18" fill="none" stroke="#396b55" opacity=".12"/></pattern><filter id="${key}drop" x="-35%" y="-35%" width="170%" height="170%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#325b49" flood-opacity=".28"/></filter></defs><rect width="${w}" height="${h}" fill="url(#${key}paper)"/><rect width="${w}" height="${h}" fill="url(#${key}grid)"/>${body}</svg>`}
function label(x,y,t,align="middle",color="#244b3a"){return `<text x="${x}" y="${y}" text-anchor="${align}" fill="${color}" font-family="system-ui,sans-serif" font-size="12" font-weight="680" paint-order="stroke" stroke="#faf7e9" stroke-width="2">${words(t)}</text>`}
function stamp(x,y,t,active,done=false){return `<g transform="translate(${x} ${y})"><circle r="19" fill="${active?'#e1ac58':'#cbdcca'}" opacity=".40"/><circle r="13" fill="${done?'#246949':active?'#935b25':'#527c66'}" stroke="#fff9e4" stroke-width="1.5"/><text y="4.3" text-anchor="middle" fill="#fffdf3" font-family="system-ui" font-size="11.5" font-weight="800">${words(t)}</text></g>`}
const tools={
 folder:'<path d="M3 19V7h7l3 3h8v9Z"/><path d="M3 14h18"/>',
 note:'<path d="M6 3h9l3 3v15H6Z"/><path d="M9 10h6m-6 4h6m-6 4h3"/>',
 people:'<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2"/><path d="M2 20v-3q6-7 12 0v3m2-5q5-2 6 3v2"/>',
 cog:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3m-17-7 2 2m10 10 2 2m-14 0 2-2M17 7l2-2"/>',
 market:'<path d="M4 10V7l3-4h10l3 4v3H4m1 0v11h14V10M9 21v-6h6v6"/>',
 farm:'<path d="M12 22V4m0 8Q3 10 4 4q6 0 8 8m0 6q9-2 8-8-6 0-8 8"/>',
 train:'<rect x="4" y="3" width="16" height="14" rx="4"/><path d="M4 10h16M8 17l-3 5m11-5 3 5"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',
 ship:'<path d="M2 15h20l-4 5H6Zm5 0V8h10v7m-6-7V3h3v5"/>',
 truck:'<path d="M2 5h12v10H2Zm12 5h4l4 4v1h-8"/><circle cx="6" cy="17" r="2"/><circle cx="18" cy="17" r="2"/>',
 balance:'<path d="M12 3v18m-5 0h10M4 6h16M5 6l-3 8h6Zm14 0-3 8h6Z"/>',
 pin:'<path d="M19 9c0 5-7 12-7 12S5 14 5 9a7 7 0 1 1 14 0Z"/><circle cx="12" cy="9" r="2"/>',
 tree:'<path d="M12 22v-6M5 17h14l-4-5h3l-6-9-6 9h3Z"/>'
};
function icon(name,x,y,scale=1){return `<g transform="translate(${x} ${y}) scale(${scale})" fill="none" stroke="#356954" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${tools[name]||tools.note}</g>`}
function compass(x,y){return `<g transform="translate(${x} ${y})" aria-hidden="true"><circle r="15" fill="#fcf5e1" stroke="#87ab93"/><path d="M0 -12 4 5 0 2 -4 5Z" fill="#507a65"/><path d="M-11 0H11M0 5V11" stroke="#7ea091"/></g>`}
function river(d){return `<path d="${d}" fill="none" stroke="#89c4bb" stroke-opacity=".4" stroke-width="15" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#5d9fa1" stroke-opacity=".85" stroke-width="2" stroke-linecap="round"/>`}
function terrain(){return '<path d="M0 142Q75 97 155 140T320 117T430 109V200H0Z" fill="#b5d3b3" opacity=".48"/><path d="M0 187Q90 155 201 171T430 157V225H0Z" fill="#84b4a1" opacity=".28"/>'+river("M-12 131Q54 87 111 149T231 167T329 113T443 132")+compass(398,28)}
function track(current,n=4){const d=html("div","hm-track");for(let i=0;i<n;i++){const e=html("span",i<current?"is-done":"",String(i+1));d.append(e)}d.setAttribute("aria-label",`Шагов размещено: ${current} из ${n}`);return d}
window.HumanitiesPractice={words,html,figure,svg,label,stamp,icon,compass,river,terrain,track};
})();
