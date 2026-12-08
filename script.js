(()=>{
  const intro=document.getElementById('intro'),opener=document.getElementById('openButton'),wrap=document.getElementById('cardWrap'),music=document.getElementById('music'),copy=document.getElementById('copy'),replay=document.getElementById('replay'),signature=document.getElementById('signature');
  const message='You are the best Christmas gift I could ever ask for. May your night be soft, warm, and full of little things that make you smile.';
  const scene=document.querySelector('.scene');
  for(let i=0;i<9;i++){const petal=document.createElement('i');petal.className='petal';petal.style.left=(12+Math.random()*76)+'%';petal.style.top=(8+Math.random()*78)+'%';petal.style.setProperty('--dx',((Math.random()-.5)*36)+'px');petal.style.setProperty('--duration',(3.5+Math.random()*4)+'s');petal.style.setProperty('--delay',(-Math.random()*6)+'s');scene.appendChild(petal)}
  const card=document.querySelector('.card');
  const wishStar=document.getElementById('wishStar'),secretWish=document.getElementById('secretWish');
  wishStar.addEventListener('click',()=>{const reveal=!secretWish.classList.contains('revealed');secretWish.classList.toggle('revealed',reveal);wishStar.classList.toggle('found',reveal);if(reveal)burst(innerWidth/2,innerHeight*.47,11)});
  ['♫','♪','♬','♪'].forEach((symbol,i)=>{const note=document.createElement('span');note.className='music-note';note.textContent=symbol;note.style.setProperty('--x',(4+i*29)+'%');note.style.setProperty('--y',(8+(i%2)*82)+'%');note.style.setProperty('--delay',(-i*1.1)+'s');card.appendChild(note)});
  let opened=false,typeTimer;
  function typeMessage(){clearInterval(typeTimer);signature.classList.remove('signed');copy.textContent='';let i=0;typeTimer=setInterval(()=>{copy.textContent=message.slice(0,++i);if(i>=message.length){clearInterval(typeTimer);setTimeout(()=>signature.classList.add('signed'),420)}},34)}
  function openCard(){if(opened)return;opened=true;opener.classList.add('opening');music.play().catch(()=>{});setTimeout(()=>{intro.classList.add('gone');wrap.classList.add('visible');typeMessage();burst(innerWidth/2,innerHeight*.56,16)},1550)}
  opener.addEventListener('click',openCard);
  replay.addEventListener('click',()=>{typeMessage();burst(innerWidth/2,innerHeight*.58,9)});
  function burst(x,y,count=5){const symbols=['♥','✦','♡'];for(let i=0;i<count;i++){const el=document.createElement('span');el.className='burst';el.textContent=symbols[Math.floor(Math.random()*symbols.length)];el.style.left=(x+(Math.random()-.5)*70)+'px';el.style.top=(y+(Math.random()-.5)*28)+'px';el.style.fontSize=(12+Math.random()*15)+'px';el.style.setProperty('--drift',((Math.random()-.5)*90)+'px');document.body.appendChild(el);el.addEventListener('animationend',()=>el.remove(),{once:true})}}
  document.addEventListener('pointerdown',e=>{if(opened&&e.target.closest('button')===null)burst(e.clientX,e.clientY,4)},{passive:true});
  const canvas=document.getElementById('snow'),ctx=canvas.getContext('2d');let flakes=[],w=0,h=0,dpr=1;
  function resize(){dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);flakes=Array.from({length:Math.min(125,Math.round(w/7))},()=>({x:Math.random()*w,y:Math.random()*h,r:.6+Math.random()*2.2,v:.25+Math.random()*.85,drift:Math.random()*Math.PI*2,alpha:.2+Math.random()*.55}))}
  function snowfall(){ctx.clearRect(0,0,w,h);for(const f of flakes){f.y+=f.v;f.x+=Math.sin(f.drift+=.006)*.22;if(f.y>h+4){f.y=-4;f.x=Math.random()*w}if(f.x>w+4)f.x=-4;if(f.x< -4)f.x=w+4;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fillStyle=`rgba(255,246,244,${f.alpha})`;ctx.shadowColor='rgba(255,231,235,.65)';ctx.shadowBlur=f.r>1.8?8:2;ctx.fill()}ctx.shadowBlur=0;requestAnimationFrame(snowfall)}
  resize();window.addEventListener('resize',resize,{passive:true});requestAnimationFrame(snowfall);
})();
