/* Lê aventuras escritas em texto corrido e as transforma em cenas. Carregar depois de motor.js e antes das aventuras.
   # id mapa PESSOA nivel loja virada img=x     cena (tudo depois do mapa é opcional)
   ato: / obj:                                  título do momento e objetivo
   fx: código                                   roda só na primeira visita;  sempre: código roda em toda visita
   ?condição? parágrafo                         parágrafo que só aparece se a condição valer;  <<expressão>> no meio do texto
   > texto => destino ;; nota=.. ;; se=.. ;; fx=.. ;; pode=.. ;; trava=.. ;; uma ;; custa
   > texto => [int 9 Carismático] sim | nao     teste
   > texto => vence | perde ;; luta=L('mina',3,'guarda*2 besteiro:20:Nome','aliado')
   * poderes | texto => destino ;; fx=.. ;; fim=linha do epílogo      opção de poder (o resultado vem nas linhas com . )
   @ CHAVE Nome | retrato       $ chave texto da pista       ~ condição :: linha do epílogo
   ! id tipo bem retrato mapa semep | Nome | dica               final (o texto vem embaixo)
   No código: e (partida), f (fatos), v (cenas vistas), volta (já esteve aqui), P(pista), T(pista), K(consequência, bondade), G(moedas), PO(poção), DOR(dano), DORME(1 ou .2) */
