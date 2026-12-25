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
var book=D.querySelector('.book'),cur=-1,turn=null;
function cast(i,f){if(i==cur){return}var from=cur;cur=i;tabs.forEach(function(t,j){t.setAttribute('aria-selected',i==j);t.tabIndex=i==j?0:-1;pages[j].hidden=i!=j});
 magic.style.setProperty('--c',getComputedStyle(tabs[i]).getPropertyValue('--k'));if(f)tabs[i].focus();if(from>=0&&!calm)flip(from,i)}
// One sheet turns: its front is the right page of the earlier spell, its back the left page of the later one. Going back plays the same turn the other way.
function flip(a,b){if(turn)turn.end();
 var fwd=b>a,lo=pages[Math.min(a,b)],hi=pages[Math.max(a,b)],N=10,box=D.createElement('div'),W=book.clientWidth/2,w=W/N,strips=[],raf,t0,MS=1050;
 box.className='turn';box.setAttribute('aria-hidden','true');
 var copy=function(s,q){return s.querySelector(q).cloneNode(true)},shade=function(c){var e=D.createElement('div');e.className='shd '+c;return e};
 var sa=shade('a'),sb=shade('b');box.append(copy(lo,'.l'),copy(hi,'.r'),sa,sb);
 var host=box;for(var i=0;i<N;i++){var s=D.createElement('div');s.className='strip';s.style.width=w+'px';s.style.left=(i?w:W)+'px';
  [['.r','side',-i*w],['.l','side k',-(W-(i+1)*w)]].forEach(function(z,n){var e=D.createElement('div'),p=copy(n?hi:lo,z[0]);e.className=z[1];p.style.width=W+'px';p.style.left=z[2]+'px';p.style.padding=W*.09+'px';e.append(p);s.append(e)});
  host.append(s);host=s;strips.push(s)}
 function pose(p){var th=180*p,bend=36*Math.sin(2*Math.PI*p)+(fwd?1:-1)*30*Math.sin(Math.PI*p),at=th-bend/2,st=bend/(N-1);
  strips.forEach(function(s,i){s.style.transform='rotateY('+-(i?st:at)+'deg)';var g=function(d){return Math.max(0,Math.sin((at+(i+d)*st)*Math.PI/180))},u=g(-.5),v=g(.5),F=s.children[0].style,K=s.children[1].style;F.setProperty('--a',(.42*u).toFixed(3));F.setProperty('--b',(.42*v).toFixed(3));K.setProperty('--a',(.3*v).toFixed(3));K.setProperty('--b',(.3*u).toFixed(3))});
  sa.style.opacity=(p<.5?.5*Math.sin(Math.PI*p):.5*(1-p)).toFixed(3);sb.style.opacity=(p>.5?.5*Math.sin(Math.PI*p):.5*p).toFixed(3)}
 function end(){cancelAnimationFrame(raf);box.remove();turn=null}
 function step(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/MS),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;pose(fwd?e:1-e);if(k<1)raf=requestAnimationFrame(step);else end()}
 turn={end:end,pose:function(p){cancelAnimationFrame(raf);pose(p)}};pose(fwd?0:1);book.append(box);raf=requestAnimationFrame(step)}
book.addEventListener('pageturn-test',function(e){if(turn)turn.pose(e.detail)});
addEventListener('resize',function(){if(turn)turn.end()});
tabs.forEach(function(t,i){t.onclick=function(){cast(i)};t.onkeydown=function(e){var d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();cast((i+d+tabs.length)%tabs.length,true)}}});cast(0);
// things appear, and each floor reached lights its window
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px'});$('.rise').forEach(function(x){io.observe(x)});
 new IntersectionObserver(function(e,o){if(e[0].isIntersecting){$('.pg img').forEach(function(m){m.loading='eager'});o.disconnect()}},{rootMargin:'1200px'}).observe(magic);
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
