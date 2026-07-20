(() => {
  const scriptElement = document.currentScript || [...document.scripts].find((s) => s.src.includes('/components/menu.js'));
  const scriptRoot = new URL('../', scriptElement?.src || location.href);
  const isFile = location.protocol === 'file:';
  const hrefFor = (route, hash = '') => {
    if (!isFile) return `${route}${hash}`;
    const map = {
      '/': 'index.html',
      '/about-us/': 'about-us/index.html',
      '/packages/': 'packages/index.html',
      '/contact/': 'contact/index.html',
      '/faq/': 'faq/index.html',
      '/privacy-policy/': 'privacy-policy/index.html'
    };
    return new URL((map[route] || route.replace(/^\//,'')) + hash, scriptRoot).href;
  };

  const STYLE_ID = 'promklod-menu-styles';
  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      promklod-menu{display:block;min-height:0}.pk-skip{position:fixed;left:1rem;top:-5rem;z-index:1000;padding:.7rem 1rem;border-radius:999px;background:#fff;color:#655a53;text-decoration:none;font:500 .75rem/1.2 "Mitr",sans-serif;transition:top .2s}.pk-skip:focus{top:1rem}
      #main-nav.pk-nav{position:fixed;top:1rem;left:0;right:0;z-index:80;display:flex;justify-content:center;padding:0 1rem;opacity:0;transform:translate3d(0,-14px,0);will-change:opacity,transform;font-family:"Mitr","Nunito Sans",sans-serif}
      #main-nav.pk-nav.is-ready{animation:pkNavIntro .82s cubic-bezier(.16,1,.3,1) .3s forwards}#main-nav .pk-nav-inner{box-sizing:border-box;width:100%;max-width:1400px;min-height:3.75rem;padding:.8rem 2rem;border-radius:999px;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;background:rgba(244,239,234,.86);border:1px solid rgba(255,255,255,.62);backdrop-filter:blur(13px);-webkit-backdrop-filter:blur(13px);box-shadow:0 4px 30px rgba(0,0,0,.035);transition:max-width .65s ease,border-radius .65s ease,background .65s ease,padding .65s ease,border-color .65s ease}
      #main-nav.is-scrolled{top:0;padding:0}#main-nav.is-scrolled .pk-nav-inner{max-width:100%;border-radius:0;padding:.82rem 2.5rem;background:rgba(255,255,255,.95);border-color:transparent;border-bottom:1px solid rgba(0,0,0,.045)}.pk-brand{justify-self:start;color:#9a8779;text-decoration:none;font-size:1.02rem;font-weight:600;letter-spacing:.2em;white-space:nowrap}.pk-menu-links{justify-self:center;display:flex;gap:2rem;align-items:center;white-space:nowrap}.pk-menu-actions{justify-self:end;display:flex;gap:1.1rem;align-items:center;white-space:nowrap}.nav-link{position:relative;color:#a49386;text-decoration:none;font-size:.76rem;font-weight:500;letter-spacing:.035em;transition:color .28s ease;white-space:nowrap}.nav-link:hover,.nav-link.is-active{color:#4a4843}.nav-link.is-active::before{content:'';position:absolute;left:50%;bottom:-.62rem;width:.28rem;height:.28rem;border-radius:50%;background:#c98f96;transform:translateX(-50%)}
      .language-switch{display:inline-flex;align-items:center;padding:.22rem;border-radius:999px;border:1px solid rgba(164,147,134,.28);background:rgba(255,255,255,.58)}.lang-btn{min-width:2rem;height:1.8rem;padding:0 .5rem;border:0;border-radius:999px;color:#9a8779;background:transparent;font:600 .68rem/1 "Nunito Sans",sans-serif;cursor:pointer;transition:all .22s ease}.lang-btn:hover{color:#5f5752}.lang-btn.active{color:#5f5752;background:#fff;box-shadow:0 4px 14px rgba(91,76,65,.10)}.pk-mobile-actions{justify-self:end;display:none;align-items:center;gap:.65rem}.pk-menu-toggle{width:2.2rem;height:2.2rem;border:0;background:transparent;color:#8f7d70;display:inline-grid;place-items:center;cursor:pointer}.pk-mobile-panel{display:none;position:absolute;top:calc(100% + .55rem);right:1rem;min-width:13rem;padding:.75rem;border-radius:1.25rem;background:rgba(255,255,255,.97);border:1px solid rgba(164,147,134,.18);box-shadow:0 18px 55px rgba(80,66,57,.12);backdrop-filter:blur(14px)}.pk-mobile-panel.is-open{display:grid;gap:.25rem}.pk-mobile-panel a{padding:.72rem .8rem;border-radius:.8rem;color:#786a61;text-decoration:none;font-size:.78rem}.pk-mobile-panel a:hover,.pk-mobile-panel a.is-active{background:#f7f1ec;color:#4f4945}.pk-page-leaving{opacity:0;transition:opacity .24s ease}
      @keyframes pkNavIntro{to{opacity:1;transform:none}}@media(max-width:900px){#main-nav .pk-nav-inner{grid-template-columns:1fr auto;padding:.72rem 1.1rem}.pk-menu-links,.pk-menu-actions{display:none}.pk-mobile-actions{display:flex}.pk-brand{font-size:.92rem}.pk-nav{position:relative}.pk-mobile-panel{display:none}}
      @media(prefers-reduced-motion:reduce){#main-nav.pk-nav{opacity:1;transform:none}.pk-page-leaving{transition:none}}
    `;
    document.head.appendChild(style);
  }

  const labels = {
    th:{home:'หน้าแรก',about:'เกี่ยวกับเรา',packages:'แพ็กเกจ',contact:'ติดต่อเรา',open:'เปิดเมนู',skip:'ข้ามไปยังเนื้อหา'},
    en:{home:'Home',about:'About',packages:'Packages',contact:'Contact',open:'Open menu',skip:'Skip to content'}
  };
  const pathKey = () => {
    const p = location.pathname.toLowerCase();
    if (p.includes('about-us')) return 'about';
    if (p.includes('packages') || p.includes('baby-nest') || p.includes('baby-bloom') || p.includes('baby-dream') || p.includes('baby-choice')) return 'packages';
    if (p.includes('contact')) return 'contact';
    return 'home';
  };

  class PromklodMenu extends HTMLElement {
    connectedCallback(){
      if(this.dataset.ready)return;this.dataset.ready='true';
      const lang=localStorage.getItem('promklod-lang')==='en'?'en':'th';document.documentElement.lang=lang;
      this.innerHTML=`<a class="pk-skip" href="#main-content" data-skip></a><nav id="main-nav" class="pk-nav" aria-label="Main navigation"><div class="pk-nav-inner"><a class="pk-brand" href="${hrefFor('/')}">PROMKLOD</a><div class="pk-menu-links"><a class="nav-link" data-menu-key="home" href="${hrefFor('/')}"></a><a class="nav-link" data-menu-key="about" href="${hrefFor('/about-us/')}"></a><a class="nav-link" data-menu-key="packages" href="${hrefFor('/packages/')}"></a><a class="nav-link" data-menu-key="contact" href="${hrefFor('/contact/')}"></a></div><div class="pk-menu-actions"><div class="language-switch" aria-label="Language"><button class="lang-btn" type="button" data-lang="th">TH</button><button class="lang-btn" type="button" data-lang="en">EN</button></div></div><div class="pk-mobile-actions"><div class="language-switch"><button class="lang-btn" type="button" data-lang="th">TH</button><button class="lang-btn" type="button" data-lang="en">EN</button></div><button class="pk-menu-toggle" type="button" aria-expanded="false"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg></button></div><div class="pk-mobile-panel" aria-hidden="true"><a data-menu-key="home" href="${hrefFor('/')}"></a><a data-menu-key="about" href="${hrefFor('/about-us/')}"></a><a data-menu-key="packages" href="${hrefFor('/packages/')}"></a><a data-menu-key="contact" href="${hrefFor('/contact/')}"></a></div></div></nav>`;
      const active=pathKey();this.querySelectorAll('[data-menu-key]').forEach(a=>{a.classList.toggle('is-active',a.dataset.menuKey===active);if(a.dataset.menuKey===active)a.setAttribute('aria-current','page')});
      const nav=this.querySelector('#main-nav');const update=()=>nav.classList.toggle('is-scrolled',scrollY>80);update();addEventListener('scroll',update,{passive:true});
      const toggle=this.querySelector('.pk-menu-toggle'),panel=this.querySelector('.pk-mobile-panel');toggle?.addEventListener('click',()=>{const open=!panel.classList.contains('is-open');panel.classList.toggle('is-open',open);panel.setAttribute('aria-hidden',String(!open));toggle.setAttribute('aria-expanded',String(open))});
      this.querySelectorAll('.lang-btn').forEach(btn=>btn.addEventListener('click',()=>{const next=btn.dataset.lang==='en'?'en':'th';localStorage.setItem('promklod-lang',next);document.documentElement.lang=next;this.setLanguage(next);document.dispatchEvent(new CustomEvent('promklod:language',{detail:{lang:next}}))}));
      this.querySelectorAll('a[href]').forEach(link=>link.addEventListener('click',e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const url=new URL(link.href,location.href);if(url.origin!==location.origin||url.protocol==='file:')return;const same=url.pathname===location.pathname&&url.search===location.search;if(same)return;e.preventDefault();document.body.classList.add('pk-page-leaving');setTimeout(()=>location.href=url.href,matchMedia('(prefers-reduced-motion:reduce)').matches?0:220)}));
      this.setLanguage(lang);requestAnimationFrame(()=>requestAnimationFrame(()=>nav.classList.add('is-ready')));
    }
    setLanguage(lang){const l=lang==='en'?'en':'th';this.querySelectorAll('[data-menu-key]').forEach(el=>el.textContent=labels[l][el.dataset.menuKey]);this.querySelectorAll('.lang-btn').forEach(btn=>btn.classList.toggle('active',btn.dataset.lang===l));const t=this.querySelector('.pk-menu-toggle');if(t)t.setAttribute('aria-label',labels[l].open);const s=this.querySelector('[data-skip]');if(s)s.textContent=labels[l].skip;}
  }
  if(!customElements.get('promklod-menu'))customElements.define('promklod-menu',PromklodMenu);
})();