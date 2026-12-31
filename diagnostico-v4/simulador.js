const menu=document.querySelector('.idioma')
document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}})
for(const a of document.querySelectorAll('.idioma a,.catalog a'))a.href+=location.search+(a.closest('.idioma')?location.hash:'')
if(document.querySelector('.calc')){
const $=s=>document.querySelector(s),i=Number(document.body.dataset.id),inputs=[...document.querySelectorAll('.calc input')];
function update(){
let [a,b,c]=inputs.map(x=>x.valueAsNumber);
let valid=inputs.every(x=>x.checkValidity()&&Number.isFinite(x.valueAsNumber));let result=[a*b,a*b/60,a*b,Math.max(0,a-b),Math.max(0,a-b)*c,b?a/b:0][i];
if(valid && i===5 && b===0){
  $('output').textContent=({en:'No conversions',es:'Sin conversión'})[document.documentElement.lang]||'Sem conversão';
  return;
}
$('output').textContent=valid&&isFinite(result)?new Intl.NumberFormat(document.documentElement.lang,{...([1,3].includes(i)?{}:{style:'currency',currency:'BRL'}),minimumFractionDigits:0,maximumFractionDigits:i===1?1:2}).format(result):({en:'Check your inputs',es:'Revise los valores'})[document.documentElement.lang]||'Revise os valores';}
inputs.forEach(x=>x.addEventListener('input',update));$('.calc button').onclick=()=>{inputs.forEach(x=>x.value=x.defaultValue);update()};update();
const tags=new URLSearchParams(location.search);
for(let link of document.querySelectorAll('a.btn')){
let url=new URL(link.href);
for(let key of ['utm_medium','utm_source','utm_campaign','utm_content','utm_term']){
let value=tags.get(key);if(value&&/^[\p{L}0-9_. -]{1,80}$/u.test(value))url.searchParams.set(key,value)}
url.searchParams.set('utm_content',document.body.dataset.slug+'-'+link.dataset.place+'-'+(tags.get('utm_content')||'').replace(/[^a-zA-Z0-9_-]/g,'').slice(0,45));link.href=url.href};

const priority = $('#priority');
if(priority){
  const links = [...document.querySelectorAll('a.btn, a[href^="https://wa.me/"]')]
    .map(link => [link, link.href]);
  const language = document.documentElement.lang;
  const intro = ({en:'I would like to discuss', es:'Quiero hablar sobre'})[language] || 'Quero conversar sobre';
  const sector = $('.wrap .k').textContent.split('·')[0].trim();
  const topics = [...document.querySelectorAll('.steps h3')];
  const choose = ({en:'Discuss this topic', es:'Hablar de este tema'})[language] || 'Quero discutir esse tema';
  const topicButtons = topics.map((heading,index)=>{
    const button = document.createElement('button');
    button.type='button';
    button.className='choose-topic';
    button.textContent=choose+' →';
    button.setAttribute('aria-label',choose+' — '+heading.textContent);
    button.addEventListener('click',()=>{
      priority.selectedIndex=index+1;
      applyPriority();
      priority.focus({preventScroll:true});
      priority.scrollIntoView({block:'center'});
    });
    heading.parentElement.append(button);
    return button;
  });
  const leadText = $('.priority + p');
  const originalText = leadText.textContent;
  leadText.setAttribute('aria-live','polite');
  function applyPriority(){
    const selected=priority.selectedIndex-1;
    topicButtons.forEach((button,k)=>button.setAttribute('aria-pressed',String(k===selected)));
    leadText.textContent = topics[selected]?.parentElement.querySelector('p').textContent || originalText;

    for (const [link, base] of links){
      if(!priority.value){link.href=base;continue;}
      const url = new URL(base);
      if(url.hostname==='wa.me'){
        url.searchParams.set('text', intro+' '+sector+' — '+priority.selectedOptions[0].textContent+'.');
      } else {
        const content = url.searchParams.get('utm_content') || document.body.dataset.slug;
        url.searchParams.set('utm_content', content.replace(/-$/,'')+'-'+priority.value);
      }
      link.href=url.href;
    }
  }
  priority.addEventListener('change',applyPriority);
  window.addEventListener('pageshow',applyPriority);
  applyPriority();
}
}
