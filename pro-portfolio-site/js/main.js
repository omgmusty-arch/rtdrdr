(()=>{
  // Mobile nav
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  if(navToggle && navMenu){
    navToggle.addEventListener('click', ()=>{
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navMenu.classList.toggle('open');
    });
  }

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  }, {threshold: .12});
  revealEls.forEach(el=>io.observe(el));

  // Filters (on work.html)
  const filterBar = document.querySelector('.filters');
  if(filterBar){
    const chips = filterBar.querySelectorAll('.chip');
    const items = document.querySelectorAll('.gallery .card');
    filterBar.addEventListener('click', (e)=>{
      const btn = e.target.closest('.chip');
      if(!btn) return;
      chips.forEach(c=>c.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      items.forEach(it=>{
        it.style.display = (f==='all' || it.dataset.category===f)? '' : 'none';
      });
    });
  }

  // Lightbox (on work.html)
  const lightbox = document.getElementById('lightbox');
  if(lightbox){
    const lbImg = document.getElementById('lightbox-img');
    const lbCaption = document.getElementById('lightbox-caption');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');
    const images = Array.from(document.querySelectorAll('.gallery .card img'));
    let current = -1;

    function open(i){
      const el = images[i];
      if(!el) return;
      lbImg.src = el.getAttribute('src');
      lbImg.alt = el.getAttribute('alt') || '';
      lbCaption.textContent = el.closest('figure')?.querySelector('figcaption')?.textContent || '';
      current = i;
      lightbox.setAttribute('aria-hidden','false');
      document.body.style.overflow='hidden';
    }
    function close(){ lightbox.setAttribute('aria-hidden','true'); document.body.style.overflow=''; }
    function next(){ open((current+1)%images.length); }
    function prev(){ open((current-1+images.length)%images.length); }

    images.forEach((img,i)=>{ img.addEventListener('click', ()=>open(i)); img.style.cursor='zoom-in'; });
    closeBtn?.addEventListener('click', close);
    nextBtn?.addEventListener('click', next);
    prevBtn?.addEventListener('click', prev);
    lightbox.addEventListener('click', (e)=>{ if(e.target===lightbox) close(); });
    window.addEventListener('keydown', (e)=>{
      if(lightbox.getAttribute('aria-hidden')==='false'){
        if(e.key==='Escape') close();
        if(e.key==='ArrowRight') next();
        if(e.key==='ArrowLeft') prev();
      }
    });
  }

  // Upload page logic
  const uploadGrid = document.getElementById('upload-grid');
  const storageKey = 'profioUploads.v1';
  const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');

  function dataURLFromFile(file){
    return new Promise((res, rej)=>{
      const reader = new FileReader();
      reader.onload = e => res(e.target.result);
      reader.onerror = rej;
      reader.readAsDataURL(file);
    });
  }

  async function setSlotImage(card, dataURL){
    const img = card.querySelector('img');
    img.src = dataURL;
    const slot = card.dataset.slot;
    saved[slot] = dataURL;
  }

  function clearSlot(card){
    const img = card.querySelector('img');
    const i = [...uploadGrid.querySelectorAll('.upload-card')].indexOf(card) + 1;
    img.src = `assets/images/placeholder-${(i%16)||16}.jpg`;
    delete saved[card.dataset.slot];
  }

  function hydrate(){
    if(!uploadGrid) return;
    uploadGrid.querySelectorAll('.upload-card').forEach((card, idx)=>{
      const slot = card.dataset.slot;
      if(saved[slot]){
        card.querySelector('img').src = saved[slot];
      }
      const fileInput = card.querySelector('input[type="file"]');
      fileInput?.addEventListener('change', async (e)=>{
        const f = e.target.files?.[0];
        if(f){ setSlotImage(card, await dataURLFromFile(f)); }
      });
      card.querySelector('.clear')?.addEventListener('click', ()=> clearSlot(card));
    });
  }

  if(uploadGrid){
    hydrate();
    document.getElementById('save-all')?.addEventListener('click', ()=>{
      try{
        localStorage.setItem(storageKey, JSON.stringify(saved));
        alert('Saved to your browser.');
      }catch(err){ alert('Could not save. Try fewer/lower-size images.'); }
    });
    document.getElementById('clear-all')?.addEventListener('click', ()=>{
      if(confirm('Clear all uploaded images?')){
        localStorage.removeItem(storageKey);
        Object.keys(saved).forEach(k=>delete saved[k]);
        uploadGrid.querySelectorAll('.upload-card').forEach(clearSlot);
      }
    });
    document.getElementById('bulk-input')?.addEventListener('change', async (e)=>{
      const files = [...(e.target.files||[])];
      const cards = [...uploadGrid.querySelectorAll('.upload-card')];
      for(let i=0;i<files.length && i<cards.length;i++){
        const dataURL = await dataURLFromFile(files[i]);
        await setSlotImage(cards[i], dataURL);
      }
    });
  }
})();
