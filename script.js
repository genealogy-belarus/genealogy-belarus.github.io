(function(){
var en=document.documentElement.lang==='en';
var mail=atob('aWlqaWlAbWFpbC5ydQ=='),ph=atob('Mzc1MjU1MzU0NDEy');
var go={tg:'https://t.me/Genealogy_Belarus_Bot',wa:'https://wa.me/'+ph,em:'mailto:'+mail};
var t=en?{title:'Genealogy Belarus',hi:'Hello! Tell me who you are looking for.',rule:'Phone calls are not allowed in archive reading rooms, so I reply by text only.',name:'Your name',c:'Telegram (@nickname) or Email',msg:'Your request',ok:'I consent to personal data processing.',send:'Send request',open:'Open chat',close:'Close'}
:{title:'Генеалогия Беларуси',hi:'Здравствуйте! Напишите, кого вы ищете.',rule:'В читальных залах архива звонки запрещены — отвечаю строго текстом.',name:'Ваше имя',c:'Telegram (@ник) или Email',msg:'Ваш запрос',ok:'Согласен(на) на обработку персональных данных.',send:'Отправить заявку',open:'Открыть чат',close:'Закрыть'};
var back=location.href.split('#')[0];
var box=document.createElement('div');box.className='chat';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-label',t.title);
box.innerHTML='<div class="chat-head">'+t.title+'<button type="button" aria-label="'+t.close+'">×</button></div><div class="chat-body"><div class="bubble">'+t.hi+'</div><div class="bubble"><em>'+t.rule+'</em></div><div class="chat-btns"><button type="button" data-go="tg">Telegram</button><button type="button" data-go="wa">WhatsApp</button><button type="button" data-go="em">Email</button></div><form class="req" method="POST"><input type="hidden" name="_subject" value="Быстрая заявка с сайта"><input type="hidden" name="_next"><input name="name" required placeholder="'+t.name+'" aria-label="'+t.name+'"><input name="contact" required placeholder="'+t.c+'" aria-label="'+t.c+'"><textarea name="message" rows="2" required placeholder="'+t.msg+'" aria-label="'+t.msg+'"></textarea><label><input type="checkbox" required>'+t.ok+'</label><button class="send">'+t.send+'</button></form></div>';
box.querySelector('[name=_next]').value=back;
var fab=document.createElement('button');fab.type='button';fab.className='fab';fab.setAttribute('aria-label',t.open);fab.setAttribute('aria-expanded','false');
fab.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><g fill="#8C6A3E"><circle cx="7.5" cy="10.5" r="1.4"/><circle cx="12" cy="10.5" r="1.4"/><circle cx="16.5" cy="10.5" r="1.4"/></g></svg>';
document.body.append(box,fab);
var st=en?{wait:'Sending…',ok:'Sent.',fail:'Not sent. Please write here:'}:{wait:'Отправляю…',ok:'Отправлено.',fail:'Не отправлено. Напишите сюда:'};
document.querySelectorAll('form.req').forEach(function(f){
 var out=document.createElement('div');out.className='form-status';out.hidden=true;out.setAttribute('role','status');f.appendChild(out);
 f.addEventListener('submit',function(e){
  e.preventDefault();var btn=f.querySelector('button:not([type=button])'),data={access_key:'b635650e-c032-4efa-8d65-30948f1308a7'};
  new FormData(f).forEach(function(v,k){if(k==='_subject')data.subject=v;else if(k.charAt(0)!=='_')data[k]=v});
  btn.disabled=true;out.hidden=false;out.textContent=st.wait;
  var ac=new AbortController();setTimeout(function(){ac.abort()},15000);
  fetch('https://api.web3forms.com/submit',{signal:ac.signal,method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)})
  .then(function(r){return r.json().then(function(d){if(!r.ok||String(d.success)!=='true')throw 0})})
  .then(function(){f.reset();out.textContent=st.ok})
  .catch(function(){out.innerHTML=st.fail+'<br>'+['tg:Telegram','wa:WhatsApp','em:Email'].map(function(x){x=x.split(':');return '<a href="#" data-go="'+x[0]+'">'+x[1]+'</a>'}).join(' · ')})
  .then(function(){btn.disabled=false});
 });
});
function set(o){box.hidden=!o;fab.setAttribute('aria-expanded',o)}
function scroll(){var short=document.documentElement.scrollHeight<=innerHeight+80;fab.classList.toggle('show',short||scrollY>80||!box.hidden)}
addEventListener('scroll',scroll,{passive:true});addEventListener('resize',scroll);scroll();
fab.onclick=function(){set(box.hidden);scroll()};
box.querySelector('.chat-head button').onclick=function(){set(false);scroll()};
var nav=document.getElementById('mainNav'),bg=document.getElementById('burger'),ov=document.querySelector('.nav-overlay');
function menu(o){if(!nav||!bg)return;nav.classList.toggle('open',o);bg.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);if(ov)ov.classList.toggle('open',o)}
addEventListener('click',function(e){
 var g=e.target.closest('[data-go]');
 if(g){e.preventDefault();var u=go[g.dataset.go];if(g.dataset.go==='em')location.href=u;else open(u,'_blank','noopener')}
 if(e.target.closest('#burger'))menu(!nav.classList.contains('open'));else if(nav&&!nav.contains(e.target)||e.target.closest('nav a'))menu(false);
});
addEventListener('keydown',function(e){if(e.key==='Escape'){set(false);menu(false);scroll()}});
})();

