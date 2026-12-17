(() => {
 const dialog=document.querySelector('#lab-dialog'), header=dialog?.querySelector('.dialog-head'), close=header?.querySelector('button');
 if(!dialog||!header||!close)return;
 const actions=document.createElement('div'), fit=document.createElement('button');
 actions.className='practice-dialog-actions';
 close.before(actions);actions.append(fit,close);
 fit.type='button';fit.className='practice-fit';fit.setAttribute('aria-pressed','false');
 const label=(open)=>{fit.setAttribute('aria-pressed',String(open));fit.setAttribute('aria-label',open?'Свернуть практикум':'Развернуть практикум');fit.title=fit.getAttribute('aria-label');fit.textContent=open?'↙':'↗'};
 label(false);
 fit.addEventListener('click',()=>label(dialog.classList.toggle('practice-expanded')));
 dialog.addEventListener('close',()=>{dialog.classList.remove('practice-expanded');label(false);});
})();
