// 오늘 날짜(한국 시간)로 다음 장날·달력·「오늘 장날」 표시를 채우고, 지도는 화면에 들어올 때 부른다
(()=>{
const DAY=864e5,t0=new Date(Date.now()+9*36e5),now=Date.UTC(t0.getUTCFullYear(),t0.getUTCMonth(),t0.getUTCDate()),W='일월화수목금토';
const on=(d,ms)=>{const n=new Date(ms).getUTCDate();return n<31&&d.includes(n%10)};
const nd=new Date(now),H=document.querySelector('.day');
if(H){const d=H.dataset.day,f=ms=>{const x=new Date(ms);return `${x.getUTCMonth()+1}월 ${x.getUTCDate()}일 ${W[x.getUTCDay()]}요일`};
let n=now+DAY;while(!on(d,n))n+=DAY;const g=(n-now)/DAY,next=`다음 장은 ${f(n)}${g===1?'(내일)':g===2?'(모레)':''}입니다.`;
H.querySelector('.next').textContent=(on(d,now)?'오늘이 장날입니다. ':nd.getUTCDate()===31&&d.includes(1)?'오늘(31일)은 장이 서는지 확인이 필요합니다. ':'')+next;
// 이번 달에 남은 장날이 없으면 다음 달 달력
const m=new Date(n).getUTCMonth()!==nd.getUTCMonth()&&!on(d,now)?1:0,a=new Date(Date.UTC(nd.getUTCFullYear(),nd.getUTCMonth()+m,1)),len=new Date(Date.UTC(a.getUTCFullYear(),a.getUTCMonth()+1,0)).getUTCDate();
let h=`<table><caption>${a.getUTCMonth()+1}월 장날</caption><thead><tr>${[...W].map(w=>`<th scope="col">${w}</th>`).join('')}</tr></thead><tbody><tr>${'<td></td>'.repeat(a.getUTCDay())}`;
for(let i=1;i<=len;i++){const ms=+a+(i-1)*DAY,o=on(d,ms);if(i>1&&new Date(ms).getUTCDay()===0)h+='</tr><tr>';h+=`<td class="${o?'o ':''}${ms<now?'p ':''}${ms===now?'t':''}"${o?` aria-label="${i}일 장날"`:''}><i>${i}</i></td>`}
H.querySelector('.cal').innerHTML=h+'</tr></tbody></table>'}
document.querySelectorAll('[data-d]').forEach(e=>{if(on(e.dataset.d,now))(e.querySelector('h2,h3')||e.querySelector('a,strong')).classList.add('today')});
// 이번 주말: 토·일에 서는 장 묶음을 맨 위로 올린다. 일요일에는 오늘만 보여 준다
const K=document.getElementById('wk');
if(K){const w=nd.getUTCDay(),s=w?[now+(6-w)*DAY,now+(7-w)*DAY]:[now];s.forEach(ms=>{const x=new Date(ms),d=x.getUTCDate(),h=`${x.getUTCMonth()+1}월 ${d}일 ${W[x.getUTCDay()]}요일${ms===now?'(오늘)':''}`,g=document.getElementById('w'+((d-1)%5+1));
if(d===31){const p=document.createElement('section');p.innerHTML=`<h2 class="wk">${h}</h2><p>31일은 장이 서는지가 시장마다 달라 확인이 필요합니다.</p>`;K.append(p);return}
g.querySelector('h2').className='wk';g.querySelector('h2').prepend(h+', ');K.append(g)});
const l=document.querySelector('.wg:not(#wk .wg)');if(l){const h=document.createElement('section');h.innerHTML='<h2>다른 날에 서는 장</h2>';l.before(h)}
document.querySelectorAll('.wt [data-end]').forEach(r=>{if(Date.parse(r.dataset.end)<now)r.remove()})}
const M=document.querySelector('.map');
if(M){const go=()=>{const c=document.createElement('link');c.rel='stylesheet';c.href='/market/lib/leaflet.css';c.onload=()=>{const s=document.createElement('script');s.src='/market/lib/leaflet.js';s.onload=()=>{const p=[+M.dataset.y,+M.dataset.x],k=getComputedStyle(document.documentElement),m=L.map(M,{scrollWheelZoom:false,dragging:!L.Browser.mobile}).setView(p,15);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(m);
L.circleMarker(p,{radius:11,color:k.getPropertyValue('--bg'),weight:3,fillColor:k.getPropertyValue('--on'),fillOpacity:1}).bindTooltip(document.createTextNode(M.dataset.n).textContent.replace(/[<&]/g,''),{permanent:true,direction:'top',offset:[0,-10]}).addTo(m)};document.head.append(s)};document.head.append(c)};
'IntersectionObserver'in window?new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();go()}},{rootMargin:'200px'}).observe(M):go()}
})();
// 시장 이름으로 찾기(/market/)
(()=>{const q=document.getElementById('fq');if(!q)return;const r=document.getElementById('fr'),n=document.getElementById('fn'),A=[...document.querySelectorAll('#all li')];
const go=()=>{const s=q.value.replace(/[^0-9A-Za-z가-힣ㄱ-ㅎㅏ-ㅣ]/g,'');r.replaceChildren();r.hidden=!s;n.textContent='';if(!s)return;
const k=l=>{const x=l.textContent.replace(/\s/g,'');return x===s?0:x.startsWith(s)?1:x.includes(s)?2:3},v=A.filter(l=>l.dataset.k.includes(s)).sort((a,b)=>k(a)-k(b)),u=document.createElement('ul');u.className='ms';v.slice(0,50).forEach(l=>{const i=document.createElement('li'),a=l.querySelector('a').cloneNode(true),t=document.createElement('span');t.textContent=l.dataset.g;i.append(a,t);u.append(i)});r.append(u);
n.textContent=v.length?`${v.length}곳을 찾았습니다.${v.length>50?' 50곳까지 보여 드립니다.':''}`:'찾는 시장이 없습니다. 이름을 줄이거나 지역 이름으로 찾아보세요.'};q.oninput=go;q.value=new URLSearchParams(location.search).get('q')||q.value;if(q.value)go()})();
// 축제: 오늘 기준으로 예정·진행 중·지난 축제 표시
document.querySelectorAll('[data-e][data-s]').forEach(l=>{const t=new Date(Date.now()+9*36e5).toISOString().slice(0,10),e=document.createElement('em');e.className=t>l.dataset.e?'old':'';e.textContent=t<l.dataset.s?'예정':t>l.dataset.e?'지난 축제':'진행 중';l.querySelector('strong').after(e)});
