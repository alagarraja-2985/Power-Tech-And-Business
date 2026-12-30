const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
let lang=store.get('lang')||'en', theme=store.get('theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
const C=CONFIG, page=document.body.dataset.page;
const i=()=>lang==='ar'?1:0, t=k=>T[k][i()];
const photo=(src,alt)=>`<figure class="ph" data-file="${src}"><img src="${src}" alt="${alt}" onerror="this.remove()"></figure>`;
const list=()=>Object.keys(C.services).filter(k=>C.services[k].show);
const cards=full=>`<div class="rows">${list().map(k=>{const [n,d]=T.s[k][i()];return `<article class="row rv" id="${k}">${photo(C.services[k].image,n)}<div><h3>${n}</h3><p>${d}</p>${full?`<a class="btn" href="contact.html?s=${k}">${t('quote')}</a>`:''}</div></article>`}).join('')}</div>`;
const steps=()=>`<section><h2>${t('how')}</h2><ol class="steps">${T.steps.map(s=>`<li class="rv">${s[i()]}</li>`).join('')}</ol></section>`;
const head=k=>`<div class="title"><h1>${t(k)}</h1></div>`;
const law=()=>`<p class="law">${t('law')}</p>`;
const views={
 index:()=>`<div class="hero"><div><h1>${t('hero')}</h1><p>${t('intro')}</p><a class="btn" href="contact.html">${t('quote')}</a> <a class="btn ghost" href="services.html">${t('services')}</a></div>${photo(C.heroImage,C.name[lang])}</div><div class="stripe"></div><section><h2>${t('services')}</h2>${cards()}</section>${steps()}`,
 about:()=>`${head('about')}<section><p class="lead">${t('aboutText')}</p><h2>${t('values')}</h2><ul class="vals">${T.v.map(v=>`<li class="rv">${v[i()]}</li>`).join('')}</ul></section>${steps()}<section>${law()}</section>`,
 services:()=>`${head('services')}<section>${cards(true)}${law()}</section>`,
 gallery:()=>`${head('gallery')}<section class="grid">${C.gallery.map((g,n)=>photo(g,t('gallery')+' '+(n+1))).join('')}</section>`,
 privacy:()=>`${head('privacy')}<section>${T.pp.map(p=>`<p class="lead">${p[i()]}</p>`).join('')}<p><a href="mailto:${C.email}">${C.email}</a></p></section>`,
 contact:()=>{const q=new URLSearchParams(location.search).get('s');return `${head('contact')}<section class="two"><form>
 ${['name','tel','mail','vehicle'].map(f=>`<label>${t(f)}<input name="${f}" type="${f==='tel'?'tel':f==='mail'?'email':'text'}" ${f==='name'||f==='tel'?'required':''}></label>`).join('')}
 <label>${t('need')}<textarea name="need" rows="4" required>${T.s[q]?T.s[q][i()][0]:''}</textarea></label>
 <label class="check"><input type="checkbox" required><span>${t('consent')} <a href="privacy.html">${t('privacy')}</a></span></label>
 <button class="btn" value="wa">${t('send')}</button> <button class="btn ghost" value="mail">${t('byMail')}</button><small>${t('photos')}</small></form>
 <address><p><a dir="ltr" href="tel:${C.phone.replace(/\s/g,'')}">${C.phone}</a></p><p><a href="mailto:${C.email}">${C.email}</a></p><p>${C.address[lang]}</p><p>${C.hours[lang]}</p>${C.mapUrl?`<a class="btn" href="${C.mapUrl}" target="_blank" rel="noopener">${t('map')}</a>`:''}</address></section>`}
};
function render(){
 const d=document.documentElement;d.lang=lang;d.dir=i()?'rtl':'ltr';d.dataset.theme=theme;
 document.title=`${t(page==='index'?'home':page)} | ${C.name[lang]} | ${i()?'مسقط':'Muscat, Oman'}`;
 document.querySelector('header').innerHTML=`<a class="brand" href="index.html"><img src="${C.logo}" alt="" onerror="this.remove()"><b>${C.name[lang]}</b></a><button id="menu" aria-label="Menu">☰</button><nav>${['home','about','services','gallery','contact'].map(k=>{const f=k==='home'?'index':k;return `<a href="${f}.html" class="${f===page?'on':''}">${t(k)}</a>`}).join('')}</nav><button id="lg">${i()?'English':'العربية'}</button><button id="th" aria-label="Light / dark">${theme==='dark'?'☀':'☾'}</button>`;
 document.querySelector('main').innerHTML=views[page]();
 document.querySelector('footer').innerHTML=`<b>${C.name[lang]}</b><span>${C.address[lang]}</span>${C.crNumber?`<span>${t('cr')}: ${C.crNumber}</span>`:''}<a href="privacy.html">${t('privacy')}</a><span class="copy">Copyright © ${new Date().getFullYear()} ${C.name[lang]}</span><a class="float" href="https://wa.me/${C.whatsapp}" target="_blank" rel="noopener">${t('wa')}</a>`;
 lg.onclick=()=>{lang=i()?'en':'ar';store.set('lang',lang);render()};
 th.onclick=()=>{theme=theme==='dark'?'light':'dark';store.set('theme',theme);render()};
 menu.onclick=()=>document.querySelector('nav').classList.toggle('open');
 const f=document.querySelector('form');
 if(f)f.onsubmit=e=>{e.preventDefault();const msg=['name','tel','mail','vehicle','need'].map(k=>`${t(k)}: ${f.elements[k].value}`).join('\n'),x=encodeURIComponent(msg);
  if(e.submitter.value==='wa')window.open(`https://wa.me/${C.whatsapp}?text=${x}`,'_blank');else location.href=`mailto:${C.email}?subject=${encodeURIComponent(t('quote'))}&body=${x}`};
 const io=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}));
 document.querySelectorAll('.rv').forEach(e=>io.observe(e));
}
render();
