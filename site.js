(()=>{
 const available=new Set(['en','ru']);
 let language='en';
 try{language=localStorage.getItem('dwh.site.language')??(navigator.language.toLowerCase().startsWith('ru')?'ru':'en');}catch{}
 const apply=choice=>{
  language=available.has(choice)?choice:'en';document.documentElement.lang=language;
  document.querySelectorAll('[data-lang]').forEach(node=>{node.hidden=node.dataset.lang!==language;});
  document.querySelectorAll('[data-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.language===language)));
  try{localStorage.setItem('dwh.site.language',language);}catch{}
 };
 document.querySelectorAll('[data-language]').forEach(button=>button.addEventListener('click',()=>apply(button.dataset.language)));
 document.querySelectorAll('[data-copy-email]').forEach(button=>button.addEventListener('click',async()=>{
  const status=document.getElementById('copy-status');
  try{await navigator.clipboard.writeText(button.dataset.copyEmail);status.textContent=language==='ru'?'Адрес скопирован.':'Email address copied.';}
  catch{status.textContent=language==='ru'?'Выделите и скопируйте адрес выше.':'Select and copy the address above.';}
 }));
 apply(language);
})();
