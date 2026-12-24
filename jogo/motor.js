/* Steel Blood RPG: motor de regras (sem tela). Funciona no navegador e no Node (para simular combates).
   Regras adaptadas do Manual Básico de Steel Blood, de Cezar Guida de Carvalho (CC BY 4.0). */
(function(raiz){
'use strict';
const M={};
M.rng=Math.random;
M.d6=()=>1+Math.floor(M.rng()*6);
M.rolar=n=>{ const v=[]; for(let i=0;i<n;i++) v.push(M.d6()); return v; };
const soma=v=>v.reduce((a,b)=>a+b,0);
const lim=(v,a,b)=>Math.max(a,Math.min(b,v));
M.COLS=12; M.ROWS=8;
M.ATTR={for:'Força',agi:'Agilidade',int:'Inteligência'};

/* ---------- equipamento ---------- */
M.ARMAS={
 'Adaga ou Faca':{d:1,preco:50},
 'Espada':{d:2,preco:125},
 'Machado':{d:2,preco:100},
 'Machado Pesado':{d:3,duas:1,req:['for',3],preco:175},
 'Claymore':{d:3,duas:1,req:['for',3],preco:200},
 'Arco':{d:2,duas:1,dist:1,preco:100},
 'Arco de Guerra':{d:3,duas:1,dist:1,req:['agi',3],preco:175}};
M.ARMADURAS={'Armadura Leve':{def:1,rd:0,preco:50},'Armadura Média':{def:2,rd:0,preco:100},'Armadura Pesada':{def:3,rd:1,req:['for',3],pesada:1,preco:200}};
M.ESCUDOS={'Escudo Médio':{def:1,preco:50},'Escudo Grande':{def:2,req:['for',2],pesada:1,preco:100}};
M.FOCOS={'Cajado':{dano:5,duas:1,preco:150,desc:'Magias ofensivas causam +5 de dano. Ocupa as duas mãos.'},'Varinha':{atq:1,preco:125,desc:'+1 nas jogadas de ataque mágico.'},'Símbolo Sagrado':{cura:5,preco:75,desc:'Magias de cura restauram +5 de vida.'}};
M.ACESSORIOS={'Amuleto da Vitalidade':{pv:10,preco:300,desc:'+10 de vida máxima.'},'Amuleto de Mana':{pm:10,preco:450,desc:'+10 de mana máxima.'},'Anel da Proteção':{def:2,preco:200,desc:'+2 de Defesa.'},'Manto do ladrão':{furt:1,preco:100,desc:'+1 para se esconder.'}};
M.POCOES={'Poção de Cura':{pv:30,preco:50,desc:'Restaura 30 de vida.'},'Poção de Cura Maior':{pv:50,preco:100,desc:'Restaura 50 de vida.'},'Poção de Mana':{pm:30,preco:75,desc:'Restaura 30 de mana.'},'Antídoto':{anti:1,preco:25,desc:'Cura envenenamento.'}};
M.tipoItem=n=>M.ARMAS[n]?'arma':M.ARMADURAS[n]?'armadura':M.ESCUDOS[n]?'escudo':M.FOCOS[n]?'foco':M.ACESSORIOS[n]?'acessorio':M.POCOES[n]?'pocao':null;
M.item=n=>M.ARMAS[n]||M.ARMADURAS[n]||M.ESCUDOS[n]||M.FOCOS[n]||M.ACESSORIOS[n]||M.POCOES[n]||null;
M.descItem=n=>{ const t=M.tipoItem(n), i=M.item(n); if(!i) return ''; const r=i.req?` Requer ${M.ATTR[i.req[0]]} ${i.req[1]}.`:'';
 if(t==='arma') return `Dano Força + ${i.d}d6. ${i.dist?'À distância.':'Corpo a corpo.'}${i.duas?' Duas mãos.':''}${r}`;
 if(t==='armadura'||t==='escudo') return `Defesa +${i.def}.${i.rd?` Reduz ${i.rd} de dano.`:''}${i.pesada?' Pesado: anda menos.':''}${r}`; return i.desc; };

/* ---------- habilidades e magias que valem no jogo ---------- */
const P='passiva', R='reacao', A='acao', G='magia';
M.HABS={
 'Bloqueio':{t:R,custo:15,desc:'Quando um golpe forte acerta você, gasta 15 de mana e sofre metade do dano.'},
 'Interpor':{t:R,custo:5,desc:'Quando um aliado ao seu lado é atacado, gasta 5 de mana e recebe o ataque no lugar dele.'},
 'Contra-ataque':{t:R,custo:10,desc:'Quando um inimigo ao seu lado erra você, gasta 10 de mana e ataca de volta.'},
 'Guarda de Ferro':{t:A,custo:10,livre:1,desc:'Defesa passa a usar Força e reduz dano igual à sua Força até o seu próximo turno. Não gasta a ação.'},
 'Fúria':{t:A,custo:30,desc:'+2 de Força até o fim do combate. Gasta a ação.'},
 'Combate com Duas Armas':{t:A,desc:'Com armas de uma mão: dois ataques no turno, um com cada arma. Gasta a ação e o movimento.'},
 'Ataque Especial: Poderoso':{t:A,custo:10,desc:'Ataque com a arma que causa +10 de dano.'},
 'Ataque Especial: Preciso':{t:A,custo:10,desc:'Ataque com a arma com +1d6 para acertar.'},
 'Ataque Especial: Flamejante':{t:A,custo:10,desc:'Ataque de Fogo com a arma. Se acertar, o alvo fica Queimado.'},
 'Ataque Especial: Venenoso':{t:A,custo:10,desc:'Se acertar, o alvo testa Força ou fica Envenenado.'},
 'Ataque Especial: Giratório':{t:A,custo:10,desc:'Ataca todos os inimigos ao seu lado. Só com arma corporal.'},
 'Ataque Especial: Paralisante':{t:A,custo:15,desc:'Se acertar, o alvo testa Força ou fica Paralisado por 1 rodada.'},
 'Defesa Aprimorada':{t:P,desc:'+2 de Defesa e reduz 1 de todo dano.'},
 'Vigoroso':{t:P,desc:'Reduz 2 de todo dano recebido.'},
 'Forte':{t:P,desc:'+1d6 em testes de Força e +2 de dano corporal.'},
 'Maestria em Arma':{t:P,desc:'+3 de dano com a sua arma, ou +5 se for de duas mãos.'},
 'Furtividade':{t:P,desc:'+1d6 para se esconder. O seu primeiro ataque do combate tem +1d6 para acertar.'},
 'Ladinagem':{t:P,desc:'+1d6 para abrir fechaduras e desarmar armadilhas.'},
 'Acrobacia':{t:P,desc:'+1d6 para escalar, saltar e se equilibrar.'},
 'Sentidos Aguçados':{t:P,desc:'+1d6 em testes de percepção.'},
 'Carismático':{t:P,desc:'+1d6 para convencer, blefar e intimidar.'},
 'Genialidade':{t:P,desc:'+1d6 em testes de conhecimento e raciocínio.'},
 'Pontos de Mana Extras':{t:P,nv:5,desc:'+20 de mana máxima.'},
 'Pontos de Vida Extras':{t:P,nv:5,desc:'+20 de vida máxima.'},
 'Saúde de Ferro':{t:P,desc:'Imune a veneno.'},
 'Mente de Ferro':{t:P,desc:'Imune a medo e a efeitos mentais.'},
 'Companheiro Animal':{t:P,desc:'Um lobo fiel luta ao seu lado nos combates.'},
 'Elementalista':{t:P,nota:1,desc:'Magias do seu elemento custam 5 a menos (mínimo 5).'},
 'Tiro de Energia':{t:G,custo:0,desc:'Truque. Inteligência + 1d6 de dano a até 6 casas. Não gasta mana.',m:{id:'tiro',d:1}}};
/* magias: nome, elemento, custo, pré-requisito, nível, descrição, como funciona em combate.
   Pré-requisitos e níveis seguem o Manual Básico. 1 casa = 1,5 m. */
const PARA='O alvo testa Força ou fica Paralisado', CAI='O alvo testa Força ou cai no chão.';
for(const [n,el,custo,pre,nv,desc,mg] of [
 ['Ataque Mágico','*',10,'',1,'Inteligência + 2d6 a até 6 casas, no seu elemento.',{d:2}],
 ['Ataque Mágico Superior','*',15,'Ataque Mágico',1,'Inteligência + 4d6 a até 13 casas, no seu elemento.',{d:4,alc:13}],
 ['Ataque Mágico Supremo','*',25,'Ataque Mágico Superior',5,'Inteligência + 8d6 a qualquer distância, no seu elemento.',{d:8,alc:20}],
 ['Flechas Elementais','*',20,'Ataque Mágico',1,'Inteligência + 3d6 em vários alvos: um para cada ponto de Inteligência, a até 6 casas.',{d:3,multi:1}],
 ['Flechas Elementais Superior','*',30,'Ataque Mágico Superior',5,'Inteligência + 6d6 em vários alvos: um para cada ponto de Inteligência, a até 13 casas.',{d:6,alc:13,multi:1}],
 ['Aumento de Dano','*',10,'',1,'Seus ataques com arma causam +4 de dano até o fim do combate.',{tipo:'buff',buff:'dano',val:4}],
 ['Aumento de Dano Superior','*',20,'Aumento de Dano',5,'Seus ataques com arma causam +8 de dano até o fim do combate.',{tipo:'buff',buff:'dano',val:8}],
 ['Proteção Mágica','*',10,'',1,'Reduz em 3 todo dano recebido até o fim do combate.',{tipo:'buff',buff:'protecao',val:3}],
 ['Proteção Mágica Superior','*',20,'Proteção Mágica',5,'Reduz em 6 todo dano recebido até o fim do combate.',{tipo:'buff',buff:'protecao',val:6}],
 ['Fogo Amigo','*',10,'',1,'Suas magias em área deixam de ferir aliados até o fim do combate.',{tipo:'buff',buff:'amigo',val:1}],
 ['Recuperar Mana','*',0,'',1,'Troca 10 de vida por 10 de mana.',{tipo:'troca',pv:10,pmGanho:10}],
 ['Recuperar Mana Superior','*',0,'Recuperar Mana',5,'Troca 20 de vida por 30 de mana.',{tipo:'troca',pv:20,pmGanho:30}],
 ['Incinerar','Fogo',10,'',1,'Inteligência + 2d6 a até 6 casas. O alvo fica Queimado.',{d:2,ef:'queima'}],
 ['Lanças de Fogo','Fogo',15,'Incinerar',1,'Dispara 1d6 lanças a até 6 casas. Cada uma causa Inteligência + 1d6.',{d:1,vezes:6}],
 ['Bola de Fogo','Fogo',20,'Incinerar',1,'Inteligência + 4d6 em todos numa área de 5×5 casas. Pega aliados também.',{tipo:'area',d:4,alc:13,raio:2}],
 ['Baforada','Fogo',20,'Incinerar',1,'Inteligência + 3d6 em todos à sua frente, até 6 casas. Queima. Pega aliados também.',{d:3,cone:1,ef:'queima'}],
 ['Tempestade de Chamas','Fogo',20,'Incinerar',1,'Inteligência + 4d6 em todos a até 2 casas de você. Pega aliados também.',{tipo:'aura',d:4,raio:2}],
 ['Dragão de Fogo','Fogo',20,'Incinerar',1,'Inteligência + 3d6 em vários alvos: um para cada ponto de Inteligência, a até 6 casas.',{d:3,multi:1}],
 ['Fogo-fátuo','Fogo',20,'',1,'Todos os inimigos a até 6 casas testam Agilidade ou ficam Queimados.',{tipo:'aura',d:-1,auto:1,raio:6,ef:'queima',testa:'agi',soIni:1}],
 ['Toque Flamejante','Fogo',15,'',1,'Quem atacar você de perto sofre 5 de dano. Dura até o fim do combate.',{tipo:'buff',buff:'espinho',val:5}],
 ['Golpe Flamejante','Fogo',15,'Toque Flamejante',1,'Ataque com a arma que causa +8 de dano e Queima. Usa Força ou Agilidade.',{golpe:8,ef:'queima'}],
 ['Baforada Superior','Fogo',30,'Baforada',5,'Inteligência + 6d6 em todos à sua frente, até 6 casas. Queima. Pega aliados também.',{d:6,cone:1,ef:'queima'}],
 ['Dragão de Fogo Superior','Fogo',30,'Dragão de Fogo',5,'Inteligência + 6d6 em vários alvos: um para cada ponto de Inteligência, a até 13 casas.',{d:6,alc:13,multi:1}],
 ['Explosão','Fogo',30,'Bola de Fogo',5,'Inteligência + 8d6 em todos numa área de 7×7 casas. Pega aliados também.',{tipo:'area',d:8,alc:20,raio:3}],
 ['Congelar','Água',10,'',1,'Toque. '+PARA+' por 2 rodadas.',{alc:1,d:-1,auto:1,ef:'paralisa',n:2}],
 ['Pulso D’água','Água',15,'',1,'Inteligência + 3d6 a até 6 casas.',{d:3}],
 ['Rajada de Gelo','Água',15,'Congelar',1,'Inteligência + 3d6 a até 6 casas. '+PARA+' por 1 rodada.',{d:3,ef:'paralisa',n:1}],
 ['Golpe Glacial','Água',20,'Congelar',1,'Ataque com a arma que causa +8 de dano. '+PARA+' por 1 rodada. Usa Força ou Agilidade.',{golpe:8,ef:'paralisa',n:1}],
 ['Fios de Gelo','Água',20,'Congelar',1,'Todos a até 6 casas testam Força ou ficam Paralisados por 2 rodadas. Pega aliados também.',{tipo:'aura',d:-1,auto:1,raio:6,ef:'paralisa',n:2}],
 ['Esfera D’água','Água',20,'Pulso D’água',1,'Inteligência + 4d6 numa área de 3×3 casas. Quem falhar num teste de Força cai. Pega aliados também.',{tipo:'area',d:4,alc:6,raio:1,ef:'cai'}],
 ['Rajada de Gelo Superior','Água',25,'Rajada de Gelo',1,'Inteligência + 6d6 a até 13 casas. '+PARA+' por 2 rodadas.',{d:6,alc:13,ef:'paralisa',n:2}],
 ['Explosão de Gelo','Água',30,'Rajada de Gelo',5,'Inteligência + 8d6 em todos a até 3 casas de você. Pega aliados também.',{tipo:'aura',d:8,raio:3}],
 ['Vortex de Água','Água',30,'Esfera D’água',5,'Inteligência + 8d6 em todos à sua frente, até 6 casas. Pega aliados também.',{d:8,cone:1}],
 ['Rajada de Vento','Ar',10,'',1,'Inteligência + 2d6 a até 6 casas. '+CAI,{d:2,ef:'cai'}],
 ['Enxame de Trovões','Ar',15,'',1,'Inteligência + 2d6 a até 6 casas. O alvo fica Atordoado por 1 rodada.',{d:2,ef:'atordoa',n:1}],
 ['Armadura Elétrica','Ar',15,'',1,'Quem atacar você de perto sofre 5 de dano. Dura até o fim do combate.',{tipo:'buff',buff:'espinho',val:5}],
 ['Golpe Trovejante','Ar',15,'Armadura Elétrica',1,'Ataque com a arma que causa +8 de dano e Atordoa por 1 rodada. Usa Força ou Agilidade.',{golpe:8,ef:'atordoa',n:1}],
 ['Ondas de Vento','Ar',15,'Rajada de Vento',1,'Dispara 1d6 lâminas a até 6 casas. Cada uma causa Inteligência + 1d6.',{d:1,vezes:6}],
 ['Lâmina de Vácuo','Ar',20,'Rajada de Vento',1,'Inteligência + 3d6 a até 6 casas, com +1d6 para acertar.',{d:3,dadoExtra:1}],
 ['Rajada de Vento Superior','Ar',20,'Rajada de Vento',1,'Inteligência + 3d6 em todos à sua frente, até 6 casas. Pode derrubar. Pega aliados também.',{d:3,cone:1,ef:'cai'}],
 ['Dragão de Raio','Ar',20,'Enxame de Trovões',1,'Inteligência + 3d6 em vários alvos: um para cada ponto de Inteligência, a até 6 casas.',{d:3,multi:1}],
 ['Eletricidade Estática','Ar',25,'',1,'Todos os inimigos a até 6 casas testam Força ou ficam Atordoados até o fim do combate.',{tipo:'aura',d:-1,auto:1,raio:6,ef:'atordoa',n:99,testa:'for',soIni:1}],
 ['Enxame de Trovões Superior','Ar',25,'Enxame de Trovões',1,'Inteligência + 5d6 a até 13 casas. O alvo fica Atordoado por 1 rodada.',{d:5,alc:13,ef:'atordoa',n:1}],
 ['Dragão de Raio Superior','Ar',30,'Dragão de Raio',5,'Inteligência + 6d6 em vários alvos: um para cada ponto de Inteligência, a até 13 casas.',{d:6,alc:13,multi:1}],
 ['Enxame de Trovões Supremo','Ar',40,'Enxame de Trovões Superior',5,'Inteligência + 10d6 a qualquer distância. Atordoa por 2 rodadas.',{d:10,alc:20,ef:'atordoa',n:2}],
 ['Aríete Mágico','Terra',10,'',1,'Inteligência + 2d6 a até 6 casas. '+CAI,{d:2,ef:'cai'}],
 ['Punho de Pedra','Terra',10,'',1,'Toque: Força + 2d6. '+CAI+' Usa Força ou Agilidade para acertar.',{alc:1,corpo:1,d:2,ef:'cai'}],
 ['Enraizar','Terra',10,'',1,PARA+' por 2 rodadas. Alcança 6 casas.',{d:-1,auto:1,ef:'paralisa',n:2}],
 ['Mísseis de Pedra','Terra',15,'Aríete Mágico',1,'Três espinhos a até 6 casas. Cada um causa Inteligência + 1d6.',{d:1,vezes:3}],
 ['Ferrão do Caçador','Terra',25,'Enraizar',1,'Inteligência + 3d6 em todos os inimigos a até 6 casas.',{tipo:'aura',d:3,raio:6,soIni:1}],
 ['Dragão de Terra','Terra',25,'Mísseis de Pedra',5,'Cinco dragões a até 6 casas. Cada um causa Inteligência + 1d6.',{d:1,vezes:5}],
 ['Terremoto','Terra',40,'Ferrão do Caçador',5,'Inteligência + 10d6 em todos a até 6 casas de você. Pega aliados também.',{tipo:'aura',d:10,raio:6}],
 ['Cura Mágica','Luz',20,'',1,'Cura 20 de vida, em você ou em um aliado ao lado.',{id:'cura',tipo:'cura',alc:1,cura:20}],
 ['Cura Mágica Superior','Luz',30,'Cura Mágica',5,'Cura 60 de vida, em você ou em um aliado ao lado.',{tipo:'cura',alc:1,cura:60}],
 ['Aura de Cura','Luz',20,'Cura Mágica',1,'Cura 10 de vida em você e em todos os aliados a até 2 casas. Fere mortos-vivos.',{tipo:'auraCura',cura:10,raio:2}],
 ['Aura de Cura Superior','Luz',30,'Aura de Cura',5,'Cura 30 de vida em você e em todos os aliados a até 3 casas. Fere mortos-vivos.',{tipo:'auraCura',cura:30,raio:3}],
 ['Purificar','Luz',5,'',1,'Remove veneno, fogo e outras condições de você.',{tipo:'purifica'}],
 ['Exorcismo','Luz',15,'',1,'Toque: um morto-vivo comum testa Força ou é destruído na hora. Não afeta os mais poderosos.',{alc:1,d:-1,auto:1,ef:'exorciza'}],
 ['Raio Sagrado','Luz',15,'Exorcismo',1,'Inteligência + 4d6 a até 13 casas. Dano dobrado contra mortos-vivos.',{d:4,alc:13}],
 ['Desintegração Caótica','Luz',20,'Exorcismo',1,'Inteligência + 4d6 em todas as criaturas malignas a até 6 casas: mortos-vivos e quem usa Trevas.',{tipo:'aura',d:4,raio:6,soMal:1,soIni:1,simples:1}],
 ['Raio Sagrado Superior','Luz',25,'Raio Sagrado',1,'Inteligência + 8d6 a qualquer distância. Dano dobrado contra mortos-vivos.',{d:8,alc:20}],
 ['Cegueira','Trevas',5,'',1,'Todos a até 3 casas testam Inteligência ou ficam Cegos por 1 rodada. Pega aliados também.',{tipo:'aura',d:-1,auto:1,raio:3,ef:'cega',n:1,testa:'int'}],
 ['Roubo de Vida','Trevas',15,'',1,'Toque: Força + 2d6 e você recupera metade do dano em vida. Usa Força ou Agilidade para acertar. Só criaturas vivas.',{alc:1,corpo:1,d:2,vampiro:1,soVivo:1}],
 ['Onda das Trevas','Trevas',15,'',1,'Inteligência + 3d6 a até 13 casas.',{d:3,alc:13}],
 ['Ferrões Venenosos','Trevas',15,'',1,'Inteligência + 2d6 a até 6 casas. O alvo testa Força ou fica Envenenado.',{d:2,ef:'veneno'}],
 ['Toxina','Trevas',20,'',1,'Todos a até 6 casas testam Força ou ficam Envenenados. Pega aliados também.',{tipo:'aura',d:-1,auto:1,raio:6,ef:'veneno'}],
 ['Onda das Trevas Superior','Trevas',25,'Onda das Trevas',1,'Inteligência + 6d6 a qualquer distância.',{d:6,alc:20}],
 ['Ferrões Venenosos Superior','Trevas',25,'Ferrões Venenosos',1,'Inteligência + 2d6 em vários alvos: um para cada ponto de Inteligência. Podem ficar Envenenados.',{d:2,multi:1,ef:'veneno'}],
 ['Esfera das Trevas','Trevas',35,'Onda das Trevas Superior',5,'Inteligência + 8d6 em todos a até 3 casas de você. Pega aliados também.',{tipo:'aura',d:8,raio:3}],
 ['Arpão Negro','Trevas',40,'Onda das Trevas Superior',5,'Inteligência + 12d6 a qualquer distância.',{d:12,alc:20}]
]) M.HABS[n]={t:G,custo,el,pre,nv,desc,m:mg};
M.ELEMENTOS=['Fogo','Água','Ar','Terra','Luz','Trevas'];
/* seções na ordem do Manual Básico */
M.SECOES=['Truques','Magias Gerais',...M.ELEMENTOS];
M.secao=n=>n==='Cegueira'||n==='Tiro de Energia'?'Truques':M.HABS[n].el==='*'?'Magias Gerais':M.HABS[n].el;
/* o que esta magia libera depois */
M.abre=n=>Object.keys(M.HABS).filter(x=>M.HABS[x].pre===n);
M.temHab=(h,n)=>h.habs.some(x=>x.n===n);
M.contaHab=(h,n)=>h.habs.filter(x=>x.n===n).length;
M.elemento=h=>{ const e=h.habs.find(x=>x.n==='Elementalista'); return e&&e.nota||'Fogo'; };
M.custoHab=(h,n)=>{ const b=M.HABS[n]; if(!b) return 0; let c=b.custo||0; if(b.t===G&&c>0){ const el=b.el==='*'?M.elemento(h):b.el; if(h.habs.some(x=>x.n==='Elementalista'&&x.nota===el)) c=Math.max(5,c-5); } return c; };
/* o que oferecer ao subir de nível */
/* por que ainda não dá para aprender: '' quando dá, null quando já aprendeu tudo o que podia */
M.bloqueio=(h,n)=>{ const b=M.HABS[n], nv=h.nivel+1, q=M.contaHab(h,n); if(n==='Elementalista') return M.ELEMENTOS.every(e=>h.habs.some(x=>x.n===n&&x.nota===e))?null:''; if(q){ if(n==='Ataque Especial: Poderoso') return ''; if(n==='Defesa Aprimorada') return q<2?'':null; if(n==='Maestria em Arma') return q>=2?null:nv>=5?'':'Nível 5 para a segunda vez'; return null; }
 return [nv<(b.nv||1)?'Nível '+b.nv:'',b.pre&&!M.temHab(h,b.pre)?b.pre:''].filter(Boolean).join('; '); };
M.opcoesNivel=h=>Object.keys(M.HABS).filter(n=>n!=='Elementalista'&&n!=='Tiro de Energia'&&M.bloqueio(h,n)==='').concat(M.ELEMENTOS.filter(e=>!h.habs.some(x=>x.n==='Elementalista'&&x.nota===e)).map(e=>'Elementalista|'+e));
M.ehMagia=n=>{ const b=M.HABS[n.split('|')[0]]; return !!b&&b.t===G; };
/* sugestões para quem está começando */
M.recomendadas=h=>{ const el=M.elemento(h), int=M.attrs(h).int; const L=int>=3?(M.temHab(h,'Raio Sagrado')?['Raio Sagrado Superior','Defesa Aprimorada','Aura de Cura','Vigoroso']:['Bola de Fogo','Ataque Mágico Superior','Defesa Aprimorada','Dragão de Fogo','Vigoroso']):['Ataque Especial: Poderoso','Defesa Aprimorada','Vigoroso','Maestria em Arma']; const o=M.opcoesNivel(h); return L.filter(n=>o.includes(n)).slice(0,2); };

/* ---------- herói ---------- */
M.PRONTOS=[
 {nome:'Cezar',papel:'Protetor',g:'m',ret:'cavaleiro-01',attr:{for:3,agi:2,int:1},habs:['Bloqueio','Guarda de Ferro','Interpor'],eq:{arma:'Espada',armadura:'Armadura Média',escudo:'Escudo Médio'},po:{'Poção de Cura':2},frase:'Aguenta pancada e segura a linha de frente. O mais fácil para começar.',dif:'Fácil'},
 {nome:'Nicholas',papel:'Mago de fogo',g:'m',ret:'mago-03',attr:{for:1,agi:2,int:3},habs:[['Elementalista','Fogo'],'Incinerar','Ataque Mágico'],eq:{foco:'Cajado',armadura:'Armadura Leve'},po:{'Poção de Mana':1,'Poção de Cura':1},frase:'Dano altíssimo de longe, mas cai rápido se for cercado.',dif:'Média'},
 {nome:'Luis',papel:'Caçador',g:'m',ret:'arqueiro-03',attr:{for:2,agi:3,int:1},habs:['Companheiro Animal','Sentidos Aguçados','Ataque Especial: Preciso'],eq:{arma:'Arco',armadura:'Armadura Leve'},po:{'Poção de Cura':2},frase:'Atira de longe enquanto o lobo Cinza segura os inimigos.',dif:'Fácil'},
 {nome:'Layla',papel:'Ladina',g:'f',ret:'bandida-02',attr:{for:1,agi:3,int:2},habs:['Furtividade','Ladinagem','Combate com Duas Armas'],eq:{arma:'Espada',arma2:'Adaga ou Faca',armadura:'Armadura Leve',acessorio:'Manto do ladrão'},po:{'Poção de Cura':3},frase:'Frágil na briga, imbatível para furtar, abrir portas e escapar de confusão.',dif:'Difícil'},
 {nome:'Tataia',papel:'Curandeira',g:'f',ret:'curandeiro-04',attr:{for:1,agi:2,int:3},habs:[['Elementalista','Luz'],'Cura Mágica','Raio Sagrado'],eq:{foco:'Símbolo Sagrado',armadura:'Armadura Leve',escudo:'Escudo Médio'},po:{'Poção de Mana':1,'Poção de Cura':1},frase:'Cura a si mesma e destrói mortos-vivos com luz.',dif:'Média'}];
M.novoHeroi=p=>{ const h={nome:p.nome,papel:p.papel||'',g:p.g||'m',ret:p.ret||'',img:p.img||'',attr:{...p.attr},nivel:p.nivel||1,niveis:p.niveis||[],habs:p.habs.map(x=>Array.isArray(x)?{n:x[0],nota:x[1]}:{n:x}),
  eq:{arma:null,arma2:null,foco:null,armadura:null,escudo:null,acessorio:null,...p.eq},bolsa:[],po:{...p.po},moedas:p.moedas??30,pe:0,fio:0};
 if(M.mago(h)&&!M.temHab(h,'Tiro de Energia')) h.habs.push({n:'Tiro de Energia'}); const d=M.derivar(h); h.pv=d.pvMax; h.pm=d.pmMax; return h; };
M.mago=h=>h.habs.some(x=>M.HABS[x.n]&&M.HABS[x.n].t===G);
M.attrs=h=>{ const a={...h.attr}; for(const n of h.niveis) for(const k of n.attrs||[]) a[k]++; return a; };
M.derivar=h=>{ const a=M.attrs(h), pvN=h.niveis.filter(n=>n.vida==='pv').length, pmN=h.niveis.filter(n=>n.vida==='pm').length;
 const ac=M.ACESSORIOS[h.eq.acessorio]||{}, ar=M.ARMADURAS[h.eq.armadura]||{}, es=M.ESCUDOS[h.eq.escudo]||{}, da=Math.min(2,M.contaHab(h,'Defesa Aprimorada'));
 const bonus=Math.min(4,(ar.def||0)+(es.def||0)+da*2+(ac.def||0));
 return {a,pvMax:40+10*a.for+10*pvN+(M.temHab(h,'Pontos de Vida Extras')?20:0)+(ac.pv||0),pmMax:40+10*a.int+10*pmN+(M.temHab(h,'Pontos de Mana Extras')?20:0)+(ac.pm||0),def:a.agi+5+bonus,bonus,rd:(ar.rd||0)+da+(M.temHab(h,'Vigoroso')?2:0),mov:Math.max(3,Math.floor((a.agi+5-(ar.pesada||es.pesada?2:0))/1.5))}; };
M.podeUsar=(h,n)=>{ const i=M.item(n), a=M.attrs(h); return !i||!i.req||a[i.req[0]]>=i.req[1]; };
/* equipa um item da bolsa; o que sai volta para a bolsa */
M.equipar=(h,n)=>{ const t=M.tipoItem(n), i=M.item(n), k=h.bolsa.indexOf(n); if(k<0||!t||t==='pocao'||!M.podeUsar(h,n)) return false; h.bolsa.splice(k,1);
 const tira=s=>{ if(h.eq[s]){ h.bolsa.push(h.eq[s]); h.eq[s]=null; } };
 if(t==='arma'){ if(!i.duas&&M.temHab(h,'Combate com Duas Armas')&&h.eq.arma&&!M.ARMAS[h.eq.arma].duas&&!h.eq.arma2&&!h.eq.escudo){ h.eq.arma2=n; return true; } tira('arma'); if(i.duas){ tira('arma2'); tira('escudo'); tira('foco'); } if(h.eq.foco&&M.FOCOS[h.eq.foco].duas) tira('foco'); }
 else if(t==='escudo'){ tira('escudo'); tira('arma2'); if(h.eq.arma&&M.ARMAS[h.eq.arma].duas) tira('arma'); if(h.eq.foco&&M.FOCOS[h.eq.foco].duas) tira('foco'); }
 else if(t==='foco'){ tira('foco'); if(i.duas){ tira('arma'); tira('arma2'); tira('escudo'); } else if(h.eq.arma&&M.ARMAS[h.eq.arma].duas) tira('arma'); }
 else tira(t);
 h.eq[t]=n; M.ajustar(h); return true; };
M.ajustar=h=>{ const d=M.derivar(h); h.pv=lim(h.pv,0,d.pvMax); h.pm=lim(h.pm,0,d.pmMax); };
M.usarPocao=(h,n)=>{ const p=M.POCOES[n]; if(!p||!(h.po[n]>0)) return null; h.po[n]--; if(!h.po[n]) delete h.po[n]; const d=M.derivar(h); if(p.pv) h.pv=Math.min(d.pvMax,h.pv+p.pv); if(p.pm) h.pm=Math.min(d.pmMax,h.pm+p.pm); return p; };
M.descansar=(h,cheio)=>{ const d=M.derivar(h); if(cheio){ h.pv=d.pvMax; h.pm=d.pmMax; } else { h.pv=Math.min(d.pvMax,h.pv+Math.floor(d.pvMax/5)); h.pm=Math.min(d.pmMax,h.pm+Math.floor(d.pmMax/5)); } };
M.nivelDeAtributo=n=>n===4||n===7||n===10;
M.subirNivel=(h,vida,escolha)=>{ const a=M.derivar(h), n=h.nivel+1; h.niveis.push({n,vida,attrs:Array.isArray(escolha)?escolha:[]}); if(typeof escolha==='string'&&escolha){ const [nome,nota]=escolha.split('|'); h.habs.push(nota?{n:nome,nota}:{n:nome}); } h.nivel=n; if(M.mago(h)&&!M.temHab(h,'Tiro de Energia')) h.habs.push({n:'Tiro de Energia'});
 const d=M.derivar(h); h.pv+=d.pvMax-a.pvMax; h.pm+=d.pmMax-a.pmMax; };
/* teste fora de combate: 2d6 + atributo, +1d6 se tiver a habilidade certa */
M.bonusTeste=(h,t)=>{ let b=0; if((t.habs||[]).includes('Furtividade')&&h.eq.acessorio==='Manto do ladrão') b++; return b+(t.bonus||0); };
M.dadosTeste=(h,t)=>2+((t.habs||[]).some(n=>M.temHab(h,n))?1:0);
M.testar=(h,t)=>{ const n=M.dadosTeste(h,t), v=M.rolar(n), at=M.attrs(h)[t.attr], b=M.bonusTeste(h,t), tot=soma(v)+at+b; const falha=v.every(x=>x===1), crit=v.filter(x=>x===6).length>=2; return {v,at,b,tot,dif:t.dif,ok:!falha&&(crit||tot>=t.dif),falha,crit}; };
M.chance=(h,t)=>{ const n=M.dadosTeste(h,t), m=M.attrs(h)[t.attr]+M.bonusTeste(h,t); let ok=0,tt=0; const f=(k,s,u,x)=>{ if(!k){ tt++; if(!u&&(x>=2||s+m>=t.dif)) ok++; return; } for(let i=1;i<=6;i++) f(k-1,s+i,u&&i===1,x+(i===6?1:0)); }; f(n,0,true,0); return ok/tt; };
/* ficha vinda do app Fichas Steel Blood: usa o que o jogo conhece e avisa o que ficou de fora */
M.importar=c=>{ const fora=[], habs=[]; for(const x of c.habs||[]){ if(M.HABS[x.nome]) habs.push(x.nome==='Elementalista'?[x.nome,x.nota||'Fogo']:x.nome); else fora.push(x.nome); }
 const eq={}, po={}, bolsa=[]; for(const i of c.itens||[]){ const t=M.tipoItem(i.nome); if(!t){ continue; } if(t==='pocao'){ po[i.nome]=Math.min(5,(po[i.nome]||0)+(i.qtd||1)); continue; } if(t==='acessorio'){ if(c.acessorio===i.id&&!eq.acessorio) eq.acessorio=i.nome; else bolsa.push(i.nome); continue; }
  if(i.equipado&&!eq[t]){ eq[t]=i.nome; if(t==='arma'&&(i.qtd||1)>1&&!M.ARMAS[i.nome].duas) eq.arma2=i.nome; } else if(i.equipado&&t==='arma'&&!eq.arma2&&!M.ARMAS[i.nome].duas) eq.arma2=i.nome; else bolsa.push(i.nome); }
 if(!habs.some(n=>M.HABS[Array.isArray(n)?n[0]:n].t===G)&&!eq.arma) eq.arma='Espada'; if(!po['Poção de Cura']) po['Poção de Cura']=1;
 const h=M.novoHeroi({nome:c.nome||'Herói',papel:c.conceito||'Sua ficha',g:c.genero==='f'?'f':'m',img:c.retrato||'',attr:{for:+c.attr.for||1,agi:+c.attr.agi||1,int:+c.attr.int||1},nivel:c.nivel||1,niveis:JSON.parse(JSON.stringify(c.niveis||[])),habs,eq,po,moedas:Math.min(200,Math.max(30,c.moedas||0))}); h.bolsa=bolsa.slice(0,12); return {h,fora}; };

/* ---------- criaturas ---------- */
const at=M.at=(nome,o)=>({id:nome,nome,tipo:'ataque',alc:1,attr:'for',d:1,mais:0,custo:0,...o});
M.CRIATURAS={
 goblin:{nome:'Goblin',ret:'goblin-01',a:[1,3,1],pv:18,def:8,mov:5,ac:[at('Faca torta',{attr:'agi',d:1,mais:1})]},
 goblinArq:{nome:'Goblin arqueiro',ret:'goblin-03',a:[1,3,1],pv:14,def:8,mov:4,longe:1,ac:[at('Flecha torta',{attr:'agi',d:1,mais:1,alc:8})]},
 hobgoblin:{nome:'Hobgoblin',ret:'hobgoblin-01',a:[3,2,1],pv:36,def:9,mov:4,ac:[at('Espada curva',{d:2,mais:1})]},
 zumbi:{nome:'Zumbi',ret:'zumbi-01',a:[2,1,1],pv:26,def:6,mov:3,mv:1,ac:[at('Garras podres',{d:1,mais:3})]},
 zumbiGrande:{nome:'Zumbi inchado',ret:'zumbi-03',a:[3,1,1],pv:44,def:6,mov:2,mv:1,ac:[at('Peso morto',{d:2,mais:2})]},
 esqArq:{nome:'Esqueleto arqueiro',ret:'esqueleto-02',a:[1,2,1],pv:18,def:8,mov:3,mv:1,longe:1,ac:[at('Flecha velha',{attr:'agi',d:1,mais:2,alc:8})]},
 esqueleto:{nome:'Esqueleto',ret:'esqueleto-01',a:[2,2,1],pv:22,def:8,mov:4,mv:1,ac:[at('Espada enferrujada',{d:1,mais:3})]},
 aranha:{nome:'Aranha gigante',ret:'aranha-01',a:[2,3,1],pv:24,def:8,mov:5,ac:[at('Picada',{attr:'agi',d:1,mais:2,ef:'veneno',dif:9})]},
 aranhaMae:{nome:'Viúva da floresta',ret:'aranha-02',a:[3,3,1],pv:52,def:9,mov:4,ac:[at('Presas',{d:2,mais:1,ef:'veneno',dif:9}),at('Teia',{attr:'agi',d:0,mais:2,alc:5,ef:'paralisa',dif:9,cd:3})]},
 selene:{nome:'Selene Vael',ret:'necromante-05',a:[1,2,4],pv:66,def:9,mov:4,longe:1,mal:1,ac:[at('Energia negativa',{attr:'int',d:2,mais:2,alc:7,el:'Trevas'}),at('Mãos do túmulo',{attr:'int',tipo:'marca',forma:'cruz',d:3,mais:3,alc:9,el:'Trevas',cd:3})]},
 edran:{nome:'O Sineiro',sub:'Setenta anos de pé na mesma ponte',chefe:1,ret:'cavaleiro-morte-01',a:[4,2,2],pv:100,def:10,rd:1,mov:4,mv:1,ac:[at('Lâmina fria',{d:2,mais:3}),at('Badalada',{attr:'int',tipo:'marca',forma:'linha',d:3,mais:3,alc:12,el:'Trevas',cd:3})]},
 guarda:{nome:'Guarda do Barão',ret:'guarda-01',a:[2,2,1],pv:28,def:9,mov:4,ac:[at('Lança',{d:1,mais:3})]},
 besteiro:{nome:'Besteiro',ret:'guarda-08',a:[2,2,1],pv:26,def:8,mov:3,longe:1,ac:[at('Besta pesada',{attr:'agi',d:2,mais:1,alc:9})]},
 capitao:{nome:'Capitão Roque',ret:'guarda-04',a:[3,3,2],pv:56,def:10,mov:4,ac:[at('Espada de oficial',{d:2,mais:2}),at('Golpe poderoso',{d:2,mais:9,cd:3})]},
 barao:{nome:'Barão Vesper',ret:'nobre-03',a:[1,2,4],pv:54,def:9,mov:3,longe:1,mal:1,ac:[at('Sangue comandado',{attr:'int',d:2,mais:2,alc:7,el:'Trevas'})]},
 kharzun:{nome:'Kharzun',sub:'Dormia embaixo de quatrocentas pessoas',ret:'dragao-04',a:[5,3,4],pv:150,def:10,rd:2,mov:4,tam:2,chefe:1,ac:[at('Garras',{d:2,mais:2}),at('Cauda',{d:1,mais:4,giro:1,cd:2}),at('Sopro de brasa',{attr:'int',tipo:'marca',forma:'cone',d:4,mais:4,alc:7,el:'Fogo',ef:'queima',cd:3})]},
 // Ferrobrasa
 guardaNovo:{nome:'Guarda novato',ret:'soldado-03',a:[2,2,1],pv:20,def:8,mov:4,ac:[at('Lança trêmula',{d:1,mais:2})]},
 cao:{nome:'Cão de guarda',ret:'cao-01',a:[2,3,1],pv:20,def:8,mov:6,ac:[at('Mordida',{attr:'agi',d:1,mais:2,ef:'cai',dif:9})]},
 roque:{nome:'Roque',ret:'guarda-04',a:[3,3,2],pv:58,def:10,mov:4,ac:[at('Espada de oficial',{d:2,mais:3})]},
 // Três Marés
 afogado:{nome:'Marujo afogado',ret:'zumbi-02',a:[2,1,1],pv:20,def:7,mov:3,mv:1,ac:[at('Mãos inchadas',{d:1,mais:2})]},
 esqPirata:{nome:'Esqueleto pirata',ret:'esqueleto-03',a:[2,3,1],pv:26,def:8,mov:4,mv:1,ac:[at('Sabre enferrujado',{d:1,mais:3})]},
 esqArqPirata:{nome:'Esqueleto artilheiro',ret:'esqueleto-02',a:[1,2,1],pv:18,def:8,mov:3,mv:1,longe:1,ac:[at('Flecha molhada',{attr:'agi',d:1,mais:2,alc:8})]},
 tubarao:{nome:'Tubarão',ret:'tubarao-01',a:[4,3,1],pv:44,def:8,mov:5,ac:[at('Mordida',{d:2,mais:2})]},
 tritao:{nome:'Lanceiro tritão',ret:'tritao-01',a:[2,3,2],pv:28,def:9,mov:4,ac:[at('Lança de coral',{attr:'agi',d:1,mais:3,alc:2})]},
 naga:{nome:'A Guardiã',ret:'naga-01',a:[3,3,3],pv:66,def:9,mov:4,ac:[at('Duas espadas',{d:2,mais:1}),at('Seis espadas',{d:2,mais:2,giro:1,cd:3}),at('Redemoinho',{attr:'int',tipo:'marca',forma:'cruz',d:3,mais:2,alc:8,el:'Água',cd:3})]},
 isauraInimiga:{nome:'Capitã Isaura',ret:'pirata-03',a:[2,3,2],pv:46,def:9,mov:4,ac:[at('Sabre',{attr:'agi',d:2,mais:1}),at('Pistola',{attr:'agi',d:2,mais:3,alc:7,cd:2})]},
 marujo:{nome:'Marujo',ret:'pirata-02',a:[2,2,1],pv:24,def:8,mov:4,ac:[at('Sabre',{d:1,mais:3})]},
 barqueiro:{nome:'O Barqueiro',sub:'Ninguém no bote dele morreu',ret:'ceifador-01',a:[4,3,4],pv:105,def:10,rd:1,mov:4,mv:1,chefe:1,ac:[at('Remo e foice',{d:2,mais:3}),at('Maré negra',{attr:'int',tipo:'marca',forma:'cone',d:3,mais:4,alc:7,el:'Água',cd:3}),at('Cobrança',{attr:'int',d:2,mais:3,alc:6,el:'Trevas',cd:2})]},
 // O Baile de Ninguém
 armadura:{nome:'Armadura vazia',ret:'armadura-assombrada-01',a:[3,1,1],pv:30,def:9,mov:3,mv:1,ac:[at('Manopla',{d:1,mais:3})]},
 reflexo:{nome:'Reflexo',ret:'espectro-01',a:[1,3,3],pv:26,def:9,mov:5,mv:1,ac:[at('Toque frio',{attr:'agi',d:1,mais:3,el:'Trevas'})]},
 guardaReal:{nome:'Guarda real',ret:'soldado-01',a:[2,2,1],pv:28,def:9,mov:4,ac:[at('Espada',{d:1,mais:3})]},
 esgrimista:{nome:'Príncipe Florian',ret:'nobre-07',a:[2,4,2],pv:46,def:10,mov:5,ac:[at('Florete',{attr:'agi',d:2,mais:1})]},
 envenenadora:{nome:'Duquesa Odete',ret:'nobre-06',a:[2,3,3],pv:44,def:9,mov:3,ac:[at('Lâmina da bengala',{attr:'agi',d:1,mais:4,ef:'veneno',dif:10})]},
 inquisidor:{nome:'Inquisidor Gaspar',ret:'sacerdote-04',a:[2,3,3],pv:46,def:9,mov:4,longe:1,ac:[at('Besta de prata',{attr:'agi',d:2,mais:2,alc:8})]},
 bertaInimiga:{nome:'Capitã Berta',ret:'guarda-02',a:[4,2,2],pv:60,def:10,mov:4,ac:[at('Alabarda',{d:2,mais:2,alc:2})]},
 ninguem:{nome:'Ninguém',sub:'Quarenta e duas vozes ao mesmo tempo',ret:'sombra-01',a:[3,4,4],pv:100,def:10,rd:1,mov:5,mal:1,chefe:1,ac:[at('Garra sem linhas',{attr:'agi',d:2,mais:2,el:'Trevas'}),at('Meia-noite',{attr:'int',tipo:'marca',forma:'cruz',d:4,mais:3,alc:9,el:'Trevas',cd:3}),at('Passo de valsa',{attr:'agi',d:1,mais:3,giro:1,el:'Trevas',cd:2})]},
 // aliados
 isaura:{nome:'Isaura',ret:'pirata-03',a:[2,3,2],pv:50,def:9,mov:4,ac:[at('Sabre',{attr:'agi',d:2,mais:2}),at('Pistola',{attr:'agi',d:2,mais:4,alc:7,cd:2})]},
 nerissa:{nome:'Nerissa',ret:'sereia-01',a:[2,3,3],pv:42,def:9,mov:5,ac:[at('Tridente',{attr:'agi',d:2,mais:1,alc:2})]},
 imediato:{nome:'Sua tripulação',ret:'pirata-02',a:[3,3,1],pv:50,def:9,mov:4,ac:[at('Sabre',{d:2,mais:2})]},
 berta:{nome:'Berta',ret:'guarda-02',a:[4,2,2],pv:56,def:10,mov:4,ac:[at('Alabarda',{d:2,mais:3,alc:2})]},
 conde:{nome:'Conde Dragomir',ret:'vampiro-04',a:[3,4,3],pv:46,def:10,mov:6,mv:1,ac:[at('Garras de conde',{attr:'agi',d:2,mais:2})]},
 lobo:{nome:'Cinza',ret:'lobo-01',a:[2,3,1],pv:40,def:8,mov:6,ac:[at('Mordida',{attr:'agi',d:1,mais:3})]},
 nix:{nome:'Nix',ret:'goblin-07',a:[1,3,3],pv:32,def:9,mov:5,longe:1,ac:[at('Atirar parafusos',{attr:'agi',d:1,mais:3,alc:7}),{id:'Bomba',nome:'Bomba caseira',tipo:'area',alc:6,raio:1,attr:'int',d:3,mais:3,custo:0,cd:3,el:'Fogo'}]},
 dagna:{nome:'Dagna',ret:'ferreira-02',a:[4,1,2],pv:60,def:9,rd:1,mov:3,ac:[at('Martelo de forja',{d:2,mais:3})]},
 edranAliado:{nome:'Sir Edran',ret:'cavaleiro-morte-01',a:[4,2,2],pv:70,def:10,rd:1,mov:4,mv:1,ac:[at('Lâmina fria',{d:2,mais:3})]},
 seleneAliada:{nome:'Selene',ret:'necromante-05',a:[1,2,4],pv:50,def:9,mov:4,longe:1,ac:[at('Energia negativa',{attr:'int',d:2,mais:3,alc:7,el:'Trevas'})]},
 reiGorba:{nome:'Rei Gorba',ret:'goblin-04',a:[3,1,2],pv:55,def:8,mov:3,ac:[at('Concha real',{d:2,mais:3})]}};

/* ---------- mapas: # não passa ---------- */
M.MAPAS={
 estrada:['#####..#####','..###..#####','#..##..##.##','##......#..#','##..........','##..#.......','####....####','#####..#####'],
 floresta:['############','#####...####','#####..#..##','##........##','####.#....##','######...###','##.#....####','##....######'],
 vila:['###.########','####.##..###','####....####','#....##..###','#.##.##..###','#.##....##..','##.##..##..#','#####..#####'],
 mina:['############','#..###..#..#','#..###.....#','##.....#..##','##.#...##..#','##.#....#.##','#####...#..#','######..#.##'],
 cripta:['############','#..######..#','#.###..###.#','#..........#','#.##....##.#','#...#..#...#','#..##..##..#','#####..#####'],
 cemiterio:['############','##...#..####','#..#..#..###','#..........#','#..#.#....##','##.##....###','##.......###','#####..#####'],
 ponte:['############','#.########.#','#..######..#','............','..########..','#.########.#','############','############'],
 salao:['############','#...####...#','#..#.....#.#','#..........#','#..........#','#..#.....#.#','#..........#','#..........#'],
 covil:['############','############','###.......##','##........##','##........##','##.......###','####.....###','#####..#####'],
 navio:['############','############','###......###','###.#....###','###......###','###......###','############','############'],
 praia:['############','##.....#..##','##.......###','##.....#####','##....######','#..#########','############','############'],
 submerso:['############','#####..#####','##.#....#.##','##..#..#..##','##........##','##..#..#..##','####....####','#####..#####'],
 porto:['############','#.####.#####','##......#.##','#.........##','#.##.##.#.##','#.##.####.##','#.##.####.##','############'],
 telhados:['############','###...######','###...######','###....#.###','###.#...####','###.....####','###....#####','############'],
 biblioteca:['############','############','##.#....#.##','##.#....#.##','##.#....#.##','##........##','#####..#####','#####..#####'],
 lab:['############','############','###.......##','##........##','##........##','##........##','##.#####..##','##.#####..##'],
 jardim:['############','#..........#','####....####','####.##.####','####.##.####','####....####','#..........#','#####..#####'],
 sombras:['############','######..#..#','#####...#..#','####..#...##','#####....###','######...###','#####...####','#####.######'],
 taverna:['############','####.#######','#..........#','##.##...#..#','##........##','#..#..#..#.#','##........##','#####..#####'],
 neve:['############','##.....#.###','###.......##','##.........#','##.#.......#','##.##.....##','##...##.####','############'],
 arena:['############','############','##..#.....##','##......#.##','##........##','##.#....#.##','####....####','#####..#####'],
 deserto:['############','####..###...','#...######..','#..#######..','#...#####..#','#........###','##.#.....###','############'],
 templo:['############','##........##','#.#......#.#','#....##....#','#....##....#','#.#......#.#','##........##','#####..#####'],
 piramide:['############','####....####','####.##.####','#....##....#','####....####','###......###','#####..#####','#####..#####'],
 caverna:['############','##...###..##','##..#####.##','##....######','##..########','##......####','###...######','############'],
 acampamento:['############','############','####.....###','####.##..###','#####....###','#####...####','#####..#####','#####..#####'],
 fort:['############','####....####','###......###','###..##..###','###......###','###......###','####....####','#####..#####'],
 masmorra:['############','#....##....#','#....##....#','##.#####.###','#..........#','####.###.###','####.##....#','############'],
 pantano:['############','##.....#..##','#.........##','##.......#.#','##........##','#...##....##','#.........##','############']};
M.IMG={fort:'fortaleza-gelo',masmorra:'masmorra',neve:'neve',arena:'arena',deserto:'deserto',templo:'templo',piramide:'piramide',caverna:'caverna',acampamento:'acampamento',pantano:'pantano',estrada:'estrada',floresta:'floresta-sombria',vila:'vila',mina:'mina',cripta:'cripta',cemiterio:'cemiterio',ponte:'ponte-abismo',salao:'salao-castelo',covil:'covil-dragao',taverna:'taverna',navio:'navio',praia:'praia-naufragio',submerso:'templo-submerso',porto:'porto',telhados:'telhados',biblioteca:'biblioteca',lab:'laboratorio',jardim:'jardim-palacio',sombras:'plano-sombras'};
M.DIFS={facil:{nome:'Tranquila',pv:.95,dano:0,teste:0,desc:'Para quem quer só a história.'},normal:{nome:'Normal',pv:1.3,dano:2,teste:1,atq:1,desc:'Difícil, mas justa. Jogar sem pensar custa caro.'},dificil:{nome:'Brutal',pv:1.6,dano:4,teste:2,atq:2,desc:'Um erro pode ser o último.'}};

/* ---------- combate ---------- */
M.criarUnidade=(tipo,lado,x,y,dif)=>{ const c=M.CRIATURAS[tipo], D=lado==='i'?M.DIFS[dif||'normal']:M.DIFS.normal, pv=Math.round(c.pv*D.pv); return {tipo,nome:c.nome,ret:c.ret,lado,x,y,tam:c.tam||1,pv,pvMax:pv,pm:0,pmMax:0,a:{for:c.a[0],agi:c.a[1],int:c.a[2]},def:c.def,rd:c.rd||0,mov:c.mov,mv:!!c.mv,mal:!!c.mal,longe:!!c.longe,chefe:!!c.chefe,dmais:lado==='i'?D.dano:0,atqD:lado==='i'?D.atq||0:0,acoes:JSON.parse(JSON.stringify(c.ac)),cd:{},cond:{},reac:{},ef:{}}; };
M.acoesHeroi=h=>{ const L=[], a=M.attrs(h), arma=M.ARMAS[h.eq.arma], F=M.FOCOS[h.eq.foco]||{}, forte=M.temHab(h,'Forte')?2:0, ma=M.contaHab(h,'Maestria em Arma');
 const base=n=>{ const w=M.ARMAS[n]; return {tipo:'ataque',alc:w.dist?20:1,attr:w.dist?'agi':a.agi>a.for?'agi':'for',dAttr:'for',d:w.d,mais:(w.dist?0:forte)+(ma?ma*(w.duas?5:3):0)+(h.fio||0),arma:1,dist:!!w.dist,el:''}; };
 if(arma){ const b=base(h.eq.arma); L.push({...b,id:'arma',nome:h.eq.arma==='Adaga ou Faca'?'Adaga':h.eq.arma,custo:0});
  const esp=(n,id,o)=>{ if(M.temHab(h,'Ataque Especial: '+n)) L.push({...b,id,nome:'Ataque '+n,custo:M.HABS['Ataque Especial: '+n].custo,desc:M.HABS['Ataque Especial: '+n].desc,...o}); };
  esp('Poderoso','poderoso',{mais:b.mais+10}); for(let k=2;k<=M.contaHab(h,'Ataque Especial: Poderoso');k++) esp('Poderoso','poderoso'+k,{nome:'Ataque Poderoso ×'+k,mais:b.mais+10*k,custo:10*k,desc:`Causa +${10*k} de dano por ${10*k} de mana.`}); esp('Preciso','preciso',{dadoExtra:1}); esp('Flamejante','flamejante',{el:'Fogo',ef:'queima'}); esp('Venenoso','venenoso',{ef:'veneno',dif:10+Math.floor(h.nivel/2)}); esp('Paralisante','paralisante',{ef:'paralisa',n:1,dif:10+Math.floor(h.nivel/2)}); if(!arma.dist) esp('Giratório','giratorio',{giro:1});
  if(M.temHab(h,'Combate com Duas Armas')&&h.eq.arma2&&!arma.duas) L.push({...b,id:'duas',nome:'Duas armas',custo:0,duplo:base(h.eq.arma2),completa:1,desc:M.HABS['Combate com Duas Armas'].desc}); }
 else if(!h.eq.foco||!M.mago(h)) L.push({id:'soco',nome:'Soco',tipo:'ataque',alc:1,attr:'for',d:0,mais:1+forte,custo:0,arma:1,el:''});
 const dif=10+Math.floor(h.nivel/2), fisico=a.agi>a.for?'agi':'for';
 for(const x of h.habs){ const b=M.HABS[x.n]; if(!b||!b.m||L.some(l=>l.nome===x.n)) continue; const g=b.m, el=b.el==='*'||!b.el?M.elemento(h):b.el, comum={id:g.id||x.n,nome:x.n,custo:M.custoHab(h,x.n),el,mag:1,desc:b.desc,dif};
  if(g.golpe){ const w=arma&&!arma.dist?base(h.eq.arma):{d:0,mais:1+forte}; L.push({...comum,tipo:'ataque',alc:1,attr:fisico,dAttr:'for',d:w.d,mais:w.mais+g.golpe,ef:g.ef,n:g.n,golpe:1}); continue; }
  const o={tipo:'ataque',alc:6,attr:'int',mais:g.d>0?F.dano||0:0,atq:F.atq||0,...g}; if(g.corpo){ o.attr=fisico; o.dAttr='for'; o.mais=0; o.atq=0; } if(g.cura) o.cura=g.cura+(F.cura||0); if(g.multi) o.multi=Math.max(1,a.int); L.push({...o,...comum}); }
 if(M.temHab(h,'Guarda de Ferro')) L.push({id:'guarda',nome:'Guarda de Ferro',tipo:'buff',buff:'guarda',custo:10,livre:1,desc:M.HABS['Guarda de Ferro'].desc});
 if(M.temHab(h,'Fúria')) L.push({id:'furia',nome:'Fúria',tipo:'buff',buff:'furia',custo:30,desc:M.HABS['Fúria'].desc});
 return L; };
M.unidadeHeroi=(h,x,y)=>{ const d=M.derivar(h); return {heroi:true,nome:h.nome,ret:h.ret,img:h.img,lado:'h',x,y,tam:1,pv:Math.max(1,h.pv),pvMax:d.pvMax,pm:h.pm,pmMax:d.pmMax,a:{...d.a},def:d.def,bonusDef:d.bonus,rd:d.rd,mov:d.mov,dmais:0,acoes:M.acoesHeroi(h),cd:{},cond:{},ef:{surpresa:M.temHab(h,'Furtividade')?1:0,saude:M.temHab(h,'Saúde de Ferro')?1:0},reac:{Bloqueio:M.temHab(h,'Bloqueio'),Interpor:M.temHab(h,'Interpor'),'Contra-ataque':M.temHab(h,'Contra-ataque')}}; };
/* cfg: {mapa, heroi:[x,y], inimigos:[[tipo,x,y,{ajustes}]], aliados:[[tipo,x,y]], surpresa:'h'|'i'} */
M.iniciar=(h,cfg,dif)=>{ const st={mapa:cfg.mapa,cfg,dif:dif||'normal',us:[],rodada:1,vez:0,marcas:[],h,fim:null,log:[]}; let k=0; const poe=u=>{ u.id=k++; st.us.push(u); return u; };
 poe(M.unidadeHeroi(h,cfg.heroi[0],cfg.heroi[1])); const al=[...(cfg.aliados||[])]; if(M.temHab(h,'Companheiro Animal')) al.unshift(['lobo',0,0]);
 for(const [t,x,y] of al){ const u=M.criarUnidade(t,'h',x,y); const p=M.livrePerto(st,x||cfg.heroi[0],x?y:cfg.heroi[1],1); u.x=p[0]; u.y=p[1]; if(t==='lobo') { u.pv=u.pvMax=30+5*(h.nivel-1); u.dmais=Math.floor((h.nivel-1)/2); } poe(u); }
 const esperado=cfg.nivel||h.nivel, sobra=Math.max(0,h.nivel-esperado); const nomes={};
 for(const [t,x,y,o] of cfg.inimigos){ const u=M.criarUnidade(t,'i',x,y,dif), p=M.livrePerto(st,x,y,u.tam); u.x=p[0]; u.y=p[1]; if(sobra){ u.pvMax=u.pv=Math.round(u.pv*(1+.15*sobra)); u.dmais+=Math.min(6,sobra); u.def+=Math.floor(sobra/3); } if(o){ if(o.pv) u.pv=u.pvMax=Math.round(o.pv*M.DIFS[st.dif].pv); if(o.pvAtual) u.pv=Math.max(1,Math.round(u.pvMax*o.pvAtual)); if(o.nome) u.nome=o.nome; if(o.ret) u.ret=o.ret; } if(cfg.feridos) u.pv=Math.max(1,Math.round(u.pv*(1-cfg.feridos))); nomes[u.nome]=(nomes[u.nome]||0)+1; poe(u); }
 const cont={}; for(const u of st.us) if(u.lado==='i'&&nomes[u.nome]>1){ const b=u.nome; cont[b]=(cont[b]||0)+1; u.nome=b+' '+cont[b]; }
 for(const u of st.us){ const v=M.rolar(2); u.ini=soma(v)+Math.max(u.a.agi,u.a.int)+(cfg.surpresa===u.lado?6:0); } st.ordem=st.us.slice().sort((a,b)=>b.ini-a.ini||(a.lado==='h'?-1:1)).map(u=>u.id); return st; };
M.u=(st,id)=>st.us[id];
M.atual=st=>st.us[st.ordem[st.vez]];
M.vivos=(st,lado)=>st.us.filter(u=>u.pv>0&&(!lado||u.lado===lado));
M.parede=(st,x,y)=>x<0||y<0||x>=M.COLS||y>=M.ROWS||M.MAPAS[st.mapa][y][x]==='#';
M.ocupa=(u,x,y)=>x>=u.x&&y>=u.y&&x<u.x+u.tam&&y<u.y+u.tam;
M.em=(st,x,y)=>st.us.find(u=>u.pv>0&&M.ocupa(u,x,y));
M.cabe=(st,u,x,y,passa)=>{ for(let i=0;i<u.tam;i++) for(let j=0;j<u.tam;j++){ if(M.parede(st,x+i,y+j)) return false; const o=M.em(st,x+i,y+j); if(o&&o!==u&&!(passa&&o.lado===u.lado)) return false; } return true; };
M.dist=(a,b)=>{ const dx=Math.max(0,b.x-(a.x+(a.tam||1)-1),a.x-(b.x+(b.tam||1)-1)), dy=Math.max(0,b.y-(a.y+(a.tam||1)-1),a.y-(b.y+(b.tam||1)-1)); return Math.max(dx,dy); };
M.livrePerto=(st,x,y,tam)=>{ const u={tam}; for(let r=0;r<12;r++) for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++){ if(Math.max(Math.abs(dx),Math.abs(dy))!==r) continue; if(M.cabe(st,u,x+dx,y+dy)) return [x+dx,y+dy]; } return [x,y]; };
/* casas alcançáveis: mapa 'x,y' -> {x,y,c,de}; passa por aliados, mas não para em cima */
M.alcance=(st,u,mov)=>{ const m=mov==null?M.movDe(u):mov, vis={}, q=[{x:u.x,y:u.y,c:0,de:null}]; vis[u.x+','+u.y]=q[0]; while(q.length){ const p=q.shift(); if(p.c>=m) continue; for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){ const x=p.x+dx,y=p.y+dy,k=x+','+y; if(vis[k]||!M.cabe(st,u,x,y,true)) continue; if(dx&&dy&&!M.cabe(st,u,p.x+dx,p.y,true)&&!M.cabe(st,u,p.x,p.y+dy,true)) continue; vis[k]={x,y,c:p.c+1,de:p.x+','+p.y}; q.push(vis[k]); } }
 for(const k in vis){ const p=vis[k]; p.para=(p.x===u.x&&p.y===u.y)||M.cabe(st,u,p.x,p.y); } return vis; };
