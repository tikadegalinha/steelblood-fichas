/* Cinco Dias até a Forca: história de estrada. Você é quem executa as sentenças e leva uma condenada à capital. */
(function(raiz){
'use strict';
const M=raiz.M, at=M.at;
Object.assign(M.CRIATURAS,{
 aldeao:{nome:'Aldeão furioso',ret:'campones-09',a:[2,2,1],pv:16,def:7,mov:4,ac:[at('Forcado',{d:1,mais:1})]},
 loboF:{nome:'Lobo faminto',ret:'lobo-03',a:[2,3,1],pv:20,def:8,mov:6,ac:[at('Mordida',{attr:'agi',d:1,mais:2})]},
 terceira:{nome:'Soldado da Terceira',ret:'soldado-01',a:[3,2,1],pv:30,def:9,mov:4,ac:[at('Espada curta',{d:1,mais:4})]},
 terceiraB:{nome:'Besteiro da Terceira',ret:'guarda-08',a:[2,3,1],pv:24,def:8,mov:3,longe:1,ac:[at('Virote',{attr:'agi',d:2,mais:1,alc:9})]},
 otto:{nome:'Sargento Otto',ret:'soldado-04',a:[3,3,2],pv:56,def:10,mov:4,ac:[at('Espada longa',{d:2,mais:2}),at('Golpe de ombro',{d:1,mais:3,ef:'cai',dif:10,cd:3})]},
 ottoA:{nome:'Otto',ret:'soldado-04',a:[3,3,2],pv:54,def:10,mov:4,ac:[at('Espada longa',{d:2,mais:3})]},
 cacador:{nome:'Caçador da Coroa',ret:'assassino-04',a:[2,4,2],pv:32,def:10,mov:5,ac:[at('Lâmina dupla',{attr:'agi',d:1,mais:4})]},
 raposo:{nome:'Raposo, o Caçador',sub:'Trinta anos cobrando sentenças que ninguém assinou',ret:'assassino-01',a:[3,4,3],pv:98,def:10,rd:1,mov:5,chefe:1,ac:[at('Duas lâminas',{attr:'agi',d:2,mais:3}),at('Chuva de facas',{attr:'agi',tipo:'marca',forma:'cone',d:3,mais:3,alc:7,cd:3}),at('Corte no tendão',{attr:'agi',d:1,mais:3,ef:'cai',dif:10,cd:2})]},
 ireneA:{nome:'Irene',ret:'campones-02',a:[2,2,3],pv:36,def:8,mov:4,ac:[at('Pá de forno',{d:2,mais:1})]}});
raiz.CONTAR({id:'forca',nome:'Cinco Dias até a Forca',ret:'campones-02',capa:'estrada',genero:'Estrada · dois inimigos dividindo a mesma fogueira',sub:'Você enforca gente há dezenove anos e nunca conversou com nenhuma delas. Agora precisa atravessar o reino com uma condenada que não para de falar.',pergunta:'Quem usa o capuz?',botao:'Assinar a retirada',morte:'fim_estrada',
 loja:{nome:'Mascate da estrada',fala:'— Eu vendo para quem vai e para quem volta. Para vocês, só ida, não é?'},
 medidas:e=>[['Dia',(e.f.dia||1)+' de 5'],['Irene',(e.f.conf||0)>=5?'confia em você':(e.f.conf||0)>=2?'conversa com você':(e.f.conf||0)<0?'tem medo de você':'observa você'],['Lino',(e.f.lino||0)>=2?'do seu lado':(e.f.lino||0)<0?'com medo':'anotando tudo']],
 relogio:e=>({tit:'A sentença',txt:`Hoje é o dia ${e.f.dia||1}. Irene Valcour deve ser enforcada na capital ao amanhecer do sexto dia.`})},`
@ IRENE Irene Valcour | campones-02
@ LINO Lino, o escrivão | aprendiz-01
@ OTTO Sargento Otto | soldado-04
@ DIRETORA A diretora da prisão | guarda-02
@ BRAZ Braz, o estalajadeiro | comerciante-05
@ VIUVA Dona Celeste | necromante-05
@ MADRE Madre Teodora | sacerdote-07
@ CLARA Clara | campones-04
@ RAPOSO Raposo | assassino-01
@ JUIZ Juiz Aldemar | nobre-03
@ POVO Mulher de Santa Aldina | campones-06
@ RASA Moradora de Pedra Rasa | campones-05
$ trinta Irene envenenou o pão de trinta e um soldados. Todos morreram na mesma noite.
$ linho Um mês antes do casamento, a Terceira Companhia queimou Vale do Linho com a população trancada na igreja. Era a vila de Irene.
$ daniel Seu filho, Daniel, era soldado da Terceira. Ele não morreu de febre, como disseram. Morreu do pão de Irene.
$ porta Alguém da Terceira abriu a porta dos fundos da igreja e tirou nove crianças do fogo.
$ apito Quem abriu a porta foi Daniel, o seu filho. Ele levou as nove crianças para o mosteiro de Santa Teodora.
$ clara Clara, a filha de Irene, está viva. Irene matou trinta e um homens para vingar uma filha que não tinha morrido. Um deles foi quem a salvou.
$ carta A carta lacrada manda enforcar também quem trouxer a condenada, e o escrivão. O juiz quer calar todos os que passaram por Vale do Linho.
$ juiz Foi o Juiz Aldemar quem assinou a ordem de queimar Vale do Linho. O registro de Lino é a única prova.

# inicio masmorra DIRETORA img=prisao
ato: Dia 1 · Prisão de Santa Aldina
obj: Retirar a condenada e levá-la à capital.
O ofício tem três regras. Você aprendeu as três com quem usou o capuz antes de você. *Corda nova para cada um. Nunca deixe que olhem para o seu rosto. Nunca converse.*
Em dezenove anos, você enforcou duzentas e doze pessoas. Não sabe nada sobre nenhuma delas. É por isso que dorme.
A diretora da prisão põe três coisas na mesa: um molho de chaves, uma carta com o lacre do Juiz Aldemar e um papel para você assinar. — Irene Valcour, padeira — ela lê. — Trinta e um homens numa noite. Tem que estar na forca da capital ao amanhecer do sexto dia. A carta vai lacrada e chega lacrada.
Ela espera você assinar. Depois diz, mais baixo: — Se quiser um conselho, tape os ouvidos. Ela fala.
> Assinar e pedir para ver a condenada => cela
> "O que ela fez, exatamente?" => ini_crime ;; fx=P('trinta')
> "Por que não enforcam aqui mesmo?" => ini_porque
> Pesar a carta na mão e olhar o lacre contra a luz => [int 9 Sentidos Aguçados,Ladinagem] ini_lacre | ini_lacre_nao

# ini_crime masmorra DIRETORA img=prisao
— O capitão da Terceira Companhia ia se casar. Encomendou o pão dela, porque era o melhor da região. — A diretora fecha a janela, embora não haja vento. — De madrugada, trinta e um soldados estavam mortos. A noiva só comeu bolo. Encontraram a padeira sentada na cozinha, com as mãos no colo, esperando que alguém viesse prendê-la.
— Ela disse o motivo?
— Disse. Está no processo. — A diretora olha para a carta. — Mandaram que eu queimasse essa página.
> Assinar e descer => cela

# ini_porque masmorra DIRETORA img=prisao
— Eu perguntei a mesma coisa — ela responde. — Tenho forca no pátio, tenho corda. Escrevi ao juiz dizendo isso. Ele respondeu que queria *ver*.
Ela alisa o papel. — O senhor Aldemar nunca assiste a enforcamentos. Tem estômago fraco. Trabalho para ele há onze anos.
> Assinar e descer => cela

# ini_lacre masmorra DIRETORA img=prisao
fx: f.lacre=1; K('Você percebeu que a carta do juiz é grossa demais para uma sentença só.')
Uma sentença de morte cabe em quatro linhas. Você já levou centenas. Esta carta tem duas folhas, e a segunda foi escrita com mais pressa: a pena quase furou o papel.
A diretora vê você olhando. Não diz nada. Estende a mão e vira o lacre para baixo, como quem cobre os olhos de uma criança.
> Assinar e descer => cela

# ini_lacre_nao masmorra DIRETORA img=prisao
O papel é grosso e não deixa passar nada. — Não faça isso — diz a diretora. — O último que abriu uma carta dele está na cela doze.
> Assinar e descer => cela

# cela masmorra IRENE img=prisao
Ela está sentada na cama, com as costas retas e as mãos no colo. É menor do que você esperava. Tem farinha antiga nas rugas dos dedos, daquela que não sai mais.
Você já está de capuz. Ela olha direto para os buracos dos olhos. — Então é você — diz Irene. — Achei que ia ser mais alt{o|a}.
Você não responde. Regra três. Ela estende os pulsos para as correntes sem que ninguém peça. — Cinco dias é muita estrada para ficar em silêncio — ela comenta. — Mas eu falo pelos dois. Você só precisa andar.
> Pôr as correntes apertadas, como manda o regulamento => patio ;; fx=f.conf=-1;K('Você apertou as correntes de Irene até marcar a pele.',-1)
> Pôr as correntes com folga, sem dizer nada => patio ;; fx=f.conf=1
> "Quieta." => patio ;; fx=f.conf=0;f.falou1=1

# patio vila POVO
obj: Sair de Santa Aldina.
No pátio esperam os outros dois. O **Sargento Otto**, da guarda da Coroa, tem o rosto fechado e uma cicatriz de queimadura que sobe do pescoço até a orelha. O **escrivão Lino** tem dezoito anos, um cavalo que não sabe montar e uma caixa de papel amarrada nas costas. — A lei pede que eu anote tudo — ele explica. — Do portão da prisão até o cadafalso. Tudo o que for dito.
— Tudo? — pergunta Irene, interessada. É a primeira vez que você vê alguém condenado ficar contente.
Do lado de fora do portão há umas cinquenta pessoas. Alguém avisou. Uma mulher está na frente, com uma pedra em cada mão. — Meu irmão era da Terceira! — ela grita. — **Me dá ela aqui! Economiza a viagem!**
> Avançar com a carroça e deixar que joguem => pedras ;; fx=f.pedras=1
> Pôr-se entre Irene e a multidão => [for 9 Forte] pat_parou | pat_bate
> Tirar o capuz e falar com a mulher => [int 9 Carismático] pat_fala | pat_bate
* protecao | Receber as pedras no lugar dela => estrada1 ;; fx=DOR(6);f.conf=(f.conf||0)+2;K('Você recebeu no corpo as pedras que eram de Irene.',3)
. Você anda ao lado da carroça, devagar, do lado de onde vêm as pedras. São onze. *(Você perde 6 de vida.)* Nenhuma acerta a mulher acorrentada.
. Já na estrada, Irene rasga uma tira da própria saia, molha na boca e estende para você. — Tem sangue na sua orelha — diz. Você não pega o pano. Ela o deixa no banco, entre vocês dois. Depois de uma hora, você pega.

# pedras vila
fx: K('Você deixou que apedrejassem Irene na saída da cidade.',-2)
Ela abaixa a cabeça e não reclama. A quarta pedra abre um corte acima do olho. Lino tenta anotar e a pena quebra.
Quando a cidade fica para trás, Irene limpa o rosto no ombro. — A de vestido azul não jogou — ela diz. — Ficou com a pedra na mão o tempo todo. Põe isso também, menino. — Lino olha para você, para saber se pode. Depois escreve.
> Seguir viagem => estrada1

# pat_parou vila
fx: f.conf=(f.conf||0)+1; K('Você segurou a multidão sem machucar ninguém.',2)
Você põe a mão no peito do primeiro homem e empurra. Não com força. Só o bastante para ele perceber que há mais de onde veio aquilo.
As pessoas conhecem o capuz. Ninguém gosta de ficar perto dele. O espaço se abre em volta de você como sempre se abriu: na feira, na igreja, na escola do seu filho.
> Passar com a carroça => estrada1

# pat_fala vila POVO
fx: f.conf=(f.conf||0)+1; f.rosto=1; K('Você mostrou o rosto à multidão. Em dezenove anos, nunca tinha feito isso.',2)
O silêncio cai assim que o pano sai da sua cabeça. Eles esperavam outra coisa. Uma cicatriz, talvez. Chifres.
— Meu filho também era soldado — você diz à mulher. — Morreu na primavera. Eu sei o que está nas suas mãos. Isso não vai fazer ficar mais leve. — Ela olha para as pedras como se alguém as tivesse posto ali.
Quando a carroça passa, Irene está olhando para você de outro jeito. — Que companhia? — ela pergunta. — O seu filho. — Você põe o capuz de volta. Era a terceira regra, e você já a quebrou.
> Seguir viagem => estrada1

# pat_bate vila
As primeiras pedras voam. Três homens pulam na carroça ao mesmo tempo. Um deles tem uma corda. Trouxe de casa.
> Defender a condenada => pat_fim ;; luta=L('vila',1,'aldeao:14 aldeao:14 aldeao:16')
> Entregar um deles à multidão como distração e fugir => pat_foge ;; nota=Empurrar o homem da corda para baixo da roda ;; fx=K('Você jogou um homem embaixo da roda da carroça para conseguir passar.',-4)

# pat_fim vila
fx: K('Você bateu em gente enlutada para proteger a mulher que os enlutou.',0)
Eles não sabem brigar. Isso torna tudo pior. O último fica sentado no chão, com a corda no colo, chorando de raiva.
Otto não ajudou. Ficou de braços cruzados ao lado do cavalo. — Eu fui contratado para ela chegar viva à capital — ele diz. — Ninguém falou de *você*.
> Seguir viagem => estrada1

# pat_foge vila
fx: f.lino=-1; f.conf=(f.conf||0)-1
O barulho da roda é baixo. O grito, não. A multidão corre para ele, e a estrada fica livre.
Lino anota. A mão dele treme tanto que a letra não parece de gente. Irene olha para trás até a curva. — Ele tinha uns sapatos novos — ela diz.
> Seguir viagem => estrada1

# estrada1 estrada IRENE nivel
ato: Dia 1 · A estrada do norte
obj: Chegar ao primeiro acampamento antes de escurecer.
A estrada corre entre campos de cevada. Otto vai na frente. Lino, atrás, luta com o cavalo. Você conduz a carroça, e ela vai no banco ao seu lado, porque o regulamento diz que a condenada nunca pode ficar fora do alcance do seu braço.
Ela fala. Fala do trigo, que este ano veio pequeno. Do cavalo de Lino, que está com a ferradura solta. Do jeito certo de sovar massa em dia úmido. Não fala de si nem do que fez. Fala como quem encontrou um vizinho na estrada.
— Tem uma coisa que eu queria pedir — ela diz no fim da tarde. — Não é fugir. Eu não vou fugir. É que na cadeia não me deixavam mexer no fogo. **Deixa eu fazer o pão hoje à noite?**
> Continuar olhando para a estrada => e1_cala
> "Trinta e um homens comeram do seu pão." => e1_pao
> "Se der tempo de achar farinha." => e1_sim ;; fx=f.conf=(f.conf||0)+1;f.pao=1

# e1_cala estrada LINO
Ela espera um pouco e faz que sim com a cabeça, como se fosse uma resposta.
Lino emparelha o cavalo com a carroça. — Eu preciso anotar o pedido — ele diz, sem jeito. — "A condenada pediu para fazer pão. O executor não respondeu." Está certo assim? — Ele fica esperando. Você percebe que o rapaz não está perguntando sobre a frase.
> "Está certo." => ferradura
> "Escreva que eu vou pensar." => ferradura ;; fx=f.pao=1;f.lino=(f.lino||0)+1

# e1_pao estrada IRENE
fx: P('trinta')
— Comeram — ela concorda. — E elogiaram. — Não há orgulho nisso, nem remorso. Ela olha para as próprias mãos. — Trinta e um. Eu tinha feito quarenta, para sobrar. O capitão gostava de levar para a manhã seguinte.
Depois de um tempo, diz: — O seu eu faria na sua frente. Você ia ver tudo o que entra. E eu comia primeiro.
> "Está bem." => ferradura ;; fx=f.pao=1;f.conf=(f.conf||0)+1
> "Não." => ferradura

# e1_sim estrada IRENE
Ela sorri, e você vê que lhe falta um dente do lado esquerdo. — O último foi num chute — ela explica, sem que você pergunte. — No interrogatório. Eu já tinha confessado. O moço chutou assim mesmo, porque tinha vindo de longe.
> Seguir => ferradura

# ferradura estrada LINO
O cavalo de Lino para no meio da estrada. A ferradura caiu, como ela disse que ia cair. Otto xinga. São duas léguas até o próximo ferreiro, e a noite está perto.
— Eu sei pôr — diz Irene. — Meu marido era ferrador. Mas preciso das mãos. — Ela levanta as correntes.
Otto põe a mão no cabo da espada. — Nem pense — ele diz a você.
> Soltar as mãos dela => fer_solta ;; fx=f.conf=(f.conf||0)+1;f.solta1=1
> Fazer você mesm{o|a}, seguindo as instruções dela => [int 8 Genialidade] fer_faz | fer_erra
> Deixar o cavalo e seguir com Lino na carroça => fer_larga ;; fx=f.lino=(f.lino||0)-1
* animal | Deixar que Cinza acalme o cavalo enquanto ela orienta => camp1 ;; fx=f.lino=(f.lino||0)+1;f.conf=(f.conf||0)+1
. O lobo se deita na frente do cavalo, com a barriga para cima. Ninguém ali tinha visto um lobo fazer isso, e o cavalo também não. Ele para de tremer.
. Irene dita e você martela. Seis cravos. Lino segura a pata e ri de nervoso. É a primeira risada daquela estrada.

# fer_solta estrada IRENE
As correntes caem no colo dela. Irene esfrega os pulsos, desce, levanta a pata do cavalo e trabalha rápido, com quatro pregos na boca. Você fica a dois passos, com a arma na mão. Otto fica a três.
Ela bate o último cravo, passa a mão no pescoço do bicho e volta para o banco. Estende os pulsos.
— Pronto — diz. E, para Otto: — Pode soltar a espada, sargento. Eu já ia ser enforcada mesmo. Fugir de quê?
> Prender as correntes de novo, com folga => camp1
> Deixar sem correntes até o acampamento => camp1 ;; fx=f.conf=(f.conf||0)+1;f.semcorrente=1;K('Você deixou Irene viajar sem correntes.',1)

# fer_faz estrada IRENE
— Mais para dentro. Não, para dentro dele, não seu. Isso. — Ela orienta do alto da carroça, inclinada para a frente. O cravo entra reto. Lino bate palmas e depois fica vermelho.
— Você tem mão boa — diz Irene. — Faz mais alguma coisa com ela, além daquilo? — Você entalhava apitos de madeira para o seu filho. Não diz isso.
> Seguir => camp1

# fer_erra estrada
fx: DOR(4)
O cavalo escoiceia. Acerta a sua coxa. *(Você perde 4 de vida.)* Lino corre para ajudar e leva outro.
Quando finalmente dá certo, já é quase noite, e Irene morde os lábios para não rir. — Desculpe — ela diz. — Fazia tempo.
> Seguir => camp1

# fer_larga estrada LINO
O cavalo fica no meio da estrada, com três ferraduras, olhando vocês se afastarem. Lino não diz nada. Era do pai dele. Ele tinha contado isso de manhã, e ninguém respondeu.
> Seguir => camp1

# camp1 floresta IRENE loja
ato: Dia 1 · Noite
obj: Passar a primeira noite.
Vocês acampam numa clareira. Um mascate já estava ali, com a carroça cheia de panelas, e aceita dividir o fogo em troca de companhia. Ele descobre quem são vocês e muda de lado da fogueira.
?f.pao? Você compra farinha dele. Irene pede água morna, sal e uma pedra lisa. Faz tudo devagar, com os braços esticados para longe do corpo, para que você veja cada coisa que entra. A massa descansa perto das brasas. O cheiro atravessa a clareira, e até Otto levanta a cabeça.
?!f.pao? A comida é carne seca. Irene mastiga olhando para o fogo como quem olha para uma casa onde já morou.
Lino pousa a pena. — Dona Irene — ele diz —, eu tenho que perguntar, para o registro. A senhora se arrepende?
> Mandar Lino calar a boca => c1_cala
> Deixar que ela responda => c1_responde
> Provar o pão antes de qualquer resposta => c1_prova ;; se=f.pao

# c1_cala floresta LINO
fx: f.lino=(f.lino||0)-1
— Sim, senhor{|a} — ele diz. Escreve mais uma linha e fecha a caixa.
Irene se deita de costas para o fogo. — Ele só quer fazer direito — ela diz, para o escuro. — É raro. Você devia deixar.
> Ficar com o primeiro turno de guarda => noite1

# c1_responde floresta IRENE
fx: P('trinta')
Ela pensa de verdade. Leva tanto tempo que a pena de Lino pinga no papel.
— Eu me arrependo de uma coisa — diz Irene. — O padeiro ajudante, o Zeca. Tinha doze anos. Ele provou a massa. Provava sempre. — Ela estica as pernas. — Fiz ele vomitar com água de sal a noite inteira. Sobreviveu. Mas eu tinha pensado em tudo, menos nele. Quem pensa em tudo, menos numa criança, não pensou em nada.
— E os trinta e um? — pergunta Lino.
— Pergunte no terceiro dia — ela diz. — A gente vai passar por lá.
> Ficar com o primeiro turno de guarda => noite1

# c1_prova floresta IRENE
fx: f.comeu=1; f.conf=(f.conf||0)+2; K('Você comeu do pão da mulher que envenenou trinta e um homens.',1)
Ela parte o primeiro pedaço, come, mostra a língua vazia. Estende o outro. O mascate faz o sinal contra mau-olhado.
Você levanta o capuz só até o nariz e morde. A casca estala. Por dentro está quente, e tem um gosto que você conhece de algum lugar, de uma cozinha, de uma mesa com três lugares. Você não come alguma coisa quente feita por outra pessoa desde a primavera.
Ninguém fala. Otto olha para você como se esperasse que caísse. Depois estende a mão e pede um pedaço. Irene hesita antes de dar. Foi só um instante, mas você viu. **Ela não quis dar o pão a ele.**
> Ficar com o primeiro turno de guarda => noite1 ;; fx=f.viuOtto=1

# noite1 floresta IRENE
Todos dormem, menos vocês dois. A corrente dela está presa ao seu tornozelo. É o regulamento, e é o que faz as noites serem longas.
?!v.pat_fala? — Você tem família? — ela pergunta, baixo.
?v.pat_fala? — O soldado de quem você falou no portão — ela diz, baixo. — Ele tinha alguém além de você?
> Não responder => n1_lobos
> "Tive um filho." => n1_filho ;; fx=f.conf=(f.conf||0)+1;f.contou=1
> "E você?" => n1_ela ;; fx=f.conf=(f.conf||0)+1

# n1_filho floresta IRENE
— Teve — ela repete. — Como se chamava?
Você demora. Faz meses que não diz em voz alta. — Daniel. Tinha vinte e um anos. Era soldado. Morreu de febre, no serviço. Mandaram a espada e uma carta de cinco linhas.
Irene não diz que sente muito. — Cinco linhas — ela repete, com uma espécie de raiva cansada. — Que mão fria. — E depois: — O que ele gostava de comer?
Ninguém tinha perguntado isso. Você abre a boca para responder, e é então que os cavalos começam a relinchar.
> Levantar-se com a arma na mão => n1_lobos

# n1_ela floresta IRENE
— Tive uma filha — ela diz. — Clara. Nove anos. Falava dormindo. Ria dormindo. Eu ficava acordada para ouvir. — Ela puxa a coberta até o queixo. — O pai dela morreu quando era bebê. Éramos só nós duas e o forno.
Você espera a frase seguinte. Ela não vem. Na sua profissão, você aprendeu a reconhecer o tamanho de um silêncio. Este é do tamanho de uma criança.
Os cavalos começam a relinchar.
> Levantar-se com a arma na mão => n1_lobos

# n1_lobos floresta
São lobos, magros, com as costelas à mostra. O inverno passado foi longo. Um deles já tem os dentes no arreio do cavalo. Outro olha para Lino, que dorme de boca aberta.
Irene puxa a corrente. — **Me solta** — ela diz. — Ou pelo menos me dá alguma coisa para segurar!
> Soltá-la e lutar juntos => n1_fim ;; fx=f.lutouJunto=1;f.conf=(f.conf||0)+1 ;; luta=L('floresta',2,'loboF loboF loboF:26:Loba_velha','ireneA')
> Lutar com a corrente no tornozelo => n1_fim ;; luta=L('floresta',2,'loboF:16 loboF:16 loboF:18:Loba_velha')
> Jogar o resto da comida para longe => [int 9 Sentidos Aguçados,Companheiro Animal] n1_comida | n1_preso
* fogo luz | Fazer a fogueira subir até as copas => dia2 ;; fx=f.lino=(f.lino||0)+1
. A clareira fica clara como o meio-dia. Os lobos recuam com os olhos brilhando, sentam-se na beira das árvores e, um por um, desistem.
. Lino acordou e viu. Não pega a pena. — Isso eu não vou anotar — ele diz. — Eles queimam gente por isso, no sul.

# n1_preso floresta
A loba nem olha para a carne. Ela escolheu Lino.
> Lutar => n1_fim ;; luta=L('floresta',2,'loboF loboF:16','','i')

# n1_comida floresta
fx: f.fome=1; K('Você alimentou os lobos em vez de matá-los.',1)
A carne seca cai entre as árvores. Há um momento em que tudo pode acontecer. Depois a loba velha vira a cabeça, e os outros a seguem.
— Vão passar fome amanhã — diz Otto, acordado o tempo todo, sem ter se mexido. — Nós, eu digo.
> Dormir o que der => dia2

# n1_fim floresta
?f.lutouJunto? Irene está de pé, com a pá de forno do mascate nas duas mãos, ofegante. Havia uma saída livre atrás dela o tempo inteiro. A corrente está no chão. Você olha para a corrente, e ela também. — Está frio lá na mata — ela diz, e se senta de novo perto do fogo.
?!f.lutouJunto? Você tem um corte fundo no tornozelo, no lugar da corrente. Irene o amarra com a barra da saia. — Teimosia também sangra — ela comenta.
Lino está encostado numa árvore, abraçado à caixa de papel. Protegeu o registro com o corpo. Só depois se lembrou de que tinha um corpo.
> Dormir o que der => dia2

# dia2 ponte LINO nivel img=ponte
ato: Dia 2 · O rio
obj: Atravessar o rio com a carroça.
sempre: f.dia=2
fx: DORME(1)
?f.fome? O café da manhã é água quente. Ninguém comenta.
A ponte está quase inteira. "Quase" é a palavra de Otto. O rio subiu com o degelo e bate nas tábuas por baixo. A outra passagem fica a um dia de distância, e vocês não têm um dia.
— Ela vai a pé, na frente — diz Otto. — Se cair, cai com as correntes. Resolve o problema de todo mundo. — Ele está sorrindo, mas ninguém mais está.
> Mandar Irene na frente, como Otto disse => r_frente ;; fx=f.conf=(f.conf||0)-1;K('Você usou Irene para testar a ponte.',-2)
> Atravessar primeiro, a pé, testando as tábuas => [agi 9 Acrobacia] r_primeiro | r_quebra
> Levar a carroça depressa, sem parar => r_quebra
* agua | Baixar a força do rio com um gesto => margem ;; fx=f.lino=(f.lino||0)+1
. A água obedece devagar, contrariada, como um cachorro grande. As tábuas param de tremer. Vocês passam com o rio encolhido dos dois lados.
. Quando a última roda toca a margem, você solta. A ponte vai embora inteira, rio abaixo. — Bom — diz Irene —, ninguém volta por aqui.

# r_frente ponte IRENE img=ponte
Ela não discute. Tira os sapatos, para sentir a madeira, e vai. Na metade, para e olha para baixo. Fica ali por tempo demais.
Você conhece aquele jeito de olhar para baixo. Já o viu do alto do cadafalso. — Irene — você diz. É a primeira vez que usa o nome dela.
Ela pisca. Continua andando. Do outro lado, senta-se numa pedra e calça os sapatos. — Pode vir — diz. — Aguenta.
> Atravessar com a carroça => r_quebra

# r_primeiro ponte img=ponte
Você acha as três tábuas podres e as marca com carvão. A carroça passa devagar, desviando de cada uma. Já está com as rodas da frente na margem quando o cavalo de Lino se assusta com um tronco que bate no pilar.
O cavalo empina. Lino cai. Cai para o lado errado.
> Correr para a beira => r_agua

# r_quebra ponte img=ponte
A roda de trás afunda. A tábua estala, a carroça tomba para o lado e Lino, que vinha segurando o cavalo pela rédea, é puxado junto. Ele não grita. Olha para você, muito surpreso, e some na água marrom com a caixa de papel amarrada nas costas.
> Correr para a beira => r_agua

# r_agua ponte LINO img=ponte
A caixa é de madeira e puxa Lino para baixo. Ele aparece uma vez. Duas. Otto já está de braços cruzados. — Escrivão se arranja outro — ele diz.
Irene está na borda, com as mãos presas. — **Ele não sabe nadar!** — ela grita. — Ele me disse! Ele me disse ontem! — E estende as correntes para você.
> Pular atrás dele => [for 9 Forte,Acrobacia] r_salva | r_afoga
> Soltar Irene, que já está tirando o casaco => r_irene ;; fx=f.conf=(f.conf||0)+2;f.ireneSalvou=1
> Jogar uma corda => [agi 9 Sentidos Aguçados] r_salva | r_irene
> Não fazer nada. "Escrivão se arranja outro" => r_morre ;; nota=Sem registro, ninguém vai saber o que acontece nesta estrada ;; fx=f.linoMorto=1;f.conf=(f.conf||0)-3;K('Você ficou olhando Lino se afogar.',-8)

# r_salva ponte LINO img=ponte
fx: f.lino=(f.lino||0)+2; K('Você tirou Lino do rio.',3)
Você o arrasta pela gola até as pedras. Ele tosse água e, assim que consegue respirar, tenta voltar. — O registro — ele diz. — O registro! — A caixa está presa num galho, a dez passos, abrindo-se devagar.
> Buscar a caixa também => r_caixa ;; fx=f.registro=1;DOR(5)
> Segurá-lo no chão. "É papel" => r_papel

# r_afoga ponte IRENE img=ponte
fx: DOR(8); f.ireneSalvou=1; f.lino=(f.lino||0)+1; f.conf=(f.conf||0)+2
A corrente do rio é mais forte do que você pensava. *(Você perde 8 de vida.)* Você alcança a manga de Lino, e agora são dois se afogando.
Alguma coisa bate na sua mão. É uma corrente. Do outro lado dela, com os pés enterrados no barro e os pulsos sangrando, Irene puxa. Ela pesa a metade do que vocês dois pesam. **Puxa assim mesmo.**
> Deixar-se puxar => r_caixa2

# r_irene ponte IRENE img=ponte
Ela pula sem pensar. Some. Você conta até vinte e já está calculando como vai explicar isso à capital quando ela aparece cinquenta passos abaixo, com o rapaz preso pelo cabelo.
A margem de lá é de mata fechada. Ela está solta. Vocês três estão do lado errado de um rio cheio. Irene vira Lino de lado, bate nas costas dele até a água sair e olha para você por cima da correnteza.
Depois se senta e espera vocês chegarem.
> Dar a volta e alcançá-los => r_caixa2 ;; fx=f.lino=(f.lino||0)+1

# r_morre ponte IRENE img=ponte
A mão dele aparece mais uma vez, aberta. Depois é só um rio.
Irene não grita. Vira-se para você, devagar. — Dezoito anos — ela diz. — A mãe dele engoma os colarinhos. Ele me mostrou. — Ela sobe na carroça e estende os pulsos para as correntes, bem na sua frente. — Aperta. Aperta bastante. Eu quero me lembrar de com quem estou viajando.
> Seguir viagem => margem

# r_caixa ponte LINO img=ponte
*(Você perde 5 de vida.)* A caixa está meio aberta, mas a tampa encerada segurou quase tudo. Lino abraça a madeira molhada e chora sem vergonha nenhuma.
— É a única coisa que eu faço direito — ele explica. — As pessoas morrem e ninguém escreve como foi. Meu avô foi enforcado. Na família, cada um conta de um jeito. — Ele limpa o nariz. — O senhor{|a} talvez conheça. Foi há dezessete anos.
Você conhece. Foi o número nove.
> Não dizer nada => margem ;; fx=f.avo=1
> "Ele pediu para não ficar de costas para o sol." => margem ;; fx=f.avo=2;f.lino=(f.lino||0)+2;K('Você contou a Lino como o avô dele morreu.',2)

# r_caixa2 ponte LINO img=ponte
fx: f.registro=1; f.lino=(f.lino||0)+1
A caixa ficou presa nas costas dele o tempo todo. As primeiras folhas viraram mingau. O resto se salvou. Lino as separa uma por uma, estendendo-as na grama, com os lábios roxos.
Ele escreve ainda tremendo. Você lê por cima do ombro dele: *"Dia 2. O escrivão caiu no rio. Foi tirado por Irene Valcour, condenada, que podia ter fugido e não fugiu."* Ele sublinha a última parte. Depois olha para você, desafiando você a mandar riscar.
> Deixar como está => margem
> "Escreva também que ela estava sem correntes porque eu tirei." => margem ;; fx=f.lino=(f.lino||0)+1

# r_papel ponte LINO img=ponte
A caixa se abre. As folhas saem uma atrás da outra, brancas, e descem o rio como patos. Lino olha até não haver mais nenhuma.
— Eu consigo refazer — ele diz. — Eu lembro de tudo. É só isso que eu sei fazer: lembrar. — Ele pega o papel de embrulho do mascate e recomeça da primeira linha.
> Seguir viagem => margem

# margem floresta OTTO
obj: Chegar à estalagem antes da noite.
A trilha do outro lado sobe por um bosque de faias. Otto espera Irene ficar para trás com a carroça e emparelha o cavalo com você.
— Posso falar uma coisa, de profissional para profissional? — Ele não espera a resposta. — Você está se afeiçoando. Acontece. O problema é que amanhã a gente passa pelo Vale do Linho, e lá ela vai contar uma história. É uma história boa. Faz todo mundo chorar. — Ele coça a queimadura do pescoço. — Não acredite.
?f.viuOtto? Você se lembra de como Irene hesitou antes de dar pão a ele.
> "Como você sabe que história ela vai contar?" => [int 9 Sentidos Aguçados,Carismático] m_otto | m_nada
> "Onde arranjou essa queimadura?" => m_queima
> "Obrigado pelo aviso." => ald ;; fx=f.ottoAmigo=1

# m_otto floresta OTTO
fx: f.desconfia=1
O cavalo dele dá quatro passos antes de ele responder. — Li o processo.
— A página foi queimada — você diz.
Otto sorri com metade da boca. A outra metade não se mexe, por causa da cicatriz. — Então alguém me contou — ele diz, e esporeia o cavalo.
> Guardar isso => ald

# m_queima floresta OTTO
fx: f.desconfia=1
— Forno — ele responde, rápido demais. Depois ri. — Que ironia, não é? — E some na curva.
Irene viu a conversa de longe. — Ele perguntou de mim? — quer saber. — Disse que você ia contar uma história. — Ela olha para as costas do sargento por muito tempo. — Vou — ela diz. — Mas não sou eu que devia contar.
> Seguir => ald

# m_nada floresta OTTO
— Todo condenado tem uma história — ele responde, e boceja. — Você ia saber disso, se conversasse com eles.
> Seguir => ald

# ald vila RASA
ato: Dia 2 · Pedra Rasa
obj: Atravessar o povoado de Pedra Rasa.
O povoado tem doze casas e um poço. Quando veem o capuz, as pessoas não fogem. Correm **na sua direção**. Uma velha beija a sua mão. — Graças a Deus — ela diz. — A gente escreveu para a capital faz três meses.
Na praça há um poste, uma corda torta e um garoto amarrado, com um saco de farinha pendurado no pescoço. Deve ter quinze anos. — Roubou do celeiro comum — explica o chefe do povoado. — Duas vezes. Decidimos tudo direitinho, por votação. Mas ninguém aqui sabe fazer o nó. — Ele abaixa a voz. — Tentamos ontem. **Não deu certo. Ele ficou muito tempo.**
O garoto tem uma marca roxa em volta do pescoço. Olha para o seu capuz com alívio.
> "Eu só cumpro sentença assinada por juiz." => al_lei
> Perguntar ao garoto por que ele roubou => al_garoto
> Ensinar o nó ao chefe e seguir viagem => al_no ;; fx=f.no=1;K('Você ensinou um povoado inteiro a dar o nó da forca.',-5)
> Cobrar pelo serviço, como manda a tabela => al_cobra ;; nota=+60 moedas

# al_lei vila RASA
— Então o senhor{|a} assina — diz o chefe, estendendo uma pena. Fala a sério. Todos falam a sério. Para eles, você é o mais perto da lei que já passou por aquela rua.
Irene assiste da carroça, com os braços apoiados nos joelhos. — Eles não são maus — ela comenta. — Estão com fome. É pior. Gente má a gente sabe onde mora.
> Perguntar ao garoto por que ele roubou => al_garoto
> Escrever no papel: "Inocente" => al_escreve

# al_escreve vila RASA
O chefe lê devagar, movendo os lábios. — Mas ele roubou — diz. — Está escrito — você responde. Eles se olham. Um papel é um papel.
Um homem grande, com o braço enfaixado, não se conforma. — A minha mulher está comendo casca de árvore — ele diz. — Eu não sei ler. — E puxa um machado do cepo. Outros dois vão atrás dele.
> Segurá-los => al_fim ;; luta=L('vila',3,'aldeao:26:Homem_do_machado aldeao:20 aldeao:20')
> "Quantos sacos sumiram, e quantos vocês acharam com ele?" => [int 9 Genialidade,Carismático] al_conta | al_briga

# al_garoto vila LINO
O nome dele é Miguel. Ele fala rouco, por causa da corda. — A primeira vez fui eu — ele diz. — Foi um punhado. Era para a minha irmã. A segunda não fui, mas ninguém ia acreditar. — Dá de ombros. — Agora tanto faz. Ela morreu na terça.
?!f.linoMorto? Lino já desceu do cavalo e está andando em volta do celeiro. — A porta foi forçada por dentro — ele diz, em voz baixa. — Quem tem a chave?
?f.linoMorto? Você olha para a porta do celeiro. A madeira está lascada do lado errado. Foi forçada **por dentro**, por alguém que já estava lá e quis que parecesse roubo.
O chefe do povoado põe a mão no bolso, e o bolso faz barulho.
> "Quantos sacos sumiram, e quantos vocês acharam com ele?" => [int 8 Genialidade,Carismático] al_conta | al_briga
> Puxar o chefe para um canto e cobrar pelo segredo => al_cobra2 ;; nota=+80 moedas ;; fx=G(80);f.chefeSolto=1;K('Você descobriu quem roubava o povoado e cobrou para não contar.',-6)
> Cortar as cordas e pôr o garoto na carroça => al_briga ;; fx=f.miguel=1
* golpe | Arrancar o poste do chão => al_conta ;; fx=f.miguel=1;K('Você arrancou a forca de Pedra Rasa do chão com as mãos.',2)
. O poste sai com raiz e tudo. Você o parte no joelho e joga os pedaços ao lado do poço. — Lenha — diz. — Vocês estavam precisando.
. Ninguém respira. Depois uma criança pega um dos pedaços e o leva para casa. É como se alguém tivesse aberto uma janela.

# al_conta vila RASA
— Doze sacos — diz a velha. — E achamos um punhado. — Ela ouve o que acabou de dizer. — Um *punhado* — repete, mais alto.
As cabeças se viram para o chefe, uma por uma. Ele começa a explicar. Fala de reservas, de precaução, do inverno que vem. A cada frase, dá um passo para trás. Doze sacos estão embaixo da cama dele.
Alguém já está desamarrando o garoto. E alguém, com a mesma corda na mão, já está olhando para o chefe.
> "Não. Hoje, não." => al_chefe ;; fx=f.miguel=1;K('Você salvou um garoto da forca e impediu que pusessem outro no lugar.',4)
> Deixar que eles resolvam => al_troca ;; fx=f.no=1;f.miguel=1;K('Você salvou um inocente e deixou enforcarem o culpado sem julgamento.',-1)

# al_briga vila
As palavras não bastam. Eles estão há três meses esperando que alguém resolvesse aquilo. Um homem grande, de braço enfaixado, puxa um machado do cepo.
> Lutar para tirar o garoto dali => al_fim ;; luta=L('vila',3,'aldeao:26:Homem_do_machado aldeao:20 aldeao:20')

# al_fim vila RASA
fx: f.miguel=1; K('Você tirou Miguel da forca à força.',2)
Você podia ter matado os três. Não matou. O homem do machado está sentado no chão, respirando pela boca, e o garoto, solto, faz uma coisa estranha: vai até o poço, enche uma caneca e a leva para ele.
— A sua mulher está na cama? — pergunta Miguel. — A minha irmã ficou assim no fim. Tem que dar água com sal. Aos pouquinhos. — O homem segura a caneca com as duas mãos.
> Levar o garoto até a saída do povoado => al_sai

# al_chefe vila IRENE
A velha guarda a corda. Vão dividir os doze sacos naquela tarde, e o chefe vai carregá-los, um por um, de porta em porta. É ideia de Irene. Ela a gritou do alto da carroça, e ninguém achou estranho receber um conselho de uma mulher acorrentada.
— Você já viu alguém se arrepender com uma corda no pescoço? — ela pergunta, quando vocês partem. — Eu quero dizer, de verdade?
Você pensa em duzentos e doze pescoços. — Nunca dá tempo — responde.
> Levar o garoto até a saída do povoado => al_sai

# al_troca vila IRENE
Vocês ouvem o barulho quando já estão na curva. O nó estava bem-feito. Alguém prestou atenção na sua corda.
Irene não olha para trás. — No meu caso, também foi assim — ela diz. — Todo mundo tinha tanta certeza.
> Seguir para a estalagem => est

# al_no vila IRENE
São sete voltas. O chefe aprende depressa. A velha pergunta se dá para fazer com corda de varal.
Você já está na carroça quando acontece. Não vira a cabeça. É a primeira vez em dezenove anos que não é você. Não faz a diferença que você achou que faria.
— Agora eles sabem — diz Irene. — O próximo vai ser mais fácil. — Ela espera um pouco. — Você sabia que ele tinha uma marca de corda no pescoço e *sorriu* quando viu o seu capuz?
> Seguir para a estalagem => est ;; fx=f.conf=(f.conf||0)-2

# al_cobra vila RASA
A tabela diz: sessenta moedas, mais a corda. Eles juntam o dinheiro de casa em casa. Uma mulher paga com uma galinha.
O garoto não luta. — É rápido, com você? — ele pergunta. — É — você responde. É a primeira vez que alguém lhe pergunta isso, e a primeira vez que você responde.
Falta só pôr a mão no poste.
> Fazer o serviço => al_feito ;; fx=G(60);K('Você enforcou um garoto de quinze anos por sessenta moedas.',-9)
> Devolver o dinheiro e perguntar por que ele roubou => al_garoto

# al_feito vila LINO
fx: f.conf=(f.conf||0)-3; f.lino=(f.lino||0)-1
É rápido. Duzentos e treze.
?!f.linoMorto? Lino anota de costas. Depois dá a volta no celeiro, para vomitar, e volta com a cara branca. — A porta do celeiro — ele diz — foi forçada por dentro. — Ele olha para as sessenta moedas. — Alguém daqui tinha a chave.
?f.linoMorto? Quando saem, você passa pela porta do celeiro. Está lascada do lado errado. Foi forçada por dentro, por quem tinha a chave.
Atrás de vocês, a velha acena, agradecida.
> Seguir para a estalagem => est

# al_cobra2 vila RASA
Ele paga sem discutir, com moedas que cheiram a farinha. — O senhor{|a} entende — diz. — Alguém precisa pensar no inverno.
Você volta para a praça. O garoto ainda está amarrado. Olha para as suas mãos, para a bolsa nova, e entende tudo. Não diz nada. Já desistiu de ser ouvido.
> Soltá-lo e levá-lo embora => al_sai ;; fx=f.miguel=1
> Seguir viagem => est ;; fx=K('Você deixou Miguel amarrado no poste.',-4)

# al_sai estrada IRENE
Miguel anda ao lado da carroça até a última cerca. Não tem para onde ir. Irene conversa com ele o caminho inteiro, em voz baixa. Você ouve pedaços: *forno*, *três da manhã*, *não abre antes da hora*.
— Tem uma padaria em Alqueive com um forno bom e nenhum padeiro — ela diz a você. — O dono me conhece. — Ela tira do bolso um papel dobrado, a única coisa que é dela, e o entrega ao garoto. É uma receita. Tem quarenta linhas.
— Eu não vou precisar — diz Irene.
> Dar a ele algumas moedas para a viagem => est ;; nota=−20 moedas ;; pode=e.h.moedas>=20 ;; fx=e.h.moedas-=20;f.conf=(f.conf||0)+1;f.receita=1;K('Você deu dinheiro a Miguel para recomeçar.',2)
> Apontar a estrada certa e seguir => est ;; fx=f.receita=1

# est taverna BRAZ nivel loja
ato: Dia 2 · Estalagem do Alqueive
obj: Passar a noite na estalagem.
O salão está cheio e quente. Quando vocês entram com uma mulher acorrentada, as conversas param. Você está {acostumado|acostumada} a esse silêncio. Mas este é diferente. Um homem tira o chapéu. Depois outro. **Não é para você.**
O estalajadeiro, Braz, põe um prato na frente dela sem que ninguém peça. — Por conta da casa — ele diz. A voz falha. — Tudo aqui é por conta da casa para a senhora.
Do outro lado do salão, uma mulher elegante, vestida de luto, não tirou os olhos de vocês. Ela faz um sinal discreto com a luva na sua direção.
sempre: if(!f.estN){ f.estN=1; e.horas=4; }
?e.horas<4&&e.horas>0? Ainda há gente acordada. Dá para mais **<<e.horas===1?'uma conversa':e.horas+' conversas'>>**.
> Perguntar a Braz por que tiraram o chapéu => es_braz ;; uma ;; custa
> Ir até a mulher de luto => es_viuva ;; uma ;; custa
> Sentar-se com Irene e comer => es_irene ;; uma ;; custa
> Seguir Otto, que saiu para o estábulo => es_otto ;; uma ;; custa
> Beber com Lino => es_lino ;; uma ;; custa ;; se=!f.linoMorto
> Subir para o quarto => es_noite ;; se=e.horas<=2

# es_braz taverna BRAZ
fx: P('linho')
Ele olha em volta e se inclina no balcão. — Minha prima morava no Vale do Linho — ele diz. — O senhor{|a} sabe o que é o Vale do Linho? — Você sabe que é um nome no mapa.
— Era. Oitenta e sete pessoas. Recusaram-se a sair das terras. A Terceira Companhia chegou num domingo. Trancou todo mundo na igreja, para *conversar*. — Braz passa o pano no mesmo lugar do balcão, muitas vezes. — A fumaça chegou até aqui. O pessoal pensou que fosse queimada de pasto. Fizeram piada do cheiro.
— Ela fez o que nenhum de nós teve coragem de fazer. Por isso o chapéu. — Ele abaixa mais a voz. — A porta dos fundos fica aberta a noite toda. **Se ela sumir, ninguém aqui viu nada.**
> "Ela tem uma sentença." => est
> "Eu não ouvi isso." => est ;; fx=f.portaAberta=1
> "Vou contar ao juiz que esta casa ajuda condenados. A não ser que haja um motivo para eu esquecer." => est ;; nota=+90 moedas ;; fx=G(90);f.chantBraz=1;K('Você extorquiu Braz, que só queria ajudar.',-4)

# es_viuva taverna VIUVA
Dona Celeste tem trinta anos e já fala como se tivesse sessenta. — Eu era a noiva — ela diz. — Só comi o bolo. — Ela põe na mesa uma bolsa pequena e pesada. — Duzentas moedas. Eu não quero que ela chegue à capital. Quero que seja hoje, e quero que ela saiba que fui eu.
Você olha para as luvas pretas. Estão muito apertadas. — Ele era um bom homem, o seu marido? — pergunta.
Ela abre a boca. Fecha. — Ele era bom para *mim* — responde Celeste, por fim. — Voltou daquele vale com cheiro de fumaça e lavou as mãos durante uma hora. Eu perguntei. Ele me deu um colar. — Ela empurra a bolsa mais um pouco. — Não quero saber se ele merecia. Quero parar de ouvir trinta e um homens caindo.
> Recusar. "Isso não vai parar o barulho" => est ;; fx=f.viuva=1;K('Você recusou o dinheiro da viúva e ficou para ouvi-la.',2)
> Aceitar o dinheiro e não fazer nada => est ;; nota=+200 moedas ;; fx=G(200);f.viuvaPaga=1;K('Você aceitou o dinheiro da viúva sem intenção de cumprir o trato.',-3)
> Aceitar, e fazer => es_mata ;; nota=Matar Irene esta noite

# es_mata taverna IRENE
Você sobe a escada com uma corda nova. Regra um. Irene está sentada na cama do quarto, penteando o cabelo com os dedos.
Ela olha para a corda. Não se levanta. — Quem pagou? — pergunta. Você não responde. — A moça das luvas — ela adivinha. — Eu a vi lá embaixo. Queria dizer uma coisa a ela, e não achei jeito.
Ela afasta o cabelo do pescoço com as duas mãos, para facilitar. — Eu só queria ter passado pelo vale primeiro — diz Irene. — Tenho umas flores para deixar.
> Fazer o que lhe pagaram para fazer => fim_luvas ;; nota=Final
> Guardar a corda e sair do quarto => est ;; fx=f.conf=(f.conf||0)+1;f.quase=1;K('Você entrou no quarto de Irene com uma corda e saiu sem usá-la.',1)

# es_irene taverna IRENE
fx: f.conf=(f.conf||0)+1
Ela come devagar e guarda metade no bolso, por hábito de cadeia. As pessoas passam pela mesa e tocam no ombro dela, de leve, como se toca numa santa. Irene encolhe a cada toque.
— Eles acham que foi coragem — ela diz, baixo. — Eu queria que parassem. Coragem é quando dá medo. Eu não senti nada. Sovei a massa, pus o fermento, pus o outro pó. Estava pensando se ia chover. — Ela encara você. — Foi assim com você? Na primeira vez?
Foi. Você estava pensando se tinha trancado a porta de casa.
> "Foi." => est ;; fx=f.conf=(f.conf||0)+2;f.igual=1
> "Eu cumpro a lei. É diferente." => ei_lei
> Levantar-se da mesa => est ;; fx=f.conf=(f.conf||0)-1

# ei_lei taverna IRENE
— É — ela concorda. — Eles também cumpriam. Tinham um papel. Eu vi o papel. Era bonito, com lacre vermelho. — Ela aponta com o queixo para o seu casaco, onde a carta do juiz faz volume. — Igual a esse.
> Pôr a mão sobre a carta => est ;; fx=f.lacre2=1

# es_otto porto OTTO img=beco
fx: f.desconfia=1; f.viuPombo=1
Otto não está cuidando do cavalo. Está de costas, com uma vela, prendendo um papel na perna de um pombo. Você só vê a ave subir por cima do telhado, na direção da capital.
Ele se vira e não se assusta. — Relatório — diz. — O juiz gosta de saber como vão as coisas. — E passa por você assobiando. Na palha ficou um rascunho amassado. Só há três palavras legíveis: *"...os três juntos..."*
> Guardar o papel => est ;; fx=f.papel=1
> Alcançá-lo e exigir uma explicação => [int 10 Carismático] oo_diz | oo_ri

# oo_diz porto OTTO img=beco
Ele para. Por um segundo, parece mais velho. — Você já fez alguma coisa que não dá para desfazer — diz Otto —, e depois alguém lhe oferece um papel dizendo que nunca aconteceu? — Ele olha para o céu, onde o pombo já sumiu. — Eu ia assinar qualquer coisa. Boa noite.
> Voltar para dentro => est ;; fx=f.papel=1;f.ottoCulpa=1

# oo_ri porto OTTO img=beco
— Durma — ele diz, batendo no seu ombro. — Você faz o seu trabalho no sexto dia. Eu faço o meu.
> Voltar para dentro => est

# es_lino taverna LINO
fx: f.lino=(f.lino||0)+1
Dois copos bastam. Lino fala da mãe, que engoma os colarinhos dele, e de uma moça da biblioteca que uma vez lhe emprestou uma régua. Depois fica sério.
— Eu contei — ele diz. — A lei manda o executor levar os condenados, mas nunca manda o escrivão. Eu perguntei por que me chamaram. Disseram que o juiz pediu *alguém sem família importante*. — Ele ri, meio bêbado. — Achei que fosse elogio.
> "Fique perto de mim nesta viagem." => est ;; fx=f.lino=(f.lino||0)+1;f.avisouLino=1
> "Beba menos." => est

# es_noite taverna IRENE
O quarto tem uma cama e uma janela. Irene fica com a cama. Você se senta no chão, encostad{o|a} na porta, com a corrente no tornozelo.
?f.portaAberta? A porta dos fundos está aberta. Você sabe, e ela também sabe, porque Braz disse a ela a mesma coisa. Nenhum dos dois comenta.
— Amanhã é o vale — diz Irene. Está escuro, e a voz dela parece de alguém mais novo. — Quero lhe pedir uma coisa. Quando a gente chegar lá, me deixe andar na frente. Sozinha. Dez minutos. Não vou fugir. Preciso ver se alguém cuidou das covas.
> "Dez minutos." => n2_fim ;; fx=f.prom=1;f.conf=(f.conf||0)+1
> "Não posso prometer." => n2_fim
> Soltar a corrente do tornozelo e virar o rosto para a parede => n2_livre ;; se=f.portaAberta||f.conf>=3 ;; nota=Ela pode ir embora

# n2_livre taverna IRENE
fx: f.ofereceu=1; f.conf=(f.conf||0)+2; K('Você soltou Irene no meio da noite e fingiu que dormia. Ela ficou.',3)
Você ouve a cama ranger. Passos descalços. A porta se abre. O ar frio entra e fica. Você conta até trezentos.
A porta se fecha. A cama range de novo. — Você ia ser enforcad{o|a} no meu lugar — diz Irene. — É a regra de vocês, não é? Se o condenado foge. — Ela puxa a coberta. — Eu já fiz conta com a vida dos outros uma vez. Não faço mais.
De manhã, a corrente está de volta no seu tornozelo. Foi ela que a fechou.
> Levantar-se => vale

# n2_fim taverna
Você quase não dorme. Perto do amanhecer, ouve Irene falar dormindo. Diz a mesma coisa três vezes: *"Já vai sair do forno, filha. Já vai sair."*
> Levantar-se => vale

# vale cemiterio IRENE nivel virada
ato: Dia 3 · Vale do Linho
obj: Atravessar o que restou do vale.
sempre: f.dia=3
fx: DORME(1); P('linho')
Você cheira o lugar antes de vê-lo. Já faz meses, e ainda cheira.
Restaram as chaminés. Trinta, quarenta, em pé no meio do mato, como se as casas tivessem saído e esquecido de levá-las. No centro há quatro paredes pretas sem teto. A porta da frente ainda tem **a tranca do lado de fora**.
Irene desce da carroça. — Ali era o meu forno — ela mostra. — Ali morava o Zeca. Ali eu caí da mula. — Ela tem um molho de flores secas que escondeu na roupa desde a prisão. — Eu tinha ido vender na feira de Alqueive. Voltei às quatro da tarde.
?f.prom? — Dez minutos — ela lembra.
> Deixá-la ir sozinha até a igreja => v_dez ;; fx=f.conf=(f.conf||0)+1
> Ir com ela => v_igreja
> "Cinco. E eu fico olhando." => v_igreja
* luz cura | Acender uma luz para cada um que morreu ali => v_igreja ;; fx=f.conf=(f.conf||0)+3;K('Você acendeu oitenta e sete luzes no Vale do Linho.',3) ;; fim=**As luzes do Vale do Linho** nunca se apagaram. Os viajantes evitavam aquela estrada. Agora desviam para passar por ela.
. Elas sobem devagar do chão, pequenas, do tamanho de uma mão fechada, e param no ar, na altura em que estariam os rostos. Você não sabia quantas seriam. Conta oitenta e sete.
. Irene anda entre elas dizendo nomes. Para diante de uma que está mais baixa. Ajoelha-se. Fica muito tempo. Depois franze a testa. — Essa aqui não é ela — diz, sem entender o que está dizendo. — Eu ia saber.

# v_dez cemiterio LINO
Você espera junto à carroça. Otto não desceu do cavalo. Está muito pálido, de costas para as ruínas, e não parou de coçar o pescoço desde a última curva.
?!f.linoMorto? Lino aponta para o morro. — O que é aquilo? — São estacas de madeira, em duas fileiras, com placas. Trinta e uma. — São eles — diz Otto, sem olhar. — A Terceira. A Coroa mandou enterrar aqui. Para dar exemplo.
?f.linoMorto? No morro há duas fileiras de estacas com placas. Trinta e uma. — São eles — diz Otto, sem olhar. — A Terceira. A Coroa mandou enterrar aqui. Para dar exemplo.
> Subir o morro e ler as placas => v_placas
> Perguntar a Otto por que ele não olha => v_otto

# v_igreja cemiterio IRENE
Ela para diante da porta, põe a mão na tranca de ferro e não consegue tirar.
— Quando eu cheguei, ainda estava quente — ela diz. — Tinha uma marca de mão do lado de dentro. Pequena. Na altura da minha cintura. Eu pus a minha em cima. — Irene mostra a palma esquerda. A pele é lisa e brilhante, sem linhas. — Não consegui achar a Clara. Achei o sapato. Um só.
Ela põe as flores no chão. — Eles estavam na taverna de Alqueive naquela noite. Rindo. Um deles vomitava lá fora. O capitão me viu coberta de cinza e perguntou se eu era a padeira. Disse que ia se casar. **Encomendou quarenta pães.**
> Ficar ao lado dela em silêncio => v_placas ;; fx=f.conf=(f.conf||0)+1
> "Eu teria feito o mesmo." => v_placas ;; fx=f.conf=(f.conf||0)+2;f.disseMesmo=1
> "Trinta e um homens. Todos eles acenderam o fogo?" => vi_todos

# vi_todos cemiterio IRENE
Ela não se ofende. — Eu não perguntei — diz. — Pensei nisso depois. Toda noite. Se havia um que não queria. Um que tenha ficado do lado de fora, chorando. — Irene limpa a cinza da mão na saia. — Se havia, eu matei também. É essa a parte que eu mereço.
> Subir o morro das estacas => v_placas

# v_otto cemiterio OTTO
fx: f.desconfia=1
— Porque eu conheço os nomes — ele responde. — Agora chega.
A mão dele está no pescoço. A queimadura tem a forma de quatro dedos. Alguém segurou aquele homem ali com a mão em brasa. **Uma mão pequena.**
> Subir o morro das estacas => v_placas ;; fx=f.viuMao=1

# v_placas cemiterio virada
fx: P('daniel'); f.sabe=1
As placas são simples: nome, posto, idade. Você vai lendo porque não sabe passar por uma cova sem ler. *Capitão Ernesto Lobo, 34. Cabo Vito Sales, 28.* Um rapaz de dezenove. Outro de vinte.
A vigésima terceira está um pouco torta. Você a endireita antes de ler.
***Daniel***. *Soldado. 21 anos.* E o seu sobrenome.
Você lê de novo. É a letra da Coroa, a mesma da carta que chegou à sua casa na primavera. Eram cinco linhas. Diziam *febre*. Embaixo do morro, Irene está ajoelhada, arrumando as flores. Ela tem mãos firmes. **Você comeu do pão que elas fazem.**
?!f.comeu? Não. Você não comeu. Mas quase.
> Descer o morro com a arma na mão => p_arma
> Ficar ali até conseguir respirar => p_respira
> Voltar para a carroça sem contar a ninguém => p_cala ;; fx=f.segredo=1

# p_arma cemiterio IRENE
Ela ouve os seus passos e se vira. Vê a arma. Vê os seus olhos, porque o capuz ficou lá em cima, no chão.
— Qual deles? — pergunta Irene. Ela entendeu mais rápido do que você. — Meu Deus. Qual deles era o seu?
— Daniel — você diz.
Ela repete o nome sem som. Depois faz uma coisa que ninguém nunca fez nos seus dezenove anos: abre a gola do vestido, com as duas mãos, e deixa o pescoço descoberto. — Eu não vou pedir — ela diz. — Você tem o direito. Tem mais direito do que o juiz.
> Matá-la ali, sobre as flores => fim_flores ;; nota=Final
> Baixar a arma. Não consegue dizer por quê => p_baixa ;; fx=f.conf=(f.conf||0)+2;K('Você teve a assassina do seu filho de joelhos e baixou a arma.',3)
> "Não. Você vai chegar à capital. Vai subir a escada. E sou eu que vou puxar a alavanca." => p_baixa ;; fx=f.odio=1;f.conf=(f.conf||0)-1

# p_respira cemiterio IRENE
Você se senta ao lado da estaca. O chão está úmido. Daniel odiava dormir em chão úmido. É um pensamento idiota, e é ele que derruba você.
Não sabe quanto tempo passa. Quando ergue a cabeça, Irene está a três passos, com as correntes juntas na mão para não fazer barulho. Leu a placa. Leu o seu rosto.
— Ele gostava de pão doce — você diz. — Você perguntou. Era pão doce.
Ela se dobra como se tivesse levado um soco. — Tinha um rapaz — diz Irene, quase sem voz. — Que me agradeceu. Os outros só pegavam. Esse disse *obrigado, dona*. — Ela cobre a boca com a mão queimada. — Eu vi. E deixei ele comer.
> "Vá embora daqui. Fique longe de mim." => p_baixa ;; fx=f.odio=1
> Não dizer nada. Não há o que dizer => p_baixa ;; fx=f.conf=(f.conf||0)+2;f.doce=1

# p_cala cemiterio IRENE
Você desce o morro e pega as rédeas. Irene volta com os olhos vermelhos. — Obrigada pelos minutos — ela diz.
Você olha para as mãos dela. Pensa em Daniel lavando os dedos antes de comer, do jeito que você ensinou. Pensa nele estendendo a mão para o pão.
— Você está bem? — pergunta Irene. Você faz que sim. Usa o capuz por isso. Sempre usou por isso.
> Tocar a carroça => p_estrada

# p_baixa cemiterio OTTO
fx: f.ireneSabe=1
Otto assistiu a tudo de cima do cavalo. — Então o garoto Daniel era seu — ele diz. Há alguma coisa errada na voz dele. — Eu não sabia. Juro por Deus. Se soubesse, não tinha aceitado este serviço.
— Você o conhecia — você diz.
Ele abre a boca, olha para a igreja sem teto e vira o cavalo. — Todo mundo conhecia todo mundo — responde.
> Seguir viagem, sem olhar para trás => p_estrada

# p_estrada estrada nivel=0
`.replace('estrada nivel=0','estrada')+`
ato: Dia 3 · Depois do vale
obj: Continuar.
Ninguém fala durante três léguas. Você já fez muitas viagens em silêncio. Esta é a primeira em que o silêncio tem o que dizer.
?f.odio? Irene vai no fundo da carroça, o mais longe que a corrente deixa.
?f.segredo? Irene cantarola baixinho. Ela não sabe.
?!f.linoMorto? Lino cavalga ao seu lado. — Eu escrevi o nome dele — ele diz, por fim. — Na página de hoje. *"Daniel, 21 anos, filho d{o|a} executor{|a}."* Achei que alguém devia escrever direito. — A letra dele está mais caprichada do que nunca.
No fim da tarde, a trilha entra num desfiladeiro estreito. Um tronco está caído no caminho. Está cortado reto demais.
> Parar e olhar as encostas => [int 9 Sentidos Aguçados] emb_ve | emb
> Mandar Otto na frente => emb_otto
> Seguir assim mesmo => emb

# emb_otto estrada OTTO
fx: f.desconfia=1
Otto não se mexe. — Melhor esperar um pouco — ele diz. E você percebe que ele não olhou para o tronco. Olhou para cima, para o lugar exato onde, um instante depois, alguém se levanta com uma besta.
> Puxar Irene para baixo da carroça => emb

# emb_ve estrada
Há um brilho de metal à direita e outro à esquerda. E nenhum pássaro. Você tem uns dez segundos antes que percebam que você percebeu.
> Atacar primeiro => emb_fim ;; luta=L('estrada',4,'terceira:26 terceira:26 terceiraB',f.conf>=3&&!f.odio?'ireneA':'','h')
> Correr com a carroça por baixo do tronco => [agi 10 Acrobacia] emb_passa | emb
* sombra | Subir a encosta sem ser vist{o|a} e ouvir o que dizem => emb_ouve ;; fx=f.ouviu=1

# emb_ouve estrada
São três homens com a farda da Terceira Companhia, os botões arrancados. Não são bandidos. Um deles tem um desenho na mão: o seu rosto, sem capuz.
— E o velho Otto? — pergunta um. — Com ele não se mexe. Ele fica até o fim, para confirmar os três corpos. — Três? — Quem carrega, quem escreve e quem fala. Foi assim que o juiz pediu.
> Atacar de cima => emb_fim ;; luta=L('estrada',4,'terceira:22 terceira:22 terceiraB:18',f.conf>=3&&!f.odio?'ireneA':'','h')

# emb estrada
A primeira seta atravessa o banco onde você estava. São três, com a farda da Terceira sem os botões. Não pedem a bolsa. Não gritam nada. Só atiram.
Bandido grita. Quem não grita recebeu ordens.
> Lutar => emb_fim ;; luta=L('estrada',4,'terceira terceira:26 terceiraB',f.conf>=3&&!f.odio?'ireneA':'')

# emb_passa estrada
A carroça raspa por baixo do tronco e perde o toldo. As setas batem na madeira atrás de você. Quando o desfiladeiro se abre, os cavalos ainda correm sozinhos.
Uma das setas ficou presa no banco. As penas são vermelhas. Só a Coroa usa penas vermelhas.
> Parar quando for seguro => abrigo ;; fx=f.pena=1

# emb_fim estrada OTTO
fx: K('Você sobreviveu a uma emboscada de homens da Coroa.',0)
O último homem cai junto da roda. Você o vira. No bolso dele há cem moedas novas, um desenho do seu rosto e um bilhete com um lacre que você conhece. É o mesmo que está no seu casaco.
?f.desconfia? Otto está limpando a espada. Ela já estava limpa. **Ele não lutou.** Nenhuma seta foi na direção dele.
— Desertores — ele diz. — A região está cheia.
> Pegar as moedas e o bilhete => abrigo ;; nota=+100 moedas ;; fx=G(100);f.pena=1
> Mostrar o bilhete a Otto e olhar para o rosto dele => emb_rosto ;; fx=f.pena=1

# emb_rosto estrada OTTO
Ele lê. Dobra o papel com cuidado e o devolve. — Vai chover — diz Otto. — Tem um mosteiro a duas léguas. É melhor a gente chegar lá. — E, enquanto monta, sem olhar para você: — Durma com a porta trancada.
> Seguir para o mosteiro => abrigo ;; fx=f.ottoAvisou=1

# abrigo ruinas IRENE nivel img=ruinas
`.replace('abrigo ruinas IRENE','abrigo cemiterio IRENE')+`
ato: Dia 3 · Noite de chuva
obj: Decidir o que fazer com a carta.
fx: DORME(.2)
A chuva alcança vocês antes do mosteiro. Param numa capela abandonada, com metade do teto. Otto fica de guarda do lado de fora, sem que ninguém peça.
Você tira a carta do casaco. O lacre vermelho está um pouco amolecido. Em dezenove anos, você nunca abriu uma.
?f.lacre? Duas folhas. Uma sentença cabe em quatro linhas.
?f.papel? *"...os três juntos..."*
?f.ireneSabe? — Eu não ligo para o que diz aí — fala Irene, do canto dela. — Já sei o meu pedaço.
> Abrir a carta => carta ;; fx=f.abriu=1
> Guardá-la. A regra é a regra => ab_guarda
> Dá-la a Lino. "Você lembra de tudo. Leia uma vez" => carta ;; se=!f.linoMorto ;; fx=f.abriu=1;f.lino=(f.lino||0)+1;f.linoLeu=1

# ab_guarda cemiterio LINO
?!f.linoMorto? — Se não vai abrir — diz Lino, devagar —, eu preciso anotar que você *quis* abrir. — Ele está com a pena na mão e não escreve. — Eles queriam matar a gente hoje. Eu estava embaixo da carroça e pensei que a minha mãe ia receber cinco linhas.
?f.linoMorto? Irene olha para o volume no seu casaco. — Aqueles homens não vieram por mim — ela diz. — Por mim já estava resolvido. Vieram por quem tem essa carta.
Cinco linhas. Você fica olhando para a chuva.
> Abrir a carta => carta ;; fx=f.abriu=1
> Não abrir. Você não quer saber => confronto ;; fx=f.cego=1

# carta cemiterio virada
fx: P('carta','juiz')
A primeira folha é a sentença de Irene. Quatro linhas. A segunda está escrita por outra mão, com pressa:
*"Os três que chegarem com esta carta passaram pelo Vale do Linho e podem ter ouvido o que não devem. A condenada morre no cadafalso, ao amanhecer. **{O executor|A executora} e o escrivão**, na mesma hora, no pátio de dentro. Sem registro. O sargento confirmará que ninguém falou com mais ninguém na estrada. — Aldemar."*
Embaixo, um pós-escrito: *"{O executor|A executora} perdeu um filho na Terceira. Talvez tenha feito perguntas. Mais um motivo."*
Ele sabia. O juiz sabia de Daniel e mandou **você** buscar Irene. Não por engano. Por economia.
> Chamar Otto para dentro => confronto
> Mostrar a carta a Irene => ct_irene ;; fx=f.conf=(f.conf||0)+1;f.mostrou=1

# ct_irene cemiterio IRENE
Ela não sabe ler bem. Acompanha com o dedo. Quando chega ao pós-escrito, para.
— "Perdeu um filho na Terceira" — ela lê devagar.
?f.segredo? O dedo dela não se mexe mais. — A placa torta — diz Irene. — Você endireitou uma placa. Eu vi lá de baixo. — Ela empurra a carta para longe, como se queimasse. — Você sabia desde a tarde. Você me deu água. **Você me deu o seu casaco.** — E não consegue continuar.
?!f.segredo? — Ele escolheu você por causa disso — ela diz. — Achou que ia ser mais fácil. Que você não ia querer me ouvir. — Ela devolve a carta. — Quase acertou.
> Chamar Otto para dentro => confronto ;; fx=f.ireneSabe=1

# confronto cemiterio OTTO
ato: Dia 3 · Meia-noite
obj: Descobrir de que lado está o sargento.
Otto já está na porta. A água escorre da capa dele. A espada está na mão, com a ponta para baixo.
?f.abriu? — Você abriu — ele diz. Não é uma pergunta. — Eu torci para você abrir. E torci para não abrir.
?f.cego? — Você não abriu — ele diz, olhando para o lacre inteiro. E parece desapontado. — Então eu vou ter que contar. A carta manda matar vocês três. Eu devia só acompanhar.
— Eu estava lá — ele continua. — No vale. Eu era da Terceira. Não comi o pão porque estava com a garganta queimada e não engolia. **Foi por isso que sobrevivi: porque uma menina me queimou.** O juiz me prometeu um papel dizendo que eu nunca estive naquela igreja.
> "Conte o que você fez lá." => cf_conta
> Atacar antes que ele levante a espada => cf_luta ;; fx=f.atacouOtto=1
> "Quanto ele paga? Eu cubro." => cf_paga
> "Que menina?" => cf_conta ;; fx=f.viuMao=1

# cf_paga cemiterio OTTO
— Ele não paga — responde Otto. — Ele *apaga*. É muito mais caro. — Ele quase sorri. — Você tem alguma coisa que apague?
> "Tenho. Alguém que ouça." => cf_conta
> Atacar => cf_luta ;; fx=f.atacouOtto=1

# cf_conta cemiterio OTTO virada
fx: P('porta')
Ele fala olhando para a chuva. — Mandaram trancar. O capitão leu o papel, com lacre e tudo. A gente achou que era para assustar. Depois ele mandou acender.
— Tinha uma porta atrás, de tirar cinza. Baixinha. Um de nós foi para lá e abriu. Enquanto os outros olhavam o telhado cair, ele tirou uma criança. Depois outra. Eu vi. Eu devia ter gritado. — Otto toca o pescoço. — Em vez disso, fui ajudar. A última estava com a roupa em brasa e se agarrou em mim. **Nove.** Ele tirou nove. Levou todas para o mato e voltou para a formação com a cara preta, e ninguém percebeu.
— Um mês depois, ele comeu o pão com os outros. Agradeceu à padeira. — A voz dele acaba. Ele olha para você. — **Era o Daniel.** Era o seu Daniel. Eu tentei lhe dizer no vale. Não consegui.
> => cf_depois
`.replace("> => cf_depois","> Sentar-se, porque as pernas não aguentam => cf_depois")+`

# cf_depois cemiterio IRENE
fx: P('apito'); f.ireneSabe=1
Irene ouviu. Está de pé, com as mãos na parede.
— Não — ela diz. — Não. Eu olhei para ele. Ele disse *obrigado, dona*. — Ela escorrega até o chão. — Ele tirou nove crianças de lá, e eu... Ele tirou... — Ela não faz a pergunta. Está com medo dela.
— Eles estão vivos? — você pergunta por ela.
— Ele levou para o mosteiro de Santa Teodora — responde Otto. — A duas léguas daqui. Eu nunca fui ver. Eu nunca contei ao juiz. É a única coisa decente que eu fiz: não contei. — Ele estende a espada, com o cabo virado para você. — Faça o que quiser com isto.
> Pegar a espada e devolvê-la a ele. "Então venha ajudar" => otto_vem ;; fx=f.otto=2;K('Você deu a Otto a chance de contar a verdade.',3)
> Pegar a espada e matá-lo => otto_morre ;; fx=f.otto=-1;K('Você matou Otto depois que ele confessou.',-4)
> "Suma daqui." => otto_some ;; fx=f.otto=0

# cf_luta cemiterio OTTO
— Está bem — ele diz, e parece quase aliviado. — Assim é mais fácil para nós dois.
> Lutar => cf_vence ;; luta=L('cemiterio',4,'otto',f.conf>=3&&!f.odio?'ireneA':'')

# cf_vence cemiterio OTTO
fx: P('porta')
Ele cai de joelhos na poça. A espada escapa. Ele não tenta pegá-la.
— Santa Teodora — diz Otto, segurando a sua manga. — O mosteiro. Nove. Ele tirou nove crianças pela porta da cinza. O seu menino. Eu devia ter dito antes. Eu devia... — Ele tosse. — Uma delas me queimou. Tinha tanta força. Fala para ela que eu não fiquei bravo.
> Amarrar a ferida dele => otto_vem ;; fx=f.otto=2;P('apito');f.ireneSabe=1;K('Você salvou Otto depois de derrotá-lo.',4)
> Deixá-lo ali, na chuva => otto_morre ;; fx=f.otto=-1;P('apito');f.ireneSabe=1;K('Você deixou Otto morrer na chuva.',-3)

# otto_vem cemiterio OTTO
Ele olha para a espada como se não lembrasse para que serve. — Você não vai querer que eu fique — diz Otto. — Quando chegarem lá, elas vão me reconhecer.
— É por isso que você vem — você responde.
> Partir para o mosteiro antes do amanhecer => mosteiro

# otto_morre cemiterio IRENE
Irene fecha os olhos dele. — Mais um — ela diz. Não está acusando você. Está contando.
> Partir para o mosteiro antes do amanhecer => mosteiro

# otto_some estrada
Ele monta e some na chuva sem dizer mais nada. Deixou a capa em cima do banco. Dentro do bolso há uma folha dobrada, com a letra dele, muitas vezes riscada. Começa assim: *"Eu, Otto Brandt, estava em Vale do Linho e..."* Nunca passou da primeira linha.
> Partir para o mosteiro antes do amanhecer => mosteiro ;; fx=f.linhaOtto=1

# mosteiro templo MADRE nivel loja
ato: Dia 4 · Mosteiro de Santa Teodora
obj: Encontrar as nove crianças.
sempre: f.dia=4
fx: DORME(1)
O mosteiro tem muros altos e uma horta malcuidada. Uma freira de quase dois metros abre só a janelinha do portão. — Não temos crianças aqui — diz Madre Teodora, antes que você pergunte qualquer coisa.
Atrás dela, muito nítido, alguém ri. É uma risada de criança. A freira fecha os olhos, com raiva de Deus.
Então você ouve um som que para o seu coração. São três notas, a do meio um pouco desafinada. **É um apito de madeira.** Você entalhou o primeiro. Ensinou alguém a entalhar os outros, e ele nunca acertou a nota do meio.
> Tirar o capuz e assobiar as três notas de volta => mo_apito ;; fx=K('Você respondeu ao apito do seu filho.',1)
> "Meu nome é o mesmo do soldado que trouxe vocês." => mo_apito
> Arrombar o portão => mo_arromba ;; fx=f.madre=-1;K('Você arrombou o portão de um mosteiro cheio de crianças.',-3)

# mo_arromba templo MADRE
O ferrolho cede no segundo golpe. A freira está do outro lado com uma enxada, e atrás dela há nove crianças em fila, do maior para o menor, cada uma segurando a mão da seguinte. Ensaiaram isso. **Ensaiaram para o dia em que alguém arrombasse o portão.**
A menorzinha tem um apito na boca e não consegue soprar, de tanto que treme.
> Largar a arma no chão => mo_apito

# mo_apito templo MADRE
A janelinha se abre de novo. Madre Teodora olha para o seu rosto por um bom tempo, comparando. — Você tem os olhos dele — ela diz. — Ele veio toda semana, durante um mês. Trazia o que tinha, embrulhado num pano. Depois parou de vir. Eu achei que ele tivesse se cansado.
Você conta. Ela faz o sinal da cruz e abre o portão.
São nove. Estão no pátio, com roupas remendadas. Cada uma tem um apito pendurado no pescoço. — O Dani que fez — explica um menino. — Ele falou que, se a gente se perdesse, era para apitar que ele vinha. — E, depois de pensar: — A gente apita todo dia. **Ele está demorando.**
> Ajoelhar-se e contar a verdade a eles => mo_verdade ;; fx=K('Você contou às crianças que Daniel morreu.',2)
> "Ele me mandou vir no lugar dele." => mo_mentira ;; fx=f.mentiu9=1;K('Você disse às crianças que Daniel tinha mandado você.',0)

# mo_verdade templo
Eles ouvem em silêncio. O menino tira o apito do pescoço e estende para você. — Então fica com o meu — diz. — Você deve estar precisando mais.
> Levantar os olhos => mo_clara

# mo_mentira templo
— Eu sabia! — diz o menino, e corre para contar aos outros. Madre Teodora olha para você, e não há censura no olhar dela. Só cansaço. Ela deve ter contado a mesma mentira muitas vezes.
> Levantar os olhos => mo_clara

# mo_clara templo CLARA virada
fx: P('clara')
Na porta da cozinha há uma menina de dez anos, com farinha até os cotovelos. Metade do rosto dela é lisa e brilhante, sem expressão, como a palma da mão de Irene. A outra metade é igual à de Irene.
Ela não olha para você. Olha por cima do seu ombro, para o portão, onde a carroça ficou. Para a mulher acorrentada no banco, que está de costas, com o rosto nas mãos.
— Aquela moça — diz a menina, devagar — amarra o lenço igual à minha mãe.
**Clara está viva.** Irene matou trinta e um homens por uma filha que estava a oito léguas dali, fazendo pão. E, entre os trinta e um, matou quem a carregou até lá no colo.
> Buscar Irene => mc_busca ;; fx=f.reuniu=1;K('Você levou Irene até a filha.',5)
> "Você se enganou. Não é ela." => mc_nega ;; fx=f.negou=1;K('Você escondeu de Clara que a mãe estava no portão.',-5)
> Contar primeiro a Irene, sozinh{o|a}, para ela decidir => mc_conta

# mc_conta estrada IRENE
Você se senta ao lado dela na carroça e não sabe por onde começar. Começa pelo fim. — Tem uma menina ali dentro que sabe amarrar o seu lenço.
Ela leva um tempo. Você vê a esperança subir no rosto dela e, logo atrás, vindo mais depressa, a outra coisa. A conta. — Então foi à toa — diz Irene. — Os trinta e um. Foi tudo... — Ela dobra o corpo. — Ela não pode me ver assim. Ela não pode saber o que eu fiz. Não me leve lá. **Por favor. Me enforca, mas não me leve lá.**
> "Ela já viu você." => mc_busca ;; fx=f.reuniu=1;K('Você levou Irene até a filha.',5)
> Respeitar o que ela pede => mc_respeita ;; fx=f.escondeu=1

# mc_respeita templo CLARA
Você volta para o pátio. A menina continua na porta. — Não era — você diz.
Ela faz que sim com a cabeça, como fazem as crianças que já pararam de esperar coisas. Entra. Volta com um pão pequeno, ainda quente. — Dá para ela mesmo assim — diz Clara. — Ela parece com fome.
Na carroça, Irene parte o pão, sente o cheiro, reconhece a receita. Come tudo, até as migalhas, e não faz nenhum som.
> Entrar para falar com a freira => conselho4

# mc_nega templo CLARA
A menina olha para você, depois para a carroça, depois para você. — Está bem — ela diz. Não acredita. Mas foi ensinada a não discutir com adulto armado.
Quando você volta para o portão, Irene está de pé no banco, na ponta dos pés, tentando ver por cima do muro. — Ouvi uma voz — ela diz. — Tinha uma voz. — Você sobe na carroça. — Não era ninguém — responde.
> Entrar para falar com a freira => conselho4

# mc_busca templo IRENE
Você abre as correntes. Irene anda até o meio do pátio e para. Nenhuma das duas corre. São dez passos, e nenhuma sabe se tem o direito.
— Você cortou o cabelo — diz Irene.
— Queimou — responde Clara. — Está crescendo.
E então a menina atravessa os dez passos e bate com a cabeça na barriga da mãe, com tanta força que as duas caem sentadas. Madre Teodora vira de costas. Lá no alto, o sino chama para a oração, e ninguém vai.
> Deixá-las o tempo que for => mc_noite
> Olhar para o portão. Falta um dia e meio => mc_noite

# mc_noite templo IRENE
fx: f.conf=(f.conf||0)+3
Mais tarde, Irene encontra você na horta, sentad{o|a} no chão. Ela se senta também.
— Ela me contou do soldado — diz. — Que ele cantava errado. Que fez um boneco de meia. Que chorava quando achava que ninguém via. — Irene abre a mão. Dentro há um apito. — Ela quis que eu lhe desse este. Foi o primeiro que ele fez aqui.
Ela não pede perdão. Você sabe por quê. É um pedido que obriga o outro a responder.
— Amanhã você me leva — diz Irene. — Eu matei o seu filho. Não vou usar a minha para escapar disso.
> "Ele teria deixado você ir." => conselho4 ;; fx=f.perdoou=1;K('Você disse a Irene o que Daniel teria feito.',3)
> "Eu não perdoo você. Mas também não quero mais ninguém morto." => conselho4 ;; fx=f.meio=1;K('Você não perdoou Irene. Mesmo assim, não quis mais uma morte.',2)
> Pegar o apito e ir embora sem responder => conselho4

# conselho4 templo MADRE
ato: Dia 4 · A decisão
obj: Escolher como chegar à capital.
sempre: if(!f.c4){ f.c4=1; e.horas=4; }
A freira pôs na mesa uma sopa e um mapa. — O juiz vai continuar procurando — ela diz. — Enquanto aquele homem usar a toga, estas crianças são nove testemunhas. Já escondi todas no porão duas vezes.
?e.horas>0? Há tempo para resolver **<<e.horas>1?e.horas+' coisas':'mais uma coisa'>>** antes de partir.
?!f.linoMorto? Lino espalhou o registro no chão da capela. São sessenta e quatro folhas. — Está tudo aqui — ele diz. — A tranca do lado de fora. O lacre. A carta. **Só falta alguém ouvir.**
> Copiar o registro à noite, para existir mais de um => c4_copia ;; uma ;; custa ;; se=!f.linoMorto
> Escrever o que Otto viu => c4_otto ;; uma ;; custa ;; se=f.otto===2||f.linhaOtto
> Treinar com a espada no pátio => c4_treino ;; uma ;; custa
> Fazer pão doce com Clara e Irene => c4_pao ;; uma ;; custa ;; se=f.reuniu
> Entalhar um apito novo => c4_apito ;; uma ;; custa
> Vender ao juiz o endereço do mosteiro => c4_vende ;; nota=+400 moedas ;; se=!f.vendeu9
> Decidir o plano e dormir => plano ;; se=e.horas<=1||f.vendeu9

# c4_copia templo LINO
fx: f.copia=1; f.lino=(f.lino||0)+1; K('Você ajudou Lino a copiar o registro inteiro à mão.',1)
Vocês escrevem até a vela acabar. A sua letra é feia. Você só está acostumad{o|a} a assinar.
— Nunca li um registro tão comprido — diz Lino. — Normalmente é "saiu, chegou, morreu". — Ele sopra a tinta. — Se der errado amanhã, a Madre manda este para as três cidades do norte. **Eles podem matar a gente, mas vão ter que matar o papel também.**
> Voltar => conselho4

# c4_otto templo OTTO
fx: f.testemunho=1; K('O testemunho de Otto foi escrito e assinado.',1)
?f.otto===2? Otto dita de pé, em posição de sentido, como se estivesse diante de um oficial. Não pula nada. Quando chega à parte da porta da cinza, uma menina de rosto queimado entra na sala. Ela para. Ele para.
?f.otto===2? Clara chega perto e põe a mão, devagar, em cima da marca no pescoço dele. Encaixa quase certo. Ela cresceu. — Desculpa — ela diz. O sargento Otto Brandt, vinte e dois anos de serviço, começa a soluçar feito criança.
?f.otto!==2? Vocês partem da folha riscada que ele deixou e completam o resto de memória. Não é um testemunho, mas é a letra dele, e a primeira linha basta para saber que é verdade.
> Voltar => conselho4

# c4_treino templo
fx: e.h.fio+=2; K('Você afiou as armas para o quinto dia.',0)
Você passa horas no pátio. As crianças assistem em cima do muro, em fila, do maior para o menor. Um deles corrige a sua postura. — O Dani segurava mais embaixo — ele avisa. Você tenta. Fica melhor. *(Seus ataques com arma causam +2 de dano.)*
> Voltar => conselho4

# c4_pao templo CLARA
fx: PO('Poção de Cura Maior'); f.conf=(f.conf||0)+1; f.paodoce=1; K('Você fez pão doce com quem matou o seu filho e com quem ele salvou.',2)
As três cabeças em volta da mesa. Irene mede o açúcar com a mão. Clara quebra os ovos do lado errado. Ninguém fala do dia seguinte.
O primeiro sai torto. Irene o põe num prato e o empurra na sua direção, sem levantar os olhos. — É pão doce — diz.
Você come. Está quente. Tem gosto da mesa de três lugares. Clara põe a mão pequena em cima da sua, do jeito que se faz com um bicho grande e triste, e continua mexendo a massa com a outra.
> Voltar => conselho4

# c4_apito templo
fx: f.apitoNovo=1; f.apitos=1
A madeira é de cerejeira. Suas mãos lembram. Um corte, dois, a janelinha do som. Você sopra. As duas primeiras notas saem certas. Você poderia acertar a do meio.
Deixa desafinada.
> Pendurá-lo no pescoço e voltar => conselho4

# c4_vende templo
fx: f.vendeu9=1; G(400); K('Você vendeu ao juiz o esconderijo das nove crianças que o seu filho salvou.',-14)
É fácil. Há um posto da guarda a uma légua. Você escreve quatro linhas. O oficial lê, abre um cofre e nem pede que você repita.
Na volta, o menino está no muro. — Você foi buscar o Dani? — ele pergunta. As moedas fazem barulho a cada passo.
> Entrar => conselho4

# plano templo IRENE
ato: Dia 4 · Antes de dormir
obj: Escolher o caminho.
Falta um dia. Há quatro maneiras de chegar ao amanhecer do sexto.
?f.reuniu? Irene veste Clara para dormir e volta. — O que você decidir, eu faço — diz. — Só não me peça para fugir e deixar você lá. Eu já sei como é ficar para trás.
?!f.linoMorto? — Eu vou ao cadafalso de qualquer jeito — diz Lino. — É lá que o registro termina. **Todo enforcamento tem leitura pública.** É a lei. O escrivão lê, e ninguém pode interromper.
> Ir à capital e fazer a leitura pública: tudo, em voz alta => dia5 ;; fx=f.plano='ler' ;; se=!f.linoMorto ;; nota=Caminho da verdade
> Mandar Irene embora com as crianças e ir {sozinho|sozinha} => p_foge ;; fx=f.plano='foge' ;; nota=Caminho da fuga
> Entrar no gabinete do juiz à noite e resolver com ele => dia5 ;; fx=f.plano='juiz' ;; nota=Caminho da vingança
> Entregar Irene e cumprir a sentença, como sempre => dia5 ;; fx=f.plano='oficio' ;; nota=Caminho do ofício

# p_foge templo IRENE
?f.reuniu? Ela não quer. Discute, em voz baixa, para não acordar ninguém. Por fim, Clara aparece na porta, descalça, e isso acaba com a discussão.
?!f.reuniu&&!f.negou? — Você podia ter me dito isso no primeiro dia — ela diz. Então ouve uma voz no corredor pedindo água, uma voz de menina, e não consegue terminar de falar. Você não precisa explicar mais nada.
?f.negou? — Por que você está fazendo isso? — ela pergunta. Você abre a porta do dormitório. Há nove camas. Na terceira, uma menina dorme rindo. Irene fica parada na soleira até as pernas falharem. — Você sabia — ela diz. — Você me disse que não era ninguém. — Mas já está de joelhos ao lado da cama, e você deixou de existir.
Madre Teodora prepara a carroça. — Vocês têm até o amanhecer do sexto dia — ela calcula. — Depois disso, vão contar quantos faltam no cadafalso. — Todos olham para você. — Alguém tem que chegar lá e atrasar a conta.
> "Eu sei." => dia5 ;; fx=f.reuniu=1;f.soltouI=1;K('Você deu a Irene, a Clara e às outras crianças um dia de vantagem.',4)

# dia5 estrada nivel virada
ato: Dia 5 · A última estrada
obj: Chegar à capital.
sempre: f.dia=5
fx: DORME(1)
A estrada é larga e bem cuidada. Há flores plantadas dos dois lados. Alguém achou que quem chega à capital devia ter uma boa impressão.
?f.soltouI? O banco ao seu lado está vazio. Você continua desviando dos buracos do lado dela.
?!f.soltouI? Irene vai no banco ao seu lado. De vez em quando, alguém na estrada reconhece o capuz e puxa as crianças para trás.
?f.apitoNovo? O apito bate no seu peito a cada solavanco.
Na última colina, um homem está sentado numa pedra, descascando uma maçã com uma faca comprida. Usa roupa boa, sem brasão. Há mais dois atrás das árvores. — Bom dia — ele diz. — Eu sou o Raposo. Os do desfiladeiro eram amadores. Peço desculpas por eles.
> "Quanto o juiz pagou?" => ra_fala
> Atacar sem conversa => ra_luta
* genio mente | Perguntar o que o juiz faz com quem termina o serviço para ele => ra_pensa ;; fx=f.raposoFora=1;K('Você convenceu Raposo de que ele era o próximo da lista.',2)
. — Trinta anos cobrando sentenças sem assinatura — você diz. — Quem lhe deu a de ontem? — Raposo conta. — E quem deu a da semana passada, que era o homem que deu a de ontem? — A faca para na maçã.
. Você vê a conta acontecer no rosto dele. Homens inteligentes têm esse defeito: não conseguem parar no meio. — Três amadores, um sargento, {um executor|uma executora} — ele murmura. — E eu. — Ele fecha a faca.

# ra_pensa estrada RAPOSO
— Eu ia me aposentar este ano — diz Raposo. Faz um sinal, e os dois homens saem de trás das árvores, confusos. — Tenho uns papéis guardados. Trinta anos de papéis. Sempre achei que um dia iam servir para alguma coisa. — Ele joga a maçã para você. — Vou deixar uma caixa na porta da frente do tribunal, amanhã cedo. Se você ainda estiver viv{o|a}, dê uma olhada.
> Entrar na cidade => capital ;; fx=f.papeis=1

# ra_fala estrada RAPOSO
— Por você? Oitocentas — ele responde, educado. — É um elogio.<<f.linoMorto?'':' Pelo escrivão, quarenta. Não fique com ciúme, rapaz.'>>
?!f.linoMorto? — Quarenta — repete Lino, ofendido.
— Tenho uma proposta — continua Raposo. — Eu preciso levar uma cabeça e um capuz. O capuz pode estar em qualquer cabeça. Você me dá a carta<<f.linoMorto?'':' e o registro'>>, some, e eu encontro alguém do seu tamanho na próxima vila. Todo mundo sai ganhando. Menos o alguém.
> Aceitar => ra_aceita ;; fx=f.vendeuTudo=1;K('Você comprou a sua vida com a de um desconhecido.',-7)
> "Não." => ra_luta

# ra_aceita estrada RAPOSO
Ele conta as folhas, dobra a carta e guarda tudo com cuidado. É um homem organizado.
?!f.linoMorto? Lino não solta a caixa. Raposo precisa abrir os dedos dele, um por um. — Está *tudo* aí — Lino diz a você, e não a ele. — Está o nome do Daniel.
?!f.soltouI? — E ela? — você pergunta. — Ela vai comigo — diz Raposo. — Ela sempre foi para lá, não foi? — Irene desce da carroça sozinha.
> Ir embora => fim_capuz ;; nota=Final
> Não. Não é possível. Tomar tudo de volta => ra_luta ;; fx=f.vendeuTudo=0;K('Na última hora, você voltou atrás.',4)

# ra_luta estrada RAPOSO
— Que pena — ele diz, e joga a maçã fora.
> Lutar => ra_vence | fim_estrada ;; luta=L('estrada',5,f.otto===2?'raposo:92 cacador:24 cacador:24':'raposo:88 cacador:22',(f.otto===2?'ottoA ':'')+(!f.soltouI&&f.conf>=3?'ireneA':''))

# ra_vence estrada RAPOSO
Raposo se senta na mesma pedra, com a mão na barriga. Procura a maçã com os olhos. — Trinta anos — ele diz. — Você sabe que nunca perguntei a nenhum deles o nome? — Ele olha para o seu capuz. — Você também não, não é? A gente podia ter bebido juntos.
No casaco dele há uma chave com o brasão do tribunal. Porta dos fundos.
> Pegar a chave e entrar na cidade => capital ;; fx=f.chave=1
> Ficar com ele até o fim e perguntar o nome dele => ra_nome ;; fx=f.chave=1;K('Você ficou com Raposo até ele morrer.',2)

# ra_nome estrada RAPOSO
— Anselmo — ele responde, surpreso. — Anselmo Raposo. Minha mãe... — Ele não termina. O nome já foi suficiente. Você fecha os olhos dele e fica com a maçã na mão, sem saber por quê.
> Entrar na cidade => capital

# capital mercado nivel loja img=mercado
`.replace('capital mercado','capital vila')+`
ato: Dia 5 · A capital
obj: Preparar o amanhecer.
fx: DORME(1)
sempre: if(!f.cap){ f.cap=1; e.horas=3; }
O cadafalso já está montado na praça. Você conhece o carpinteiro. Ele acena, de longe, como sempre. Há barracas em volta vendendo doces para o dia seguinte. Uma delas vende uma bonequinha de pano com uma corda no pescoço.
?e.horas>0? A noite está começando. Dá para fazer **<<e.horas>1?e.horas+' coisas':'mais uma coisa'>>** antes do amanhecer.
?e.horas<=0? Os sinos dão quatro horas. Falta pouco.
> Ir à sua casa => ca_casa ;; uma ;; custa
> Falar com o carpinteiro sobre a alavanca => ca_alavanca ;; uma ;; custa
> Procurar os pais dos outros soldados da Terceira => ca_pais ;; uma ;; custa
> Entrar pela porta dos fundos do tribunal => ca_arquivo ;; uma ;; custa ;; se=f.chave
> Dormir na cela ao lado da de Irene => ca_cela ;; uma ;; custa ;; se=!f.soltouI
> Ir ao gabinete do Juiz Aldemar => juiz ;; se=e.horas<=0&&(f.plano==='juiz'||f.plano==='foge')
> Subir ao cadafalso. O dia está nascendo => amanhecer ;; se=e.horas<=0&&f.plano!=='foge'

# ca_casa taverna
fx: f.casa=1
Tudo está como você deixou. Três cadeiras. A espada de Daniel, que mandaram com as cinco linhas, continua embrulhada no canto. Você nunca a tirou do pano.
Tira agora. No cabo há um entalhe: três riscos e um furo no meio, como os buracos de um apito. A lâmina está limpa. **Nunca foi usada.**
> Levá-la com você => capital ;; fx=e.h.fio+=2;f.espada=1;K('Você levou a espada de Daniel.',0)
> Deixá-la na mesa, na cadeira dele => capital

# ca_alavanca vila
fx: f.alavanca=1
— Quer que eu prenda a alavanca? — repete o carpinteiro. Ele conhece você há dezenove anos, e vocês nunca passaram do bom-dia. — O alçapão não vai abrir. Vão achar que emperrou. Você ganha uns cinco minutos. — Ele guarda o martelo. — Eu faço essas coisas para ficarem bem-feitas. Nunca me pediram uma que não funcionasse. — E, depois de um tempo: — Vai ser a melhor que eu já fiz.
> Agradecer => capital

# ca_pais taverna
fx: f.pais=1; K('Você contou aos pais dos soldados por que os filhos deles morreram.',2)
Você bate em sete portas. Em todas há uma carta de cinco linhas numa moldura. *Febre.*
Você conta tudo: a igreja, o lacre, o pão. Uma mãe manda você sair. Um pai fica em silêncio e depois diz: — Ele voltou diferente daquele mês. Eu perguntei. Ele disse que tinha visto um telhado cair. — O velho tira a moldura da parede. — A que horas é a leitura?
> Voltar para a praça => capital

# ca_arquivo biblioteca
fx: f.papeis=1
A chave de Raposo abre uma porta sem placa. Dentro há prateleiras e prateleiras de cartas com lacre vermelho. São ordens. Aldeias. Datas. Vale do Linho é a de número **quarenta**.
Na margem de cada uma há uma anotação, sempre a mesma: *terra liberada, vendida a.* E um nome. Muitos nomes são de gente que mora naquela praça, de frente para o cadafalso.
> Levar as quarenta cartas => capital ;; fx=K('Você tirou do tribunal as quarenta ordens do juiz.',2)
> Escolher as mais caras e cobrar de quem comprou => capital ;; nota=+350 moedas ;; fx=G(350);f.papeis=0;K('Você vendeu as ordens de volta a quem tinha lucrado com elas.',-6)

# ca_cela masmorra IRENE img=prisao
fx: f.conf=(f.conf||0)+1
Você se senta no corredor, do lado de fora da grade. Ela se senta do lado de dentro. Há uma vela.
— Conte alguma coisa dele — ela pede. — Não do soldado. De quando era pequeno.
Você conta do dia em que ele tentou libertar todas as galinhas do vizinho, porque achava que elas estavam presas. Conta que ele chorou quando elas voltaram sozinhas. Irene ri com a mão na boca e depois não está mais rindo. — Eu queria ter conhecido ele — ela diz. — Por mais de um *obrigado, dona*.
> Ficar até a vela acabar => capital

# juiz salao JUIZ
ato: Antes do amanhecer · O gabinete
obj: Encarar o Juiz Aldemar.
?f.soltouI? O juiz está de camisola, diante de uma bandeja de chá. Tem mãos macias. Não se assusta. — Você chegou — ele diz. — E sem a mulher. Isso é inconveniente.
?!f.soltouI? O juiz está de camisola, diante de uma bandeja de chá. Tem mãos macias. Não se assusta. — Você chegou — ele diz. — E a mulher já está na cela. Dentro do prazo. Eu esperava menos.
?f.soltouI? Quando ele gritar, vão mandar cavaleiros atrás da carroça. Você precisa que ele não grite por mais algumas horas.
— Sente-se. Eu conheci o seu filho, sabia? Assinei as cinco linhas pessoalmente. Achei que era o correto. — Ele mexe o chá. — Vale do Linho tem prata no subsolo. Com ela, eu pago três hospitais. Oitenta e sete pessoas. **Você, de todos, devia entender que às vezes alguém precisa puxar a alavanca.**
> Matá-lo com as próprias mãos => ju_mata ;; fx=K('Você matou o Juiz Aldemar no escuro, sem testemunhas.',-3)
> Vestir nele o capuz e levá-lo à praça => ju_capuz ;; nota=A praça espera uma condenada encapuzada
> "Assine a confissão." => [int e.h&&f.papeis?8:11 Carismático] ju_assina | ju_grita
> "Quero o que você pagou a Raposo, e o perdão de Irene." => ju_vende ;; nota=+800 moedas

# ju_grita salao JUIZ
Ele grita. Tem uma voz surpreendentemente forte. Dois guardas entram antes que a xícara dele chegue ao pires.
> Lutar => ju_depois ;; luta=L('salao',6,'guarda:30:Guarda_do_tribunal guarda:30:Guarda_do_tribunal besteiro:24')

# ju_depois salao JUIZ
O juiz está atrás da cortina. Os pés dele aparecem embaixo. Estão descalços.
> Matá-lo => ju_mata ;; fx=K('Você matou o Juiz Aldemar no escuro, sem testemunhas.',-3)
> Vestir nele o capuz e levá-lo à praça => ju_capuz
> Obrigá-lo a assinar => ju_assina

# ju_assina salao JUIZ
fx: f.confissao=1; K('O juiz assinou a própria confissão.',3)
Ele lê a folha até o fim e corrige uma vírgula. — Isto não vale nada sem quem leia — diz Aldemar.
Lá fora, a praça começa a encher. Você dobra o papel. — Todo enforcamento tem leitura pública — você responde. — É a lei.
> Ir para a praça com a confissão => amanhecer

# ju_mata salao
Dura menos do que um enforcamento e é muito mais feio. Quando acaba, você endireita a camisola dele, por hábito.
Na mesa há uma pilha de cartas para assinar. A de cima é de amanhã. Outro nome, outra aldeia. Embaixo da linha, já está escrito quem assina na ausência do juiz: o vice-juiz. E na ausência dele, outro. **A lista tem dois metros.**
> Sair pela janela => fim_toga ;; nota=Final
> Ficar e esperar que encontrem você => fim_lugar ;; nota=Final. Todos vão procurar por você, e não pela carroça

# ju_capuz vila JUIZ virada
fx: f.juizCorda=1
Um corpo pequeno, um saco na cabeça, uma mordaça. Ninguém olha duas vezes para quem vai morrer. Você passou dezenove anos contando com isso.
Você o leva pelo braço através da multidão que veio ver a padeira. Um menino joga um doce nele. No alto do cadafalso, você põe a corda no lugar. É uma corda nova. **Só você sabe quem está embaixo do pano.**
> Puxar a alavanca => fim_troca ;; nota=Final
> Tirar o capuz dele diante de todos => amanhecer ;; fx=K('Você teve o juiz na corda e tirou o capuz dele.',4)

# ju_vende salao JUIZ
Ele sorri pela primeira vez. É um sorriso de alívio. — Finalmente, alguém razoável — diz, e abre uma gaveta. — Eu devo ao seu filho, de certo modo. Ele me poupou trinta e um soldos.
> Pegar o dinheiro => fim_preco ;; nota=Final ;; fx=G(800);K('Você aceitou o dinheiro do homem que mandou queimar o vale.',-8)
> Fechar a gaveta nos dedos dele => ju_depois ;; fx=K('Você não conseguiu aceitar.',2)

# amanhecer vila img=portao-muralha
ato: Dia 6 · Amanhecer
obj: Decidir como isto termina.
A praça está cheia. O sol ainda não passou da muralha. O alçapão é novo e cheira a pinho.
?f.juizCorda? Quando o capuz sai, há um segundo em que ninguém entende. Depois alguém grita o nome dele. **É o Juiz Aldemar, de camisola, com a corda no pescoço.**
?!f.soltouI? Irene sobe os treze degraus sozinha. Para no lugar certo, sem que ninguém mostre. Olha para a praça, para os doces, para a bonequinha de pano. — Quanta gente — ela diz.
?f.reuniu&&!f.soltouI? Lá atrás, em cima de uma carroça, uma freira muito alta tem uma menina nos ombros.
?f.pais? Sete famílias estão na primeira fila, com molduras vazias nas mãos.
?!f.linoMorto? Lino está no seu lugar, junto à escada. Engomou o colarinho. — O registro — ele anuncia, e a voz falha. Ele limpa a garganta. — **O registro.**
> Fazer um sinal para Lino ler => le_tudo ;; se=!f.linoMorto
> Ler você mesm{o|a} a carta do juiz => le_tudo ;; se=f.linoMorto&&(f.abriu||f.confissao)
> Pôr a corda e puxar a alavanca, como nas outras duzentas e doze vezes => fim_oficio ;; nota=Final ;; se=!f.soltouI
> "Fui eu. Eu soltei a condenada." => fim_lugar ;; nota=Final ;; se=f.soltouI

# le_tudo vila
fx: K('A verdade sobre Vale do Linho foi lida em voz alta na praça.',4)
São sessenta e quatro folhas. Ele começa pelo portão da prisão. A multidão ri do cavalo. Ri menos no rio. Quando ele chega à tranca do lado de fora da porta, ninguém mais está mastigando.
?f.testemunho? *"Eu, Otto Brandt, estava em Vale do Linho e acendi o fogo."*
?f.papeis? Depois vêm as outras ordens. Quarenta aldeias. Cada nome tem alguém na praça que o conhece.
?f.confissao? Por último, a confissão, com a vírgula corrigida.
Uma dúzia de guardas do tribunal abre caminho até a escada. O capitão deles põe o pé no primeiro degrau. — Basta — ele diz. Não parece ter certeza.
> Pôr-se no alto da escada até ele terminar de ler => le_defende
> "A lei proíbe interromper a leitura, capitão." => [int f.pais||f.papeis?8:10 Carismático] le_lei | le_defende
> Soprar o apito => le_apito ;; se=f.apitoNovo&&f.reuniu
* ar luz terra | Levar a voz dele a cada canto da cidade => le_lei ;; fx=K('A cidade inteira ouviu o registro.',2)
. A voz de Lino cresce sem que ele perceba. Entra pelas janelas, desce pelas chaminés, atravessa o mercado e o quartel. No porto, um estivador larga um saco. No hospital que a prata pagou, alguém se senta na cama.
. Não há mais como mandar calar. Já foi ouvido.

# le_apito vila CLARA
fx: K('Nove apitos responderam ao seu.',3)
Três notas, a do meio desafinada.
Do fundo da praça, outro apito responde. Depois outro. São nove. As pessoas se afastam, e as crianças de Vale do Linho atravessam a multidão em fila, do maior para o menor, de mãos dadas. O último lugar na ponta é de Clara, com o rosto descoberto.
O capitão da guarda olha para o rosto da menina. Tira o pé do degrau.
> Deixar Lino terminar => le_fim

# le_lei vila
O capitão conhece a lei. Conhece também os homens atrás dele: um tinha um irmão na Terceira. Ele tira o elmo e o põe embaixo do braço. — Termine — diz a Lino. — Mais alto.
> Deixar Lino terminar => le_fim

# le_defende vila
Eles sobem. A escada é estreita, e só passam dois de cada vez. Atrás de você, Lino lê mais depressa, sem parar.
> Lutar => le_fim | fim_lugar ;; luta=L('vila',6,'guarda:32:Guarda_do_tribunal guarda:32:Guarda_do_tribunal besteiro:26'+(f.otto===2?' guarda:28:Guarda_do_tribunal':''),(f.otto===2?'ottoA':''))

# le_fim vila IRENE
Lino vira a última folha. — *"Dia 6"* — ele lê. — *"Amanheceu."* — E para. O resto ainda não aconteceu.
A praça está em silêncio. Todos olham para o cadafalso, e você percebe que olham para **você**. É você que está com a mão na alavanca.
?f.soltouI? Não há condenada. Há uma corda vazia, balançando.
?!f.soltouI? — O juiz é culpado — diz Irene, baixo, só para você. — Isso não me faz inocente. Trinta e um. Um deles era o seu. — Ela ajeita a corda no próprio pescoço. — Decida você. Eu confio.
> Cortar a corda. "Esta sentença foi assinada por um assassino" => fim_registro ;; nota=Final ;; se=!f.soltouI&&(f.pais||f.papeis||f.copia||f.reuniu)
> Cortar a corda e levá-la dali antes que mudem de ideia => fim_clara ;; nota=Final ;; se=!f.soltouI&&f.reuniu
> Fazer o que ela pede => fim_corda ;; nota=Final ;; se=!f.soltouI
> Tirar o capuz e pendurá-lo na corda => fim_registro ;; nota=Final ;; se=f.soltouI
> Cortar a corda e descer da forca com ela => fim_estrada2 ;; nota=Final ;; se=!f.soltouI&&!(f.pais||f.papeis||f.copia||f.reuniu)

! registro bom 5 aprendiz-01 vila | Sessenta e quatro folhas | Todo enforcamento tem leitura pública. Leve um bom escrivão até lá, vivo.
A corda cai. Não faz barulho nenhum.
O juiz é julgado naquele mês. Pede para não haver leitura. Negam. Vale do Linho recebe de volta a terra, a prata e oitenta e sete lápides.
?!f.soltouI? Irene também é julgada, de novo, por gente que perdeu alguém. Dura quatro dias. A sentença tem uma linha: *todos os dias, até morrer, ela fará o pão de quem perdeu um filho na Terceira, e o entregará na porta, em pessoa.* São trinta e uma portas. Na primeira manhã, nenhuma se abre. Na segunda, abre-se uma. A vigésima terceira é a sua.
?f.soltouI? Irene fica sabendo pelo jornal, numa cidade junto ao mar. Um ano depois, uma mulher de lenço bate na sua porta com um pão doce embrulhado num pano. Fica parada na soleira, pronta para ir embora. Você põe mais uma cadeira na mesa.

! clara bom 4 campones-04 estrada | Dez passos | Às vezes a lei está certa e a pessoa está viva. Alguém precisa escolher.
Vocês correm. Ninguém tenta impedir com muita vontade. Um guarda chega a apontar o caminho mais curto até o portão.
Na estrada, Clara dorme com a cabeça no colo da mãe e ri de alguma coisa. Irene olha para você por cima da menina. — Eu devo uma vida a você — diz. — Não — você responde. — Você deve uma ao Daniel. Está dormindo aí.
Elas descem perto do litoral. Você continua. Tem uma carta para queimar, um capuz para jogar no rio e, pela primeira vez em vinte anos, nenhum lugar onde precise estar ao amanhecer.

! corda amargo 2 campones-02 vila | Duzentas e treze | Ela pediu. Você sabia o nome dela.
Você põe a corda como se põe um cachecol numa criança. Ela agradece. — Deixa eu ver o seu rosto? — pede Irene. Você tira o capuz. Regra dois.
?f.reuniu? — Conte para a Clara que eu não senti medo — ela diz. — Você sente? — você pergunta. — Muito — responde Irene. E sorri, com o dente que falta.
?!f.reuniu&&f.escondeu? — Não conte para a Clara — ela pede. — Nunca. — Você sente medo? — você pergunta. — Muito — responde Irene. E sorri, com o dente que falta.
?!f.reuniu&&!f.escondeu? — Eu vou ver a minha filha — ela diz. Você abre a boca. Ainda dava tempo de contar. — Você sente medo? — pergunta, em vez disso. — Muito — responde Irene. E sorri, com o dente que falta.
Em dezenove anos, você sempre olhou para a alavanca. Desta vez, olha para ela até o fim.
Você nunca mais usou o capuz. Um dia por mês, sobe uma colina com um pão torto, que ainda não aprendeu a fazer direito. São duas covas, lado a lado. Você pediu assim. Ninguém entendeu.

! lugar bom 4 cavaleiro-05 vila | O lugar vazio | Alguém tinha que estar no cadafalso quando o sol nascesse.
Um cadafalso não pode ficar vazio. É a regra mais antiga de todas. Você a conhece melhor do que ninguém, porque era você quem a fazia cumprir.
O carpinteiro reconhece você quando sobe. Tira o chapéu. {O aprendiz|A aprendiz} que vai puxar a alavanca tem as mãos suadas. — Corda nova — você ensina. — Não deixe que olhem para o seu rosto. — E então, porque já não importa: — A terceira regra é mentira. Converse com eles.
<<f.soltouI?'A esta hora, uma carroça cheia de crianças está vendo o mar.':'Na confusão, alguém tirou Irene dali. Você não viu quem, e não perguntou.'>> Você tem um apito no pescoço. No último instante, antes do alçapão, sopra. É um som bobo, desafinado no meio. <<f.vendeu9?'Ninguém responde. Eles sabem quem contou onde estavam.':'**De muito longe, você tem certeza de que alguém responde.**'>>

! troca ruim -2 nobre-03 vila | O corpo debaixo do capuz | Ninguém olha duas vezes para quem vai morrer.
A alavanca desce. A praça aplaude a morte da padeira. Você deixa que aplaudam.
Quando tiram o capuz do corpo, você já está longe. Dizem que houve um grito, depois um silêncio, depois uma correria. O vice-juiz tomou posse na mesma tarde. A primeira coisa que fez foi mandar queimar todos os registros da semana.
Ninguém nunca leu nada em voz alta. Vale do Linho é uma mina de prata. Você enforcou o homem certo, e o reino acha que foi um engano. Às vezes, à noite, você também não sabe a diferença.

! toga ruim -3 nobre-03 telhados | A lista de dois metros | Havia outro nome embaixo da linha.
Encontram o juiz às sete. Às nove, há outro juiz. Às dez, ele assina a ordem que estava no alto da pilha.
Você tem uma recompensa pela cabeça e um rosto que ninguém nunca viu. Isso devia ajudar. Você passa por cartazes com um capuz desenhado.
Anos depois, matou quatro deles. A lista não diminuiu um palmo. Numa estalagem, um rapaz conta a história do carrasco que virou vingador, e todos bebem ao seu nome, que ninguém sabe. Você paga a sua parte. Lembra-se de <<f.linoMorto?'uma mão aberta num rio, e de uma caixa de papel que ninguém foi buscar.':'sessenta e quatro folhas de papel e de alguém que só queria um lugar para ler.'>>

! preco ruim -7 nobre-01 salao | Um soldo de volta | Oitocentas moedas. Ele até arredondou.
É um dinheiro bonito, novo, sem nenhuma marca. Você compra uma casa com jardim. A janela da cozinha dá para uma mina de prata.
O perdão de Irene tinha um erro de redação. Você descobre meses depois, por acaso. *Perdoada depois de cumprida a pena.* O juiz sempre foi cuidadoso com as vírgulas.
Você dorme bem. Voltou a dormir bem. Só não consegue mais comer pão: não por medo. É que toda vez, antes da primeira mordida, a sua boca diz sozinha: *obrigado, dona.*

! oficio ruim -5 guarda-04 vila | O pátio de dentro | Corda nova. Não mostre o rosto. Não converse.
Você faz tudo certo. Ela cai reto. O povo aplaude e vai comprar doces.
?f.abriu? Você sabia o que dizia a segunda folha. Sabia desde a capela. Fez assim mesmo, porque era o que sabia fazer. Quando chamam você ao pátio de dentro, para *receber o pagamento*, você vai andando com as próprias pernas.
?!f.abriu? Depois chamam você ao pátio de dentro, para receber o pagamento. Há uma segunda forca, menor. Um rapaz de capuz novo olha para o chão. A carta está aberta em cima de uma mesa, e finalmente alguém a lê para você.
— Alguma última palavra? — pergunta o rapaz. Você pensa em duzentas e treze pessoas que tinham alguma coisa a dizer e em quantas vezes você não ouviu. — Tenho — você começa. Ele puxa a alavanca. Regra três.

! flores ruim -4 fantasma-01 cemiterio | Vale do Linho, segunda vez | Você tinha o direito. Era só isso que você tinha.
É rápido. Você é profissional. As flores secas grudam na saia dela.
?!f.linoMorto? Lino escreve uma linha e para. — Eu não sei como termina — ele diz. Chora. — Eu não sei como é que se escreve isso.
Otto tenta falar com você três vezes naquela noite. Na quarta, consegue. Conta da porta da cinza. Conta das nove crianças. Conta quem abriu.
Você vai até o mosteiro, porque precisa ver. Há uma menina na cozinha com metade do rosto igual ao dela. — Você conheceu a minha mãe? — pergunta Clara. **Você ainda está com as mesmas luvas.**

! luvas ruim -6 necromante-05 taverna | Luvas pretas | Alguém pagou para que o barulho parasse.
Dona Celeste não consegue olhar. Paga com o rosto virado para a parede. — Ela disse alguma coisa? — pergunta. — Disse que tinha flores para deixar no vale — você responde. Ela tapa os ouvidos.
Você manda a cabeça à capital numa caixa, com a carta ainda lacrada. O juiz abre as duas. Fica satisfeito com a primeira. Três dias depois, um homem educado bate na sua porta. Ele tem uma maçã na mão.
Você nunca passou pelo Vale do Linho. Nunca leu as placas. Morreu sem saber de que o seu filho tinha morrido e sem saber de quantas coisas ele tinha sido capaz.

! capuz ruim -7 assassino-01 estrada | Qualquer cabeça | O capuz serve em todo mundo.
Raposo é um homem de palavra. Na vila seguinte, encontra um lenhador do seu tamanho. Tinha mulher e um cachorro.
Você muda de nome, de barba, de reino. Fica com o ofício de entalhar brinquedos. Vende bem. Só não faz apitos. Quando as crianças pedem, você diz que não sabe.
?f.linoMorto? O registro foi rio abaixo com Lino. Você era a única pessoa que ainda podia dizer quem Daniel tinha sido, e vendeu isso junto com o resto. **Agora ele morreu de febre, e é verdade, porque não há mais ninguém que diga o contrário.**
?!f.linoMorto? O registro virou cinza na lareira de alguém. Existia uma página, uma só, em que estava escrito, com letra caprichada, quem Daniel tinha sido. Você a vendeu junto com o resto. **Agora ele morreu de febre, e é verdade, porque não há mais ninguém que diga o contrário.**

! estrada2 amargo 2 cavalo-03 estrada | Sem número | Cortar a corda foi fácil. Difícil era quem acreditasse.
Vocês descem os treze degraus no meio da confusão. A praça ouviu, mas uma praça esquece depressa quando não há papel. Na semana seguinte, o juiz diz que foi tudo invenção de um carrasco enlouquecido pela dor, e metade das pessoas acha isso razoável.
Vocês vivem na estrada. Fazem pão numa cidade, consertam cercas em outra. Ela nunca pede que você a perdoe. Você nunca diz que perdoou. Um dia, percebe que faz um ano que não conta quantas pessoas enforcou.
— Duzentas e doze — diz Irene, do outro lado da fogueira. — Você fala dormindo. — E lhe passa um pedaço de pão, a parte da casca, porque sabe que é a de que você gosta.

! estrada amargo 0 fantasma-05 estrada semep | Cinco linhas | A estrada seguiu sem você.
Alguém encontra você na beira da estrada e fecha os seus olhos. Não sabe quem era. O capuz está no chão, vazio.
A Coroa manda uma carta para a sua casa, porque é o procedimento. Tem cinco linhas. Diz que foi *febre*. Não há ninguém para abri-la. Ela fica embaixo da porta, ao lado de outra igual, um pouco mais antiga.

~ f.reuniu&&f.fimk!=='x' :: **Clara** faz pão em cima de um caixote, porque ainda não alcança a mesa. Quebra os ovos do lado errado. Ninguém corrige.
~ f.escondeu&&!f.reuniu :: **Clara** pergunta às vezes pela moça da carroça. Madre Teodora diz que ela gostou muito do pão.
~ f.negou&&!f.reuniu :: **Clara** nunca mais perguntou por ninguém no portão. Quando chegam visitas, ela entra.
~ !f.linoMorto&&['registro','clara','lugar','corda'].includes(e.fimk) :: **Lino** publicou o registro com o nome de todos os que aparecem nele. A mãe engomou a capa. A moça da biblioteca pediu que ele assinasse o exemplar.
~ !f.linoMorto&&e.fimk==='oficio' :: **Lino** foi levado para o mesmo pátio, na mesma manhã. Pediu para anotar. Deixaram. A última linha é sobre você.
~ f.linoMorto :: **Lino** foi encontrado por pescadores, rio abaixo. A mãe recebeu uma carta de cinco linhas.
~ f.avo===2 :: **O avô de Lino** agora tem uma história só. Na família, todos a contam do mesmo jeito: ele quis ver o sol.
~ f.otto===2 :: **Otto** pediu para ser julgado. Passou nove anos na prisão de Santa Aldina. Nove meninas e meninos, um a cada ano, foram visitá-lo.
~ f.otto===-1 :: **Otto** não tem lápide. A menina que o queimou perguntou o que tinha acontecido com o soldado que chorava. Ninguém soube responder.
~ f.receita :: **Miguel** acorda às três da manhã. O pão dele é o melhor de Alqueive. A receita está emoldurada na parede, e ele não deixa ninguém tocar.
~ f.no :: **Em Pedra Rasa**, todas as crianças sabem dar o nó de sete voltas.
~ f.viuva :: **Dona Celeste** tirou as luvas na primavera. Escreveu a você uma carta comprida, sem pedir nada.
~ f.viuvaPaga&&e.fimk!=='luvas' :: **Dona Celeste** esperou uma notícia durante um ano. Depois entendeu que tinha pagado por ela e que ninguém ia trazê-la.
~ f.chantBraz :: **Braz** fechou a porta dos fundos da estalagem. Nunca mais a deixou aberta para ninguém.
~ f.vendeu9 :: **O mosteiro** foi encontrado vazio pela guarda do juiz, com a sopa ainda na mesa. Madre Teodora tinha visto você voltar do posto. As crianças estavam em fila antes de você chegar ao portão. Elas não voltaram a apitar.
~ f.apitoNovo :: **O apito** está pendurado na sua janela. Quando venta do norte, toca sozinho.
`.replace("f.reuniu&&f.fimk!=='x'","f.reuniu"));
})(typeof window!=='undefined'?window:globalThis);
