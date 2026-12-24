/* Episódios que alongam as aventuras. Carregar depois de todas elas e antes de poderes.js. */
(function(raiz){
'use strict';
const M=raiz.M, at=M.at, AV=id=>raiz.AVENTURAS.find(a=>a.id===id);
/* troca o destino das opções de uma cena (ou de todas, com *) */
const LIGAR=(id,de,para,novo)=>{ const C=AV(id).CENAS; let n=0; for(const [k,c] of Object.entries(C)){ if(de!=='*'&&k!==de||!c.ops||k===novo||(de==='*'&&c.mais)) continue; for(const o of c.ops) for(const p of ['vai','sim','nao','vence']) if(o[p]===para){ o[p]=novo; n++; } } if(!n) throw new Error(`${id}: ${de} não leva a ${para}`); };
const MAIS=(id,texto,ajuda)=>{ const antes=new Set(Object.keys(AV(id).CENAS)); raiz.AMPLIAR(id,texto,ajuda); const C=AV(id).CENAS; for(const k in C) if(!antes.has(k)) C[k].mais=1; };
Object.assign(M.CRIATURAS,{
 criaDragao:{nome:'Cria do dragão',ret:'kobold-01',a:[2,3,1],pv:24,def:8,mov:5,ac:[at('Lança curta',{attr:'agi',d:1,mais:3})]},
 vigia:{nome:'O Vigia de baixo',ret:'golem-sombra-01',a:[4,1,2],pv:66,def:9,rd:1,mov:3,mv:1,ac:[at('Lâmina azul',{d:2,mais:3}),at('Passo pesado',{d:1,mais:3,giro:1,cd:2})]},
 pirFant:{nome:'Contrabandista afogado',ret:'pirata-fantasma-01',a:[2,3,2],pv:34,def:9,mov:4,mv:1,ac:[at('Sabre verde',{attr:'agi',d:1,mais:4})]},
 caranguejo:{nome:'O que mora no farol',ret:'polvo-01',a:[4,2,1],pv:64,def:8,mov:3,ac:[at('Tentáculos',{d:2,mais:2}),at('Agarrar',{d:1,mais:2,ef:'paralisa',n:1,dif:10,cd:3})]},
 penitente:{nome:'Penitente',ret:'monge-01',a:[3,2,1],pv:28,def:8,mov:4,ac:[at('Chicote de nós',{d:1,mais:3})]},
 bebado:{nome:'Nobre bêbado com espada',ret:'nobre-01',a:[2,3,1],pv:28,def:9,mov:4,ac:[at('Rapieira',{attr:'agi',d:1,mais:3})]}});

/* ==================== O SINO DE FERROBRASA ==================== */
AV('sino').CENAS.mae_dura.ops[0].fx=AV('sino').CENAS.mae_perdao.ops[0].fx=AV('sino').CENAS.mae_fria.ops[0].fx=AV('sino').CENAS.mae_rouba.ops[0].fx=e=>{ e.horas=3; };
{ const t=AV('sino').CENAS.tarde, ant=t.txt; t.txt=e=>{ const r=ant(e); if(e.horas>0) r[0]=`O sol está baixando. Dá tempo de procurar **${e.horas===1?'mais uma pessoa':e.horas+' pessoas'}** antes do toque de recolher.`; if(e.horas===3) r[1]='Você lembra de todos eles. Dagna, a ferreira, que fez a sua primeira faca. Irmão Caius, que ensinou você a ler. Olga, da taverna. E Roque, que era só um soldado, e hoje comanda a guarda.'; return r; }; }
MAIS('sino',`
@ TERESA Teresa | campones-08
@ INES Inês, sua mãe | campones-06
@ MARTA Marta, sua irmã | campones-04
@ BARAO Barão Aldric Vesper | nobre-03
$ isca A última carta não era da sua mãe. O Barão a escreveu. Ele queria que você voltasse.
$ sete O sino não fala com o conselho. Fala dormindo, e diz sempre a mesma coisa: "venha quem quiser vir".

# s_teresa vila TERESA
ato: Dia 1 · A rua das tábuas
obj: Chegar à casa da sua mãe.
No caminho, uma mulher coberta de farinha atravessa a rua para não cruzar com você. Depois para, volta e segura as suas duas mãos. É Teresa, a moleira. Vocês brincavam juntos no rio.
— Ele tem cinco anos — ela diz, antes de dizer bom-dia. — O Lucas. A sua irmã foi no lugar dele. — Fala como quem confessa um roubo. — Todo dia eu acordo contente. Aí me lembro do preço, e continuo contente, {n}. **Eu não consigo parar de ficar contente.**
Atrás da saia dela há um menino com um pião. Ele o estende para você, para mostrar.
> Agachar-se e girar o pião com ele => s_piao ;; fx=f.teresa=1;K('Você brincou com o menino que Marta salvou.',1)
> "A culpa não é sua." => s_piao ;; fx=f.teresa=1
> "Você devia ter vergonha." => s_vergonha ;; fx=f.teresa=-1;K('Você humilhou Teresa na frente do filho.',-3)

# s_piao vila TERESA
O pião é velho. Foi seu. Tem um *M* e a sua inicial riscados embaixo. Marta deve ter dado ao menino.
— Ela sentou aqui na véspera — conta Teresa. — Ensinou o Lucas a fazer isso dançar na palma. Ele perguntou se doía ir para o sino. Ela disse que não sabia, mas que ia descobrir e contava depois. — A moleira limpa o rosto e deixa uma faixa de farinha. — Ele fica esperando na janela. Para ela contar.
> Prometer trazer a resposta => vila2 ;; fx=f.promLucas=1
> Seguir => vila2

# s_vergonha vila TERESA
Ela faz que sim. — Eu tenho — diz. — Não adianta nada. — O menino recolhe o pião e o guarda no bolso, depressa, como quem tira uma coisa da chuva.
> Seguir => vila2

# vila2 vila
Uma das portas pregadas tem um buraco na altura de uma criança. Um olho observa você passar. Você acena. O olho pisca e some.
Falta uma casa. Você descobre que as pernas pararam sozinhas.
> Entrar na casa da sua mãe => mae

# s_fuga vila
ato: Dia 1 · Toque de recolher
obj: Decidir se vai se meter.
Você está quase em casa quando ouve uma roda rangendo. É uma família: um homem, uma mulher grávida, dois filhos e uma carroça com as rodas enroladas em pano para não fazer barulho. Estão tentando ir embora.
O pano escorregou de uma das rodas. Na esquina, quatro lanternas já se viraram.
— Voltem para dentro — grita um guarda. A voz dele tem mais medo do que a deles. — Se sair um, o conselho tem que pôr *dois* na lista. Vocês sabem disso! **Voltem!**
> Distrair os guardas => [int 9 Carismático,Furtividade] s_fuga_ok | s_fuga_luta
> Pôr-se entre as lanternas e a carroça => s_fuga_luta
> Entrar em casa e fechar a porta => s_fuga_nada ;; fx=K('Você viu uma família ser pega e fechou a porta.',-3)
> Cobrar para mostrar a saída pelo moinho => s_fuga_paga ;; nota=+45 moedas ;; fx=G(45);K('Você cobrou de uma família em fuga.',-3)

# s_fuga_luta vila
Eles estão cansados e são muitos. Fazem isso desde o inverno.
> Lutar => s_fuga_ok2 ;; luta=L('vila',2,'guardaNovo:18 guardaNovo:18 guardaNovo:16')

# s_fuga_ok vila
fx: f.fugiram=1; K('Você ajudou uma família a fugir de Ferrobrasa.',3)
Você derruba um balde, xinga, canta um pedaço de uma música de bêbado. As lanternas vêm. Você pergunta onde fica a sua própria casa. Eles levam você até lá, com paciência.
Quando a rua fica vazia, só restam duas marcas de roda na lama e um sapatinho, que deve ter caído. Você o põe em cima do muro, onde dá para ver da estrada.
> Entrar em casa => s_jantar

# s_fuga_ok2 vila
fx: f.fugiram=1; K('Você lutou para que uma família fugisse.',2)
Ninguém morreu. Você teve cuidado. Um dos guardas está sentado na calçada, segurando o braço. — Agora vão ser dois — ele diz. — Dois. Eu tenho uma filha. — E não há nada que você possa responder.
> Entrar em casa => s_jantar

# s_fuga_nada vila
Dura pouco. A mulher não grita. Pede apenas que cuidem do cachorro. Você fica com a mão na tranca até o barulho acabar.
> Continuar => s_jantar

# s_fuga_paga vila
O homem conta as moedas no escuro. Falta uma. A mulher tira um brinco. O caminho pelo moinho é bom, você não mentiu. Um dos meninos olha para trás a rua inteira.
> Entrar em casa => s_jantar ;; fx=f.fugiram=1

# s_jantar taverna INES
ato: Dia 1 · Em casa
obj: Esperar pelas nove horas.
O seu quarto está igual. A cama ficou pequena. Na parede há riscos de altura: os seus param aos dezenove anos. Os de Marta continuam, sozinhos, por mais alguns.
Inês pôs um prato para você e não se sentou. — Quando você foi embora — ela diz —, eu disse a todo mundo que você ia voltar no domingo. Disse isso durante dois anos. As pessoas começaram a me chamar de *a do domingo*.
?f.mae<0? Você come em silêncio. Ela aceita isso como quem aceita uma conta certa.
> "Por que me chamou só agora?" => s_carta
> Olhar a carta outra vez => s_carta

# s_carta taverna INES
Você tira do bolso a carta de uma linha só. *"Marta foi levada. Se você ainda se importa, venha."* Põe em cima da mesa.
Sua mãe a lê. Vira o papel. Lê de novo. — Que letra parecida — ela diz.
O fogo estala. — Parecida? — você repete.
— Eu não escrevi isto, {n} — fala Inês. — Eu tinha vergonha. **Eu nunca ia ter coragem de chamar você.**
Alguém imitou a letra dela. Alguém queria que você voltasse. O sino toca a primeira batida das nove.
fx: f.cartaFalsa=1
> Guardar a carta e ir até a janela => noite1

# s_baixo mina
ato: Embaixo da mina
obj: Descer até o sino.
A galeria de Marta termina numa escada que não está em nenhum mapa. As paredes ficam lisas. Quem cavou aquilo não procurava carvão.
Há nichos dos dois lados, e em cada nicho há um par de sapatos. Estão arrumados, com os cadarços amarrados. São sessenta e dois pares. — Tiram antes de entrar — diz uma voz. Você demora para entender que foi você mesm{o|a} quem falou, lendo uma placa. *"Tire os sapatos. O chão é antigo."*
O último nicho está vazio. **Tem o número sessenta e três.**
?f.martaVai? Marta passa por ele sem olhar. Está de botas. Pisa com força.
> Ler os nomes embaixo dos sapatos => s_nomes
> Seguir depressa => s_crias
* sentidos | Escutar o chão => s_crias ;; fx=P('sete')
. Você encosta o ouvido na pedra. A respiração lá embaixo tem palavras. São sempre as mesmas, ditas por alguém que fala dormindo: *venha quem quiser vir, venha quem quiser vir.*
. Ninguém nunca traduziu isso para o conselho. Eles só ouviam o sino.

# s_nomes mina
O nono par é minúsculo. O vigésimo tem salto, de alguém que ia a um baile. No quadragésimo, alguém deixou uma flor, e ela está fresca. **Alguém desce ali.** Alguém desce ali todos os dias.
Embaixo da flor há um bilhete com letra bonita, de quem estudou: *"Perdão. — A.V."* Aldric Vesper.
fx: f.flor=1
> Continuar => s_crias

# s_crias mina
As coisas que vivem perto de um dragão acabam parecidas com ele. Elas saem dos buracos com lanças feitas de pás, falando uma língua de estalos. São pequenas. Uma delas usa um chapéu de mineiro.
> Lutar => s_gabinete ;; luta=e=>0

# s_gabinete salao BARAO img=biblioteca
ato: Embaixo da mina · O gabinete
obj: Entender por que chamaram você.
Você não esperava um tapete. Há uma sala cavada na pedra, com uma escrivaninha, uma lamparina acesa e uma cama estreita. O Barão dorme ali. Há um cobertor puído e três livros sobre dragões, com todas as margens escritas.
Na escrivaninha há uma pilha de folhas. É a mesma frase, vinte, trinta vezes, cada vez mais parecida com a letra da sua mãe. *Marta foi levada. Marta foi levada. Se você ainda se importa.*
fx: P('isca')
Ao lado, uma anotação sublinhada: *"O feitiço quer quem venha por vontade própria. Ninguém daqui vai. Todos são empurrados. **Mas quem já escapou e volta... quem volta por amor...**"* E o seu nome, com um ponto de interrogação.
> Queimar as folhas => s_vigia ;; fx=K('Você queimou os ensaios da carta.',0)
> Levar uma delas para mostrar a ele => s_vigia ;; fx=f.isca=1
> Sentar-se na cama dele e ler tudo => s_diario

# s_diario salao img=biblioteca
fx: f.isca=1; P('edran','vontade')
Há um diário do avô, encadernado em couro. *"O feitiço pedia um guardião que ficasse por vontade própria. Devia ter sido eu. Mandei no meu lugar um hóspede, Sir Edran de Valmor, com um punhal nas costas. Ele dormia. Pensei: ele é bom, vai entender. Não o acordei para perguntar."* E, muitas páginas adiante, com letra de velho: *"Se eu tivesse perguntado, ele teria dito que sim. **Era desse tipo de homem. Ele teria ficado. Bastava perguntar.**"*
Embaixo, com a letra do Barão, uma linha só, recente: *"Também não perguntei à menina Marta. Votei antes de ela falar."*
> Fechar o diário => s_vigia

# s_vigia cripta
A última porta tem um guardião. É uma armadura antiga, com fogo azul no lugar do rosto. O primeiro Vesper a pôs ali para que ninguém *saísse*.
Ela não fala. Aponta para os seus sapatos.
> Tirar os sapatos => s_descalco ;; se=!f.vigiaV
> Lutar => s_fogueira ;; luta=e=>0

# s_descalco cripta
Você desamarra as botas e as põe no nicho sessenta e três. O chão está morno, e pulsa. A armadura olha para os seus pés descalços durante um tempo comprido. Dá um passo para o lado.
Do outro lado da porta, você sente a pedra responder. Não é um ameaça. É reconhecimento.
fx: f.descalco=1; K('Você entrou descalço, como todos os que foram levados.',1)
> Continuar => s_fogueira

# s_fogueira mina MARTA
ato: Antes da ponte
obj: Descansar um instante.
fx: DORME(1)
?f.martaVai? Marta encontra um canto sem vento e se senta. — Lembra do domingo do rio? — ela pergunta. — Você me ensinou a boiar. Disse: *não luta com a água, deixa ela segurar.* — Encosta o ombro no seu. — Eu pensei nisso o mês inteiro. Na cela. Eu boiei.
?!f.martaVai? Você se senta com as costas na pedra morna. Não dorme. Lembra de um domingo no rio, de uma menina de seis anos que não queria soltar o seu pescoço, e de você dizendo: *não luta com a água, deixa ela segurar.*
?f.promLucas? No bolso, a mão encontra um pião. Você não sabe quando o menino o pôs ali.
Falta pouco. Depois da escada, há uma ponte. Você já ouve o vazio.
> "Se der errado..." => s_errado
> Levantar-se => antessala

# s_errado mina MARTA
?f.martaVai? — Se der errado, deu — responde Marta. — A gente tentou uma coisa que não era votar. — E ri, e o eco da risada desce até lá embaixo, e a respiração do que dorme ali falha por um segundo, como quem ouviu uma coisa boa num sonho.
?!f.martaVai? Ninguém responde. Você diz o resto da frase para o escuro, e ela fica melhor do que você esperava. É curta. Tem o nome da sua irmã.
> Levantar-se => antessala

~ f.promLucas :: **O menino Lucas** continua na janela com o pião. Hoje, quando alguém pergunta se dói, é ele quem responde.
~ f.fugiram :: **A família da carroça** vive a três dias dali. O cachorro chegou sozinho, uma semana depois.
`.replace(/luta=e=>0/,"luta=L('mina',4,'criaDragao:22 criaDragao:22 '+(f.lado==='levante'||f.roqueVai?'criaDragao:22 ':'')+'criaDragao:26:Cria_de_chapéu',f.roqueVai?'roque':f.lado==='levante'?'dagna':'')").replace(/luta=e=>0/,"luta=L('cripta',5,'vigia:'+(f.roqueVai||f.lado==='levante'?74:56),f.roqueVai?'roque':f.lado==='levante'?'dagna':'')").replace('Não é um ameaça','Não é uma ameaça'));
LIGAR('sino','vila','mae','s_teresa');
{ const o=AV('sino').CENAS.tarde.ops.find(o=>o.vai==='noite1'); o.vai='s_fuga'; }
for(const c of ['cela','marta_sabe']) LIGAR('sino',c,'antessala','s_baixo');
{ const s=AV('sino').CENAS.sino, ant=s.txt; s.txt=e=>{ const r=ant(e); if(e.f.p_isca&&!e.f.baraoFeito) r.push('— A carta — você diz. — Foi você. — Ele não nega. — Eu procurei durante vinte anos alguém que *quisesse* — responde o Barão. — Achei que, se fosse por amor, talvez contasse. — A voz falha. — Eu lhe peço desculpas. Não por ter escrito. **Por ter torcido para você vir.**'); return r; }; }

/* ==================== TRÊS MARÉS ==================== */
{ const t=AV('mares').CENAS.tarde; t.fx=e=>{ if(e.horas==null||!e.f.tardeOk){ e.horas=3; e.f.tardeOk=1; } }; const ant=t.txt; t.txt=e=>{ const r=ant(e); if(e.horas>0) r[0]=`A maré está baixa. Dá tempo de procurar **${e.horas===1?'mais uma resposta':e.horas+' respostas'}** antes de ela subir.`; if(e.horas===3) r.splice(1,0,'Você conhece este porto, de tantas paradas. O doutor Anselmo já costurou metade da tripulação. Isaura é capitã de outro navio e casada com Bento, que estava no seu.'); return r; }; LIGAR('mares','tarde','sonho','m_velorio'); }
MAIS('mares',`
@ QUIT Quitéria, mãe de Severino | pirata-04
@ TOME Tomé | comerciante-05
@ FAROL A faroleira | fantasma-01
@ SALG Capitão Salgueiro | pirata-fantasma-01
@ LUCIA Lúcia, a das velas | fantasma-03
$ mao Tomé também ouviu as batidas. Quando você quis abrir a escotilha, ele pôs a mão em cima da sua e não deixou.

# m_velorio porto QUIT
ato: Primeira maré · O velório
obj: Passar a noite em Porto Salgueiro.
Não há corpos para velar, então velam objetos. No armazém do cais há uma mesa comprida, com um chapéu, uma gaita, um par de óculos, uma boia de pescar. As famílias se sentam em volta. Ninguém chora. Contam histórias engraçadas, e isso é muito pior.
Há um banco vazio no canto. Você não sabe se é para você.
> Sentar-se e ouvir => mv_ouve
> Pôr na mesa alguma coisa de cada um => mv_poe ;; se=f.medalhas ;; fx=K('Você levou ao velório o que tinha dos mortos.',1)
> Ficar do lado de fora, na chuva => mv_fora

# mv_ouve porto QUIT
— O Bento uma vez pescou a própria bota — conta alguém. Riem. — O Davi escondeu um siri na cama do cozinheiro. — Riem mais. — E o Tomé dormiu com o siri, e deu nome para ele! — E de repente todos olham para você, porque você está rindo também. **Você estava lá. Você se lembra do siri.** Chamava-se Almirante.
O riso acaba devagar. Uma mulher lhe passa um copo sem dizer nada.
fx: f.velorio=1
> Beber => mv_ladroes

# mv_poe porto QUIT
Cinco medalhas, em fila, ao lado do chapéu e da gaita. Uma velha põe o dedo numa delas, lê com a ponta da unha e a pendura no próprio pescoço. — Está fria — ela diz. — Já esquenta.
fx: f.velorio=1
> Sentar-se com eles => mv_ladroes

# mv_fora porto
Dá para ouvir as risadas através da parede. Alguém conta a história do siri. Você ri sozinh{o|a} no escuro, e depois tapa a boca.
> Continuar ali => mv_ladroes

# mv_ladroes porto
Um barulho do lado do mar. Há três homens com um barco, recolhendo caixas do *Andorinha* que a maré trouxe. Um deles tem na mão um baú pequeno com um nome pintado: *Davi*. Treze anos. A mãe do menino está a vinte metros dali, contando a história do siri.
> "Esse baú, não." => mv_luta
> Comprar o baú => mv_compra ;; nota=−25 moedas ;; pode=e.h.moedas>=25 ;; fx=e.h.moedas-=25
> Deixar para lá => sonho ;; fx=K('Você deixou levarem as coisas de Davi.',-2)

# mv_luta porto
— Mar é de quem acha — responde o maior, e larga o baú no chão com força demais.
> Lutar => mv_bau ;; luta=L('porto',2,'marujo:20:Catador marujo:20:Catador marujo:18:Catador')

# mv_compra porto
Ele aceita, dando de ombros. — Só tem porcaria — diz.
> Abrir => mv_bau

# mv_bau porto QUIT
fx: f.bauDavi=1; K('Você recuperou o baú de Davi.',2)
Dentro há uma camisa, um pião, três conchas e uma carta começada: *"Mãe, hoje {o rapaz|a moça} do leme me ensinou a fazer nó. Disse que eu tenho mão boa."* {O rapaz|A moça} do leme era você.
Você deixa o baú na porta do armazém, bate e se afasta antes que abram.
> Dormir. A maré virou => sonho

# m_nevoa navio nivel
ato: Terceira maré · A névoa
obj: Encontrar a barca antes que a maré vire.
A névoa tem um dentro. Quando você entra nela, o mar fica liso, preto, sem uma onda, e há luzes embaixo da água, como janelas de uma cidade.
?f.familias? Atrás de você, as famílias se dão as mãos. Ninguém combinou.
Uma ilha aparece onde não havia ilha. Nela há um farol. A luz está apagada, mas há alguém girando a lente, devagar, com muito esforço.
> Desembarcar => n_farol
> Remar em volta => n_volta
> Chamar os que você conhece pelo nome => n_volta ;; se=T('nomes') ;; fx=f.chamou=1

# n_farol praia FAROL
É uma mulher translúcida, de mangas arregaçadas. — Você viu a luz? — ela pergunta, ansiosa. — Diga que viu. — Não há luz nenhuma. A lente está quebrada há cem anos.
— Eu dormi — conta a faroleira. — Uma vez. Eram sete meses sem folga, e eu fechei os olhos dez minutos. — Continua girando. — Um navio, quarenta pessoas. Desde então eu não durmo. Um dia eles vão passar por aqui e ver que eu estou acordada.
As mãos dela estão em carne viva, se é que ainda há carne.
> "Eu vi. De muito longe. Está linda." => nf_mente ;; fx=f.farol=1;K('Você deixou a faroleira descansar com uma mentira.',2)
> "Está apagada. Sente-se. Eu giro um pouco." => nf_gira ;; fx=f.farol=2;K('Você girou o farol no lugar dela.',3)
> "Dez minutos? Eu tive três." => nf_tres ;; se=T('tempo') ;; fx=f.farol=2

# nf_mente praia FAROL
Ela solta um suspiro que apaga todas as luzes embaixo da água, uma por uma. — Ah — diz. — Então deu. — Senta-se no chão, encosta a cabeça na lente e dorme antes de terminar a frase seguinte.
> Subir ao alto do farol => n_bicho

# nf_gira praia FAROL
Ela não sabe largar. Você precisa abrir os dedos dela. A lente pesa como um moinho. Você gira. Gira. **Depois de um tempo, percebe que está contando.** Um, dois, três minutos.
— É pesado, não é? — pergunta a faroleira, espantada por alguém mais saber.
> Subir ao alto do farol => n_bicho

# nf_tres praia FAROL
A lente para. É o silêncio mais comprido que aquela ilha já teve. — E o que você faz com eles? — ela pergunta, enfim. — Com os três? — Você conta a verdade: que os repete. Todas as noites. — E adianta? — Não. — Ela concorda com a cabeça. — Aqui também não — diz. E, pela primeira vez em cem anos, enxuga o rosto.
> Subir ao alto do farol => n_bicho

# n_volta navio LUCIA
?f.chamou? Você diz os catorze nomes para a água. No sexto, alguém responde. Lúcia, a que cuidava das velas, está sentada na borda do barco, molhada, torcendo o cabelo. — Você pronuncia o meu nome errado — ela diz. — Sempre pronunciou. É Lu-*cí*-a.
?!f.chamou? Lúcia está sentada na borda do barco, molhada, torcendo o cabelo. Era ela quem cuidava das velas. — Não se assuste — ela diz. — Eu já não consigo ficar com raiva muito tempo. Escorre.
— Tem uma coisa que ninguém lhe contou — fala Lúcia. — Eu estava perto da tampa. **Eu ouvi vocês dois.**
— Dois? — você pergunta.
> "Que dois?" => n_lucia
> Pedir que ela pare => n_lucia

# n_lucia navio LUCIA
— Você disse: *eu vou abrir* — conta Lúcia. — Eu ouvi direitinho. A sua voz estava fina. Aí outra pessoa disse: *não. Você morre. Você não.* — Ela olha para as próprias mãos. — Depois ficou quieto. Era uma voz grossa. De quem canta mal.
Você sente o peso antes de lembrar. Uma mão grande, com cheiro de alho, em cima da sua. Em cima da barra de ferro.
> Lembrar => n_mao

# n_bicho praia
Lá do alto dá para ver a barca, muito longe, parada. Dá para ver outra coisa: o que mora embaixo do farol. São braços, muitos, subindo pela escada por onde você veio.
> Lutar => n_vista ;; luta=L('praia',5,'caranguejo:'+(f.isauraVai||f.nerissa>=2?74:56),f.isauraVai?'isaura':f.nerissa>=2?'nerissa':'')
> Quebrar a escada e pular no mar => [agi 10 Acrobacia] n_vista | n_cai

# n_cai praia
fx: DOR(10)
A água é dura como pedra daquela altura. *(Você perde 10 de vida.)* Alguma coisa roça no seu tornozelo e desiste.
> Nadar até o barco => n_vista

# n_vista navio LUCIA
fx: f.vistaBarca=1
Quando você volta ao barco, há alguém sentado na borda. É Lúcia, que cuidava das velas. Torce o cabelo molhado. — Você olhou por cima — ela diz. — Então já sabe para onde ir. — Fica olhando para você. — Tem uma coisa que ninguém lhe contou. Eu estava perto da tampa, naquela noite. **Eu ouvi vocês dois.**
> "Que dois?" => n_lucia

# n_mao navio TOME virada
ato: Terceira maré · A mão em cima da sua
obj: Lembrar até o fim.
fx: P('mao')
O convés. A água parou de subir. As batidas embaixo da tampa. Você já tinha as duas mãos na barra e já a estava *levantando*.
Então Tomé se ajoelhou ao seu lado. Pôs a mão enorme em cima das suas e empurrou para baixo. Ele estava chorando. — Se a onda voltar com isso aberto, você vai junto — ele disse. — Eu não consigo. Eu não consigo ver isso. Me perdoe. Me perdoe, {menino|menina}.
Você podia ter lutado. Ele era mais forte, mas soltava sempre que você pedia. **Você não pediu.** Ficaram os dois ali, de mãos dadas em cima da barra, até o silêncio.
Foi por isso que ele pagou a sua passagem. Não era só amor. Era uma conta.
> "Foi ele, então." => n_culpa ;; fx=f.culpouTome=1;K('Você quis que a culpa fosse só de Tomé.',-2)
> "Fomos nós dois." => n_culpa ;; fx=f.doisTome=1;K('Você aceitou dividir a culpa com Tomé.',2)
> "Eu não pedi que ele soltasse." => n_culpa ;; fx=f.doisTome=1;K('Você entendeu a parte que era só sua.',3)

# n_culpa navio LUCIA
Lúcia escuta com a cabeça de lado. — É engraçado — ela diz. — Lá embaixo a gente brigava para saber de quem era a culpa. Do capitão, do dono do navio, do mar, sua. O Severino fez uma lista. — Ela se levanta sem fazer peso no barco. — Depois de um tempo, a gente só queria que alguém abrisse.
Ela aponta para a névoa. — Tem uns contrabandistas entre você e a barca. Afundaram com as mãos cheias e não largam até hoje. **Vão querer a sua moeda.**
> Continuar remando => n_contra

# n_contra navio
Eles sobem pelos dois lados, verdes e pingando, com sacos de prata amarrados nos pulsos. — A moeda — diz o primeiro. — A da boca. Com ela a gente passa.
> Lutar => n_fim ;; luta=L('navio',6,'pirFant:32 pirFant:30 '+(f.isauraVai||f.nerissa>=2?'pirFant:30 pirFant:28':''),f.isauraVai?'isaura':f.nerissa>=2?'nerissa':'')
> "Larguem os sacos. É só isso que está segurando vocês." => [int 10 Carismático,Genialidade] n_larga | n_contra2

# n_contra2 navio
— Você não sabe quanto custou — responde ele, abraçando a prata.
> Lutar => n_fim ;; luta=L('navio',6,'pirFant:32 pirFant:30 '+(f.isauraVai||f.nerissa>=2?'pirFant:30':''),f.isauraVai?'isaura':f.nerissa>=2?'nerissa':'')

# n_larga navio
fx: K('Você convenceu os contrabandistas a soltar a prata.',3); f.largaram=1
O mais novo é o primeiro. Desamarra um saco, com dificuldade. Ele afunda. O rapaz sobe um palmo na água, surpreso. Desamarra o outro. Em pouco tempo, estão todos boiando, leves, olhando para as mãos vazias e abrindo e fechando os dedos.
> Seguir para a barca => n_fim

# n_fim navio
A névoa se abre. A maré para, como para um balanço no ponto mais alto. Há um segundo em que nada sobe e nada desce.
A barca está ali.
> Encostar => barca

~ f.farol===1 :: **A faroleira** dorme. Nenhum navio se perdeu naquela costa desde então, embora o farol continue apagado.
~ f.farol===2 :: **A faroleira** e mais alguém se revezam. Pescadores juram que, em certas noites, há duas sombras girando a lente.
~ f.bauDavi :: **O baú de Davi** está ao pé da cama da mãe. Ela terminou a carta por ele.
~ f.culpouTome&&!['forca','fuga','troca'].includes(e.fimk) :: **Tomé** soube, não se sabe como, que você se lembrou. Nunca tocou no assunto. Cozinha com mais sal.
`);
LIGAR('mares','mar','barca','m_nevoa');
{ const c=AV('mares').CENAS.barca, ant=c.txt; c.txt=e=>{ const r=ant(e); if(e.f.p_mao) r.push(e.f.doisTome?'Tomé olha para as suas mãos e depois para as dele. — Você se lembrou — diz, muito baixo. Você faz que sim. Ele abre a boca para pedir perdão, e você balança a cabeça: agora não. **Agora as batidas.**':'Tomé olha para as suas mãos e depois para as dele. — Você se lembrou — diz, muito baixo. E se encolhe no banco, um homem daquele tamanho, esperando o que você vai dizer.'); return r; }; }

/* ==================== O BAILE DE NINGUÉM ==================== */
{ const n=AV('baile').CENAS.noite2; n.fx=e=>{ e.descanso=1; if(!e.f.p_volta){ e.f.p_volta=1; e.nova=(e.nova||[]).concat('volta'); } if(e.horas==null||!e.f.n2){ e.horas=5; e.f.n2=1; } }; const q=AV('baile').CENAS.quarto.ops[0].teste, d=q.dif; q.dif=e=>Math.max(5,d(e)-(e.f.alice?2:0)); }
MAIS('baile',`
@ BERTA Capitã Berta | guarda-02
@ RAINHA Rainha Helena | nobre-04
@ TIAGO Tiago | fantasma-06
@ GOV Dona Marta, a governanta | sacerdote-07
@ ROSA Rosa | barda-02
@ NING Ninguém | sombra-01
@ ALICE Alice | fantasma-02
$ alice Tiago tinha uma irmã gêmea, Alice. Foi a primeira que Ninguém levou. A rainha pagou a primeira noite com a própria filha e se esqueceu dela.

# b_ronda salao GOV
ato: Primeira noite · 21h
obj: Fazer a ronda antes do baile.
Você faz a ronda, como todas as noites. Cozinha, adega, corredor dos retratos. A governanta, Dona Marta, está discutindo com dois criados por causa de uma mesa. — São duas cadeiras altas — ela insiste. — Eu sempre mando pôr *duas* cadeiras altas. Para as crianças.
— O príncipe é um só, senhora — responde um criado, com cuidado. Ela pisca. Conta nos dedos. — Claro — diz. — Claro. Que cabeça a minha.
Fica com a mão no encosto da segunda cadeira, sem conseguir mandar levá-la embora.
> "Deixe a cadeira aí, Dona Marta." => b_retratos ;; fx=f.cadeira=1;K('Você deixou a segunda cadeira na mesa.',1)
> Seguir com a ronda => b_retratos

# b_retratos salao img=biblioteca
No corredor há um retrato novo da família real. A rainha está sentada, com o príncipe Tiago no lado direito do colo. **O braço esquerdo dela está dobrado em volta de nada.** Que pose esquisita, você sempre achou. O pintor recebeu e nunca mais voltou.
Ouve-se uma gargalhada na escada. Três convidados bêbados arrancaram uma espada da parede e estão obrigando um criado a dançar.
> Pôr fim à brincadeira => b_bebados
> "Senhores, a rainha pediu para vê-los." => [int 9 Carismático] b_salvo | b_bebados
> Passar reto => berta1 ;; fx=K('Você deixou três nobres humilharem um criado.',-2)

# b_bebados salao
— {O cachorro|A cadela} de guarda! — festeja um deles, fazendo uma reverência, e ataca.
> Lutar => b_salvo ;; luta=L('salao',1,'bebado:18 bebado:16')

# b_salvo salao GOV
O criado recolhe a espada, a pendura no lugar e endireita a ponta. — Obrigado — diz. É um homem de uns quarenta anos. Você trabalha com ele há seis e percebe que não sabe o nome dele.
> Perguntar o nome dele => berta1 ;; fx=f.jorge=1;K('Você perguntou o nome de um criado que via todo dia.',1)
> Voltar para o salão => berta1

# b_cozinha taverna ROSA
ato: Segunda noite · A cozinha
obj: Procurar mais alguém que se lembre.
Na cozinha, ninguém se lembra de nada, mas **alguma coisa neles lembra**. A cozinheira põe trezentos e quarenta e um pratos e depois não sabe por que são tantos. Um menino chora desde as oito e não consegue dizer o motivo.
Uma moça com uma flauta está sentada em cima de um saco de farinha. Não é do palácio. — Meu irmão me mandou vir — ela explica, e então franze a testa. — Eu não tenho irmão. — Ela lhe mostra um bilhete amassado: *"Rosa, consegui emprego! Venha no sábado, eu falo com o maestro. D."* — A letra é bonita — diz a moça. — Quem é D.?
?f.davi? No seu bolso há um lenço limpo, dobrado.
> "Davi. Tinha quinze anos. Falava de você sem parar." => bc_davi ;; fx=f.rosa=1;K('Você contou a Rosa que ela tinha um irmão.',3)
> "Não sei." => bc_nao
> Levá-la até o maestro => bc_maestro ;; fx=f.rosa=2;K('Você cumpriu a promessa de Davi à irmã.',3)

# bc_davi taverna ROSA
Ela repete o nome. *Davi*. Não acontece nada no rosto dela, e isso é horrível. Mas os dedos se mexem sozinhos na flauta e tocam uma melodia curta, boba, dessas que duas crianças inventam. **É para duas flautas.** Ela para nos lugares em que a outra entraria.
> Ouvir até o fim => hub

# bc_nao taverna ROSA
— Deve ser engano — ela conclui. Dobra o bilhete e o guarda no peito, em vez de jogar fora.
> Voltar => hub

# bc_maestro salao ROSA
O maestro a escuta por educação. No segundo compasso, larga a batuta. Naquela noite, uma moça de vestido de farinha toca diante de trezentos convidados. Às oito horas, ela vai ter esquecido.
— Foi a melhor noite da minha vida — ela lhe diz, sem fôlego. Você vai ser a única pessoa a saber disso.
> Voltar => hub

# e_pe salao img=torre-mago
ato: Terceira noite · A escada
obj: Subir até o quarto.
São vinte e dois degraus do salão até o corredor dos quartos. Você os conhece de cor. Hoje são mais.
Você sobe vinte e dois. Há um patamar que nunca existiu, com um espelho e uma porta. Olha para baixo: o salão ficou do tamanho de um prato. — *Eu pus mais alguns* — diz uma voz educada, no escuro. — *Um andar para cada pessoa. Achei que você gostaria de conhecê-las, já que está com tanta pressa.*
> Abrir a primeira porta => e_um
> Subir correndo => e_corre
* mente sentidos | Fechar os olhos e contar só os degraus de verdade => e_reflexos ;; fx=f.pulou=1
. Sete seis anos fazendo a ronda. Os seus pés conhecem a madeira. O terceiro range, o nono afunda, o décimo quarto foi trocado. Você ignora todos os outros.
. — *Que pena* — diz a voz. — *Eles não recebem visitas.*

# e_corre salao img=torre-mago
Você passa por dez patamares, vinte. A cada volta, o espelho mostra você um pouco mais velh{o|a}. No trigésimo, precisa se apoiar no corrimão. *(Você perde 8 de vida.)*
fx: DOR(8)
— *Se correr, demora mais* — comenta Ninguém. — *É assim com tudo.*
> Parar e abrir uma porta => e_um

# e_um biblioteca
É um quarto de criado, com uma cama feita. Um avental pendurado. Em cima da mesa há uma carta de amor sem destinatário: o nome foi apagado, e quem escreveu ainda não reparou. *"Querido , hoje pensei em você ao descascar as peras."*
?f.jorge? Na porta, um nome. Você o conhece há uma noite só: **Jorge**. O criado que endireitava as pontas das espadas. Ninguém o levou ontem, enquanto você escolhia outra coisa.
> Ler a carta até o fim => e_dois ;; fx=f.leuCarta=1
> Fechar a porta com cuidado => e_dois

# e_dois jardim
O patamar seguinte é um jardim pequeno, de noite, com um banco. Um casal de velhos está sentado. Ela fala, ele concorda. Ele é transparente. Ela, não. **Ela não sabe.** Conversa com o banco vazio todas as noites, às nove, sem entender por que faz isso.
O velho olha para você. Põe o dedo nos lábios: *não conte*.
> Fazer que sim com a cabeça => e_reflexos ;; fx=K('Você guardou o segredo de um homem apagado.',1)
> Contar a ela => e_conta

# e_conta jardim
Ela ouve com muita atenção. — Que história triste — diz. — E ele gostava dela? — O velho põe a mão em cima da mão da mulher. Ela a olha, intrigada, e a fecha devagar, como quem segura outra. — Que noite quente — ela comenta.
> Continuar subindo => e_reflexos

# e_reflexos sombras
Todos os espelhos da escada se partem ao mesmo tempo. O que sai deles tem o rosto da guarda do palácio, das copeiras, de um músico. Não têm raiva. **Têm pressa.** Quem subir naquele lugar fica no lugar deles.
> Lutar => e_porta ;; luta=e=>0
> Dizer em voz alta todos os nomes que você sabe => [int 9-(f.p_apagados?1:0)-(f.rosa?1:0) Carismático,Mente de Ferro] e_nomes | e_reflexos2

# e_reflexos2 sombras
Você sabe poucos. Diz "Davi". Diz de novo. Não basta para tantos.
> Lutar => e_porta ;; luta=e=>0

# e_nomes sombras
fx: K('Você chamou os apagados pelo nome.',2)
A cada nome, um deles para. Olha para as próprias mãos. Um rapaz com o dedo cortado sorri para você e faz uma coisa simples: junta os cacos do espelho, um por um, para que ninguém se corte.
> Subir => e_porta

# e_porta biblioteca ALICE virada
ato: Terceira noite · O primeiro andar
obj: Entender quem foi a primeira.
O último patamar é o mais antigo. A porta é pequena, pintada de azul. Do outro lado há um quarto de criança. Tem **duas** camas.
Numa delas está escrito *Tiago*, em letras de madeira. Na outra, as letras foram arrancadas, mas ficou a cola. A-L-I-C-E. Há dois ursos num retrato. Um deles tem riscos de lápis na barriga, um para cada noite. Só que o primeiro risco não é uma noite. É um nome.
Uma menina de oito anos, transparente, está sentada no chão, montando um quebra-cabeça a que falta uma peça. Tem os olhos da rainha.
— Ela pediu mais uma noite para o Tiago — diz Alice. — O moço da máscara perguntou o que ela dava em troca. Ela estava chorando tanto. Ela disse: *qualquer coisa*. — A menina procura a peça embaixo do tapete. — Eu sou *qualquer coisa*.
fx: P('alice'); f.alice=1
> "Sua mãe não se lembra de você." => ea_lembra
> Ajudá-la a procurar a peça => ea_peca ;; fx=K('Você ajudou Alice a procurar a última peça.',2)

# ea_lembra biblioteca ALICE
— Eu sei — ela responde. — Ela passa por aqui. Às vezes para na porta e põe a mão. Depois vai embora. — Alice encaixa duas peças. — O Tiago lembra. Ele conversa comigo pela parede. Ele falou que, se ele for, ele vem para *cá*. — Olha para você, muito séria. — **Ele não tem medo de morrer. Ele tem medo de eu ficar sozinha.**
> Ajudá-la a procurar a peça => ea_peca ;; fx=K('Você ajudou Alice a procurar a última peça.',2)
> Prometer contar à mãe dela => ea_fim ;; fx=f.promAlice=1

# ea_peca biblioteca ALICE
Vocês procuram embaixo da cama, atrás do baú, dentro dos sapatos. A peça está na gaveta de Tiago. Ele a tinha guardado, para ela ter que voltar para buscar.
O desenho é um palácio de manhã, com todas as janelas abertas. Alice encaixa a última peça e fica olhando. — Ficou bonito — diz. — Pode levar para ele.
fx: f.quebra=1
> Prometer contar à mãe dela => ea_fim ;; fx=f.promAlice=1

# ea_fim biblioteca NING
Na saída, ele está encostado no batente, com as mãos cruzadas. — *Eu não costumo mostrar o primeiro* — diz Ninguém. Pela primeira vez, a voz não é tão educada. — *Foi o único pedido de que me arrependi. Ela era tão barulhenta. Sinto falta.*
— Então devolva — você diz.
— *Eu não sei devolver* — ele responde. — *Ninguém nunca me ensinou.*
Abaixo de você, só há vinte e dois degraus.
> Abrir a porta do quarto de Tiago => quarto

~ f.alice&&!['punhal','regicida'].includes(e.fimk) :: **Alice** tem oito anos num quebra-cabeça pendurado na parede. A rainha passa a mão no vidro toda manhã e diz o nome dela em voz alta.
~ f.rosa===1 :: **Rosa** toca uma música para duas flautas. Toca só uma parte. Diz que a outra está *subentendida*.
~ f.cadeira :: **A segunda cadeira alta** nunca foi tirada da mesa.
`.replace('Sete seis anos','São seis anos').replace(/luta=e=>0/g,"luta=L('sombras',4,'reflexo:24:Apagado reflexo:24:Apagado'+(f.apagou!=='berta'&&f.apagou!=='as duas'&&!f.matouBerta&&f.bertaSabe?' reflexo:22:Apagado armadura:26':''),f.apagou!=='berta'&&f.apagou!=='as duas'&&!f.matouBerta&&f.bertaSabe?'berta':'')"));
for(const c of ['davi','observa','observa_nao','medo','humilha']) LIGAR('baile',c,'berta1','b_ronda');
{ const h=AV('baile').CENAS.hub; h.ops.splice(3,0,{t:'Descer à cozinha',nota:'Alguém lá embaixo não para de chorar',se:e=>e.horas>0&&!e.visto.b_cozinha,fx:e=>{ e.horas--; },vai:'b_cozinha'}); }
LIGAR('baile','*','quarto','e_pe');
{ const q=AV('baile').CENAS.quarto; q.ops.unshift({t:'"Majestade. A senhora tinha uma filha. Chamava-se Alice."',se:e=>e.f.alice&&!e.f.disseAlice,fx:e=>{ e.f.disseAlice=1; },vai:'q_alice'}); }
MAIS('baile',`
@ RAINHA Rainha Helena | nobre-04
# q_alice biblioteca RAINHA
fx: f.rainhaOuviu=1; K('Você disse à rainha o nome da filha que ela tinha esquecido.',3)
Ela sorri com educação, como se sorri para um engano. — Eu só tenho o Tiago — diz.
Tiago não fala nada. Vira a barriga do urso para a mãe e aponta para o primeiro risco. De perto, dá para ver que são letras, muito pequenas.
A rainha lê. O sorriso continua no lugar, e atrás dele tudo desaba. O braço esquerdo dela se dobra sozinho em volta de nada, do jeito que está no retrato. — Ela... mordia — diz Helena, devagar. — Quando estava feliz, ela me *mordia*. — E leva a mão ao pulso, onde há uma marca pequena de dentes que ela nunca soube explicar.
?f.quebra? Você põe a caixa do quebra-cabeça na cama. — Ela mandou — diz.
— Mãe — fala Tiago —, ela está logo ali. Eu só preciso ir até lá. Você me leva até a porta?
> Voltar-se para Ninguém e para o relógio => quarto
`);

/* ==================== O ÚLTIMO PÃO DE HADRAK ==================== */
{ const D=e=>{ const f=e.f; f.com=Math.max(0,f.com-(f.racao===0?1:f.racao===2?3:2)); }; const aj={dia:D,mor:(e,n)=>{ e.f.moral=Math.max(0,Math.min(10,e.f.moral+n)); },com:(e,n)=>{ e.f.com=Math.max(0,e.f.com+n); },gen:(e,n)=>{ e.f.gente=Math.max(5,e.f.gente+n); }};
MAIS('cerco',`
@ HELGA Tenente Helga | cavaleira-02
@ NINA Nina | halfling-01
@ PADRE Padre Anselmo | sacerdote-01
@ MATIAS Matias, o intendente | comerciante-09
@ JORA Dona Jora, a cozinheira | campones-06
@ SAVA Sava, chefe dos sitiantes | druida-02

# w_silencio vila PADRE
ato: O segredo
obj: Fazer com que ninguém descubra a carta.
fx: f.d=15
Queimar é fácil. Difícil é o dia seguinte. Você dá bom-dia às pessoas e ouve a própria voz.
No café, uma mulher pergunta quando o senhor acha que a guerra acaba. O marido dela está na muralha. — Na primavera, talvez — você responde. **Acabou há três semanas.** Ela agradece.
O padre não olha mais para você. Pôs um lençol sobre o crucifixo. — É só até eu achar o que dizer — explica.
> Pedir o silêncio do padre => ws_padre
> Mandar Helga vigiá-lo => ws_padre ;; fx=f.vigiaPadre=1;K('Você pôs um soldado na porta do padre.',-2)
> Trabalhar até não pensar => ws_marido

# ws_padre cripta PADRE
— Eu ouço confissões — diz o padre. — Guardo todas. Esta é a primeira que me pede para eu *continuar pecando*. — Ajeita a vela. — Ontem morreu o Simão, no muro. Flecha. Dezenove anos. Eu enterrei um soldado morto numa guerra que não existe, e a mãe dele me perguntou se foi com honra.
> "O que o senhor respondeu?" => ws_marido
> Sair => ws_marido

# ws_marido vila NINA
ato: A muralha
O marido da mulher do café desce da muralha numa maca. Você vê a mulher largar a colher.
Nina está sentada na escada, com o elmo no colo. — O recado que a gente queimou — ela pergunta — era para ele também?
> "Era." => ws_nina ;; fx=f.disseNina=1
> "Não era nada importante." => ws_nina ;; fx=K('Você mentiu para Nina.',-3)
> Tirar o elmo dela. "Vá brincar." => ws_nina ;; fx=K('Você tirou de Nina o posto que tinha dado a ela.',-2)

# ws_nina vila NINA
Ela assente. — Então eu vou levar — decide. — Eu sei de cor. O comandante leu em voz alta antes de cair. — E recita, sem errar uma palavra, com a voz de um velho que ela imitava muito bem: *"Abra os portões, divida o que tiver e aguarde."*
Está falando alto demais. Dois soldados olham. Helga já está atravessando o pátio. — Dê um jeito nela — sussurra a tenente. — Ou eu dou.
> Pôr-se entre Helga e a menina => ws_helga ;; fx=f.nina=1;K('Você protegeu Nina de Helga.',3)
> Trancar Nina na torre até o comboio chegar => ws_tranca ;; fx=K('Você trancou Nina para ela não contar a verdade.',-5)
> Pegá-la pela mão e repetir a frase com ela, mais alto => p_vespera ;; fx=f.via='portao';f.tarde=1;f.nina=2;K('Você gritou a verdade no pátio, de mãos dadas com Nina.',6) ;; nota=Abrir o portão

# ws_helga vila HELGA
Ela põe a mão na espada. Depois percebe para quem está olhando: uma criança com um elmo. — Eu queimei trezentas pessoas — diz Helga, muito cansada. — Achei que o número não podia piorar. — Os homens em volta ouviram a palavra *queimei*. Um deles saca a arma. Depois outro.
> Lutar para sair dali com Nina => ws_depois ;; luta=e=>0

# ws_depois vila HELGA
Os homens recuam, sem entender direito por que lutaram. Helga conta alguma coisa a eles, depressa: que a menina está doente, que inventa histórias. Eles querem acreditar. Voltam aos postos.
Nina não corre para você. Fica parada no meio do pátio, com os braços ao longo do corpo. — Eu não invento — ela diz.
> Voltar para a muralha => m_muro

# ws_tranca telhados NINA
Você sobe os degraus com ela pela mão. Ela não puxa. No alto há uma cama, um cobertor e uma janela que dá para o outro lado do muro. — Vai demorar? — pergunta Nina. — Uns dias. — Ela sobe na cama e olha para fora. — Dá para ver a Lili daqui — comenta.
Durante quatro dias, sempre que você passa embaixo da torre, ouve uma voz pequena repetindo uma frase para a neve. No quinto, a voz está rouca.
> Voltar para a muralha => m_muro

# w_festa taverna JORA
ato: Dia 11 · O aniversário
obj: Comemorar com o que há.
fx: f.d=11
Dona Jora descobriu que é aniversário de alguém. Não diz de quem. Só aparece com uma batata assada e um toco de vela espetado em cima.
— É de todo mundo — ela explica. — Eu fiz a conta. Com sessenta pessoas, tem sempre alguém. — As pessoas se aproximam. Um velho começa a bater palmas, sem saber para quem.
> Pedir a cada um que conte o melhor jantar da vida => wf_jantar ;; fx=A.mor(e,1)
> Dar a batata a quem fez menos barulho sobre a fome => wf_quieto
> Mandar guardar a batata => wf_guarda ;; fx=A.com(e,1);A.mor(e,-1)

# wf_jantar taverna JORA
Um porco inteiro num casamento. Pêssegos em calda, roubados. Um pão com manteiga, só isso, no dia em que a filha voltou. As pessoas falam de boca cheia de nada.
O sargento Bruno é o último. Fica vermelho. — A sopa de ontem — ele diz. — Porque eu achei que não ia ter.
> Apagar a vela => wf_fim ;; fx=K('Você deu à fortaleza uma noite de boas lembranças.',1)

# wf_quieto taverna NINA
Todos apontam para a mesma pessoa. É Matias, o intendente, no canto, tentando não ser visto. Ele nunca reclamou. Perdeu tanto peso que os óculos não param no nariz.
Ele pega a batata com as duas mãos. Corta-a com o canivete em sessenta fatias, tão finas que se vê a vela através delas. É o melhor trabalho de contabilidade da vida dele.
fx: f.matiasBom=1; K('A fortaleza deu a batata a Matias, e ele a dividiu.',2)
> Apagar a vela => wf_fim

# wf_guarda taverna JORA
Ela guarda. A vela também. — Fica para o próximo — diz Dona Jora. O velho para de bater palmas aos poucos, uma mão de cada vez.
> Sair => wf_fim

# wf_fim vila HELGA
Do lado de fora, Helga está sozinha, sem capa. — É o meu — ela diz, sem que você pergunte. — O aniversário. Quarenta e oito. A Jora sabe. Não sei como ela sabe. — Limpa a neve do ombro. — Não me dê parabéns. Eu tenho um motivo para não querer.
> "Parabéns, Helga." => e12 ;; fx=f.helga=(f.helga||0)+1
> Ficar um pouco ao lado dela => e12 ;; fx=f.helga=(f.helga||0)+1
`.replace(/luta=e=>0/,"luta=L('vila',5,'amotinado:26 amotinado:24 amotinado:22','helga')"),aj);
for(const c of ['mo_vence','mo_chaves','mo_povo','mo_compra']) LIGAR('cerco',c,'e12','w_festa');
LIGAR('cerco','x_queima','m_muro','w_silencio'); }

/* ==================== A CIDADE QUE TOSSE ==================== */
MAIS('peste',`
@ PULGA Pulga | bandido-08
@ MAE A mãe de Lucas | campones-02
@ PENI O Irmão Açoite | monge-01
@ TADEU Doutor Tadeu | curandeiro-02
@ AURORA Irmã Aurora | curandeiro-04

# g_lucas vila MAE img=beco
ato: Dia 3 · Antes do amanhecer
obj: Visitar a casa do primeiro morto.
Há um endereço na lista que ninguém visitou: a casa de Lucas, o noviço. A porta não tem marca de giz. A mãe dele abre antes que você bata. — O senhor{|a} é a primeira pessoa que vem — ela diz. — O bispo me mandou dizer que foi queda de escada.
Ela guardou tudo. A túnica dobrada. Um caderno de cânticos. Uma **tigela de barro com uma cruz no fundo**.
— Ele adorava aquela freira — conta a mãe. — Chegava em casa cheirando a tomilho. Dizia: *mãe, ela me deixa provar antes de todo mundo.*
> "Ele provava o caldo?" => g_prova ;; fx=P('zero','caldo')
> "Sinto muito pelo seu filho." => g_prova ;; fx=P('zero');K('Você foi a primeira pessoa a dar os pêsames à mãe de Lucas.',2)

# g_prova vila MAE img=beco
Ela alisa a túnica. — No último dia, ele estava com febre e feliz — diz. — Feliz! Me contou que tinha descoberto uma coisa. Que a Irmã nunca ficava doente porque era santa. Que ele ia escrever para o papa. — A mulher ri com o rosto molhado. — Escreveu mesmo. Eu não mandei. Quer ver?
A carta tem erros de ortografia e uma lista. *Provas de santidade: 1. Não usa luva. 2. Corta o dedo e sara de noite. 3. O doutor de bico tira sangue dela toda terça e guarda como relíquia.*
fx: P('imune'); f.cartaLucas=1
> Pedir a carta emprestada => g_proc ;; fx=f.temCarta=1
> Copiar só a terceira linha => g_proc

# g_proc vila PENI img=mercado
ato: Dia 3 · A procissão
obj: Atravessar a praça.
No caminho de volta, a praça está tomada pela procissão. São duzentas pessoas de camisola, descalças, batendo nas próprias costas com cordas de nós. Quem vai na frente é um monge enorme que todos chamam de Irmão Açoite. — **A culpa sara!** — ele grita. — **A culpa sara!** — A cada dez passos, alguém cai. Os outros passam por cima.
No meio deles há uma menina de uns sete anos, com uma corda pequena, feita sob medida.
> Tirar a corda da mão da menina => gp_menina
> "A culpa não sara nada! Fervam a água!" => [int 9 Carismático] gp_ouvem | gp_menina
> Dar a volta pelo beco => d3b
* purifica cura agua | Lavar as costas deles, uma por uma => d3b ;; fx=f.lavou=1;K('Você lavou as feridas dos penitentes.',3)
. Você pega um balde e um pano. Começa pelo último da fila, que nem percebe. Depois outro. A procissão vai ficando mais lenta, porque ninguém consegue se bater enquanto alguém limpa com cuidado.
. O Irmão Açoite é o último. Tem as costas em carne viva, camada sobre camada. — Eu tinha cinco filhos — ele diz, baixo, sem gritar. É a primeira vez que alguém ouve a voz normal dele.

# gp_menina vila PENI img=mercado
A menina segura a corda com força. — É minha — diz ela. O monge se vira. Vê a sua mão na corda e o rosto dele se ilumina de um jeito medonho. — Este aqui não tem marca nenhuma nas costas! — anuncia.
> Lutar => gp_vence ;; luta=L('vila',3,'penitente:30:Irmão_Açoite penitente:22 penitente:20',f.pulga?'pulgaA':'')

# gp_vence vila PENI img=mercado
fx: K('Você parou a procissão dos açoites.',1)
O monge está sentado na lama, com a corda no pescoço, como um menino de castigo. — Eu tinha cinco filhos — ele diz, com uma voz completamente comum. — Eu tinha que ter feito *alguma coisa*. — A menina se senta ao lado dele e põe a cordinha no colo, bem enrolada.
> Atravessar a praça => d3b

# gp_ouvem vila PENI img=mercado
fx: f.fervem=Math.max(1,f.fervem||0); K('Você fez a procissão ir ferver água.',3)
Um homem para com o braço no ar. — Ferver? — repete. — Demora? — Três bolhas grandes — você responde. Ele olha para a corda, para as costas dos outros. — Dá menos trabalho — conclui.
A procissão se desfaz em grupinhos, que discutem quem tem panela.
> Atravessar a praça => d3b

# d3b vila PULGA img=beco
ato: Dia 3 · O esgoto
obj: Seguir os homens de luvas pretas.
Pulga está sentada num muro, balançando as pernas. — Tem uns homens de luva preta tirando caixas do esgoto — ela conta. — São de fora. **Ninguém entra nem sai, não é? Então por onde eles entraram?** — Aponta para uma grade aberta. — São três. Um deles assobia.
> Descer atrás deles => es_entra
> Avisar a Capitã Morgana antes => es_mor ;; fx=f.mor=1

# g_fila templo AURORA
ato: Dia 4 · A primeira luz
obj: Atravessar a fila.
Há uma fila na porta do hospital. Dá a volta no quarteirão. São pessoas saudáveis, com tigelas vazias nas mãos. **Vieram tomar o caldo do café da manhã.**
A panela já está no fogo. Dá para sentir o tomilho da esquina. Você está com Pulga nos braços, ardendo de febre, e uma mulher sorri para você. — Tem para todo mundo — ela diz, para tranquilizá-lo. — Ela sempre faz a mais.
> Derrubar a panela => gf_derruba
> Gritar que está envenenado => gf_grita ;; fx=f.mortos+=3
> Subir num caixote e pedir que esperem => [int 9 Carismático] gf_espera | gf_derruba ;; fx=f.esperou=1

# gf_derruba templo
?f.esperou? Ninguém espera. A fila empurra, e só há um jeito de chegar à panela antes dela.
São trinta litros de caldo no chão de pedra. A fila inteira olha para a poça. Alguém começa a chorar de fome, em silêncio. Um homem se ajoelha e tenta recolher um pouco com a tigela.
> Impedi-lo => gf_briga ;; fx=K('Você derrubou o caldo na frente de quem tinha fome.',1)

# gf_briga templo
— Quem você pensa que é? — pergunta o homem, levantando-se. Tem uma criança no colo e a entrega a alguém, para ficar com as mãos livres. Não são maus. Você acabou de jogar fora o café da manhã deles, e ninguém lhes disse por quê.
> Segurá-los sem machucar => gf_fim ;; luta=L('templo',4,'saqueador:26:Homem_da_fila saqueador:24:Homem_da_fila saqueador:22:Mulher_da_fila')
> Contar a verdade => [int 10-(f.cartaLucas?2:0) Carismático] gf_verdade | gf_fim

# gf_grita templo
A fila vira uma debandada. Tigelas quebram. Uma velha cai e ninguém volta para levantá-la. Você volta. Ela pesa pouco. — Eu só queria um caldinho — ela diz.
> Sentá-la num degrau => gf_fim

# gf_espera templo
fx: K('Você salvou uma fila inteira sem assustar ninguém.',2)
— O caldo de hoje queimou — você diz. É uma mentira pequena, do tamanho certo. Fazem *ah*. — <<v.qm_abre?'A Marquesa':'A procissão'>> tem pão — grita alguém.<<f.caisQueimou?'':' — O Cais tem chá!'>> — A fila se vira e vai embora, resmungando, viva.
> Entrar => gf_fim

# gf_verdade templo
fx: f.contouFila=1; K('Você contou a verdade à fila do caldo.',2)
Você fala baixo. O silêncio anda da frente da fila para trás, de ouvido em ouvido. As pessoas olham para as tigelas que têm nas mãos. Uma mulher pousa a sua no chão, com muito cuidado, e se afasta de costas.
Ninguém grita. Estão fazendo contas. *Terça. Ela veio na terça.*
> Entrar => gf_fim

# gf_fim templo AURORA
A porta do hospital se abre. Ela aparece com a concha na mão e um sorriso começado. Vê a panela, a poça, as costas das pessoas indo embora. Vê o que você está carregando.
> Encará-la => d4

~ f.temCarta&&['quatro','todos'].includes(e.fimk) :: **A mãe de Lucas** pôs a carta ao papa numa moldura. Riscou "santa" e escreveu por cima, com a letra dela: "gente".
~ f.lavou&&['quatro','todos'].includes(e.fimk) :: **O Irmão Açoite** lava as feridas dos outros. Descobriu que também demora, também cansa e também é alguma coisa.
`);
LIGAR('peste','d2_fim','d3','g_lucas');
{ const C=AV('peste').CENAS, d=C.d3; const f3=d.fx, t3=d.txt; C.g_lucas.fx=(ant=>e=>{ if(!e.f._g3){ e.f._g3=1; f3(e); } ant(e); })(C.g_lucas.fx); C.g_lucas.nivel=1; C.g_lucas.virada=0; const V3=e=>typeof t3==='function'?t3(e):t3, junta=(q,filtro)=>(ant=>e=>[...V3(e).filter(filtro),...(typeof ant==='function'?ant(e):ant)])(q.txt); C.g_lucas.txt=junta(C.g_lucas,p=>/^Você acorda/.test(p)); C.d3b.txt=(ant=>e=>[...(typeof ant==='function'?ant(e):ant),...V3(e).filter(p=>/^Pulga olha para o seu lenço/.test(p)).map(p=>'Você tosse de novo. '+p)])(C.d3b.txt); delete C.d3; C.d3b.virada=1; }
for(const c of ['ac_cais','ac_qui','ac_aurora','ac_nada','ac_vence']) LIGAR('peste',c,'d4','g_fila');

/* ==================== SANGUE NA AREIA ==================== */
{ const fama=(e,n)=>{ e.f.fama=Math.max(0,Math.min(10,(e.f.fama||0)+n)); e.f.preco=300+e.f.fama*140-(e.f.desconto?200:0); e.f.preco=Math.max(300,e.f.preco); };
MAIS('arena',`
@ DAMA Dona Lavínia | nobre-02
@ IVO Ivo | mercenario-06
@ ZURI Zuri | soldado-08
@ GOV Governador Otávio | nobre-09
@ PAI Bento, seu pai | campones-03
@ CASSIA Cássia, a treinadora | mercenario-05

# r_aluguel salao DAMA
ato: Quinta semana · A noite alugada
obj: Sobreviver a uma festa.
Os ricos podem alugar um gladiador por uma noite. Custa quarenta moedas, mais o estrago. Dona Lavínia alugou três: você, Ivo e Zuri. — São para enfeitar a entrada — ela explica ao mordomo. — E depois lutam um pouquinho, entre o peixe e a sobremesa.
A casa tem paredes de seda. Há um cachorro mais bem vestido do que vocês. Um convidado levanta o seu braço, sem pedir licença, para ver o músculo. — Morde? — pergunta à dona da casa.
> Morder => ra_morde ;; fx=A.fama(e,1);f.mordeu=1
> Aguentar em silêncio => ra_aguenta
> Responder, com educação perfeita: "Só carne boa, senhor" => ra_aguenta ;; fx=A.fama(e,1)

# ra_morde salao IVO
O grito é maravilhoso. Há um segundo de silêncio, e então a sala inteira ri, inclusive o mordido, porque todos acham que faz parte. — Agora *eu* também quero ser mordida — reclama uma senhora.
Ivo está roxo de tanto segurar o riso. Zuri, que mordeu três guardas, olha para você com um respeito novo.
> Continuar => ra_livro ;; fx=f.zuri=(f.zuri||0)+1

# ra_aguenta salao ZURI
As horas passam. Zuri não olha para as pessoas. Olha para os pratos que voltam para a cozinha quase cheios. Está contando.
— Dezenove — ela sussurra. — Dezenove pessoas comiam uma semana com o que aquela ali deixou.
> Pôr comida nos bolsos => ra_livro ;; fx=f.comida=1;K('Você levou comida da festa para as celas.',1)
> Continuar => ra_livro

# ra_livro salao DAMA
Dona Lavínia mostra a coleção aos amigos. Numa vitrine há espadas de madeira. São as que se dão a quem ganha a liberdade. — Tenho sete — ela diz. — O Governador me vende. São as *originais*.
Você olha para as sete espadas. Na sua cabeça, sete pessoas saem por uma porta com uma espada dessas embaixo do braço. **Por que alguém venderia a própria liberdade? E como o Governador as teria de volta?**
fx: f.espadas=1
> Ler os nomes gravados nas espadas => ra_nomes
> Perguntar a ela, inocente => ra_pergunta

# ra_nomes salao CASSIA
Na quarta espada há um nome que você conhece: *Cássia, a Montanha.* Livre há dezenove anos. Você a viu hoje de manhã, com um chicote na mão e dois dedos que não dobram.
> Guardar isso => ra_luta ;; fx=f.viuCassia=1

# ra_pergunta salao DAMA
— Ora — ela responde, com sinceridade —, nunca pensei nisso. — E, por um instante, pensa. Você vê o pensamento chegar, bater nos olhos dela como um pássaro no vidro e cair. — Quem quer sobremesa? — pergunta Dona Lavínia.
> Continuar => ra_luta

# ra_luta salao IVO
Entre o peixe e a sobremesa, três rapazes de boa família descem para o salão. Beberam. Trouxeram espadas de verdade. — Contra os escravos! — propõe um deles, e todos aplaudem.
— Se a gente ganhar, apanha — murmura Ivo. — Se perder, morre. É um dilema clássico.
> Ganhar com elegância => ra_ganha ;; luta=e=>0 ;; fx=A.fama(e,1)
> Perder de propósito, de um jeito engraçado => [agi 9 Acrobacia] ra_perde | ra_ganha ;; fx=A.fama(e,-1)

# ra_ganha salao DAMA
O último está sentado no pudim. Todos procuram no rosto de Dona Lavínia a reação certa. Ela hesita. Aplaude. Todos aplaudem.
O pai de um dos rapazes não aplaude. Anota o seu número num cartão.
> Voltar para a carroça => ra_volta

# ra_perde salao IVO
Você tropeça no cachorro, puxa a toalha, cai de cara no pudim. Ivo é "atravessado" sete vezes e morre em versos. Os rapazes ficam felicíssimos. Ninguém se machuca. É a melhor atuação da vida de vocês três.
> Voltar para a carroça => ra_volta

# ra_volta estrada ZURI
Na volta, a carroça passa pela rua dos Ofícios. Você se levanta tão depressa que bate a cabeça. **É a sua rua.** Há uma luz acesa no número doze. Dá para ouvir, por cima das rodas, um martelo.
São vinte passos. Há um guarda só, e ele está cochilando.
> Gritar "Pai!" => rv_grita
> Pular da carroça => rv_pula
> Ficar em silêncio e ouvir até a esquina => rv_ouve

# rv_grita estrada PAI
O martelo para. A janela se abre. Ele está de óculos, com pregos na boca, procurando no escuro. Não enxerga. — Quem é? — pergunta. A carroça já virou a esquina.
— **Foi ele!** — diz Zuri, encantada, segurando a sua manga. — Era ele! O da mula!
> Sentar-se => fera

# rv_pula estrada
Você chega a pôr um pé na calçada. O guarda acorda. Os outros dois, da carroça de trás, já estão no chão.
> Lutar => rv_pego ;; luta=L('estrada',4,'guardaAr:28 guardaAr:26')

# rv_pego estrada PAI
fx: DOR(6)
Você ganha a luta e perde do mesmo jeito: a rua se enche de lanternas. Mas há uma porta aberta, e nela um velho com um martelo na mão. Vocês se olham durante o tempo de respirar uma vez.
— O esquerdo — ele diz, olhando para o seu pé descalço. — **Eu faço um novo para o esquerdo.** — E então os guardas fecham a carroça.
> Voltar => fera ;; fx=f.viuPai0=1

# rv_ouve estrada ZURI
Toc. Toc. Toc-toc. Ninguém diz nada. Ivo tirou o chapéu. Zuri conta as batidas em voz baixa, mexendo os lábios, até não dar mais para ouvir. — Trinta e uma — ela informa. É o seu número.
> Continuar => fera

# t_encena arena GOV
ato: Sétima semana · A Queda de Tarso
obj: Sobreviver a uma batalha que já aconteceu.
O Governador inunda metade da arena para encenar uma batalha famosa. São quarenta lutadores. Metade faz os vencedores e metade, os vencidos. **Os vencidos morrem mesmo, para ficar fiel.**
Sorteiam os lados com palitos. Você tira o comprido: vencedor. Zuri tira o curto.
?f.ivo<0? Ivo, que não fala com você há dias, também tirou o curto.
?f.ivo>=0? Ivo tirou o comprido. Olha para o palito, para Zuri, para você.
> Trocar o seu palito com o de Zuri => te_troca ;; fx=f.zuri=(f.zuri||0)+2;K('Você trocou de lugar com Zuri no lado dos que iam morrer.',5)
> "A história está errada. Vamos mudar o final." => [int 9 Carismático] te_muda | te_troca
> Ficar com o seu => te_fica ;; fx=K('Você ficou do lado que ia vencer.',-3)

# te_troca arena IVO
Você está com água até o joelho e uma lança cenográfica que quebra na primeira batida. Do outro lado, vinte homens com armas de verdade. Um deles é obrigado a vir em cima de você, e os olhos dele pedem desculpas.
> Lutar => te_fim ;; luta=L('arena',6,'rede:26 gladio:30 novato:22:Vencedor',f.zuri>=2?'zuri':'')

# te_muda arena CASSIA
fx: A.fama(e,2); K('Você mudou o final da batalha de Tarso.',4)
Você fala com os do palito comprido. Fala com os do curto. São trinta segundos. Quando a corneta toca, as duas metades marcham uma contra a outra, param a um passo e **viram-se todas para o camarote**.
Quarenta pessoas em silêncio, molhadas, olhando para um homem que come uvas. Dura dez batidas de coração. Então Cássia, na grade, com a voz de quem não tem nada com isso, grita: — E assim se fez a paz em Tarso! — O povo, que nunca leu um livro de história, vem abaixo de tanto aplaudir.
> Sair, com as pernas bambas => queda

# te_fica arena ZURI
Você vence. É fácil. Ninguém do outro lado tem uma arma que preste. Passa por Zuri no meio da água e finge que erra. Ela finge que cai. Fica de bruços na água rasa, prendendo a respiração, por onze minutos.
À noite, ela tosse até de madrugada. Não reclama. Só não se senta mais do seu lado.
fx: f.zuri=(f.zuri||0)-2
> Continuar => queda

# te_fim arena ZURI
fx: A.fama(e,2)
Os vencidos venceram. Ninguém sabe o que fazer. O locutor, desesperado, vira as páginas. — Tarso... resistiu? — ele anuncia. O povo adora.
Zuri está encharcada, com um corte na testa, furiosa. — Você não pode ficar trocando de *palito* com os outros — ela diz. A voz falha. — Alguém tem que estar vivo no fim.
> Sair => queda

~ f.comida :: **Um guardanapo de seda** com restos de assado apareceu na cela das crianças. Elas guardaram o guardanapo.
`.replace(/luta=e=>0/,"luta=L('salao',4,'bebado:26 bebado:26 bebado:24',f.zuri>=2?'zuri':'ivo')"),{fama,pai:(e,n)=>{ e.f.pai+=n; }});
LIGAR('arena','med','fera','r_aluguel');
for(const c of ['iv_cala','iv_bate','iv_duplo','iv_fora']) LIGAR('arena',c,'queda','t_encena'); }

/* ==================== O COFRE DO DEUS MORTO ==================== */
{ const EQ={goro:'goroA',nuri:'nuriA',tom:'tomA',sete:'seteA'}, tem=(e,k)=>(e.f.eq||[]).includes(k), al=(e,q)=>(e.f.eq||[]).filter(k=>EQ[k]).slice(0,q).map(k=>EQ[k]).join(' ');
MAIS('cofre',`
@ DALILA Dalila | assassino-07
@ GORO Goro | barbaro-08
@ NURI Nuri | mago-09
@ TOM Vaga-lume | assassino-08
@ SETE Sete-Dedos | bandido-04
@ VELHA A velha do poço | campones-06
@ CAP Capitão Rashid | soldado-09
@ NOIVO O homem das alianças | mumia-01

# j_vespera telhados DALILA
ato: Véspera do Festival
obj: Passar a última noite antes do golpe.
Na véspera, ninguém dorme. É tradição. A equipe está no telhado, e alguém pergunta o que cada um vai fazer com o dinheiro.
?A.tem(e,'goro')? — Uma escola — diz Goro. — Não a minha menina *na* escola. A escola. Inteira. Aí ninguém manda ela embora por causa do pai.
?A.tem(e,'sete')? — Vou comprar um cofre — diz Sete-Dedos. — Vazio. Com a porta aberta. Para eu olhar.
?A.tem(e,'nuri')? — Areia não precisa de dinheiro — responde Nuri. E, depois de um tempo: — Uma cama. Eu nunca tive uma cama que ficasse no mesmo lugar.
?A.tem(e,'tom')? — Eu queria ver neve — diz Vaga-lume. — É verdade que cai *para baixo*?
Dalila é a última. — Eu queria pagar uma dívida — fala. — E dormir até tarde.
> "E você nunca pensou em parar?" => jv_parar
> Contar o que você faria => jv_eu
> Mandar todos descansarem => golpe1

# jv_parar telhados DALILA
— Todo dia — ela responde. — Desde <<v.pl_chok?'Tarso':'o nosso primeiro trabalho, em Tarso'>>. — Olha para o rio lá embaixo, cheio de luzes. — Sabe o que é engraçado? Eu nem gosto de roubar. Eu gosto do *antes*. Desta parte. Todo mundo junto, e ainda não aconteceu nada de errado.
> Ficar no antes mais um pouco => golpe1 ;; fx=f.dali=(f.dali||0)+1

# jv_eu telhados DALILA
Você abre a boca e descobre que não sabe. Já teve dinheiro seis vezes. Sempre gastou no serviço seguinte.
— Viu? — diz Dalila, com carinho. — Você também gosta do antes.
> Descer => golpe1

# j_salao templo NOIVO
ato: Dentro do templo · O salão das alianças
obj: Atravessar o salão das alianças.
Entre a sala dos sacerdotes e o poço há um salão que não estava no mapa. As paredes são cobertas de nomes, em pares. *Amir e Sol. Tarek e Noor. Lina e Lina.* São centenas de casais. Embaixo de cada par há dois furos, onde antes estavam presas duas alianças.
O Primeiro Rei pediu o ouro de todos os casamentos para a corrente. **Não pediu. Mandou recolher.** No chão, uma faixa de pano se move e começa a se levantar. Tem mil anos e procura alguma coisa no próprio dedo.
> "Com quem o senhor era casado?" => js_nome
> Lutar => js_passa ;; luta=L('templo',4,'mumia:34:Marido_sem_aliança mumia:30:Esposa_sem_aliança '+(A.al(e,2)?'mumia:28':''),A.al(e,2))
> Dar a ele a sua própria aliança falsa, a que você usa nos golpes => js_alianca ;; fx=f.alianca=1;K('Você deu uma aliança a um morto que procurava a dele.',2)

# js_nome templo NOIVO
Ele leva muito tempo para achar a voz. — *Noor* — diz. Vocês procuram com ele, na parede, com a lanterna. Está quase no teto. *Tarek e Noor.* Ele encosta a palma ali e fica.
Os outros que começavam a se levantar veem o que ele está fazendo. Vão procurar os seus.
fx: K('Você ajudou os mortos a encontrar os próprios nomes.',3); f.noor=1
> Continuar, sem fazer barulho => golpe3

# js_alianca templo NOIVO
É de latão. Custou duas moedas. Ele a põe no dedo com extrema dificuldade, admira o brilho e a mostra para uma mulher enfaixada no outro canto do salão. Ela põe as mãos no rosto.
Vocês passam por um casamento.
> Continuar => golpe3

# js_passa templo
Quando o último para de se mexer, um dedo enfaixado aponta para a parede. Você não entende, na hora. Só vai entender quando vir de que é feita a corrente.
> Continuar => golpe3

# o_aldeia vila VELHA img=caravana
ato: Terceiro dia · A aldeia de Umbar
obj: Decidir o que fazer com a água que resta.
No meio do caminho há uma aldeia de doze tendas em volta de um poço. É um dos quarenta e um. O homem de Farid foi embora ontem, com a corrente e o balde. **Deixou o poço fechado com uma pedra que cinco pessoas não conseguem mover.**
São trinta moradores, sentados na sombra. Uma velha vem até você. — Não estamos pedindo — ela avisa, com dignidade. — Só queríamos saber se aquilo ali é chuva. — Aponta para uma nuvem de poeira.
Você tem quatro odres cheios. É a conta exata para chegar às Ruínas do Sal.
> Tentar tirar a pedra => oa_pedra
> Dar dois odres e seguir com metade => oa_odres ;; fx=f.odres=1;DOR(10);K('Você deu metade da sua água à aldeia de Umbar.',5)
> Seguir viagem => oa_segue ;; fx=K('Você passou por Umbar sem parar.',-3)
* terra golpe | Abrir o poço => oa_agua
. A pedra racha no meio com um som de pão. Embaixo há escuro, e no fundo do escuro, uma coisinha brilhante. **Água.** Um palmo. Dá para trinta pessoas por dois dias, se ninguém desperdiçar.
. Ninguém desperdiça. A velha lava o rosto do menor com três gotas.

# oa_pedra vila VELHA img=caravana
Não sai com braço. Você precisa de uma alavanca, de camelos e de tempo, que é o que não tem.
?A.tem(e,'goro')? — Dá licença — diz Goro. Beija a cabra, abraça a pedra e fica daquele jeito durante um minuto inteiro, tremendo, com as veias do pescoço como cordas. A pedra sai do lugar. Goro senta-se no chão. — Era mais leve do que um saco — mente.
> Usar os camelos e perder a manhã => [for 9-(A.tem(e,'goro')?4:0) Forte] oa_agua | oa_saque
> Desistir e deixar dois odres => oa_odres ;; fx=f.odres=1;DOR(10);K('Você deu metade da sua água à aldeia de Umbar.',5)

# oa_saque vila img=caravana
A corda arrebenta. E a poeira no horizonte não era chuva. São homens de Farid voltando para ver se a aldeia já tinha resolvido vender as tendas.
> Lutar => oa_agua ;; luta=L('deserto',7,'jagunco:32 jagunco:30 arqDes:24:Atirador',A.al(e,2))

# oa_agua vila VELHA img=caravana
fx: f.umbar=1; K('Você abriu o poço de Umbar.',4)
Um palmo de água. As trinta pessoas olham para ela sem se mexer, como se ela pudesse se assustar. A velha enche a primeira caneca e, por um hábito de noventa anos, **a oferece à visita**.
— De graça — ela diz.
> Beber => oa_noite ;; fx=f.bebeuU=1
> "Depois das crianças." => oa_noite ;; fx=K('Você deixou as crianças de Umbar beberem primeiro.',1)

# oa_odres vila VELHA img=caravana
Ela segura os odres como quem segura um recém-nascido. — O senhor{|a} vai morrer — informa, preocupada. — Talvez — você responde. *(Você perde 10 de vida até a noite.)*
> Continuar => oa_noite

# oa_segue deserto
Ninguém chama você de volta. A velha acena. É só educação. Durante horas, você sente os quatro odres baterem, cheios, no lado da sela.
> Continuar => oa_noite

# oa_noite deserto
ato: Terceiro dia · O frio
obj: Aguentar a noite.
À noite, o deserto esfria até doer. Vocês fazem uma fogueira de nada. Ninguém tem saliva para falar.
?A.tem(e,'tom')? Vaga-lume está deitado de costas, com a boca aberta, olhando as estrelas. — Parecem gotas — diz, com a voz rachada.
?A.tem(e,'nuri')? Nuri desenha uma cama na areia, com travesseiro e tudo, e se deita dentro do desenho.
?A.tem(e,'sete')? Sete-Dedos abre e fecha o cadeado. — Sabe o que eu acho? — murmura. — Meu avô ouviu *por favor* e foi embora. Meu pai também. **Contaram isso rindo, no jantar.** Eu ri.
De repente, uma coruja, e atrás dela, corvos. Muitos. Não têm olhos.
> Apagar o fogo e ficar imóvel => [int 9 Sentidos Aguçados,Furtividade] on_ok | on_luta
> Jogar areia no fogo e lutar no escuro => on_luta

# on_ok deserto
Eles passam por cima. As asas fazem um vento seco. Um dos corvos pousa no seu joelho e vira a cabeça para um lado e para o outro. Você não respira. **Uma gota de suor desce pela sua testa, e ele a bebe.** Depois vai embora.
> Esperar o amanhecer => deserto1

# on_luta deserto
Atrás dos corvos vêm os donos.
> Lutar => deserto1 ;; luta=L('deserto',7,'jagunco:30:Caçador_de_Farid arqDes:24:Caçadora_de_Farid',A.al(e,1))

~ f.umbar :: **Em Umbar**, o poço não tem tampa. A velha oferece a primeira caneca a quem chega.
~ f.alianca&&['chuva','ouvinte','doce'].includes(e.fimk) :: **Uma aliança de latão** foi posta na vitrine do museu de Qarim. A etiqueta diz: "origem desconhecida".
`,{tem,al,n:e=>(e.f.eq||[]).length});
LIGAR('cofre','plano','golpe1','j_vespera');
for(const c of ['golpe2','g2_nuri','g2_reza','g2_acorda']) LIGAR('cofre',c,'golpe3','j_salao');
LIGAR('cofre','sede1','deserto1','o_aldeia'); }

/* ==================== DOZE INVERNOS ==================== */
{ const lim=(e,k,n,x)=>{ e.f[k]=Math.max(0,Math.min(x,(e.f[k]||0)+n)); }, aj={lig:(e,n)=>lim(e,'lig',n,12),raiva:(e,n)=>lim(e,'raiva',n,10),esc:(e,n)=>lim(e,'esc',n,10)};
MAIS('filha',`
@ MENINA A menina | campones-04
@ MOCA Sua filha | arqueira-02
@ TEO Teo | campones-01
@ MEDICO O médico da cidade | curandeiro-06
@ OMA Oma, a vizinha | campones-06
@ PREF O prefeito | comerciante-01

# u_febre taverna MENINA
ato: Quarto inverno · A febre ao contrário
obj: Descobrir por que ela está fria.
fx: f.inv=4; DORME(1); G(20)
Num amanhecer de janeiro, <<f.nome>> não acorda. Está fria. Não é um frio de neve: é um frio de pedra. A respiração não faz fumaça. Oma está fora, visitando uma prima. O médico mais próximo fica na cidade, a um dia e meio dali.
Você já segurou muita coisa morta nas mãos. Sabe exatamente como é. **Ainda não é.** Mas está perto.
> Pôr a menina dentro do casaco e ir a pé => u_nevasca
> Esperar Oma => u_espera
> Acender todas as lenhas da casa e segurá-la perto => u_espera ;; fx=f.lenha=1

# u_espera taverna MENINA
O fogo queima alto. Não adianta. É como tentar esquentar um poço. Ela abre os olhos uma vez. — Estou guardando — sussurra. — Você falou que era para eu guardar.
Você não se lembra de ter dito isso. Lembra-se, sim. Foi ontem. Ela queria chorar porque o passarinho morreu, e havia visita.
> "Pode chorar pelo passarinho." => u_chora ;; fx=K('Você deixou a menina chorar.',3);A.lig(e,2)
> Pô-la dentro do casaco e correr até o médico => u_nevasca

# u_chora taverna MENINA
Demora. Primeiro é um soluço. Depois outro. E então aquilo vem inteiro, com barulho e catarro. O nome do passarinho era General. O frio sai dela em ondas e embaça a janela. Dali a uma hora, ela está quente, inchada e com fome.
— Ele tinha *família*? — pergunta <<f.nome>>, de boca cheia. — Quem? — O General.
Vocês o enterram no quintal, com honras militares.
fx: f.general=1; A.raiva(e,-1)
> Continuar => u_mercado

# u_nevasca neve
A nevasca apaga a estrada na segunda hora. Você anda contando os passos. Ela não pesa nada. No quilômetro nove, percebe que está falando em voz alta. Está contando a ela a sua vida inteira, começando pelo começo.
Há formas se movendo na neve, dos dois lados. Sentem o cheiro de uma coisa fraca.
> Lutar com um braço só => u_medico ;; luta=L('neve',3,'loboN:22 loboN:20 loboN:20')
> Continuar falando, mais alto, sem parar de andar => [int 9 Mente de Ferro] u_fala | u_luta2

# u_luta2 neve
A voz falha na hora errada.
> Lutar => u_medico ;; luta=L('neve',3,'loboN:22 loboN:20 loboN:20')

# u_fala neve
fx: A.lig(e,1); A.esc(e,-1)
Você conta do primeiro dragão. Nunca tinha contado. Tinha dezenove anos e vomitou depois. Conta do segundo. Os lobos andam ao seu lado, ouvindo. No amanhecer, param na beira da estrada e ficam olhando vocês irem.
Dentro do casaco, uma mão muito pequena está segurando um botão seu.
> Chegar à cidade => u_medico

# u_medico lab MEDICO
O médico encosta o ouvido no peito dela e demora. — Tem dois corações — ele diz, por fim, baixinho. — Um aqui. E outro que faz... — ele procura a palavra. — *Ronrona.* — Tira o estetoscópio e o enrola devagar. — Eu devia escrever para a Ordem. Dão cinquenta moedas por aviso.
Ele olha para a menina. Olha para as suas botas, que têm sangue congelado por dentro.
> Pagar mais do que a Ordem => u_paga ;; nota=−50 moedas ;; pode=e.h.moedas>=50 ;; fx=e.h.moedas-=50
> "O senhor tem filhos?" => [int 8 Carismático] u_filhos | u_ameaca
> Ameaçá-lo => u_ameaca ;; fx=K('Você ameaçou o médico que cuidou da menina.',-2)

# u_paga lab MEDICO
Ele empurra o dinheiro de volta e fica só com uma moeda. — Para o registro — explica. Escreve: *Resfriado.* Põe na sua mão um vidrinho. — Não é remédio — avisa. — É água com açúcar. Quando ela ficar fria assim, o problema não é frio. Pergunte o que ela não está dizendo.
> Voltar para casa => u_mercado

# u_filhos lab MEDICO
— Tive — responde o médico. Rasga o formulário em quatro. — *Resfriado* — ele dita a si mesmo. — E você, escute aqui. O segundo coração dela esfria quando ela engole coisas. Não sei explicar. **Não deixe essa menina engolir coisas.**
> Voltar para casa => u_mercado

# u_ameaca lab MEDICO
— Não precisa — ele diz, cansado, com a sua mão na gola dele. — Eu já tinha decidido que não. — E escreve no papel, devagar, para que você veja: *Resfriado.*
> Voltar para casa => u_mercado

# u_mercado vila MENINA img=vila
Na volta, ela insiste em ir andando. Pula em todas as poças congeladas. Pergunta por que você estava falando sozinh{o|a} na neve. — Eu estava falando com você — responde.
Ela pensa durante um quilômetro. — Eu ouvi o pedaço do que vomitou — informa <<f.nome>>. Põe a mão na sua. — Pode contar de novo. Eu gosto dessa.
> Contar de novo => inv6 ;; fx=A.lig(e,1);f.contaVida=1

# u_baile taverna TEO
ato: Décimo inverno · O baile da colheita
obj: Deixá-la ir a um baile.
fx: f.inv=10; DORME(1); G(30)
Doze anos. Ela não fala com você além do necessário, e o necessário é pouco. Mas, uma noite, para na porta da cozinha com um vestido na mão. — Tem um baile — diz para a parede. — O Teo chamou. — E, depois de um esforço enorme: — **Isto aqui não fecha nas costas.**
As duas saliências já têm um palmo. O tecido repuxa.
> Costurar uma capa para o vestido => ub_capa ;; fx=A.lig(e,2);K('Você costurou uma capa para ela ir ao baile.',2)
> "É perigoso demais." => ub_nao ;; fx=A.lig(e,-2);A.raiva(e,1)
> "Você quer que eu vá também?" => ub_capa ;; fx=f.foiBaile=1

# ub_nao taverna MOCA
— *Tudo* é perigoso demais — ela responde. Vai para o quarto. Dez minutos depois, a janela range. Você a vê atravessar o quintal, com a sua capa velha nos ombros. Podia chamar. Vai atrás, de longe.
> Segui-la => ub_baile ;; fx=f.seguiu=1

# ub_capa taverna MOCA
Você sabe costurar feridas. Um vestido não é tão diferente. Trabalha até as três da manhã. A capa é azul-escura, torta de um lado, e cobre tudo.
Ela se olha no fundo da panela, que é o espelho da casa. Vira de um lado e do outro. — Está torta — diz <<f.nome>>. Não a tira mais.
> Vê-la sair => ub_baile

# ub_baile salao TEO
São lanternas de papel, uma rabeca, cidra. Do lado de fora, pela janela, você a vê encostada na parede, de braços cruzados, com cara de quem odeia aquilo. Teo pisa no pé dela três vezes. Na quarta, ela ri.
É a primeira vez em um ano.
O filho do prefeito, que tem dezesseis anos e bebeu, chega por trás e puxa a capa. — Deixa ver o que a corcunda esconde! — Metade do salão vê. **O silêncio cai como um prato.**
> Entrar => ub_entra
> Confiar nela e esperar => ub_espera

# ub_espera salao MOCA
As mãos dela começam a brilhar. Você vê o ar tremer, e as lanternas se inclinarem na direção dela. O rapaz ainda está rindo, porque ainda não entendeu.
?f.jeito==='cantar'||f.canta? Então ela fecha os olhos e cantarola. São duas notas. As lanternas se endireitam.
?f.jeito==='falar'||f.conta? Então ela conta. Você lê nos lábios. *Cinquenta e oito. Cinquenta e nove.* No sessenta, sorri, triste.
— São asas — diz <<f.nome>>, em voz alta, para o salão inteiro. — Ainda estão crescendo. Doem. Alguém mais quer ver?
Ninguém fala. Então uma velha, no fundo, levanta-se com a bengala. É Oma. — Eu quero — ela diz. — Faz muito tempo que não vejo umas bonitas.
fx: A.lig(e,2); A.raiva(e,-2); f.mostrou=1; K('Você confiou nela, e ela mostrou as asas sem queimar ninguém.',4)
> Continuar olhando => ub_fim

# ub_entra salao PREF
Você está no meio do salão antes de decidir ir. O rapaz já está no chão. O pai dele, o prefeito, chama os homens. — É um *deles*! — grita alguém. — Escreva para a Ordem! — Quatro sujeitos grandes largam a cidra.
> Lutar => ub_briga ;; luta=L('salao',6,'ladrao:28:Homem_do_prefeito ladrao:26:Homem_do_prefeito ladrao:26:Homem_do_prefeito','meninaA')
> Pôr a capa de volta nos ombros dela e sair de mãos dadas => ub_sai ;; fx=A.lig(e,2);K('Você levou a sua filha embora sem brigar.',2)

# ub_briga salao MOCA
Ela luta de costas para as suas costas, com raiva, com a capa rasgada, e você percebe que as duas respirações se acertaram. Quando acaba, há seis pessoas gemendo e uma rabeca quebrada.
— Eu ia resolver — diz <<f.nome>>, ofegante. — Eu *sei* — você responde. — Eu fiquei com medo de como.
> Ir embora => ub_fim ;; fx=A.raiva(e,1)

# ub_sai estrada MOCA
Ninguém barra a porta. Vocês andam pela neve em silêncio. Na metade do caminho, você ouve um barulho atrás: é Teo, correndo, com os dois sapatos dela na mão. — Você esqueceu — diz ele. E depois: — São as asas mais legais que eu já vi. Eu já vi galinha.
> Continuar => ub_fim

# ub_fim vila OMA
ato: Décimo inverno · Depois
fx: f.baile=1
Na manhã seguinte, há onze coisas na sua porta. Um pão. Uma pedra com um bilhete feio. Um cachecol. Duas cartas pedindo que vocês vão embora. Um desenho, feito por uma criança, de uma moça com asas dançando com um palito. E um vestido velho, muito bonito, com **dois cortes bem-acabados nas costas, já com botões**.
— Era meu — diz Oma, sem olhar para você. — Ainda serve para alguém.
> Guardar tudo, até a pedra => inv11 ;; fx=f.vestido=1

~ f.general&&['sopa','voo','gente'].includes(e.fimk) :: **O General** tem uma lápide no quintal. Todo pássaro que pousa nela recebe continência.
~ f.vestido&&['sopa','voo','gente'].includes(e.fimk) :: **O vestido de Oma** foi usado em três casamentos. Num deles, os botões ficaram abertos.
`,aj);
for(const c of ['om_ensina']) LIGAR('filha',c,'inv6','u_febre');
LIGAR('filha','cv_fim','inv11','u_baile'); }
{ const o=AV('filha').CENAS.des.ops.find(o=>o.vai==='ds_junto'); o.se=e=>(e.f.esc||0)>=1; }
})(typeof window!=='undefined'?window:globalThis);