M.caminho=(vis,x,y)=>{ const r=[]; let k=x+','+y; while(k&&vis[k]){ r.unshift([vis[k].x,vis[k].y]); k=vis[k].de; } return r; };
M.movDe=u=>u.cond.paralisado?0:u.levanta||u.cond.caido?Math.max(1,Math.floor(u.mov/2)):u.mov;
M.def=u=>{ let d=u.def; if(u.ef.guarda) d=Math.max(d,u.a.for+5+(u.bonusDef||0)); return d-(u.cond.caido?2:0); };
M.rdDe=u=>u.rd+(u.ef.protecao||0)+(u.ef.guarda?u.a.for:0);
M.custoOk=(u,ac)=>u.pm>=(ac.custo||0)&&!(u.cd[ac.id]>0);
M.alvos=(st,u,ac)=>{ if(ac.tipo==='ataque') return M.vivos(st,u.lado==='h'?'i':'h').filter(a=>M.dist(u,a)<=ac.alc); if(ac.tipo==='cura') return M.vivos(st,u.lado).filter(a=>M.dist(u,a)<=ac.alc&&a.pv<a.pvMax&&!a.mv); return []; };
M.casasArea=(x,y,r)=>{ const L=[]; for(let j=y-r;j<=y+r;j++) for(let i=x-r;i<=x+r;i++) if(i>=0&&j>=0&&i<M.COLS&&j<M.ROWS) L.push([i,j]); return L; };
/* chance de acertar, para mostrar na tela */
M.chanceAcerto=(u,alvo,ac,st)=>{ if(ac.auto) return 1; const n=2+M.dadosAtq(u,alvo,ac), m=M.modAtq(u,ac)+(st?M.cerco(st,u,alvo,ac):0); let ok=0,t=0; const f=(k,s,um,seis)=>{ if(!k){ t++; if(!um&&(seis>=2||s+m>=M.def(alvo))) ok++; return; } for(let i=1;i<=6;i++) f(k-1,s+i,um&&i===1,seis+(i===6?1:0)); }; f(n,0,true,0); return ok/t; };
M.cerco=(st,u,alvo,ac)=>ac.alc>1&&!ac.golpe?0:Math.min(2,st.us.filter(o=>o!==u&&o.pv>0&&o.lado===u.lado&&M.dist(o,alvo)<=1).length);
M.dadosAtq=(u,alvo,ac)=>(ac.dadoExtra||0)+(u.ef.surpresa?1:0)+(alvo.cond.paralisado?1:0);
M.modAtq=(u,ac)=>(u.atqD||0)+u.a[ac.attr]+(ac.atq||0)-(!ac.dist&&!ac.mag&&ac.alc<=1&&u.cond.queimado?2:0)-(u.cond.caido&&ac.alc<=1?2:0)-(u.cond.cego?(ac.alc>1?3:2):0);
M.danoMedio=(u,alvo,ac)=>{ if(ac.d<0||!M.afeta(alvo,ac)) return 0; let v=(ac.mag?0:u.ef.dano||0)+ac.d*3.5+(ac.d>=0&&!(ac.d===0&&ac.arma)?u.a[ac.dAttr||ac.attr]:u.a.for)+ac.mais+(u.dmais||0); if(alvo.mv&&ac.el==='Luz'&&!ac.simples) v*=2; return Math.max(1,v-M.rdDe(alvo))*(ac.vezes===6?3.5:ac.vezes||1); };
/* algumas magias só pegam vivos, mortos-vivos ou criaturas malignas */
M.afeta=(a,ac)=>!(ac.soVivo&&a.mv)&&!(ac.soMal&&!a.mv&&!a.mal)&&!(ac.ef==='exorciza'&&!a.mv);
/* tira vida e devolve os eventos */
const ferir=(st,alvo,v,ev,o={})=>{ if(alvo.pv<=0) return 0; const real=Math.min(alvo.pv,v); alvo.pv-=real; ev.push({t:'dano',id:alvo.id,v,...o}); if(v>0&&!o.perda&&alvo.cond.paralisado){ delete alvo.cond.paralisado; } if(alvo.pv<=0){ alvo.pv=0; alvo.cond={}; ev.push({t:'cai',id:alvo.id}); st.marcas=st.marcas.filter(m=>m.de!==alvo.id); } return real; };
const aplicaEfeito=(st,u,alvo,ac,ev)=>{ if(!ac.ef||alvo.pv<=0) return; const e=ac.ef, n=ac.n||1;
 if(e==='exorciza'){ if(!alvo.mv||alvo.chefe||alvo.pvMax>60){ ev.push({t:'txt',id:alvo.id,s:'Imune'}); return; } }
 if(e==='veneno'&&(alvo.mv||alvo.ef.saude)) return;
 /* queimar e atordoar com um golpe não têm teste; em área, têm */
 const direto=(e==='queima'||e==='atordoa')&&!ac.testa; if(e==='queima'&&alvo.chefe&&u.lado==='h') return;
 if(!direto){ const v=M.rolar(2), tot=soma(v)+alvo.a[ac.testa||'for'], dif=(ac.dif||10)-(alvo.chefe?3:0); if(tot>=dif){ ev.push({t:'txt',id:alvo.id,s:'Resistiu'}); return; } }
 if(e==='exorciza'){ ferir(st,alvo,alvo.pv,ev,{el:'Luz'}); return; }
 const [c,q,nome]={queima:['queimado',3,'Queimado'],veneno:['envenenado',4,'Envenenado'],atordoa:['atordoado',n,'Atordoado'],paralisa:['paralisado',n,'Paralisado'],cai:['caido',1,'Caído'],cega:['cego',n,'Cego']}[e]; alvo.cond[c]=Math.max(alvo.cond[c]||0,q); ev.push({t:'cond',id:alvo.id,c:nome}); };
