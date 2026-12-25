(function(){
var D=document,H=D.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;H.classList.add('js');
var $=function(q){return [].slice.call(D.querySelectorAll(q))};
// music starts only when the visitor asks for it
var m=D.getElementById('music'),au;
m.onclick=function(){if(!au){au=new Audio(m.dataset.src);au.loop=true;au.volume=.6}
 if(au.paused){au.play().then(function(){m.setAttribute('aria-pressed','true')}).catch(function(){})}else{au.pause();m.setAttribute('aria-pressed','false')}};
D.addEventListener('visibilitychange',function(){if(D.hidden&&au&&!au.paused){au.pause();m.setAttribute('aria-pressed','false')}});
var lang=D.querySelector('.bar details');D.addEventListener('click',function(e){if(!lang.contains(e.target))lang.open=false});
D.addEventListener('keydown',function(e){if(e.key=='Escape'&&lang.open){lang.open=false;lang.firstElementChild.focus()}});
// the spell book
var tabs=$('.runes button'),pages=$('.spread'),magic=D.querySelector('.magic');
function cast(i,f){tabs.forEach(function(t,j){t.setAttribute('aria-selected',i==j);t.tabIndex=i==j?0:-1;pages[j].hidden=i!=j});magic.style.setProperty('--c',getComputedStyle(tabs[i]).getPropertyValue('--k'));if(f)tabs[i].focus()}
tabs.forEach(function(t,i){t.onclick=function(){cast(i)};t.onkeydown=function(e){var d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();cast((i+d+tabs.length)%tabs.length,true)}}});cast(0);
// things appear, and each floor reached lights its window
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px'});$('.rise').forEach(function(x){io.observe(x)});
}else $('.rise').forEach(function(x){x.classList.add('in')});
var rows=$('.floors li'),lt=0;
function light(){lt=0;H.classList.toggle('away',scrollY>innerHeight*.6);rows.forEach(function(r){var on=r.getBoundingClientRect().top<innerHeight*.55,w=D.querySelector('.w[data-f="'+r.dataset.f+'"]');r.classList.toggle('on',on);w.classList.toggle('on',on)})}
addEventListener('scroll',function(){if(!lt)lt=requestAnimationFrame(light)},{passive:true});light();
if(calm)return;
// depth on scroll
var T=D.querySelector('.title'),arch=$('.arch'),tick=0;
function depth(){tick=0;var h=innerHeight;if(scrollY<h*1.2)T.style.setProperty('--s',(scrollY/h).toFixed(3));
 arch.forEach(function(a){var r=a.getBoundingClientRect();if(r.bottom>0&&r.top<h)a.style.setProperty('--p',Math.min(1,Math.max(0,(h-r.top)/(h+r.height))).toFixed(3))})}
addEventListener('scroll',function(){if(!tick)tick=requestAnimationFrame(depth)},{passive:true});depth();
// fireflies by the gate, dust in the air, stars above
var c=D.getElementById('motes'),x=c.getContext('2d'),W,Hh,P=[],vis=true,st=D.querySelector('.stage');
function size(){var r=Math.min(devicePixelRatio||1,2),b=c.getBoundingClientRect(),s=st.getBoundingClientRect();W=b.width;Hh=b.height;c.width=W*r;c.height=Hh*r;x.setTransform(r,0,0,r,0,0);P=[];
 var i,l=s.left-b.left,k=s.height;for(i=0;i<20;i++)P.push({k:0,x:l+k*(.12+Math.random()*.28),y:Hh*Math.min(.92,(s.top-b.top+k*(.62+Math.random()*.16))/Hh),r:1.1+Math.random()*1.3,a:Math.random()*7,v:.3+Math.random()*.6});
 for(i=0;i<46;i++)P.push({k:1,x:Math.random()*W,y:Math.random()*Hh*.4,r:.4+Math.random()*.9,a:Math.random()*7,v:.4+Math.random()*1.4});
 for(i=0;i<26;i++)P.push({k:2,x:Math.random()*W,y:Hh*(.4+Math.random()*.6),r:.6+Math.random(),a:Math.random()*7,v:.2+Math.random()*.5})}
new IntersectionObserver(function(e){var was=vis;vis=e[0].isIntersecting;if(vis&&!was)requestAnimationFrame(draw)}).observe(T);
function dot(X,Y,r,a,col){x.globalAlpha=a;x.fillStyle=col;x.beginPath();x.arc(X,Y,r,0,7);x.fill()}
function draw(t){if(!vis)return;t/=1000;x.clearRect(0,0,W,Hh);P.forEach(function(p){var s=.5+.5*Math.sin(t*p.v*2+p.a);
 if(p.k==0){var X=p.x+Math.sin(t*p.v+p.a)*26,Y=p.y+Math.cos(t*p.v*.8+p.a*2)*15;dot(X,Y,p.r*5,s*.13,'#ffcf7a');dot(X,Y,p.r,.25+s*.75,'#ffe3a6')}
 else if(p.k==1)dot(p.x,p.y,p.r,.15+s*.7,'#fff');
 else dot(p.x+Math.sin(t*.3+p.a)*18,((p.y-t*7*p.v)%Hh+Hh)%Hh,p.r,.1+s*.18,'#efd9ff')});requestAnimationFrame(draw)}
size();addEventListener('resize',size);addEventListener('load',size);requestAnimationFrame(draw);
})();
