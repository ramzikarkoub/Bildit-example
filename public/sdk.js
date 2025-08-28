(function(global){
  function renderCarousel(opts){
    if(!opts || !opts.container || !opts.contentId){
      console.error("BilditSDK.renderCarousel requires { container, contentId }");
      return;
    }
    const root = typeof opts.container === 'string' ? document.querySelector(opts.container) : opts.container;
    if(!root){ console.error("Container not found:", opts.container); return; }

    // basic styles
    const style = document.createElement('style');
    style.textContent = `
      .bildit-carousel { display:flex; overflow-x:auto; gap:16px; padding:8px; }
      .bildit-card { min-width: 320px; background:#fff; border:1px solid #e5e7eb; border-radius:16px; box-shadow:0 4px 20px rgba(0,0,0,.06); }
      .bildit-card img { width:100%; height:auto; border-top-left-radius:16px; border-top-right-radius:16px; display:block; }
      .bildit-card p { margin:12px; font:600 16px/1.3 system-ui, -apple-system, Segoe UI, Roboto, sans-serif; text-align:center; color:#111827; }
    `;
    document.head.appendChild(style);

    fetch(`/data/${opts.contentId}.json`)
      .then(r=>r.json())
      .then(data=>{
        root.innerHTML = "";
        const track = document.createElement('div');
        track.className = 'bildit-carousel';
        (data.slides || []).forEach(slide=>{
          const card = document.createElement('div');
          card.className = 'bildit-card';
          const img = document.createElement('img');
          img.src = slide.image;
          img.alt = slide.caption || "";
          const p = document.createElement('p');
          p.textContent = slide.caption || "";
          card.appendChild(img);
          card.appendChild(p);
          track.appendChild(card);
        });
        root.appendChild(track);
      })
      .catch(err=>{
        root.innerHTML = "<p style='color:#b91c1c'>Failed to load content.</p>";
        console.error("BilditSDK error:", err);
      });
  }
  global.BilditSDK = { renderCarousel };
})(window);
