const $=s=>document.querySelector(s),i=Number(document.body.dataset.id),inputs=[...document.querySelectorAll('.calc input')];
function update(){
let [a,b]=inputs.map(x=>x.valueAsNumber);
let valid=inputs.every(x=>x.checkValidity()&&Number.isFinite(x.valueAsNumber));let result=[a*b,a*b/60,a*b,Math.max(0,a-b),a*b,a/b][i];
$('output').textContent=valid&&isFinite(result)?new Intl.NumberFormat('pt-BR',{...([1,3].includes(i)?{}:{style:'currency',currency:'BRL'}),minimumFractionDigits:0,maximumFractionDigits:i===1?1:2}).format(result):'Revise os valores';}
inputs.forEach(x=>x.addEventListener('input',update));$('.calc button').onclick=()=>{inputs.forEach(x=>x.value=x.defaultValue);update()};update();
const tags=new URLSearchParams(location.search);
for(let link of document.querySelectorAll('a.btn')){
let url=new URL(link.href);
for(let key of ['utm_medium','utm_source','utm_campaign','utm_content','utm_term']){
let value=tags.get(key);if(value&&/^[\p{L}0-9_. -]{1,80}$/u.test(value))url.searchParams.set(key,value)}
url.searchParams.set('utm_content',document.body.dataset.slug+'-'+link.dataset.place+'-'+(tags.get('utm_content')||'').replace(/[^a-zA-Z0-9_-]/g,'').slice(0,45));link.href=url.href};
const q=s=>document.querySelector(s);
const endpoint='',form=q('form'),button=form.querySelector('button'),notice=q('[role=status]'),fields=form.elements,params=new URLSearchParams(location.search);
let id=crypto.randomUUID();
if(endpoint){button.disabled=false;notice.textContent=''}else{fields.nome.required=fields.empresa.required=fields.whatsapp.required=false;button.disabled=false;button.firstChild.textContent='Continuar para a agenda ';notice.textContent='Envio direto em configuração. A agenda abre sem transmitir os dados preenchidos.'}
fields.aceite.onchange=()=>fields.email.required=fields.aceite.checked;
form.onsubmit=async e=>{
e.preventDefault();if(!endpoint){location.assign(document.querySelector('a.btn').href);return}if(button.disabled)return;
let data=Object.fromEntries(new FormData(form));data.id=id;data.segmento=form.dataset.segment;data.aceite=fields.aceite.checked;
if(data.nome.trim().length<2||data.empresa.trim().length<2){notice.textContent='Confira o nome completo e a empresa.';return}if(!/^[1-9]{2}9\d{8}$/.test(data.whatsapp.replace(/\D/g,'').replace(/^55(?=\d{11}$)/,''))){notice.textContent='Confira o DDD e os nove dígitos do celular.';fields.whatsapp.focus();return}
for(const k of ['source','medium','campaign','content','term'])data[k]=(params.get('utm_'+k)||'').replace(/[^\p{L}0-9 _.-]/gu,'').slice(0,100);
button.disabled=true;notice.textContent='Enviando…';
try{const res=await fetch(endpoint,{method:'POST',credentials:'omit',body:JSON.stringify(data),signal:AbortSignal.timeout(30000)});const reply=await res.json();if(!res.ok||!reply.ok||reply.id!==id)throw Error();
form.replaceChildren(notice);notice.textContent='Recebemos seu pedido. A equipe da LakeForge entrará em contato pelo WhatsApp para combinar a conversa.'}
catch{button.disabled=false;notice.textContent='Não conseguimos confirmar o envio. Confira os campos e tente novamente em dois minutos.'}
};