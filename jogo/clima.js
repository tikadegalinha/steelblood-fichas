/* Clima das cenas: neve, brasas, chuva, poeira, areia, névoa e vultos, desenhados por cima do fundo. Só aparência. */
(function(raiz){
'use strict';
if(typeof document==='undefined') return;
const TIPO={neve:'neve','lago-congelado':'neve','caverna-gelo':'neve','fortaleza-gelo':'neve','covil-dragao':'brasa',vulcao:'brasa',mina:'poeira',caverna:'poeira',taverna:'poeira',biblioteca:'poeira',masmorra:'poeira',prisao:'poeira',laboratorio:'poeira',piramide:'poeira',porto:'chuva',navio:'chuva','praia-naufragio':'chuva',beco:'chuva',telhados:'chuva',esgoto:'nevoa',pantano:'nevoa',cemiterio:'nevoa','floresta-sombria':'nevoa',cripta:'brasa','plano-sombras':'vulto',deserto:'areia',caravana:'areia',canion:'areia',arena:'areia','ponte-abismo':'nevoa','templo-submerso':'bolha',floresta:'folha',estrada:'folha','jardim-palacio':'folha',vila:'poeira',mercado:'poeira','salao-castelo':'poeira',templo:'poeira',ruinas:'folha','torre-mago':'vulto'};
const F={neve:{n:70,vx:.3,vy:.9,r:[1,3.2],c:'255,255,255',a:.75},brasa:{n:38,vx:.15,vy:-.8,r:[1,2.6],c:'255,150,60',a:.9,brilha:1},poeira:{n:30,vx:.12,vy:-.08,r:[.8,2],c:'255,226,170',a:.45,brilha:1},chuva:{n:110,vx:-1.6,vy:11,r:[9,18],c:'190,215,240',a:.3,risco:1},nevoa:{n:9,vx:.25,vy:0,r:[130,260],c:'200,205,215',a:.07,mancha:1},areia:{n:80,vx:2.6,vy:.25,r:[.8,2],c:'240,200,130',a:.5},vulto:{n:34,vx:.1,vy:-.35,r:[1,3],c:'180,110,240',a:.8,brilha:1},bolha:{n:34,vx:.08,vy:-.7,r:[1.5,4],c:'170,230,255',a:.5},folha:{n:14,vx:.7,vy:.5,r:[1.6,3],c:'214,190,120',a:.55}};
const cv=document.createElement('canvas'); cv.id='clima'; cv.setAttribute('aria-hidden','true'); const g=cv.getContext('2d'); let P=[], T=null, raf=0, L=0, A=0, ult=0;
const menos=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const mede=()=>{ L=cv.width=innerWidth; A=cv.height=innerHeight; };
const novo=(f,y)=>({x:Math.random()*L,y:y==null?Math.random()*A:y,r:f.r[0]+Math.random()*(f.r[1]-f.r[0]),k:.5+Math.random(),s:Math.random()*6.28});
function passo(t){ raf=requestAnimationFrame(passo); if(t-ult<32) return; const d=Math.min(3,(t-ult)/16.7); ult=t; const f=F[T]; if(!f||document.hidden) return; g.clearRect(0,0,L,A);
 for(const p of P){ p.s+=.02*d; p.x+=(f.vx*p.k+(f.risco||f.mancha?0:Math.sin(p.s)*.35))*d; p.y+=f.vy*p.k*d; const m=f.mancha?p.r:12; if(p.y>A+m) Object.assign(p,novo(f,-m)); else if(p.y<-m) Object.assign(p,novo(f,A+m)); if(p.x>L+m) p.x=-m; else if(p.x<-m) p.x=L+m; const a=f.a*(f.brilha?.45+.55*Math.abs(Math.sin(p.s*1.7)):1);
  if(f.risco){ g.strokeStyle=`rgba(${f.c},${a})`; g.lineWidth=1; g.beginPath(); g.moveTo(p.x,p.y); g.lineTo(p.x+f.vx*1.4,p.y+p.r); g.stroke(); continue; }
  if(f.mancha){ const q=g.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r); q.addColorStop(0,`rgba(${f.c},${a})`); q.addColorStop(1,`rgba(${f.c},0)`); g.fillStyle=q; g.fillRect(p.x-p.r,p.y-p.r,p.r*2,p.r*2); continue; }
  g.fillStyle=`rgba(${f.c},${a})`; g.beginPath(); g.arc(p.x,p.y,p.r,0,6.29); g.fill(); } }
raiz.CLIMA={liga(img,ok){ const t=ok&&!menos()?TIPO[img]||null:null; if(t===T) return; T=t; if(!cv.isConnected) document.body.appendChild(cv); if(!T){ cancelAnimationFrame(raf); raf=0; g.clearRect(0,0,L,A); return; } mede(); const f=F[T], n=Math.round(f.n*Math.min(1,Math.max(.45,L/1100))); P=Array.from({length:n},()=>novo(f)); if(!raf){ ult=0; raf=requestAnimationFrame(passo); } }};
addEventListener('resize',()=>{ if(T) mede(); });
})(typeof window!=='undefined'?window:globalThis);
