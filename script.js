const b=document.querySelector('.menu-btn'),m=document.getElementById('menu');
b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
const f=document.getElementById('demo-form');
if(f)f.addEventListener('submit',async e=>{
  e.preventDefault();const msg=document.getElementById('msg');msg.textContent='Sending…';
  try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});
    if(r.ok){f.reset();msg.textContent='Thanks. We will reply within one business day.'}else throw 0}
  catch{msg.textContent='Something went wrong. Please email us directly.'}});
