(() => {
  'use strict';

  function initialize() {
    const deck = document.getElementById('deck');
    const slides = Array.from(deck.querySelectorAll('.frame'));
    if (!slides.length) return;
    const get = id => document.getElementById(id);
    const counter = get('counter');
    const previous = get('prevBtn');
    const next = get('nextBtn');
    const contents = get('tocBtn');
    const notesButton = get('noteBtn');
    const fullscreen = get('fullBtn');
    const panel = get('panel');
    const title = get('panelTitle');
    const body = get('panelBody');
    const close = get('closeBtn');
    const twoDigits = value => String(value).padStart(2, '0');
    let speakerData = [];
    try {
      speakerData = JSON.parse(get('speakerData').textContent);
    } catch {
      notesButton.hidden = true;
    }
    function fitSlide(slide){
      const img=Array.from(slide?.querySelectorAll('.photo img[data-points]') || []).find(item=>!item.closest('[hidden]'));
      if(!img)return;
      const mat=img.parentElement;
      if(mat.querySelector('canvas'))return;
      if(!img.naturalWidth){img.addEventListener('load',()=>fitSlide(slide),{once:true});return;}
      const src=document.createElement('canvas'), dest=document.createElement('canvas');
      src.width=img.naturalWidth;src.height=img.naturalHeight;
      const src2=src.getContext('2d',{willReadFrequently:true});
      src2.drawImage(img,0,0);
      let field;
      try {field=src2.getImageData(0,0,src.width,src.height).data;}catch{ return; }
      const sw=src.width, sh=src.height;
      src.width=src.height=1;
      const points=JSON.parse(img.dataset.points).map(([x,y])=>[x*sw/460,y*sh/345]);
      const [[a,b],[c,d],[e,f],[g,h]]=points;
      const i=c-e,j=g-e,k=a-c+e-g,l=d-f,m=h-f,n=b-d+f-h;
      const q=(k*m-j*n)/(i*m-j*l),r=(i*n-k*l)/(i*m-j*l);
      const ax=c-a+q*c, bx=g-a+r*g, ay=d-b+q*d, by=h-b+r*h;
      const W=dest.width=1920, H=dest.height=img.alt.includes("연표")?843:1080;
      const target=dest.getContext('2d'), view=target.createImageData(W,H),rgb=view.data;
      let z=0;
      for(let yy=0;yy<H;yy++){
        const v=yy/H,x0=a+bx*v,y0=b+by*v,w0=1+r*v;
        for(let xx=0;xx<W;xx++){
          const u=xx/W,inv=1/(w0+q*u);
          const x=(x0+ax*u)*inv,y=(y0+ay*u)*inv,xi=x|0,yi=y|0;
          const dx=x-xi,dy=y-yi,idx=(sw*yi+xi)*4,below=idx+sw*4;
          for(let channel=0;channel<3;channel++){
            const A=field[idx+channel],B=field[below+channel];
            const top=A+(field[idx+channel+4]-A)*dx,bot=B+(field[below+channel+4]-B)*dx;
            rgb[z++]=top+(bot-top)*dy;
          }
          rgb[z++]=255;
        }
      }
      target.putImageData(view,0,0);
      dest.setAttribute('aria-hidden','true');
      mat.appendChild(dest);mat.classList.add('fitted');
    }
    window.addEventListener('beforeprint',()=>slides.forEach(fitSlide));

    for (const button of deck.querySelectorAll('.ctx-switch')) {
      button.addEventListener('click', () => {
        const current = button.closest('.pair');
        const nextView = get(button.getAttribute('aria-controls'));
        if (!current || !nextView) return;
        current.hidden = true;
        nextView.hidden = false;
        fitSlide(nextView.closest('.frame'));
        nextView.querySelector('.ctx-switch').focus({preventScroll:true});
      });
    }
    let active = -1;
    let panelOpener = null;

    contents.setAttribute('aria-label', '목차');
    notesButton.setAttribute('aria-label', '발표 메모');
    [contents, notesButton].forEach(button => {
      button.setAttribute('aria-controls', 'panel');
      button.setAttribute('aria-haspopup', 'dialog');
    });
    panel.setAttribute('aria-labelledby', 'panelTitle');
    counter.setAttribute('aria-live', 'polite');
    counter.setAttribute('aria-atomic', 'true');

    function indexFromLocation() {
      const index = slides.findIndex(slide => '#' + slide.id === location.hash);
      return index === -1 ? 0 : index;
    }

    function activate(index) {
      if (active === index) return;
      const old = slides[active];
      const moveFocus = old && old.contains(document.activeElement);
      active = index;
      slides.forEach((slide, i) => {
        const current = i === active;
        slide.classList.toggle('current', current);
        slide.inert = !current;
        slide.setAttribute('aria-hidden', String(!current));
      });
      previous.disabled = active === 0;
      next.disabled = active === slides.length - 1;
      counter.textContent = twoDigits(active + 1) + ' / ' + twoDigits(slides.length);
      counter.setAttribute('aria-label', (active + 1) + '장 / 전체 ' + slides.length + '장');
      fitSlide(slides[active]); slides[active].scrollTop = 0;
      deck.scrollTop = 0;
      if (moveFocus) {
        slides[active].setAttribute('tabindex', '-1');
        slides[active].focus({preventScroll: true});
      }
    }

    function goTo(index) {
      if (index < 0 || index >= slides.length || index === active) return;
      const hash = '#' + slides[index].id;
      try {
        history.pushState(null, '', hash);
      } catch {
        location.hash = hash;
      }
      activate(index);
    }

    function openPanel(opener, label) {
      panelOpener = opener;
      title.textContent = label;
      body.replaceChildren();
      panel.showModal();
    }

    function appendText(tag, text, className, parent) {
      const element = document.createElement(tag);
      element.textContent = text;
      if (className) element.className = className;
      parent.appendChild(element);
      return element;
    }

    contents.addEventListener('click', () => {
      openPanel(contents, '목차');
      const list = document.createElement('ol');
      list.className = 'contents-list';
      body.appendChild(list);
      slides.forEach((slide, i) => {
        const item = list.appendChild(document.createElement('li'));
        const button = item.appendChild(document.createElement('button'));
        button.type = 'button';
        if (i === active) button.setAttribute('aria-current', 'page');
        appendText('span', twoDigits(i + 1), 'contents-index', button);
        appendText('span', slide.dataset.title || (i + 1) + '장', 'contents-title', button);
        button.addEventListener('click', () => {
          panel.close();
          goTo(i);
        });
      });
      const currentItem = list.querySelector('[aria-current="page"]');
      currentItem.focus({preventScroll: true});
      currentItem.scrollIntoView({block: 'nearest'});
    });

    notesButton.addEventListener('click', () => {
      const note = speakerData[active];
      if (!note) return;
      openPanel(notesButton, '발표 메모');
      const label = twoDigits(active + 1) + ' / ' + twoDigits(slides.length) +
        (note.minutes ? '　·　' + note.minutes + '분' : '');
      appendText('p', label, 'note-time', body);
      appendText('h3', slides[active].dataset.title, 'note-title', body);
      const list = body.appendChild(document.createElement('ul'));
      list.className = 'note-cues';
      (note.cues || []).forEach(cue => appendText('li', cue, '', list));
      if (note.source) appendText('p', '자료　' + note.source, 'note-source', body);
      if (note.links) {
        const list = body.appendChild(document.createElement('p'));
        list.className = 'note-source';
        note.links.forEach(([label,url],index) => {
          if (index) list.append('  ·  ');
          const anchor = list.appendChild(document.createElement('a'));
          anchor.textContent = label; anchor.href = url;
          anchor.target = '_blank'; anchor.rel = 'noopener noreferrer';
        });
      }
      body.scrollTop = 0;
      close.focus({preventScroll: true});
    });

    close.addEventListener('click', () => panel.close());
    panel.addEventListener('click', event => {
      if (event.target !== panel) return;
      const rect = panel.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) panel.close();
    });
    panel.addEventListener('close', () => {
      if (panelOpener) panelOpener.focus({preventScroll: true});
      panelOpener = null;
    });

    previous.addEventListener('click', () => goTo(active - 1));
    next.addEventListener('click', () => goTo(active + 1));

    const root = document.documentElement;
    const request = root.requestFullscreen || root.webkitRequestFullscreen;
    const leave = document.exitFullscreen || document.webkitExitFullscreen;
    function inFullscreen() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
    function updateFull() {
      if(typeof fitViewport==='function')fitViewport();const label = inFullscreen() ? '전체 화면 종료' : '전체 화면';
      const text = fullscreen.querySelector('.tool-label');
      if (text) text.textContent = label;
      fullscreen.setAttribute('aria-label', label);
      fullscreen.setAttribute('aria-pressed', String(inFullscreen()));
      fullscreen.title = label;
    }
    fullscreen.hidden = !request || !leave ||
      !(document.fullscreenEnabled || document.webkitFullscreenEnabled);
    updateFull();
    fullscreen.addEventListener('click', async () => {
      try {
        if (inFullscreen()) await leave.call(document);
        else await request.call(root);
      } catch {
        fullscreen.hidden = true;
      }
      updateFull();
    });
    document.addEventListener('fullscreenchange', updateFull);
    document.addEventListener('webkitfullscreenchange', updateFull);

    document.addEventListener('keydown', event => {
      if (viewer.open || panel.open || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if ((event.key===' ' && event.target.closest?.('button,a')) || event.target.closest?.('input,textarea,select,[contenteditable]:not([contenteditable="false"])')) return;
      let target;
      switch (event.key) {
        case 'ArrowRight': case 'PageDown': target = active + 1; break;
        case 'ArrowLeft': case 'PageUp': target = active - 1; break;
        case ' ': target = active + (event.shiftKey ? -1 : 1); break;
        case 'Home': target = 0; break;
        case 'End': target = slides.length - 1; break;
        default: return;
      }
      event.preventDefault();
      goTo(target);
    });

    const viewer = document.createElement('dialog');
    viewer.id = 'imageView';
    viewer.setAttribute('aria-label','사진 확대');
    const enlarged = viewer.appendChild(document.createElement('img'));
    const endView = viewer.appendChild(document.createElement('button'));
    endView.type = 'button';
    endView.textContent='닫기';
    document.body.appendChild(viewer);
    endView.addEventListener('click',()=>viewer.close());
    viewer.addEventListener('click',e=>{if(!e.target.closest('button'))viewer.close()});
    viewer.addEventListener('close',()=>{enlarged.removeAttribute('src');});
    for(const photo of deck.querySelectorAll('.photo img')){
      photo.tabIndex=0;
      photo.setAttribute('role','button');
      photo.setAttribute('aria-label',photo.alt+' 확대');
      photo.setAttribute('title','사진 확대');
      function openPhoto(){
        enlarged.src=photo.src;enlarged.alt=photo.alt;
        const fitted=photo.parentElement.querySelector('canvas');
        toggleView.hidden=!fitted;
        if(fitted){enlarged.hidden=true; enlargedCanvas.hidden=false;
          enlargedCanvas.width=fitted.width;enlargedCanvas.height=fitted.height;
          enlargedCanvas.getContext('2d').drawImage(fitted,0,0);toggleView.textContent='원본 사진';}
        else {enlarged.hidden=false;enlargedCanvas.hidden=true;}

        viewer.showModal();endView.focus({preventScroll:true});
      }
      photo.addEventListener('click',openPhoto);
      photo.addEventListener('keydown',e=>{
        if(e.key==='Enter'||e.key===' '){
          e.preventDefault(); e.stopPropagation(); openPhoto();
        }
      });
    }

    let swipe = null;
    deck.addEventListener('touchstart', event => {
      if (event.touches.length !== 1 || panel.open ||
          event.target.closest?.('button,a,input,textarea,select')) { swipe = null; return; }
      const point = event.touches[0];
      swipe = {x: point.clientX, y: point.clientY, id: point.identifier};
    }, {passive: true});
    deck.addEventListener('touchcancel', () => { swipe = null; }, {passive: true});
    deck.addEventListener('touchend', event => {
      if (!swipe) return;
      const point = Array.from(event.changedTouches).find(touch => touch.identifier === swipe.id);
      if (!point) { swipe = null; return; }
      const dx = point.clientX - swipe.x;
      const dy = point.clientY - swipe.y;
      swipe = null;
      if (Math.abs(dx) >= 60 && Math.abs(dx) > 1.8 * Math.abs(dy)) goTo(active + (dx < 0 ? 1 : -1));
    }, {passive: true});
    function syncLocation() {
      if (panel.open) panel.close();
      activate(indexFromLocation());
    }
    window.addEventListener('hashchange', syncLocation);
    window.addEventListener('popstate', syncLocation);
    function fitViewport(){
      const full=inFullscreen();
      const utils=document.getElementById('dock');
      document.documentElement.classList.toggle('presentation',full);
      const H=window.innerHeight-(full?0:utils.offsetHeight);
      const width=window.innerWidth;
      const s=Math.min(width/1600,H/900);
      deck.style.setProperty('--scale',s);
      deck.style.setProperty('--workH',H+'px');
    }
    window.addEventListener('resize',fitViewport);
    fitViewport();
    let hideTimer=0;
    const dock=get('dock');
    function revealBar(e){
      if(!inFullscreen())return;
      if(e&&e.type==='mousemove'&&e.clientY<innerHeight-85)return;
      clearTimeout(hideTimer);
      dock.classList.add('shown');
      hideTimer=setTimeout(()=>dock.classList.remove('shown'),2200);
    }
    document.addEventListener('mousemove',revealBar);
    document.addEventListener('touchstart',revealBar,{passive:true});
    document.addEventListener('keydown',e=>{
       if(e.ctrlKey||e.altKey||e.metaKey||e.defaultPrevented||viewer.open||panel.open)return;
       switch(e.key.toLowerCase()){
         case 'f': if(!fullscreen.hidden)fullscreen.click();break;
         case 'm':notesButton.click();break;
         case 't':contents.click();break;
       }
    });
    const enlargedCanvas=document.createElement('canvas');
    enlargedCanvas.hidden=true;
    viewer.appendChild(enlargedCanvas);
    const toggleView=viewer.appendChild(document.createElement('button'));
    toggleView.type='button';toggleView.className='original';toggleView.hidden=true;
    toggleView.addEventListener('click',()=>{
        enlargedCanvas.hidden=!enlargedCanvas.hidden;enlarged.hidden=!enlargedCanvas.hidden;
        toggleView.textContent=enlargedCanvas.hidden?'장표 확대':'원본 사진';
    });
    viewer.addEventListener('close',()=>{enlargedCanvas.width=1;enlargedCanvas.height=1;});
    // Detailed photos stay with the presenter's references, outside the projection.
    const gallery=JSON.parse(get('photoData').textContent);
    notesButton.addEventListener('click',()=>{
      const items=gallery[active+1];
      if(!items||!panel.open)return;
      const refs=body.appendChild(document.createElement('div'));
      refs.className='refs';
      appendText('h4',active===9?'전체 구성도와 참고 사진':'현장 참고 사진',null,refs);
      for(const p of items){
        const button=appendText('button',p.caption,'refbtn',refs);
        button.type='button';
        button.addEventListener('click',()=>{
          enlarged.hidden=false;
          enlargedCanvas.hidden=true;
          toggleView.hidden=true;
          viewer.setAttribute('aria-label',p.caption);
          enlarged.alt=p.alt;enlarged.src=p.src;
          viewer.showModal();endView.focus({preventScroll:true});
        });
      }
    });
    viewer.addEventListener('close',()=>viewer.setAttribute('aria-label','사진 확대'));
    const openPlan=document.querySelector('.openplan');
    openPlan.addEventListener('click',()=>{
      const p=gallery['10'][0];
      enlarged.hidden=false;enlargedCanvas.hidden=true;toggleView.hidden=true;
      viewer.setAttribute('aria-label',p.caption);
      enlarged.alt=p.alt;enlarged.src=p.src;
      viewer.showModal();endView.focus({preventScroll:true});
    });
    document.querySelector('.bankshow').addEventListener('click',()=>{
        const p=gallery['8'][0]; enlarged.hidden=false;enlargedCanvas.hidden=true; toggleView.hidden=true;
        viewer.setAttribute('aria-label',p.caption);enlarged.alt=p.alt;enlarged.src=p.src;
        viewer.showModal();endView.focus({preventScroll:true});
    });

    syncLocation();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize, {once: true});
  else initialize();
})();
