(function(){
var en=document.documentElement.lang==='en';
var mail=atob('aWlqaWlAbWFpbC5ydQ=='),ph=atob('Mzc1MjU1MzU0NDEy');
var go={tg:'https://t.me/+'+ph,wa:'https://wa.me/'+ph,em:'mailto:'+mail};
var t=en?{title:'Genealogy Belarus',hi:'Hello! Tell me who you are looking for.',rule:'Phone calls are not allowed in archive reading rooms, so I reply by text only.',name:'Your name',c:'Telegram (@nickname) or Email',msg:'Your request',ok:'I consent to personal data processing.',send:'Send request',open:'Open chat',close:'Close'}
:{title:'Генеалогия Беларуси',hi:'Здравствуйте! Напишите, кого вы ищете.',rule:'В читальных залах архива звонки запрещены — отвечаю строго текстом.',name:'Ваше имя',c:'Telegram (@ник) или Email',msg:'Ваш запрос',ok:'Согласен(на) на обработку персональных данных.',send:'Отправить заявку',open:'Открыть чат',close:'Закрыть'};
var back=location.href.split('#')[0];
var box=document.createElement('div');box.className='chat';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-label',t.title);
box.innerHTML='<div class="chat-head">'+t.title+'<button type="button" aria-label="'+t.close+'">×</button></div><div class="chat-body"><div class="bubble">'+t.hi+'</div><div class="bubble"><em>'+t.rule+'</em></div><div class="chat-btns"><button type="button" data-go="tg">Telegram</button><button type="button" data-go="wa">WhatsApp</button><button type="button" data-go="em">Email</button></div><form class="req" method="POST"><input type="hidden" name="_subject" value="Быстрая заявка с сайта"><input type="hidden" name="_next"><input name="name" required placeholder="'+t.name+'" aria-label="'+t.name+'"><input name="contact" required placeholder="'+t.c+'" aria-label="'+t.c+'"><textarea name="message" rows="2" required placeholder="'+t.msg+'" aria-label="'+t.msg+'"></textarea><label><input type="checkbox" required>'+t.ok+'</label><button class="send">'+t.send+'</button></form></div>';
box.querySelector('[name=_next]').value=back;
var fab=document.createElement('button');fab.type='button';fab.className='fab';fab.setAttribute('aria-label',t.open);fab.setAttribute('aria-expanded','false');
fab.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><g fill="#8C6A3E"><circle cx="7.5" cy="10.5" r="1.4"/><circle cx="12" cy="10.5" r="1.4"/><circle cx="16.5" cy="10.5" r="1.4"/></g></svg>';
document.body.append(box,fab);
var st=en?{wait:'Sending…',ok:'Thank you! Your request has been sent. I will reply by text.',fail:'The request could not be sent. Please write to me via Telegram, WhatsApp or Email.'}:{wait:'Отправляю…',ok:'Спасибо! Заявка отправлена, отвечу текстом.',fail:'Не удалось отправить заявку. Напишите в Telegram, WhatsApp или на Email.'};
document.querySelectorAll('form.req').forEach(function(f){
 var out=document.createElement('div');out.className='form-status';out.hidden=true;out.setAttribute('role','status');f.appendChild(out);
 f.addEventListener('submit',function(e){
  e.preventDefault();var btn=f.querySelector('button:not([type=button])'),data={_captcha:'false',_template:'table'};
  new FormData(f).forEach(function(v,k){if(k!=='_next'&&k!=='_captcha')data[k]=v});
  btn.disabled=true;out.hidden=false;out.textContent=st.wait;
  fetch('https://formsubmit.co/ajax/'+mail,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)})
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
