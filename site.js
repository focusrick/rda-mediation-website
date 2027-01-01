{
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const m=$('.menu'), nav=$('.top nav');
m.onclick=()=>m.setAttribute('aria-expanded',nav.classList.toggle('open'));
// The phone number is put together here so simple scraper bots don't find it in the page code.
const n=['305','520','9705'];
all('.tel').forEach(a=>{a.textContent=n.join('-');a.href='tel:+1'+n.join('')});

const f=$('#request');
if(f){
  const born=Date.now(), role=$('#role'), sales=$('#sales'), send=$('#send');
  const d=new Date(Date.now()+864e5), iso=[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-');
  $('#day').min=iso;
  const kind=()=>f.elements.kind.value;
  const sync=()=>{
    const c=kind()==='consult';
    all('[data-for]').forEach(e=>{const off=e.dataset.for!==kind();e.hidden=off;e.querySelectorAll('input,select,textarea').forEach(i=>i.disabled=off)});
    $('#daylabel').textContent=c?'Preferred day for the call':'Preferred mediation date';
    send.textContent=c?'Request my free consultation':'Request this mediation date';
    const s=role.value==='sales';sales.hidden=!s;send.disabled=s;send.style.opacity=s?.4:1;
  };
  if(new URLSearchParams(location.search).get('type')==='consult') f.elements.kind.value='consult';
  f.addEventListener('change',sync);sync();
  f.addEventListener('submit',e=>{
    e.preventDefault();
    // Hidden field filled in, or sent in under 3 seconds: treat as a bot.
    if(f.elements.website.value||Date.now()-born<3000||role.value==='sales')return;
    // LAUNCH: send the form to the case manager here, with a server-side bot check.
    $('#donekind').textContent=kind()==='consult'?'consultation request':'mediation request';
    f.hidden=true;const k=$('.done');k.hidden=false;k.focus();k.scrollIntoView({block:'center'});
  });
}
}
