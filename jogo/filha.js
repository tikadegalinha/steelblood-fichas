/* Doze Invernos: você matou o dragão e achou uma criança no ninho. A história acompanha os doze anos seguintes. */
(function(raiz){
'use strict';
const M=raiz.M, at=M.at;
Object.assign(M.CRIATURAS,{
 vesper:{nome:'Véspera, a dragoa',ret:'dragao-07',a:[3,2,3],pv:46,def:8,mov:3,tam:2,ac:[at('Garras cansadas',{d:1,mais:3}),at('Sopro fraco',{attr:'int',tipo:'marca',forma:'cone',d:2,mais:2,alc:6,el:'Fogo',cd:3})]},
 loboN:{nome:'Lobo do inverno',ret:'lobo-04',a:[2,3,1],pv:22,def:8,mov:6,ac:[at('Mordida',{attr:'agi',d:1,mais:3})]},
 ursoN:{nome:'Urso desperto',ret:'urso-02',a:[4,2,1],pv:60,def:8,mov:4,ac:[at('Patada',{d:2,mais:3}),at('Abraço',{d:2,mais:5,cd:3})]},
 ladrao:{nome:'Ladrão de estrada',ret:'bandido-06',a:[2,3,1],pv:28,def:9,mov:4,ac:[at('Facão',{d:1,mais:3})]},
 escudeiro:{nome:'Escudeiro da Ordem',ret:'cavaleiro-05',a:[3,2,1],pv:34,def:9,mov:4,ac:[at('Lança de dragão',{d:1,mais:4,alc:2})]},
 besteiroO:{nome:'Atirador da Ordem',ret:'arqueiro-06',a:[2,3,1],pv:26,def:8,mov:3,longe:1,ac:[at('Arpão',{attr:'agi',d:2,mais:1,alc:9})]},
 ysolde:{nome:'Ysolde',ret:'cavaleiro-08',a:[4,3,3],pv:64,def:11,mov:4,ac:[at('Martelo de luz',{d:2,mais:3,el:'Luz'}),at('Clarão',{attr:'int',tipo:'marca',forma:'cruz',d:3,mais:2,alc:7,el:'Luz',cd:3})]},
 haldorD:{nome:'Haldor, o Cinzento',sub:'Matou sessenta dragões e nunca chorou por ninguém',ret:'dragao-03',a:[5,3,4],pv:122,def:10,rd:1,mov:4,tam:2,chefe:1,ac:[at('Garras',{d:2,mais:3}),at('Trinta anos de silêncio',{attr:'int',tipo:'marca',forma:'cone',d:4,mais:4,alc:7,el:'Fogo',ef:'queima',cd:3}),at('Cauda',{d:1,mais:5,giro:1,cd:2})]},
 meninaA:{nome:'Sua filha',ret:'arqueira-02',a:[3,4,3],pv:46,def:9,mov:6,ac:[at('Unhas em brasa',{attr:'agi',d:2,mais:2,el:'Fogo'}),at('Sopro pequeno',{attr:'int',d:2,mais:4,alc:5,el:'Fogo',cd:2})]},
 omaA:{nome:'Oma',ret:'campones-06',a:[4,2,4],pv:60,def:9,mov:4,ac:[at('Enxada',{d:2,mais:3})]}});
const A={esc:(e,n)=>{ e.f.esc=Math.max(0,Math.min(10,(e.f.esc||0)+n)); }, lig:(e,n)=>{ e.f.lig=Math.max(0,Math.min(12,(e.f.lig||0)+n)); }, raiva:(e,n)=>{ e.f.raiva=Math.max(0,Math.min(10,(e.f.raiva||0)+n)); }};
raiz.CONTAR({id:'filha',nome:'Doze Invernos',ret:'dragao-07',capa:'neve',genero:'Família · uma vida inteira em doze anos',sub:'Você matou o dragão. No ninho não havia ovo: havia uma menina. Você tem doze invernos para criá-la, antes que ela descubra o que você fez e o que ela é.',pergunta:'Quem subiu a montanha?',botao:'Entrar na caverna',morte:'fim_neve',ajuda:A,
 loja:{nome:'A feira do vale',fala:'— Para a menina? Leva um número maior. Elas crescem enquanto a gente embrulha.'},
 medidas:e=>[['Inverno',(e.f.inv||1)+' de 12'],[e.f.nome||'A menina',(e.f.lig||0)>=8?'confia em você':(e.f.lig||0)>=4?'gosta de você':'observa você'],['O fogo dela',(e.f.raiva||0)>=6?'perigoso':(e.f.raiva||0)>=3?'inquieto':'calmo',(e.f.raiva||0)>=6],...(e.f.esc?[['Seu braço',e.f.esc>=6?'coberto de escamas':'algumas escamas',e.f.esc>=6]]:[])],
 relogio:e=>({tit:'Os invernos',txt:`Este é o inverno ${e.f.inv||1}. Véspera disse que o fogo desperta no décimo segundo.`})},`
@ VESP Véspera | dragao-07
@ HAL Mestre Haldor | cavaleiro-07
@ OMA Oma, a vizinha | campones-06
@ BEBE A menina | dragao-06
@ MENINA A menina | campones-04
@ MOCA Sua filha | arqueira-02
@ TEO Teo | campones-01
@ BRAM Mestre Bram | bardo-03
@ YS Ysolde | cavaleiro-08
$ guarda A dragoa criava a menina como filha. Pediu a você que não a deixe sozinha no décimo segundo inverno.
$ mulher Véspera já foi uma mulher. Perdeu os filhos num incêndio, e a dor não achou por onde sair.
$ dragoes Dragões não nascem. São pessoas em quem a dor não coube. Todos os que a Ordem matou foram gente.
$ fogo O fogo da menina desperta no décimo segundo inverno. O que ela for por dentro é o que vai voar.
$ escamas Há escamas crescendo no seu braço. Começaram no dia em que você matou Véspera.
$ haldor Mestre Haldor perdeu um filho e nunca falou disso. Embaixo da armadura, ele também tem escamas.
$ volta Oma já foi um dragão e voltou a ser gente. Alguém ficou ao lado dela e ouviu tudo.

# inicio caverna HAL
ato: Primeiro inverno · A caverna
obj: Matar a dragoa do Pico Branco.
fx: f.inv=1; f.lig=0; f.raiva=0; f.esc=0
São nove da Ordem da Escama. Eram doze ontem. Mestre Haldor confere a lança, a corda, o vento. Tem sessenta anos e sessenta dragões. — Um por ano — ele costuma dizer. — Este fica com você.
A caverna cheira a pedra quente e, estranhamente, a sopa. No fundo há um vulto enorme, de escamas claras. Está ferida. Está **de costas para vocês**, curvada sobre alguma coisa, e não se vira nem quando ouve os passos.
— Ela está protegendo os ovos — sussurra Haldor. — Agora, enquanto não olha.
> Atacar pelas costas => pr_luta ;; fx=f.costas=1;K('Você atacou a dragoa pelas costas.',-2)
> Bater a lança na pedra, para que ela se vire => pr_vira ;; fx=K('Você deu à dragoa a chance de se virar.',1)
> "Mestre, por que ela não foge?" => pr_porque

# pr_porque caverna HAL
— Porque são bichos — ele responde. Olha para a dragoa um segundo a mais do que precisava e coça o braço por baixo da manga de aço. — Não faça perguntas nesta parte do trabalho. Faça depois. Ou nunca.
> Atacar => pr_luta

# pr_vira caverna VESP
Ela se vira devagar. Tem os olhos cor de mel, cansados. Olha para você e não ruge. **Balança a cabeça: não.** Um gesto pequeno, de gente.
Depois abre as asas, para esconder o que está atrás dela.
> Lutar => pr_fim ;; luta=L('caverna',1,'vesper:44')

# pr_luta caverna
> Lutar => pr_fim ;; luta=L('caverna',1,'vesper:44','',f.costas?'h':'')
Ela solta um som que você nunca ouviu um dragão fazer. Parece um nome.

# pr_fim caverna VESP
A dragoa cai de lado, com cuidado, até o fim com cuidado, para não esmagar o que estava embaixo dela. Move a cabeça até ficar perto da sua. A voz é de mulher. — Véspera — ela diz, como quem se apresenta a uma visita.
— Ela não gosta de cenoura — diz a dragoa. — Tem medo do vento, mas diz que não tem. Se tossir à noite, é só mel. — A luz dos olhos vai embora aos poucos. — **No décimo segundo inverno.** Não deixe que ela esteja sozinha no décimo segundo inv...
Do lado de fora, Haldor grita, perguntando se acabou.
Embaixo da asa há um ninho de cobertores, uma panela de sopa e uma menina de uns três anos, com uma colher na mão. Ela olha para você. Olha para a dragoa. Põe a mãozinha no focinho dela. — Acorda — pede.
fx: P('guarda'); f.viu=1
> Escondê-la embaixo da sua capa => pr_esconde ;; fx=f.escondeu=1;K('Você escondeu a menina da Ordem.',3)
> Mostrá-la a Haldor => pr_haldor
> Deixá-la ali e sair => fim_silencio ;; nota=Final. Ninguém precisa saber ;; fx=K('Você deixou uma criança de três anos na caverna.',-15)

# pr_haldor caverna HAL
Ele fica imóvel ao vê-la. Por um instante, o rosto de Haldor se desmancha, e embaixo há outro, muito mais novo. Então volta. — Ela viveu com aquilo — diz ele. — Comeu da comida daquilo. Você sabe no que essas crianças se transformam.
Ele desembainha a faca, não com raiva, mas com cuidado. — Vire de costas, se quiser. Eu faço esta parte. Sempre fiz.
> Pegar a menina e correr => pr_corre ;; fx=f.fugiu=1;K('Você enfrentou Haldor para salvar a menina.',4)
> "Eu a levo para um orfanato, longe. Dou a minha palavra." => [int 9 Carismático] pr_palavra | pr_corre
> Virar de costas => fim_silencio ;; nota=Final ;; fx=K('Você virou de costas.',-15)

# pr_palavra caverna HAL
A faca volta para a bainha. — Eu tive um menino — ele diz. É a única vez, em dezenove anos, que você o ouve falar disso. — Longe — repete Haldor. — E, no décimo segundo inverno, eu vou bater na sua porta e olhar nos olhos dela.
> Partir com a menina => pr_neve ;; fx=f.palavra=1

# pr_esconde caverna HAL
— Eram ovos? — pergunta Haldor, na saída. Você está com a capa fechada até o pescoço, e ela tem um calor que não é seu. — Não havia nada — você responde.
Ele olha para a sua capa. Ela espirra. Você espirra logo depois, alto. Haldor não sorri. — Está frio — ele diz. — Vá para casa. — E, quando você já está longe: — **Doze invernos** — grita Haldor. — É o que costuma levar.
> Descer a montanha => pr_neve ;; fx=f.haldorSabe=1

# pr_corre neve
Você corre com ela no ombro. Uma lança passa por cima da sua cabeça. Ela não chora. Bate na sua orelha com a colher, com muita força, durante três quilômetros.
fx: DOR(6); f.fugiu=1
> Descer a montanha => pr_neve

# pr_neve neve BEBE
ato: Primeiro inverno · A descida
obj: Chegar vivo ao vale.
A noite cai. A menina não fala com você. Olha para trás, para o pico, até ele sumir. Depois olha para as suas mãos. Há sangue claro nelas, que brilha um pouco.
Você limpa os dedos na neve. O brilho não sai do braço esquerdo. **Debaixo da manga, a pele está dura e lisa num ponto, do tamanho de uma moeda.**
fx: A.esc(e,1); P('escamas')
Lobos descem o morro atrás de vocês. A menina os ouve antes. Diz a primeira palavra: — Cachorro.
> Pô-la em cima de uma pedra e lutar => pr_lobos ;; luta=L('neve',1,'loboN:18 loboN:16')
> Acender uma fogueira e ficar em volta dela => [int 9 Sentidos Aguçados] pr_lobos | pr_lobos2
> Deixar que ela fale com eles => pr_cachorro

# pr_lobos2 neve
A lenha está molhada.
> Lutar => pr_lobos ;; luta=L('neve',1,'loboN:18 loboN:16')

# pr_cachorro neve BEBE
Ela levanta a colher e diz: — *Não.* — Os lobos param. O da frente põe a barriga no chão. A menina boceja. O ar que sai da boca dela derrete a neve num círculo perfeito.
Você entende duas coisas: que Haldor tinha razão e que isso não muda nada.
> Continuar => pr_lobos ;; fx=f.viuFogo=1

# pr_lobos neve BEBE
De madrugada, ela tosse. Você não tem mel. Tem um pedaço de favo seco, no fundo da bolsa, que um amigo morto tinha lhe dado de presente. Você o aquece na mão até amolecer e põe na boca dela.
A menina para de tossir. Olha para você. É um olhar longo, de juiz. Então encosta a cabeça na sua costela, do lado em que havia sangue, e dorme. **Ela ronca.**
Precisa de um nome. Você não sabe o que a dragoa a chamava. Nunca vai saber.
> "Brasa." => inv1 ;; fx=f.nome='Brasa'
> "Lis." => inv1 ;; fx=f.nome='Lis'
> "Neve." => inv1 ;; fx=f.nome='Neve'

# inv1 vila OMA nivel loja img=vila
ato: Primeiro inverno · O vale
obj: Aprender a ser {pai|mãe}.
fx: DORME(1); G(40)
sempre: if(!f.i1){ f.i1=1; e.horas=3; }
A casa fica no fim do vale, tem dois cômodos e um telhado mais ou menos. A única vizinha é uma velha de cachimbo que todos chamam de Oma. Ela vem na primeira manhã, olha para <<f.nome>>, olha para você e diz: — Você está segurando a colher errada.
Você sabe matar dragões de sete maneiras. Descobre que não sabe pentear cabelo, nem fazer mingau, nem o que responder quando alguém de três anos pergunta: — Cadê ela?
?e.horas>0? O inverno é comprido. Dá para **<<e.horas===1?'mais uma coisa':e.horas+' coisas'>>**.
> Responder à pergunta: "Cadê ela?" => i1_cade ;; uma ;; custa
> Aprender a cozinhar com Oma => i1_oma ;; uma ;; custa
> Consertar o telhado, porque ela tem medo do vento => i1_vento ;; uma ;; custa
> Vender a lança da Ordem => i1_lanca ;; uma ;; custa ;; nota=+90 moedas
> Olhar o seu braço => i1_braco ;; uma ;; custa
> A primavera chega => inv3 ;; se=e.horas<=0

# i1_cade vila MENINA img=taverna
<<f.nome>> está com a colher na mão. Pergunta isso toda noite, na mesma hora.
> "Ela morreu. Fui eu." => i1_verdade ;; fx=f.contou3=1;A.lig(e,1);K('Você contou a verdade a uma criança de três anos.',2)
> "Ela teve que viajar." => i1_viagem ;; fx=f.mentiu=1;K('Você disse que a dragoa tinha viajado.',-1)
> "Eu não sei." => i1_viagem ;; fx=f.mentiu=1

# i1_verdade vila MENINA img=taverna
Ela não entende *morreu*. Entende *fui eu*. Bate em você com a colher. Bate até cansar. Depois sobe no seu colo, porque é o único colo que há, e chora ali mesmo, com raiva, segurando a sua camisa com a mão fechada.
Você não sabia que alguém podia odiar e se segurar na mesma pessoa.
> Ficar => inv1 ;; fx=A.raiva(e,1)

# i1_viagem vila MENINA img=taverna
— Demora? — ela pergunta. — Demora — você responde. Ela aceita. Todo dia, põe uma tigela a mais na mesa e, todo dia, no fim, você a lava sem que ela veja, para parecer que alguém comeu.
> Continuar => inv1

# i1_oma taverna OMA
fx: f.oma=1; A.lig(e,1)
— Cenoura, não — você avisa. Oma levanta uma sobrancelha. — Ela já falou isso? — Alguém me disse — você responde.
A velha mexe a panela com uma colher de pau queimada na ponta. — O segredo é ficar perto — ela ensina. — Sopa não é difícil. Difícil é não sair de perto. — Pega a panela do fogo **com as mãos nuas**. Não faz careta. Você resolve não ter visto.
> Voltar => inv1

# i1_vento vila MENINA
fx: f.vento=1; A.lig(e,2)
— Não tenho medo do vento — informa <<f.nome>>, embaixo da mesa. — Eu sei — você diz, e se senta embaixo da mesa também. — Eu tenho um pouco.
Ela pensa. Segura o seu dedo. — Pode ficar aqui — oferece.
> Pregar as telhas de manhã => inv1

# i1_lanca vila img=mercado
fx: G(90); f.lanca=0; f.vendeuLanca=1; K('Você vendeu a lança da Ordem.',2)
A lança tem cinco riscos no cabo, um para cada dragão. O sexto, você não chegou a fazer. O ferreiro a derrete. Vira uma panela, três dobradiças e um cavalinho.
> Levar o cavalinho para casa => inv1 ;; fx=A.lig(e,1)

# i1_braco vila OMA
São quatro agora. Escamas claras, do tamanho de unhas. Você arranca uma. **No lugar nascem duas.** Oma está na porta, com lenha. Não parece surpresa. — Dói? — pergunta. — Não. — Pois é — diz a velha. — Esse é o problema. Quando dói, sai.
fx: A.esc(e,1); f.omaViu=1
> "O que é isto?" => i1_braco2
> Abaixar a manga => inv1

# i1_braco2 vila OMA
— É o que não foi chorado — Oma responde, como se falasse de mofo. — Você matou alguém que pediu uma coisa para você. E depois comeu, dormiu e consertou o telhado. — Joga a lenha no fogo. — Um dia, você conta para alguém como foi. Eu tenho cachimbo e tenho tempo.
> Contar agora => inv1 ;; fx=A.esc(e,-1);f.omaOuviu=1;K('Você contou a Oma o que fez na caverna.',1)
> "Outro dia." => inv1

# inv3 vila MENINA nivel img=mercado
ato: Terceiro inverno · A feira
obj: Levar {nome} à feira do vale.
`.replace('Levar {nome} à feira','Levar a menina à feira')+`
fx: f.inv=3; DORME(1); G(30)
<<f.nome>> tem cinco anos e opiniões. É a primeira vez que você a leva à feira. Ela quer tocar em tudo e cumprimenta as galinhas pelo nome, que ela mesma inventa.
Um homem vende espetáculos numa carroça. Num pano pintado há um dragão atravessado por uma lança. Crianças pagam uma moeda para jogar pedras nele. — Mata! Mata! — elas gritam, felizes.
<<f.nome>> para de andar. O ar em volta dela começa a tremer, como em cima de uma estrada quente.
> Abraçá-la e tapar os ouvidos dela => i3_abraca ;; fx=A.lig(e,1)
> Comprar o pano e queimá-lo na frente de todos => i3_compra ;; nota=−20 moedas ;; pode=e.h.moedas>=20 ;; fx=e.h.moedas-=20;A.lig(e,2);A.raiva(e,1)
> Dar a ela uma pedra, para não levantar suspeita => i3_pedra ;; fx=K('Você mandou a menina jogar pedra num dragão de pano.',-3)
> Tirá-la dali à força => i3_forca ;; fx=A.raiva(e,1)

# i3_abraca vila MENINA img=mercado
O coração dela está disparado. — Está quentinho aqui dentro — ela diz contra a sua camisa. Quer dizer outra coisa: quer dizer que está pegando fogo. Você conta até cem, no ouvido dela. No sessenta, o ar para de tremer. — Conta de novo — ela pede. — O número sessenta é bonito.
> Ir para casa => i3_estrada ;; fx=f.conta=1

# i3_compra vila MENINA img=mercado
O pano queima depressa demais. As pessoas olham para você e depois para a menina, que está sorrindo com o rosto iluminado de laranja. — Mais — diz <<f.nome>>.
> Ir para casa, depressa => i3_estrada

# i3_pedra vila MENINA img=mercado
Ela olha para a pedra na mão. Olha para o pano. Olha para você, esperando que seja engano. Então joga. Acerta. As crianças comemoram e dão tapinhas nas costas dela.
Não fala no caminho de volta. Em casa, põe a colher em cima da mesa e nunca mais brinca com ela.
> Ir para casa => i3_estrada ;; fx=A.lig(e,-2);A.raiva(e,2)

# i3_forca vila MENINA img=mercado
Ela grita, e a barraca do lado pega fogo. Foi um lampião, todos dizem. Havia um lampião? Devia haver.
> Ir para casa => i3_estrada

# i3_estrada estrada
A estrada da volta tem ladrões há duas semanas. São três. O chefe repara na bolsa, no casaco, na menina. — Essa vale mais do que a bolsa — ele diz.
> Lutar => i3_fim ;; luta=L('estrada',3,'ladrao:26 ladrao:24 ladrao:22')
> Dar a bolsa => i3_bolsa ;; nota=Perder tudo ;; fx=e.h.moedas=0
> "{nome}, feche os olhos." => i3_fim ;; luta=L('estrada',3,'ladrao:26 ladrao:24 ladrao:22') ;; fx=f.olhos=1;A.lig(e,1)

# i3_bolsa estrada MENINA
Eles vão embora com o dinheiro. O chefe volta para pegar também o cavalinho de ferro. <<f.nome>> o entrega. — Você precisa dar comida para ele — explica. O homem fica parado com o brinquedo na mão. Dali a pouco, corre atrás de vocês e o devolve, bravo, sem dizer nada.
> Continuar => i3_oma ;; fx=K('Você preferiu perder tudo a lutar na frente dela.',1)

# i3_fim estrada MENINA
?f.olhos? Quando você diz que pode abrir, ela já estava com eles abertos. — Você faz igual a ela — diz <<f.nome>>. — Fica maior. — Não está com medo. Está interessada. Isso é pior.
?!f.olhos? Ela viu tudo. Agacha-se ao lado de um dos homens. — Acorda — diz, com a mão no nariz dele. Você tem que se apoiar na carroça.
> Levá-la no colo => i3_oma ;; fx=A.raiva(e,1)

# i3_oma taverna OMA
ato: Terceiro inverno · A noite mais comprida
Naquela noite, a tosse volta. Mas não é tosse. A cada uma, sai uma faísca, e a cama já tem três furos. Oma chega sem que ninguém a chame. Senta-se na beira da cama e põe a mão na testa da menina.
— Tem muita coisa aí dentro para um corpo desse tamanho — diz a velha. — Precisa sair por algum lugar. — Olha para você. — O que ela faz quando está triste?
Você percebe que não sabe.
> "Ela fica quieta." => om_quieta
> "Ela quebra coisas." => om_quieta
> Perguntar a <<f.nome>> => om_pergunta ;; fx=A.lig(e,1)

# om_quieta taverna OMA
— Pois é — diz Oma. — E você?
> Não responder => om_ensina
> "Eu conserto telhados." => om_ensina

# om_pergunta taverna MENINA
— Eu guardo — ela responde, e põe a mão na barriga. — Aqui. Tem um monte.
> "E se a gente tirasse um pouco?" => om_ensina

# om_ensina taverna OMA
Oma tem um jeito. Pode ser mais antigo do que ela. É preciso escolher um, e praticar todos os dias, até virar costume. — O que ela aprender agora — avisa a velha — é o que vai ter na mão quando o fogo vier de verdade.
> Ensiná-la a contar as coisas em voz alta => inv6 ;; fx=f.jeito='falar';A.lig(e,1);A.raiva(e,-1);f.conta=1
> Ensiná-la a segurar, respirar, ficar calma => inv6 ;; fx=f.jeito='segurar';A.raiva(e,1)
> Ensiná-la a lutar, para gastar o fogo => inv6 ;; fx=f.jeito='lutar';A.raiva(e,1);f.luta=1
> Ensiná-la a cantar => inv6 ;; fx=f.jeito='cantar';A.lig(e,1);f.canta=1

# inv6 vila MENINA nivel virada loja img=neve
ato: Sexto inverno · A escola
obj: Criar uma filha de oito anos.
fx: f.inv=6; DORME(1); G(60)
sempre: if(!f.i6){ f.i6=1; e.horas=4; }
Ela tem oito anos e perdeu os dois dentes da frente. Vai à escola do Mestre Bram, no meio do vale. Volta com perguntas. *Por que a gente mora longe? Por que eu não posso tirar as luvas? Por que você nunca tira a manga?*
Um dia, na mesa, ela chama você de {pai|mãe}. Sai sem querer. Vocês dois param de mastigar. — O sal — corrige <<f.nome>>, vermelha. — Eu ia pedir o sal.
?e.horas>0? O inverno tem espaço para **<<e.horas===1?'mais uma coisa':e.horas+' coisas'>>**.
> Passar o sal e dizer: "Pode chamar, se quiser" => i6_sal ;; uma ;; custa
> Falar com o professor => i6_bram ;; uma ;; custa
> Conhecer Teo, o melhor amigo dela => i6_teo ;; uma ;; custa
> Levá-la para patinar no lago => i6_lago ;; uma ;; custa
> Ensinar a ela uma coisa que você sabe => i6_ensina ;; uma ;; custa
> Subir ao Pico Branco, sozinh{o|a} => i6_pico ;; uma ;; custa
> Uma noite, alguém bate na porta => i6_porta ;; se=e.horas<=0

# i6_sal taverna MENINA
fx: A.lig(e,3); K('Você deixou que ela chamasse você de '+(e.h.g==='f'?'mãe':'pai')+'.',2)
Ela experimenta a palavra de novo, mais baixo, como quem põe o pé na água. Ninguém comenta. Vocês terminam a sopa. Você lava a louça de costas para ela, demorando muito num prato só.
> Voltar => inv6

# i6_bram biblioteca BRAM
O professor tira os óculos. — Ela é brilhante — ele diz. — E as outras crianças têm medo dela. — Mostra um desenho. É uma casa, uma pessoa de braço cinza, uma velha de cachimbo. E, em cima do telhado, muito grande, com as asas abertas sobre a casa toda, uma dragoa clara. Embaixo está escrito: *minha família*.
— Imaginação fértil — diz Bram, com cuidado. — O inspetor da Ordem passa aqui no fim do mês. Ele olha os cadernos. **Eu sou velho e derrubo tinta nas coisas.** — E vira o tinteiro em cima do desenho.
> Agradecer => inv6 ;; fx=f.bram=1
> Tentar salvar o desenho => inv6 ;; fx=f.bram=1;f.desenho=1;DOR(2)

# i6_teo vila TEO
Teo tem nove anos, é filho do moleiro e nunca se cala. — Ela derrete a neve quando fica brava — ele conta, orgulhoso. — Eu falei para todo mundo que era xixi. — E então, sério: — Eu sei guardar segredo. O meu pai bebe. **Eu nunca contei para ninguém.** — Percebe que acabou de contar.
> "Pode vir jantar quando quiser. Sem avisar." => inv6 ;; fx=f.teo=2;A.lig(e,1);K('Você abriu a porta para Teo.',2)
> "Não conte nada a ninguém." => inv6 ;; fx=f.teo=1
> Mandá-la se afastar dele => inv6 ;; fx=f.teo=-1;A.lig(e,-2);A.raiva(e,2);K('Você separou a menina do único amigo dela.',-2)

# i6_lago neve MENINA
Ela patina como quem nunca caiu. Você patina como quem só cai. <<f.nome>> ri tanto que precisa se sentar no gelo. Embaixo dela, o gelo fica fino e transparente. Dá para ver os peixes.
Do bosque sai um urso, acordado antes da hora, magro, com uma fome de três meses.
> Pôr-se na frente => i6_urso ;; luta=L('neve',4,'ursoN:52')
> "Não se mexa. Olhe para ele e respire." => i6_urso2 ;; se=f.jeito==='segurar'||f.jeito==='cantar'||f.jeito==='falar'
> Deixar que ela resolva => i6_urso3 ;; fx=A.raiva(e,2);f.usouFogo=1

# i6_urso neve MENINA
fx: A.lig(e,2)
Você está sentad{o|a} no gelo, sangrando de um arranhão comprido. Ela rasga o próprio cachecol. Faz um curativo péssimo. — Você podia ter morrido — diz, furiosa, com a voz tremendo. — Você não pode. Está ouvindo? **Você não pode.**
> Prometer => inv6 ;; fx=f.prometeu=1
> "Todo mundo pode, {nome}." => inv6 ;; fx=A.lig(e,1)

# i6_urso2 neve MENINA
fx: A.lig(e,2); f.calma=1
Ela respira. O urso respira. São duas fumaças no ar gelado. Ela começa a contar baixinho, ou a cantar; com ela, é quase a mesma coisa. No sessenta, o urso se senta. No cem, vai embora.
— Ele também guarda um monte — explica <<f.nome>>.
> Voltar => inv6

# i6_urso3 neve MENINA
É uma língua de fogo do tamanho de uma casa. O urso não teve tempo de se virar. O gelo se abre num estalo comprido, e vocês saem dali correndo.
Ela olha para as próprias mãos. Está sorrindo. Depois olha para onde o urso estava, e o sorriso não sabe para onde ir. — Foi fácil — diz. É o que mais assusta você.
> Voltar => inv6

# i6_ensina taverna MENINA
Você pensa no que sabe. Sabe matar dragões, afiar aço, ler rastros, dormir com um olho aberto. Procura mais fundo. Tem que haver outra coisa.
> Ensinar a costurar feridas => inv6 ;; fx=f.ensinou='curar';A.lig(e,1)
> Ensinar onde fica o coração de um dragão => i6_coracao
> Ensinar a única canção que você conhece => inv6 ;; fx=f.ensinou='cancao';f.canta=1;A.lig(e,2)
> Ensinar a fazer sopa => inv6 ;; fx=f.ensinou='sopa';A.lig(e,1);f.sopa=1

# i6_coracao taverna MENINA
Você desenha na mesa, com carvão. Três dedos abaixo da asa esquerda. Ela copia direitinho. — Para que serve saber? — pergunta.
Você não tem uma resposta. Esfrega o desenho com a manga, e a manga sobe, e ela vê o seu braço. São dezenas agora, do pulso ao cotovelo. <<f.nome>> passa o dedo nelas, encantada. — Igual à minha *outra* mãe — diz.
fx: f.ensinou='coracao'; f.viuBraco=1; A.raiva(e,1)
> Baixar a manga => inv6

# i6_pico caverna VESP
fx: f.pico=1; A.esc(e,-1); P('mulher'); K('Você voltou à caverna e enterrou Véspera.',3)
Os ossos ainda estão lá. A Ordem levou as presas e as escamas. Em volta do ninho há coisas que você não tinha visto: um pente. Um livro de receitas. Um retrato pequeno, muito chamuscado, de uma mulher de olhos cor de mel com dois meninos no colo. Atrás está escrito *Véspera e os gêmeos*, com a data do grande incêndio de Tarn.
**Ninguém nunca explicou de onde vem o primeiro dragão de cada montanha.**
Você enterra os ossos. Leva o dia inteiro. No fim, põe uma cenoura em cima da pedra, depois se lembra e a tira.
> Levar o livro de receitas => inv6 ;; fx=f.receitas=1
> Levar o retrato => inv6 ;; fx=f.retrato=1

# i6_porta taverna HAL
ato: Sexto inverno · A visita
obj: Receber Mestre Haldor.
É Haldor. Está mais velho e mais largo, e a armadura parece ter crescido com ele. Traz vinho e uma boneca. — Eu estava passando — ele diz. Ninguém nunca está passando por ali.
<<f.nome>> aparece na porta do quarto, de camisola. Os dois se olham. Haldor se abaixa, com um rangido, e estende a boneca. — Quantos anos você tem? — Oito. — O meu tinha oito — diz ele. — Chamava-se Aric.
A mão dele treme. Pela abertura da luva, você vê: **a pele do pulso é cinza e lisa.**
fx: f.viuHal=1
> "Quando foi que o senhor falou dele pela última vez?" => ip_fala ;; fx=P('haldor');f.halFala=1
> "Saia da minha casa." => ip_sai
> Servir a sopa e fazer de conta que nada aconteceu => ip_sopa

# ip_fala taverna HAL
— Hoje — responde Haldor. — Agora. — Olha para a boneca. — Eu queimei a roupa dele. Os desenhos. Achei que passava. — Ele se levanta depressa demais. — Um dragão o levou. Eu matei sessenta. Sabe quantos deles eram *aquele*? — Põe o elmo. — Não sei. Nunca vou saber. Eu parei de perguntar. — E, já na porta, sem se virar: — Faltam seis invernos.
> Deixá-lo ir => ip_fim

# ip_sai taverna HAL
Ele faz que sim, como se esperasse isso. Deixa a boneca na mesa. — Faltam seis — diz.
> Trancar a porta => ip_fim

# ip_sopa taverna HAL
Ele come duas tigelas. <<f.nome>> conta a história da galinha. Haldor ri, e o som o assusta. — É gostosa — ele diz, olhando para a sopa. — Quem fez? — Eu — responde a menina. Ele demora muito para engolir a última colher. — Faltam seis — avisa na porta. — Eu dei a minha palavra também.
fx: A.lig(e,1); f.halSopa=1
> Trancar a porta => ip_fim

# ip_fim taverna MENINA
— Quem é ele? — pergunta <<f.nome>>. Segura a boneca longe do corpo. — Falta seis o quê?
> "Seis invernos. Depois eu explico." => inv9 ;; fx=f.adiou=1
> "Ele mata dragões. Eu também matava." => ip_conta ;; fx=A.lig(e,1);K('Você contou a ela o que era o seu trabalho.',2)

# ip_conta taverna MENINA
Ela não diz nada durante um tempo enorme. — Todos? — pergunta. — Cinco — você responde. — Seis.
Ela conta nos dedos, para no sexto e olha para ele. Vai para o quarto. Não bate a porta. Fecha devagar. De madrugada, você acorda, e ela está em pé ao lado da sua cama, no escuro, olhando. Depois se deita aos seus pés, como um bicho, e dorme.
fx: f.sabe6=1; f.contouTrab=1
> Não se mexer até de manhã => inv9

# inv9 vila MOCA nivel virada loja img=vila
ato: Nono inverno · Onze anos
obj: Não a perder.
fx: f.inv=9; DORME(1); G(80); A.esc(e,1)
sempre: if(!f.i9){ f.i9=1; e.horas=3; }
Onze anos. Ela bate portas agora. Acha tudo ridículo, sobretudo você. Cresceu um palmo e come por três. À noite, sobe no telhado e fica horas olhando para o pico.
— O que tem lá? — Nada — responde <<f.nome>>. — *Tudo* bem?
As costas dela doem. Ela acha que você não percebeu.
?e.horas>0? O inverno tem espaço para **<<e.horas===1?'mais uma coisa':e.horas+' coisas'>>**.
> Subir no telhado com ela => i9_telhado ;; uma ;; custa
> Falar com Oma sobre as costas dela => i9_oma ;; uma ;; custa
> Ler o diário que ela esconde => i9_diario ;; uma ;; custa
> Treinar com ela no pátio => i9_treina ;; uma ;; custa
> Dar a ela o que você trouxe da caverna => i9_coisa ;; uma ;; custa ;; se=f.receitas||f.retrato
> Um dia, ela não volta da escola => i9_some ;; se=e.horas<=0

# i9_telhado telhados MOCA
fx: A.lig(e,2)
Você sobe com dificuldade. Ela não ajuda, mas também não vai embora. — Você já quis pular de um lugar alto? — pergunta. — Não para morrer. Só para... — Ela abre os braços.
> "Já. Uma vez." => i9_t2
> "Desça daí agora." => inv9 ;; fx=A.lig(e,-3);A.raiva(e,1)

# i9_t2 telhados MOCA
— E pulou? — Não — você responde. — Eu não tinha asa. — Ela ri. Depois para de rir e fica muito quieta. — E se alguém tivesse? — pergunta <<f.nome>>.
O vento passa. Ela já não tem medo dele. Você não sabe em que ano foi que ela parou.
> "Então eu ia querer estar perto, na primeira vez." => inv9 ;; fx=A.lig(e,2);f.perto=1

# i9_oma vila OMA
fx: P('dragoes','volta'); f.omaDisse=1
Oma apaga o cachimbo. É a primeira vez que você a vê fazer isso. — Senta — ela diz. — Dragão não nasce. Dragão *acontece*. É uma pessoa em quem não coube mais. A dor procura uma saída. Quando não acha, faz ela mesma.
Ela arregaça a manga. O braço é velho, preto, enrugado. Do cotovelo para cima há marcas redondas, em fileiras perfeitas, como as que ficam na areia quando a água sai. **Cicatrizes de escamas.**
— Eu tive asas durante trinta e um anos — conta Oma. — Queimei uma aldeia. Eu me lembro de cada casa. Aí um dia apareceu um rapaz na boca da caverna, com uma viola, e disse: *a senhora parece triste*. Ficou lá quatro meses. Eu falava, ele ouvia. Foram caindo, uma por uma. — Ela sorri. — Casei com ele, é claro.
— E a menina? — você pergunta. — A menina nasceu de Véspera do jeito que os filhos nascem de quem cria — responde a velha. — Pegou o fogo dela no colo. No décimo segundo, ela vai ter que resolver o que fazer com isso. E **você** também. — Aponta para o seu braço com o cachimbo.
> Contar a Oma tudo o que você nunca contou => inv9 ;; fx=A.esc(e,-2);f.omaOuviu=1;K('Você deixou que Oma ouvisse.',1)
> "Eu matei cinco pessoas." => inv9 ;; fx=A.esc(e,1);f.entendeu=1

# i9_diario taverna
Está debaixo do colchão. *"Hoje caiu uma escama no banho. Guardei. O Teo achou bonita."* Mais adiante: *"Sonhei que eu era grande e que todo mundo era pequeno. Não foi ruim."* E, na última página, sublinhado três vezes: ***"Quem matou a minha mãe tinha cinco riscos na lança. O Mestre Bram tem um livro com o nome de todos."***
Um degrau range. Ela está na porta.
> Devolver o diário e pedir desculpas => i9_pego ;; fx=A.lig(e,-1)
> "Você não devia escrever essas coisas. É perigoso." => i9_pego ;; fx=A.lig(e,-3);A.raiva(e,2)

# i9_pego taverna MOCA
Ela pega o caderno. Está tremendo. O caderno também, e a ponta começa a escurecer. — Era a *única* coisa que era só minha — diz <<f.nome>>. Joga-o no fogo ela mesma, antes que pegue fogo sozinho.
> Ficar do lado de fora da porta dela até ela abrir => inv9 ;; fx=A.lig(e,2);f.esperou=1
> Dar tempo a ela => inv9

# i9_treina vila MOCA
fx: e.h.fio+=2; A.lig(e,1); f.luta=1
Ela é melhor do que você. Vocês dois percebem isso ao mesmo tempo. Ela para com a espada de madeira no seu pescoço e, pela primeira vez, parece assustada. — Você deixou — acusa. — Não — você responde, contente e com medo. *(Seus ataques com arma causam +2 de dano.)*
> Voltar => inv9

# i9_coisa taverna MOCA
?f.retrato? Você põe na mesa o retrato chamuscado. Ela o pega pelas bordas. Uma mulher de olhos cor de mel e dois meninos. — É ela — diz <<f.nome>>. Nunca tinha visto aquele rosto. — É *ela*. — E depois: — Onde você arranjou isto?
?!f.retrato? Você põe na mesa o livro de receitas. Ela o abre. Em cada margem há anotações: *sem cenoura. Mais mel. Hoje ela riu.* Ela passa o dedo pela letra. — Onde você arranjou isto? — pergunta.
> "Na caverna. Eu voltei para enterrá-la." => inv9 ;; fx=f.deuCoisa=1;f.pista9=1;A.lig(e,1)
> "Comprei na feira." => inv9 ;; fx=f.deuCoisa=1;f.mentiu=1

# i9_some neve TEO
ato: Nono inverno · A noite do livro
obj: Encontrar a sua filha.
Escurece. Teo aparece correndo, sem gorro. — Ela pegou o livro do Mestre Bram! — diz ele. — O da Ordem! Tem os nomes. Tem os *riscos*. — Ele está chorando. — **Ela leu o seu nome em voz alta. Depois subiu a montanha.**
A neve do quintal está derretida em forma de pés.
?f.sabe6||f.contou3? Você contou uma parte. Ela já sabia de uma parte. Não sabia *qual* dragão.
> Subir atrás dela => i9_sobe
> Chamar Oma => i9_sobe ;; fx=f.omaVem=1
> Pegar a lança velha antes => i9_sobe ;; fx=f.levouLanca=1;A.raiva(e,2);K('Você foi buscar a sua filha com uma lança na mão.',-3) ;; se=!f.vendeuLanca

# i9_sobe neve
No meio da subida há três homens com o brasão da Ordem. Também seguem os pés derretidos. — Olha só — diz o mais alto. — Esse calor não é de bicho comum. — Então reconhecem você. — Você é {o|a} do sexto risco — diz ele, com respeito. — Veio ajudar?
> "Vim. É por ali." Mandá-los para o lado errado => [int 9 Carismático] i9_engana | i9_luta
> Lutar => i9_cav ;; luta=L('neve',5,'escudeiro:32 escudeiro:30 besteiroO:24',f.omaVem?'omaA':'')

# i9_luta neve
— As pegadas vão para o outro lado — diz ele, devagar.
> Lutar => i9_cav ;; luta=L('neve',5,'escudeiro:32 escudeiro:30 besteiroO:24',f.omaVem?'omaA':'')

# i9_engana neve
Eles agradecem. Um deles bate no seu braço esquerdo, de amigo, e franze a testa ao ouvir o som. Você já está subindo.
> Subir => i9_cav

# i9_cav caverna MOCA virada
fx: f.sabeTudo=1
Ela está sentada onde ficava o ninho.
?f.pico? Está com as mãos em cima da pedra que você pôs ali. — Alguém enterrou ela — diz, sem se virar. — Foi você. — A voz não tem lugar para apoiar. — Você enterrou ela **depois**.
?!f.pico? Os ossos estão em volta, quebrados onde alguém arrancou as presas. — Deixaram ela assim — diz, sem se virar. — Você deixou ela assim.
As paredes pingam. O ar é quase impossível de respirar. — Eu fazia as contas errado — ela continua. — Eu achava que você tinha me *achado*.
> "Fui eu. Eu a matei. Ela me pediu que cuidasse de você." => cv_verdade ;; fx=f.confessou=1;A.lig(e,2);K('Você contou toda a verdade à sua filha.',4)
> "Era o meu trabalho. Eu não sabia." => cv_desculpa ;; fx=A.raiva(e,2);A.lig(e,-1)
> Ajoelhar-se e arregaçar a manga => cv_braco ;; fx=f.confessou=1;f.viuBraco=1;A.lig(e,2);A.esc(e,-1)
> Sentar-se ao lado dela e não dizer nada até ela falar => cv_senta ;; fx=f.confessou=1;A.lig(e,3);A.esc(e,-1)

# cv_verdade caverna MOCA
— O que ela disse? — pergunta <<f.nome>>. Você nunca contou aquilo a ninguém. — Que você não gosta de cenoura — você responde. — Que tem medo do vento, mas diz que não tem. Que, se tossir, é mel.
Ela solta um som que não é choro nem riso. O fogo sai com ele, para cima, uma coluna branca que atravessa o teto da caverna, e lá embaixo, no vale, as pessoas vão dizer que viram uma estrela subir.
> Ficar ali, mesmo queimando => cv_fim ;; fx=DOR(12)
> Recuar até a entrada => cv_fim ;; fx=A.lig(e,-2)

# cv_desculpa caverna MOCA
— Você não *perguntou* — ela diz. É a coisa mais exata que alguém já lhe disse. As lágrimas evaporam antes de cair. — Ela sabia falar. Você podia ter perguntado.
> "Você tem razão." => cv_fim ;; fx=f.confessou=1;A.lig(e,1)
> "Ela era um monstro!" => cv_fim ;; fx=A.lig(e,-4);A.raiva(e,3);K('Você chamou a mãe dela de monstro.',-5)

# cv_braco caverna MOCA
As escamas vão do pulso ao ombro. Têm a cor clara das de Véspera. — Começou naquele dia — você diz. — Quando eu limpei a mão. Cresce mais quando eu digo que está tudo bem.
Ela encosta o dedo numa delas. Está quente. A escama se solta e fica na palma dela, como uma pétala. Embaixo, a pele é rosada e nova e **dói demais**. Você chora feito criança, pela primeira vez em nove invernos. É ela que segura a sua mão.
> Deixar => cv_fim

# cv_senta caverna MOCA
Demora horas. Neva pela abertura do teto. — Ela cantava? — pergunta <<f.nome>>, por fim. — Eu não lembro mais da voz. — Você também ouviu só uma vez — acrescenta, amarga.
— Ouvi — você responde. E tenta imitar. Não a música. O jeito. *Se tossir à noite, é só mel.*
Ela põe as mãos na cabeça e se dobra sobre a pedra. Você continua ali.
> Continuar ali => cv_fim

# cv_fim caverna MOCA
Amanhece. Ela se levanta. Está mais alta, ou é a luz. — Eu odeio você — diz <<f.nome>>, com calma, como quem lê um termômetro. — Eu também não sei morar em outro lugar.
?f.lig>=6? Desce a montanha na sua frente. No trecho mais liso, para, sem se virar, e estende a mão para trás.
?f.lig<6? Desce a montanha na sua frente. No trecho mais liso, você escorrega. Ela espera de costas até ouvir que você se levantou.
Na descida, você conta o que faltava: o décimo segundo inverno, e que ela não pode estar sozinha quando ele chegar. Ela não responde. Mas anda mais devagar.
> Voltar para casa => inv11

# inv11 taverna MOCA nivel loja
ato: Décimo primeiro inverno · A porta fechada
obj: Reconstruir o que der.
fx: f.inv=11; DORME(1); G(80)
sempre: if(!f.i11){ f.i11=1; e.horas=3; }
Vocês passam um ano falando de lenha. De telhado. De sal. Ela tem treze anos e dorme de bruços, porque há duas saliências nas costas. Você ouve quando elas se mexem.
A Ordem está mais perto. Há cartazes. Uma paladina chamada Ysolde montou acampamento na boca do vale e faz perguntas educadas às crianças.
?e.horas>0? Dá para fazer **<<e.horas===1?'mais uma coisa':e.horas+' coisas'>>** antes do último inverno.
> Fazer a sopa de Véspera => n11_sopa ;; uma ;; custa
> Ouvir o que ela tem a dizer, sem se defender => n11_ouve ;; uma ;; custa
> Ir ao acampamento de Ysolde => n11_ys ;; uma ;; custa
> Pedir a Teo que ajude => n11_teo ;; uma ;; custa ;; se=f.teo>=1
> Mandá-la para longe, com dinheiro e um nome falso => n11_longe ;; uma ;; custa
> Contar a Oma tudo o que ainda falta => n11_oma ;; uma ;; custa
> O décimo segundo inverno chega => inv12 ;; se=e.horas<=0

# n11_sopa taverna MOCA
fx: A.lig(e,f.receitas||f.sopa?3:2); f.fezSopa=1
Sem cenoura. Mais mel do que parece razoável. Ela prova. A colher para no ar. — É esta — diz <<f.nome>>. — É *esta*. — Come três tigelas, sem olhar para você, com as lágrimas pingando dentro. Então busca no armário <<v.i1_viagem?'a tigela que ninguém usa há dez anos':'uma tigela a mais'>> e a põe na mesa, no terceiro lugar.
?v.i1_viagem? Ninguém a lava escondido desta vez. Vocês a lavam juntos.
> Voltar => inv11

# n11_ouve taverna MOCA
Ela fala durante quatro noites. É horrível. Diz tudo o que você já tinha pensado sobre si, e algumas coisas em que não tinha pensado. Você só faz que sim. Uma vez, abre a boca para explicar e a fecha.
Na quarta noite, a voz dela acaba. — Pronto — diz, rouca. Parece mais leve. Há duas escamas no chão, do lado da cadeira dela. **E uma do seu lado.**
fx: A.lig(e,3); A.raiva(e,-3); A.esc(e,-2); f.ouviu=1; K('Você ouviu a sua filha por quatro noites, sem se defender.',4)
> Voltar => inv11

# n11_ys acampamento YS
fx: f.ysFalou=1
Ysolde tem uma armadura prateada e a mesa mais organizada que você já viu. — Eu não gosto de matar crianças — ela diz. — Por isso faço direito. — Serve chá. — Haldor me criou, sabia? Depois que um dragão queimou a minha casa. Ele me ensinou que a dor é uma ferramenta.
> "Dragões são pessoas, Ysolde." => [int e.h&&f.retrato?8:10 Carismático] ys_ouve | ys_nega ;; se=T('dragoes')
> Mostrar o braço => ys_braco
> Entregar a sua filha => ys_entrega ;; nota=+500 moedas
> Pôr veneno no chá dela => inv11 ;; fx=f.ysDoente=1;K('Você envenenou Ysolde.',-4)

# ys_ouve acampamento YS
fx: f.ys=2; K('Você fez Ysolde duvidar.',3)
Ela pousa a xícara no pires, muito reta. — O dragão que queimou a minha casa — diz — ficou sentado no meio das cinzas a noite toda. Eu estava no poço. Eu ouvi. Eu contei a Haldor, e ele disse que eu tinha sonhado. — Os olhos dela estão secos e enormes. — **Ele chamava um nome. O dragão. Chamava um nome.**
> Voltar => inv11

# ys_nega acampamento YS
— Todos dizem isso — responde Ysolde, com pena. — Os que se apegam. — Molha a pena. — Quantos anos ela tem agora?
> Voltar => inv11 ;; fx=f.ys=-1

# ys_braco acampamento YS
Ela derruba o chá. Não pega a arma. Aproxima-se devagar. — Não pode ser — diz. — Você é *gente*. — Levanta a mão e a põe em cima do próprio ombro, por baixo da ombreira, e a tira depressa, como se tivesse se queimado.
fx: f.ys=2
> Não dizer nada => inv11

# ys_entrega acampamento YS
Ela lhe dá o dinheiro e um recibo. — É a coisa certa — diz. — Vai doer menos do que parece.
fx: G(500); K('Você vendeu a sua filha à Ordem.',-20)
> Ir para casa e esperar => fim_recibo ;; nota=Final
> Rasgar o recibo e jogar as moedas na mesa => inv11 ;; fx=e.h.moedas=Math.max(0,e.h.moedas-500);f.ys=-1;K('Você rasgou o recibo.',12)

# n11_teo vila TEO
fx: f.teo=3; A.lig(e,1)
Teo tem catorze anos, uma voz que falha e um plano que envolve um celeiro, um cavalo e muita farinha. É um plano péssimo. — Se vierem atrás dela, eu digo que fui eu — conclui. — Você solta fogo, Teo? — Ele pensa. — Eu posso *aprender* — responde.
> Abraçá-lo => inv11

# n11_longe estrada MOCA
Você prepara a mochila: dinheiro, uma carta, um nome que não é o dela. <<f.nome>> olha para aquilo tudo. — Ela disse que eu não podia estar sozinha — fala, baixo. — Você me contou. No décimo segundo. — E desfaz a mochila, peça por peça. — **Você ia me mandar embora sozinha.**
> "Eu tive medo." => inv11 ;; fx=A.lig(e,2);A.esc(e,-1)
> "É para o seu bem." => inv11 ;; fx=A.lig(e,-3);A.raiva(e,2)

# n11_oma vila OMA
fx: A.esc(e,-3); f.omaOuviu=1; P('volta','dragoes')
Você fala dos cinco. Lembra-se de todos, no fim das contas. Um deles tinha uma pulseira. Outro tentou dizer uma palavra, e você achou que era um rosnado. Oma fuma e escuta.
Quando você termina, há um punhado de escamas no chão. Ela as varre. — Boa para adubar roseira — comenta.
> Voltar => inv11

# inv12 vila MOCA nivel virada img=neve
ato: Décimo segundo inverno
obj: Não deixar que ela esteja sozinha.
fx: f.inv=12; DORME(1)
A primeira neve cai numa quinta-feira. Ela acorda você às quatro da manhã. Está em pé no meio do quarto, com a camisola rasgada nas costas, e a camisola está fumegando.
— Está na hora — diz <<f.nome>>. A voz tem duas vozes dentro. — Eu não consigo segurar. — As unhas dela marcaram a madeira da porta. — Está todo mundo dormindo no vale. O Teo está dormindo. **Me tira daqui.**
Lá fora, na boca do vale, soam as cornetas da Ordem.
> "Para o pico. Vamos." => d_sobe
> Pegá-la no colo, como no primeiro dia => d_sobe ;; fx=A.lig(e,1);DOR(8);f.colo=1
> Trancá-la no porão até passar => d_tranca ;; fx=A.raiva(e,3);A.lig(e,-4);K('Você trancou a sua filha no porão.',-7)

# d_tranca masmorra MOCA
A porta aguenta quatro minutos. Quando cai, ela passa por você sem olhar. Metade da casa vai junto. Você corre atrás das pegadas de fogo.
> Correr => d_sobe

# d_sobe neve YS
ato: Décimo segundo inverno · A subida
obj: Chegar ao Pico Branco.
Tochas sobem atrás de vocês. São trinta. Ysolde vai na frente, com o martelo aceso.
?f.ys===2? Quando ela alcança vocês, levanta a mão, e os trinta param. — Quero perguntar uma coisa a ela — diz a paladina. Chega perto de <<f.nome>>, que treme, que solta fumaça, que tem catorze anos. — **Dói?** — pergunta Ysolde. — Dói — responde a sua filha. A paladina apaga o martelo na neve. — Então passem — ela diz. E se vira para os trinta, sozinha no meio do caminho.
?f.ys!==2? — Saia da frente — ela pede. — Por favor. Eu não quero que você veja.
> Continuar a subida => d_haldor ;; se=f.ys===2 ;; fx=K('Ysolde deixou vocês passarem.',1)
> Lutar => d_haldor ;; se=f.ys!==2 ;; luta=L('neve',7,(f.ysDoente?'ysolde:40':'ysolde:58')+' escudeiro:28',(f.lig>=5?'meninaA':'')+(f.omaOuviu?' omaA':''))
> "Vá, {nome}! Eu fico!" => d_fica ;; nota=Ela vai estar sozinha ;; se=f.ys!==2

# d_fica neve MOCA
Ela sobe três passos. Para. Você já está de costas para ela, com a arma na mão. — *Não* — diz <<f.nome>>, com as duas vozes. — Ela falou *sozinha não*. — E volta.
> Lutar juntos => d_haldor ;; fx=A.lig(e,2) ;; luta=L('neve',7,(f.ysDoente?'ysolde:40':'ysolde:58')+' escudeiro:28','meninaA'+(f.omaOuviu?' omaA':''))

# d_haldor caverna HAL virada
ato: Décimo segundo inverno · A caverna
obj: Encarar Mestre Haldor.
Ele já está lá, sentado na pedra, com o elmo no colo. Tem setenta e dois anos. — Eu disse que vinha — fala Haldor.
Olha para <<f.nome>>, curvada, com as asas começando a rasgar a pele. Olha para você. — Você sabia que ia ser assim. Todos sabem. Eu estive doze vezes neste lugar, com doze pais. — Levanta-se, e a armadura range de dentro para fora. — Uma facada. Ela nem acorda. **É a única gentileza que existe.**
Uma das placas do peito dele cai no chão. Embaixo não há camisa. Há escamas cinzentas, trinta anos delas, umas por cima das outras.
> "Mestre. Olhe para o senhor." => ha_olha
> "Fale do Aric." => ha_aric ;; se=f.viuHal||T('haldor')
> Atacá-lo antes que ele chegue nela => ha_vira ;; fx=K('Você atacou Haldor sem deixar que ele falasse.',-1)
> Dar um passo para o lado => fim_gentileza ;; nota=Final ;; fx=K('Você saiu da frente.',-20)

# ha_olha caverna HAL
Ele olha. Parece que nunca tinha olhado. Passa a mão no peito, e o som é de pedra. — Eu uso esta armadura para dormir — diz Haldor, confuso. — Faz trinta anos. Eu achei que era frio.
> "Fale do Aric." => ha_aric ;; fx=P('haldor')
> "O senhor é um deles." => ha_vira ;; fx=P('haldor')

# ha_aric caverna HAL
— Não — ele diz. — Não. — A segunda placa cai. — Ele gostava de nadar. Estava frio, eu disse que estava frio, e ele... Não foi um dragão. — A voz dele racha. — **Não foi um dragão.** Eu disse que foi um dragão, porque um dragão eu podia *matar*.
Sessenta. Sessenta pessoas com sessenta motivos.
O choro começa, e é tarde. São trinta anos de uma vez só. As costas dele se abrem.
> "Continue falando, mestre!" => ha_vira ;; fx=f.halContou=1;K('Você fez Haldor dizer a verdade sobre o filho.',2)
* cura luz | Segurar o rosto dele enquanto ele muda => ha_salvo ;; se=f.halFala||f.halSopa ;; fx=K('Você não largou Haldor.',5);f.halSalvo=1
. Queima. Você não larga. — Ele gostava de nadar — você repete. — E do que mais? — *De sapos* — responde uma voz enorme. — E do que mais?
. Demora até o sol nascer. As escamas caem como neve suja. No fim, no meio delas, há um velho nu, muito pequeno, enrolado na sua capa, falando sem parar de um menino.

# ha_vira caverna
O que sai da armadura é cinza, cego de um olho e do tamanho da caverna. Não reconhece ninguém. **Está procurando um dragão para matar, e há um dragão em toda parte.**
<<f.nome>> grita alguma coisa. Está de quatro, com meia asa aberta. — Atrás de mim! — ela diz.
> Lutar => ha_fim | fim_neve ;; luta=L('covil',8,'haldorD:'+(f.halContou?96:112),(f.lig>=4?'meninaA ':'')+(f.omaOuviu?'omaA':''))

# ha_fim caverna HAL
Ele cai do mesmo jeito que Véspera caiu, de lado, com cuidado. As escamas se soltam. Embaixo há um velho.
— Doze pais — diz Haldor. — Você foi {o primeiro|a primeira} que não saiu da frente. — Procura alguma coisa com a mão no chão. Sua filha entende antes de você. Tira do bolso uma boneca velha e a põe nos dedos dele. — A água estava tão fria — ele conta a ela.
> Fechar os olhos dele => des ;; fx=K('Haldor morreu como gente.',1)

# ha_salvo caverna HAL
— ...e tinha um que ele chamava de Rei — está dizendo Haldor. — Um sapo. — Ele não para nem para respirar. Você acha que não vai parar nunca mais.
Atrás de vocês, uma luz começa a crescer.
> Virar-se => des

# des caverna MOCA virada
ato: O despertar
obj: Estar perto.
<<f.nome>> está de joelhos no lugar do ninho. Vê-se o fogo pela pele, como uma lanterna atrás de um pano. As asas saíram. São claras. — Está *tudo* aqui — ela diz. — Tudo o que eu guardei. Não cabe.
?f.jeito==='falar'? — Você lembra o que a gente faz quando não cabe? — você pergunta. Ela lembra. Fez isso todos os dias, desde os cinco anos.
?f.jeito==='cantar'? Muito baixo, sem perceber, ela está cantarolando.
?f.jeito==='segurar'? Ela está de dentes cerrados, segurando, como você ensinou. **É a pior coisa que você já lhe ensinou.**
?f.jeito==='lutar'? Ela procura um inimigo com os olhos. Foi o que você lhe ensinou a fazer com o fogo. Só há você.
O teto da caverna começa a derreter. Lá embaixo, o vale inteiro está acordado, olhando para cima.
> Pegar a mão dela e perguntar: "Do que você está com raiva?" => ds_fala
> "Voe." => ds_voa
> Segurá-la, para que não mude => [for 11 Forte] ds_segura | ds_voa ;; fx=A.raiva(e,1)
> Três dedos abaixo da asa esquerda => ds_mata ;; nota=Você sabe onde fica
> Abrir a manga e deixar o seu próprio fogo sair => ds_junto ;; se=f.esc>=3

# ds_fala caverna MOCA
Queima tanto que você não sente. — De *você* — ela responde. — De você, de você, de você. Porque você matou ela. Porque eu amo você. Porque eu esqueci a voz dela e não esqueci a sua. — Cada frase é uma labareda. Cada uma sai pela abertura do teto, em vez de ficar.
> "E do que mais?" => ds_mais
> "Me perdoe." => ds_mais ;; fx=f.pediu=1

# ds_mais caverna MOCA
Ela fala. Fala do pano na feira. Da colher. Do dia em que o sal. <<v.i1_vento?'Fala de sentir falta de ter medo do vento, porque era a hora em que você ficava embaixo da mesa. ':'Fala do vento, que ela dizia não temer. '>>A caverna escurece aos poucos. **As escamas começam a cair.**
Chega um momento em que ela pode escolher. Você vê a escolha no rosto dela, inteira, como uma moeda em pé. O fogo é dela agora. Não manda mais em ninguém.
— Eu queria ver lá de cima — diz <<f.nome>>. — Uma vez. E eu também queria jantar.
> "Então vá. A sopa fica no fogo." => fim_sopa ;; nota=Final ;; se=f.lig>=6
> "O que você quiser. De verdade." => fim_voo ;; nota=Final
> "Fique." => fim_gente ;; nota=Final ;; se=f.lig>=4

# ds_segura caverna MOCA
Você a aperta contra o peito com os dois braços. — Fica — você pede. — Fica pequena. Fica. — O fogo não acha a saída. Volta para dentro. Você sente o corpo dela endurecer nos seus braços.
Ela abre os olhos. São cinza. — Pronto — diz, com muita educação. — Passou. Podemos ir para casa.
> Ir para casa => fim_calma ;; nota=Final

# ds_voa caverna MOCA
?f.raiva>=6? Ela olha para o vale. Vê as tochas da Ordem, a feira, o pano com a lança, as crianças que gritavam. Você vê o que ela está vendo. **Ela ficou sozinha com isso durante muito tempo.** As asas se abrem.
?f.raiva<6? As asas se abrem. São maiores do que a caverna. Ela olha para você com os olhos cor de mel, os mesmos, exatamente os mesmos.
> Vê-la ir => fim_cinza ;; nota=Final ;; se=f.raiva>=6
> Vê-la ir => fim_voo ;; nota=Final ;; se=f.raiva<6
> Pôr-se na frente dela, de braços abertos => ds_fala

# ds_mata caverna MOCA
Você tem a faca na mão. Não se lembra de tê-la pegado. Ela vê. Não foge. Só fica olhando, com aquela mesma cara dos três anos, com a colher, esperando para saber que tipo de pessoa você é.
> Fazer => fim_sexto ;; nota=Final ;; fx=K('Você matou a sua filha.',-25)
> Jogar a faca no abismo => ds_fala ;; fx=K('Você jogou a faca fora.',6)

# ds_junto caverna MOCA
Você tira a manga, a camisa. Elas já chegaram ao pescoço. Doze invernos dizendo que estava tudo bem. — Olha — você diz. — Eu também guardei.
Ela põe a mão nas suas escamas. — Você também está com medo — descobre.
— Muito — você responde. E o que estava preso se solta, e as suas costas se abrem, e **não dói nada, e é isso que é terrível**.
> Subir com ela => fim_dois ;; nota=Final
> Falar, enquanto ainda há voz => ds_fala ;; fx=A.esc(e,-4)

! sopa bom 6 dragao-07 neve | A sopa fica no fogo | Ela queria ver lá de cima. E também queria jantar.
Ela sobe. O vale inteiro vê: uma dragoa clara, desajeitada, que bate numa árvore, pede desculpas à árvore e sobe de novo. Alguém grita. Teo grita mais alto: — **É a <<e.f.nome>>! Ela está voando! Eu falei!<<v.i6_teo?' Não era xixi!':''>>**
Você desce sozinh{o|a}, põe três tigelas na mesa e espera. Anoitece. A sopa esfria, e você a esquenta de novo. O segredo é não sair de perto.
Às nove da noite, há um baque no telhado. Depois outro. Uma telha cai. A porta se abre, e lá está ela, enrolada num lençol, descalça, com folhas no cabelo e quinze centímetros mais feliz. — Está ventando *muito* lá em cima — diz a sua filha. — Tive um pouco de medo.
Senta-se. Prova. — Falta mel — ela reclama.

! voo bom 4 dragao-05 neve | Olhos cor de mel | Você criou alguém capaz de ir embora.
Ela dá uma volta em cima do pico, uma em cima da casa e uma, bem baixa, em cima de você, tão perto que o vento derruba o seu chapéu. Depois fica pequena. Depois é uma estrela. Depois não é mais.
Você sobe no telhado todas as noites. Faz isso durante anos. Não conserta mais nada: só fica. As escamas do seu braço caem uma por uma, e cada uma dói, e você as guarda num pote.
Numa manhã de primavera, há um peixe enorme na porta, ainda se debatendo, com marcas de dentes muito cuidadosas. Ao lado, na neve que sobrou, alguém escreveu com uma garra do tamanho do seu braço: ***SEM CENOURA***.

! gente amargo 2 arqueira-02 vila | Duas cicatrizes | Você pediu. Ela ficou.
Ela fecha as asas. Leva muito tempo. No fim, são só duas marcas compridas nas costas, que doem quando muda o tempo.
<<e.f.nome>> cresce. Trabalha com Oma, com ervas. Casa-se com alguém que fala demais. Você ensina a sopa aos seus netos. É uma vida boa, e você sabe disso, e agradece por ela todos os dias.
Só às vezes, no fim da tarde, quando passam gansos, ela para com a roupa molhada na mão e olha para cima até não haver mais nada no céu. Depois vê que você viu. Sorri. — Que frio — diz. **Ela não sente frio desde os três anos.**

! dois amargo 2 dragao-02 neve | Duas sombras no pico | Vocês dois guardaram demais.
Do vale, viram duas. Uma clara e uma cor de ferro. Subiram enroladas uma na outra até sumir nas nuvens.
Dragões vivem muito. As lembranças, menos. No primeiro século, vocês ainda conversam: sobre a feira, sobre a galinha, sobre uma mesa com três tigelas. No segundo, só voam perto.
Um dia, a clara para no ar e olha para você com a cabeça inclinada, educadamente, como quem tenta se lembrar de um nome. Você também não o tem. Mas, quando o vento aperta, **você põe a asa em cima dela, sem saber por quê, e ela deixa, sem saber por quê.**

! calma ruim -3 robo-02 taverna | Está tudo bem | Ela aprendeu a segurar. Aprendeu com você.
Ela nunca mais queimou nada. É a filha que qualquer pessoa pediria. Acorda cedo. Penteia o cabelo. Agradece o jantar.
Você procura a menina que batia portas. Faz piadas ruins. Derruba o sal de propósito. — Eu limpo — ela diz, e limpa.
À noite, você encosta o ouvido na porta do quarto. Não há choro. Não há ronco. Há um som muito baixo, contínuo, como de pedra crescendo. **Pela manhã, quando ela lhe entrega o café, você ouve os dedos dela baterem na xícara. Fazem o mesmo barulho que os de Haldor.**

! cinza ruim -6 dragao-01 vila | Uma vez, na feira | Ela tinha cinco anos e o ar tremia.
A feira é a primeira. Depois o acampamento. Depois a escola, embora ela tenha dado uma volta em cima dela antes, como quem pensa. Havia um rapaz na porta do moinho, acenando com os dois braços, gritando o nome dela.
Quando amanhece, a dragoa está sentada no meio das cinzas. Chama um nome. Chama várias vezes. Ninguém responde.
A Ordem tem um novo mestre, que precisa de gente com experiência. Vêm buscar você em casa. Trazem uma lança. Tem cinco riscos no cabo e espaço para mais um. **Você é a única pessoa que sabe do que ela tem medo.**

! sexto ruim -10 cavaleiro-morte-01 caverna | O sétimo risco | Três dedos abaixo da asa esquerda.
Ela diz a mesma coisa que a primeira disse, com quase a mesma voz. Só que a palavra é outra. É *{pai|mãe}*. Desta vez, não era o sal.
A Ordem faz de você mestre. Seu nome está no livro com letras douradas. As recrutas pedem que você conte como foi, e você conta. Sempre pula uma parte.
Você usa a armadura para dormir. Diz que é por causa do frio. Uma noite, alguém bate na porta: é uma recruta jovem, com {um menino pequeno|uma menina pequena} embaixo da capa. O bebê espirra. Ela espirra logo depois. **Você devia dizer alguma coisa. Olha para a faca.**

! gentileza ruim -9 cavaleiro-07 caverna | A única gentileza | Você só deu um passo para o lado.
Ele é rápido. Tem prática. Ela não acorda.
Haldor limpa a faca e a guarda. — Doze pais — diz ele. — Treze. — Põe a mão no seu ombro, e o som é de pedra contra pedra. Nenhum dos dois comenta.
Você desce a montanha. Há três tigelas na mesa. Você lava as três. Seca. Guarda. No dia seguinte, põe as três na mesa outra vez, e à noite as lava, escondid{o|a} de ninguém, **para parecer que alguém comeu**.

! recibo ruim -10 cavaleiro-08 taverna | Quinhentas moedas | Ysolde faz tudo direito. Até o recibo.
Eles vêm de manhã. São educados. <<e.f.nome>> está à mesa, com a colher na boca. Olha para a armadura prateada, para você, para o papel em cima do armário. Sabe ler. Você insistiu para que ela aprendesse.
Não grita. Põe a colher ao lado da tigela, bem reta. — Deixei o Teo sem resposta — ela diz. — Fala para ele que a resposta é sim.
O dinheiro dá para um telhado novo. É ótimo, não entra vento nenhum. Você passa a noite embaixo da mesa assim mesmo. **<<v.i1_vento?'Ninguém segura o seu dedo.':'Ninguém pergunta o que você está fazendo ali.'>>**

! silencio ruim -10 fantasma-02 caverna | Uma colher na pedra | Ninguém precisava saber.
Você faz o sexto risco no cabo da lança. Bebem ao seu nome. Haldor bebe pouco e não olha para você.
À noite, você ouve. É longe demais, é impossível ouvir, mas ouve: uma colher batendo numa panela vazia, no ritmo de quem tem três anos e fome. Dura quatro noites.
Na quinta, para. **No seu braço esquerdo, a primeira escama é do tamanho de uma moeda.** Você abaixa a manga. Está tudo bem. Amanhã há outro dragão.

! neve amargo 0 urso-04 neve semep | O décimo terceiro lugar | Ela não estava sozinha. Você estava.
Você cai na neve do Pico Branco, no mesmo lugar em que limpou as mãos doze invernos antes. Alguém põe a mão no seu nariz. — Acorda — pede.
Ela carrega você no colo montanha abaixo. Oma cava. Teo não para de falar, porque, se parar, vai ser verdade.
Naquela noite, ela conta tudo a eles: a colher, a feira, o sal. Conta até a voz acabar. Nenhuma escama nasce. **Você tinha ensinado alguma coisa, no fim das contas.**

~ f.teo>=2&&['sopa','voo','gente'].includes(e.fimk) :: **Teo** escreveu um livro sobre dragões. Está quase todo errado e é o melhor que existe.
~ f.teo<0 :: **Teo** foi embora do vale aos quinze anos. Deixou um bilhete embaixo da porta dela. Você o achou primeiro. Entregou onze anos depois.
~ f.ys===2 :: **Ysolde** voltou à Ordem e queimou o livro dos riscos. Depois procurou o poço em que tinha se escondido e ficou ali até lembrar o nome.
~ f.halSalvo :: **Haldor** mora com Oma. Fala de sapos o dia inteiro. Aprendeu a nadar aos setenta e três.
~ !f.halSalvo&&['sopa','voo','gente','dois'].includes(e.fimk) :: **Haldor** foi enterrado na beira de um lago. Na pedra há dois nomes.
~ f.pico&&!['silencio','gentileza','sexto','recibo'].includes(e.fimk) :: **O túmulo de Véspera** tem sempre mel. Ninguém sabe quem leva. São três pessoas diferentes, e cada uma acha que é a única.
~ f.bram :: **Mestre Bram** derrubou tinta em cento e doze cadernos ao longo da carreira.
~ f.desenho&&['sopa','voo','gente'].includes(e.fimk) :: **O desenho manchado** está na parede da cozinha. Só se vê uma asa. É o suficiente.
~ f.fezSopa&&['sopa','gente','voo'].includes(e.fimk) :: **A terceira tigela** nunca mais voltou para o fundo do armário.
~ f.omaOuviu&&!['silencio','gentileza','sexto','recibo','neve'].includes(e.fimk) :: **As roseiras de Oma** são as mais bonitas do vale. Ela diz que é o adubo.
`.replace(/\{nome\}/g,"<<f.nome>>").replace(/<<e\.f\.nome>>/g,"<<f.nome>>"));
})(typeof window!=='undefined'?window:globalThis);