(function(raiz){
'use strict';
const M=raiz.M;
/* posições de combate: o herói entra por uma ponta, os inimigos aparecem a uns 5 passos */
const POS={};
const posicoes=mapa=>{ if(POS[mapa]) return POS[mapa]; const g=M.MAPAS[mapa], liv=[]; g.forEach((l,y)=>[...l].forEach((c,x)=>{ if(c==='.') liv.push([x,y]); })); const bfs=o=>{ const d={[o]:0}, q=[o]; while(q.length){ const p=q.shift(); for(let i=-1;i<2;i++) for(let j=-1;j<2;j++){ const n=[p[0]+i,p[1]+j]; if(d[n]===undefined&&g[n[1]]&&g[n[1]][n[0]]==='.'){ d[n]=d[p]+1; q.push(n); } } } return d; };
 const viz=p=>liv.filter(n=>Math.abs(n[0]-p[0])<2&&Math.abs(n[1]-p[1])<2).length; const abertas=liv.filter(p=>viz(p)>=5); let h=null, melhor=-1; for(const p of abertas.length?abertas:liv){ const d=bfs(p), n=Object.values(d).filter(v=>v>=4&&v<=7).length+p[1]*.3; if(n>melhor){ melhor=n; h=p; } }
 const d=bfs(h); const cand=liv.filter(p=>d[p]>=4&&d[p]<=7).sort((a,b)=>Math.abs(d[a]-5)-Math.abs(d[b]-5)||a[0]-b[0]), ini=[]; for(const p of cand) if(ini.every(q=>Math.max(Math.abs(p[0]-q[0]),Math.abs(p[1]-q[1]))>=2)) ini.push(p); for(const p of cand) if(!ini.includes(p)) ini.push(p); if(!ini.length) ini.push(...liv.filter(p=>d[p]>=2)); const al=liv.filter(p=>d[p]===1); return POS[mapa]={h,ini,al:al.length?al:[h]}; };
const L=(mapa,nivel,inimigos,aliados,surpresa)=>{ const p=posicoes(mapa), lista=s=>String(s||'').trim().split(/\s+/).filter(Boolean).flatMap(t=>{ const [c,pv,nome]=t.split(':'), [tipo,q]=c.split('*'); return Array.from({length:+(q||1)},()=>[tipo,{...(pv?{pv:+pv}:{}),...(nome?{nome:nome.replace(/_/g,' ')}:{})}]); }); const r={mapa,nivel,heroi:p.h.slice(),inimigos:lista(inimigos).map(([t,o],i)=>[t,...p.ini[i%p.ini.length],o]),aliados:lista(aliados).map(([t],i)=>[t,...p.al[i%p.al.length]])}; if(surpresa) r.surpresa=surpresa; return r; };
const pista=(e,...l)=>{ for(const k of l) if(!e.f['p_'+k]){ e.f['p_'+k]=1; e.nova=(e.nova||[]).concat(k); } };
const marca=(e,s,b=0)=>{ (e.marcas=e.marcas||[]).push([s,b]); (e.marcaNova=e.marcaNova||[]).push(s); };
raiz.CONTAR=(av,texto)=>{ const onde=av.id, G={}, CENAS={}, FINAIS={}, PISTAS={}, EP=[], poderes=[], SEM=new Set(), pre=onde+'_';
 const nomes=['e','f','v','volta','P','T','K','G','PO','DOR','DORME','L','A'], ajuda=av.ajuda||{};
 const args=(e,id)=>[e,e.f,e.visto,(e.f['_n_'+id]||0)>1,(...l)=>pista(e,...l),k=>!!e.f['p_'+k],(s,b)=>marca(e,s,b),n=>{ e.ganha={...(e.ganha||{}),moedas:((e.ganha||{}).moedas||0)+n}; },n=>{ e.ganha={...(e.ganha||{}),po:n}; },n=>{ e.dano=(e.dano||0)+n; },n=>{ e.descanso=n; },L,ajuda];
 const comp=(c,id,corpo)=>{ let fn; try{ fn=new Function(...nomes,corpo?c:'return ('+c+')'); }catch(x){ throw new Error(onde+'/'+id+': '+x.message+' em: '+c); } return e=>fn(...args(e,id)); };
 const parag=(linhas,id)=>{ const ps=linhas.map(s=>{ let se=null; const m=s.match(/^\?(.+?)\?\s+(.*)$/); if(m){ se=comp(m[1],id); s=m[2]; } if(!/<<.+?>>/.test(s)) return {se,t:s}; const pt=s.split(/<<(.+?)>>/).map((x,i)=>i%2?comp(x,id):x); return {se,t:e=>pt.map(x=>typeof x==='function'?x(e)??'':x).join('')}; }); return ps.some(p=>p.se||typeof p.t==='function')?e=>ps.filter(p=>!p.se||p.se(e)).map(p=>typeof p.t==='function'?p.t(e):p.t).filter(Boolean):ps.map(p=>p.t); };
 const frase=(s,id)=>{ const r=parag([s],id); return typeof r==='function'?e=>r(e)[0]||'':r[0]; };
 const opcao=(s,id)=>{ const pt=s.split(/\s*;;\s*/), cab=pt.shift(), k=cab.lastIndexOf('=>'), o={t:frase(cab.slice(0,k<0?undefined:k).trim(),id)}, dest=k<0?'':cab.slice(k+2).trim(), x={}; for(const p of pt){ const i=p.indexOf('='); if(i<0) x[p.trim()]=1; else x[p.slice(0,i).trim()]=p.slice(i+1).trim(); }
  const m=dest.match(/^\[(for|agi|int)\s+(\S+)\s*([^\]]*)\]\s*(\S+)\s*\|\s*(\S+)$/); if(m){ o.teste={attr:m[1],dif:/^\d+$/.test(m[2])?+m[2]:comp(m[2],id),habs:m[3]?m[3].split(',').map(h=>h.trim()):[]}; o.sim=m[4]; o.nao=m[5]; } else if(x.luta){ const [a,b]=dest.split('|').map(d=>d.trim()); o.luta=comp(x.luta,id); o.vence=a; if(b) o.perde=b; } else o.vai=dest;
  const se=[]; if(x.se) se.push(comp(x.se,id)); const alvo=m?null:o.vai; if(x.uma) se.push(e=>!e.f['_u_'+id+'_'+(alvo||cab)]); if(x.custa) se.push(e=>e.horas>0); if(se.length) o.se=e=>se.every(q=>q(e)); const fx=x.fx?comp(x.fx,id,1):null; if(fx||x.uma||x.custa) o.fx=e=>{ if(x.uma) e.f['_u_'+id+'_'+(alvo||cab)]=1; if(x.custa) e.horas--; if(fx) fx(e); };
  if(x.pode) o.pode=comp(x.pode,id); if(x.trava) o.trava=x.trava; if(x.nota) o.nota=frase(x.nota,id); if(x.fim) o.fim=frase(x.fim,id); return o; };
 let c=null, fin=null, pw=null; const fecha=()=>{ if(c){ const id=c.id, d=c.d; d.txt=parag(c.l,id); const um=c.fx.length?comp(c.fx.join(';'),id,1):null, sp=c.sp.length?comp(c.sp.join(';'),id,1):null; d.fx=e=>{ const n='_n_'+id; e.f[n]=(e.f[n]||0)+1; if(um&&e.f[n]===1) um(e); if(sp) sp(e); }; CENAS[id]=d; } if(fin) FINAIS[fin.k].txt=parag(fin.l,fin.k); c=fin=pw=null; };
 for(const bruta of texto.split('\n')){ const s=bruta.trim(); if(!s||s.startsWith('//')) continue; const h=s[0], r=s.slice(1).trim();
  if(h==='#'){ fecha(); const p=r.split(/\s+/), d={mapa:p[1],ops:[]}; for(const x of p.slice(2)){ if(x==='nivel'||x==='loja'||x==='virada') d[x]=1; else if(x.startsWith('img=')) d.img=x.slice(4); else if(G[x]) d.quem=G[x]; else throw new Error(onde+'/'+p[0]+': '+x); } if(CENAS[p[0]]) throw new Error(onde+': cena repetida '+p[0]); c={id:p[0],d,l:[],fx:[],sp:[]}; continue; }
  if(h==='!'){ fecha(); const [a,nome,dica]=r.split('|').map(x=>x.trim()), [id,tipo,bem,ret,mapa,sem]=a.split(/\s+/); fin={k:pre+id,l:[]}; FINAIS[fin.k]={tipo,bem:+bem,nome,ret,dica}; CENAS['fim_'+id]={final:fin.k,mapa}; if(sem) SEM.add(fin.k); continue; }
  if(h==='@'){ const i=r.indexOf(' '), [nome,ret]=r.slice(i+1).split('|').map(x=>x.trim()); G[r.slice(0,i)]={nome,ret}; continue; }
  if(h==='$'){ const i=r.indexOf(' '); PISTAS[r.slice(0,i)]=r.slice(i+1); continue; }
  if(h==='~'){ const i=r.indexOf('::'); EP.push([comp(r.slice(0,i),'epílogo'),frase(r.slice(i+2).trim(),'epílogo')]); continue; }
  if(fin){ fin.l.push(s); continue; }
  if(!c) throw new Error(onde+': linha solta '+s.slice(0,60));
  if(h==='>'){ pw=null; c.d.ops.push(opcao(r,c.id)); continue; }
  if(h==='*'&&s[1]===' '&&r.includes('|')){ const i=r.indexOf('|'), o=opcao(r.slice(i+1),c.id); pw={em:c.id,p:r.slice(0,i).trim(),t:o.t,vai:o.vai||undefined,fx:o.fx,se:o.se,fim:o.fim,l:[]}; const q=pw, id=c.id; let feito=null; pw.r=e=>{ feito=feito||parag(q.l,id); return typeof feito==='function'?feito(e):feito; }; poderes.push(pw); continue; }
  if(h==='.'&&pw&&s[1]===' '){ pw.l.push(r); continue; }
  const m=s.match(/^(ato|obj|fx|sempre):\s*(.*)$/); if(m){ if(m[1]==='fx') c.fx.push(m[2]); else if(m[1]==='sempre') c.sp.push(m[2]); else c.d[m[1]]=m[2]; continue; }
  c.l.push(s); }
 fecha();
 const nova={versao:1,...av,CENAS,FINAIS,PISTAS,poderes,antesLuta:av.antesLuta||(()=>{}),relogio:av.relogio||(()=>({tit:'Agora',txt:''})),epilogo:(e,k)=>SEM.has(k)?[]:EP.filter(x=>{ e.fimk=k.slice(pre.length); return x[0](e); }).map(x=>typeof x[1]==='function'?x[1](e):x[1]),semPoderNoFim:k=>SEM.has(k)};
 (raiz.AVENTURAS=raiz.AVENTURAS||[]).push(nova); return nova; };
/* acrescenta cenas em texto a uma aventura que já existe */
raiz.AMPLIAR=(id,texto,ajuda)=>{ const a=raiz.AVENTURAS.find(x=>x.id===id), n=raiz.CONTAR({id,ajuda},texto); raiz.AVENTURAS.pop(); for(const k in n.CENAS){ if(a.CENAS[k]) throw new Error('cena já existe: '+k); a.CENAS[k]=n.CENAS[k]; } Object.assign(a.PISTAS,n.PISTAS); a.poderes=(a.poderes||[]).concat(n.poderes); const ep=a.epilogo; a.epilogo=(e,k)=>{ const r=ep(e,k); return r.length?r.concat(n.epilogo(e,k.startsWith(id+'_')?k:id+'_'+k.slice(2))):r; }; return a; };
raiz.LUTA=L;
})(typeof window!=='undefined'?window:globalThis);
