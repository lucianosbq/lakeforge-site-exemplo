const $=s=>document.querySelector(s),i=Number(document.body.dataset.id),inputs=[...document.querySelectorAll('input')];
function update(){
let [a,b]=inputs.map(x=>x.valueAsNumber);
let valid=inputs.every(x=>x.checkValidity()&&Number.isFinite(x.valueAsNumber));let result=[a*b,a*b/60,a*b,Math.max(0,a-b),a*b,a/b][i];
$('output').textContent=valid&&isFinite(result)?new Intl.NumberFormat('pt-BR',{...([1,3].includes(i)?{}:{style:'currency',currency:'BRL'}),minimumFractionDigits:0,maximumFractionDigits:i===1?1:2}).format(result):'Revise os valores';}
inputs.forEach(x=>x.addEventListener('input',update));$('button').onclick=()=>{inputs.forEach(x=>x.value=x.defaultValue);update()};update();
const tags=new URLSearchParams(location.search);
for(let link of document.querySelectorAll('a.btn')){
let url=new URL(link.href);
for(let key of ['utm_medium','utm_source','utm_campaign','utm_content','utm_term']){
let value=tags.get(key);if(value&&/^[\p{L}0-9_. -]{1,80}$/u.test(value))url.searchParams.set(key,value)}
url.searchParams.set('utm_content',document.body.dataset.slug+'-'+link.dataset.place+'-'+(tags.get('utm_content')||'').replace(/[^a-zA-Z0-9_-]/g,'').slice(0,45));link.href=url.href}