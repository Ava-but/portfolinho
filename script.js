    const root = document.documentElement;
    const KEY = 'theme';
    const themeBtn = document.getElementById('themeToggle');
    function setTheme(t){ (t==='dark'?root.classList.add('dark'):root.classList.remove('dark')); localStorage.setItem(KEY,t); themeBtn.textContent = t==='dark' ? '🌞 Світла' : '🌓 Тема' }
    setTheme(localStorage.getItem(KEY) || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
    themeBtn.addEventListener('click', ()=> setTheme(root.classList.contains('dark')?'light':'dark'));

    document.getElementById('downloadCV').addEventListener('click', ()=> window.open('/Resume_Volodymyr_Frontend_UA_.pdf','_blank'));
    document.getElementById('downloadCVV').addEventListener('click', ()=> window.open('/Resume_Volodymyr_Frontend_EN.pdf','_blank'));

    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(a => a.addEventListener('click', e => {
      e.preventDefault(); const id = a.getAttribute('href').slice(1); document.getElementById(id)?.scrollIntoView({behavior:'smooth'});
      history.replaceState(null,'','#'+id);
    }));
    const spy = new IntersectionObserver((entries)=>{
      entries.forEach(en=>{
        const id = en.target.id; const l = document.querySelector(`nav a[href="#${id}"]`);
        if(en.isIntersecting){ document.querySelectorAll('nav a').forEach(x=>x.classList.remove('active')); l?.classList.add('active') }
      })
    },{threshold:.6});
    document.querySelectorAll('main section').forEach(s=> spy.observe(s));

    const revealer = new IntersectionObserver((entries,obs)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){ e.target.classList.add('revealed'); obs.unobserve(e.target) }
      })
    },{threshold:.1});
    document.querySelectorAll('section').forEach(s=> revealer.observe(s));
    const tl = document.querySelector('#experience'); const bullets = tl?.querySelectorAll('.tl-item');
    const tlObs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){ tl.classList.add('revealed'); bullets?.forEach((b,i)=> setTimeout(()=> b.classList.add('revealed'), 120*i)); tlObs.disconnect() }
      })
    },{threshold:.3});
    if(tl) tlObs.observe(tl);

    const bars = document.querySelectorAll('.bar > i');
    const barObs = new IntersectionObserver((entries,obs)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){ const t = e.target.getAttribute('data-target'); e.target.style.width = t+'%'; obs.unobserve(e.target) }
      })
    },{threshold:.4});
    bars.forEach(b=> barObs.observe(b));

    function copyText(text){ return navigator.clipboard?.writeText(text) || Promise.reject() }
    document.querySelectorAll('.copyable').forEach(el=>{
      const original = el.innerHTML;
      function success(){ el.dataset.copied='true'; el.innerHTML = '✅ Скопійовано: <strong>'+el.getAttribute('data-copy')+'</strong>'; setTimeout(()=>{el.dataset.copied='false'; el.innerHTML=original}, 1400) }
      el.addEventListener('click', async ()=>{ try{ await copyText(el.getAttribute('data-copy')); success() } catch { success() } });
      el.addEventListener('keydown', e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); el.click() } });
    });

    const toTop = document.getElementById('toTop');
    addEventListener('scroll', ()=>{ window.scrollY > 420 ? toTop.classList.add('visible') : toTop.classList.remove('visible') });
    toTop.addEventListener('click', ()=> scrollTo({top:0, behavior:'smooth'}));

    const twEl = document.getElementById('tw');
    const roles = ['Frontend-розробник','Верстка й анімації','Tailwind / SCSS','JavaScript (ES6)'];
    let ri = 0, p = 0, del = false;
    function tick(){
      const full = roles[ri];
      if(!del){ p++; if(p===full.length+3){ del = true; setTimeout(tick, 600); return; } }
      else { p--; if(p===0){ del=false; ri=(ri+1)%roles.length } }
      twEl.textContent = full.slice(0, Math.max(0, Math.min(p, full.length)));
      setTimeout(tick, del?50:70);
    }
    tick();

    const canvas = document.getElementById('fx'); const ctx = canvas.getContext('2d',{alpha:true});
    let w=0,h=0, particles=[], t=0;
    function resize(){ w = canvas.width = innerWidth * devicePixelRatio; h = canvas.height = (innerHeight*0.5) * devicePixelRatio; ctx.scale(devicePixelRatio, devicePixelRatio) }
    resize(); addEventListener('resize', resize);
    const count = Math.min(160, Math.floor(innerWidth/10));
    for(let i=0;i<count;i++){ particles.push({ x: Math.random()*innerWidth, y: Math.random()*innerHeight*0.5, vx:0, vy:0, a: .25+Math.random()*0.75 }) }
    function loop(){
      t += .003;
      ctx.clearRect(0,0,innerWidth,innerHeight*0.5);
      const g = ctx.createLinearGradient(0,0,innerWidth,0); g.addColorStop(0,'#6c3cff'); g.addColorStop(1,'#00c2ff');
      ctx.fillStyle = g;
      for(const p of particles){
        const ang = Math.sin((p.x*.003)+t*8) + Math.cos((p.y*.003)-t*6);
        p.vx += Math.cos(ang)*.1; p.vy += Math.sin(ang)*.1;
        p.x += p.vx*p.a; p.y += p.vy*p.a;
        p.vx *= .98; p.vy *= .98;
        if(p.x<-20) p.x=innerWidth+20; if(p.x>innerWidth+20) p.x=-20;
        if(p.y<-20) p.y=innerHeight*0.5+20; if(p.y>innerHeight*0.5+20) p.y=-20;
        ctx.globalAlpha = .25;
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, Math.PI*2); ctx.fill();
      }
      requestAnimationFrame(loop);
    }
    loop();

   (function(){
  const toolbar = document.querySelector('.toolbar');
  let lbtn = document.getElementById('langToggleSafe');
  if(!lbtn){
    lbtn = document.createElement('button');
    lbtn.id = 'langToggleSafe';
    lbtn.className = 'btn';
    toolbar && toolbar.appendChild(lbtn);
  }
  const dict = {
    uk:{docTitle:"Портфоліо Володимира | Frontend-розробник",
      name:"Володимир",
      nav:{skills:"Навички",projects:"Проєкти",experience:"Досвід",education:"Освіта",languages:"Мови",contacts:"Контакти"},
      h2:{skills:"Технічні навички",projects:"Приклади проєктів",experience:"Досвід роботи",education:"Освіта",languages:"Мови",contacts:"Контакти"},
      remote:"Працюю віддалено", phone:"Телефон:", copyHint:"Клікніть, щоб скопіювати в буфер.",
      role:["Frontend-розробник","Верстка й анімації","Tailwind / SCSS","JavaScript (ES6)"], range:"(2023 – теперішній час)", btn:"🌐 EN"},
    en:{docTitle:"Volodymyr's Portfolio | Frontend Developer",
      name:"Volodymyr",
      nav:{skills:"Skills",projects:"Projects",experience:"Experience",education:"Education",languages:"Languages",contacts:"Contacts"},
      h2:{skills:"Technical Skills",projects:"Projects",experience:"Work Experience",education:"Education",languages:"Languages",contacts:"Contacts"},
      remote:"Remote work", phone:"Phone:", copyHint:"Click to copy to clipboard.",
      role:["Frontend Developer","Layouts & Animations","Tailwind / SCSS","JavaScript (ES6)"], range:"(2023 – present)", btn:"🌐 UA"}
  };
  const LANGKEY='lang_safe'; let current=localStorage.getItem(LANGKEY)||'uk';

  function setText(el, text){
    if(!el) return;
    const tn=[...el.childNodes].find(n=>n.nodeType===3);
    if(tn) tn.nodeValue=text; else el.textContent=text;
  }

  function apply(lang){
    const d=dict[lang];
    document.title=d.docTitle;
    document.documentElement.lang=lang==='en'?'en':'uk';

    setText(document.querySelector('header h1'), d.name);

    const m=new Map([
      ['#skills', d.nav.skills],['#projects', d.nav.projects],['#experience', d.nav.experience],
      ['#education', d.nav.education],['#languages', d.nav.languages],['#contacts', d.nav.contacts]
    ]);
    m.forEach((txt,hash)=>{ const a=document.querySelector(`nav a[href="${hash}"]`); a&&setText(a,txt); });

    setText(document.querySelector('#skills h2'), d.h2.skills);
    setText(document.querySelector('#projects h2'), d.h2.projects);
    setText(document.querySelector('#experience h2'), d.h2.experience);
    setText(document.querySelector('#education h2'), d.h2.education);
    setText(document.querySelector('#languages h2'), d.h2.languages);
    setText(document.querySelector('#contacts h2'), d.h2.contacts);

  
    setText(document.getElementById('pill-remote'), d.remote);

    setText(document.getElementById('phone-label'), d.phone);
    setText(document.getElementById('copy-hint'), d.copyHint);

    
    const strong=document.querySelector('#experience strong');
    if(strong){
      strong.textContent = strong.textContent.replace(/\(2023\s*[–-]\s*(теперішній час|present)\)/i, d.range);
    }

   
    const tw=document.getElementById('tw');
    if(tw){ tw.textContent=d.role[0]; }
    if(window.roles) window.roles=d.role;

    
    lbtn.textContent=d.btn;
    localStorage.setItem(LANGKEY, lang);
  }

  apply(current);
  lbtn.addEventListener('click', ()=>{ current=current==='uk'?'en':'uk'; apply(current); });
})();