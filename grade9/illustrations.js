/* Decorative chapter art accompanies, not replaces, the lesson's models. */
window.courseArt=function(subject,num,eager=false){
 const name=num==null?'covers/'+subject:subject+'/'+String(num).padStart(2,'0');
 return '<img class="course-art" src="./illustrations/'+name+'.webp'+(subject==='statistics'&&(num==null||num===12)?'?v=solid2':'')+'" width="640" height="400" alt="" decoding="async" loading="'+(eager?'eager':'lazy')+'">';
};
