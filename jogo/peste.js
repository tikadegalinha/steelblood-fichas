/* A Cidade que Tosse: investigação numa cidade fechada pela peste. */
(function(raiz){
'use strict';
const M=raiz.M, at=M.at;
Object.assign(M.CRIATURAS,{
 saqueador:{nome:'Saqueador',ret:'bandido-01',a:[2,2,1],pv:20,def:8,mov:4,ac:[at('Porrete',{d:1,mais:2})]},
 saqMasc:{nome:'Saqueador mascarado',ret:'bandido-04',a:[2,3,1],pv:18,def:9,mov:5,ac:[at('Navalha',{attr:'agi',d:1,mais:2})]},
 ratao:{nome:'Rato do esgoto',ret:'rato-gigante-01',a:[2,3,1],pv:18,def:8,mov:5,ac:[at('Mordida suja',{attr:'agi',d:1,mais:1,ef:'veneno',dif:8})]},
 reiRato:{nome:'O Rei dos Ratos',sub:'Cem caudas atadas num nó só',ret:'rato-gigante-01',a:[4,2,3],pv:92,def:8,mov:4,tam:2,chefe:1,ac:[at('Cem bocas',{d:2,mais:2,ef:'veneno',dif:9}),at('Enxurrada',{attr:'int',tipo:'marca',forma:'cone',d:3,mais:2,alc:6,cd:3}),at('Chicote de caudas',{d:1,mais:3,giro:1,cd:2})]},
 milicia:{nome:'Miliciano',ret:'guarda-01',a:[2,2,1],pv:26,def:9,mov:4,ac:[at('Lança',{d:1,mais:3})]},
 luvaPreta:{nome:'Homem do Duque',ret:'assassino-03',a:[2,4,2],pv:30,def:10,mov:5,ac:[at('Agulha',{attr:'agi',d:1,mais:3,ef:'veneno',dif:10})]},
 tadeuI:{nome:'Doutor Tadeu',sub:'Ele só queria saber quanto tempo levava',ret:'curandeiro-02',a:[2,3,5],pv:98,def:10,mov:4,mal:1,longe:1,chefe:1,ac:[at('Frasco de febre',{attr:'int',d:2,mais:2,alc:7,ef:'veneno',dif:10}),at('Nuvem amarela',{attr:'int',tipo:'marca',forma:'cruz',d:3,mais:4,alc:9,el:'Trevas',cd:3}),at('Bisturi',{attr:'agi',d:2,mais:2,cd:1})]},
 pulgaA:{nome:'Pulga',ret:'bandido-08',a:[1,4,2],pv:34,def:10,mov:6,longe:1,ac:[at('Estilingue',{attr:'agi',d:1,mais:4,alc:7})]},
 morganaA:{nome:'Capitã Morgana',ret:'guarda-07',a:[3,3,2],pv:56,def:10,mov:4,ac:[at('Lança longa',{d:2,mais:2,alc:2})]}});
const tosse=e=>e.f.tosse||0;
raiz.CONTAR({id:'peste',nome:'A Cidade que Tosse',ret:'curandeiro-02',capa:'beco',genero:'Investigação · quem trouxe a peste?',sub:'Valverde está trancada por fora. Em cinco dias, o Duque vai queimá-la com todos dentro. Você entrou para descobrir de onde vem a doença, e a resposta é a última pessoa que alguém quer culpar.',pergunta:'Quem atravessa o portão?',botao:'Entrar em Valverde',morte:'fim_vala',
 loja:{nome:'Contrabandista do muro',fala:'— Não encosta na mercadoria. Aponta. O preço subiu, sim. O senhor ouviu quantos morreram ontem?'},
 medidas:e=>[['Dia',(e.f.dia||1)+' de 5'],['Mortos',e.f.mortos||612],['Você',tosse(e)>=3?'febre alta':tosse(e)>=1?'está tossindo':'sem sintomas',tosse(e)>=1]],
 relogio:e=>({tit:'O prazo',txt:`Dia ${e.f.dia||1} de 5. Ao amanhecer do sexto, o Duque de Arcos vai queimar Valverde.`})},`
@ TADEU Doutor Tadeu | curandeiro-02
@ AURORA Irmã Aurora | curandeiro-04
@ PULGA Pulga | bandido-08
@ BISPO Bispo Honório | sacerdote-01
@ MARQ Marquesa Leonor | nobre-02
@ ABEL Abel, o coveiro | campones-03
@ VAL Valério, o barbeiro | curandeiro-06
@ QUI Quirino, o boticário | alquimista-02
@ MOR Capitã Morgana | guarda-07
@ SAID Said, do Cais | comerciante-04
@ DUQUE O emissário do Duque | nobre-01
$ zero O primeiro morto foi Lucas, um noviço do Hospital da Luz. O bispo escondeu isso.
$ agua O poço dos curtumes está limpo. Quem bebe dele não adoece mais do que os outros.
$ cais Os estrangeiros do Cais adoecem menos porque fervem a água e não aceitam caridade de ninguém.
$ caldo Todas as casas atingidas têm uma coisa em comum: receberam visita e caldo do Hospital da Luz.
$ imune Irmã Aurora cuida de doentes há quarenta dias sem luva nem máscara e nunca teve um espirro.
$ duque Há caixas com o selo do Duque no esgoto. Dentro havia frascos iguais aos do doutor Tadeu.
$ sabe É Aurora quem leva a peste, no caldo e nas mãos. Ela sabe e não conseguiu parar.
$ cura O sangue de Aurora cura. Um pouco por dia salva poucos. Todo ele salvaria a cidade.
$ autor Foi Tadeu quem pôs a peste em Aurora, a mando do Duque. O fogo é para apagar a prova.

# inicio vila MOR img=portao-muralha
ato: Dia 1 · O portão de Valverde
obj: Entrar na cidade e descobrir a origem da peste.
fx: f.mortos=612; f.dia=1
O portão foi pregado por fora com tábuas de caixão. Eram as que havia.
— Vou repetir, para o senhor{|a} não dizer que não sabia — fala a Capitã Morgana, sem tirar o lenço do rosto. — Entra. Não sai. Se achar a causa, a gente abre. Se não achar, o Duque queima Valverde ao amanhecer do sexto dia. São quatro mil pessoas. Já foram quatro mil e seiscentas.
Você é {investigador|investigadora}. Já encontrou assassinos, ladrões, um rei disfarçado de padeiro. Nunca procurou uma coisa que não tivesse mãos.
Em cima do muro há barris de óleo, em fila, já com os pavios.
> Entrar => p1_pulga
> "Quem foi o último que mandaram?" => i_ultimo
> "O Duque tem muita pressa." => i_pressa ;; fx=f.pressa=1
> Pedir o pagamento adiantado => p1_pulga ;; nota=+80 moedas ;; fx=G(80)

# i_ultimo vila MOR img=portao-muralha
— Um bom homem — ela diz. — Durou nove dias. Mandava um bilhete por dia por cima do muro. O último dizia: *"Já sei quem é, mas não consigo escrever."* — Ela pensa. — A gente achou que fosse fraqueza na mão.
> Entrar => p1_pulga ;; fx=f.bilhete=1

# i_pressa vila MOR img=portao-muralha
Ela olha para os barris. — Vieram com ele no primeiro dia — responde a capitã. — No *primeiro*. Tinham morrido onze pessoas. — Fica em silêncio, como se ouvisse aquilo pela primeira vez. — O senhor{|a} faz perguntas ruins. Entre logo.
> Entrar => p1_pulga

# p1_pulga vila PULGA img=beco
O silêncio de Valverde é pontuado por tosses. Vêm das janelas, de trás das portas, de baixo de lonas. Parece uma conversa entre casas.
Alguém puxa a sua bolsa. Você segura um pulso muito fino. Do outro lado há uma garota de uns treze anos, de boné, com um lenço cheio de cravos amarrado no nariz. — Eu ia devolver — ela diz.
Nas portas há marcas a giz: um risco para cada morto. A porta atrás dela tem quatro. — Eram cinco lá dentro — explica a garota. — Eu sou o que sobrou. Me chamam de Pulga, porque ninguém consegue me matar.
> "Conhece bem a cidade, Pulga?" Contratá-la => p1_guia ;; nota=10 moedas ;; fx=e.h.moedas=Math.max(0,e.h.moedas-10);f.pulga=1
> Dar a ela a sua comida => p1_guia ;; fx=f.pulga=2;K('Você deu a sua comida a uma órfã da peste.',2)
> Soltar o pulso e seguir {sozinho|sozinha} => p1_hosp ;; fx=f.pulga=0

# p1_guia vila PULGA img=beco
Ela anda na sua frente, de costas, falando. — Não encosta nas maçanetas. Se alguém cair, não segura. Se vir gente de bico, é o doutor Tadeu, ele é bom. Se vir gente cantando, é a procissão, sai da frente. — Conta nos dedos. — E, se estiver triste, vai no Hospital da Luz ver a Irmã Aurora. **Todo mundo vai.** Ela segurou a mão da minha mãe até o fim. A mão da minha mãe estava preta, e ela segurou.
> Ir ao hospital => p1_hosp

# p1_hosp templo AURORA
ato: Dia 1 · Hospital da Luz
obj: Ver os doentes.
Era uma igreja. Agora há catres até o altar. São trezentos doentes e o cheiro de vinagre. No meio deles anda uma freira jovem, de mangas arregaçadas, com um balde numa mão e uma criança no quadril. Ela não usa máscara nem luvas. Sorri para cada um como se tivesse esperado o dia inteiro para vê-lo.
— Você é {o novo investigador|a nova investigadora} — diz a Irmã Aurora. — Está com cara de quem não dormiu. — Ela lhe dá uma tigela de caldo quente antes que você possa responder. — O outro também não dormia. Eu fechei os olhos dele na terça.
O caldo cheira a alho e tomilho. Há quarenta e poucas pessoas olhando você segurar aquela tigela, com inveja e com carinho.
> Beber => ho_bebe ;; fx=f.bebeu=1;f.tosse=0
> Dar a tigela ao doente mais próximo => ho_da ;; fx=K('Você deu o seu caldo a um doente.',1)
> "A senhora não tem medo de pegar?" => ho_medo
* sentidos genio | Observar as mãos dela => ho_medo ;; fx=f.maos=1
. São mãos de quem trabalha: rachadas, com cortes de panela e queimaduras de cera. **Todas as feridas estão fechadas e limpas.** Naquela cidade, qualquer arranhão infecciona em horas.
. Você guarda isso, sem saber em que gaveta.

# ho_bebe templo AURORA
Está muito bom. Você não tinha percebido que estava com frio. — Isso — ela diz, satisfeita, e limpa o seu queixo com o polegar, como se faz com criança. — Volte amanhã. Tem sempre.
> Procurar o doutor Tadeu => p1_tadeu

# ho_da templo AURORA
O homem segura a tigela com as duas mãos e chora. Aurora olha para você por mais tempo. — Você é {bom|boa} — diz. Parece aliviada. Vai buscar outra tigela, e você não consegue recusar duas vezes sem ofender metade da igreja.
> Aceitar, por educação => p1_tadeu ;; fx=f.bebeu=1
> Fingir que bebe => p1_tadeu ;; fx=f.bebeu=0;f.fingiu=1

# ho_medo templo AURORA
fx: P('imune')
— Eu tive no começo — responde Aurora. Troca a criança de lado. — Depois pensei: se for para pegar, já peguei. São quarenta dias. Acho que Deus me esqueceu. — Ela ri. — No bom sentido.
Alguém chama. Ela vai. Você percebe que os gemidos diminuem por onde ela passa.
> Beber o caldo => p1_tadeu ;; fx=f.bebeu=1
> Deixar a tigela na mesa => p1_tadeu ;; fx=f.bebeu=0

# p1_tadeu lab TADEU
ato: Dia 1 · A sala dos fundos
obj: Examinar um morto.
Atrás da sacristia há uma sala com mesas de mármore. O homem da máscara de bico está abrindo um cadáver com muita delicadeza. — Tadeu — ele se apresenta, sem estender a mão. — Chegue perto. Só faz mal se ele tossir, e ele já parou.
A voz é gentil, abafada pelo couro. — A febre leva três dias para aparecer. No quarto, tosse. No sexto, manchas. No nono... — ele aponta para a mesa. — Pega pelo que se come e se bebe, eu acho. Ou pela mão. Não pelo ar. Se fosse pelo ar, você e eu não estaríamos conversando.
Ele lhe dá uma folha. São os nomes dos primeiros vinte mortos. **O primeiro está riscado.**
> "Quem é o número um?" => ta_um
> "O senhor já tinha visto essa doença antes?" => ta_antes
> Pegar a lista e ir às casas => p1_noite

# ta_um lab TADEU
— Não me deixaram anotar — diz Tadeu. — O bispo cuidou disso pessoalmente. — Ele costura o morto com pontos pequenos e iguais, como se alguém fosse conferir. — Pergunte a ele. A mim, ele não responde. Eu sou só um médico de fora.
> Pegar a lista e ir às casas => p1_noite ;; fx=f.perg1=1

# ta_antes lab TADEU
A agulha para por um segundo. — Uma vez — ele responde. — Numa ilha. Era menor. — Retoma o ponto. — Não sobrou ninguém para perguntar como começou. É por isso que estou aqui. Desta vez eu queria *ver*.
> Pegar a lista e ir às casas => p1_noite ;; fx=f.ilha=1

# p1_noite vila PULGA img=beco
ato: Dia 1 · Noite
obj: Ver a casa dos primeiros mortos.
A casa do padeiro Ramiro tem cinco riscos na porta. Morreram todos na mesma semana. Há uma mesa posta, um berço, uma tigela de barro com uma cruz desenhada no fundo.
Você está olhando para a tigela quando ouve vidro. Três homens entram pela janela dos fundos, com sacos. — Está vazia — diz um. — Morto não reclama. — E então veem você.
> "Larguem isso e vão para casa." => [for 9 Forte,Carismático] no_foge | no_luta
> Lutar => no_fim ;; luta=L('taverna',1,'saqueador:18 saqueador:16 saqMasc:14',f.pulga?'pulgaA':'')
> Dividir o que há na casa com eles => no_divide ;; nota=+60 moedas ;; fx=G(60);K('Você saqueou a casa de uma família morta.',-4)

# no_luta taverna
Um deles tosse antes de atacar. É ele que parece ter mais medo.
> Lutar => no_fim ;; luta=L('taverna',1,'saqueador:18 saqueador:16 saqMasc:14',f.pulga?'pulgaA':'')

# no_foge taverna
Eles pulam a janela e deixam um saco para trás. Dentro há talheres, uma boneca e onze tigelas de barro. **Todas têm uma cruz desenhada no fundo.** São de onze casas diferentes.
> Guardar uma das tigelas => p1_dorme ;; fx=f.tigela=1

# no_fim taverna
O que tossia fica sentado no chão. — Leva — ele diz. — Já estou com ela mesmo. — Abre a camisa e mostra as manchas. No saco dele há onze tigelas de barro. **Todas têm uma cruz desenhada no fundo.** São de onze casas diferentes.
> Levá-lo até o hospital => p1_dorme ;; fx=f.tigela=1;K('Você levou o saqueador doente ao hospital.',2)
> Ir embora => p1_dorme ;; fx=f.tigela=1

# no_divide taverna
Sobra para você uma aliança e uma colher de prata. Os outros levam o resto, inclusive o berço. — Vende bem — explica o mais velho. — Ninguém quer berço usado, mas também ninguém pergunta.
> Ir embora => p1_dorme

# p1_dorme taverna PULGA
Você dorme numa hospedaria sem dono.
?f.pulga? Pulga fica com o chão, atravessada na porta. — Se alguém entrar, tropeça em mim — ela explica. De madrugada, você a ouve dizer quatro nomes, baixinho, em ordem, como quem confere se todos chegaram.
?!f.pulga? De madrugada, alguém tosse do outro lado da parede. Tosse, para, tosse. Às quatro, para.
> Levantar-se => d2

# d2 vila MOR nivel img=mercado
ato: Dia 2 · A cidade
obj: Investigar. Você tem um dia.
fx: f.dia=2; f.mortos=658; DORME(1); e.horas=4
Quarenta e seis durante a noite. Os números são escritos a giz na parede da prefeitura, e há sempre alguém parado diante deles, sem ler.
Na praça há três versões sobre a peste, e todas têm um culpado. É a água dos curtumes. São os estrangeiros do Cais. É o castigo de Deus. **Todos têm certeza, e ninguém tem uma prova.**
> Começar => hub_p

# hub_p vila PULGA loja img=mercado
ato: Dia 2 · Investigação
obj: Descobrir o que as casas atingidas têm em comum.
?e.horas>0? Há luz para **<<e.horas===1?'mais uma visita':e.horas+' visitas'>>**.
?e.horas<=0? Está escurecendo. No Cais há tochas, muitas, e gente gritando.
> O bispo, sobre o nome riscado => q_bispo ;; uma ;; custa
> O coveiro Abel, que enterra todos => q_abel ;; uma ;; custa
> O poço dos curtumes => q_poco ;; uma ;; custa
> O barbeiro Valério, que sangra os doentes => q_val ;; uma ;; custa
> O boticário Quirino, que vende a cura => q_qui ;; uma ;; custa
> A Marquesa Leonor, cuja casa não tem nenhum doente => q_marq ;; uma ;; custa
> Ir ao Cais, onde há tochas => cais ;; se=e.horas<=0

# q_bispo templo BISPO
O Bispo Honório recebe você atrás de uma grade, com um pano de vinagre na boca. — Foi um noviço — ele admite, depois de meia hora falando de outra coisa. — Lucas. Dezessete anos. Servia no Hospital da Luz.
— Por que riscou o nome? — Ele olha para o crucifixo, e não para você. — Porque o Hospital da Luz é a única coisa em que esta cidade ainda acredita. Se eu disser que começou lá, eles param de ir. E morrem em casa, no escuro. **O senhor{|a} acha que eu risquei por covardia. Eu também acho, às vezes.**
fx: P('zero')
> "Com quem Lucas trabalhava?" => qb_quem
> "O povo precisa saber." Contar na praça => hub_p ;; fx=f.bispoExposto=1;f.mortos+=20;K('Você contou na praça que a peste começou no hospital. Houve correria, e gente foi pisoteada.',-1)
> Guardar o segredo => hub_p ;; fx=f.bispo=1

# qb_quem templo BISPO
— Com a Irmã Aurora — ele responde, e um segundo depois percebe o que disse. — Não. Não faça essa cara. Aurora enterrou aquele menino com as próprias mãos. Fui eu que a trouxe para cá, quando era pequena, de um orfanato numa ilha. **Ela foi a única que sobreviveu.** Deus tem planos para ela.
> Sair => hub_p ;; fx=f.ilhaA=1;f.bispo=1

# q_abel cemiterio ABEL
Abel tem setenta e três anos e enterrou seiscentas pessoas em quarenta dias. Não tosse. — Ninguém vem falar comigo — ele diz. — O senhor{|a} é a terceira pessoa. O outro investigador veio. E o doutor de bico, que vem todas as noites.
— O que ele quer? — Sangue — responde Abel. — Um frasquinho de cada um. Anota a hora em que morreram. Fica bravo quando eu não sei a hora. — Ele se apoia na pá. — Quer saber por que eu não pego? Eu também quis saber. **Não como nada dos outros.** Mania de viúvo. Trago o meu pão de casa. E toda casa em que eu busco gente tem uma tigela do hospital na mesa. Eu reparo nas mesas.
fx: P('caldo')
> Ajudá-lo a cavar => hub_p ;; fx=f.abel=1;K('Você ajudou Abel a enterrar os mortos.',2)
> "O doutor Tadeu anota a hora?" => hub_p ;; fx=f.anota=1
* cura luz | Rezar com luz sobre as covas abertas => hub_p ;; fx=f.abel=1;K('Você rezou por seiscentos desconhecidos.',2)
. Você acende uma luz pequena em cima de cada vala. Abel tira o chapéu. — Seiscentos e cinquenta e oito — ele diz. — Eu sei todos. O pessoal acha que é vala comum. **Nada é comum.** Aquele ali é o Beto do açougue. Contava piada.

# q_poco vila PULGA img=beco
fx: P('agua')
O poço dos curtumes fede, e todos juram que é dali. Alguém já jogou um gato morto dentro, *para provar*. Você conversa com quem mora em volta. São vinte e duas casas que bebem daquela água todos os dias.
Três têm marcas na porta. Na rua de cima, onde a água vem da fonte limpa, são catorze.
— Então não é a água — diz Pulga. — Não — você concorda. — Aqui é pobre — ela pensa em voz alta. — A Irmã só começou a vir aqui na semana passada. — Para de andar. — Por que eu falei isso?
> "Porque você presta atenção." => hub_p ;; fx=f.pulga=(f.pulga||0)+1;P('caldo')
> Não dizer nada => hub_p

# q_val lab VAL
Valério sangra os doentes numa cadeira de barbeiro. O balde está cheio. A navalha passa de um para o outro, sem lavar. — Tira o humor ruim — ele explica. — Morrem mais calmos.
Você olha para a navalha e para a fila. São onze pessoas.
> Quebrar a navalha => qv_quebra ;; fx=K('Você impediu Valério de espalhar mais doença com a navalha.',1)
> Explicar a ele o que a navalha está fazendo => [int 9 Genialidade,Carismático] qv_entende | qv_quebra
> Exigir dinheiro para não o denunciar => hub_p ;; nota=+70 moedas ;; fx=G(70);f.mortos+=15;K('Você cobrou de Valério para deixá-lo continuar.',-5)

# qv_quebra lab VAL
Ele olha para os pedaços. — Meu pai me deu — diz. Senta-se na própria cadeira. A fila não vai embora. Ficam ali, esperando que alguém faça **alguma coisa**, qualquer coisa.
> Sair => hub_p

# qv_entende lab VAL
fx: f.val=1; K('Valério entendeu e parou de sangrar os doentes.',3)
Ele não quer entender. Você vê a compreensão chegar assim mesmo, como água subindo. — Quantos? — ele pergunta. Você não sabe. — Eu atendo trinta por dia — diz Valério. — Faz um mês.
Ele tira o avental e o põe para ferver. Depois a navalha. Depois as mãos, e você precisa segurá-lo.
> Mandá-lo ao hospital, para ajudar => hub_p

# q_qui lab QUI
O Elixir Quirino custa cinquenta moedas e é azul. Há uma fila que dobra a esquina. Uma mulher está pagando com o anel e pede troco em gotas.
Dentro da loja, você prova. É água, açúcar e anil. Quirino nem tenta mentir. — Esperança tem gosto doce — ele diz. — Se eu cobrar barato, eles desconfiam.
Ele puxa você para trás do balcão. — O doutor de bico comprou de mim, há dois meses, quarenta frascos de vidro soprado. **Dois meses.** A peste tem quarenta dias. Eu pensei: que homem prevenido.
> Guardar isso => hub_p ;; fx=f.frascos=1
> Fechar a loja dele => hub_p ;; fx=f.frascos=1;f.quiFechado=1;K('Você fechou a loja da cura falsa.',2)
> Virar sócio: você garante que funciona => hub_p ;; nota=+160 moedas ;; fx=G(160);f.frascos=1;f.elixir=1;f.mortos+=25;K('Você emprestou o seu nome a um remédio falso.',-7)

# q_marq salao MARQ
A Marquesa fechou os portões no terceiro dia. Dentro há música, laranjas e vinte e seis convidados que não saem há um mês. Você precisa trocar de roupa e tomar banho em vinagre antes de vê-la.
— Ninguém adoeceu — ela confirma, orgulhosa. — Não recebemos ninguém. Nem mendigo, nem médico, nem freira. Aquela moça do hospital veio com uma sopa. Muito gentil. Mandei jogar fora. — Leonor abre o leque. — O jardineiro comeu. **Morreu na semana seguinte.** Uma pena. Eram umas rosas lindas.
fx: P('caldo')
> Pedir que abra os celeiros para a cidade => [int 9 Carismático] qm_abre | qm_nega
> "Obrigad{o|a} pela informação." => hub_p
> Aceitar um convite para ficar ali até o fim => fim_laranja ;; nota=Final. O sexto dia é problema dos outros

# qm_abre salao MARQ
fx: f.marq=1; K('A Marquesa abriu os celeiros.',3); f.mortos-=5
— O senhor{|a} sabe o que acontece quando o Duque queimar a cidade? — você pergunta. — As rosas também queimam.
O leque para. Ninguém tinha dito a ela que os muros da mansão ficam **dentro** dos muros de Valverde. Na mesma tarde, saem seis carroças de grãos. Ela manda também as laranjas.
> Sair => hub_p

# qm_nega salao MARQ
— Que ideia — ela diz, e manda servir mais laranjas. A música recomeça. É uma valsa muito bonita. Você a ouve durante três ruas.
> Sair => hub_p

# cais porto SAID
ato: Dia 2 · Noite no Cais
obj: Impedir um massacre.
O Cais é o bairro dos estrangeiros. São duzentas pessoas em barracas de lona, gente de turbante, de fala cantada. Adoecem menos do que os outros. **Para a multidão, isso basta como prova.**
São umas oitenta tochas. À frente vem um açougueiro com um cutelo. — Eles envenenaram a gente! — ele grita. — Olhem! Nenhum deles tosse! — Um velho comerciante, Said, está sozinho diante das barracas, com as mãos abertas.
> Pôr-se ao lado de Said => ca_lado
> Perguntar a Said, em voz alta, o que eles fazem de diferente => [int 9 Carismático,Genialidade] ca_ferve | ca_lado
> Apontar um culpado do Cais, para a multidão se acalmar com um só => ca_um ;; fx=f.linchou=1;f.mortos+=1;K('Você entregou um inocente do Cais para salvar o resto.',-7)
> Ficar olhando => ca_fogo ;; fx=f.mortos+=60;f.caisQueimou=1;K('Você deixou queimarem o Cais.',-8)
* agua ar | Apagar as oitenta tochas => ca_ferve ;; fx=K('Você apagou as tochas do massacre.',2)
. O vento vem do mar e passa por entre as pessoas como uma mão. As tochas se apagam uma por uma, da frente para trás.
. No escuro, ninguém consegue ver quem é estrangeiro. O açougueiro começa a tossir. Uma voz cantada pergunta: — O senhor está bem?

# ca_lado porto SAID
Você fica no meio. A primeira garrafa quebra no seu ombro. Said não recua. — Moço — ele diz ao açougueiro —, eu lhe comprei carne durante vinte anos. — O homem hesita. Atrás dele, os outros não.
> Segurar os da frente => ca_vence ;; luta=L('porto',2,'saqueador:26:Açougueiro saqueador:22:Homem_com_tocha saqMasc:20:Homem_com_tocha milicia:22',f.pulga?'pulgaA':'')

# ca_vence porto SAID
fx: P('cais'); f.said=1; K('Você defendeu os estrangeiros do Cais.',4)
Quando o açougueiro cai, a multidão perde o fio da história e se desfaz, envergonhada, em grupos de dois ou três.
Said lava o seu ombro. A água sai fumegando de uma chaleira. — Nós fervemos tudo — ele diz. — Avó ensinou. E não aceitamos comida de quem não conhecemos. É falta de educação, eu sei. Aquela freira boa veio com sopa, e eu disse não, obrigado. **Ela ficou tão triste.**
> Agradecer => d2_fim

# ca_ferve porto SAID
fx: P('cais'); f.said=1; f.fervem=1; f.mortos-=10; K('Você fez a cidade escutar o Cais em vez de queimá-lo.',5)
— Nós fervemos a água — responde Said, no silêncio. — E a panela, e a colher. Avó ensinou. E não comemos comida de estranho.
Uma mulher na multidão abaixa a tocha. — Ferver — ela repete. — É só isso? Só *ferver*? — Tem um risco novo na porta de casa. Senta-se no chão.
Naquela noite, em Valverde, há mais chaleiras no fogo do que tochas na rua.
> Agradecer => d2_fim

# ca_um porto SAID
Você aponta para um rapaz. Nem olha direito para o rosto dele. Dura pouco. Depois as pessoas vão para casa, calmas, como se tivessem tomado um remédio.
— Era o Karim — diz Said. — Lavava pratos. — Ele recolhe um sapato. — Nós fervemos a água. Era isso. Se o senhor{|a} tivesse perguntado.
fx: P('cais')
> Ir embora => d2_fim

# ca_fogo porto SAID
A lona queima depressa. Você ouve as pessoas pularem na água. No dia seguinte, a peste continua, exatamente igual.
Entre as cinzas há dezenas de chaleiras. Você pega uma. Ainda está quente. **Eles ferviam tudo.**
fx: P('cais')
> Ir embora => d2_fim

# d2_fim taverna PULGA
Você põe a lista dos vinte primeiros mortos na mesa e escreve ao lado o que sabe.
?T('caldo')? Uma palavra se repete demais. Você a risca. Escreve de novo. *Caldo.*
?f.tigela? A tigela com a cruz está na sua frente. É feita no Hospital da Luz. Dão uma para cada família que visitam.
?f.pulga? — Você está fazendo uma cara — diz Pulga. — Que cara? — De quem achou uma coisa e queria ter perdido.
> Dormir => d3

# d3 vila PULGA nivel virada img=beco
ato: Dia 3 · O esgoto
obj: Seguir os homens de luvas pretas.
fx: f.dia=3; f.mortos=(f.mortos||658)+(f.fervem?38:70); DORME(1); f.tosse=f.bebeu?1:0
?f.bebeu? Você acorda com um gosto de metal na boca. Tosse uma vez. Olha para o lenço. **Há um ponto vermelho.** São três dias. A conta é simples.
?!f.bebeu? Você acorda bem. Demora para entender por que isso é uma pista: de todos os que passaram anteontem pelo hospital, você é {o único|a única} que não aceitou o caldo.
Pulga entra pela janela. — Tem uns homens de luva preta tirando caixas do esgoto — ela conta, sem fôlego. — São de fora. **Ninguém entra nem sai, não é? Então por onde eles entraram?**
> Segui-los pelo esgoto => es_entra
> Avisar a Capitã Morgana antes => es_mor ;; fx=f.mor=1
?f.tosse? Pulga olha para o seu lenço antes que você consiga escondê-lo. Não diz nada. Tira o cravo do nariz e o põe no seu.

# es_mor vila MOR img=portao-muralha
Você grita a pergunta por cima do muro. A capitã fica quieta por muito tempo. — Homens de luvas pretas são a guarda pessoal do Duque — ela responde. — Eu não deixei ninguém entrar. — Ouve-se o barulho de uma corda. — **Vou descer.** Se eu ficar presa aí dentro, que seja por uma boa razão.
> Entrar no esgoto com ela => es_entra ;; fx=f.morgana=1;K('A Capitã Morgana entrou na cidade condenada para ajudar você.',2)

# es_entra masmorra PULGA img=esgoto
O esgoto de Valverde é maior do que a cidade. Pulga conhece cada curva. Há água verde, grades, uma lanterna acesa que ninguém devia ter acendido.
Numa câmara seca há doze caixas com um selo de cera: o brasão do Duque de Arcos. Estão quase todas vazias. Na última há frascos de vidro soprado, deitados em palha, com etiquetas numeradas. A letra é pequena e muito caprichada. *Lote 7. Ilha. Lote 8. Ilha. Lote 9. Valverde.*
Você já viu aquela letra. Foi na lista dos vinte primeiros mortos.
fx: P('duque')
> Pegar um frasco e as etiquetas => es_ratos ;; fx=f.prova=1
> Quebrar todos => es_ratos ;; fx=f.quebrou=1;K('Você destruiu os frascos da peste.',1)
> Encher os bolsos. Isto vale uma fortuna para algum rei => es_ratos ;; nota=Vender uma arma ;; fx=f.prova=1;f.vendeFrasco=1;K('Você guardou frascos da peste para vender.',-6)

# es_ratos masmorra img=esgoto
O barulho começa longe, como chuva. A água do canal treme. Pulga para de respirar.
— A gente chama de Rei — ela sussurra. — Achei que era história para criança não descer aqui.
Ele vem pelo canal maior. No começo, você acha que é um só animal. Depois vê que são muitos, **dezenas, amarrados uns aos outros pelas caudas num nó antigo**, andando juntos porque desaprenderam a andar separados. Tinham bebido dos frascos.
> Lutar => es_vence ;; luta=L('masmorra',3,'reiRato:'+(f.morgana?84:f.pulga?72:62)+' ratao:12',(f.pulga?'pulgaA ':'')+(f.morgana?'morganaA':''))
> Abrir a comporta e lavar o túnel => [for 9 Forte] es_lava | es_luta2
* fogo | Pôr fogo no gás do canal => es_vence ;; fx=K('Você queimou o Rei dos Ratos.',0)
. — Não acende nada aqui embaixo, que o ar pega fog... — diz Pulga. Você a puxa para trás de uma coluna e acende.
. A explosão levanta as tampas de bueiro de três ruas. Mais tarde, na cidade, vão dizer que foi um trovão.

# es_luta2 masmorra img=esgoto
A roda está emperrada. Eles já estão na borda.
> Lutar => es_vence ;; luta=L('masmorra',3,'reiRato:'+(f.morgana?84:f.pulga?72:62),(f.pulga?'pulgaA ':'')+(f.morgana?'morganaA':''))

# es_lava masmorra PULGA img=esgoto
A comporta cede, e a água limpa do rio entra como um cavalo. Quando baixa, o túnel está vazio e brilhante. Um rato sozinho, sem cauda, está sentado numa pedra. Olha em volta, confuso com tanto espaço.
> Continuar => es_vence

# es_vence masmorra PULGA img=esgoto
Atrás das caixas há uma escada. Ela sobe direto para os fundos do Hospital da Luz.
?f.pulga? Pulga está sentada no degrau. Tosse. Põe a mão na boca, espantada, e olha para a palma. **Está vermelha.** — Ah — ela diz. — Ninguém consegue me matar. — Tenta rir. — Acho que alguém conseguiu.
?f.pulga? — O que você comeu, Pulga? — você pergunta. — Ontem? A Irmã Aurora me deu um pão — ela responde. — Eu estava com saudade da minha mãe.
?!f.pulga? No degrau há uma menina de boné, sentada, com a testa na parede. É a mesma que tentou roubar a sua bolsa no primeiro dia. Tem um pão mordido na mão e sangue no lenço. — A Irmã Aurora me deu — ela explica. — Eu estava com saudade da minha mãe.
fx: f.pulgaDoente=1; f.pulga=Math.max(1,f.pulga||0)
> Carregá-la para um lugar seguro => mapa ;; fx=K('Você carregou Pulga nos braços.',2)

# mapa taverna PULGA virada
ato: Dia 3 · Noite
obj: Dizer em voz alta o que você já sabe.
Você abre o mapa de Valverde na mesa. Põe um feijão em cada casa com morte. Põe um fio em cada caminho que alguém fez. O poço não liga nada. O Cais não liga nada. A navalha de Valério liga vinte casas. Falta ligar seiscentas.
Então você põe o fio da ronda do Hospital da Luz: terça, a rua de cima; quinta, a dos tecelões; domingo, o mercado.
**O fio passa por todos os feijões.** Na mesma ordem. Sempre três dias antes.
Pulga olha para o mapa da cama, com os olhos brilhando de febre. — Não — ela diz. — Não. Põe de novo. Você pôs errado. **Põe de novo.**
> Pôr de novo => ma_novo
> "Não é culpa dela. Ela não sabe." => ma_novo

# ma_novo taverna PULGA
Você tira todos os feijões e começa do zero. Leva uma hora. O fio passa pelos mesmos lugares.
Aurora. Que não usa luvas. Que segura as mãos. Que prova o caldo de cada panela para ver se está bom de sal.
Lá fora, uma multidão canta. É a procissão da noite. Param embaixo da janela do hospital e chamam o nome dela, como fazem toda noite, até que ela apareça e acene.
Batem na sua porta. É um homem bem-vestido, de luvas pretas. — O Duque está impaciente — ele diz. — Basta um nome. **Qualquer nome.** Um culpado, e os barris descem do muro. O senhor{|a} ainda tem crédito para isso.
> Dizer: "Os estrangeiros do Cais" => ac_cais ;; se=!f.caisQueimou
> Dizer: "Quirino, o boticário" => ac_qui
> Dizer: "Irmã Aurora" => ac_aurora
> "Eu dou o nome quando tiver a história inteira." => ac_nada
> "Que tal o Duque de Arcos?" => ac_duque ;; se=T('duque')

# ac_cais taverna DUQUE
fx: f.acusou='cais'; f.mortos+=90; f.caisQueimou=1; K('Você culpou os estrangeiros do Cais, sabendo que era mentira.',-10)
Ele anota. Antes da meia-noite, o Cais está em chamas. O homem de luvas volta. — O Duque agradece — diz. — Mas os barris ficam. Era só para saber se o senhor{|a} era do tipo que coopera.
?f.said? Você reconhece a chaleira de Said no meio da rua, amassada. Alguém a chutou.
> Fechar a porta => d4

# ac_qui taverna DUQUE
fx: f.acusou='qui'; f.quiFechado=1; f.mortos+=1; K('Você acusou Quirino de um crime que ele não cometeu.',-4)
Arrastam Quirino pela rua, coberto de anil. — Era só açúcar! — ele grita. — **Era só açúcar!** — É a primeira vez que ele diz a verdade em público, e ninguém acredita.
O homem de luvas volta. — O Duque agradece. Mas os barris ficam. — Sorri. — Era só para saber se o senhor{|a} era do tipo que coopera.
> Fechar a porta => d4

# ac_aurora taverna DUQUE
fx: f.acusou='aurora'; K('Você deu ao Duque o nome de Aurora.',-3)
Ele não anota. — Não — diz o homem. O rosto dele não muda, mas a mão direita, sim: some dentro do casaco. — *Esse* nome, não. Escolha outro. Esse não interessa a ninguém.<<f.tosse>=1?' — E, já na porta: — Ouvi dizer que o senhor{|a} está tossindo. Descanse.':' — E, já na porta: — O senhor{|a} parece cansad{o|a}. Descanse.'>>
Você tranca a porta. Ele não ficou surpreso. **Ele já sabia.**
> Pensar nisso => d4 ;; fx=f.sabiam=1

# ac_nada taverna DUQUE
Ele ajeita as luvas. — História inteira — repete, saboreando. — Que luxo. — Deixa em cima da mesa uma bolsa com moedas. — Para o senhor{|a} pensar mais devagar.
> Aceitar a bolsa => d4 ;; nota=+150 moedas ;; fx=G(150);K('Você aceitou dinheiro do homem do Duque.',-3)
> Jogá-la pela janela, para a procissão => d4 ;; fx=K('Você jogou o dinheiro do Duque para a rua.',1)

# ac_duque taverna DUQUE
fx: f.duqueSabe=1
Você mostra uma das etiquetas. O sorriso dele fica no lugar, mas não há mais ninguém dentro dele.
— Que pena — diz o homem de luvas. — O seu antecessor também gostava de coleções. — E sopra a vela.
> Lutar no escuro => ac_vence ;; luta=L('taverna',4,'luvaPreta:28 luvaPreta:28'+(f.morgana?' luvaPreta:26':''),f.morgana?'morganaA':'')

# ac_vence taverna
No bolso dele há uma ordem: *"Se {o investigador|a investigadora} chegar ao hospital, antecipe o fogo."* E um salvo-conduto para uma pessoa só, em nome do **doutor Tadeu**.
fx: f.salvo=1; f.sabeT=1
> Trancar a porta e esperar amanhecer => d4

# d4 templo AURORA nivel loja
ato: Dia 4 · Hospital da Luz
obj: Falar com Aurora.
fx: f.dia=4; f.mortos=(f.mortos||750)+(f.fervem?30:80); DORME(1); if(f.tosse) f.tosse=2
Você leva Pulga nos braços. Ela está quente como uma pedra ao sol. Aurora vem correndo entre os catres, e o rosto dela se quebra quando vê quem é.
— A Pulga, não — ela diz. — A Pulga, não. — Estende os braços. **Pulga também estende os dela.**
Você dá um passo para trás com a menina no colo. Aurora para. Olha para você. Olha para as próprias mãos, abertas no ar. E alguma coisa muito cansada se senta atrás dos olhos dela.
— Ah — diz a Irmã Aurora. — Então você também descobriu.
> "Há quanto tempo a senhora sabe?" => au_tempo ;; fx=P('sabe')
> "Descobri o quê?" => au_diz ;; fx=P('sabe')
> Sacar a arma => au_arma ;; fx=P('sabe');K('Você apontou uma arma para Aurora no meio dos doentes.',-2)

# au_arma templo AURORA
Trinta doentes se levantam. Gente que não ficava de pé há uma semana. Põem-se entre você e ela, tremendo, segurando uns nos outros. — Está tudo bem — Aurora diz a eles. — Está tudo bem. {Ele|Ela} tem razão. — E é ela quem tira a mão de um velho do cabo da sua arma.
> Baixar a arma e ouvir => au_tempo

# au_diz templo AURORA
— Que sou eu — ela responde. Fala baixo, para não acordar ninguém. — Sou eu. Fui eu desde o começo. Eu cozinhei para o Lucas.
> "Há quanto tempo a senhora sabe?" => au_tempo

# au_tempo templo AURORA
— Desde o décimo segundo dia — diz Aurora. — Eu fiz um caldo para a família do Ramiro. Só para eles. Não fui a mais nenhum lugar naquela semana. — Ela dobra um pano que já está dobrado. — O outro investigador me disse no nono dia dele. Chorou. Pediu que eu fosse embora, para longe, para um lugar sem ninguém. Eu prometi.
— E não foi.
— Eu cheguei até o portão — ela conta. — Estava pregado. Voltei. Uma mulher estava morrendo sozinha, e me chamou. — As lágrimas descem sem mudar a voz dela. — Eu lavo as mãos até sangrar. Eu tento não encostar. Mas eles **estendem os braços**. Você sabe o que é uma cidade inteira ter medo de encostar umas nas outras, menos em mim? Ninguém nunca tinha me abraçado. Eu cresci num orfanato em que todos morreram. Ninguém nunca tinha me abraçado.
> "Seiscentas pessoas, Aurora." => au_conta ;; fx=f.duro=1
> Abraçá-la => au_abraca ;; fx=f.abraco=1;f.tosse=Math.max(1,f.tosse||0);K('Você abraçou Aurora, sabendo.',3)
> "Um orfanato numa ilha." => au_ilha

# au_conta templo AURORA
— Setecentas e quatro — ela corrige. — Eu tenho um caderno. — E tem. Está debaixo do altar. Em cada linha, um nome e uma coisa sobre a pessoa. *Gostava de cheiro de chuva. Cantava desafinado. Tinha medo de galinha.*
> "Um orfanato numa ilha." => au_ilha

# au_abraca templo AURORA
Ela fica dura como uma tábua. Depois não fica mais. Pesa muito pouco. — Você vai morrer — diz, contra o seu ombro. — Talvez — você responde. — <<f.tosse>=1?'Já faz uns dias que eu estou desconfiad{o|a}.':'Alguém tinha que fazer isso primeiro.'>>
> "O orfanato. Era numa ilha?" => au_ilha

# au_ilha templo AURORA
— Santa Bárbara do Mar — diz Aurora. — Eu tinha seis anos. Éramos quarenta. Um médico vinha toda semana dar remédio para tosse. Ele usava uma máscara engraçada, de passarinho. Dizia que era para a gente não ter medo. Depois todos adoeceram, menos eu. Ele ficou tão contente comigo. — Ela enxuga o rosto. — **Dizia que eu era a preferida dele.**
A sala dos fundos fica a vinte passos. Pela fresta da porta sai uma luz amarela.
> "Que nome ele tinha?" => au_nome
> Entender sozinh{o|a} => au_nome

# au_nome templo AURORA virada
fx: P('autor'); f.sabeT=1
Ela não precisa responder. Olha para a porta dos fundos. É como ver alguém tirar uma venda e desejar pôr de volta.
— Ele me escreveu no ano passado — diz Aurora, devagar. — Depois de vinte anos. Disse que uma cidade chamada Valverde precisava de uma enfermeira. Ele que me arranjou o posto. Ele que me deu **o primeiro pote de tempero**.
> Deixar Pulga num catre e ir até a sala dos fundos => ta_sala
> Pedir a Aurora que fique com Pulga => ta_sala ;; fx=f.confiou=1;K('Você deixou Pulga com Aurora, porque a menina pediu.',2)
> Mandar trancar Aurora na sacristia => ta_sala ;; fx=f.trancou=1

# ta_sala lab TADEU
ato: Dia 4 · A sala dos fundos
obj: Ouvir o doutor Tadeu.
O doutor está escrevendo. Não levanta a cabeça. — Você foi mais rápid{o|a} do que o outro — ele diz. — Ele levou nove dias. Você, quatro. Vou anotar.
Tira a máscara. É a primeira vez. É um rosto comum, de professor. — O Duque queria uma arma que coubesse num bolso — explica Tadeu. — Eu só queria saber *quanto tempo leva*. Uma cidade inteira. Do primeiro ao último. Ninguém nunca mediu. — Ele vira o caderno para você, com orgulho tímido. — Ela funciona tão bem porque as pessoas **gostam** dela. Isso não estava nos meus cálculos. A bondade é um excelente condutor.
> "E a cura?" => ta_cura
> Atacá-lo => ta_luta
> Pedir a ele o caderno => ta_cad

# ta_cad lab TADEU
— Quando estiver terminado — ele responde. — Faltam três mil páginas, mais ou menos. — Vê a sua mão se mexer e suspira. — O outro também quis ler antes da hora.
> "E a cura?" => ta_cura

# ta_cura lab TADEU
fx: P('cura')
— Está no sangue dela — diz Tadeu. — Óbvio. O corpo aprendeu. Uma gota por pessoa. — Ele faz a conta no ar, com o dedo. — Um pouco por dia, sem matá-la, cura umas trinta. Todo o sangue de uma vez, bem preparado, cura uns quatro mil. **É quase exatamente o que sobrou da cidade.** Não é bonito?
?f.tosse>=1? Ele abre uma gaveta. Dentro há um pedaço de papel com a sua letra: a lista de sintomas que você tem escondido. — Você tem mais dois dias — informa. — A menina, um. Eu posso preparar as duas doses agora. Em troca, você assina um relatório dizendo que foi a água.
?!(f.tosse>=1)? Ele abre uma gaveta e tira dois frasquinhos vazios. — Você ainda não pegou — informa, quase com pena. — Vai pegar. A menina tem um dia. Eu posso preparar as duas doses agora. Em troca, você assina um relatório dizendo que foi a água.
> Aceitar => ta_aceita ;; nota=Salvar Pulga e a si mesm{o|a} ;; fx=f.pacto=1;K('Você aceitou a cura em troca de mentir por Tadeu.',-7)
> Recusar => ta_luta
> Aceitar, tomar a dose e quebrar a palavra => [int 10 Carismático] ta_engana | ta_luta

# ta_aceita lab TADEU
São duas gotas num copo de água. Têm gosto de ferro.<<v.ho_bebe?' Você respira fundo pela primeira vez em dois dias.':''>>
Pulga acorda. — Você trouxe comida? — ela pergunta. Tadeu lhe entrega a pena. O papel já está escrito. A letra é linda.
fx: f.tosse=0; f.pulgaCurada=1
> Assinar => fim_agua ;; nota=Final
> Cravar a pena na mão dele => ta_luta ;; fx=f.pacto=0;K('Você quebrou o trato com Tadeu.',6)

# ta_engana lab TADEU
Você faz a cara certa. Já a viu em muita gente. Ele prepara as gotas, satisfeito, falando de proporções. Uma para você, uma para um frasquinho.
Quando ele estende a pena, você fecha o caderno dele e o põe embaixo do braço. — Ah — diz Tadeu, desapontado. — A bondade, de novo.
fx: f.tosse=0; f.pulgaCurada=1; f.caderno=1; K('Você enganou Tadeu e ficou com o caderno.',2)
> Sair com o caderno => ta_luta

# ta_luta lab TADEU
Ele põe a máscara de volta, sem pressa. — Que desperdício de amostra — lamenta, e tira do casaco um frasco amarelo.
> Lutar => ta_vence | fim_vala ;; luta=L('lab',5,'tadeuI:'+(f.morgana?104:88)+(f.morgana?' luvaPreta:24':''),f.morgana?'morganaA':'')

# ta_vence lab TADEU
fx: f.caderno=1; f.tadeu='caido'; P('cura')
Tadeu está sentado no chão, no meio dos próprios frascos quebrados. Tosse. Olha para o relógio de bolso. — Quatro e doze — diz, e procura a pena. — Anote para mim? Por favor. **Quatro e doze.** Eu nunca tinha visto do lado de dentro.
?!v.ta_cura? — E ninguém perguntou da cura — acrescenta, quase ofendido. — Está no sangue dela. Uma gota por pessoa. Um pouco por dia, sem matá-la, cura umas trinta. Todo o sangue, de uma vez, cura uns quatro mil. **É quase exatamente o que sobrou da cidade.**
> Anotar => tv_dec ;; fx=f.anotou=1
> Dar a ele uma gota da cura e prendê-lo => tv_dec ;; fx=f.tadeu='preso';K('Você curou Tadeu para que ele respondesse pelo que fez.',3)
> Pegar o caderno e fechar a porta => tv_dec ;; fx=K('Você deixou Tadeu morrer da própria doença.',-1)

# tv_dec lab AURORA
Aurora está na porta. Ouviu tudo. Tem Pulga pela mão ou pela cintura; é difícil saber qual das duas segura a outra.
— Quatro mil pessoas — ela diz. — É isso? Uma vez só?
O sino toca. É o fim do quarto dia. No muro, estão tirando as lonas dos barris.
> "Não. A gente vai achar outro jeito." => noite4 ;; fx=f.outro=1
> "É." => noite4 ;; fx=f.disse=1
> Não responder => noite4

# noite4 templo AURORA loja
ato: Dia 4 · A última noite
obj: Preparar o último dia.
sempre: if(!f.n4){ f.n4=1; e.horas=4; }
?!f.pulgaCurada? Na primeira hora, Aurora dá uma gota de sangue a Pulga. Ela dorme. A febre baixa. A freira olha para o próprio dedo furado como se fosse a primeira coisa boa que ele fez na vida.
?f.tosse>=2? Você cospe sangue num balde e continua escrevendo.
?e.horas>0? Dá para fazer **<<e.horas===1?'mais uma coisa':e.horas+' coisas'>>** antes do amanhecer.
> Curar trinta pessoas, uma gota de cada vez => n4_trinta ;; uma ;; custa
> Tomar a sua gota => n4_voce ;; uma ;; custa ;; se=f.tosse>=1
> Copiar as páginas do caderno e pregá-las na praça => n4_copia ;; uma ;; custa ;; se=f.caderno
> Pedir ao Cais que ensine a cidade a ferver => n4_cais ;; uma ;; custa ;; se=f.said&&!f.caisQueimou
> Conversar com Aurora no telhado => n4_telhado ;; uma ;; custa
> Entrar no palácio do bispo e pedir os sinos => n4_bispo ;; uma ;; custa
> Subir no muro e falar com os soldados => n4_muro ;; uma ;; custa
> Esperar o amanhecer => d5 ;; se=e.horas<=0

# n4_trinta templo AURORA
fx: f.trinta=1; f.mortos-=30; K('Trinta pessoas foram curadas naquela noite.',2)
São vocês que escolhem quais. Ninguém devia ter que fazer isso. Você começa pelas crianças e acaba as crianças antes de acabarem as gotas. Aurora está branca. — Mais uma — ela pede. — Só mais uma. — Você precisa segurar o pulso dela.
> Voltar => noite4

# n4_voce templo AURORA
fx: f.tosse=0; f.voceCurado=1
Uma gota. A febre vai embora como alguém que se lembra de outro compromisso.
O homem do catre ao lado viu. Não diz nada. Tem um filho sentado aos pés da cama.
> Voltar => noite4
> Voltar, depois de dar a sua próxima refeição ao menino => noite4

# n4_copia vila PULGA img=mercado
fx: f.copiou=1; K('Você pregou a verdade na praça.',2)
São vinte páginas, pregadas na parede dos números. As pessoas leem com lanternas. *Lote 9. Valverde. Duração estimada: sessenta dias.* Um tecelão lê a página da própria rua. Está tudo certo, até a ordem.
Ninguém grita. É um silêncio que você nunca ouviu, de quatro mil pessoas prendendo a tosse.
> Voltar => noite4

# n4_cais porto SAID
fx: f.fervem=2; f.mortos-=20; K('O Cais ensinou Valverde a ferver a água.',3)
Said vai de porta em porta com uma chaleira. O açougueiro anda ao lado dele, carregando a lenha, sem olhar para ninguém. — Três bolhas grandes — ensina o velho. — Depois conta até cem. Depois pode.
> Voltar => noite4

# n4_telhado telhados AURORA
fx: f.telhado=1
De cima, Valverde parece uma cidade comum. — Eu queria ter ido embora — diz Aurora. — Queria ser quem eles acham que eu sou. — Ela abraça os joelhos. — Você acredita que uma pessoa boa pode fazer uma coisa dessas?
— Você continuou sabendo — você responde. — É — ela diz. — É essa parte.
Lá embaixo, alguém reconhece o vulto dela e acena. Aurora ergue a mão. Fica com ela no ar por muito tempo.
> "Amanhã, a decisão é sua. Só sua." => noite4 ;; fx=f.livre=1;K('Você devolveu a Aurora o direito de decidir.',2)
> "Amanhã você vai ficar viva. Vai dar trabalho." => noite4 ;; fx=f.viva=1

# n4_bispo templo BISPO
O bispo está rezando, ou fingindo. Você conta tudo. Ele ouve a parte da ilha com as mãos no rosto. — Eu a trouxe — ele diz. — Eu disse que era um *milagre*. — Levanta-se. — O que o senhor{|a} precisa?
fx: f.sinos=1; K('O bispo decidiu falar a verdade.',2)
— Dos sinos — você responde. — Quando o sol nascer. Quero que as aldeias em volta venham ver.
> Voltar => noite4

# n4_muro vila MOR img=portao-muralha
fx: f.muro=1
Os homens que vão acender os barris têm vinte anos. Você fala com eles por entre as ameias. Não sobre o Duque. Pergunta de onde são. Três são de Valverde.
— Minha mãe mora na rua dos tecelões — diz um deles. — Ela está...? — Você não sabe. Promete olhar. Ele tira o fósforo do bolso, fica olhando para ele e o guarda dentro do sapato.
?f.morgana? — Meus homens — diz Morgana, ao seu lado. Ela não reconhece a própria voz. — Meus meninos. — E começa a subir a escada para falar com cada um.
> Voltar => noite4

# d5 vila DUQUE nivel virada img=portao-muralha
ato: Dia 5 · O portão
obj: Decidir como Valverde termina.
fx: f.dia=5; DORME(1); if(f.tosse) f.tosse=3
O Duque de Arcos não veio. Mandou o emissário, um rapaz bonito com uma taça na mão. Está em cima do muro, com um archote ao lado. — Então? — ele pergunta. — Temos um culpado, ou temos uma fogueira?
A praça está cheia. Pela primeira vez, ninguém ficou em casa. Aurora está no meio, e há um círculo vazio em volta dela. **As pessoas sabem.** Ninguém joga nada. Ninguém chega perto. Uma velha dá um passo, para, volta.
?f.sinos? Os sinos começam a tocar. Nas colinas em volta há gente chegando, das aldeias, aos montes. O emissário olha para trás e perde um pouco da cor.
?f.copiou? Na parede dos números, vinte páginas balançam com o vento.
— Eu queria falar — diz Aurora.
> Deixar que ela fale => d5_fala
> Falar no lugar dela => d5_fala ;; fx=f.falou=1

# d5_fala vila AURORA img=mercado
— Fui eu — ela diz. Não grita. Não precisa. — Eu trouxe comida para vocês, e era isso. Eu descobri e continuei. O doutor me fez assim. Mas continuar fui eu.
O açougueiro chora. Uma mulher cobre os ouvidos do filho. Alguém, lá no fundo, diz: — Ela segurou a mão da minha irmã. — E outro: — **Ela matou a minha irmã.** — E é a mesma pessoa.
Aurora se vira para você. — O doutor disse que, se for tudo de uma vez, dá para todo mundo. — Ela está com medo, e as mãos estão firmes. — Diga você. Você que sabe das coisas.
> "Sim. Se é o que você quer." => fim_todos ;; nota=Final ;; se=f.livre||f.disse
> Contar à multidão a conta inteira, e deixar que Aurora ouça a resposta deles => d5_povo
> "Trinta por dia. Leva quatro meses. Eu fico." => d5_lento
> Entregá-la ao emissário, em troca da abertura do portão => d5_entrega ;; fx=K('Você ofereceu Aurora ao homem do Duque.',-7)
> Ir embora com o salvo-conduto e um frasco do sangue dela => fim_frasco ;; nota=Final ;; se=f.salvo||f.vendeFrasco
> Empurrar o archote. Que acabe para todos => fim_fogo ;; nota=Final

# d5_povo vila SAID img=mercado
Você explica tudo: uma vida, quatro mil. Ou trinta por dia, com ela viva, e muitos não vão aguentar a espera. Diz que ninguém pode decidir isso sozinho.
O silêncio dura. Um homem com manchas no pescoço, que tem dois dias de vida, é o primeiro a falar. — Eu espero — ele diz. E se senta no chão.
Uma mulher se senta ao lado dele. Depois um tecelão. **Depois uma rua inteira.** Nem todos. Uns quinze continuam de pé, com crianças no colo, e ninguém os culpa.
> "Trinta por dia. Eu fico com vocês." => d5_lento ;; fx=f.povoEsp=1;K('Você deixou a cidade decidir, e ela decidiu esperar.',4)
> Olhar para os que estão de pé, com crianças no colo => d5_criancas

# d5_criancas vila AURORA img=mercado
Aurora também está olhando para eles. — Sentar é fácil para quem é sozinho — ela diz, sem raiva. Vai até um dos pais, que recua. Ela não encosta. Abaixa-se até ficar da altura do menino. — Como você se chama?
— Davi — diz o menino. — Ela segura o meu dedo quando dorme — conta, apontando para a irmã bebê.
Aurora se levanta. Já decidiu. Você vê isso, e ela vê que você viu.
> Não a impedir => fim_todos ;; nota=Final
> "Eles primeiro. Os trinta de hoje são eles." => d5_lento ;; fx=f.povoEsp=1;K('As crianças foram as primeiras.',3)

# d5_lento vila DUQUE img=portao-muralha
— Quatro *meses*? — diz o emissário, rindo. — Meu caro, eu tenho um jantar. — E faz um sinal com a taça para o homem do archote.
O homem do archote é um rapaz de vinte anos.
?f.muro||f.morgana? Ele olha para o archote. Olha para a rua dos tecelões. **E o mergulha no balde de água.** Do lado dele, outro faz o mesmo. O chiado percorre o muro inteiro, de barril em barril.
?!(f.muro||f.morgana)? Ele hesita. O emissário toma o archote da mão dele. — Ora, dê aqui.
> Subir no muro => d5_muro ;; luta=L('vila',6,'milicia:30:Guarda_do_Duque milicia:30:Guarda_do_Duque luvaPreta:28'+(f.morgana?' luvaPreta:26':''),(f.morgana?'morganaA ':'')+(f.pulga>=2?'pulgaA':''))
> Ler em voz alta, para as aldeias, o lote 9 => d5_le ;; se=f.caderno&&(f.sinos||f.copiou||f.muro)

# d5_le vila DUQUE img=portao-muralha
fx: K('Todos ouviram o que o Duque fez.',3)
*"Por ordem de Sua Graça, o Duque de Arcos."* Você lê a data. Lê o preço. Lê: *"Queimar ao fim, para que não reste registro."*
Nas colinas, ninguém mais se mexe. O emissário procura uma saída e descobre que o muro só tem uma escada, e que ela desce **para dentro**.
— Eu só trago recados — ele diz, tossindo de nervoso. Todos se afastam dele. É muito bonito de ver.
> Abaixar os barris do muro => fim_quatro ;; nota=Final

# d5_muro vila MOR img=portao-muralha
O archote cai do lado de fora, na lama. O emissário senta-se no chão, abraçado à taça.
?f.caderno&&!f.copiou? Você põe o caderno de Tadeu no colo dele. — Leve isto ao seu Duque — diz. — Diga que há outra cópia. — Não há. Vai haver, até de tarde.
?f.caderno&&f.copiou? Você põe o caderno de Tadeu no colo dele. — Leve isto ao seu Duque — diz. — Diga que há vinte páginas dele na parede da praça, e que quatro mil pessoas já leram.
?!f.caderno? Você não tem uma prova sequer. Tem quatro mil pessoas olhando do lado de dentro e umas mil do lado de fora. Vai ter que servir.
> Abaixar os barris do muro => fim_quatro ;; nota=Final

# d5_entrega vila AURORA img=portao-muralha
O emissário pensa. — Ela, sim — diz. — *Ela* interessa ao Duque. Viva, por favor. Há outras cidades. — E a corda desce.
Aurora não entende logo. Quando entende, olha para você, e não há ódio. É muito pior. É o jeito como as crianças do orfanato olhavam para o médico.
> Amarrar a corda nela => fim_lote ;; nota=Final
> Cortar a corda => d5_lento ;; fx=K('Você cortou a corda.',5)

! quatro bom 6 curandeiro-04 templo | Quatro meses | Trinta por dia. Alguém precisa ficar e contar.
Leva cento e vinte e seis dias. No começo, morrem muitos: noventa na primeira semana. Eles tinham concordado em esperar. Isso não consola ninguém, mas todos os nomes vão para o caderno, com uma coisa sobre cada um.
Aurora vive num quarto do hospital com uma janela grande. De manhã, dá as gotas. De tarde, as pessoas vêm. Não entram. Sentam-se do lado de fora, no gramado, e contam o dia. **Alguém inventou de encostar a mão no vidro.** Ela põe a dela do outro lado. Fazem fila para isso.
?f.voceCurado||!f.bebeu||f.pulgaCurada? No último dia, o portão se abre. Você tem a chave, e fica parad{o|a} com ela na mão. Pulga pergunta se você vai embora. Você responde que tem que lavar umas panelas antes.
?!(f.voceCurado||!f.bebeu||f.pulgaCurada)? Você é o número trinta do terceiro dia. Insistiu em não ser o primeiro. Quase esperou demais. Pulga nunca vai deixar você esquecer isso.

! todos amargo 3 anjo-02 templo | Uma vez só | Ela perguntou. Você respondeu.
Ela pede que seja na igreja, com a porta aberta. Deita-se num dos catres, o da primeira fila, o do Lucas. — Está frio — comenta. Uma mulher traz um cobertor. Hesita. E então faz o que ninguém mais fez naquele dia: **senta-se na cama e segura a mão dela.**
Outra pessoa segura a outra mão. Alguém põe a mão no pé, por cima do cobertor. Em pouco tempo, não há lugar. — Olha só — diz Aurora, muito baixo, para você. — Olha quanta gente.
Dá para três mil novecentas e oitenta. A conta de Tadeu estava quase certa.
Não há estátua. Discutiram durante anos e não chegaram a um acordo sobre o que escrever embaixo. No lugar, há uma laje lisa. Metade da cidade deixa flores. A outra metade passa reto. Quase todo mundo já fez as duas coisas.

! agua ruim -7 curandeiro-02 lab | Foi a água | Uma assinatura, duas gotas, letra bonita.
O relatório é um modelo de clareza. O Duque o lê durante o jantar.
O fogo leva três dias. Você e Pulga olham de uma colina, com um salvo-conduto para cada. Ela não fala. Passa a manga no rosto e, quando a tira, fica uma faixa limpa no meio da fuligem. — A gente podia ter ficado — diz ela.
No ano seguinte, uma cidade do norte começa a tossir. Você reconhece a descrição nos jornais. Há uma freira muito querida. Há um médico de fora, muito dedicado. **Pedem alguém com experiência para investigar.** Pagam bem.
`.replace('com um salvo-conduto cada uma','cada um com o seu salvo-conduto').replace('Você e Pulga olham de uma colina, cada um','Você e Pulga olham de uma colina, cada qual')+`
! fogo ruim -8 dragao-01 vila | O sexto dia | Fogo é uma resposta para qualquer pergunta.
O archote cai. Você faz isso por misericórdia, ou por cansaço, ou porque a tosse não deixa você pensar. Depois nunca consegue lembrar.
Os primeiros barris pegam nas casas de cima. As pessoas correm para a igreja, porque é de pedra. Aurora está na porta, fazendo-as entrar, uma por uma, segurando cada mão. A última coisa que você ouve de Valverde é alguém começar a cantar lá dentro e centenas de vozes tossindo no ritmo.
A peste acabou. Está escrito assim no relatório. **É até verdade.**

! laranja ruim -6 nobre-02 salao | Laranjas | O sexto dia era problema dos outros.
A música é boa. Há sempre alguém contando uma história divertida. Na terceira noite, você já não ouve as tosses.
No sexto dia, a Marquesa manda fechar as cortinas, porque a luz lá fora está muito forte e estraga os tapetes. É uma luz alaranjada. Fica quente. Alguém pede para abrir uma janela. Um garçom abre.
Só então vocês descobrem, todos ao mesmo tempo, de que lado do muro fica a mansão. **O quarteto continua tocando mais um pouco, por educação.**

! frasco ruim -8 alquimista-02 estrada | Uma gota, cinquenta moedas | Um salvo-conduto e um vidrinho.
Você sai pelo esgoto. O frasco cabe na palma da mão. Em Arcos, vende a primeira gota a um conde. Na semana seguinte, há condessas.
Valverde arde atrás de você, e você nem sente o calor. Quando o vidro começa a esvaziar, você acrescenta água, depois açúcar, depois anil. Fica azul. **Vendem mais as azuis.**
Um dia, na fila, há uma garota magra de boné. Escapou não se sabe como. Ninguém consegue matá-la. Ela põe na mesa um botão, uma concha e uma colher de prata, tudo o que roubou no caminho. — É para uma pessoa — diz Pulga. Então ela ergue os olhos e vê quem está vendendo.

! lote ruim -10 nobre-01 vila | Lote 10 | Há outras cidades.
O portão se abre. O Duque é um homem de palavra. Valverde faz uma festa, e ninguém dança.
Dão a você uma casa, uma pensão e um título. Em algum lugar, num quarto limpo, com um pote de tempero em cima da mesa, há uma moça que prometeu a si mesma nunca mais encostar em ninguém. Não vai conseguir. Ele sabe disso. **Eles estendem os braços.**
As cidades começam a tossir em ordem, de sul para norte. Você tem um mapa em casa. Põe um feijão em cada uma. Faz isso à noite, sozinh{o|a}. O fio passa por todas.

! vala amargo 0 fantasma-01 cemiterio semep | Nada é comum | O sétimo catre da segunda fila.
Você é o número setecentos e tantos. Abel cava sem pressa. Não sabe o seu nome, então pergunta a uma garota de boné.
Ela sabe. Sabe também uma coisa a seu respeito e a diz. Abel repete em voz alta, para guardar.
O portão continua pregado. Em cima do muro, alguém confere os pavios. Na parede da prefeitura, uma mão muda o último número com o lado da manga. **É o seu.**

~ f.pulga&&e.fimk==='quatro' :: **Pulga** ficou com a casa dos quatro riscos. Lavou o giz da porta. Depois pensou melhor e gravou os riscos de novo, a faca, para ninguém apagar.
~ f.pulga&&e.fimk==='todos' :: **Pulga** nunca mais tossiu. No boné, tem costurada uma cruz de barro, do fundo de uma tigela.
~ f.said&&!f.caisQueimou&&['quatro','todos'].includes(e.fimk) :: **Said** ensina a ferver água em escolas. Começa sempre do mesmo jeito: "Avó ensinou."
~ f.linchou :: **Karim** lavava pratos. Tinha vinte e dois anos. Foi enterrado perto da água.
~ f.caisQueimou :: **O Cais** não foi reconstruído. Na maré baixa, aparecem chaleiras.
~ f.val&&['quatro','todos'].includes(e.fimk) :: **Valério** ferve tudo três vezes. As pessoas dizem que é mania. Ele diz que é uma conta.
~ f.marq&&['quatro','todos'].includes(e.fimk) :: **A Marquesa Leonor** abriu o jardim ao público. As rosas voltaram. Ela aprendeu o nome do jardineiro, tarde demais, e o pôs numa placa.
~ f.tadeu==='preso'&&['quatro','todos'].includes(e.fimk) :: **O doutor Tadeu** foi julgado diante de duas mil pessoas. Pediu que anotassem a duração do julgamento.
~ f.anotou :: **Quatro e doze** está escrito com a sua letra na última página do caderno. É a única hora que ele errou: foram quatro e quinze.
~ f.elixir :: **O Elixir Quirino** tinha o seu nome no rótulo. Ainda acham garrafas vazias ao lado das camas.
~ f.abel&&['quatro','todos'].includes(e.fimk) :: **Abel** se aposentou. Deixou para a cidade um livro com setecentos nomes e uma pá muito gasta.
~ f.trinta&&['quatro','todos'].includes(e.fimk) :: **Os trinta da primeira noite** se reúnem todo ano. Nenhum deles fala muito.
`);
})(typeof window!=='undefined'?window:globalThis);
