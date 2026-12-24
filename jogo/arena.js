/* Sangue na Areia: gladiadores. A cada vitória, o preço da sua liberdade sobe. */
(function(raiz){
'use strict';
const M=raiz.M, at=M.at;
Object.assign(M.CRIATURAS,{
 novato:{nome:'Novato apavorado',ret:'soldado-07',a:[2,2,1],pv:18,def:8,mov:4,ac:[at('Espada de treino',{d:1,mais:1})]},
 rede:{nome:'Lutador de rede',ret:'gladiador-01',a:[2,3,1],pv:30,def:9,mov:4,ac:[at('Tridente',{attr:'agi',d:1,mais:3,alc:2}),at('Rede',{attr:'agi',d:0,mais:1,alc:4,ef:'paralisa',dif:9,cd:3})]},
 gladio:{nome:'Gladiadora veterana',ret:'gladiador-02',a:[3,3,1],pv:36,def:9,mov:4,ac:[at('Gládio',{d:1,mais:4})]},
 mino:{nome:'Touro de Creta',ret:'minotauro-02',a:[4,2,1],pv:62,def:9,mov:4,ac:[at('Machado de arena',{d:2,mais:3}),at('Chifrada',{d:1,mais:4,ef:'cai',dif:10,cd:2})]},
 tigre:{nome:'Imperatriz, a tigresa',ret:'tigre-03',a:[4,4,1],pv:58,def:9,mov:6,ac:[at('Garras',{attr:'agi',d:2,mais:1}),at('Bote',{attr:'agi',d:2,mais:4,ef:'cai',dif:10,cd:3})]},
 guardaAr:{nome:'Guarda da arena',ret:'guarda-05',a:[3,2,1],pv:32,def:9,mov:4,ac:[at('Cimitarra',{d:1,mais:4})]},
 besteiroAr:{nome:'Besteiro da arquibancada',ret:'soldado-03',a:[2,3,1],pv:26,def:8,mov:3,longe:1,ac:[at('Virote',{attr:'agi',d:2,mais:1,alc:9})]},
 ivoI:{nome:'Ivo',ret:'mercenario-06',a:[2,4,2],pv:46,def:10,mov:5,ac:[at('Duas facas',{attr:'agi',d:2,mais:1})]},
 zuriI:{nome:'Zuri',ret:'soldado-08',a:[2,4,2],pv:44,def:10,mov:5,ac:[at('Lança curta',{attr:'agi',d:2,mais:1,alc:2})]},
 santo:{nome:'O Santo',sub:'Quarenta e nove mortes. Nenhuma delas demorou.',ret:'cavaleiro-06',a:[4,4,3],pv:104,def:11,rd:1,mov:5,chefe:1,ac:[at('Golpe de misericórdia',{attr:'agi',d:2,mais:3}),at('Círculo de areia',{attr:'int',tipo:'marca',forma:'cruz',d:3,mais:4,alc:7,cd:3}),at('Giro da capa',{attr:'agi',d:1,mais:4,giro:1,cd:2})]},
 governador:{nome:'Governador Otávio',sub:'Dono da areia e de quem pisa nela',ret:'nobre-09',a:[3,3,4],pv:92,def:10,mov:3,mal:1,chefe:1,longe:1,ac:[at('Anéis de ouro',{attr:'int',d:2,mais:3,alc:6}),at('Soltar as feras',{attr:'int',tipo:'marca',forma:'cone',d:4,mais:2,alc:8,cd:3})]},
 ivo:{nome:'Ivo',ret:'mercenario-06',a:[2,4,2],pv:44,def:10,mov:5,ac:[at('Duas facas',{attr:'agi',d:2,mais:2})]},
 zuri:{nome:'Zuri',ret:'soldado-08',a:[2,4,2],pv:42,def:10,mov:5,ac:[at('Lança curta',{attr:'agi',d:2,mais:2,alc:2})]},
 tarek:{nome:'Mestre Tarek',ret:'barbaro-06',a:[4,2,3],pv:52,def:9,mov:3,ac:[at('Machado de pedra',{d:2,mais:3})]},
 cassia:{nome:'Cássia',ret:'mercenario-05',a:[4,3,2],pv:60,def:10,mov:4,ac:[at('Montante',{d:3,mais:2})]}});
const A={fama:(e,n)=>{ e.f.fama=Math.max(0,Math.min(10,(e.f.fama||0)+n)); e.f.preco=Math.max(300,300+e.f.fama*140-(e.f.desconto?200:0)); }, pai:(e,n)=>{ e.f.pai=(e.f.pai||0)+n; }};
raiz.CONTAR({id:'arena',nome:'Sangue na Areia',ret:'gladiador-02',capa:'arena',genero:'Arena · quanto mais você vence, mais caro fica',sub:'Venderam você para a arena de Otávia. Seu pai, que é sapateiro, está juntando dinheiro para comprar a sua liberdade. Só que cada vitória sua aumenta o preço.',pergunta:'Quem vai para a areia?',botao:'Entrar na carroça',morte:'fim_areia',ajuda:A,
 loja:{nome:'O armeiro dos porões',fala:'— Aço, sim. Conselho, não. Conselho eu parei de dar: os clientes não voltam para agradecer.'},
 medidas:e=>[['Seu preço',(e.f.preco||300)+' moedas'],['Seu pai juntou',(e.f.pai||60)+' moedas'],['Público',(e.f.fama||0)>=7?'grita o seu nome':(e.f.fama||0)>=3?'conhece você':'mal nota você']],
 relogio:e=>({tit:'As contas',txt:`Você custa ${e.f.preco||300} moedas. Seu pai tem ${e.f.pai||60}. Fama aumenta o preço.`})},`
@ CASSIA Cássia, a treinadora | mercenario-05
@ IVO Ivo | mercenario-06
@ ZURI Zuri | soldado-08
@ TAREK Mestre Tarek | barbaro-06
@ PAI Bento, seu pai | campones-03
@ GOV Governador Otávio | nobre-09
@ SANTO O Santo | cavaleiro-06
@ ESCRIBA O escriba da arena | comerciante-09
@ MED Doutora Safira | curandeiro-07
@ GUARDA Um guarda | guarda-05
$ preco O seu preço sobe a cada vitória aplaudida. Quanto mais famos{o|a}, mais caro.
$ cartas Ivo estava entregando as cartas do seu pai à administração. Recebia pão por isso.
$ mascara Ninguém nunca saiu livre. Quem vence o Santo ganha a espada de madeira, aplausos e a máscara. O campeão livre vira o próximo Santo.
$ cassia Cássia compra crianças das minas porque na arena elas duram mais. Ela também é escrava. Há dez anos espera um campeão que o povo siga.
$ pai Seu pai vendeu a loja, as ferramentas e a casa. Faltavam noventa moedas. Ele se vendeu pela diferença.
$ porta A comporta das feras abre os porões para a rua. A chave fica no pescoço do Governador.

# inicio masmorra ESCRIBA img=prisao
ato: Primeira semana · Os porões
obj: Sobreviver ao primeiro dia.
fx: f.preco=300; f.pai=60; f.fama=0
— Nome? — pergunta o escriba, sem olhar. Você diz. Ele escreve outra coisa. — Aqui você se chama *Trinta e Um*. Dentes? Bons. Cicatrizes? Poucas. — Molha a pena. — Preço de compra, cento e dez. Preço de venda, trezentos.
Há três semanas você tinha uma dívida que não era sua. O homem que devia sumiu, e o seu nome estava no papel como fiador. É assim que se faz um escravo em Otávia: com uma assinatura e uma terça-feira.
— Então, se alguém pagar trezentas moedas, eu saio? — você pergunta. O escriba ergue os olhos pela primeira vez. — Se alguém *tiver* trezentas moedas — ele responde — e quiser gastá-las com você.
Acima da sua cabeça, através de dois metros de pedra, cinquenta mil pessoas batem os pés. Cai um pouco de areia no papel. O escriba a sopra, por hábito.
> "Meu pai vai pagar." => i_pai ;; fx=f.disse=1
> Não dizer nada => i_cela
> Tentar fugir ali mesmo => [agi 11 Acrobacia] i_foge | i_foge

# i_pai masmorra ESCRIBA img=prisao
— O que ele faz? — Sapatos. — O escriba anota isso também. *Pai: sapateiro.* Há uma coluna só para isso. — Que bom — ele diz. — Quem tem família luta melhor.
> Ir para a cela => i_cela

# i_foge masmorra GUARDA img=prisao
fx: DOR(6)
Você chega até a terceira grade. É mais longe do que a maioria. O guarda que derruba você parece quase orgulhoso. *(Você perde 6 de vida.)* — Todo mundo corre no primeiro dia — ele diz, ajudando você a se levantar. — No segundo, ninguém corre. Não sei por quê.
> Ir para a cela => i_cela

# i_cela masmorra IVO img=prisao
A cela tem duas camas e um homem de chapéu emplumado. O chapéu é a única coisa limpa num raio de cem metros. — Trinta e Um! — ele festeja. — O último Trinta e Um roncava. Você ronca? — Chama-se Ivo. Está ali há onze meses, o que faz dele um ancião.
— Três regras — diz Ivo. — Um: não faça amizade. Dois: se fizer, não conte ao escriba. Três... — ele tira um naco de pão de dentro do chapéu e divide em dois. — Eu nunca lembro a três.
Pela grade, no outro lado do corredor, uma garota de uns dezesseis anos afia uma colher numa pedra. Não para nem para olhar.
> Aceitar o pão => i_ivo ;; fx=f.ivo=1
> "Regra um." Recusar => i_ivo ;; fx=f.ivo=0
> Dar a sua metade à garota => i_ivo ;; fx=f.ivo=1;f.zuri=1;K('Você deu o seu pão a Zuri no primeiro dia.',1)

# i_ivo masmorra IVO img=prisao
— Aquela é a Zuri — diz Ivo. — Não fala. Mordeu três guardas. É a favorita da Cássia, a treinadora, e ninguém entende. — Ele se deita com as mãos na nuca. — Amanhã é a estreia dos novos. Chamam de *Jogo das Facas*. São oito pessoas e quatro facas no meio da areia. Só saem quatro.
Ele espera um pouco. — Quer um conselho de graça? O povo paga pelo que aplaude. **Se aplaudirem você, você fica mais caro.** Se tem alguém lá fora juntando moeda, é bom ser chat{o|a}.
fx: P('preco')
> "E se eu for chat{o|a} demais?" => i_chato
> Dormir => estreia

# i_chato masmorra IVO img=prisao
— Aí o polegar vira para baixo — responde Ivo. — É um equilíbrio delicado. Eu chamo de *arte*.
> Dormir => estreia

# estreia arena
ato: Primeira semana · O Jogo das Facas
obj: Estar entre os quatro.
A luz dói. Depois o barulho dói. Cinquenta mil pessoas comem amendoim.
São oito, descalços, em círculo. Uma mulher que ainda usa avental. Um rapaz que chora sem fazer barulho. Um homem enorme que já está sorrindo. No centro há quatro facas fincadas na areia, e a corneta ainda não tocou.
O rapaz que chora olha para você. — Eu sou padeiro — ele diz, como se você pudesse resolver isso.
> Correr para as facas quando a corneta tocar => es_corre
> Agarrar o padeiro e a mulher e recuar juntos => es_junto ;; fx=f.junto=1;K('Você protegeu dois desconhecidos no Jogo das Facas.',3)
> Ficar parad{o|a} e deixar que os outros se matem => es_parado ;; fx=A.fama(e,-1);K('Você ficou olhando enquanto os outros se matavam.',-2)
* ar fogo luz trevas | Fazer a areia subir numa nuvem => es_junto ;; fx=f.junto=1;A.fama(e,2);K('Você escondeu os mais fracos numa nuvem de areia.',2)
. Ninguém enxerga nada. A multidão vaia, depois ri, depois se levanta para ver melhor. Dentro da nuvem, você empurra duas pessoas para trás de uma pedra e põe uma faca na mão de cada uma.

# es_corre arena
A corneta. Você é o segundo a chegar. O homem enorme é o primeiro.
> Lutar => es_fim ;; luta=L('arena',1,'novato:22:Homem_que_sorri novato:14 novato:12') ;; fx=A.fama(e,1)

# es_junto arena
Vocês três formam uma coisa pequena, de costas umas para as outras. Ninguém nunca tinha visto isso no Jogo das Facas. A plateia não sabe se é permitido.
O homem enorme também não sabe. Resolve descobrir.
> Lutar => es_fim ;; luta=L('arena',1,'novato:22:Homem_que_sorri novato:14') ;; fx=A.fama(e,1)

# es_parado arena
Funciona. Em dois minutos, há quatro corpos na areia, e você não encostou em ninguém. A plateia vaia por educação. Um pedaço de melancia acerta o seu ombro.
Um dos corpos é o do padeiro. Ele tinha corrido na sua direção.
> Sair => ap1

# es_fim arena
?f.junto? Quando a poeira baixa, há cinco pessoas de pé, e não quatro. O padeiro e a mulher de avental seguram a sua roupa, um de cada lado. O juiz da arena consulta o livro. Não há nada escrito sobre cinco.
?f.junto? Em cima, no camarote de cortinas vermelhas, um homem gordo cheio de anéis acha graça. Mostra a mão aberta: **cinco**.
?!f.junto? A corneta toca de novo. Você está com sangue até o cotovelo e não sabe de quem é. Alguém grita o seu número. — *Trinta e Um!* — É uma criança, em cima dos ombros do pai.
> Sair => ap1

# ap1 masmorra CASSIA img=arena
ato: Primeira semana · O pátio de treino
obj: Conhecer quem manda.
Ela tem dois metros e uma cicatriz para cada um deles. Cássia anda em volta de você como quem escolhe um cavalo. — Você luta para sobreviver — ela diz. — Qualquer cachorro faz isso. Eu preciso de gente que lute para ser *vista*.
— E se eu não quiser ser vist{o|a}? — O pátio inteiro para de treinar.
Cássia sorri com um canto da boca. — Então você tem alguém lá fora — ela conclui. — Que pena.
> "Tenho." => ap1_b ;; fx=f.cassia=1
> "Não é da sua conta." => ap1_b
> Pedir que ela ensine você => ap1_b ;; fx=f.cassia=1;e.h.fio+=1

# ap1_b masmorra TAREK img=arena
Quem ensina mesmo é o velho Tarek. Tem um olho só e setenta anos, o que é impossível naquele lugar. — Aprenda a cair — ele diz. — O povo gosta de quem cai e levanta. **Mas, se cair feio, ninguém paga para ver de novo.** — Ele pisca o único olho. — Duas quedas diferentes. Escolha qual quer treinar.
> A queda bonita: para o povo gostar => carta1 ;; fx=f.queda='bela';A.fama(e,1)
> A queda feia: para o preço não subir => carta1 ;; fx=f.queda='feia'
> "Como o senhor viveu tanto?" => ap1_c

# ap1_c masmorra TAREK img=arena
— Eu nunca ganhei nada importante — responde Tarek. — Fui o segundo em tudo. Quarenta anos sendo o segundo. — Olha para um retrato pintado na parede, um homem de máscara lisa e dourada. — Os primeiros já viraram areia.
> Treinar a queda bonita => carta1 ;; fx=f.queda='bela';A.fama(e,1)
> Treinar a queda feia => carta1 ;; fx=f.queda='feia'

# carta1 masmorra PAI nivel img=prisao
ato: Segunda semana · Uma carta
obj: Ler a carta do seu pai.
fx: DORME(1); A.pai(e,70)
A letra é torta. Ele aprendeu a escrever com você, na mesma cartilha, na mesa da oficina.
*"Filh{o|a}, aqui está tudo bem. Vendi a mula. Ela nunca gostou de mim. Já tenho **cento e trinta**. Fui aí te ver no dia das facas. Paguei o lugar mais alto. Você estava muito longe, mas eu conheci pelo jeito de andar. Não olhei a parte ruim. Uma moça do meu lado contou.*
*O homem do guichê disse que você custa <<f.preco>>. Falei com ele que estava errado, que eram trezentos. Ele disse que você foi muito aplaudid{o|a}. **Filh{o|a}, eu sei que é feio pedir. Não dá para lutar um pouquinho pior?** — Bento."*
Ivo lê por cima do seu ombro e, pela primeira vez, não faz piada.
> Responder: "Vou tentar." => c1_resp ;; fx=f.promessa=1
> Responder: "Pare de juntar, pai. Guarde o seu dinheiro." => c1_resp ;; fx=f.parar=1
> Rasgar a carta para não pensar nisso => c1_resp ;; fx=f.rasgou=1

# c1_resp masmorra IVO img=prisao
— Eu entrego para você — oferece Ivo, estendendo a mão para a resposta. — Conheço o menino da água. — Dobra o papel com muito cuidado, em quatro, e o guarda no chapéu. — Que sorte — ele diz. — Ter alguém tão teimoso.
> "Quem você tem lá fora, Ivo?" => c1_ivo
> Dormir => dupla

# c1_ivo masmorra IVO img=prisao
fx: f.ivo=(f.ivo||0)+1
— Uma plateia enorme — ele responde, abrindo os braços. Depois os braços descem. — Eu vendi o meu irmão mais novo para pagar uma dívida de jogo — diz Ivo, no mesmo tom. — Depois perdi de novo. Não havia mais irmão, então vendi a mim mesmo. — Ajeita o chapéu. — É uma história engraçada, se você conta rápido.
> Não rir => dupla ;; fx=f.ivo=(f.ivo||0)+1
> Rir => dupla

# dupla arena IVO
ato: Terceira semana · A luta em dupla
obj: Vencer com Ivo, do jeito que você escolher.
Do outro lado há um lutador de rede e uma veterana de gládio. Ela tem trinta vitórias e um cansaço que se vê daqui.
— Bonito ou feio? — pergunta Ivo, girando as facas. — Preciso saber, para escolher a cara.
> Dar um espetáculo => du_bela ;; fx=A.fama(e,3)
> Lutar de um jeito chato e seguro => du_feia ;; fx=A.fama(e,-1)
> Combinar com os adversários, em voz baixa: ninguém morre => [int 9 Carismático] du_trato | du_bela

# du_bela arena IVO
Você gira, salta, deixa a rede passar a um dedo do rosto. Cinquenta mil pessoas respiram junto com você. É como estar bêbad{o|a}. **É muito, muito bom, e isso assusta você mais do que a rede.**
> Lutar => du_fim ;; luta=L('arena',3,'rede:28 gladio:32','ivo')

# du_feia arena IVO
Vocês tropeçam. Ivo cai de propósito em cima do próprio chapéu. A plateia começa a conversar sobre outras coisas. Alguém pede mais amendoim.
> Lutar => du_fim ;; luta=L('arena',3,'rede:26 gladio:28','ivo')

# du_trato arena IVO
fx: f.trato=1; K('Você combinou uma luta em que ninguém morreu.',3)
— Você bate no escudo, eu caio no terceiro — sussurra a veterana. — Meu joelho já está ruim mesmo. — É a melhor luta do mês. Tem sangue de galinha, um grito terrível e um desmaio.
O Governador inclina a cabeça para o lado. Não é bobo. Sussurra alguma coisa ao escriba.
> Agradecer ao público => du_poleg ;; fx=A.fama(e,1)

# du_fim arena GOV
A veterana está de joelhos. O elmo caiu. Tem cabelo grisalho e um dente lascado. — Rápido, por favor — ela pede. — Do lado esquerdo.
A plateia grita. O Governador estende o braço para fora do camarote, com o polegar na horizontal, e olha para **você**. Quer saber o que o povo quer, e o povo quer saber o que você quer.
> Erguer a mão dela e gritar "Trinta vitórias!" => [int 9 Carismático] du_salva | du_baixo
> Matá-la, como mandam => du_mata ;; fx=A.fama(e,2);K('Você matou uma mulher ajoelhada porque o polegar mandou.',-4)
> Largar a arma => du_baixo

# du_salva arena GOV
fx: A.fama(e,2); f.vet=1; K('Você convenceu cinquenta mil pessoas a poupar uma veterana.',3)
*— Trin-ta! Trin-ta!* — O número pega fogo na arquibancada. O Governador detesta e adora aquilo ao mesmo tempo. O polegar sobe.
Ela se levanta apoiada no seu ombro. — Você acabou de ficar muito car{o|a} — diz no seu ouvido.
> Sair => du_poleg

# du_baixo arena GOV
O polegar desce. Se não for você, vai ser outro. Um homem de máscara dourada entra na areia sem pressa. É a primeira vez que você vê **o Santo**.
Ele se ajoelha ao lado da veterana. Diz alguma coisa. Ela ri. **Ri de verdade.** E então acaba, tão depressa que ela não teve tempo de parar de sorrir.
> Sair => du_poleg ;; fx=f.viuSanto=1

# du_mata arena
Do lado esquerdo. É rápido. A plateia grita o seu número, e você levanta o braço. Só depois percebe que levantou.
> Sair => du_poleg

# du_poleg masmorra ZURI img=prisao
Nos porões, a garota da colher está esperando. É a primeira vez que você ouve a voz dela. — Você podia ter terminado em três golpes — diz Zuri. — Esperou sete. Por quê?
> "Para parecer difícil." => zu_1 ;; fx=f.zuri=(f.zuri||0)+1
> "Porque eu não queria terminar." => zu_1 ;; fx=f.zuri=(f.zuri||0)+2
> "Você conta os golpes?" => zu_1 ;; fx=f.zuri=(f.zuri||0)+1

# zu_1 masmorra ZURI img=prisao
Ela pensa. — Eu vim das minas — diz. — Lá embaixo a gente conta tudo. Degraus, baldes, quem não voltou. — Afia a colher mais duas vezes. — A Cássia me comprou com nove anos. Disse que aqui eu ia ver o sol. É verdade. Vejo toda quinta.
> Sentar-se com ela => med ;; fx=f.zuri=(f.zuri||0)+1
> Voltar para a cela => med

# med lab MED nivel loja
ato: Quarta semana · Os porões
obj: Usar bem os dias entre as lutas.
fx: DORME(1); A.pai(e,60); f.d4=1
sempre: if(!f.m4){ f.m4=1; e.horas=4; }
A Doutora Safira costura gladiadores como quem remenda meias. — Fique longe da areia por uma semana — ela manda. — Vão dizer que você pode lutar em três dias.
O Governador marcou a sua próxima luta para o aniversário dele. Contra uma fera.
?e.horas>0? Você tem tempo para **<<e.horas===1?'mais uma coisa':e.horas+' coisas'>>**.
> Treinar com Tarek => me_tarek ;; uma ;; custa
> Descer às jaulas para ver a fera => me_fera ;; uma ;; custa
> Perguntar o que acontece com quem ganha a liberdade => me_livre ;; uma ;; custa
> Ensinar Zuri a ler => me_zuri ;; uma ;; custa
> Trabalhar na cozinha por algumas moedas => me_cozinha ;; uma ;; custa
> Jogar dados com os guardas => me_dados ;; uma ;; custa
> Ir para a luta => fera ;; se=e.horas<=0

# me_tarek masmorra TAREK img=arena
fx: e.h.fio+=2; f.tarek=1
Ele bate em você com uma vara até você parar de olhar para a vara. — Olhe para o ombro — ensina. — A mão mente. O ombro não sabe mentir. *(Seus ataques com arma causam +2 de dano.)*
No descanso, Tarek mostra um saquinho de couro. Está cheio de dentes. — São meus — explica. — Cada um tem uma história. Quer ouvir uma?
> Ouvir => med ;; fx=f.tarek=2
> "Outro dia." => med

# me_fera masmorra GUARDA img=masmorra
fx: f.viuFera=1
A tigresa se chama Imperatriz. Está deitada, com a cabeça nas patas. Tem uma pata inchada e um osso atravessado no céu da boca. **Não come há seis dias.** — Assim ela luta com mais vontade — explica o guarda.
Ela olha para você sem interesse nenhum. Você conhece aquele jeito. Vê todos os dias, no refeitório.
> Enfiar o braço na jaula e tirar o osso => [agi 9 Companheiro Animal,Ladinagem] me_osso | me_morde
> Dar a ela a sua ração => med ;; fx=f.amiga=1;K('Você alimentou a tigresa que ia enfrentar.',1)
> Anotar que ela manca da pata esquerda => med ;; fx=f.manca=1
* animal cura | Acalmá-la e curar a pata => med ;; fx=f.amiga=2;K('Você curou a tigresa.',2)
. Ela deixa. Encosta a testa na grade, do tamanho de um escudo, e solta o ar com força. Fica assim. O guarda conta aos outros, e ninguém acredita.

# me_osso masmorra GUARDA img=masmorra
fx: f.amiga=2; K('Você tirou o osso da boca da tigresa.',2)
Ela poderia arrancar o seu braço no ombro. Fecha a boca bem devagar, com o seu pulso dentro. E a abre de novo. O osso está na sua mão.
— Você é {doido|doida} — diz o guarda, com respeito.
> Voltar => med

# me_morde masmorra GUARDA img=masmorra
fx: DOR(8); f.amiga=1
Ela fecha a boca. *(Você perde 8 de vida.)* Solta logo, espantada, como se também tivesse se machucado. O osso caiu.
> Voltar => med

# me_livre biblioteca ESCRIBA
fx: f.livro=1
— Quem ganha a espada de madeira sai pela porta norte — responde o escriba. — Com festa. — Você pede para ver o livro das saídas. Ele acha graça e mostra.
São quarenta e nove nomes em sessenta anos. Ao lado de cada um está escrito *livre*. Você procura o que veio depois: um endereço, uma carta, uma dívida. **Não há nada.** Quarenta e nove pessoas saíram por uma porta e nunca mais compraram um pão.
— Devem ter ido para longe — diz o escriba. É a primeira vez que você o vê fechar um livro depressa.
> Voltar => med

# me_zuri masmorra ZURI img=prisao
fx: f.zuri=(f.zuri||0)+2; f.ler=1; K('Você ensinou Zuri a ler.',2)
Você usa a única coisa que tem: as cartas do seu pai. Ela aprende depressa, com raiva das letras. A primeira frase que lê sozinha é: *"A mula nunca gostou de mim."*
Zuri ri. É um som enferrujado, e ela tapa a boca, assustada. — Ele é sempre assim? — pergunta. — Sempre — você responde. Ela lê a frase de novo. E de novo.
> Voltar => med

# me_cozinha masmorra PAI img=taverna
fx: A.pai(e,40)
Você descasca batatas por três dias. São quarenta moedas. Manda-as para o seu pai pelo menino da água, embrulhadas num pano, sem bilhete.
A resposta vem no dia seguinte, pelo mesmo menino. É o pano, lavado e passado. Dentro há um par de palmilhas novas. *"Seu pé esquerdo sempre foi maior"*, diz o papel.
> Voltar => med ;; fx=f.palmilha=1

# me_dados masmorra GUARDA img=prisao
Os guardas jogam mal e bebem bem.
> Jogar limpo => [int 8 Genialidade,Sentidos Aguçados] me_ganha | me_perde
> Trapacear => [agi 9 Ladinagem] me_ganha | me_pego

# me_ganha masmorra GUARDA img=prisao
fx: G(60); f.guardas=1
São sessenta moedas e uma informação. — O Santo não dorme aqui embaixo — conta um deles, já enrolando a língua. — Dorme lá em cima, num quarto trancado *por fora*. — O outro lhe dá uma cotovelada.
> Voltar => med

# me_perde masmorra GUARDA img=prisao
fx: e.h.moedas=Math.max(0,e.h.moedas-20)
Você perde vinte moedas e ganha a simpatia deles. Naquele lugar, é um bom negócio.
> Voltar => med ;; fx=f.guardas=1

# me_pego masmorra GUARDA img=prisao
fx: DOR(10)
— Ah, não — diz o guarda, quase triste. *(Você perde 10 de vida.)*
> Voltar => med

# fera arena GOV
ato: Quinta semana · O aniversário
obj: Sobreviver à Imperatriz.
O Governador faz sessenta anos. Há bolo na arquibancada. A grade sobe.
?f.amiga===2? Ela sai mancando menos. Para no meio da areia. Fareja. **Reconhece você.** Deita-se de lado, no sol, e boceja para cinquenta mil pessoas.
?f.amiga===2? O silêncio é horrível. No camarote, um homem com chantilly no bigode não está achando graça. Os guardas da grade erguem as lanças para cutucá-la.
?f.amiga!==2? Ela sai como quem foi atirada. Seis dias de fome.
> Lutar => fe_vence ;; se=f.amiga!==2 ;; luta=L('arena',4,'tigre:'+(f.manca||f.amiga?50:62)) ;; fx=A.fama(e,2)
> Deitar-se ao lado dela => fe_deita ;; se=f.amiga===2
> Atacá-la, já que é o que eles querem => fe_trai ;; se=f.amiga===2 ;; fx=A.fama(e,1);K('Você matou a tigresa que confiava em você.',-5)

# fe_deita arena GOV
fx: A.fama(e,4); f.tigreViva=1; K('Você se deitou ao lado da tigresa em vez de lutar.',3)
A sua cabeça encosta nas costelas dela. Você ouve o coração, enorme e lento. Por um tempo, ninguém no mundo faz barulho.
Então uma criança bate palmas. Só ela. Depois a mãe. Depois um lado inteiro da arena, de pé. **Nunca aplaudiram tanto.**
O Governador aplaude também, com três dedos. Você acabou de fazer uma coisa que ele não tinha mandado, e o povo gostou. Ele nunca vai perdoar isso.
> Sair => fe_carta

# fe_trai arena
Ela só entende no último instante. Tenta lamber a sua mão.
A plateia está satisfeita. Alguém joga uma fatia de bolo.
> Sair => fe_carta

# fe_vence arena
Quando ela cai, você põe a mão no pescoço dela, para ela não ficar sozinha. As costelas sobem e descem mais algumas vezes. Os aplausos parecem vir de muito longe, como chuva em outra casa.
> Sair => fe_carta

# fe_carta masmorra PAI nivel img=prisao
ato: Sexta semana · Outra carta
obj: Descobrir por que as cartas estão estranhas.
fx: DORME(1); A.pai(e,130)
*"Filh{o|a}, boas notícias. Vendi as máquinas de costura. Dá para fazer sapato na mão, como o meu pai fazia. Já são **<<f.pai>>**.*
*Agora você custa <<f.preco>>. Tudo bem. A gente chega lá. Não recebi a sua resposta, nem a de antes. O homem do guichê sabia que eu tinha vendido a mula. **Eu não contei isso para ninguém além de você.**"*
Você lê a última frase de novo. Ivo está muito ocupado escovando o chapéu.
> "Ivo. Onde estão as minhas cartas?" => iv_conf ;; fx=P('cartas')
> Fingir que não percebeu e segui-lo => iv_segue ;; fx=P('cartas')
> Mandar a próxima por outra pessoa e não dizer nada => iv_cala

# iv_cala masmorra ZURI img=prisao
Zuri leva a carta. Conhece um cano. — O seu amigo de chapéu conversa com o escriba às terças — ela diz. — Eu contei. — E, vendo o seu rosto: — Você já sabia.
fx: P('cartas'); f.ivoCala=1
> Guardar isso => queda

# iv_conf masmorra IVO img=prisao
A escova para. — No escritório — responde Ivo. Não tenta mentir. Você quase preferia que ele tentasse. — Eles leem todas. Sabem quanto o seu pai tem, até a última moeda. **O seu preço nunca sobe por causa do povo.** Sobe porque ele chegou perto.
Ele tira o chapéu. O forro está cheio de migalhas. — Um pão a mais por carta — diz. — Eu queria poder contar rápido, para ficar engraçado.
> Bater nele => iv_bate ;; fx=f.ivo=(f.ivo||0)-1;K('Você bateu em Ivo até cansar.',-1)
> "Então agora você vai contar a eles o que *eu* mandar." => iv_duplo ;; fx=f.ivoDuplo=1;f.ivo=(f.ivo||0)+2;K('Você perdoou Ivo e o trouxe para o seu lado.',3)
> "Saia da minha cela." => iv_fora ;; fx=f.ivo=-2

# iv_segue masmorra ESCRIBA img=biblioteca
Ele vai até o escritório do escriba, na ponta dos pés. Pela fresta, você vê as suas cartas numa pasta. Nela está escrito, com letra bonita: *Trinta e Um. Pai: sapateiro. **Limite estimado: 900.***
Há centenas de pastas. Cada uma tem um número, um parente e um limite.
fx: f.pasta=1
> Roubar a pasta => [agi 9 Ladinagem,Furtividade] iv_rouba | iv_visto
> Esperar Ivo na cela => iv_conf

# iv_rouba masmorra ZURI img=biblioteca
fx: f.pastas=1; K('Você roubou os registros da arena.',1)
Você leva a sua e, já que está ali, mais trinta. <<v.me_zuri?'Zuri as lê':'Você as lê'>> para os donos, à noite, através das grades. *"Mãe: lavadeira. Limite estimado: 200."* O silêncio de um corredor inteiro escutando é uma coisa sólida.
> Esperar Ivo na cela => iv_conf

# iv_visto masmorra GUARDA img=prisao
fx: DOR(8)
Dão em você dez varadas, sem raiva. *(Você perde 8 de vida.)* Ivo assiste. Na décima, ele está chorando. Não é engraçado de jeito nenhum.
> Voltar para a cela => iv_conf

# iv_bate masmorra IVO img=prisao
Ele não levanta as mãos. Quando você cansa, Ivo procura um dente no chão, acha e o oferece a você na palma da mão. — Para o Tarek — diz. — Ele gosta de boas histórias.
> Sentar-se no chão também => queda

# iv_duplo masmorra IVO img=prisao
Ele olha para você como se falasse outra língua. — Você ainda quer que eu fique *aqui*? — pergunta. — Você ronca menos do que o outro — você responde.
Naquela terça, o escriba fica sabendo que o sapateiro quebrou a mão e que não tem mais do que oitenta moedas. O seu preço cai na quarta-feira.
fx: f.preco=Math.max(300,f.preco-200); f.desconto=1
> Continuar => queda

# iv_fora masmorra IVO img=prisao
Ele recolhe a coberta. — Regra três — diz Ivo, da porta. — Lembrei. É *não confie em ninguém de chapéu*. — Dorme no corredor a partir daquele dia. O pão da metade continua aparecendo no seu travesseiro.
> Continuar => queda

# queda arena CASSIA virada
ato: Sétima semana · Ao meio-dia
obj: Decidir o que fazer com quem não sabe lutar.
Ao meio-dia, quando faz calor demais para lutas boas, soltam os condenados. São doze, amarrados dois a dois. Um falsificador. Uma mulher que roubou remédio. Um garoto de treze anos que gritou alguma coisa na rua.
— Desta vez o Governador quer que seja {um campeão|uma campeã} — diz Cássia, sem olhar para você. Dá-lhe uma espada. — São doze. Leva uns cinco minutos. É só não olhar nos olhos.
— Você já fez isso? — Cássia demora para responder. — Eu fui a melhor de todas ao meio-dia — ela diz.
> Fazer o que mandam => qu_mata ;; fx=A.fama(e,1);K('Você executou doze pessoas amarradas.',-9)
> Cortar as cordas deles => qu_corta ;; fx=A.fama(e,2);K('Você cortou as cordas dos condenados na frente do Governador.',5)
> Fincar a espada na areia e se sentar => qu_senta ;; fx=f.sentou=1;K('Você se recusou a ser carrasc'+(e.h.g==='f'?'a':'o')+' ao meio-dia.',3)
> Pedir ao povo que escolha a pena => [int 10 Carismático] qu_povo | qu_senta

# qu_mata arena
São cinco minutos. O garoto era o décimo. Perguntou se já podia abrir os olhos.
À noite, no refeitório, as pessoas deixam um espaço em volta do seu prato. Zuri senta-se longe. Está contando alguma coisa nos dedos e chega a doze.
fx: f.zuri=-3
> Comer => cas

# qu_corta arena GOV
Eles não correm. Não sabem para onde. Você está com doze pessoas atrás de você e uma espada na frente, e a grade do outro lado começa a subir.
— Já que {o campeão|a campeã} tem tanta pena — anuncia o Governador, enxugando o rosto —, que os defenda.
> Lutar por eles => qu_vence ;; luta=L('arena',5,'mino:58 gladio:30',f.zuri>=2?'zuri':'')

# qu_vence arena GOV
fx: A.fama(e,2); f.doze=1; K('Você salvou os doze condenados.',4)
?f.zuri>=2? Zuri pulou a grade no meio da luta. Ninguém mandou. Está ao seu lado com uma lança que não era dela, ofegante, muito surpresa consigo mesma.
Os doze estão vivos. O povo está de pé. **Não gritam por sangue. Gritam por vocês.** O Governador conta as cabeças na arquibancada, devagar, como quem conta soldados do outro lado de um campo.
> Sair => cas

# qu_senta arena SANTO
Silêncio. Vaias. Um sapato. O Governador não se irrita. Só ergue dois dedos, e o homem de máscara dourada entra na areia.
O Santo vai de um em um. A cada um, inclina-se e diz alguma coisa no ouvido. Alguns choram, alguns sorriem. **Nenhum sente medo no final.** Quando chega ao garoto, põe a mão enluvada sobre os olhos dele.
Ao passar por você, para. A voz, atrás do metal, é rouca. — Você se recusou — diz o Santo. — Bom. Eu também me recusei, na primeira vez.
> Ficar sentad{o|a} na areia vazia => cas ;; fx=f.viuSanto=1;f.falouSanto=1

# qu_povo arena GOV
fx: A.fama(e,2); f.doze=1; K('Você fez o povo perdoar os condenados.',5)
— Este roubou *remédio*! — você grita, e ergue o braço da mulher. — Quem aqui nunca teve um filho doente? — Cinquenta mil pessoas pensam em alguém. — Este *gritou na rua*! O que ele gritou? — O garoto, apavorado, repete: — **"Está caro o pão."**
A gargalhada sacode as colunas. Depois não é mais uma gargalhada. — *Está! Está!* — O Governador faz o polegar subir porque, se não fizesse, subiria sozinho.
> Sair => cas

# cas masmorra CASSIA nivel virada img=arena
ato: Sétima semana · Noite
obj: Ouvir a proposta de Cássia.
fx: DORME(1); P('cassia','mascara')
Cássia manda os guardas saírem. Senta-se no chão do pátio e, de repente, parece ter a idade que tem.
— Eu ganhei a espada de madeira — ela diz. — Há dezenove anos. Matei o Santo na frente de todo mundo. Teve festa, flores. Me levaram pela porta norte. — Levanta a manga. No ombro há uma marca de ferro, redonda e velha. — Atrás da porta norte tem outra porta. Lá dentro puseram na minha mão **a máscara dele**. Ainda estava quente.
— O campeão livre vira o Santo. Sempre foi assim. O Santo mata quem mandam, até alguém matar o Santo. — Ela olha para a areia. — Eu disse não. Quebraram as minhas mãos e me deram um chicote no lugar. O que está lá em cima agora disse sim.
> "Por que compra crianças?" => cs_criancas
> "Por que está me contando isso?" => cs_plano

# cs_criancas masmorra CASSIA img=arena
— Porque nas minas elas duram dois anos — responde Cássia. — Aqui eu consigo fazer durarem dez. — Diz isso como quem já fez essa conta muitas vezes, à noite, e nunca gostou do resultado. — A Zuri acha que eu a escolhi porque era forte. Ela estava em cima de uma pilha. **Era a que ainda se mexia.**
> "Por que está me contando isso?" => cs_plano

# cs_plano masmorra CASSIA img=arena
— Há dez anos eu espero — ela diz. — Tenho duzentos lutadores que sabem matar. Tenho armas. Sei onde fica a chave da comporta: no pescoço do Governador. **O que eu não tenho é o povo.** Se cinquenta mil pessoas descerem da arquibancada contra nós, acabou. Se descerem *com* a gente, também acabou, mas para eles.
Ela põe a mão no seu ombro. Pesa como uma sentença. — Eu preciso de alguém que eles amem. Fique famos{o|a}. Fique car{o|a}. Fique impossível de comprar. E, na luta do Santo, em vez de matá-lo... tire a máscara dele.
Seu pai vendeu as máquinas de costura.
fx: P('porta')
> "Eu topo." => cs_fim ;; fx=f.via='revolta';K('Você se juntou à revolta de Cássia.',2)
> "Meu pai está quase conseguindo. Eu só quero ir para casa." => cs_fim ;; fx=f.via='casa'
> "Quanto o Governador pagaria para saber disso?" => cs_fim ;; fx=f.via='trai'
> "Preciso pensar." => cs_fim

# cs_fim masmorra CASSIA img=arena
?f.via==='revolta'? — Então aprenda a cair bonito — ela diz.
?f.via==='casa'? Ela não discute. — Eu também queria ir para casa — responde. — Já não lembro onde era. — Levanta-se, com um joelho que estala. — Se mudar de ideia, bata duas vezes na grade.
?f.via==='trai'? Você só pensou. Não disse em voz alta. Mas Cássia olha para o seu rosto por um instante a mais, como olhou para tantos.
?!f.via? — Pense depressa — ela diz. — A luta do Santo é daqui a duas semanas.
> Voltar para a cela => semana8

# semana8 masmorra IVO nivel loja img=prisao
ato: Oitava semana · Antes do Santo
obj: Preparar a última luta.
fx: DORME(1); A.pai(e,90)
sempre: if(!f.s8){ f.s8=1; e.horas=4; }
Faltam poucos dias. Já vendem bonequinhos seus na porta, com o número nas costas.
?f.pai>=f.preco? No quadro do guichê, o seu preço é **<<f.preco>>**. Seu pai tem **<<f.pai>>**. Você faz a conta três vezes, sem conseguir respirar. **Dá.**
?f.pai<f.preco? No quadro do guichê, o seu preço é **<<f.preco>>**. Seu pai tem **<<f.pai>>**. É como correr atrás de uma carroça.
?e.horas>0? Você tem tempo para **<<e.horas===1?'mais uma coisa':e.horas+' coisas'>>**.
> Ver o seu pai através da grade, no dia de visita => s8_pai ;; uma ;; custa
> Perder uma luta de propósito, de um jeito vergonhoso => s8_perde ;; uma ;; custa ;; nota=O seu preço cai
> Dar uma luta que ninguém vai esquecer => s8_brilha ;; uma ;; custa ;; nota=O povo vai amar você
> Subir ao quarto trancado do Santo => s8_santo ;; uma ;; custa
> Falar com os lutadores, cela por cela => s8_celas ;; uma ;; custa
> Contar o plano de Cássia ao Governador => s8_trai ;; uma ;; custa ;; nota=+300 moedas ;; se=!f.traiu
> Esperar o dia => vespera ;; se=e.horas<=0

# s8_pai masmorra PAI img=prisao
fx: f.viuPai=1
Ele ficou menor. Está com o paletó dos domingos, que agora sobra nos ombros. Passa os dedos pela grade e segura os seus.
— Você está mais magr{o|a} — vocês dois dizem ao mesmo tempo.
Bento fala da mula. Fala do vizinho. Não fala do dinheiro. As mãos dele estão cheias de cortes, porque está costurando sem máquina e já não enxerga bem. — Sabe o que eu estava pensando? — ele diz. — Quando você era pequen{o|a}, tinha medo do escuro. E ia dormir na oficina, embaixo da minha mesa, com o barulho do martelo. — Os olhos dele estão úmidos. — **Eu nunca parei de martelar enquanto você não dormia.**
> "Pai, tem gente aqui que não tem ninguém juntando dinheiro." => sp_gente ;; fx=f.contouPai=1
> "Quanto falta, pai?" => sp_falta
> "Vá para casa. Me esqueça." => sp_esquece

# sp_gente masmorra PAI img=prisao
Você conta. A colher de Zuri. <<v.iv_bate?'O dente de Ivo. ':'O chapéu de Ivo. '>>Os doze. Ele ouve com a cabeça inclinada, como ouvia um sapato que rangia.
— Quando um sapato aperta — diz Bento —, não adianta trocar de pé. — Coça o queixo. — Faz o que você tiver que fazer, filh{o|a}. Mas eu vou continuar juntando. É o meu jeito de martelar.
> Voltar => semana8 ;; fx=K('Você contou a verdade ao seu pai.',1)

# sp_falta masmorra PAI img=prisao
Ele olha para o lado. Nunca soube mentir. — Pouco — responde. — Falta pouco. Tenho uma ideia para o resto. — Que ideia? — É uma surpresa — diz o seu pai, e sorri depressa demais.
> Voltar => semana8 ;; fx=f.ideiaPai=1

# sp_esquece masmorra PAI img=prisao
— Está bem — ele diz, educado, como diria a um freguês que pede uma coisa absurda. E continua segurando os seus dedos até o guarda bater na grade.
> Voltar => semana8

# s8_perde arena
fx: A.fama(e,-4); f.vergonha=1; if(f.desconto) f.preco=Math.max(300,f.preco-200)
Você tropeça na própria espada. Perde as calças. Foge de um anão com uma frigideira. A arquibancada ri até ter dor de barriga, e depois começa a ir embora mais cedo.
A criança do bonequinho, a da grade do banho, está na primeira fila, muito séria. Tira o bonequinho do bolso, olha e o deixa no banco.
> Sair, com areia na boca => semana8

# s8_brilha arena
Quatro contra um. Você pediu. Cássia, na grade, segura as barras com as duas mãos.
> Lutar => s8_brilhou ;; luta=L('arena',6,'rede:28 gladio:30 novato:22:Condenado') ;; fx=A.fama(e,3)

# s8_brilhou arena
Quando acaba, você não ergue a espada. Ergue o adversário caído. Depois outro. Ficam os quatro em pé, de mãos dadas, no meio da areia, e o povo não sabe para qual gritar. **Grita para todos.**
> Sair => semana8 ;; fx=K('Você ensinou o povo a aplaudir quem levanta o outro.',2)

# s8_santo salao SANTO
fx: f.viuSanto=1; f.falouSanto=2; P('mascara')
?f.guardas? Os guardas dos dados olham para o outro lado.
O quarto é bonito: tapetes, frutas, um espelho coberto por um lençol. A tranca é do lado de fora. O homem está sentado na cama, sem máscara, e isso é o pior: tem a cara marcada no contorno dela, uma linha funda, como se a pele tivesse crescido em volta.
— Quarenta e nove — ele diz. — Eu me chamava Elias. Aceitei porque, se fosse outro, ia ser com crueldade. — Mostra um caderno. — Eu pergunto o nome de cada um. Pergunto do que gostam. É por isso que eles riem no fim. **Eu prometo que vou lembrar.**
— Você quer sair daqui? — O Santo olha para a janela por muito tempo. — Eu quero que alguém melhor do que eu ponha fogo nesta máscara — ele responde. — Mas nunca aparece ninguém. Só aparece gente que sabe lutar.
> "E se eu tirar a máscara de você, na frente de todos?" => ss_sim ;; fx=f.santoSabe=1
> "Eu vou matar você na quinta-feira." => ss_nao

# ss_sim salao SANTO
Ele leva a mão ao rosto, à linha funda. — Eles iam ver — diz. — Iam ver que eu sou o ferreiro da rua de baixo. — Levanta-se, senta-se de novo. — Me dê motivo na hora. Eu vou ter medo. Vou lutar de verdade, porque o corpo não sabe fazer outra coisa. **Mas, se você me derrubar, eu não vou segurar a máscara.**
> Voltar => semana8

# ss_nao salao SANTO
— Tomara — ele responde, com sinceridade. Oferece uma pera. — Como você se chama? Do que você gosta? — E abre o caderno numa página em branco.
> Dizer o seu nome => semana8
> Fechar o caderno dele => semana8

# s8_celas masmorra ZURI img=prisao
fx: f.celas=1; K('Você falou com cada lutador, cela por cela.',1)
São duzentas celas. Você não faz discurso. Pergunta o nome e o que faziam antes. Quase ninguém ouvia isso há anos. Pedreiro. Parteira. Contador. Professor de dança.
?f.pastas? Você devolve a cada um a sua pasta. *Limite estimado.* As mãos se fecham no papel.
?v.me_zuri? Zuri anda atrás de você, escrevendo os nomes na parede do corredor. No fim da noite, são duzentos. — Com letra é diferente de número — ela diz. — Com letra, dá para sentir falta.
?!v.me_zuri? Zuri anda atrás de você e manda você escrever os nomes na parede do corredor. No fim da noite, são duzentos. — Com letra é diferente de número — ela diz. — Com letra, dá para sentir falta.
> Voltar => semana8

# s8_trai salao GOV
O Governador recebe você na banheira. Ouve tudo com os olhos fechados. — A Cássia — ele suspira. — Eu gostava tanto dela. — Tira um anel do dedo molhado e o joga para você. — E a menina da colher também, suponho. E o do chapéu.
fx: f.traiu=1; G(300); K('Você entregou a revolta de Cássia ao Governador.',-10)
> Aceitar o anel => semana8
> Voltar atrás: "Eu menti. Queria ver se o senhor acreditava." => [int 10 Carismático] st_volta | semana8

# st_volta salao GOV
fx: f.traiu=0; e.h.moedas=Math.max(0,e.h.moedas-300); K('Você desmentiu a própria traição.',5)
Ele abre um olho. Depois ri tanto que a água transborda. — Que atrevimento! — E pede o anel de volta.
> Voltar, tremendo => semana8

# vespera masmorra ESCRIBA virada img=prisao
ato: Oitava semana · Véspera
obj: Receber a notícia do guichê.
O escriba aparece na grade ao anoitecer. Traz uma lanterna e uma cara que você nunca viu nele: vergonha.
?f.pai>=f.preco&&!f.traiu? — Pagaram — ele diz. — Está tudo aqui. **<<f.preco>>** moedas, em moeda miúda. Levei a tarde inteira contando. Tinha botões no meio. — Empurra um papel pela grade. — Você sai amanhã cedo, pela porta sul. É a porta de verdade.
?f.pai>=f.preco&&!f.traiu? Seu pai conseguiu. **Um sapateiro ganhou da arena.**
?f.pai<f.preco||f.traiu? — O sapateiro veio hoje — ele diz. — Trouxe tudo. Vendeu a loja, a casa e as ferramentas. Faltavam noventa. — Ele não consegue olhar para você. — Perguntou se a gente comprava velho. **Ele se vendeu pela diferença.** Assinou com letra muito bonita.
?f.pai<f.preco||f.traiu? — Então eu estou livre — você diz, sem entender. — Amanhã à noite — responde o escriba. — O Governador quer que você lute mais uma vez antes. E, ao meio-dia... — a lanterna treme. — Ao meio-dia tem os condenados. Um homem de sessenta e oito anos não serve para mais nada aqui.
> Pegar o papel => vs_livre ;; se=f.pai>=f.preco&&!f.traiu
> Agarrar o escriba pela gola através da grade => vs_pai ;; se=f.pai<f.preco||f.traiu ;; fx=P('pai')

# vs_livre masmorra ZURI img=prisao
Ninguém comemora, porque ninguém quer estragar aquilo. Ivo tira o chapéu e o põe na sua cabeça. — Para o frio — ele diz.
Zuri está escrevendo na parede. *Trinta e Um* está riscado, e ao lado está o seu nome<<v.me_zuri?', com todas as letras certas':', copiado letra por letra do papel do escriba'>>. — Tarek vai me ensinar a cair — ela conta. — Eu luto com o Santo no seu lugar. Na quinta.
Ela tem dezesseis anos. O escriba espera com a chave.
> Sair pela porta sul => fim_sapateiro ;; nota=Final
> Devolver o papel ao escriba. "Ponha o nome dela" => vs_troca ;; fx=f.zuriLivre=1;K('Você deu a sua liberdade a Zuri.',8)
> Bater duas vezes na grade => vs_fica ;; fx=f.via='revolta';K('Você estava livre e ficou.',6)

# vs_troca masmorra ZURI img=prisao
Ela não quer. Morde você. Você a segura até ela parar, e então ela só fica ali, com a testa no seu ombro, dura como madeira. — Onde eu vou? — pergunta. — Tem um sapateiro na rua dos Ofícios — você responde. — Ele fala muito da mula.
> Lutar no dia seguinte => manha ;; fx=f.via=f.via||'revolta'

# vs_fica masmorra CASSIA img=arena
Cássia ouve as duas batidas do outro lado do pátio. Quando chega e vê o papel na sua mão, não diz nada por muito tempo. — Você podia estar em casa — fala, por fim. — Eu sei — você responde. — Eu ia ouvir daqui o barulho.
> Dormir o que der => manha

# vs_pai masmorra IVO img=prisao
Você sacode a grade até as mãos sangrarem. Duzentas celas ouvem. Ninguém manda você calar a boca.
?f.ivo>=1? Ivo se senta ao seu lado. — Eu sei onde os condenados dormem — ele diz. — Levei pão para lá. — Ajeita o chapéu. — Uma vez na vida, eu queria vender a *mim* por alguém.
?f.zuri>=2&&!v.me_zuri? Do outro lado do corredor, Zuri diz em voz alta, devagar, um pedaço de carta que ouviu você ler. *"Eu conheci pelo jeito de andar."*
?f.zuri>=2&&v.me_zuri? Do outro lado do corredor, Zuri lê em voz alta, devagar, uma carta velha. *"Eu conheci pelo jeito de andar."*
> Bater duas vezes na grade, para Cássia => manha ;; fx=f.via='revolta'
> Subir até o Governador e implorar => vp_gov
> Ir até a cela dos condenados com Ivo, esta noite => vp_cela ;; se=f.ivo>=1

# vp_gov salao GOV
— Vamos fazer assim — diz o Governador, comendo uvas. — Eu gosto de histórias de família. Você luta ao meio-dia. Contra os condenados. Se terminar o serviço, sai livre, com festa. Se não... — Ele dá de ombros. — O Santo termina os dois.
> "Não." => manha
> "Está bem." => manha ;; fx=f.aceitouPai=1

# vp_cela masmorra PAI img=prisao
fx: f.viuPai=1; f.pediuPai=1
Ele está consertando o sapato de um falsificador. Levanta os olhos. — Ah — diz Bento. — Não era para você ver. — E, depois: — Ficou bom o preço, não ficou? Noventa! Achei que não valia nem trinta.
Você não consegue falar. Ele puxa você para o chão, ao lado dele, e pega o martelo. Não há mais nada para consertar. Bate assim mesmo, de leve, na sola, no ritmo de sempre. — Fecha os olhos — diz o seu pai. — Eu estou martelando.
> Dormir => manha

# manha arena GOV nivel virada
ato: O último dia · Meio-dia
obj: Sair da arena. De algum jeito.
fx: DORME(1); f.paiPreso=f.pai<f.preco||f.traiu?1:0; f.paiPreso=T('pai')?1:0
Nunca houve tanta gente. Estão sentados nos degraus, nos muros, uns em cima dos outros. O bonequinho com o seu número está em toda parte.
?f.paiPreso? A grade dos condenados se abre. São sete, amarrados. O quinto usa um paletó de domingo. Procura você com a mão em cima dos olhos, por causa do sol. **Acha. Acena.**
?!f.paiPreso? A grade se abre, e quem entra não são os condenados. É o Santo. A máscara brilha tanto que não se vê mais nada.
?f.traiu? No alto da muralha há besteiros demais. Cássia está de joelhos na beira da areia, com as mãos amarradas, o rosto inchado. Olha para você. Já sabe quem foi.
> Correr até o seu pai => ma_pai ;; se=f.paiPreso
> Enfrentar o Santo => ma_santo ;; se=!f.paiPreso
> Fazer o que o Governador mandou => ma_mata ;; se=f.paiPreso&&f.aceitouPai ;; nota=Sair livre ;; fx=K('Você levantou a espada contra o seu pai.',-15)

# ma_mata arena PAI
Ele percebe antes dos outros. Não recua. Ajeita o paletó. — Está tudo bem — diz Bento. — É um bom negócio, filh{o|a}. Eu já estou velho. — E então, com urgência, como quem se lembra do fogo aceso: — Fecha os olhos. **Não olha essa parte.**
> Fechar os olhos e fazer => fim_livre ;; nota=Final
> Soltar a espada => ma_pai ;; fx=K('Você não conseguiu.',10)

# ma_pai arena PAI
Você corta a corda. As mãos dele estão frias. — <<f.palmilha?'Você está usando as palmilhas?':'Você comeu hoje?'>> — ele pergunta. É a primeira coisa que diz.
O Governador se levanta no camarote. Já não acha graça em nada. Faz um gesto com dois dedos. A grade dourada sobe, e o Santo entra na areia.
— Atrás de mim, pai — você diz. — Eu sei, eu sei — responde Bento. Tirou um sapato e o segura pelo bico, como um martelo.
> Enfrentar o Santo => ma_santo

# ma_santo arena SANTO
Ele para a cinco passos e faz a pergunta de sempre, baixo, só para você: — Do que você gosta?
?f.falouSanto? — Do barulho de um martelo — você responde. A espada dele treme. — Vou lembrar — diz o Santo.
?!f.falouSanto? Você não entende a pergunta. Só vai entender depois.
?f.santoSabe? Por trás do metal, os olhos do homem que se chamava Elias estão pedindo uma coisa.
> Lutar => ms_vence | fim_areia ;; luta=L('arena',7,'santo:'+(f.zuri>=2&&!f.zuriLivre||f.ivo>=2?118:96),(f.zuri>=2&&!f.zuriLivre&&!f.traiu?'zuri ':'')+(f.ivo>=2&&!f.traiu?'ivo':''))

# ms_vence arena SANTO
O Santo está de costas na areia. A arena inteira grita a mesma palavra, cinquenta mil vezes. *Mata. Mata. Mata.*
O Governador já tem nas mãos a espada de madeira. Atrás dele, um criado segura uma almofada vazia, do tamanho exato de uma máscara.
O homem no chão não segura o rosto. Está esperando.
> Tirar a máscara dele diante de todos => ms_tira ;; fx=f.tirou=1;K('Você mostrou ao povo o rosto do Santo.',4)
> Dar o golpe e pegar a espada de madeira => ms_mata ;; fx=f.matouSanto=1
> Ajoelhar-se, perguntar o nome dele e dar o golpe => ms_nome ;; fx=f.matouSanto=1;K('Você deu ao Santo a morte que ele dava aos outros.',1)

# ms_nome arena SANTO
— Elias — ele diz. — Eu gostava de fazer dobradiças. — Você promete que vai lembrar. Ele ri. É um riso jovem. **Dura exatamente o tempo certo.**
> Pegar a espada de madeira => ms_mata

# ms_mata arena GOV
— Livre! — anuncia o Governador, e chovem flores. Levam você pela porta norte, no meio da banda. O barulho some assim que ela se fecha. Há outra porta. Há um corredor. Há uma almofada, e em cima dela uma máscara, **ainda quente**.
?f.paiPreso? — O sapateiro pode ir para casa — oferece o Governador, gentil. — Se você ficar.
?!f.paiPreso? — Tem uma lista de espera para o seu lugar na areia — diz o Governador. — A próxima é aquela menina da colher. A não ser que o Santo peça por ela.
> Pôr a máscara => fim_mascara ;; nota=Final
> Quebrar a máscara no rosto do Governador => gov ;; fx=K('Você se recusou a ser o próximo Santo.',3)

# ms_tira arena SANTO
A máscara sai com um som de sucção. Embaixo há um homem de uns quarenta anos, pálido como uma raiz, piscando no sol. Ninguém entende.
Então, da ala mais barata, uma mulher se levanta. — **Elias?** — ela diz. A voz dela é pequena e atravessa a arena toda. — Você saiu livre. Faz onze anos. **Nós demos uma festa.**
Você ergue a máscara para que todos vejam a parte de dentro. Há quarenta e nove nomes riscados no metal. As pessoas começam a reconhecer. Um irmão. Um marido. *Livre. Livre. Livre.*
> "Nunca saiu ninguém!" => ms_grita
> Olhar para Cássia => ms_grita

# ms_grita arena GOV
— **Nunca saiu ninguém!** — A frase anda pela arquibancada como fogo em palha.
O Governador grita para os besteiros. Eles olham para a máscara. Um deles tem uma prima no livro das saídas.
?f.fama>=6||f.celas? Um senhor larga o saquinho de amendoim. Passa uma perna por cima da mureta. Depois a outra. **Cinquenta mil pessoas começam a descer.**
?!(f.fama>=6||f.celas)? A multidão hesita. Eles não conhecem você tão bem. Você sempre lutou para ser esquecid{o|a}. Ainda vai ser preciso fazer isso com as próprias mãos.
> Ir atrás da chave no pescoço do Governador => gov

# gov salao GOV
ato: O último dia · O camarote
obj: Tirar a chave do Governador.
O camarote tem cortinas de veludo e cheiro de bolo velho. O Governador Otávio derrubou uma mesa e está atrás dela, com um apito de prata na boca. — Vocês não sabem o que é uma cidade sem isto! — ele grita. — Eles precisam *odiar alguém às quintas-feiras*!
?f.tigreViva? Uma sombra listrada passa ao seu lado, sem pressa. Alguém abriu a jaula errada, ou a certa. A Imperatriz sobe no sofá e olha para o Governador com o primeiro interesse real que você já viu nela.
?!f.traiu? Cássia está ao seu lado, com um montante que ninguém sabia que ela tinha escondido.
> Lutar => gv_vence | fim_areia ;; luta=L('salao',7,'governador:'+(f.tigreViva?78:f.traiu?84:102)+' guardaAr:28'+(f.fama>=6||f.celas?'':' besteiroAr:24'),(!f.traiu?'cassia ':'')+(f.tarek===2?'tarek':''))

# gv_vence salao GOV
Ele está sentado no bolo. Arranca a corrente do próprio pescoço e a estende para você. — Leve — diz. — Eu tenho outra arena no sul.
Lá embaixo, duzentos lutadores estão na areia, e o povo está na areia, e ninguém mais sabe quem é quem. Um professor de dança ensina uma velha a segurar um escudo.
> Abrir a comporta e deixar todos saírem => fim_porta ;; nota=Final ;; se=!f.traiu
> Abrir a comporta para o seu pai e os outros. E ficar para responder a Cássia => fim_cassia ;; nota=Final ;; se=f.traiu
> Sentar-se na cadeira dele => fim_dono ;; nota=Final
> Jogá-lo na areia ao meio-dia => fim_polegar ;; nota=Final

! sapateiro bom 3 campones-03 vila | A porta sul | Custou uma mula, duas máquinas e alguns botões.
Ele está do outro lado da rua, com o paletó de domingo, segurando o chapéu com as duas mãos. Não corre. Tem medo de estragar. Você anda até ele, e ele faz uma coisa ridícula: abaixa-se e aperta a ponta do seu sapato com o polegar, para ver se está sobrando.
Vocês moram num quarto só. Você aprende a costurar couro. Às quintas-feiras, quando o vento vem do lado da arena, dá para ouvir. Seu pai martela mais forte.
Naquela quinta, ela durou nove minutos. Um freguês contou. Disse que a menina tinha perguntado, no fim, se podia escrever uma coisa na areia. **Ninguém soube dizer o que era. Ninguém ali sabia ler.** Só o Santo. E ele não terminou o serviço. Ficou parado, olhando o chão, até anoitecer.

! porta bom 6 mercenario-05 arena | Cinquenta mil pessoas na areia | Eles precisavam ver o rosto embaixo da máscara.
A comporta range e sobe. Do outro lado há uma rua comum, com um cachorro. Ninguém sai. É uma rua, e faz muito tempo.
Zuri é a primeira. Põe um pé na calçada, depois o outro. Conta os dois em voz alta.
Cássia fica por último. Percorre as celas vazias, apaga as lanternas<<v.s8_celas?' e lê os nomes na parede':', uma por uma'>>. Na saída, para diante de você. — E agora? — pergunta. Ninguém tinha chegado a essa parte do plano. — Tem um sapateiro na rua dos Ofícios — você diz. — Ele vai querer medir o seu pé.
A arena continua lá. Plantaram melancias na areia, onde é mais fofa. **Aos domingos, o povo ainda vai: senta-se nos degraus e come amendoim, olhando as crianças correrem.** De vez em quando, alguém bate palmas para uma delas, sem motivo nenhum.

! cassia amargo -1 mercenario-05 masmorra | Duas batidas na grade | Você vendeu a única pessoa que contou a verdade.
Eles saem. Seu pai sai. O povo sai. Você fica sentad{o|a} na areia até Cássia vir.
Ela tem três dedos quebrados e ouviu tudo do escriba. — Quanto foi? — pergunta. — Um anel — você responde. Ela pensa. — Por mim, na mina, deram uma cabra.
Pega a espada. Você não se mexe. Cássia a finca no chão, entre vocês dois. — Eu fiz crianças lutarem durante dezenove anos — ela diz. — Não sou eu quem vai atirar a primeira pedra. Mas nunca mais fique de costas para mim. — E vai embora, mancando, na direção da rua.
Seu pai mede os pés de todos os que passam pela oficina. Um dia, faz um par muito grande, com sola dupla, e pede que você o entregue. **Você deixa na porta dela, bate duas vezes e sai correndo.**

! mascara ruim -4 cavaleiro-06 salao | Ainda quente | Quem vence o Santo vira o Santo.
Encaixa bem. Todo mundo diz que encaixa bem.
O quarto tem tapetes, frutas e um espelho coberto. A tranca fica do lado de fora. Na primeira quinta-feira, você não consegue. Na segunda, também não. Na terceira, trazem alguém para fazer no seu lugar, e ele é tão ruim naquilo, demora tanto, que na quarta você se levanta e vai.
Você arranja um caderno. Pergunta do que eles gostam. **No fim, eles riem.** Você promete que vai lembrar, e lembra.
Todo ano, no mesmo dia, há um velho no lugar mais alto da arquibancada. Ele não olha a parte ruim. Olha só o seu jeito de andar.

! livre ruim -9 gladiador-01 arena | Um bom negócio | Você fechou os olhos, como ele pediu.
Há flores, e uma banda, e a espada de madeira. Você anda no meio disso como quem anda no fundo de um rio. Levam você pela porta norte.
Há outra porta. Há um corredor. **Há uma máscara numa almofada.** Você olha para ela e começa a rir, e não consegue parar, e o Governador pergunta, preocupado, qual é a piada.
À noite, no quarto bonito, não há barulho nenhum. Você bate com os nós dos dedos na madeira da cama. Uma, duas, três. No ritmo certo. Não adianta. Precisa ser outra pessoa.

! dono ruim -7 nobre-09 salao | A cadeira do camarote | Alguém tem que cuidar da arena. Você ia ser diferente.
A cadeira ainda está morna. Você diz que vai mudar as regras. Só voluntários. Nada de crianças. Comida melhor. E muda.
No segundo ano, há poucos voluntários e muitas contas. No terceiro, você assina um contrato com as minas. *Só os que já iam morrer.* Faz a conta à noite: aqui eles duram mais. É verdade.
Um escriba lhe traz as pastas às terças. Você não abre a maioria. Um dia abre uma. *Setenta e Dois. Mãe: costureira. Limite estimado: 200.* **A letra é de Zuri.** Ela se tornou uma excelente escriba. Está parada na porta, esperando a sua resposta, sem nenhuma expressão, contando.

! polegar amargo -1 gladiador-02 arena | O que o povo quer | Ao meio-dia, faz calor demais para lutas boas.
Ele não sabe lutar. Cai três vezes antes de alguém encostar nele. No começo, riem. Depois, só esperam.
Leva cinco minutos. Quando acaba, cinquenta mil pessoas percebem que ficaram para ver.
Na quinta-feira seguinte, há gente na porta, com amendoim. Perguntam quem vai ser hoje. Cássia manda soldar a grade. Eles voltam na outra quinta. E na outra. **O Governador tinha razão sobre isso, e foi a última coisa que ele viu.**
Vocês desmontam a arena pedra por pedra. Leva quatro anos. Você insiste em carregar as da ala mais barata.

! areia amargo 0 espectro-01 arena semep | Vou lembrar | Trinta e Um. Gostava de alguma coisa.
A areia é morna. Alguém se ajoelha ao seu lado e pergunta do que você gosta. Você tenta responder. Acha que consegue.
Jogam areia limpa em cima. Na quinta que vem, já há outr{o|a} Trinta e Um.
No lugar mais alto da arquibancada, um velho de paletó continua sentado depois que todo mundo vai embora. Tem uma bolsa pesada no colo. **Faltava tão pouco.** Ele começa a bater com o salto do sapato no degrau, devagar, no ritmo certo, até escurecer.

~ f.zuriLivre&&!['mascara','livre'].includes(e.fimk) :: **Zuri** dormiu a primeira noite embaixo da mesa de uma oficina. O sapateiro martelou até de manhã.
~ f.ler&&!f.zuriLivre&&['porta','cassia','polegar'].includes(e.fimk) :: **Zuri** abriu uma escola na antiga sala do escriba. A primeira frase que ensina é sobre uma mula.
~ f.ivo>=1&&!f.traiu&&['porta','polegar','dono'].includes(e.fimk) :: **Ivo** encontrou o irmão mais novo numa fazenda do sul. Não teve coragem de falar. Deixou um chapéu na cerca. No dia seguinte, o chapéu tinha sumido, e no lugar havia um pão.
~ f.ivo<0 :: **Ivo** nunca mais contou uma piada. O travesseiro da sua cela continuou recebendo metade de um pão, mesmo depois de vazio.
~ f.tarek===2 :: **Mestre Tarek** morreu dormindo, aos noventa e um anos. Foi a única coisa que fez em primeiro lugar.
~ f.tigreViva :: **A Imperatriz** vive nas colinas. Às vezes, à noite, deita-se em cima da muralha e boceja para a cidade.
~ f.doze :: **O garoto do pão caro** virou padeiro. Vende barato. Grita na rua.
~ f.vet :: **A veterana das trinta vitórias** ensina crianças a pular corda. O joelho dela avisa quando vai chover.
~ f.traiu&&e.fimk!=='cassia' :: **O anel do Governador** não sai do seu dedo. Você já tentou com sabão.
~ f.junto :: **O padeiro e a mulher de avental** se casaram. Mandam um bolo para você todo ano, com um número feito de açúcar: o trinta e um, riscado, e embaixo o seu nome.
~ f.falouSanto===2&&f.tirou :: **Elias** voltou a fazer dobradiças. Nenhuma porta que ele monta tem tranca.
`);
})(typeof window!=='undefined'?window:globalThis);