const umAtaque=(st,u,alvo,ac,ev,o={})=>{ if(alvo.pv<=0||u.pv<=0) return; if(!M.afeta(alvo,ac)){ ev.push({t:'txt',id:alvo.id,s:'Sem efeito'}); return; }
 if(alvo.lado==='h'&&!alvo.heroi&&!ac.auto&&!o.area){ const pr=st.us.find(p=>p.reac.Interpor&&p.pv>12&&p.pm>=5&&!p.cond.paralisado&&M.dist(p,alvo)<=1); if(pr){ pr.pm-=5; ev.push({t:'txt',id:pr.id,s:'Interpor!'}); alvo=pr; } }
 let acertou=true, crit=false, v=[], tot=0, falha=false;
 if(!ac.auto){ const n=2+M.dadosAtq(u,alvo,ac); v=M.rolar(n); tot=soma(v)+M.modAtq(u,ac)+M.cerco(st,u,alvo,ac); falha=v.every(x=>x===1); crit=v.filter(x=>x===6).length>=2; acertou=!falha&&(crit||tot>=M.def(alvo)); }
 if(u.ef.surpresa) u.ef.surpresa=0;
 ev.push({t:'ataque',de:u.id,id:alvo.id,ac:ac.nome,v,tot,def:M.def(alvo),ok:acertou,crit,falha,el:ac.el||'',alc:ac.alc,auto:!!ac.auto});
 if(!acertou){ if(alvo.reac['Contra-ataque']&&alvo.pm>=10&&M.dist(u,alvo)<=1&&!o.contra&&!alvo.cond.paralisado){ const w=alvo.acoes.find(x=>x.arma&&x.alc<=1&&!x.custo&&!x.duplo); if(w){ alvo.pm-=10; ev.push({t:'txt',id:alvo.id,s:'Contra-ataque!'}); umAtaque(st,alvo,u,w,ev,{contra:1}); } } return; }
 if(ac.d>=0){ const dd=M.rolar(ac.d); let dano=soma(dd)+u.a[ac.dAttr||ac.attr]+(ac.mais||0)+(u.dmais||0)+(ac.mag?0:u.ef.dano||0); if(crit) dano*=2; if(alvo.mv&&ac.el==='Luz'&&!ac.simples) dano*=2; dano=Math.max(1,dano-M.rdDe(alvo));
  if(alvo.reac.Bloqueio&&alvo.pm>=15&&dano>=14&&!alvo.cond.paralisado){ alvo.pm-=15; dano=Math.floor(dano/2); ev.push({t:'txt',id:alvo.id,s:'Bloqueio!'}); }
  const real=ferir(st,alvo,dano,ev,{crit,el:ac.el||''}); if(ac.vampiro&&!alvo.mv&&real){ const c=Math.floor(dano/2); u.pv=Math.min(u.pvMax,u.pv+c); ev.push({t:'cura',id:u.id,v:c}); } }
 aplicaEfeito(st,u,alvo,ac,ev); if(alvo.ef.espinho&&u.lado!==alvo.lado&&ac.alc<=1&&!o.area&&u.pv>0){ ev.push({t:'txt',id:u.id,s:'Queima ao tocar'}); ferir(st,u,alvo.ef.espinho,ev,{}); } };
