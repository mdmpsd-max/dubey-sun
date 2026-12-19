(()=>{
 const modal=document.getElementById('productViewer');
 const img=document.getElementById('viewerImage');
 const name=document.getElementById('viewerName');
 const size=document.getElementById('viewerSize');
 if(!modal||!img||!name||!size)return;
 let items=[],index=0,angle=0,scale=1,dragging=false,startX=0,startAngle=0;
 function collect(){items=[...document.querySelectorAll('#productGrid .product')].map(card=>({src:card.querySelector('.product-photo')?.getAttribute('src'),name:card.querySelector('h3')?.textContent||'Product',size:card.querySelector('.hindi')?.textContent||''})).filter(x=>x.src);}
 function paint(){img.style.transform=`rotateY(${angle}deg) scale(${scale})`;}
 function show(i){if(!items.length)collect();if(!items.length)return;index=(i+items.length)%items.length;const p=items[index];img.src=p.src;img.alt=`DUBEY & SUN ${p.name} packaging`;name.textContent=p.name;size.textContent=p.size;angle=0;scale=1;paint();}
 document.addEventListener('click',e=>{const photo=e.target.closest('#productGrid .product-photo');if(!photo)return;collect();const card=photo.closest('.product');index=Math.max(0,items.findIndex(x=>x.src===photo.getAttribute('src')&&x.name===card.querySelector('h3')?.textContent));show(index);modal.classList.add('open');modal.setAttribute('aria-hidden','false');});
 document.getElementById('viewerClose')?.addEventListener('click',()=>{modal.classList.remove('open');modal.setAttribute('aria-hidden','true');});
 document.getElementById('viewerPrev')?.addEventListener('click',()=>show(index-1));
 document.getElementById('viewerNext')?.addEventListener('click',()=>show(index+1));
 modal.addEventListener('click',e=>{if(e.target===modal){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');}});
 img.addEventListener('pointerdown',e=>{dragging=true;startX=e.clientX;startAngle=angle;img.setPointerCapture(e.pointerId);img.style.cursor='grabbing';});
 img.addEventListener('pointermove',e=>{if(!dragging)return;angle=startAngle+(e.clientX-startX)*.8;paint();});
 const stop=()=>{dragging=false;img.style.cursor='grab';};img.addEventListener('pointerup',stop);img.addEventListener('pointercancel',stop);
 img.addEventListener('wheel',e=>{e.preventDefault();scale=Math.max(.8,Math.min(2.2,scale+(e.deltaY<0?.08:-.08)));paint();},{passive:false});
 document.addEventListener('keydown',e=>{if(!modal.classList.contains('open'))return;if(e.key==='Escape'){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');}if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1);});
})();