(function(){
var en=document.documentElement.lang==='en',root=document.documentElement;
var list=[];['photo%20(N)','photo(N)','photo_N','photo-N','photoN','Photo%20(N)'].forEach(function(p){['jpg','jpeg','png','JPG','webp','JPEG','PNG'].forEach(function(x){list.push(p+'.'+x)})});
document.querySelectorAll('img[data-photo]').forEach(function(i){
 var k=1,n=i.dataset.photo;
 function next(){if(k<list.length)i.src=list[k++].replace('N',n);else i.parentNode.remove()}
 i.addEventListener('error',next);if(i.complete&&!i.naturalWidth)next();
});
document.querySelectorAll('img[data-alt-name]').forEach(function(i){
 var q=['jpeg','png','JPG','webp'].map(function(x){return i.dataset.altName+'.'+x+'?v=9'});q.push(i.dataset.old);
 function next(){if(q.length)i.src=q.shift()}
 i.addEventListener('error',next);if(i.complete&&!i.naturalWidth)next();
});
var strip=document.querySelector('.shots');
document.querySelectorAll('[data-slide]').forEach(function(b){b.onclick=function(){strip.scrollBy({left:b.dataset.slide*strip.clientWidth*.8,behavior:'smooth'})}});
var z=document.createElement('dialog');z.className='zoom';z.innerHTML='<img alt="">';document.body.appendChild(z);
z.onclick=function(e){if(e.target===z){z.close()}else if(z.classList.contains('big')){z.close()}else z.classList.add('big')};
var lens=document.createElement('div');lens.className='lens';document.body.appendChild(lens);
var mouse=matchMedia('(hover:hover) and (pointer:fine)').matches;
document.querySelectorAll('.shot').forEach(function(s){
 var i=s.querySelector('img');
 s.onclick=function(){lens.style.display='none';z.classList.remove('big');z.firstChild.src=i.src;z.firstChild.alt=i.alt;z.showModal()};
 if(!mouse)return;
 s.onmousemove=function(e){var r=i.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  if(x<0||y<0||x>r.width||y>r.height){lens.style.display='none';return}
  var st=lens.style;st.display='block';st.left=e.clientX-95+'px';st.top=e.clientY-95+'px';st.backgroundImage='url("'+i.src+'")';
  st.backgroundSize=r.width*2.5+'px '+r.height*2.5+'px';st.backgroundPosition=(95-x*2.5)+'px '+(95-y*2.5)+'px'};
 s.onmouseleave=function(){lens.style.display='none'};
});
var T=en?{name:'Accessibility',size:'Text size',contrast:'High contrast',links:'Underline links',still:'Stop animations',off:'Turn everything off',read:'Read the page aloud',stop:'Stop reading',hide:'Close form',close:'Close',form:'Accessible request form'}:{name:'Для слабовидящих',size:'Размер текста',contrast:'Высокий контраст',links:'Подчеркнуть ссылки',still:'Отключить анимацию',off:'Отключить всё',read:'Озвучить страницу',stop:'Остановить озвучивание',hide:'Закрыть форму',close:'Закрыть',form:'Доступная форма заявки'};
var saved={};try{saved=JSON.parse(localStorage.getItem('a11y'))||{}}catch(e){}
var btn=document.createElement('button'),pan=document.createElement('div');
btn.type='button';btn.className='a11y-btn';btn.setAttribute('aria-label',T.name);
btn.innerHTML='<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="4" r="1.6"/><path d="M4 8l8 1 8-1M12 9v5l-4 7M12 14l4 7"/></svg>';
pan.className='a11y-panel';pan.hidden=true;pan.setAttribute('role','dialog');pan.setAttribute('aria-label',T.name);
pan.innerHTML='<strong>'+T.name+'</strong><span>'+T.size+'</span><div class="a11y-row"><button type="button" data-size="0">A</button><button type="button" data-size="1">A+</button><button type="button" data-size="2">A++</button></div>'+['contrast','links','still'].map(function(k){return '<button type="button" data-opt="'+k+'">'+T[k]+'</button>'}).join('')+('speechSynthesis' in window?'<button type="button" data-read aria-pressed="false">'+T.read+'</button>':'')+'<a href="'+(en?'contacts-en':'contacts')+'.html#access">'+T.form+'</a><button type="button" data-off>'+T.off+'</button><button type="button" data-x>'+T.close+'</button>';
function apply(){
 var n=saved.size||0;root.classList.toggle('a11y-s1',n===1);root.classList.toggle('a11y-s2',n===2);
 pan.querySelectorAll('[data-size]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.size===n)});
 pan.querySelectorAll('[data-opt]').forEach(function(b){var v=!!saved[b.dataset.opt];root.classList.toggle('a11y-'+b.dataset.opt,v);b.setAttribute('aria-pressed',v)});
 try{localStorage.setItem('a11y',JSON.stringify(saved))}catch(e){}
}
function open_(o){pan.hidden=!o;btn.setAttribute('aria-expanded',o)}
var reading=false,run=0;
function voice(on){
 if(!('speechSynthesis' in window))return;
 speechSynthesis.cancel();reading=on;var me=++run;
 var rb=pan.querySelector('[data-read]');rb.textContent=on?T.stop:T.read;rb.setAttribute('aria-pressed',on);
 if(!on)return;
 var els=[].filter.call(document.querySelectorAll('h1,h2,h3,p,li'),function(e){return !e.closest('nav,header,footer,.chat,.a11y-panel,dialog,form,li li,[hidden]')&&e.getClientRects().length&&e.textContent.trim()});
 els.forEach(function(e,i){var u=new SpeechSynthesisUtterance(e.textContent.trim());u.lang=en?'en-US':'ru-RU';u.rate=.95;
  if(i===els.length-1)u.onend=function(){if(me===run)voice(false)};speechSynthesis.speak(u)});
}
addEventListener('pagehide',function(){voice(false)});
var sec=document.getElementById('access');
function form(){if(sec){sec.hidden=location.hash!=='#access';if(!sec.hidden)sec.scrollIntoView()}}
function hideForm(){if(!sec)return;sec.hidden=true;if(location.hash==='#access')history.replaceState(null,'',location.pathname+location.search)}
if(sec){var cl=document.createElement('button');cl.type='button';cl.className='access-close';cl.textContent='× '+T.hide;cl.onclick=hideForm;sec.querySelector('form').prepend(cl);addEventListener('hashchange',form);form()}
pan.onclick=function(e){var b=e.target.closest('button');if(!b)return;
 if(b.dataset.size)saved.size=+b.dataset.size;else if(b.dataset.opt)saved[b.dataset.opt]=!saved[b.dataset.opt];else if(b.hasAttribute('data-read'))return voice(!reading);else if(b.hasAttribute('data-off')){saved={};voice(false);hideForm()}else{voice(false);hideForm();return open_(false)}
 apply()};
btn.onclick=function(){open_(pan.hidden)};
addEventListener('keydown',function(e){if(e.key==='Escape'){voice(false);open_(false)}});
document.body.append(pan,btn);open_(false);apply();
var main=document.querySelector('main')||document.querySelector('section');
if(main){main.id=main.id||'content';var s=document.createElement('a');s.className='skip';s.href='#'+main.id;s.textContent=en?'Skip to content':'Перейти к содержимому';document.body.prepend(s)}
})();
