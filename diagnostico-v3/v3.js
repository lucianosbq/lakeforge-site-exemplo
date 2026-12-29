const q=s=>document.querySelector(s),fmt=n=>unit==='R$ '?unit+n.toLocaleString('pt-BR'):n+(unit==='%'?'':' ')+unit;
function render(){
let i=q('select').selectedIndex,values=data.map((v,k)=>i===0?v:Math.round(v*(i===1?.77:.54)*(1+.09*Math.sin(k+i)))),last=values.at(-1);
q('#actual').textContent=fmt(last);q('#target').textContent=fmt(goal);
q('#delta').textContent=(last>goal?'+':'')+Math.round((last/goal-1)*100)+'%';
let y=n=>140-117*n/Math.max(...data,goal),points=values.map((n,k)=>[10+k*48,y(n)]),path=points.map(p=>p.join(',')).join(' ');
q('svg').innerHTML='<defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#40cfff" stop-opacity=".44"/><stop offset="1" stop-color="#40cfff" stop-opacity="0"/></linearGradient></defs>'+[20,60,100,140].map(y=>'<path stroke="#335169" d="M10 '+y+'H538"/>').join('')+'<polygon points="10,140 '+path+' 538,140" fill="url(#g)"/><path stroke="#ff954d" stroke-width="2" stroke-dasharray="6 5" d="M10 '+y(goal)+'H538"/><polyline points="'+path+'" fill="none" stroke="#61dbff" stroke-width="3" stroke-linejoin="round"/>'+points.map(([x,y],k)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(k===11?6:3)+'" fill="#b0efff"><title>Semana '+(k+1)+' · '+fmt(values[k])+'</title></circle>').join('');
q('svg').setAttribute('aria-label',values.map((v,i)=>'Semana '+(i+1)+' '+fmt(v)).join(', '))}
q('select').onchange=render;render();
const endpoint='',form=q('form'),button=form.querySelector('button'),notice=q('[role=status]'),fields=form.elements,params=new URLSearchParams(location.search);
let id=crypto.randomUUID();
if(endpoint){button.disabled=false;notice.textContent=''}else{for(const field of fields)field.disabled=true}
fields.aceite.onchange=()=>fields.email.required=fields.aceite.checked;
form.onsubmit=async e=>{
e.preventDefault();if(!endpoint||button.disabled)return;
let data=Object.fromEntries(new FormData(form));data.id=id;data.segmento=form.dataset.segment;data.aceite=fields.aceite.checked;
if(!/^[1-9]{2}9\d{8}$/.test(data.whatsapp.replace(/\D/g,'').replace(/^55(?=\d{11}$)/,''))){notice.textContent='Confira o DDD e os nove dígitos do celular.';fields.whatsapp.focus();return}
for(const k of ['source','medium','campaign','content','term'])data[k]=(params.get('utm_'+k)||'').replace(/[^\p{L}0-9 _.-]/gu,'').slice(0,100);
button.disabled=true;notice.textContent='Enviando…';
try{const res=await fetch(endpoint,{method:'POST',credentials:'omit',body:JSON.stringify(data),signal:AbortSignal.timeout(30000)});const reply=await res.json();if(!res.ok||!reply.ok||reply.id!==id)throw Error();
form.replaceChildren(notice);notice.textContent='Recebemos seu pedido. A equipe da LakeForge entrará em contato pelo WhatsApp para combinar a conversa.'}
catch{button.disabled=false;notice.textContent='Não conseguimos confirmar o envio. Confira os campos e tente novamente em dois minutos.'}
};