/* aliados dentro de uma magia que não escolhe alvo */
M.aliadosNaArea=(st,u,ac)=>ac.soIni||u.ef.amigo?[]:M.vivos(st,u.lado).filter(a=>a!==u&&M.dist(u,a)<=ac.raio);
/* executa a ação do personagem u. alvo: unidade, ou [x,y] nas ações de área */
M.agir=(st,u,ac,alvo)=>{ const ev=[]; u.pm-=ac.custo||0; if(ac.cd) u.cd[ac.id]=ac.cd+1; const outro=u.lado==='h'?'i':'h';
 if(ac.tipo==='ataque'){ if(ac.giro){ for(const a of M.vivos(st,outro)) if(M.dist(u,a)<=1) umAtaque(st,u,a,ac,ev); } else if(ac.cone){ const cs=M.casasMarca(st,u,{forma:'cone',alc:ac.alc},alvo); ev.push({t:'area',casas:cs,el:ac.el,de:u.id}); for(const a of st.us.filter(a=>a.pv>0&&a!==u&&(a===alvo||cs.some(c=>M.ocupa(a,c[0],c[1])))&&!(u.ef.amigo&&a.lado===u.lado))) umAtaque(st,u,a,ac,ev,{area:1}); }
  else if(ac.multi){ const L=M.vivos(st,outro).filter(a=>a!==alvo&&M.dist(u,a)<=ac.alc).sort((a,b)=>M.dist(alvo,a)-M.dist(alvo,b)); for(const a of [alvo,...L].slice(0,ac.multi)) umAtaque(st,u,a,ac,ev); }
  else if(ac.vezes){ const q=ac.vezes===6?M.d6():ac.vezes; let bonus=ac.mais; for(let i=0;i<q;i++){ const a=alvo.pv>0?alvo:M.vivos(st,outro).filter(a=>M.dist(u,a)<=ac.alc).sort((a,b)=>M.dist(u,a)-M.dist(u,b))[0]; if(!a) break; umAtaque(st,u,a,{...ac,mais:bonus},ev); bonus=0; } }
  else { umAtaque(st,u,alvo,ac,ev); if(ac.duplo){ let a2=alvo.pv>0?alvo:M.vivos(st,outro).find(a=>M.dist(u,a)<=1); if(a2) umAtaque(st,u,a2,{...ac.duplo,nome:'Segunda arma'},ev); } } }
 else if(ac.tipo==='area'){ const cs=M.casasArea(alvo[0],alvo[1],ac.raio); ev.push({t:'area',casas:cs,el:ac.el,de:u.id}); for(const a of st.us.filter(a=>a.pv>0&&a!==u&&!(u.ef.amigo&&a.lado===u.lado)&&cs.some(c=>M.ocupa(a,c[0],c[1])))) umAtaque(st,u,a,ac,ev,{area:1}); }
 else if(ac.tipo==='aura'){ ev.push({t:'area',casas:M.casasArea(u.x,u.y,ac.raio),el:ac.el,de:u.id}); for(const a of [...M.vivos(st,outro).filter(a=>M.dist(u,a)<=ac.raio&&M.afeta(a,ac)),...M.aliadosNaArea(st,u,ac)]) umAtaque(st,u,a,ac,ev,{area:1}); }
 else if(ac.tipo==='auraCura'){ for(const a of st.us.filter(a=>a.pv>0&&M.dist(u,a)<=ac.raio)){ if(a.mv){ if(a.lado!==u.lado) ferir(st,a,ac.cura,ev,{el:'Luz'}); continue; } if(a.lado!==u.lado) continue; const c=Math.min(ac.cura,a.pvMax-a.pv); if(c>0){ a.pv+=c; ev.push({t:'cura',id:a.id,v:c}); } } }
 else if(ac.tipo==='purifica'){ u.cond={}; ev.push({t:'txt',id:u.id,s:'Purificado'}); }
 else if(ac.tipo==='troca'){ u.pv=Math.max(1,u.pv-ac.pv); const c=Math.min(ac.pmGanho,u.pmMax-u.pm); u.pm+=c; ev.push({t:'mana',id:u.id,v:c}); }
 else if(ac.tipo==='cura'){ if(alvo.mv) return ev; const c=Math.min(ac.cura,alvo.pvMax-alvo.pv); alvo.pv+=c; ev.push({t:'cura',id:alvo.id,v:c}); }
 else if(ac.tipo==='buff'){ u.ef[ac.buff]=ac.val||1; if(ac.buff==='furia') u.a.for+=2; ev.push({t:'txt',id:u.id,s:ac.nome}); }
 else if(ac.tipo==='marca'){ const cs=M.casasMarca(st,u,ac,alvo); st.marcas.push({de:u.id,ac,casas:cs}); ev.push({t:'marca',de:u.id,casas:cs,ac:ac.nome}); }
 M.verFim(st); return ev; };
