const b=document.querySelector('.menu-btn'),m=document.getElementById('menu');
b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
const f=document.getElementById('demo-form');
if(f)f.addEventListener('submit',async e=>{
  e.preventDefault();const msg=document.getElementById('msg');msg.textContent='Sending…';
  const plain=()=>setTimeout(()=>HTMLFormElement.prototype.submit.call(f),1200);
  try{
    const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});
    if(r.ok){f.reset();msg.textContent='Thanks. We will reply within one business day.';return}
    const d=await r.json().catch(()=>({}));console.error('Formspree',r.status,d);
    if(d.errors&&d.errors.length){msg.textContent=d.errors.map(x=>x.message).join(' ');return}
    msg.textContent='Sending another way…';plain();
  }catch(err){console.error('Form error',err);msg.textContent='Sending another way…';plain()}
});

const radios=document.querySelectorAll('input[name=type]');
if(radios.length){
  const want=new URLSearchParams(location.search).get('type')==='demo'?'Live Demo':'Agent Audit';
  radios.forEach(r=>{r.checked=r.value===want});
  const upd=()=>{const v=document.querySelector('input[name=type]:checked').value;
    document.getElementById('submit-btn').textContent=v==='Live Demo'?'Request a Demo':'Book an Agent Audit';
    document.getElementById('subject').value='New '+v+' request'};
  radios.forEach(r=>r.addEventListener('change',upd));upd();
}
