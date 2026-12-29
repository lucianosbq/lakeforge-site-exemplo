const q=s=>document.querySelector(s),fmt=n=>unit==='R$ '?unit+n.toLocaleString('pt-BR'):n+(unit==='%'?'':' ')+unit;
function render(){
let i=q('select').selectedIndex,values=data.map((v,k)=>i===0?v:Math.round(v*(i===1?.77:.54)*(1+.09*Math.sin(k+i)))),last=values.at(-1);
q('#actual').textContent=fmt(last);q('#target').textContent=fmt(goal);
q('#delta').textContent=(last>goal?'+':'')+Math.round((last/goal-1)*100)+'%';
let y=n=>140-117*n/Math.max(...data,goal),points=values.map((n,k)=>[10+k*48,y(n)]),path=points.map(p=>p.join(',')).join(' ');
q('svg').innerHTML='<defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#40cfff" stop-opacity=".44"/><stop offset="1" stop-color="#40cfff" stop-opacity="0"/></linearGradient></defs>'+[20,60,100,140].map(y=>'<path stroke="#335169" d="M10 '+y+'H538"/>').join('')+'<polygon points="10,140 '+path+' 538,140" fill="url(#g)"/><path stroke="#ff954d" stroke-width="2" stroke-dasharray="6 5" d="M10 '+y(goal)+'H538"/><polyline points="'+path+'" fill="none" stroke="#61dbff" stroke-width="3" stroke-linejoin="round"/>'+points.map(([x,y],k)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(k===11?6:3)+'" fill="#b0efff"><title>Semana '+(k+1)+' · '+fmt(values[k])+'</title></circle>').join('');
q('svg').setAttribute('aria-label',values.map((v,i)=>'Semana '+(i+1)+' '+fmt(v)).join(', '))}
q('select').onchange=render;render();
const link=new URL(q('#link').href),params=new URLSearchParams(location.search);
const tags=['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].map(k=>[k,(params.get(k)||'').replace(/[^a-zA-Z0-9_. -]/g,'').slice(0,32)]).filter(x=>x[1]).map(x=>x.join('=')).join('|');
link.searchParams.set('UTM da campanha',tags||'direto');
q('#link').href=link.href.replaceAll('+','%20');q('iframe').src=q('#link').href;