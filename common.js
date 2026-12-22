// Shared data + product drawer for all variants
(function(){
const MGR='https://t.me/m77_kg';
const fix={'Tl':'TL','Ii':'II','Vii':'VII','Cf':'CF','Tr':'TR','Dn':'Dn','1906r':'1906R','Gel-kahana':'Gel-Kahana'};
const cap=s=>s.toLowerCase().split(' ').map(w=>{const c=w.charAt(0).toUpperCase()+w.slice(1);return fix[c]||c}).join(' ');
const items=window.KS.items;
items.forEach(x=>{x.brand=/NEW BALANCE/i.test(x.name)?'New Balance':/ASICS/i.test(x.name)?'ASICS':'Nike';
  x.title=cap(x.name.replace(/\s*\/\s*/g,' / ').replace(/\s+/g,' ').trim());
  x.model=x.title.replace(/^(Nike|New Balance|Asics)\s+/i,'');});
const avail=items.filter(x=>!x.sold).sort((a,b)=>b.id-a.id);
const rub=p=>p?p.toLocaleString('ru-RU')+' ₽':'';
const IMG=(n)=>`img/${n}.webp`;

function toast(t){let e=document.getElementById('kt');if(!e){e=document.createElement('div');e.id='kt';e.className='kt';document.body.appendChild(e)}
  e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2500)}

function ensureDrawer(){if(document.getElementById('kd'))return;
  document.body.insertAdjacentHTML('beforeend',`<div class="kd-ov" id="kdo"></div><aside class="kd" id="kd" data-lenis-prevent><div class="kd-h"><span id="kdt">Карточка</span><button id="kdx" aria-label="Закрыть">✕</button></div><div class="kd-b" id="kdb"></div><div class="kd-f" id="kdf"></div></aside>`);
  const c=()=>{kd.classList.remove('on');kdo.classList.remove('on');document.documentElement.classList.remove('kd-lock');window.__lenis&&window.__lenis.start()};
  kdo.onclick=c;kdx.onclick=c;document.addEventListener('keydown',e=>e.key==='Escape'&&c());}

function openP(id){ensureDrawer();
  const x=items.find(i=>i.id==id),all=[...x.imgs,...(x.tag?[x.tag]:[])];let k=0;
  kdt.textContent=x.brand;
  kdb.innerHTML=`<div class="kd-main" id="kdm"><img id="kdi" src="${IMG(all[0])}" alt=""><span class="kd-lbl" id="kdl">01 / ${String(all.length).padStart(2,'0')}</span><button class="kd-nav l" id="kdp">←</button><button class="kd-nav r" id="kdn">→</button><span class="kd-drag">Тяните, чтобы покрутить</span></div>
  <div class="kd-th">${all.map((n,i)=>`<button class="${i?'':'on'}" data-i="${i}"><img src="${IMG(n)}" alt=""></button>`).join('')}</div>
  <h3 class="kd-name">${x.model}</h3><div class="kd-price">${x.sold?'Продано':rub(x.price)}</div>
  <div class="kd-specs"><div><span>Размер</span><b>${x.us||'—'} US</b></div><div><span>Стелька</span><b>${x.cm?x.cm+' см':'—'}</b></div><div><span>Бренд</span><b>${x.brand}</b></div><div><span>Наличие</span><b>${x.sold?'Нет':'1 пара'}</b></div></div>
  ${x.tag?`<button class="kd-tag" id="kdtag"><img src="${IMG(x.tag)}" alt=""><span><b>Бирка с артикулом</b><small>Сверьте код до покупки</small></span></button>`:''}
  <ul class="kd-list"><li>Оригинал, живые фото этой пары</li><li>Дополнительные фото и видео по запросу</li><li>Самара: встреча или отправка, обсудим в чате</li></ul>`;
  const msg=`Здравствуйте! Хочу ${x.title}, размер ${x.us} US. Пара ещё в наличии?`;
  kdf.innerHTML=x.sold?`<a class="kd-btn" href="${MGR}" target="_blank">Спросить похожую пару</a>`:`<button class="kd-btn" id="kdbuy"><span>Купить в Telegram</span><span>${rub(x.price)}</span></button><small>Откроется чат в Telegram с уже готовым сообщением. Останется нажать «Отправить».</small>`;
  const th=kdb.querySelectorAll('.kd-th button');
  const go=i=>{k=(i+all.length)%all.length;kdi.src=IMG(all[k]);kdl.textContent=all[k]===x.tag?'Бирка · артикул':`${String(k+1).padStart(2,'0')} / ${String(all.length).padStart(2,'0')}`;th.forEach((t,j)=>t.classList.toggle('on',j===k))};
  th.forEach(t=>t.onclick=()=>go(+t.dataset.i));kdp.onclick=()=>go(k-1);kdn.onclick=()=>go(k+1);
  // drag to spin through photos
  let sx=null;const m=kdm;m.onpointerdown=e=>{if(e.target.closest('button'))return;sx=e.clientX;m.setPointerCapture(e.pointerId)};
  m.onpointermove=e=>{if(sx===null)return;const d=e.clientX-sx;if(Math.abs(d)>50){go(k+(d<0?1:-1));sx=e.clientX}};m.onpointerup=()=>sx=null;
  if(window.kdtag)kdtag.onclick=()=>{go(all.length-1);kdb.scrollTo({top:0,behavior:'smooth'})};
  if(window.kdbuy)kdbuy.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(msg).catch(()=>{});window.open(MGR+'?text='+encodeURIComponent(msg),'_blank')};
  kd.classList.add('on');kdo.classList.add('on');document.documentElement.classList.add('kd-lock');window.__lenis&&window.__lenis.stop();kdb.scrollTop=0;
}
window.KSX={items,avail,rub,IMG,openP,toast,MGR};
})();
