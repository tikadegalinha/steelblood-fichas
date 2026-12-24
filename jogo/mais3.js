/* Terceira leva: mais mundo para as três primeiras aventuras e para as que ficaram mais curtas. Carregar depois de mais2.js. */
(function(raiz){
'use strict';
const AV=id=>raiz.AVENTURAS.find(a=>a.id===id);
const LIGAR=(id,de,para,novo)=>{ const C=AV(id).CENAS; let n=0; for(const k of [].concat(de)){ const c=C[k]; if(!c||!c.ops) throw new Error(id+': cena '+k); for(const o of c.ops) for(const p of ['vai','sim','nao','vence']) if(o[p]===para){ o[p]=novo; n++; } } if(!n) throw new Error(`${id}: ${de} não leva a ${para}`); };
const quemLeva=(id,para)=>{ const C=AV(id).CENAS; return Object.keys(C).filter(k=>C[k].ops&&C[k].ops.some(o=>['vai','sim','nao','vence'].some(p=>o[p]===para))); };

/* ==================== O SINO ==================== */
raiz.AMPLIAR('sino',`
@ INES Inês, sua mãe | campones-06
@ OLGA Olga, dona da taverna | comerciante-08
@ CAIUS Irmão Caius | sacerdote-03
@ BARAO Barão Aldric Vesper | nobre-03
@ COV Seu Bastião, o coveiro | guarda-06

# j_cemit cemiterio COV
ato: Dia 1 · O cemitério de Ferrobrasa
obj: Visitar o seu pai.
Antes de casa, os pés levam você ao cemitério. O túmulo do seu pai está limpo. Alguém cuida. Ao lado há uma fileira nova, comprida, de cruzes pintadas de branco, todas iguais.
— Estão vazias — diz Seu Bastião, o coveiro, sem parar de varrer. — As famílias pedem. Precisam de um lugar para brigar. — Aponta com o queixo. — Aquela ali apanha todo domingo. A viúva traz uma vara.
A última cruz da fila ainda está sem tinta. Tem um nome escrito a lápis, bem de leve, como quem tem esperança de poder apagar: *Marta*.
> Apagar o nome com o polegar => jc_apaga ;; fx=f.apagouM=1
> "Quem encomendou essa?" => jc_quem
> Deixar a pedra que você traz no bolso em cima do túmulo do pai => jc_pedra

# jc_apaga cemiterio COV
Sai fácil. O coveiro finge que não viu. — Que pena — comenta. — Agora vou ter que esperar alguém me dizer de novo. Eu tenho uma memória horrível.
> Continuar => s_teresa

# jc_quem cemiterio COV
— A própria — responde ele. — Veio aqui na véspera. Escolheu o lugar. Disse que do lado do pai não, que ele roncava. — Seu Bastião se apoia na vassoura. — Trinta anos nisso. Foi a única que me perguntou se *eu* estava bem.
> Continuar => s_teresa

# jc_pedra cemiterio COV
Você põe a pedra em cima da lápide. Fica olhando. Pega de volta. — Não é para o senhor — explica ao seu pai. — É de uma pessoa que está viva.
> Continuar => s_teresa

# q_votos salao img=biblioteca
ato: Embaixo da mina · A sala dos quatro lugares
obj: Entender como se levanta uma mão.
sempre: if(!f.qv){ f.qv=1; e.horas=4; }
Atrás do gabinete há uma sala redonda, cavada bem em cima do lugar onde o dragão respira. Quatro cadeiras antigas, sem mesa. A pedra em volta delas está gasta. **O primeiro conselho votava aqui.**
Quando você encosta numa delas, sente o que ela lembra. A pedra daquele lugar não esquece. Sonha, junto com o que dorme embaixo.
?e.horas>0? Há **<<e.horas===1?'mais uma cadeira':e.horas+' cadeiras'>>** em que você não se sentou.
> A cadeira com marca de copo => qv_olga ;; uma ;; custa
> A cadeira com um terço preso no braço => qv_caius ;; uma ;; custa
> A cadeira mais alta => qv_barao ;; uma ;; custa
> A cadeira consertada => qv_ines ;; uma ;; custa
> Sair dali => qv_fim ;; se=e.horas<=2

# qv_olga salao OLGA img=biblioteca
Você é Olga. No papel está escrito o nome do seu marido. Ele está em casa, consertando a dobradiça da porta que range. De manhã, você tinha reclamado da dobradiça.
Quatro pessoas olham para a sua mão. Se ela ficar embaixo, o próximo nome da pilha é o de uma menina de onze anos.
> Levantar a mão => qv_olga2
> Não levantar => qv_olga2 ;; fx=f.qvo=1

# qv_olga2 salao OLGA img=biblioteca
?!f.qvo? A mão sobe. Pesa como um balde cheio. Naquela noite, a porta não range. Você passa a odiar o silêncio daquela porta.
?f.qvo? A sua mão fica embaixo. A de Olga, não. Não é você que decide. **Só está ali para saber quanto pesa.** Pesa como um balde cheio.
> Levantar-se => q_votos

# qv_caius salao CAIUS img=biblioteca
Você é Caius, vinte anos mais novo. É a primeira votação. O nome é de um bêbado que ninguém suporta. É quase fácil. Você reza por ele com muita sinceridade e dorme bem.
Na segunda, o nome é de alguém um pouco melhor. Na terceira, um pouco mais. Ninguém começa pela criança de cinco anos. **A escada tem degraus, e todos eles são baixos.**
> Contar os degraus => q_votos

# qv_barao salao BARAO img=biblioteca
Você é Aldric Vesper, e tem dez anos. O seu avô o senta no joelho. — Um dia — diz o velho —, esta cadeira vai ser sua. — Você pergunta por que ele chora. — É o vento — responde ele. Não há vento. Vocês estão embaixo da terra.
Você promete a si mesmo que, quando for grande, vai fazer uma janela ali.
> Procurar a janela => qv_barao2

# qv_barao2 salao BARAO img=biblioteca
Está na parede. É um retângulo riscado a carvão, na altura de uma criança. Dentro dele alguém desenhou um sol. Não foi apagado. Em volta, há marcas de mão de adulto, muitas, no mesmo lugar, como se alguém encostasse a testa ali com frequência.
> Levantar-se => q_votos

# qv_ines salao INES img=biblioteca
Você é a sua mãe. O papel tem um nome que você escolheu quando ela ainda estava na sua barriga. Do outro lado da praça, ela olha para você. Faz um gesto com dois dedos.
Você pensa: *se eu não levantar, ela vai saber que eu a amo. Se eu levantar, ela vai saber que eu a ouvi.*
São duas coisas diferentes. Você só tem uma mão.
> Levantá-la => qv_ines2

# qv_ines2 salao INES img=biblioteca
Dói no ombro, depois no peito, depois em nenhum lugar conhecido. Marta sorri. É um sorriso de alívio, enorme, de quem finalmente foi tratada como adulta. E então o sorriso acaba, porque ela tem vinte anos e está com medo, e você não pode ir até lá.
fx: if(f.mae<1&&f.vitima!=='Inês'){ f.mae=Math.max(f.mae||0,0); } K('Você soube como foi levantar a mão por Marta.',1)
> Levantar-se => q_votos

# qv_fim salao img=biblioteca
Quando você sai, as quatro cadeiras estão vazias, e a sala está quieta. Mas a pedra aprendeu mais uma lembrança. Alguém se sentou ali, uma vez, sem levantar a mão contra ninguém.
As sombras das cadeiras demoram a sair do chão. Levantam-se. Têm quatro braços erguidos.
> Lutar => s_vigia ;; luta=L('salao',5,'reflexo:24:Mão_erguida reflexo:24:Mão_erguida '+(f.roqueVai||f.lado==='levante'?'reflexo:22:Mão_erguida reflexo:22:Mão_erguida':''),f.roqueVai?'roque':f.lado==='levante'?'dagna':'')
> Sentar-se de novo e abaixar as quatro, uma por uma => [int 9 Carismático,Mente de Ferro] qv_baixa | s_vigia

# qv_baixa salao img=biblioteca
fx: K('Você abaixou as quatro mãos da sala dos votos.',2)
Não é difícil. Elas estavam cansadas. Fazia setenta anos que ninguém lhes dizia que podiam descer.
> Continuar => s_vigia

~ f.apagouM :: **A última cruz da fila** nunca foi pintada. Seu Bastião a usa para pendurar o casaco.
`);
LIGAR('sino','vila','s_teresa','j_cemit');
LIGAR('sino',['s_gabinete'],'s_vigia','q_votos'); LIGAR('sino','s_diario','s_vigia','q_votos');

/* ==================== TRÊS MARÉS ==================== */
raiz.AMPLIAR('mares',`
@ AMARA A mulher de Amaro | campones-02
@ AVO O avô de Davi | campones-05
@ NOIVA A noiva | bruxa-02
@ CRED O agiota | comerciante-09
@ GAIVOTA A cobradora | corvo-gigante-01
@ TOME Tomé | comerciante-05

# e_portas vila img=vila
ato: Primeira maré · As portas
obj: Levar a notícia às casas.
sempre: if(!f.ep){ f.ep=1; e.horas=3; }
Nem todas as famílias foram ao cais. Algumas ficaram em casa, com a luz acesa, porque ir até lá seria admitir. Alguém tem que bater nessas portas. Você conhecia os homens. Amaro, que nunca passava reto por um bar. Davi, de treze anos, na primeira viagem. Elias, que ia se casar. **É você.**
?e.horas>0? A noite dá para **<<e.horas===1?'mais uma porta':e.horas+' portas'>>**.
> A casa azul, da mulher de Amaro => ep_amara ;; uma ;; custa
> A casa do avô de Davi => ep_avo ;; uma ;; custa
> O sobrado, onde mora uma noiva => ep_noiva ;; uma ;; custa
> O escritório do agiota => ep_cred ;; uma ;; custa
> Ir para o armazém => m_velorio ;; se=e.horas<=0

# ep_amara vila AMARA img=vila
Ela abre com um bebê no braço e a mesa posta atrás. Vê você. Vê que você está {sozinho|sozinha}. — Ele parou no bar — diz. — Ele sempre para no bar. — Você abre a boca. — *No bar* — ela repete, e segura o batente. — Vá lá buscar, por favor. Diga que a comida está esfriando.
> "Ele não vem." => ep_amara2 ;; fx=K('Você deu a notícia à mulher de Amaro.',2)
> "Eu digo a ele." => ep_amara3

# ep_amara2 vila AMARA img=vila
Ela não chora. Volta para a mesa, tira um dos pratos e o lava. Seca. Guarda. Lava de novo as mãos. — O senhor{|a} já jantou? — pergunta. Põe o prato de volta. Você se senta no lugar de um morto e come tudo, porque é o que ela precisa que alguém faça.
> Sair, muito depois => e_portas

# ep_amara3 vila AMARA img=vila
— Obrigada — ela diz, com um sorriso tremendo. Quando você olha da esquina, ela continua na porta, com a luz atrás, um pouco inclinada para o lado do bar.
> Continuar => e_portas

# ep_avo vila AVO img=vila
O avô está fazendo um barco de madeira, do tamanho de um pão. — É para quando ele voltar — explica. Você lhe conta. Ele ouve sem parar a faca. — Eu sou pescador há sessenta anos — diz o velho. — Fui eu que falei para a mãe dele deixar. *Mar faz homem*, eu falei.
A faca escorrega. Um fio de sangue corre pelo casco pequeno. Ele não limpa. — Agora flutua melhor — murmura.
> Ajudá-lo a terminar o barco => ep_avo2 ;; fx=f.barquinho=1;K('Você ajudou o avô de Davi a terminar o barco.',2)
> Deixá-lo sozinho => e_portas

# ep_avo2 vila AVO img=vila
Você segura o mastro enquanto a cola seca. Ele escreve o nome na proa, com letra de quem escreve pouco: *DAVI*. Antes do amanhecer, os dois o põem na água. Ele anda direitinho, sem ninguém dentro, até sair da luz.
> Continuar => e_portas

# ep_noiva vila NOIVA img=vila
Ela tem vinte anos e está experimentando o vestido. A mãe, de joelhos, com alfinetes na boca, vê o seu rosto e entende. Ela, não. — Você é do *Andorinha*! — festeja a moça. — O Elias mandou alguma coisa? Um recado?
A mãe balança a cabeça para você, muito de leve, implorando: *amanhã. Deixe-a dormir hoje.*
> "Mandou dizer que o vestido está bonito." => ep_noiva2 ;; fx=f.noiva=1;K('Você deu à noiva mais uma noite.',1)
> Contar agora => ep_noiva3 ;; fx=K('Você contou a verdade à noiva, de vestido.',0)

# ep_noiva2 vila NOIVA img=vila
Ela dá uma volta. — Ele nunca diz essas coisas — ri. — Foi você que inventou. — Mas fica corada. A mãe continua pondo os alfinetes, um por um, com as lágrimas descendo até o queixo, num vestido que ninguém vai usar.
> Continuar => e_portas

# ep_noiva3 vila NOIVA img=vila
O sorriso não sai. Fica ali, sem dono. Ela se senta, e os alfinetes a espetam, e ela não sente. — Mas eu já paguei a orquestra — diz.
> Continuar => e_portas

# ep_cred taverna CRED
O agiota já sabe. Está com o livro aberto. — Nove daqueles homens me deviam — ele calcula. — A dívida passa para a família. É a lei. — Molha o dedo e vira a página. — Você também me deve, aliás. Quarenta. Mas, para quem saiu vivo, eu faço um desconto.
> Arrancar as nove páginas => ep_cred2
> Pagar pelas famílias => e_portas ;; nota=−60 moedas ;; pode=e.h.moedas>=60 ;; fx=e.h.moedas-=60;f.dividas=1;K('Você pagou as dívidas dos mortos.',4)
> Oferecer-se para cobrar as famílias por ele => e_portas ;; nota=+70 moedas ;; fx=G(70);K('Você cobrou as dívidas dos mortos às famílias deles.',-7)

# ep_cred2 taverna CRED
— Ah, é assim? — diz o agiota, e assobia. Ele não anda sozinho.
> Lutar => ep_cred3 ;; luta=L('taverna',2,'marujo:20:Cobrador marujo:18:Cobrador')
> Comer as páginas na frente dele => [for 8 Forte] ep_cred3 | ep_cred3

# ep_cred3 taverna CRED
fx: f.dividas=1; K('Você destruiu as dívidas dos mortos.',3)
Nove nomes, noventa e três linhas, um gosto horrível de tinta. O agiota olha para o livro magro, com genuína dor. — Isso eram *anos* de trabalho — diz.
> Continuar => e_portas

# p_pedagio ponte GAIVOTA
ato: Terceira maré · O pedágio
obj: Responder.
Antes da barca há um poste, no meio da água, e em cima dele um pássaro preto do tamanho de uma criança. Usa um relógio no pescoço, parado. — Três perguntas — diz a ave. — É rápido. Ninguém passa sem declarar o que leva.
Ela consulta uma lista. — Primeira. **O que você trouxe?**
> "Uma moeda." => pd_dois
> "Catorze nomes." => pd_dois ;; se=T('nomes') ;; fx=f.pdn=1
> "Três minutos." => pd_dois ;; se=T('tempo')||T('mao') ;; fx=f.pdt=1

# pd_dois ponte GAIVOTA
?f.pdn? Ela risca alguma coisa. — Excesso de bagagem — comenta. — Mas é daqui mesmo.
?f.pdt? O relógio no pescoço dela dá um tique. Só um. A ave olha para ele, espantada. — Isso é raro — diz.
?!f.pdn&&!f.pdt? — Todo mundo traz uma dessas — ela boceja.
Vira a folha. — Segunda. **O que você deixou?**
> "Um gato que só come quando cantam." => pd_tres ;; se=f.gato
> "Muita gente esperando com lanterna." => pd_tres
> "Uma porta fechada." => pd_tres ;; fx=f.pdt=1
> "Nada." => pd_tres ;; fx=f.pdnada=1

# pd_tres ponte GAIVOTA
?f.pdnada? — Mentira — anota a ave, sem levantar a cabeça. — Não tem problema. Tem uma coluna para isso.
?!f.pdnada? Ela anota. A letra é linda.
— Última. — Fecha o livro e olha para você com um olho só, amarelo e redondo. — **Se eu deixar você voltar cinco minutos, só cinco, você abre?**
> "Abro." => pd_abre
> "Não sei." => pd_naosei ;; fx=K('Você admitiu que não sabe se abriria.',2)
> "Já não importa. Eu vou abrir a que existe." => pd_existe ;; fx=K('Você decidiu abrir a porta que ainda existe.',3)

# pd_abre ponte GAIVOTA
— Todos dizem — responde ela. Não com maldade. Vira o livro para você. Há milhares de respostas iguais, em centenas de letras. — Alguns até abririam — acrescenta. — A gente nunca descobre quais. — E sai da frente.
> Passar => barca

# pd_naosei ponte GAIVOTA
O pássaro procura a coluna. Não há coluna para isso. Ele tem que desenhar uma, com a ponta da asa, fazendo a régua com o bico. — Em seiscentos anos — diz, um pouco ofendido —, você é a quarta pessoa.
> Passar => barca

# pd_existe ponte GAIVOTA
Ela fica quieta. Depois tira o relógio do pescoço e o pendura no poste. — Então isto aqui não serve para nada — conclui. — Pode ir. — Quando você já passou, ouve-a falar sozinha: — Que alívio. Era *pesadíssimo*.
> Passar => barca ;; fx=f.pdok=1

~ f.barquinho :: **Um barco do tamanho de um pão** foi visto por três navios diferentes naquele ano. Sempre em linha reta. Sempre sem ninguém.
~ f.dividas :: **Nove famílias** nunca receberam uma cobrança. O agiota mudou de ramo. Vende tinta.
~ f.noiva&&!['volta','remo','forca','fuga'].includes(e.fimk) :: **A noiva** usou o vestido uma vez, dois anos depois, para outro. Você recebeu um convite. A mãe dela dançou com você.
`.replace('Você foi convidado. A mãe dela','Mandaram um convite para você. A mãe dela'));
{ const o=AV('mares').CENAS.tarde.ops.find(o=>o.vai==='m_velorio'); o.vai='e_portas'; o.t='A maré virou. Fazer o que falta fazer'; }
LIGAR('mares','n_fim','barca','p_pedagio');

/* ==================== O BAILE ==================== */
raiz.AMPLIAR('baile',`
@ TIAGO Tiago | fantasma-06
@ RAINHA Rainha Helena | nobre-04
@ BERTA Capitã Berta | guarda-02
@ GOV Dona Marta, a governanta | sacerdote-07
@ MED O médico do príncipe | curandeiro-06
@ PINTOR O pintor | mago-05

# g_teatro biblioteca TIAGO
ato: Segunda noite · 23h
obj: Atender a um pedido.
Um criado entrega um bilhete, dobrado em forma de barco. A letra é de criança. *"Para quem dorme na porta. Se der tempo, você pode vir fazer sombra na parede? O doutor não sabe fazer bicho nenhum. T."*
Falta uma hora para a meia-noite. Você tem um assassino para pegar, um relógio para entender e uma rainha para proteger.
> Ir => gt_vai ;; fx=f.teatro=1;K('Você foi fazer sombras na parede para Tiago.',2)
> Não ir => gt_nao

# gt_nao salao
Você guarda o barco no bolso. É a decisão certa. É a decisão que qualquer guarda tomaria. Às onze e quarenta, no alto da escada, uma luz se apaga devagar, como quem desistiu de esperar.
> Ir para o lado da rainha => meia2

# gt_vai biblioteca TIAGO
Você só sabe fazer três: um cachorro, um pássaro e uma coisa que devia ser um coelho. Tiago é um público exigente. — O cachorro está com fome — ele dirige. — O pássaro tem que contar uma coisa para ele. Mas é segredo.
Você faz as vozes. Ele ri, tosse, ri de novo. Na parede ao lado, a sombra dele também tem as mãos levantadas. **São duas sombras.** A segunda é do mesmo tamanho e está rindo.
> "Quem é a sua amiga?" => gt_amiga
> Fingir que não viu => gt_fim

# gt_amiga biblioteca TIAGO
Ele abaixa as mãos. A outra sombra continua com as dela no ar um segundo a mais. — É a que faz o coelho direito — responde Tiago, com cuidado. — Mas não conta. O moço da máscara fica triste quando a gente fala dela.
fx: f.sombra2=1
> Prometer => gt_fim

# gt_fim biblioteca MED
O médico entra com uma colher. É um homem gasto, de olheiras fundas. No corredor, ele para ao seu lado. — Não é veneno, não é praga — diz, baixo. — É só o coração dele. É pequeno. — Olha para as próprias mãos. — Eu sou o melhor médico do reino. Sei exatamente a hora. **Saber a hora é a única coisa que eu consigo fazer por ele.**
> "Ela sabe?" => gt_med
> Descer => meia2

# gt_med biblioteca MED
— Eu disse no primeiro dia — ele responde. — Ela me agradeceu, mandou servir o jantar e convidou trezentas pessoas.
> Descer => meia2

# h_pintor biblioteca PINTOR
ato: Terceira noite · O ateliê
obj: Descobrir o que o pintor viu.
No fim do corredor dos retratos há uma porta com cheiro de terebintina. O pintor da família real mora ali. Todos acham que ele foi embora. **Está escondido há quarenta e duas noites, pintando.**
Tem os olhos vermelhos e tinta até no cabelo. As paredes, o teto, o chão estão cobertos de rostos. São centenas de tentativas da mesma pessoa. — Eu não *lembro* — ele diz, agarrando a sua gola. — Mas a mão lembra. Olhe. Olhe! Eu começo a pintar uma maçã e sai esta sobrancelha.
É uma menina de oito anos. Em algumas telas falta a boca. Em outras, os olhos. Em nenhuma ela está completa.
> "Falta o quê?" => hp_falta
> Sentar-se e posar, para que ele descanse da menina => hp_posa ;; fx=f.posou=1
> Mostrar o barco de papel de Tiago => hp_barco ;; se=f.teatro

# hp_falta biblioteca PINTOR
— O riso — responde o pintor. — Ela não parava quieta. Eu gritei com ela. Eu me lembro de *gritar*. Não me lembro com quem. — Cobre o rosto com as mãos de tinta. — Aí terminei o quadro, e havia um buraco no braço da rainha, e eu achei que tinha enlouquecido.
> Continuar => hp_fim

# hp_posa biblioteca PINTOR
Ele pinta você em vinte minutos, com raiva, depois com calma. Quando vira a tela, é você, sem dúvida nenhuma. Atrás do seu ombro, sem que ele tenha percebido, há uma menina fazendo chifrinhos com os dedos.
Os dois ficam olhando. — Ah — diz o pintor, muito baixo. — *Aí* está você.
fx: K('O pintor achou o rosto que faltava.',2); f.pintou=1
> Continuar => hp_fim

# hp_barco biblioteca PINTOR
O pintor desdobra o barco com a ponta dos dedos. Atrás do bilhete há um desenho que você não tinha visto: dois bonecos de palito, de mãos dadas. Um está pintado. O outro é só contorno.
Ele pega o menor pincel que tem e o preenche. Amarelo no cabelo. Vermelho no vestido. Não hesita em cor nenhuma.
fx: K('O pintor achou o rosto que faltava.',2); f.pintou=1
> Continuar => hp_fim

# hp_fim biblioteca PINTOR
As luzes piscam. Os retratos do teto viram a cabeça para a porta. — Ele não gosta quando eu acerto — sussurra o pintor. E as telas inacabadas começam a descer das paredes: rostos sem boca, com mãos.
> Lutar => t_ultima ;; luta=L('biblioteca',3,'reflexo:22:Retrato_inacabado reflexo:22:Retrato_inacabado '+(f.apagou==='nenhuma'?'reflexo:20:Retrato_inacabado':''))
> Assinar o quadro: "Alice?" — não, você não sabe o nome. Pedir que ele assine => [int 9 Mente de Ferro,Genialidade] hp_assina | hp_luta2

# hp_luta2 biblioteca PINTOR
A mão dele treme demais.
> Lutar => t_ultima ;; luta=L('biblioteca',3,'reflexo:22:Retrato_inacabado reflexo:22:Retrato_inacabado')

# hp_assina biblioteca PINTOR
Ele escreve o próprio nome no canto, com data. As telas param no meio do caminho. Um quadro assinado está pronto, e um quadro pronto não pode mais pedir nada. Voltam para as paredes, uma por uma, sem pressa.
— Que horas são? — pergunta o pintor. — Estou com uma fome. — E dorme em pé, encostado no cavalete.
> Sair, sem fazer barulho => t_ultima

# h_livro biblioteca RAINHA
ato: Terceira noite · Diante da porta
obj: Entrar.
Antes de entrar, você ouve. A rainha já está lá dentro. Está lendo.
— *"...e o urso perguntou ao rio: para onde você vai com tanta pressa? E o rio respondeu:"* — Ela para. Vira a página. Volta. — *"E o rio respondeu:"* — A voz dela trava sempre no mesmo lugar. Quarenta e duas noites, e ela nunca chegou ao fim daquela página, porque o fim da página é às onze e cinquenta e cinco.
— Mãe — diz a voz pequena. — O que o rio respondeu?
> Bater e entrar, sem esperar a resposta => quarto
> Dizer, do lado de fora da porta: "Vou ver o mar" => hl_mar ;; fx=f.rio=1;K('Você terminou a frase que a rainha não conseguia ler.',2)
> Esperar que ela consiga => hl_espera

# hl_mar biblioteca TIAGO
Silêncio. — *Eu sabia* — diz Tiago, satisfeito. — Eu falei que era o mar. — Você ouve a página virar. É um som muito pequeno. Quarenta e duas noites para virar uma página.
> Entrar => quarto ;; fx=f.rainhaOuviu=1

# hl_espera biblioteca RAINHA
O silêncio dura. O relógio anda. Então, muito rouca: — *"Vou... ver o mar"* — lê a rainha. — *"Quer vir?"*
> Entrar => quarto ;; fx=f.rainhaOuviu=1

~ f.teatro&&f.fimk!=='x' :: **Na parede do quarto de Tiago**, com a vela no lugar certo, dá para fazer um coelho perfeito. Você treinou.
~ f.pintou :: **O retrato da família real** foi repintado. Agora são duas crianças. A menina está fazendo careta.
~ f.rio :: **O livro do urso e do rio** está gasto numa página só. As outras são quase novas.
`.replace("&&f.fimk!=='x'",'').replace('> Assinar o quadro: "Alice?" — não, você não sabe o nome. Pedir que ele assine =>','> "Assine. Quadro assinado está pronto." =>'));
{ const h=AV('baile').CENAS.hub, o=h.ops.find(o=>o.vai==='meia2'); o.vai='g_teatro'; o.t='A meia-noite está perto'; }
LIGAR('baile',['noite3'],'t_ultima','h_pintor');
LIGAR('baile','ea_fim','quarto','h_livro');

/* ==================== A PESTE, A ARENA E O COFRE: um respiro em cada ==================== */
raiz.AMPLIAR('peste',`
@ PULGA Pulga | bandido-08
@ TADEU Doutor Tadeu | curandeiro-02
@ CORO O sineiro | campones-03
@ AURORA Irmã Aurora | curandeiro-04

# t_ceia taverna TADEU
ato: Dia 2 · Tarde da noite
obj: Jantar com um colega.
O doutor Tadeu bate na sua porta com uma garrafa e dois copos. Tirou as luvas, mas não a máscara. — Achei que o senhor{|a} não teria com quem conversar — ele diz. — Eu também não tenho.
Come bem. Corta o queijo em cubos exatamente iguais. Pergunta da sua profissão com interesse verdadeiro. — O que eu invejo em vocês é que, no fim, há sempre *uma pessoa* — comenta. — Na medicina quase nunca há. Há um poço, um rato, um vento. Ninguém para olhar nos olhos.
Ele enche o seu copo. — Já pensou no que vai fazer se desta vez também não houver?
> "Sempre há alguém que ganha com isso." => tc_ganha ;; fx=f.tcg=1
> "E o senhor? O que vai fazer quando acabar?" => tc_acabar
> Observar a letra dele no caderno aberto => tc_letra

# tc_ganha taverna TADEU
O garfo para um instante. — Ganhar — repete ele, provando a palavra. — Que ideia comercial. — Limpa a boca por baixo do bico. — Uma peste não dá lucro a ninguém. Dá *conhecimento*. É muito diferente. — E então, como quem percebe que falou alto demais: — Mais queijo?
> Aceitar => tc_fim

# tc_acabar taverna TADEU
— Escrever — ele responde na hora. — Um livro. Já tenho o título. — Inclina-se, tímido como um rapaz. — *Do Primeiro ao Último*. — Você acha um título estranho para um livro sobre salvar pessoas. Guarda o pensamento.
> Continuar => tc_fim ;; fx=f.titulo=1

# tc_letra taverna TADEU
É linda. Pequena, sem uma rasura. São colunas de números. No alto da página, há um nome de rua. É a sua. Embaixo, duas colunas: *adoeceram* e *ainda não*. O número do quarto em que vocês estão aparece na segunda. **O "ainda" está sublinhado.**
Ele fecha o caderno com delicadeza. — Deformação profissional — desculpa-se.
fx: f.tcletra=1
> Continuar => tc_fim

# tc_fim taverna PULGA
Quando ele sai, há um cubo de queijo no seu prato, intocado, perfeito. Alguém o pega. É uma mão pequena, por baixo da mesa. — Não come — você diz depressa, sem saber por quê.
A garota do boné para com o queijo a um palmo da boca. — Por quê? — Vocês dois olham para o cubo durante um tempo ridículo. Depois ela o joga pela janela.
De manhã, há um pombo dormindo embaixo dela. Só dormindo. Provavelmente.
> Fazer anotações => d2_fim

# t_sino telhados CORO
ato: Dia 3 · A torre
obj: Ver a cidade inteira de uma vez.
Para juntar tudo o que sabe, você precisa ver de cima. Sobe ao campanário. O sineiro é surdo e fala alto. — **EU TOCO UMA VEZ PARA CADA UM** — grita, sorridente. — **NO COMEÇO, DAVA PARA IR ALMOÇAR.** — As mãos dele são uma ferida só, enroladas em pano.
Ele marcou na parede, com carvão, cada toque e a direção de onde veio o pedido. São seiscentos riscos em volta de uma rosa dos ventos. Do alto da torre, você olha para as ruas e depois para a parede.
Eles não se espalham como fogo, a partir de um centro. **Andam.** Terça para cá. Quinta para lá. No domingo, voltam ao começo.
— **PARECE GENTE PASSEANDO** — comenta o sineiro.
> Copiar os riscos num papel => ts_copia ;; fx=f.riscos=1
> Enfaixar as mãos dele => ts_maos ;; fx=K('Você cuidou das mãos do sineiro.',2)

# ts_copia telhados CORO
Você copia tudo, com as datas. Lá embaixo, uma figurinha de mangas arregaçadas sai do hospital com um balde e vira na rua dos tecelões. É quinta-feira.
> Descer => mapa

# ts_maos telhados CORO
Ele deixa, olhando para o outro lado, envergonhado. — **A IRMÃ É QUE FAZ ISSO** — explica. — **ELA VEM ÀS QUINTAS.** — Olha para o sol. — **DAQUI A POUCO ESTÁ AÍ.**
Lá embaixo, uma figurinha de mangas arregaçadas sai do hospital com um balde e vira na rua dos tecelões.
> Descer => mapa ;; fx=f.riscos=1

~ f.titulo&&['quatro','todos'].includes(e.fimk) :: **"Do Primeiro ao Último"** nunca foi publicado. O caderno está numa vitrine, aberto na página em que a letra começa a tremer.
~ f.riscos&&['quatro','todos'].includes(e.fimk) :: **O sineiro** só toca para casamentos agora. Continua gritando.
`);
LIGAR('peste',['ca_vence','ca_ferve','ca_um','ca_fogo'],'d2_fim','t_ceia');
LIGAR('peste','es_vence','mapa','t_sino');

raiz.AMPLIAR('arena',`
@ MED Doutora Safira | curandeiro-07
@ IVO Ivo | mercenario-06
@ ZURI Zuri | soldado-08
@ CRIA A criança do bonequinho | halfling-01

# w_banho masmorra IVO img=caverna
ato: Terceira semana · Dia de banho
obj: Aproveitar meia hora sem ninguém gritando.
Uma vez por semana, há água quente. É uma cisterna antiga embaixo da arena, com colunas, e a luz entra por uma grade no teto. Os lutadores ficam de molho, sem armadura, e parecem outra coisa: pedreiros, tios, rapazes.
— O que você vai fazer quando sair? — pergunta alguém. É um jogo. Há uma regra: não vale dizer *dormir*. Um quer abrir uma peixaria. Uma mulher quer ver se o cachorro ainda a reconhece. O homem de rede, que tentou matar você na quinta, quer aprender violino. — Eu tenho dedos bons — ele argumenta, mostrando-os.
Todos olham para você.
> "Quero aprender a fazer sapatos." => wb_sapato ;; fx=f.sonho='sapato'
> "Quero que ninguém mais entre aqui." => wb_ninguem ;; fx=f.sonho='ninguem'
> "Eu nunca vou sair." => wb_nunca

# wb_sapato masmorra IVO img=caverna
Todos começam a encomendar. Botas, sandálias, um pé esquerdo só. Ivo anota no vapor da parede com o dedo. No fim, são dezessete pares, para gente que não tem para onde andar. — Eu quero de salto — diz ele. — Vermelho. Para o meu enterro.
> Ficar até a água esfriar => wb_grade

# wb_ninguem masmorra IVO img=caverna
Faz-se um silêncio. Não vale, pelas regras, mas ninguém reclama. O homem do violino olha para os próprios dedos dentro da água. — E a gente ia fazer o quê às quintas? — pergunta, com sinceridade.
> Ficar até a água esfriar => wb_grade

# wb_nunca masmorra IVO img=caverna
— Isso é trapaça — protesta a mulher do cachorro, jogando água na sua cara. — Tem que dizer uma coisa *impossível*. Essa é fácil demais.
> Ficar até a água esfriar => wb_grade

# wb_grade masmorra CRIA img=caverna
Alguém ri lá em cima. Atrás da grade do teto há uma criança deitada de bruços na calçada, com um bonequinho na mão. — Eu sabia que vocês moravam embaixo! — ela cochicha, triunfante. — Eu falei para o meu pai! — Tem uns seis anos. — O que vocês comem?
Os trinta lutadores mais temidos de Otávia se olham, em pânico, e cobrem-se com as mãos.
> "Crianças curiosas." => wg_ri
> "Sopa. E você?" => wg_conversa ;; fx=f.crianca=1

# wg_ri masmorra CRIA img=caverna
Ela pensa. — Mentira — conclui. — Vocês são bonzinhos quando estão molhados. — E joga pela grade metade de um pastel.
> Dividir o pastel em trinta => wg_fim

# wg_conversa masmorra CRIA img=caverna
Ela conta tudo: pastel, pastel, sopa no domingo. Pergunta se dói. Pergunta o seu nome de verdade. Você diz. **É a primeira pessoa livre daquela cidade que pergunta.** Ela o repete duas vezes, para decorar, e conta ao bonequinho.
> Acenar quando o pai dela a chama => wg_fim ;; fx=f.nomeC=1

# wg_fim masmorra IVO img=caverna
A água esfria. O sino toca. Um por um, eles se levantam, vestem o couro ainda duro de suor e voltam a ser o que eram. Ivo é o último. Alguém tinha desenhado um violino no vapor da parede. Já está se apagando.
> Voltar para a cela => med

~ f.nomeC&&['porta','cassia','polegar','areia'].includes(e.fimk) :: **Uma criança de seis anos** corrigia todo mundo na arquibancada. "Não é Trinta e Um", dizia. E dizia o seu nome.
~ f.sonho==='sapato'&&['sapateiro','porta','cassia'].includes(e.fimk) :: **Dezessete pares** foram feitos e entregues. Um deles é vermelho, de salto. Ivo diz que ainda está vivo só para não estragar o enterro.
`);
LIGAR('arena','zu_1','med','w_banho');

raiz.AMPLIAR('cofre',`
@ DALILA Dalila | assassino-07
@ GORO Goro | barbaro-08
@ SETE Sete-Dedos | bandido-04
@ NURI Nuri | mago-09
@ TOM Vaga-lume | assassino-08
@ AMIRA Amira, a aguadeira | comerciante-06
@ FANT Hassan, o Primeiro Ladrão | pirata-fantasma-01

# y_teto piramide FANT
ato: Dentro do templo · Quem chegou antes
obj: Ouvir um colega.
Antes do poço há uma antecâmara, e nela há ossos. São de um homem sentado, com uma gazua na mão. Quando a lanterna passa por ele, uma forma verde se levanta e tira o chapéu. — Hassan — apresenta-se. — Primeiro ladrão a chegar até aqui. Há trezentos e doze anos. Vocês têm fumo?
Está contentíssimo. Quer saber das novidades. Que fechaduras se usam. Se ainda se diz "limpo como um padre".
— Morri de quê? De nada — ele conta. — Abri a porta. Vi. Fechei de novo e me sentei aqui, para ninguém mais abrir. **Achei que ia ser por uma noite.** — Olha para vocês, um por um. — Por isso vou pedir uma vez só, de colega para colega. *Vão para casa.*
> "O que você viu?" => yt_viu
> "Não podemos." => yt_nao
> Oferecer fumo e sentar-se um minuto => yt_fumo ;; fx=f.hassan=1;K('Você parou para conversar com Hassan.',1)

# yt_viu piramide FANT
— Um preso — responde Hassan. — Eu já fui preso. A gente reconhece. — Gira o chapéu nas mãos. — E eu era ladrão, moç{o|a}, não carcereiro. Devia ter soltado. Mas ouvi as lavadeiras lá fora, cantando, e pensei: *se eu soltar, elas param.* Então não fiz nenhuma das duas coisas. É uma especialidade minha, pelo visto.
> Continuar => yt_fim ;; fx=P('coracao')

# yt_nao piramide FANT
— Não — ele concorda, triste. — Eu também não podia. Tinha uma dívida enorme. — Olha para Dalila por mais tempo do que para os outros. — De quem é a de vocês?
Ninguém responde. Dalila está amarrando a bota, que já estava amarrada.
> Continuar => yt_fim

# yt_fumo piramide FANT
O fumo atravessa os dedos dele, mas ele aspira o cheiro, de olhos fechados. — Trezentos e doze anos — suspira. — Sabe do que eu mais sinto falta? Do susto. Aquele instante em que a tranca cede. — Abre um olho. — Quando chegar a hora — diz —, e você souber o que tem que fazer, **não se sente. Seja o que for. Não se sente.**
> Continuar => yt_fim

# yt_fim piramide FANT
?A.tem(e,'sete')? — Hassan? — repete Sete-Dedos, branco. — *O* Hassan? O senhor é o motivo de eu ter escolhido esta profissão! — O fantasma olha para as mãos dele, conta e faz uma careta solidária. — Dedos — diz. — Eu tinha onze.
Ele se afasta da passagem com uma reverência. O chapéu dele passa através da parede.
> Descer até o poço => golpe3

# y_ouro telhados AMIRA img=mercado
ato: Segundo dia sem água · À noite
obj: Dormir, se conseguir.
De noite, Qarim fica escura. Ninguém acende lanternas: óleo dá sede. Você sobe a um telhado para vigiar e encontra gente. As famílias estão todas ali em cima, deitadas, com a boca aberta. **Estão esperando orvalho.**
São milhares de pessoas em silêncio, nos telhados, olhando para o céu. Uma velha canta a música das lavadeiras, cada degrau uma voz. Só que agora falta a maior parte dos degraus.
> Cantar um deles => yo_canta ;; fx=K('Você cantou com Qarim no escuro.',1)
> Deitar-se também => yo_deita

# yo_canta telhados AMIRA img=mercado
Você ouviu a música uma tarde só, mas é fácil: sobe, sobe, desce. Um telhado responde. Outro. A cidade inteira canta sem força, afinada, uma canção sobre água.
Perto do amanhecer, alguém lambe o dorso da mão. Molhou. Não é nada. Dá para molhar os lábios de um filho. Ninguém comemora, para não gastar.
> Descer => z_tarso

# yo_deita telhados AMIRA img=mercado
O barro ainda está quente do sol. Do seu lado, um menino dorme com um pote no peito. Dentro do pote, um peixe olha para as estrelas pelo vidro, com uma cara muito preocupada.
O orvalho, quando vem, são sete gotas na sua testa. Você as conta. Pensa na pedra azul, em como era leve.
> Descer => z_tarso

~ f.hassan&&['chuva','ouvinte','seco'].includes(e.fimk) :: **Hassan** levantou-se. Dizem que foi visto na estrada para o mar, a pé, perguntando a todo mundo se tinha fumo.
`.replace(/@ (GORO|NURI|TOM) .*\n/g,''),{tem:(e,k)=>(e.f.eq||[]).includes(k)});
LIGAR('cofre',['js_nome','js_alianca','js_passa'],'golpe3','y_teto');
LIGAR('cofre','sede1','z_tarso','y_ouro');
/* a fortaleza de Hadrak usa o pátio nevado, e não a praça da vila */
for(const c of Object.values(AV('cerco').CENAS)){ if(c.mapa==='vila'&&!c.img) c.mapa='fort'; for(const o of c.ops||[]) if(o.luta){ const L=o.luta; o.luta=e=>{ const r=typeof L==='function'?L(e):L; if(r.mapa!=='vila') return r; const n=raiz.LUTA('fort',r.nivel,r.inimigos.map(()=>'guarda').join(' '),(r.aliados||[]).map(()=>'guarda').join(' '),r.surpresa); r.inimigos.forEach((i,k)=>{ i[1]=n.inimigos[k][1]; i[2]=n.inimigos[k][2]; }); (r.aliados||[]).forEach((i,k)=>{ i[1]=n.aliados[k][1]; i[2]=n.aliados[k][2]; }); return {...r,mapa:'fort',heroi:n.heroi}; }; } }
raiz.quemLeva=quemLeva;
})(typeof window!=='undefined'?window:globalThis);
