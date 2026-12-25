(() => {
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const toast=$('.toast');let toastTimer;
 const notify=m=>{if(!toast)return;toast.textContent=m;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2400)};
 $$('[data-demo-action]').forEach(b=>b.addEventListener('click',()=>notify(b.dataset.demoAction)));
 // Daymark: working focus timer and task progress
 if($('#timer')){
  let seconds=1500,interval=null,running=false;
  const display=()=>$('#timer').textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
  const paint=()=>{const ring=$('.timer-ring');ring.style.background='conic-gradient(#8278e9 '+((1500-seconds)/1500*360)+'deg,#e9e8f6 0deg)'};
  $('#timer-toggle').addEventListener('click',()=>{if(running){clearInterval(interval);running=false;$('#timer-toggle').textContent='Resume focus'}else{running=true;$('#timer-toggle').textContent='Pause session';interval=setInterval(()=>{seconds=Math.max(0,seconds-1);display();paint();if(!seconds){clearInterval(interval);running=false;$('#timer-toggle').textContent='Start again';notify('Focus block complete. Take a comfortable break.')}},1000)}});
  $('#timer-reset').addEventListener('click',()=>{clearInterval(interval);running=false;seconds=1500;display();paint();$('#timer-toggle').textContent='Start focus'});
  const update=()=>{const done=$$('[data-study]:checked').length,total=$$('[data-study]').length;$('#done-count').textContent=done;$('#week-progress').style.width=(total?done/total*100:0)+'%';$$('[data-study]').forEach(c=>c.closest('.study-task').classList.toggle('complete',c.checked))};
  $$('[data-study]').forEach(c=>c.addEventListener('change',update));
  $('#add-study').addEventListener('click',()=>{const name=prompt('What would you like to work on?');if(!name||!name.trim())return;const row=document.createElement('label');row.className='study-task';row.innerHTML='<input type="checkbox" data-study><span class="task-time">NEW</span><span class="task-copy"><b></b><small>Personal · your next step</small></span><span class="task-tag violet">ADDED</span>';row.querySelector('b').textContent=name.trim();row.querySelector('input').addEventListener('change',update);$('#study-list').append(row);update();notify('Added to today’s sessions')});
  $$('[data-scroll]').forEach(b=>b.addEventListener('click',()=>$(b.dataset.scroll)?.scrollIntoView({behavior:'smooth'})));
  const now=new Date();$('#day-date').textContent=now.toLocaleDateString('en-IN',{weekday:'long',month:'short'}).toUpperCase();
 }
 // Bookwell: complete interactive sample selection flow
 if($('#summary-service')){
  let service='Consultation',duration='30 min',price='₹500',date='Mon 29',time='09:30 AM',week=0;
  const sync=()=>{$('#summary-service').textContent=service;$('#summary-duration').textContent=duration;$('#summary-price').textContent=price;$('#summary-date').textContent=date;$('#summary-time').textContent=time};
  $$('[data-service]').forEach(b=>b.addEventListener('click',()=>{$$('[data-service]').forEach(x=>x.classList.toggle('chosen',x===b));service=b.dataset.service;duration=b.dataset.duration;price=b.querySelector('strong').textContent;sync()}));
  const dates=[['Mon 29','Tue 30','Wed 31','Thu 01','Fri 02'],['Mon 05','Tue 06','Wed 07','Thu 08','Fri 09'],['Mon 12','Tue 13','Wed 14','Thu 15','Fri 16']];
  const renderDates=()=>{$('#date-options').innerHTML='';dates[((week%3)+3)%3].forEach((d,i)=>{const b=document.createElement('button');b.className='date-option'+(d===date?' active':'');b.dataset.date=d;b.innerHTML='<small>'+d.split(' ')[0].toUpperCase()+'</small><b>'+d.split(' ')[1]+'</b>';b.addEventListener('click',()=>{date=d;$$('.date-option').forEach(x=>x.classList.toggle('active',x===b));sync()});$('#date-options').append(b)});$('#week-label').textContent=week===0?'THIS WEEK':'WEEK '+(week+1)};
  $('#prev-week').addEventListener('click',()=>{week=Math.max(0,week-1);date=dates[week%3][0];renderDates();sync()});
  $('#next-week').addEventListener('click',()=>{week=(week+1)%3;date=dates[week][0];renderDates();sync()});
  $$('.slot').forEach(b=>b.addEventListener('click',()=>{$$('.slot').forEach(x=>x.classList.toggle('active',x===b));time=b.textContent;sync()}));
  $('#confirm-booking').addEventListener('click',()=>notify('Sample booking confirmed: '+service+' · '+date+' at '+time+'. No real booking was made.'));
  sync();
 }
 // Homebase: tab navigation, persistent local notes, task creation, habit toggles
 if($('.home-layout')){
  const tabs=$$('[data-home-tab]'),panels=$$('[data-home-panel]');
  const show=name=>{tabs.forEach(t=>t.classList.toggle('active',t.dataset.homeTab===name));panels.forEach(p=>{p.hidden=p.dataset.homePanel!==name;p.classList.toggle('active',!p.hidden)});if(name==='tasks')renderTasks()};
  tabs.forEach(t=>t.addEventListener('click',()=>show(t.dataset.homeTab)));
  $$('[data-home-tab]').filter(x=>x.dataset.homeTab==='tasks').forEach(b=>b.addEventListener('click',()=>show('tasks')));
  $$('[data-home-check]').forEach(c=>c.addEventListener('change',()=>{c.closest('label').classList.toggle('checked',c.checked);updateStats()}));
  const tasks=[{name:'Send the project update',done:false},{name:'Pick up a few groceries',done:false},{name:'Read a few pages',done:false}];
  const renderTasks=()=>{$('#full-task-list').innerHTML='';tasks.forEach((t,i)=>{const row=document.createElement('label');const cb=document.createElement('input');cb.type='checkbox';cb.checked=t.done;cb.addEventListener('change',()=>{t.done=cb.checked;renderTasks();updateStats()});const span=document.createElement('span');span.textContent=t.name;if(t.done)span.className='finished';row.append(cb,span);$('#full-task-list').append(row)})};
  const updateStats=()=>{const open=tasks.filter(t=>!t.done).length+$$('[data-home-check]:checked').length;$('#open-tasks').textContent=String(open).padStart(2,'0')};
  $('#create-home-task').addEventListener('click',()=>{const input=$('#new-home-task'),name=input.value.trim();if(!name){input.focus();return}tasks.push({name,done:false});input.value='';renderTasks();updateStats();notify('Task added to your list')});
  $('#new-home-task').addEventListener('keydown',e=>{if(e.key==='Enter')$('#create-home-task').click()});
  const note=$('#quick-note'),saved=localStorage.getItem('homebase-quick-note');if(saved!==null)note.value=saved;
  $('#save-note').addEventListener('click',()=>{localStorage.setItem('homebase-quick-note',note.value);$('#note-status').textContent='JUST SAVED';notify('Your note is saved in this browser')});
  $('#save-long-note').addEventListener('click',()=>{localStorage.setItem('homebase-long-note',$('#notes-editor').value);$('#long-note-status').textContent='Saved in this browser preview.';notify('Note saved')});
  const long=localStorage.getItem('homebase-long-note');if(long!==null)$('#notes-editor').value=long;
  $$('[data-habit]').forEach(b=>b.addEventListener('click',()=>{b.classList.toggle('done');b.querySelector('i').textContent=b.classList.contains('done')?'✓':'＋';const count=$$('[data-habit].done').length;$('#habit-count').innerHTML=count+' <i>days</i>'}));
  updateStats();renderTasks();
 }
 // Smooth anchor navigation for other demo pages
 $$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const target=$(a.getAttribute('href'));if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth'})}}));
})();