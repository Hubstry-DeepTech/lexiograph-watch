{
const r=document.documentElement,b=document.getElementById('lang');
const set=l=>{r.dataset.l=l;r.lang=l==='pt'?'pt-BR':'en';if(b)b.textContent=l==='pt'?'EN':'PT';try{localStorage.setItem('lw-lang',l)}catch(e){}};
let s=null;try{s=localStorage.getItem('lw-lang')}catch(e){}
set(s||((navigator.language||'').toLowerCase().startsWith('pt')?'pt':'en'));
b&&b.addEventListener('click',()=>set(r.dataset.l==='pt'?'en':'pt'));
for(const c of document.querySelectorAll('.stack')){const h=[...c.rows[0].cells].map(x=>x.textContent);for(const tr of [...c.rows].slice(1))[...tr.cells].forEach((td,i)=>td.dataset.l=h[i]||'')}
}