/* ataque anunciado: as casas ficam marcadas e o golpe cai no turno seguinte de quem marcou */
M.casasMarca=(st,u,ac,alvo)=>{ const L={}, poe=(x,y)=>{ if(x>=0&&y>=0&&x<M.COLS&&y<M.ROWS&&!M.ocupa(u,x,y)&&!M.parede(st,x,y)) L[x+','+y]=[x,y]; };
 if(ac.forma==='cruz') for(const [dx,dy] of [[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]) poe(alvo.x+dx,alvo.y+dy);
 else { const cx=u.x+(u.tam-1)/2, cy=u.y+(u.tam-1)/2, vx=alvo.x-cx, vy=alvo.y-cy, n=Math.hypot(vx,vy)||1, ux=vx/n, uy=vy/n; for(let y=0;y<M.ROWS;y++) for(let x=0;x<M.COLS;x++){ const px=x-cx, py=y-cy, f=px*ux+py*uy, l=Math.abs(px*uy-py*ux); if(f<=0||f>ac.alc+.5) continue; if(ac.forma==='linha'?l<=.75:l<=.6+f*.42) poe(x,y); } }
 return Object.values(L); };
M.resolverMarcas=(st,u)=>{ const ev=[]; for(const m of st.marcas.filter(m=>m.de===u.id)){ ev.push({t:'area',casas:m.casas,el:m.ac.el,de:u.id,nome:m.ac.nome}); for(const a of st.us.filter(a=>a.pv>0&&a.lado!==u.lado&&m.casas.some(c=>M.ocupa(a,c[0],c[1])))){ const dd=M.rolar(m.ac.d); const dano=Math.max(1,soma(dd)+m.ac.mais+(u.dmais||0)-M.rdDe(a)); let v=dano; if(a.reac.Bloqueio&&a.pm>=15&&v>=14){ a.pm-=15; v=Math.floor(v/2); ev.push({t:'txt',id:a.id,s:'Bloqueio!'}); } ferir(st,a,v,ev,{el:m.ac.el}); aplicaEfeito(st,u,a,m.ac,ev); } } st.marcas=st.marcas.filter(m=>m.de!==u.id); M.verFim(st); return ev; };
M.mover=(st,u,x,y)=>{ u.x=x; u.y=y; };
M.pocaoCombate=(st,u,n)=>{ const p=M.POCOES[n], h=st.h, ev=[]; if(!p||!(h.po[n]>0)) return ev; h.po[n]--; if(!h.po[n]) delete h.po[n]; if(p.pv){ const c=Math.min(p.pv,u.pvMax-u.pv); u.pv+=c; ev.push({t:'cura',id:u.id,v:c}); } if(p.pm){ const c=Math.min(p.pm,u.pmMax-u.pm); u.pm+=c; ev.push({t:'mana',id:u.id,v:c}); } if(p.anti){ delete u.cond.envenenado; ev.push({t:'txt',id:u.id,s:'Veneno curado'}); } return ev; };
/* começo do turno: efeitos, condições. Devolve {ev, pula, atordoado} */
M.comecarTurno=st=>{ const u=M.atual(st), ev=[]; u.ef.guarda=0; for(const k in u.cd) if(u.cd[k]>0) u.cd[k]--; ev.push(...M.resolverMarcas(st,u)); if(st.fim) return {ev,pula:true};
 for(const [c,n] of [['queimado','Queimado'],['envenenado','Envenenado']]) if(u.cond[c]&&u.pv>0){ ferir(st,u,5,ev,{perda:1,cond:n}); if(u.pv>0&&--u.cond[c]<=0) delete u.cond[c]; }
 let pula=u.pv<=0, at=false; if(u.cond.paralisado){ pula=true; ev.push({t:'txt',id:u.id,s:'Paralisado'}); if(--u.cond.paralisado<=0) delete u.cond.paralisado; } u.levanta=0; if(!pula&&u.cond.caido){ u.levanta=1; delete u.cond.caido; ev.push({t:'txt',id:u.id,s:'Levanta'}); } if(u.cond.atordoado){ at=true; if(--u.cond.atordoado<=0) delete u.cond.atordoado; }
 M.verFim(st); return {ev,pula,atordoado:at}; };
M.proximo=st=>{ const s=M.atual(st); if(s.cond.cego&&--s.cond.cego<=0) delete s.cond.cego; for(let i=0;i<st.ordem.length*2;i++){ st.vez++; if(st.vez>=st.ordem.length){ st.vez=0; st.rodada++; } if(M.atual(st).pv>0) return M.atual(st); } return null; };
M.verFim=st=>{ if(st.fim) return st.fim; const h=st.us[0]; if(h.pv<=0) st.fim='derrota'; else if(!M.vivos(st,'i').length) st.fim='vitoria'; return st.fim; };
M.encerrar=st=>{ const h=st.h, u=st.us[0]; h.pv=Math.max(st.fim==='vitoria'?1:0,u.pv); h.pm=u.pm; M.ajustar(h); };
/* decisão de quem é controlado pelo jogo. Devolve {casa:[x,y], ac, alvo} */
M.decidir=(st,u,at)=>{ const ini=M.vivos(st,u.lado==='h'?'i':'h'); if(!ini.length) return {}; const vis=M.alcance(st,u), casas=Object.values(vis).filter(p=>p.para); const prontas=u.acoes.filter(a=>M.custoOk(u,a)&&(a.tipo==='ataque'||a.tipo==='marca'||a.tipo==='area')); let best=null;
 const perigo=(x,y)=>st.marcas.some(m=>M.u(st,m.de).lado!==u.lado&&m.casas.some(c=>c[0]===x&&c[1]===y));
 const auras=u.acoes.filter(a=>a.tipo==='aura'&&M.custoOk(u,a)); for(const p of casas){ const q={x:p.x,y:p.y,tam:u.tam,lado:u.lado,ef:u.ef}; if(!(at&&p.c)) for(const ac of auras){ const L=ini.filter(b=>M.dist(q,b)<=ac.raio&&M.afeta(b,ac)); if(!L.length||M.aliadosNaArea(st,{...q},ac).some(a=>a!==u)) continue; const n=L.reduce((s,b)=>s+(ac.d<0?3:M.danoMedio(u,b,ac)*M.chanceAcerto(u,b,ac)),0)-p.c*.15+M.rng(); if(!best||n>best.n) best={n,casa:[p.x,p.y],ac,alvo:null}; } for(const a of ini){ const d=M.dist(q,a); for(const ac of prontas){ if(d>ac.alc||!M.afeta(a,ac)) continue; if(ac.cone&&M.vivos(st,u.lado).length>1&&!u.ef.amigo) continue; if(ac.tipo==='area'&&M.casasArea(a.x,a.y,ac.raio).some(c=>st.us.some(o=>o!==u&&o.pv>0&&o.lado===u.lado&&M.ocupa(o,c[0],c[1]))||(c[0]===p.x&&c[1]===p.y))) continue; if(at&&p.c>0) continue;
   let n=ac.tipo==='marca'?14+(a.heroi?3:0):M.danoMedio(u,a,ac)*(ac.auto?1:M.chanceAcerto(u,a,ac)); if(ac.tipo==='ataque'&&M.danoMedio(u,a,ac)>=a.pv) n+=8; if(ac.multi) n*=Math.min(ac.multi,ini.filter(b=>M.dist(q,b)<=ac.alc).length)*.9; if(ac.giro) n*=ini.filter(b=>M.dist(q,b)<=1).length*.95; if(ac.ef&&!a.cond[{queima:'queimado',veneno:'envenenado',paralisa:'paralisado'}[ac.ef]]) n+=3; if(a.heroi) n+=1.5; if(ac.alc<=1&&ac.tipo==='ataque') n+=1.6*Math.min(2,st.us.filter(o=>o!==u&&o.pv>0&&o.lado===u.lado&&M.dist(o,a)<=1).length); if(u.lado==='i') n+=3*(1-a.pv/a.pvMax); n-=p.c*.15; if(u.longe) n+=Math.min(5,Math.min(...ini.map(b=>M.dist(q,b))))*.7; if(perigo(p.x,p.y)) n-=14; n+=M.rng()*1.5; if(!best||n>best.n) best={n,casa:[p.x,p.y],ac,alvo:ac.tipo==='area'?[a.x,a.y]:a}; } } }
 if(best) return best; let mv=null; const g=M.alcance(st,{...u},40); let alvo=null; for(const a of ini) for(const k in g){ const p=g[k]; if(p.para&&M.dist({x:p.x,y:p.y,tam:u.tam},a)<=1&&(!alvo||p.c<alvo.c)) alvo=p; }
 if(alvo){ const cam=M.caminho(g,alvo.x,alvo.y); for(const c of cam){ const v=vis[c[0]+','+c[1]]; if(v&&v.para) mv=c; } } else { let md=99; for(const p of casas) for(const a of ini){ const d=M.dist({x:p.x,y:p.y,tam:u.tam},a)+p.c*.01; if(d<md){ md=d; mv=[p.x,p.y]; } } }
 return {casa:mv}; };
raiz.M=M; if(typeof module!=='undefined'&&module.exports) module.exports=M;
})(typeof window!=='undefined'?window:globalThis);
