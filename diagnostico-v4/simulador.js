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
const form=document.querySelector('#contato form'),button=form.querySelector('button'),notice=form.querySelector('[role=status]'),fields=form.elements;
fields.aceite.onchange=()=>fields.email.required=fields.aceite.checked;
button.disabled=false;
form.onsubmit=e=>{
e.preventDefault();const data=Object.fromEntries(new FormData(form));
if(!/^[1-9]{2}9\d{8}$/.test(data.whatsapp.replace(/\D/g,'').replace(/^55(?=\d{11}$)/,''))){notice.textContent='Confira o DDD e os nove dígitos do celular.';fields.whatsapp.focus();return}
if(data.nome.trim().length<2||data.empresa.trim().length<2){notice.textContent='Confira seu nome e a empresa.';return}
const msg=['Solicito uma conversa com a LakeForge.','Segmento: '+form.dataset.segment,'Nome completo: '+data.nome,'Nome da empresa: '+data.empresa,'WhatsApp: '+data.whatsapp,'E-mail: '+(data.email||'Não informado'),'Aceite de marketing: '+(fields.aceite.checked?'Sim':'Não'),'Origem: Site'].join('\r\n');
notice.textContent='Confirme o envio no aplicativo de e-mail. Se ele não abrir, use comercial@lakeforge.com.br ou agende diretamente.';
location.href='mailto:comercial@lakeforge.com.br?subject='+encodeURIComponent('Diagnóstico LakeForge | '+form.dataset.segment)+'&body='+encodeURIComponent(msg)
};