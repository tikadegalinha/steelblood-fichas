/* O Cofre do Deus Morto: um assalto que dá certo na metade da história. O problema é o que vem depois. */
(function(raiz){
'use strict';
const M=raiz.M, at=M.at;
Object.assign(M.CRIATURAS,{
 guardaT:{nome:'Guarda do templo',ret:'guarda-05',a:[2,3,1],pv:28,def:9,mov:4,ac:[at('Cimitarra',{attr:'agi',d:1,mais:3})]},
 arqDes:{nome:'Arqueiro das dunas',ret:'arqueiro-04',a:[2,3,1],pv:22,def:8,mov:4,longe:1,ac:[at('Flecha',{attr:'agi',d:1,mais:3,alc:8})]},
 mumia:{nome:'Sacerdote enfaixado',ret:'mumia-01',a:[3,1,2],pv:40,def:8,mov:3,mv:1,ac:[at('Faixas',{d:1,mais:4,ef:'paralisa',n:1,dif:9})]},
 escorp:{nome:'Escorpião das dunas',ret:'escorpiao-01',a:[3,2,1],pv:46,def:9,mov:4,ac:[at('Pinças',{d:1,mais:4}),at('Ferrão',{d:1,mais:3,ef:'veneno',dif:10,cd:2})]},
 jagunco:{nome:'Vendedor de água armado',ret:'mercenario-03',a:[3,2,1],pv:32,def:9,mov:4,ac:[at('Cimitarra larga',{d:1,mais:4})]},
 farid:{nome:'Farid, o dono da água',sub:'Ele comprou todos os poços um mês antes',ret:'necromante-08',a:[2,3,5],pv:98,def:10,mov:4,longe:1,mal:1,chefe:1,ac:[at('Sede',{attr:'int',d:2,mais:3,alc:7,el:'Trevas'}),at('Areia que cobra',{attr:'int',tipo:'marca',forma:'cruz',d:3,mais:4,alc:9,el:'Terra',cd:3}),at('Corvos cegos',{attr:'int',d:1,mais:4,alc:6,ef:'cega',n:1,dif:10,cd:3})]},
 farao:{nome:'O Primeiro Rei',sub:'Foi ele quem acorrentou um deus',ret:'mumia-02',a:[4,2,4],pv:106,def:10,rd:1,mov:3,mv:1,chefe:1,ac:[at('Cetro de ouro',{d:2,mais:4}),at('Decreto',{attr:'int',tipo:'marca',forma:'linha',d:4,mais:3,alc:10,el:'Trevas',cd:3}),at('Mil anos',{d:1,mais:4,giro:1,cd:2})]},
 goroA:{nome:'Goro',ret:'barbaro-08',a:[4,2,1],pv:58,def:9,mov:4,ac:[at('Cimitarra enorme',{d:2,mais:3})]},
 nuriA:{nome:'Nuri',ret:'mago-09',a:[1,2,4],pv:38,def:8,mov:4,longe:1,ac:[at('Lâmina de areia',{attr:'int',d:2,mais:2,alc:7,el:'Terra'})]},
 dalilaA:{nome:'Dalila',ret:'assassino-07',a:[2,4,3],pv:42,def:10,mov:5,ac:[at('Anel com frasco',{attr:'agi',d:2,mais:1,ef:'veneno',dif:9})]},
 tomA:{nome:'Vaga-lume',ret:'assassino-08',a:[2,4,2],pv:38,def:10,mov:6,ac:[at('Gancho e corda',{attr:'agi',d:1,mais:4,alc:3})]},
 seteA:{nome:'Sete-Dedos',ret:'bandido-04',a:[2,3,3],pv:36,def:9,mov:4,longe:1,ac:[at('Facas de abrir lata',{attr:'agi',d:1,mais:4,alc:6})]},
 dalilaI:{nome:'Dalila',ret:'assassino-07',a:[2,4,3],pv:50,def:10,mov:5,ac:[at('Anel com frasco',{attr:'agi',d:2,mais:2,ef:'veneno',dif:10})]}});
const EQ={goro:'goroA',nuri:'nuriA',tom:'tomA',sete:'seteA'};
const A={n:e=>(e.f.eq||[]).length,tem:(e,k)=>(e.f.eq||[]).includes(k),chama:(e,k)=>{ (e.f.eq=e.f.eq||[]).push(k); },al:(e,q)=>(e.f.eq||[]).filter(k=>EQ[k]&&!(e.f.fora||[]).includes(k)).slice(0,q||2).map(k=>EQ[k]).join(' '),fora:(e,k)=>{ (e.f.fora=e.f.fora||[]).push(k); },com:(e,k)=>(e.f.eq||[]).includes(k)&&!(e.f.fora||[]).includes(k)};
raiz.CONTAR({id:'cofre',nome:'O Cofre do Deus Morto',ret:'mumia-02',capa:'piramide',genero:'Assalto · monte a equipe, planeje, roube, arrependa-se',sub:'O maior roubo da história de Qarim dá certo. Na manhã seguinte, o rio para de correr.',pergunta:'Quem planeja o golpe?',botao:'Aceitar o serviço',morte:'fim_duna',ajuda:A,
 loja:{nome:'Banca sem perguntas',fala:'— Eu não vi nada, não ouvi nada e não dou recibo.'},
 medidas:e=>[['Equipe',(e.f.eq||[]).filter(k=>!(e.f.fora||[]).includes(k)).length+' de 3'],e.f.seca?['Sede',e.f.seca+(e.f.seca===1?' dia':' dias')+' sem água',e.f.seca>=2]:['Suspeita',(e.f.susp||0)>=4?'alta':(e.f.susp||0)>=2?'alguma':'nenhuma',(e.f.susp||0)>=4]],
 relogio:e=>({tit:'O tempo',txt:e.f.seca?`O rio está seco há ${e.f.seca} ${e.f.seca===1?'dia':'dias'}. Uma pessoa aguenta três.`:'O golpe tem que ser na noite do Festival das Lanternas.'})},`
@ FARID Farid, o Cego | necromante-08
@ DALILA Dalila | assassino-07
@ GORO Goro | barbaro-08
@ NURI Nuri | mago-09
@ TOM Vaga-lume | assassino-08
@ SETE Sete-Dedos | bandido-04
@ HAMUN Hamun | djinn-01
@ AMIRA Amira, a aguadeira | comerciante-06
@ CAP Capitão Rashid | soldado-09
@ REI O Primeiro Rei | mumia-02
$ coracao O tesouro do cofre é uma pedra azul do tamanho de um punho. Ela é morna e bate como um coração.
$ rio O rio de Qarim nasce embaixo do templo. Quando você tirou a pedra, ele parou.
$ pocos Farid comprou todos os poços da cidade um mês antes do roubo. Ele sabia o que ia acontecer.
$ traidora Dalila trabalhava para Farid desde o começo. Foi ela quem indicou você.
$ deus Hamun não está morto. O Primeiro Rei o acorrentou há mil anos. O rio que sustenta Qarim é o choro dele.
$ dor Devolver o coração traz o rio de volta e prende Hamun de novo. Soltar Hamun acaba com o rio para sempre.
$ chuva Hamun lembra como se faz chuva. Pode chover uma vez, do tamanho do que ele sentir por vocês.

# inicio taverna FARID
ato: Qarim · Doze dias para o Festival
obj: Ouvir a proposta de Farid.
O homem do outro lado da mesa é cego e está olhando para você. — Dizem que você nunca foi peg{o|a} — fala Farid. — Dizem que é porque planeja tudo, inclusive o que dá errado.
Ele empurra um desenho: um templo em forma de pirâmide no meio de uma cidade de barro, com um rio saindo por baixo. — O Cofre do Deus Morto. Ninguém o abre há mil anos. Dentro há **uma** coisa. Eu quero essa coisa. O resto, o ouro, as joias, fica com vocês. São umas dez mil moedas para cada um.
— O que é a coisa? — você pergunta. — Uma pedra — ele responde. — Tem valor sentimental.
Um corvo pousa no ombro dele. Também não tem olhos.
> "Por que não rouba você mesmo?" => i_porque
> "Dez mil adiantado e eu nem pergunto." => i_adianta ;; nota=+120 moedas
> "Quem mais sabe disso?" => i_quem
> Aceitar => i_aceita

# i_porque taverna FARID
— Porque eu sou muito conhecido — ele diz. — Sou um homem de negócios. Compro coisas. Tenho comprado muito, ultimamente. — Sorri. — Imóveis.
> Aceitar => i_aceita ;; fx=f.imoveis=1

# i_adianta taverna FARID
fx: G(120)
Ele ri e põe na mesa cento e vinte. — Pela falta de curiosidade — diz. — É a qualidade mais rara do mercado.
> Aceitar => i_aceita

# i_quem taverna FARID
— Você, eu e a pessoa que me indicou o seu nome — responde Farid. — Ela disse que você é {o melhor|a melhor}. Disse também que tem um defeito. — Que defeito? — O corvo inclina a cabeça. — Você volta para buscar os outros.
> Aceitar => i_aceita ;; fx=f.indicou=1

# i_aceita vila img=mercado
Você caminha por Qarim no fim da tarde. São trinta mil pessoas e um rio. O rio passa no meio de tudo: das hortas, das lavadeiras, dos meninos que pulam da ponte. As pessoas tocam na água e depois na testa, sem perceber que fazem isso.
Uma aguadeira de véu colorido enche um copo e o estende. — De graça — ela diz. — Água aqui é de graça. Hamun, o nosso deus, morreu para isso. — Chama-se Amira. O filho dela está dentro do rio até a cintura, tentando pegar um peixe com um chapéu.
Você bebe. É a melhor água da sua vida.
> "Como foi que o deus morreu?" => i_lenda
> Agradecer e ir montar a equipe => equipe

# i_lenda vila AMIRA img=mercado
fx: f.lenda=1
— De amor — conta Amira. — Ele viu o povo com sede e chorou tanto que o coração parou. O choro virou o rio. O Primeiro Rei guardou o coração no templo, com todas as honras. — O menino pegou o peixe, olhou bem para ele e o soltou. — É o que a gente conta. Deve ter sido mais feio. Quase sempre foi.
> Ir montar a equipe => equipe

# equipe taverna DALILA loja
ato: Qarim · A equipe
obj: Escolher três pessoas para o golpe.
sempre: f.eq=f.eq||[]
?!volta? Dalila já está no seu quarto, sentada na janela, com um vestido verde e uma laranja. Vocês trabalharam juntos sete vezes. Dormiram juntos duas. Nunca falaram sobre isso. — Eu já estou dentro — ela informa. — Agora faltam três. Fiz uma lista. São os cinco piores profissionais que eu conheço. Todos ótimos.
?volta&&A.n(e)<3? Faltam **<<3-A.n(e)>>**. Dalila descasca outra laranja.
?A.n(e)>=3? — Pronto — diz Dalila. — Uma equipe. Nenhum deles se suporta. Vai ser lindo.
> Goro, que quebra coisas => e_goro ;; uma ;; se=A.n(e)<3
> Sete-Dedos, que abre coisas => e_sete ;; uma ;; se=A.n(e)<3
> Nuri, que fala com a areia => e_nuri ;; uma ;; se=A.n(e)<3
> Vaga-lume, que sobe em coisas => e_tom ;; uma ;; se=A.n(e)<3
> Ir sem mais ninguém: menos gente, mais dinheiro => plano ;; se=A.n(e)<3&&volta
> Reunir todos e planejar => plano ;; se=A.n(e)>=3

# e_goro porto GORO
Goro tem dois metros e está carregando sacos no cais. Tem uma cabra embaixo do braço. — O nome dela é Princesa — ele diz. — Ela vem junto ou eu não vou.
Você explica o golpe. Ele ouve com atenção e faz uma pergunta só: — Alguém vai se machucar? — O ideal é que não — você responde. Goro pensa. — Eu já machuquei muita gente — ele diz. — Era o meu trabalho. Agora eu carrego saco. Durmo melhor. Mas saco não paga a escola da minha menina.
> "A cabra pode vir." => equipe ;; fx=A.chama(e,'goro');f.cabra=1
> "Sem cabra." => equipe ;; fx=A.chama(e,'goro')
> Deixá-lo com os sacos dele => equipe ;; fx=K('Você deixou Goro na vida tranquila dele.',1)

# e_sete vila SETE img=beco
Sete-Dedos já teve dez. Cada dedo que falta é uma fechadura que ele subestimou. Está abrindo e fechando o mesmo cadeado, com os olhos fechados. — O Cofre do Deus Morto — ele repete, e o cadeado cai da mão dele. — Meu pai tentou. Meu avô também. Sabe o que está escrito na porta? *"Não é para vocês que está trancado."* — Ele ri. — A gente sempre achou que fosse ameaça.
> "Quer descobrir o que é?" => equipe ;; fx=A.chama(e,'sete')
> "Você ainda consegue, com sete?" => equipe ;; fx=A.chama(e,'sete');f.provocou=1
> Procurar outra pessoa => equipe

# e_nuri deserto NURI
Nuri mora numa duna e tem tatuagens de ouro que mudam de lugar. — A areia não gosta de você — ela diz, em vez de bom dia. Põe o ouvido no chão. — Ela diz que você vai fazer uma coisa e depois vai querer desfazer. — Franze a testa. — Diz também que é para eu ir. Que estranho. **Ela está com sede.** A areia nunca está com sede.
> "Isso é um sim?" => equipe ;; fx=A.chama(e,'nuri');f.nuriAviso=1
> "Prefiro alguém que fale com gente." => equipe

# e_tom telhados TOM
O rapaz que chamam de Vaga-lume tem dezessete anos, cabelo branco e nenhum medo, o que é um defeito. Está de cabeça para baixo, pendurado numa cornija, comendo damascos. — O templo? — ele diz. — Já subi. Três vezes. Só para ver. Lá em cima tem uma abertura do tamanho de um gato. — Mede os próprios ombros. — Um gato grande.
— E o que você quer com dez mil moedas? — Ele pensa pela primeira vez na vida. — Sei lá — responde. — Uma casa sem telhado.
> "Contratado." => equipe ;; fx=A.chama(e,'tom')
> "Você é novo demais." => equipe ;; fx=K('Você achou Vaga-lume novo demais para o serviço.',1)

# plano biblioteca DALILA nivel
ato: Oito dias para o Festival
obj: Planejar o golpe.
sempre: if(!f.pl){ f.pl=1; e.horas=4; f.susp=0; }
O mapa está preso na parede com facas. O templo tem quatro barreiras: a porta dos peregrinos, a sala dos sacerdotes, o poço e o cofre. Na noite do Festival das Lanternas, trinta mil pessoas vão estar na rua olhando para cima. — É a única noite em que ninguém olha para baixo — diz Dalila.
?e.horas>0? Dá tempo para **<<e.horas===1?'mais um preparo':e.horas+' preparos'>>**.
> Subornar o Capitão Rashid, da guarda do templo => pl_rashid ;; uma ;; custa
> Fazer amizade com um sacerdote jovem => pl_sacer ;; uma ;; custa
> Copiar a chave dos peregrinos => pl_chave ;; uma ;; custa
> Estudar as inscrições antigas => pl_livro ;; uma ;; custa
> Ensaiar com a equipe num depósito => pl_ensaio ;; uma ;; custa
> Descobrir o que Farid anda comprando => pl_farid ;; uma ;; custa
> É hoje => golpe1 ;; se=e.horas<=0

# pl_rashid taverna CAP
O capitão tem um bigode magnífico e cinco filhos. Ouve a oferta sem piscar. — O senhor{|a} quer que eu olhe para o outro lado durante uma hora — ele resume. — Por quanto?
> Oitenta moedas => pl_r1 ;; pode=e.h.moedas>=80 ;; fx=e.h.moedas-=80;f.rashid=1
> Falar dos cinco filhos dele, com um certo tom => plano ;; fx=f.rashid=1;f.ameaca=1;K('Você ameaçou os filhos de Rashid.',-4)
> "Eu estava brincando." => plano ;; fx=f.susp=(f.susp||0)+2

# pl_r1 taverna CAP
Ele guarda o dinheiro na bota. — A minha família bebe daquele rio há quarenta gerações — comenta Rashid. — Vocês só vão atrás do ouro, não é? — Só do ouro — você responde. É o que você acha.
> Voltar => plano ;; fx=f.mentiRashid=1

# pl_sacer templo
fx: f.sacer=1
Ele se chama Idris, tem vinte e dois anos e ninguém com quem conversar. Em três tardes, conta tudo: a troca de turno, os sinos, o corredor em que não se pode falar.
— Você sabe o que eu faço de verdade? — ele confessa, no último dia. — Eu fico do lado de fora do cofre e *escuto*. É o meu cargo. Está no livro há mil anos: Ouvinte. — Ele baixa a voz. — **Tem alguém lá dentro que chora.** Contei ao sumo sacerdote. Ele disse que todo Ouvinte ouve. Que é por isso que a gente troca a cada dois anos.
> "Deve ser o vento." => plano ;; fx=f.vento=1;K('Você mentiu para Idris, o Ouvinte.',-1)
> "E o que você acha que é?" => plano ;; fx=f.idris=1

# pl_chave vila img=mercado
Um peregrino gordo, uma chave de bronze, um esbarrão. São onze segundos.
> Fazer você mesm{o|a} => [agi 9 Ladinagem] pl_chok | pl_chno
> Deixar Dalila fazer => pl_chok ;; fx=f.dali=1

# pl_chok vila DALILA img=mercado
fx: f.chave=1
O molde sai perfeito. — Você se lembra da primeira vez? — pergunta Dalila. — Em Tarso. A gente devolveu a carteira porque tinha um desenho de criança dentro. — Lembro. — Eu voltei lá e peguei de novo — ela diz, e ri. Depois não ri. — Nunca lhe contei isso.
> Voltar => plano

# pl_chno vila img=mercado
fx: f.susp=(f.susp||0)+2
Ele sente. Grita. Você atravessa duas barracas e uma galinha. Agora há um desenho do seu queixo num muro.
> Voltar => plano

# pl_livro biblioteca
fx: f.livro=1; P('coracao')
A biblioteca tem um pergaminho que ninguém consulta, porque contradiz a lenda. *"O rei pediu água ao deus, e o deus deu. O rei pediu mais. O deus disse: chega. Então o rei fez uma corrente com o ouro de todos os casamentos e **tirou dele o coração, para que não pudesse ir embora**."*
O resto está raspado. Só há uma linha legível no fim da página: *"Ele ainda bate."*
> Mostrar a Dalila => pl_livro2
> Não contar a ninguém => plano ;; fx=f.calou=1

# pl_livro2 biblioteca DALILA
Ela lê duas vezes. — Lenda — diz depressa. — Todo tesouro tem uma história para assustar ladrão. — Mas passa o resto da noite na janela, olhando para o rio, e não descasca nada.
> Voltar => plano ;; fx=f.daliDuvida=1

# pl_ensaio masmorra DALILA
fx: f.ensaio=1; e.h.fio+=1
Você desenha o templo com giz no chão de um depósito e cronometra. Na primeira vez, morrem todos em quatro minutos. Na décima, saem em nove, com o tesouro, que é um repolho.
?A.tem(e,'goro')&&A.tem(e,'tom')? Goro joga Vaga-lume para o alto como se fosse um chapéu. Os dois adoram. Fazem isso até alguém reclamar do barulho.
?A.tem(e,'sete')&&A.tem(e,'nuri')? Sete-Dedos pergunta a Nuri se a areia sabe onde estão os três dedos dele. Ela escuta com atenção. — Um está feliz — responde.
Na última noite, vocês comem o repolho.
> Voltar => plano

# pl_farid vila AMIRA img=mercado
fx: P('pocos')
Amira, a aguadeira, sabe tudo de todos. — O cego? Comprou o poço da minha tia — ela conta. — Pagou três vezes o que valia. Ela ria sozinha. *Quem compra poço numa cidade com rio?* — Você segue a pergunta de casa em casa. São **quarenta e um poços**. Todos os poços de Qarim, em um mês.
> "Isso não faz sentido nenhum." => pf_dal
> Guardar para si => plano

# pf_dal vila DALILA img=mercado
Você conta a Dalila. Ela está arrumando uma flor no cabelo e continua arrumando, tempo demais. — Homem rico é maluco — responde. — A gente entrega a pedra, pega o dinheiro e nunca mais volta aqui. Combinado? — E, segurando o seu pulso: — **Nunca mais volta aqui.** Prometa.
> "Prometo." => plano ;; fx=f.prometeuD=1
> "Por que você está com medo?" => plano ;; fx=f.daliDuvida=1

# golpe1 vila DALILA nivel img=mercado
ato: A noite das lanternas
obj: Entrar no templo.
fx: DORME(1)
Trinta mil lanternas de papel sobem ao mesmo tempo. A cidade inteira faz *ah*. Ninguém está olhando para baixo.
A porta dos peregrinos tem dois guardas e uma fila de cem pessoas com oferendas.
> Usar a chave copiada, pela lateral => golpe2 ;; se=f.chave
> Rashid olha para o outro lado, como combinado => golpe2 ;; se=f.rashid
> Entrar na fila, vestidos de peregrinos => [int 9 Carismático] golpe2 | g1_ruim
> Deixar que Princesa, a cabra, resolva => g1_cabra ;; se=A.tem(e,'goro')&&f.cabra
> Vaga-lume entra por cima e abre por dentro => g1_tom ;; se=A.tem(e,'tom')
> Derrubar os guardas => golpe2 ;; fx=f.susp=(f.susp||0)+2 ;; luta=L('vila',3,'guardaT:26 guardaT:26 arqDes:20',A.al(e,2))
* sombra ar | Virar parte da noite => golpe2
. As lanternas passam por cima, e as sombras correm todas para o mesmo lado. Vocês correm junto. Um dos guardas sente um vento no pescoço e fecha a gola.

# g1_ruim vila img=mercado
fx: f.susp=(f.susp||0)+2
— De que aldeia? — pergunta o guarda. Você diz um nome. É a aldeia dele.
> Improvisar, depressa => golpe2 ;; luta=L('vila',3,'guardaT:26 guardaT:26',A.al(e,2))
> Dalila desmaia, com um grito horrível => golpe2 ;; fx=f.dali=1

# g1_cabra vila GORO img=mercado
A cabra entra na fila, come a oferenda de um bispo, a barra da túnica de outro e sobe no altar. São necessários onze guardas para persegui-la. Ela está se divertindo muito.
— Ela sempre quis conhecer o templo — diz Goro, comovido, enquanto vocês passam.
> Entrar => golpe2 ;; fx=f.cabraHeroi=1

# g1_tom telhados TOM
Você vê um risco branco subir pela parede lisa, entre as lanternas. Some lá em cima. Passa um minuto, dois. **Passa tempo demais.** Então a porta lateral se abre, e Vaga-lume está do outro lado, com um corte na testa e um pássaro no ombro.
— Tinha um ninho — ele explica. — Tive que dar a volta.
> Entrar => golpe2

# golpe2 templo
ato: Dentro do templo
obj: Passar pela sala dos sacerdotes.
A sala é comprida, com trinta colunas, e nela não se pode fazer barulho. É o corredor do silêncio. Ao longo das paredes há sacerdotes sentados, enfaixados da cabeça aos pés, com as mãos nos joelhos. Parecem estátuas. São tão antigos quanto o templo. **Um deles vira a cabeça.**
?f.sacer? Idris, o Ouvinte, contou: só se movem se ouvirem uma voz.
> Atravessar descalços => [agi 9+(f.sacer?-2:0)-(f.ensaio?1:0) Furtividade] golpe3 | g2_acorda
> Nuri cobre o chão de areia, para abafar os passos => g2_nuri ;; se=A.tem(e,'nuri')
> Rezar em voz alta, como quem tem direito => [int 10+(f.livro?-2:0) Carismático] g2_reza | g2_acorda
> Correr => g2_acorda

# g2_nuri templo NURI
A areia entra por baixo das portas e se espalha como leite. Vocês atravessam sem som nenhum.
No meio do caminho, Nuri para. Há lágrimas de ouro descendo pelas tatuagens dela. Não fala até estar do outro lado. — Eles não estão guardando o cofre — ela sussurra. — **Estão pedindo desculpas.** Há mil anos.
> Continuar => golpe3 ;; fx=f.nuriOuviu=1

# g2_reza templo
Você diz a única linha do pergaminho que faz sentido dizer: — *Ele ainda bate.*
Trinta cabeças se inclinam ao mesmo tempo. Um deles, o mais próximo, ergue a mão enfaixada e aponta o caminho.
> Continuar => golpe3 ;; fx=K('Os sacerdotes antigos deixaram você passar.',1)

# g2_acorda templo
Alguém espirra. São trinta colunas de eco. Quando o som acaba, três dos sentados estão de pé.
> Lutar em silêncio => golpe3 ;; fx=f.susp=(f.susp||0)+1 ;; luta=L('templo',4,'mumia:32 mumia:30 '+(A.n(e)>1?'mumia:30':''),A.al(e,2))

# golpe3 piramide
ato: O poço
obj: Descer.
O poço tem quarenta metros, e no fundo corre água. É dali que nasce o rio. As paredes são lisas. Há uma corda velha, que ninguém deve usar, e uma escada de pregos, que ninguém consegue.
O som que sobe não é de água correndo. Parece, mas não é. **Tem pausas.** Como quem toma fôlego.
> Goro desce todos no braço, um por um => g3_ok ;; se=A.tem(e,'goro')
> Vaga-lume prende um gancho e brinca de balanço => g3_ok ;; se=A.tem(e,'tom')
> Descer pelos pregos => [agi 10 Acrobacia] g3_ok | g3_cai
> Pular na água => [for 9 Forte] g3_ok | g3_cai

# g3_cai piramide DALILA
fx: DOR(10)
Você escorrega nos últimos dez metros. *(Você perde 10 de vida.)* A mão de Dalila agarra a sua no ar. Ela está pendurada por um braço só, e alguma coisa no ombro dela estala.
— Eu devia soltar você — ela diz, entre os dentes. Não parece uma piada.
> "Mas não vai." => g3_ok ;; fx=f.dali=(f.dali||0)+2

# g3_ok piramide
A água bate nos joelhos. É morna e **salgada**. Ninguém tinha contado que era salgada ali. Só fica doce depois de atravessar um quilômetro de pedra.
No fim da galeria há uma porta redonda, sem maçaneta, com uma frase gravada em cima: *Não é para vocês que está trancado.*
> Chegar perto => golpe4

# golpe4 piramide
ato: O cofre
obj: Abrir o Cofre do Deus Morto.
Você encosta a mão. A porta está quente. As trancas ficam **do lado de fora**. São doze, enormes, e nenhuma delas serve para impedir alguém de entrar.
> Sete-Dedos resolve => g4_sete ;; se=A.tem(e,'sete')
> Abrir as doze, com paciência => [agi 9 Ladinagem,Genialidade] g4_abre | g4_alarme
> Goro arranca a porta => g4_abre ;; se=A.tem(e,'goro') ;; fx=f.susp=(f.susp||0)+2
> "E se a gente fosse embora?" => g4_para
* ladino genio | Ler a porta antes de abrir => g4_abre ;; fx=f.leuPorta=1;P('coracao')
. As trancas contam uma história, se você as lê na ordem. Um rei. Um copo. Um copo maior. Uma mão estendida. Uma corrente.
. A décima segunda está em branco. Alguém deixou espaço para o fim.

# g4_sete piramide SETE
Ele encosta a testa na porta, fecha os olhos e ouve. As trancas se abrem uma por uma, como se estivessem com vontade. — Meu avô ficou aqui, sabe? — ele diz. — Neste mesmo lugar. Desistiu na décima. Contava que alguém, lá dentro, tinha *pedido por favor*. A gente achava que ele estava bêbado.
A décima segunda faz *clique*. Sete-Dedos olha para as mãos. Continuam com sete.
> Abrir => g4_abre

# g4_alarme piramide
Onze se abrem. A décima segunda arranca a ponta da sua luva e toca um sino, muito longe, lá em cima.
fx: f.susp=(f.susp||0)+3
> Abrir depressa => g4_abre

# g4_para piramide DALILA
Todos olham para você. É a frase que cada um deles estava esperando que outro dissesse.
Dalila é a única que não olha. — Agora não dá mais — ela responde, com a mão já na tranca. — **Agora não dá mais.** — Não é para você que ela está falando.
> Abrir => g4_abre ;; fx=f.daliDuvida=1

# g4_abre piramide virada
fx: P('coracao')
Há ouro. Montanhas de ouro, empurradas para os cantos com descuido, como se alguém tivesse precisado de espaço. No centro há um pedestal, e nele está a pedra azul, do tamanho de um punho, presa por correntes finas feitas de **centenas de alianças de casamento**.
Ela é morna. E bate. Bate devagar, como o coração de alguém que dorme mal.
O som de água vem de todo lado.
> Cortar as correntes e pegar a pedra => g5
> Encher os sacos de ouro primeiro => g5 ;; nota=+300 moedas ;; fx=G(300);f.ouro=1
> Encostar o ouvido nela => g4_ouve

# g4_ouve piramide HAMUN
*Você não é o que escuta*, diz uma voz. Não vem da pedra. Vem do próprio osso do seu crânio. *Você é novo. Veio me levar embora?* Há tanta esperança naquela pergunta que você dá um passo para trás.
— O que foi? — pergunta Dalila. — Nada — você responde.
fx: f.ouviu=1
> "Vim." => g5 ;; fx=f.disseVim=1
> Pegar a pedra sem responder => g5

# g5 piramide
As alianças se partem uma por uma, com um som de copo. Quando a última cai, a pedra fica leve na sua mão. **A água para.**
Não diminui. Para. O silêncio é tão grande que vocês ouvem as lanternas, lá fora, a quarenta metros de altura, queimando papel.
Então a parede do fundo se abre, e alguém muito alto, com uma máscara de ouro e um cetro, sai de dentro dela. — *Quem* — pergunta o Primeiro Rei — *está com a minha água?*
> Fugir com a pedra => [agi 10-(f.ensaio?2:0) Acrobacia] g6 | g5_luta
> Lutar => g6 ;; fx=f.reiCaiu=1 ;; luta=L('piramide',5,'farao:'+[72,86,96,106][Math.min(2,A.n(e))],A.al(e,2))
> Oferecer o ouro de volta => g5_luta

# g5_luta piramide REI
— *O ouro é o embrulho* — ele diz.
> Lutar => g6 ;; fx=f.reiCaiu=1 ;; luta=L('piramide',5,'farao:'+[72,86,96,106][Math.min(2,A.n(e))],A.al(e,2))

# g6 telhados DALILA nivel
ato: Quatro da manhã
obj: Comemorar.
fx: DORME(1); f.susp=f.susp||0
Deu certo. Vocês estão num telhado, com o ouro em sacos, uma pedra embrulhada numa meia e uma garrafa. **Deu certo.** Nove minutos e quarenta segundos.
?A.tem(e,'goro')? Goro chora, porque chora quando bebe. A cabra dorme no colo dele.
?A.tem(e,'sete')? Sete-Dedos conta a história da porta três vezes, e em cada uma há mais trancas.
?A.tem(e,'nuri')? Nuri não bebe. Está com a mão espalmada na telha, preocupada, como quem procura um pulso.
?A.tem(e,'tom')? Vaga-lume descobriu que, com dez mil moedas, dá para comprar *todos* os damascos.
Dalila encosta a cabeça no seu ombro. — Vamos embora agora — ela pede. — Esta noite. Só nós dois. Não precisa nem entregar a pedra. — Ela nunca tinha pedido nada.
> "De manhã. Eu nunca deixei uma entrega pela metade." => manha
> "Vamos." => g6_foge ;; fx=f.dali=(f.dali||0)+2
> "O que você não está me contando?" => g6_conta

# g6_foge estrada DALILA
Vocês chegam ao portão norte antes do sol. Dalila anda depressa e não olha para trás. **Você olha.** É o seu defeito.
Atrás de vocês, em Qarim, uma mulher grita. Depois outra. Não é grito de susto. É um grito de pergunta.
> Continuar andando => fim_praia ;; nota=Final ;; fx=K('Você ouviu a cidade gritar e continuou andando.',-6)
> Voltar para ver => manha ;; fx=f.voltou=1

# g6_conta telhados DALILA
— Nada — ela responde. Dalila mente melhor do que qualquer pessoa que você conhece. É a primeira vez que você a vê fazer isso mal.
> Dormir => manha ;; fx=f.daliDuvida=1

# manha vila AMIRA nivel virada img=mercado
ato: Primeiro dia sem água
obj: Entender o que aconteceu.
fx: f.seca=1; P('rio')
O rio não está lá.
Há um caminho de barro rachado no meio da cidade, com peixes pulando. As pessoas estão paradas nas margens, com os baldes na mão, esperando que alguém explique. Um menino está de joelhos no lodo, enchendo um chapéu com as mãos, para salvar um peixe. É o filho de Amira.
— Foi o deus — diz um velho. — Ele foi embora. O que foi que a gente fez?
Os sinos do templo tocam. A pedra, dentro da meia, no seu casaco, bate um pouco mais forte.
> Ajudar o menino com o peixe => mn_peixe
> Procurar a equipe => mn_eq
> Ir direto a Farid => mn_farid

# mn_peixe vila AMIRA img=mercado
— Ele só precisa de um pouquinho — explica o menino, Karim. O chapéu vaza. Vocês correm até o poço mais próximo. Há uma corrente nova na tampa e um homem armado ao lado. — **Dez moedas o balde** — diz o homem.
Amira ri, porque acha que é brincadeira.
> Pagar => mn_eq ;; nota=−10 moedas ;; pode=e.h.moedas>=10 ;; fx=e.h.moedas-=10;f.peixe=1;P('pocos');K('Você pagou dez moedas para salvar um peixe.',2)
> Arrancar a corrente => mn_eq ;; fx=f.peixe=1;P('pocos');DOR(6);K('Você brigou por um balde de água para uma criança.',2)
> Afastar-se => mn_eq ;; fx=P('pocos')

# mn_eq taverna
?A.n(e)>0? Metade da sua equipe está no esconderijo. Ninguém contou o ouro. O barril de água no canto está pela metade, e todos olham para ele.
?A.n(e)===0? O esconderijo está vazio. O ouro continua nos sacos. O barril de água no canto está pela metade, e é para ele que você olha.
?A.tem(e,'goro')? — A minha menina mora aqui — diz Goro. É a primeira frase dele do dia.
?A.tem(e,'nuri')? — Eu avisei — fala Nuri, sem prazer. — A areia avisou.
?A.tem(e,'sete')? — *Não é para vocês que está trancado* — murmura Sete-Dedos. — Não era para a gente não entrar. Era para ele não *sair*.
?A.tem(e,'tom')? — A gente devolve — diz Vaga-lume, como se fosse óbvio. — Não é? A gente devolve.
Você põe a mão no casaco. A meia está vazia. **Dalila não está ali.**
> Correr até Farid => mn_farid ;; fx=P('traidora');f.levou=1

# mn_farid salao FARID
fx: P('traidora','pocos')
Farid está numa varanda, com um copo de água na mão. Bebe um gole, devagar, e joga o resto no vaso de uma planta.
?!f.levou? A pedra já não está no seu casaco. Você só percebe quando a vê: está em cima da mesa dele. Ao lado, de vestido verde, sem olhar para você, está Dalila.
?f.levou? A pedra está em cima da mesa. Ao lado, de vestido verde, sem olhar para você, está Dalila.
— Comprei quarenta e um poços por uma mixaria — diz ele. — Hoje cada balde vale dez. Amanhã, trinta. Depois de amanhã, eles me dão as casas. — Os olhos brancos estão na sua direção. — Eu não quero água. Quero uma *cidade*. Foi ela que me falou de você, aliás. Há um mês. Disse que você era a única pessoa capaz.
Dalila está muito pálida. — <<v.g6_foge?'Você prometeu que ia embora':'Eu pedi para a gente ir embora'>> — ela diz a você.
> "Quanto ele lhe pagou?" => ff_paga
> Avançar para a pedra => ff_luta
> "Eu quero a minha parte dos poços." => ff_socio ;; nota=Ficar do lado de quem tem água

# ff_paga salao DALILA
— Ele não me pagou — ela responde. — Ele me *comprou*. Faz seis anos. Lembra de Tarso, do nosso primeiro trabalho, da carteira que a gente devolveu? Eu fiquei devendo a ele, e a dívida não era da carteira. — A voz dela é um fio. — Eu achei que era só uma pedra. Juro. Eu só entendi lá embaixo, com a mão na tranca. E aí já...
— E aí já não dava mais — completa Farid. — É assim com todo mundo. — E estala os dedos.
> Lutar para sair => ff_luta ;; fx=f.daliPerg=1

# ff_socio salao FARID
Ele ri com gosto. — Finalmente — diz. — Um por cento. Os poços do sul. — Dalila olha para você, e alguma coisa apaga no rosto dela, a última.
> Apertar a mão dele => fim_poco ;; nota=Final ;; fx=G(400);K('Você virou sócio de quem vendia água a uma cidade com sede.',-11)
> Usar a mão estendida para puxá-lo por cima da mesa => ff_luta ;; fx=K('Você fingiu aceitar.',2)

# ff_luta salao
Os corvos cegos caem todos de uma vez do teto. Os homens dele fecham a porta.
> Lutar => ff_fim ;; luta=L('salao',5,'jagunco:30 jagunco:30 arqDes:22:Atirador',A.al(e,2))

# ff_fim salao DALILA
Quando a última pena baixa, Farid não está mais lá. Nem a pedra. Pela janela, você vê uma caravana saindo pelo portão sul: vinte camelos e uma caixa de chumbo.
Dalila está sentada no chão, com a mão na barriga. Ficou na frente de uma lâmina que era para você. — Ele vai para as Ruínas do Sal — ela diz. — Tem um navio. Se a pedra atravessar o mar, acabou. — Tosse. — Não me olhe assim. <<v.g6_foge?'Eu disse para você não voltar.':'Eu pedi para a gente ir embora.'>>
> Carregá-la e levá-la a um médico => sede1 ;; fx=f.daliViva=1;f.dali=(f.dali||0)+1;K('Você carregou quem traiu você.',3)
> Dar a ela a sua última poção => sede1 ;; se=(e.h.po['Poção de Cura']||0)>0 ;; fx=e.h.po['Poção de Cura']--;if(!e.h.po['Poção de Cura'])delete e.h.po['Poção de Cura'];f.daliViva=2;K('Você gastou uma poção com Dalila.',3)
> Deixá-la ali => sede1 ;; fx=f.daliViva=0;K('Você deixou Dalila sangrando no chão.',-3)
* cura | Fechar a ferida dela => sede1 ;; fx=f.daliViva=2;K('Você curou Dalila depois da traição.',4)
. Você põe a mão em cima da mão dela. A ferida se fecha como uma boca que desiste de falar.
. — Eu ia preferir que você gritasse — diz Dalila.

# sede1 vila AMIRA loja img=mercado
ato: Segundo dia sem água
obj: Ajudar a cidade e preparar a perseguição.
fx: f.seca=2; DORME(1)
sempre: if(!f.s1){ f.s1=1; e.horas=3; }
Trinta mil pessoas com sede não gritam. Ficam sentadas na sombra, economizando. As lavadeiras olham para as bacias. Os meninos não pulam mais da ponte. O balde custa trinta moedas, depois quarenta. À tarde, um homem troca a casa por seis.
Você tem um dia até a sua montaria ficar pronta.
?e.horas>0? Dá para fazer **<<e.horas===1?'mais uma coisa':e.horas+' coisas'>>**.
> Atacar um poço de Farid e abri-lo para todos => sd_poco ;; uma ;; custa
> Contar a verdade a Idris, o sacerdote que vigiava o cofre => sd_idris ;; uma ;; custa
> Falar com a equipe, um por um => sd_eq ;; uma ;; custa
> Sentar-se com Amira e o filho => sd_amira ;; uma ;; custa
> Entregar-se ao Capitão Rashid, da guarda do templo => sd_rashid ;; uma ;; custa
> Vender o seu ouro em troca de água para uma rua inteira => sd_ouro ;; uma ;; custa ;; nota=−200 moedas ;; se=e.h.moedas>=200
> Partir atrás da caravana => deserto1 ;; se=e.horas<=0

# sd_poco vila GORO img=beco
Há três homens e uma corrente. Atrás de você há uma rua inteira com baldes, em silêncio.
> Lutar => sd_poco2 ;; luta=L('vila',6,'jagunco:30 jagunco:28 arqDes:22:Atirador',A.al(e,2))
> Oferecer água aos três homens também => [int 9 Carismático] sd_poco3 | sd_poco2b

# sd_poco2b vila img=beco
Eles riem. Têm cantis cheios.
> Lutar => sd_poco2 ;; luta=L('vila',6,'jagunco:30 jagunco:28 arqDes:22:Atirador',A.al(e,2))

# sd_poco2 vila AMIRA img=beco
fx: f.pocoAberto=1; K('Você abriu um poço para o povo.',4)
A corrente cai. Ninguém corre. Uma velha organiza a fila. — Primeiro quem amamenta — ela diz, e ninguém discute. Dá um copo para cada um. **Um dos homens que você derrubou está na fila.** Ninguém o tira dali.
> Voltar => sede1

# sd_poco3 vila AMIRA img=beco
fx: f.pocoAberto=1; K('Você convenceu os guardas do poço a abri-lo.',5)
— A sua mãe mora nesta rua? — você pergunta ao mais novo. Ele olha para a fila. A mãe dele está na fila. Não tinha vindo reclamar. Tinha trazido o dinheiro, contado, num lenço.
O rapaz abre a corrente com a própria chave.
> Voltar => sede1

# sd_idris templo
fx: f.idris=2; P('deus'); K('Você contou a verdade ao Ouvinte.',2)
Idris está sentado diante da porta aberta do cofre, com a cabeça encostada na pedra. — Parou — ele diz. — Não chora mais. — Você conta tudo. Ele não fica bravo. Fica **aliviado**, e isso o horroriza.
— Eu li o livro proibido — confessa o rapaz. — <<v.pl_sacer?'Todo Ouvinte lê.':'Meu cargo é escutar do lado de fora do cofre. Chamam de Ouvinte. Todo Ouvinte acaba lendo.'>> Ele não morreu de amor. O rei arrancou o coração dele e o prendeu aqui, para doer sempre. O rio é o choro. **A gente bebe isso. A gente batiza os filhos nisso.** — Ele enxuga o rosto. — Eu escutei aquilo durante dois anos e depois ia almoçar.
> "Se eu trouxer de volta, ele volta a chorar." => id_volta
> "E o que ele quer?" => id_quer

# id_volta templo
fx: P('dor')
— Volta — concorda Idris. — E trinta mil pessoas vivem. — Olha para as próprias mãos. — Eu queria muito que alguém me dissesse que essa conta é fácil.
> Voltar => sede1

# id_quer templo
— Ninguém nunca perguntou — responde o Ouvinte, devagar. — Em mil anos. Eu só *escutava*. Está no nome do cargo. — Ele se levanta, trêmulo. — Quando você o encontrar, pergunte. Por favor. Pergunte por mim.
fx: P('dor'); f.pedidoIdris=1
> Voltar => sede1

# sd_eq taverna
fx: f.uniu=1; K('Você contou à equipe tudo o que sabia, e deixou cada um escolher.',2)
Você não ordena nada. Diz: — Fui eu que montei isso. Quem quiser o ouro e a estrada, vá, e eu não vou achar ruim.
?A.tem(e,'goro')? Goro amarra a cimitarra nas costas. — Minha menina perguntou se eu sou bandido — ele diz. — Eu disse que hoje à noite eu respondia.
?A.tem(e,'nuri')? Nuri já está do lado de fora, conversando com a duna.
?A.tem(e,'sete')? — Eu abri — diz Sete-Dedos. — Eu fecho. — E, pensando melhor: — Ou não fecho. Mas quero estar lá.
?A.tem(e,'tom')? Vaga-lume empurra o saco de ouro com o pé. — Não dá para beber — comenta, espantado, como quem acaba de descobrir um defeito de fabricação.
> Voltar => sede1

# sd_amira vila AMIRA img=mercado
fx: f.amira=1
O menino está deitado com um pano úmido na testa. ?? Amira tem os lábios rachados. — Eu dava água de graça — ela diz. — Vinte anos. Achava que a gente merecia. — Ela ri sem som. — Hoje me ofereceram um balde pelo meu cabelo.
Você podia não dizer nada. Ela nunca saberia.
> "Fui eu." => am_diz ;; fx=K('Você confessou a Amira.',4)
> Deixar todo o seu cantil e sair => sede1 ;; fx=f.cantil=1;K('Você deu o seu cantil ao filho de Amira.',2)

# am_diz vila AMIRA img=mercado
Ela não grita. Olha para você como quem tenta lembrar de onde conhece aquele rosto. — Eu lhe dei um copo de água — diz.
Karim abre os olhos. — O peixe está bem? — ele pergunta. — Está — responde a mãe, sem tirar os olhos de você. — Está num pote. {Este moço|Esta moça} vai buscar o rio para ele. — E depois, só para você, com os dentes: — **Não vai?**
> "Vou." => sede1 ;; fx=f.jurou=1

# sd_rashid masmorra CAP img=prisao
Rashid ouve a confissão de pé. Lá fora, os cinco filhos dele estão sentados no degrau, muito quietos. — "Só o ouro" — ele repete.
A mão está no cabo da espada. — Eu devia prender você — diz o capitão. — E depois? Você morre de sede na cela, e eu, do lado de fora. — Ele tira a farda e a dobra. — Tenho quarenta homens e sessenta camelos. **Conhece as Ruínas do Sal?**
fx: f.rashidVai=1; K('Você confessou o roubo ao Capitão Rashid.',3)
> Voltar => sede1

# sd_ouro vila AMIRA img=mercado
fx: e.h.moedas=Math.max(0,e.h.moedas-200); f.rua=1; K('Você trocou o seu ouro por água para uma rua inteira.',4)
São seis baldes. Seis. Você os carrega de porta em porta. No fim, sobram três dedos de água, e você os divide com um cachorro.
> Voltar => sede1

# deserto1 deserto nivel virada
ato: Quarto dia · O mar de sal
obj: Alcançar a caravana de Farid.
fx: f.seca=4; DORME(.2)
Uma pessoa aguenta três dias. Você faz essa conta a cada passo.
?A.com(e,'nuri')? Nuri vai na frente, e as dunas saem do caminho, contrariadas.
?f.rashidVai? Atrás de vocês vêm Rashid e quarenta guardas sem farda. Um deles canta baixinho, até a garganta falhar.
?f.daliViva===2? Dalila veio. Ninguém a convidou. Cavalga sozinha, cem passos atrás, segurando o lado do corpo.
Ao meio-dia, a areia se mexe. Não é vento.
> Parar e ficar imóvel => [int 9 Sentidos Aguçados,Mente de Ferro] ds_passa | ds_escorp
> Lutar => ds_noite ;; luta=L('deserto',7,'escorp:44 '+(A.al(e,2)||f.rashidVai?'escorp:36':''),A.al(e,2)||'')
* terra | Mandar a duna fechar por cima deles => ds_noite
. A duna obedece e se dobra. Por um instante você sente todo o peso dela, cada grão, e a sede enorme que há embaixo. Dura um segundo. Você vai lembrar disso.

# ds_escorp deserto
Um dos camelos espirra.
> Lutar => ds_noite ;; luta=L('deserto',7,'escorp:44 '+(A.al(e,2)?'escorp:36':''),A.al(e,2)||'')

# ds_passa deserto
Carapaças do tamanho de carroças passam por baixo dos seus pés, uma atrás da outra, durante um quarto de hora. **Estão indo embora.** Até elas sabem.
> Continuar => ds_noite

# ds_noite deserto DALILA
ato: Quarta noite · O acampamento
obj: Decidir o que fazer com Dalila.
?f.daliViva===2? Ela se senta na beira da luz da fogueira, longe o bastante para não atrapalhar. — Eu posso entrar no acampamento dele — diz Dalila. — Ele ainda acha que é meu dono. Abro a caixa de chumbo por dentro.
?f.daliViva===1? Você encontra Dalila na beira do acampamento. Veio sozinha, de camelo, com pontos abertos. — O médico era ruim — ela explica. — Eu posso entrar no acampamento dele. Ele ainda acha que é meu dono. Abro a caixa de chumbo por dentro.
?!f.daliViva? Não há Dalila. Há o lugar dela na fogueira, e todos se sentam de um jeito que o deixa vazio. Só mais tarde alguém percebe um vulto verde na linha do horizonte, seguindo as marcas da caravana. Vai a pé.
> "Por que eu acreditaria em você?" => dl_porque ;; se=f.daliViva
> "Vá. E volte." => assalto2 ;; se=f.daliViva ;; fx=f.daliVai=1;K('Você confiou em Dalila de novo.',3)
> "Você fica amarrada." => assalto2 ;; se=f.daliViva ;; fx=f.daliPresa=1
> Levantar acampamento antes do amanhecer => assalto2 ;; se=!f.daliViva

# dl_porque deserto DALILA
— Não acredite — ela responde. — Eu também não acreditaria. — Mexe no fogo com um graveto. — Eu passei seis anos achando que era livre porque ele nunca puxava a corda. — O graveto pega fogo. — Quando eu disse o seu nome para ele, pensei: *se alguém consegue fazer isso, é quem volta.* Acho que eu queria que você estragasse tudo.
> "Vá. E volte." => assalto2 ;; fx=f.daliVai=1;f.dali=(f.dali||0)+1;K('Você confiou em Dalila de novo.',3)
> "Você fica amarrada." => assalto2 ;; fx=f.daliPresa=1

# assalto2 cemiterio img=ruinas
ato: Quinto dia · As Ruínas do Sal
obj: Roubar a pedra de volta.
fx: f.seca=5
É engraçado. É o mesmo plano, só que ao contrário. Há uma porta, há guardas, há um cofre. Do outro lado das ruínas brilha o mar, que é a maior quantidade de água do mundo e não serve para nada. Um navio espera, com as velas soltas.
?f.daliVai? Um pano verde está amarrado numa coluna. É o sinal.
> Entrar pelo caminho do pano verde => a2_dali ;; se=f.daliVai
> Mandar Rashid atacar de frente e entrar por trás => a2_rashid ;; se=f.rashidVai
> Fazer do jeito antigo: descalço, no escuro, em nove minutos => [agi 9-(f.ensaio?2:0) Furtividade,Ladinagem] a2_dentro | a2_luta
> Entrar gritando => a2_luta

# a2_dali cemiterio DALILA img=ruinas
A caixa de chumbo está aberta. Dalila está ajoelhada ao lado dela, com a pedra nas mãos. Está chorando e não parece ter percebido. — Ela falou comigo — diz. — Perguntou se eu também estava presa.
Ela lhe entrega a pedra. Fica com os dedos nela um pouco mais do que precisava. Então todos os corvos do mundo levantam voo ao mesmo tempo.
> Virar-se => farid2 ;; fx=f.pedra=1

# a2_rashid cemiterio CAP img=ruinas
Os quarenta guardas não gritam nome de deus nem de rei. Gritam os nomes dos filhos. São muitos nomes. Farid vira os olhos brancos para o barulho, e você passa por trás dele como sempre passou por trás de todos.
> Abrir a caixa => farid2 ;; fx=f.pedra=1;f.distraiu=1

# a2_dentro cemiterio img=ruinas
Nove minutos e dez. É o seu recorde. A caixa de chumbo pesa como uma culpa. Você já está com a mão na tranca quando alguém bate palmas, devagar, no escuro.
> Virar-se => farid2 ;; fx=f.pedra=1

# a2_luta cemiterio img=ruinas
Eles são muitos e beberam água hoje.
> Lutar => farid2 ;; luta=L('cemiterio',7,'jagunco:30 jagunco:30 arqDes:22:Atirador',A.al(e,2))

# farid2 deserto FARID
ato: As Ruínas do Sal · A beira do mar
obj: Acabar com isso.
— Você voltou — diz Farid, sem surpresa. — Ela me avisou do defeito. — O corvo no ombro dele abre o bico, e o que sai é areia. — Eu fiquei cego nesta cidade, sabia? Sete anos, febre, não havia dinheiro para o médico. A água era de graça. **Tudo o mais custava.** Eu quis cobrar pela única coisa que eles achavam que era deles.
Ele estende a mão, e a sua língua seca na boca.
?f.daliVai||f.daliViva===2? — Farid — diz Dalila, atrás de você. — Eu me demito.
> Lutar => fa_fim | fim_duna ;; luta=L('deserto',7,'farid:'+(A.al(e,1)||f.daliVai?112:88)+(f.distraiu?'':' jagunco:24'),((f.daliVai?'dalilaA ':'')+A.al(e,f.daliVai?1:2)))

# fa_fim deserto FARID
Ele cai de joelhos na linha da maré. A água salgada chega até as mãos dele e recua. — Está molhado — diz Farid, com espanto. — Quanto custa? — E não fala mais.
A pedra está no seu bolso, quente como febre. Trinta mil pessoas, cinco dias. O navio ainda está ali, de velas soltas.
> Voltar para Qarim sem parar => volta
> Entrar no navio com a pedra => fim_mar ;; nota=Final ;; fx=K('Você embarcou com o coração do rio.',-12)
> Encostar a pedra no ouvido => fa_ouve

# fa_ouve deserto HAMUN
fx: P('deus','dor'); f.ouviu=2
*Você cheira a mar*, diz a voz. *Eu conheci o mar. Éramos parentes.* É uma voz muito velha, com modos de criança. *Você está me levando para o outro lado?*
— Estou levando você de volta — você responde. A pedra fica em silêncio. Depois de muito tempo, bate uma vez. *Ah*, diz Hamun. *Está bem.* E é esse *está bem* que você não vai conseguir esquecer.
> Voltar para Qarim => volta ;; fx=f.conversou=1

# volta deserto nivel virada
ato: Quinta noite · O caminho de volta
obj: Chegar a tempo.
fx: DORME(.2); P('deus','dor')
Vocês correm. Os camelos correm até um cair, e depois outro. A pedra brilha no escuro, dentro da meia, e dá para ver os seus dedos através da luz.
Ela fala agora. Não para de falar. Faz mil anos que ninguém respondia. Conta como era chover. Conta de um rei que tinha sede e era seu amigo. *No começo ele agradecia*, diz Hamun.
> "O que você quer?" => vo_quer ;; fx=f.perguntou=1;K('Você perguntou a um deus o que ele queria.',3)
> "Eu sinto muito." => vo_sinto
> Tapar os ouvidos e correr => final0

# vo_sinto deserto HAMUN
*Por quê?*, ele pergunta, com curiosidade verdadeira. *Você nem estava lá.* Você pensa no copo que Amira lhe deu, na melhor água da sua vida. — Eu bebi — você responde.
> "O que você quer?" => vo_quer ;; fx=f.perguntou=1;K('Você perguntou a um deus o que ele queria.',3)

# vo_quer deserto HAMUN
fx: P('chuva')
O silêncio dura três dunas. *Ninguém nunca...* começa Hamun, e para. *Eu queria ver o que eles fizeram com a água*, diz ele. *Só ouvi. Ouvi batizados. Ouvi alguém pular da ponte todo dia, no verão, às quatro horas. Quem é que pula?* — São uns meninos — você conta. *Ah*, diz o deus. *Eu gostava deles.*
*Se me puserem de volta, eu choro. Não consigo evitar, dói. Se me soltarem, o rio acaba: não há mais ninguém embaixo da terra.* A pedra bate depressa. *Mas eu lembro como se faz* **chuva**. *Só dá para fazer uma vez, no caminho para casa. Do tamanho do que eu sentir.*
> "E o que você sente?" => final0 ;; fx=f.sente=1
> "Uma chuva não dura para sempre." => final0

# final0 vila AMIRA nivel img=mercado
ato: Sexto dia sem água · Qarim
obj: Decidir o que fazer com o coração.
fx: f.seca=6; DORME(1)
Eles estão vivos. A maioria. Estão deitados nas margens do rio seco, à sombra dos barcos encalhados, de mãos dadas para saber quem ainda responde.
?f.pocoAberto? Há uma fila diante de um poço sem corrente. Uma velha ainda a organiza.
?!f.pocoAberto? Os poços têm sangue nas tampas.
?f.amira? Amira está no meio do leito, de pé, com um menino nos braços e um pote com um peixe. Vê você. Vê a luz azul no seu casaco. Não pede. **Espera.**
Os sacerdotes abrem caminho. O sumo sacerdote traz as correntes de alianças, já remendadas. — Depressa — ele diz. — Depressa. Prenda-o.
> Descer e pôr o coração de volta nas correntes => fn_prende
> Quebrar a pedra e soltar Hamun => fn_solta
> Contar a todos o que é o rio, e perguntar a eles => fn_conta
> "Quanto vocês pagam?" => fim_rei ;; nota=Final ;; fx=K('Você pôs preço no rio.',-12)

# fn_conta vila HAMUN img=mercado
fx: f.contouTodos=1; K('Você contou a Qarim de onde vinha a água.',4)
Você sobe num barco encalhado. A voz sai rouca. Conta tudo: o rei, a corrente, o choro. Conta que foi você quem roubou. Alguém tenta atirar uma pedra e não tem força.
Então ergue o coração, para que ele *veja*. A luz azul passa devagar por cima das casas de barro, das hortas secas, da ponte. Para na ponte.
— É ali que eles pulam? — pergunta uma voz que todo mundo ouve. Um menino levanta a mão, sem saber direito por quê. — **Às quatro** — confirma o menino.
Uma mulher muito velha, de bengala, vai até a margem. Tira do dedo a aliança. — Eu batizei onze filhos no senhor — ela diz. — Eu não sabia. — E a joga no chão. — Eu não quero mais.
> Ouvir o que os outros vão dizer => fn_povo

# fn_povo vila AMIRA img=mercado
Não é todo mundo. Um homem grita que tem filhos pequenos, que deus nenhum vale isso. Tem razão. Uma mulher diz que a avó sobreviveu a duas secas sem rio, que há terra boa a doze dias dali. Também tem razão. Discutem com as poucas palavras que conseguem molhar.
Amira olha para o filho. — Karim — pergunta —, se o peixe pudesse ir para o mar, mas a gente tivesse que se mudar... — O menino nem deixa que ela acabe. — A gente se *muda* — ele diz, como se fosse a coisa mais fácil do mundo.
> "Hamun. Você ouviu." Soltá-lo => fim_chuva ;; nota=Final ;; se=f.perguntou||f.conversou||f.idris===2
> Soltá-lo => fn_solta ;; se=!(f.perguntou||f.conversou||f.idris===2)
> Prendê-lo, pelos que não aguentariam doze dias => fn_prende

# fn_prende piramide HAMUN
Você desce os quarenta metros. O pedestal está frio. As alianças se fecham sozinhas em volta da pedra, com pressa, como se tivessem fome.
?f.conversou||f.perguntou? *Está bem*, diz Hamun. *Está bem. Está bem.* E, logo antes de a última corrente se fechar: *Amanhã, às quatro, se der, fala para eles pularem duas vezes?*
Lá em cima, trinta mil pessoas gritam de alegria.
> Fechar a porta e subir => fim_doce ;; nota=Final ;; se=!f.idrisFica
> Sentar-se do lado de fora e ficar para escutar => fim_ouvinte ;; nota=Final. Ele não vai chorar {sozinho|sozinha}
> Voltar atrás e arrancar as correntes => fn_solta ;; fx=K('Você não conseguiu prendê-lo.',2)

# fn_solta piramide HAMUN
A pedra se parte com um som muito pequeno, de casca de ovo. A luz sobe. Atravessa o teto do templo, as nuvens que não existem, o azul.
Todos esperam. **Nada acontece.** O leito do rio continua seco.
?f.perguntou||f.conversou||f.contouTodos? Então alguém sente um pingo no nariz.
> Olhar para cima => fim_chuva ;; nota=Final ;; se=f.perguntou||f.conversou||f.contouTodos
> Olhar para cima => fim_seco ;; nota=Final ;; se=!(f.perguntou||f.conversou||f.contouTodos)

! chuva bom 6 djinn-01 vila | Do tamanho do que ele sentir | Ninguém nunca tinha perguntado o que ele queria.
Chove. Não chovia em Qarim há mil anos, e as pessoas não sabem o que fazer com as mãos. Abrem a boca. Abrem os panos. Uma criança tenta desviar dos pingos e depois desiste.
Chove durante **quarenta dias**. Enche os poços, as jarras, os barcos, os chapéus. Enche um vale inteiro ao norte, que vira um lago. Às quatro da tarde de cada dia, a chuva para por um instante, só em cima da ponte. Os meninos entendem. Pulam.
Um dia, dali a muitos anos, a água do lago vai acabar. Eles sabem. Contam isso às crianças desde cedo, e metade da cidade já aprendeu a cavar canais, e a outra metade, a estrada para o mar.
Alguém devolveu as alianças do cofre a quem tinha sobrenome parecido. **Karim soltou o peixe no lago e pediu desculpas pelo pote.**

! doce ruim -2 mumia-02 vila | Água doce | Trinta mil pessoas gritaram de alegria.
O rio volta em uma hora. As pessoas mergulham de roupa. Riem, choram, bebem até passar mal. Põem flores no seu pescoço. Amira enche um copo e o estende para você. — De graça — ela diz, sem pensar. Então vocês dois olham para o copo.
Ela bebe. Tem um filho. **Você também bebe.** É a melhor água do mundo. Só fica doce depois de um quilômetro de pedra.
Você vai embora na manhã seguinte. Em qualquer cidade, daí em diante, quando alguém deixa uma bica aberta, você acorda. Levanta. Vai fechar. Fica com a mão na bica, no escuro, **ouvindo se tem pausas**.

! ouvinte bom 4 espirito-ancestral-01 piramide | O Ouvinte | O cargo existia há mil anos. Ninguém nunca tinha respondido.
Você se senta de costas para a porta. O choro começa. É baixo e não para, e você entende por que trocavam o Ouvinte a cada dois anos.
— Hoje foram onze meninos — você diz, na primeira tarde. — Um pulou de barriga. — O choro falha. *Doeu?*, pergunta Hamun. — Muito. Ele fez de conta que não.
Você conta tudo, todos os dias. Quem casou. Quanto está o pão. Lê cartas, lê livros, lê a lista de compras. Idris reveza com você às quintas. Depois Amira às terças. **Depois forma-se uma fila.**
O rio de Qarim nunca mais teve a mesma força. Desce mais raso a cada ano. As pessoas mediram, conversaram e cavaram canais. Quando ele estiver seco, vão abrir a porta. Ninguém tem pressa, a não ser ele, e ele diz que agora consegue esperar.

! seco amargo -1 mumia-01 vila | Nem um pingo | Você o soltou. Esqueceu-se de lhe dizer uma palavra.
Ele vai embora sem olhar para trás. É um direito dele. Mil anos, e ninguém nunca lhe dirigiu a palavra, nem mesmo você.
Vocês têm os poços. Dá para um mês. Trinta mil pessoas se levantam, uma puxando a outra, e começam a andar para o norte com o que cabe nas costas. **Chegam vinte e duas mil.**
Dizem que você salvou a cidade ou que a matou. Há duas versões, e brigam por causa delas nas tavernas. Quando perguntam qual é a verdadeira, você diz que não sabe. Olha para o céu muito limpo e pede um copo de água. Paga por ele.

! praia ruim -5 assassino-07 praia | Só nós dois | Ela pediu para você não olhar para trás.
A casa fica na praia. Dalila compra um chapéu ridículo. Durante um ano, vocês são felizes de um jeito cuidadoso, como quem anda num assoalho que range.
Às vezes chega gente do sul, muito magra, com lenços amarrados na boca. Pedem trabalho. Contam de uma cidade que havia. Dalila entra em casa. Você fica e pergunta de que rua eram.
A pedra está no fundo de uma gaveta, dentro de uma meia. À noite, vocês dois a ouvem bater e fingem dormir. Um dia, você abre a gaveta e ela está vazia. A cama também. Na mesa há um bilhete: ***Você sempre volta. Desta vez, vou eu.***

! poco ruim -9 comerciante-01 salao | Um por cento | Os poços do sul são seus.
Um por cento de uma cidade é muita coisa. Você tem três ruas, uma ponte sem rio embaixo e um portão. O balde está a noventa.
Dalila não fala mais. Trabalha para vocês dois agora. Um dia, você a vê despejar, escondida, um copo de água na mão de uma criança. Podia dizer alguma coisa. Anota.
No fim do ano, Farid aperta a sua mão. — Sabe do que eu mais gosto em você? — pergunta. — Achavam que você tinha um defeito. — Uma aguadeira está ajoelhada diante do seu poço, com um menino no colo e um pote vazio. Diz que lhe deu um copo de graça uma vez. **Você verifica no livro. Não está anotado.**

! mar ruim -9 pirata-01 navio | O outro lado | Havia um navio com as velas soltas.
Vendem bem do outro lado do mar. Um rei compra a pedra. Pergunta o que ela faz. — Dá água — você responde — se doer. — Ele entende depressa. Reis entendem depressa.
Você fica podre de {rico|rica}. Tem uma fonte no jardim. Construíram outro templo, outra corrente. As pessoas dessa cidade tocam na água e depois na testa.
Em sonhos, uma voz com modos de criança lhe pergunta quem é que pula da ponte às quatro horas. Você explica que não pula mais ninguém. ***Ah***, ela diz. ***Está bem.***

! rei ruim -10 nobre-09 vila | O preço do rio | Depois de Farid, você.
Eles pagam. O que mais iam fazer? Dão o ouro do templo, os telhados, os anos que ainda têm. Você põe o coração de volta e fica com a chave das correntes no pescoço.
Você é um bom rei. Cobra pouco. A água é quase de graça. Só pede que agradeçam.
No terceiro ano, acha que o rio está fraco e aperta a corrente uma volta. **O choro aumenta, e a colheita é magnífica.** Fazem uma estátua. Na base, alguém gravou a mesma frase da porta antiga. Você passa por ela todos os dias e só um dia percebe que mudaram uma palavra: *É para você que está trancado.*

! duna amargo 0 abutre-01 deserto semep | Sede | O deserto não perguntou o seu nome.
Você cai com o rosto virado para Qarim. É o seu defeito. Mesmo assim, olha para trás.
A areia chega devagar e cobre primeiro as mãos. Está com sede. **A areia nunca está com sede.** Em algum lugar, dentro de uma caixa de chumbo, uma coisa pequena bate e pergunta, educadamente, se já chegaram.
Na cidade, um menino troca a água de um peixe pela última vez. Dá a ele a metade maior.

~ A.tem(e,'goro')&&!['poco','mar','rei','praia'].includes(e.fimk) :: **Goro** disse à filha que era bandido, mas só tinha sido por doze dias. Ela pediu para ver a cabra.
~ A.tem(e,'sete')&&!['poco','mar','rei','praia'].includes(e.fimk) :: **Sete-Dedos** abriu uma oficina que só faz trincos que abrem dos dois lados.
~ A.tem(e,'nuri')&&!['poco','mar','rei','praia'].includes(e.fimk) :: **Nuri** diz que a areia finalmente gosta de você. Diz isso com alguma inveja.
~ A.tem(e,'tom')&&!['poco','mar','rei','praia'].includes(e.fimk) :: **Vaga-lume** comprou uma casa sem telhado. Quando chove, ele dorme no meio da sala.
~ f.daliViva&&f.daliVai&&['chuva','doce','ouvinte','seco'].includes(e.fimk) :: **Dalila** foi a Tarso e devolveu uma carteira com um desenho de criança dentro. A criança tinha trinta anos. Convidou-a para jantar.
~ f.daliPresa :: **Dalila** soltou-se das cordas na primeira noite, mas ficou. Deixou o nó desfeito em cima do seu travesseiro.
~ !f.daliViva&&['chuva','doce','ouvinte','seco'].includes(e.fimk) :: **Dalila** foi encontrada nas Ruínas do Sal, com um pano verde amarrado numa coluna. Tinha aberto a caixa de chumbo antes de vocês chegarem.
~ f.idris===2&&e.fimk==='chuva' :: **Idris** ficou sem emprego. É a pessoa mais feliz de Qarim. Fala o dia inteiro.
~ f.rashidVai :: **O Capitão Rashid** pendurou a farda. <<e.fimk==='seco'?'Os cinco filhos aprenderam a andar no deserto antes de aprender a ler.':'Os cinco filhos aprenderam a nadar.'>>
~ f.peixe :: **O peixe** viveu onze anos, o que é impossível para aquela espécie.
~ f.cabraHeroi :: **Princesa, a cabra,** foi declarada sagrada por engano. Ninguém teve coragem de corrigir.
~ f.ameaca :: **Os filhos de Rashid** não brincam mais na rua depois que escurece.
`.replace('na testa. ?? Amira','na testa. Amira'));
})(typeof window!=='undefined'?window:globalThis);
