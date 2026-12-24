/* Segunda leva de episódios. Carregar depois de mais.js e antes de poderes.js. */
(function(raiz){
'use strict';
const M=raiz.M, at=M.at, AV=id=>raiz.AVENTURAS.find(a=>a.id===id);
const LIGAR=(id,de,para,novo)=>{ const C=AV(id).CENAS; let n=0; for(const k of [].concat(de)){ const c=C[k]; if(!c||!c.ops) throw new Error(id+': cena '+k); for(const o of c.ops) for(const p of ['vai','sim','nao','vence']) if(o[p]===para){ o[p]=novo; n++; } } if(!n) throw new Error(`${id}: ${de} não leva a ${para}`); };
/* todas as cenas que levam a "para", menos as da lista */
const TODAS=(id,para,novo,menos=[])=>{ const C=AV(id).CENAS; LIGAR(id,Object.keys(C).filter(k=>k!==novo&&!menos.includes(k)&&C[k].ops&&C[k].ops.some(o=>['vai','sim','nao','vence'].some(p=>o[p]===para))),para,novo); };
Object.assign(M.CRIATURAS,{
 capataz:{nome:'Capataz da mina',ret:'bandido-03',a:[3,2,1],pv:34,def:9,mov:4,ac:[at('Picareta',{d:1,mais:4})]},
 trollM:{nome:'Troll acorrentado',ret:'troll-02',a:[5,1,1],pv:74,def:7,mov:3,ac:[at('Punhos',{d:2,mais:3}),at('Corrente',{d:1,mais:4,giro:1,cd:2})]},
 bandidoV:{nome:'Salteador',ret:'bandido-06',a:[2,2,1],pv:22,def:8,mov:4,ac:[at('Facão',{d:1,mais:3})]},
 bertaJ:{nome:'Berta, aos vinte anos',ret:'guarda-07',a:[3,3,1],pv:40,def:9,mov:5,ac:[at('Lança de recruta',{d:1,mais:4,alc:2})]},
 vulto:{nome:'Vulto da febre',ret:'espectro-01',a:[1,3,2],pv:22,def:8,mov:5,mv:1,ac:[at('Mão quente',{attr:'agi',d:1,mais:2,el:'Fogo'})]},
 onda:{nome:'A tempestade',ret:'elemental-agua',a:[3,2,3],pv:58,def:8,mov:4,ac:[at('Vagalhão',{d:2,mais:1}),at('Convés varrido',{attr:'int',tipo:'marca',forma:'linha',d:3,mais:1,alc:9,el:'Água',cd:3})]},
 miragem:{nome:'Miragem',ret:'elemental-ar',a:[2,3,2],pv:30,def:9,mov:5,ac:[at('Areia nos olhos',{attr:'agi',d:1,mais:3,ef:'cega',n:1,dif:9})]},
 tropeiro:{nome:'Lobo da ravina',ret:'lobo-06',a:[2,3,1],pv:26,def:8,mov:6,ac:[at('Mordida',{attr:'agi',d:1,mais:3})]}});
const CA=(id,t,aj)=>raiz.AMPLIAR(id,t,aj);

/* ==================== TRÊS MARÉS ==================== */
CA('mares',`
@ QUIT Quitéria, mãe de Severino | pirata-04
@ MOCO O moço da estalagem | campones-01
@ BENTO Bento | pirata-02
@ DAVI Davi, treze anos | halfling-01
@ SEV Severino | pirata-01
@ LUCIA Lúcia, a das velas | pirata-03
@ TOME Tomé | comerciante-05
@ SALG Capitão Salgueiro | pirata-01

# k_quarto taverna MOCO
ato: Primeira maré · O quarto de Tomé
obj: Ver o que Tomé deixou.
?!T('tome')? A moeda que estava na sua boca tem um nome riscado: Tomé. Era o cozinheiro do *Andorinha*. Encontrou você num barril de maçãs, aos doze anos, e convenceu o capitão a não jogar você no mar. Foi o mais perto de um pai que você teve. Ele estava a bordo.
O moço da estalagem reconhece você. — O Tomé alugava o quarto do fundo, para quando o navio parava — ele diz. — Deixou pago até o verão. — Hesita com a chave na mão. — Ele falava que era para quando {o menino|a menina} dele quisesse largar o mar.
O quarto tem duas camas. Uma está usada. A outra tem um cobertor novo, ainda com a etiqueta da loja, dobrado com muito cuidado. **É do seu tamanho.** Na parede, um calendário de cinco anos atrás.
> Abrir a gaveta => k_gaveta
> Sentar-se na cama dele => k_cama
> Levar o cobertor novo => k_cama ;; fx=f.cobertor=1

# k_gaveta taverna
Há recibos de farinha, um dente de leite num vidrinho e um caderno de receitas. Nas margens, ele anotava outras coisas. *"Hoje perguntou por que o mar é salgado. Falei que é de chorar. Riu. Preciso achar resposta melhor."* E, muitas páginas depois: *"Li num livro que é dos rios, que trazem sal das pedras. Contei. Disse que gostava mais da outra."*
Você se lembra da pergunta. Não se lembrava da resposta.
fx: f.caderno=1
> Procurar a última página => k_ultima
> Fechar o caderno => k_cama

# k_ultima taverna
A última anotação é da semana do naufrágio. *"O casco range diferente. Falei com o capitão. Ele disse que são os meus joelhos."* E embaixo: *"Se acontecer alguma coisa, {ele|ela} nada bem. Eu não. **Está certo assim. É a ordem natural.**"*
> Guardar o caderno => k_cama ;; fx=f.caderno=2

# k_cama taverna MOCO
O moço ainda está na porta. — Ele vai voltar? — pergunta. — É que tem um gato. — Um gato listrado, gordo, passa entre as pernas dele, sobe na cama nova e se deita exatamente no meio, com direito adquirido. — Ele só come se cantarem — explica o moço, constrangido. — O Tomé cantava.
> Cantar para o gato => k_gato ;; fx=f.gato=1;K('Você cantou para o gato de Tomé.',1)
> Deixar umas moedas para a comida => tarde ;; pode=e.h.moedas>=10 ;; nota=−10 moedas ;; fx=e.h.moedas-=10;f.gato=1
> Ir embora => tarde

# k_gato taverna
Você canta mal, a única canção que sabe, a dos sacos de farinha: *um para o rei, um para o rato, um para quem não tem sapato*. O gato come. Do corredor, sem que você peça, o moço canta a segunda parte.
Quando acaba, o quarto está mais cheio do que antes, embora não tenha entrado ninguém.
> Voltar para o cais => tarde

# f_navio navio virada
ato: Entre as marés · O Andorinha
obj: Entender onde você está.
sempre: if(!f.fn){ f.fn=1; e.horas=4; }
Você está no mar, e de repente não está. Está num convés seco, de tarde, com sol. As velas são brancas. Alguém assobia. **É o *Andorinha*, inteiro, quatro horas antes da tempestade.**
As suas mãos são transparentes. As deles, não.
— Até que enfim! — grita Bento, do alto do mastro. — Estava dormindo? — Ninguém ali sabe. O mar está lisinho. No horizonte há uma linha escura, da grossura de um fio de cabelo.
?e.horas>0? O sol ainda está alto. Dá para falar com **<<e.horas===1?'mais uma pessoa':e.horas+' pessoas'>>**.
?e.horas<=0? O vento mudou. A linha escura virou uma parede.
> Subir ao mastro, onde está Bento => fv_bento ;; uma ;; custa
> Jogar dados com Severino => fv_sev ;; uma ;; custa
> Ensinar um nó a Davi => fv_davi ;; uma ;; custa
> Ajudar a moça das velas => fv_lucia ;; uma ;; custa
> Ir à cozinha, ver Tomé => fv_tome ;; uma ;; custa
> Falar com o capitão sobre o casco => fv_cap ;; uma ;; custa
> Olhar para a parede escura => fv_onda ;; se=e.horas<=0

# fv_bento navio BENTO
Ele tem um papel aberto no joelho. É o desenho de uma casa. — O que você acha? — pergunta. — Uma janela aqui ou aqui? — Você sabe que essa casa não vai existir.
— As duas — você responde. Bento fica radiante. — As *duas*! — repete, e desenha. — A Isaura vai dizer que é luz demais. — Guarda o lápis atrás da orelha. — Se um dia eu não estiver, você fala para ela que a segunda janela foi ideia sua? Ela briga menos com os outros.
> "Falo." => f_navio ;; fx=f.janela=1;K('Você deu a Bento a segunda janela.',1)
> "Fale você. Desça no próximo porto, Bento." => fv_bento2

# fv_bento2 navio BENTO
— No próximo eu desço — ele concorda, alegre. — É a última viagem. — Olha para o horizonte com a mão na testa. — Que nuvem engraçada.
> Voltar ao convés => f_navio

# fv_sev navio SEV
Severino trapaceia nos dados. Sempre trapaceou, e você sempre deixou. — Ganhei de novo — ele diz, espantado, como todos os dias. — Você me deve <<200+17>> maçãs.
Ele guarda os dados. — Você está com uma cara — fala. — Parece a minha mãe quando chega carta. — Espera. — O que foi? Pode dizer. Eu não conto para ninguém.
> "Eu vou fazer uma coisa horrível com você." => fv_sev2 ;; fx=f.avisouSev=1;K('Você disse a Severino, antes, o que ia fazer.',3)
> "Você trapaceia nos dados." => fv_sev3
> Pagar a dívida: uma maçã => fv_sev3 ;; fx=f.maca=1

# fv_sev2 navio SEV
Ele não ri. Olha para as suas mãos, através delas. — Ah — diz Severino, muito quieto. Fica olhando para o mar através dos seus dedos. — Demora?
— Três minutos — você responde. Ele balança a cabeça devagar, fazendo alguma conta. — E você fica aqui falando comigo — diz ele —, em vez de ir embora correndo. — Põe os dados na sua mão, um por um. Eles não atravessam. — Então me deve uma maçã a menos.
> Guardar os dados => f_navio ;; fx=f.dados=1

# fv_sev3 navio SEV
— Eu? — ele se ofende, encantado. — Prove! — Vocês dois riem. Um dia comum. Você tinha esquecido que eram quase todos assim.
> Voltar ao convés => f_navio

# fv_davi navio DAVI
Davi tem treze anos, orelhas de abano e uma corda na mão. — Este escapa sempre — reclama. Você mostra. Volta por cima, passa por dentro, puxa. — Este não escapa nunca? — ele pergunta. — Nunca — você responde, e ouve o que disse.
Ele faz de novo, sozinho, com a língua para fora. Fica perfeito. — Vou mostrar para a minha mãe — diz. — Dá para prender qualquer coisa com isto. Até uma *porta*.
> Ensinar outro: o que se solta com um puxão só => fv_davi2 ;; fx=f.no2=1;K('Você ensinou a Davi o nó que se solta.',2)
> Bagunçar o cabelo dele => f_navio

# fv_davi2 navio DAVI
— E para que serve um nó que *solta*? — pergunta ele, desconfiado. — É o mais importante — você diz. — Um dia você explica para alguém. — Davi repete o gesto. A corda cai no convés, frouxa, livre. Ele ri. — Parece mágica.
> Voltar ao convés => f_navio

# fv_lucia navio LUCIA
Ela remenda a vela grande com pontos do tamanho de um grão de arroz. — Segura aqui — manda. Vocês trabalham em silêncio. — Meu irmão é médico — conta Lúcia. — Ele acha o mar uma burrice. Eu escrevi para ele ontem. Pedi desculpas por uma briga. Nem lembro mais qual. — Corta a linha com os dentes. — Dei a carta para o Tomé pôr no correio.
A carta está no bolso do seu casaco. Tomé tinha lhe pedido, e você esqueceu.
> Prometer entregá-la => f_navio ;; fx=f.cartaLu=1;K('Você vai entregar a carta de Lúcia ao irmão.',2)
> Não dizer que ela ficou no seu bolso => f_navio

# fv_tome navio TOME
A cozinha cheira a cebola. Tomé está de costas, cantando sobre um rato. — Prova — ele diz, estendendo a colher sem se virar, porque conhece o barulho dos seus passos.
Falta sal. Sempre falta sal. Você nunca lhe disse, em todos esses anos.
> "Está perfeito." => fv_tome2
> "Falta sal." => fv_tome2 ;; fx=f.sal=1
> Abraçá-lo por trás => fv_tome2 ;; fx=f.abracoT=1

# fv_tome2 navio TOME
Ele se vira. Vê você. Vê *através* de você: a panela, o gancho, a porta. A colher para.
Tomé não é um homem inteligente. Mas é cozinheiro, e cozinheiros sabem quando alguma coisa já passou do ponto. — Eu fiz uma bobagem, não fiz? — ele pergunta, devagar. — Ainda não — você responde. — Mais tarde.
?f.sal? Ele prova a sopa. — Falta *mesmo* — descobre, magoado. — Por que nunca me falou?
— E adianta eu saber? — pergunta Tomé. Você faz que não. Ele pensa. Depois põe mais um prato na mesa. — Então come — diz.
> Comer => f_navio ;; fx=f.comeuT=1

# fv_cap navio SALG
— É a quarta pessoa que me fala desse casco — responde Salgueiro, sem tirar os olhos do leme. — Eu também tenho ouvidos. — E, baixo: — Eu escrevi ao dono. Três vezes. Ele disse que, se eu não quisesse sair, havia outro capitão querendo. Tenho trinta e um homens com família. **Eu pensei: melhor eu do que um que não conheça o barulho.**
Ele ajeita o chapéu. — O problema de quem conhece o barulho — acrescenta — é que se acostuma.
> Voltar ao convés => f_navio ;; fx=f.capCarta=1

# fv_onda navio
ato: Entre as marés · Duas horas da manhã
obj: Viver aquilo de novo.
É igual. O grito, a inclinação, o frio. Trinta e uma pessoas correndo num chão que não para quieto. Você sabe o que vem, minuto por minuto, e não serve para nada.
A onda se ergue em cima da proa. Tem quase um rosto.
> Lutar pelo leme => fv_salvo ;; luta=L('navio',5,'onda:'+(f.isauraVai||f.nerissa>=2?64:50))
> Amarrar-se ao mastro com o nó de Davi => fv_salvo ;; se=v.fv_davi ;; fx=DOR(8)
> Correr para a escotilha, antes que tudo aconteça => fv_escot

# fv_escot navio DAVI
Você chega antes de você. A tampa está aberta. Lá embaixo há catorze rostos virados para cima, molhados, assustados, vivos. Davi segura uma corda. — A gente vai ficar bem, não vai? — ele grita, por cima do vento.
Você estende o braço. Os dedos dele passam pelos seus como por fumaça. **Isto já aconteceu.** Você não está aqui para mudar. Está aqui para ver.
> Olhar para cada um deles até o fim => fv_salvo ;; fx=K('Você olhou para os catorze, um por um.',3);f.olhou=1

# fv_salvo navio
O mar se fecha, e você está de novo no bote, no escuro, com o cabelo seco. No fundo, entre os seus pés, há uma coisa que não estava ali antes.
?f.dados? São dois dados de osso, viciados.
?f.no2? É um pedaço de corda, com um nó que se solta com um puxão só.
?!f.dados&&!f.no2? É uma casca de cebola, ainda cheirando.
A terceira maré começa a subir.
> Pegar os remos => mar

~ f.gato :: **O gato listrado** só come quando cantam. Aprendeu a gostar de mais de uma música.
~ f.cartaLu :: **Doutor Anselmo** recebeu uma carta da irmã, com o carimbo de uma semana antes. Ela pedia desculpas. Ele também não lembrava qual tinha sido a briga.
~ f.janela&&e.fimk==='porta'&&f.familias&&f.isaura>=1&&!f.roubouIsa :: **A segunda janela** dá para o mar. Isaura diz a todo mundo que foi ideia sua e que é luz demais.
~ f.avisouSev&&!['volta','remo','forca'].includes(e.fimk) :: **Dois dados viciados** ficam em cima da sua mesa. Você deve duzentas e dezesseis maçãs a alguém e paga uma por dia.
`);
LIGAR('mares',['cais_honesto','cais_mente','cais_nega','cais_vende'],'tarde','k_quarto');
TODAS('mares','mar','f_navio',['mar_mortos','mar_calma','mar_luta','fv_salvo']);

/* ==================== O BAILE DE NINGUÉM ==================== */
CA('baile',`
@ RAINHA Rainha Helena | nobre-04
@ BERTA Capitã Berta | guarda-02
@ BERTAJ Berta, aos vinte anos | guarda-07
@ NING Ninguém | sombra-01
@ SARG O sargento instrutor | soldado-04

# c_danca salao RAINHA
ato: Segunda noite · 20h
obj: Ficar perto da rainha.
Antes que você consiga sair do lugar, a rainha desce do trono e estende a mão. — Dance comigo — diz. Em seis anos, ela nunca pediu isso. — As pessoas estão olhando para mim com pena. Preciso que olhem para outra coisa.
Você não sabe dançar. Ela conduz. De perto, por baixo do perfume, ela cheira a remédio de criança.
— Conte-me uma coisa que eu não saiba sobre você — pede. — Eu durmo com você na minha porta. É estranho não saber nada.
> Contar de onde você vem => cd_conta ;; fx=f.contouR=1
> "Majestade, que horas são?" => cd_horas
> "A senhora está com a mão tremendo." => cd_mao

# cd_conta salao RAINHA
Você conta de uma aldeia, de um cachorro, de um irmão que ficou. É pouco. Ela escuta como quem bebe água. — E você tem saudade? — De quê? — De quando nada disso tinha acontecido ainda — diz a rainha.
A música dá uma volta. — Tiago pergunta de você — ela acrescenta. — Quer saber se você ronca.
> "Ronco, majestade." => cd_fim
> "Diga a ele que sim, e que é de propósito, para espantar monstros." => cd_fim ;; fx=f.ronco=1;K('Você mandou um recado para Tiago.',1)

# cd_horas salao RAINHA
O passo dela falha. Um só. — Cedo — responde Helena, sorrindo para um duque por cima do seu ombro. — É sempre cedo, às oito. — **Sempre.** Ela percebe a palavra um instante depois de você.
> Continuar dançando => cd_fim ;; fx=f.sempre=1

# cd_mao salao RAINHA
— Está frio — ela diz. Há seis lareiras acesas. Você aperta um pouco mais a mão, para que não se note. A rainha encosta a testa no seu ombro, durante dois compassos, e, para trezentas pessoas, aquilo parece um passo de dança.
> Continuar dançando => cd_fim ;; fx=f.mao=1;K('Você segurou a mão da rainha até ela parar de tremer.',1)

# cd_fim salao
A valsa acaba. As pessoas aplaudem. Ela já está de costas para você, com o rosto de sempre. Atrás dela, no alto da escada, uma luz pequena está acesa por baixo de uma porta.
> Usar bem as horas que você tem => hub

# p_parado salao
ato: Entre as noites · O salão parado
obj: Andar entre os que pararam.
sempre: if(!f.pp){ f.pp=1; e.horas=3; }
Quem está no trono não tem pressa. Usa uma máscara branca. Continua sentado, de pernas cruzadas, e deixa você andar.
Trezentas pessoas estão imóveis no meio de um gesto. Uma gota de vinho está parada no ar. Você nunca tinha podido olhar para elas assim, sem que elas olhassem de volta.
?e.horas>0? Você olha para **<<e.horas===1?'mais uma':'algumas'>>** delas.
> Um casal de costas um para o outro => pp_casal ;; uma ;; custa
> Um velho general com a mão no peito => pp_general ;; uma ;; custa
> A moça da bandeja, onde devia estar Davi => pp_moca ;; uma ;; custa
> Berta => pp_berta ;; uma ;; custa
> Voltar-se para o trono => escolha ;; se=e.horas<=0

# pp_casal salao
Eles brigaram. Dá para ver nos ombros. Mas, por trás das costas, onde acham que ninguém vê, as mãos dos dois estão se procurando. Falta um dedo de distância.
Você olha para os lados. Empurra de leve o cotovelo dele. Agora não falta mais.
> Continuar => p_parado ;; fx=K('Você aproximou as mãos de um casal brigado.',1)

# pp_general salao
Ele não está saudando ninguém. A outra mão segura o encosto de uma cadeira, com força, e os lábios estão azuis. Está tendo um ataque do coração e não quer incomodar.
No bolso dele há um frasquinho. Você põe duas gotas na boca entreaberta.
> Continuar => p_parado ;; fx=K('Você salvou um velho general no meio de um segundo.',2);f.general=1

# pp_moca salao
Ela carrega a bandeja com o braço esquerdo dobrado, para proteger um corte no dedo. Alguém amarrou um lenço ali. **Ela não se cortou.** O corte é de outra pessoa, e ficou para trás, como fica uma luz nos olhos depois que a vela se apaga.
> Ajeitar o lenço => p_parado

# pp_berta salao BERTA
Ela está no meio de um passo, na sua direção, com a boca aberta para dizer alguma coisa. Pelo jeito das sobrancelhas, é uma reclamação. Pelo jeito dos olhos, é outra coisa.
Você fica muito tempo ali. Conta as rugas. Nunca tinha reparado que ela está ficando velha. Então você também está.
> Passar o polegar na cicatriz do queixo dela => p_parado ;; fx=f.lembraB=1

# l_vinte floresta BERTAJ virada
ato: Entre as noites · Vinte anos atrás
obj: Lembrar.
— *Antes de recomeçarmos* — diz Ninguém —, *deixe-me mostrar o que eu como.* — E estala os dedos.
Chove. Você tem vinte anos, uma farda grande demais e uma bolha no pé. Ao seu lado marcha uma garota alta, de tranças, que não parou de falar desde o portão. — Eu me chamo Berta — ela informa. — Eu vou ser capitã. Você vai ser o quê?
Você tinha esquecido desse dia. Não: você tinha *guardado*.
> "Vou ser quem carrega as suas botas." => lv_anda ;; fx=f.piadaB=1
> "Vou ser {general|generala}." => lv_anda
> "Vou voltar para casa na semana que vem." => lv_anda

# lv_anda floresta SARG
Ela ri tão alto que o sargento manda os dois limparem latrinas durante um mês. Foi assim. **Foi assim que começou.**
A patrulha entra na mata. O sargento manda silêncio. Você conhece esta curva. Já esteve aqui mil vezes, à noite, nos sonhos, e sabe exatamente de que árvore eles vão sair.
> Gritar antes da hora => lv_luta
> Empurrar Berta para o chão => lv_luta ;; fx=f.empurrou=1

# lv_luta floresta BERTAJ
São quatro, com facões. É a primeira vez que você vê alguém que quer matar você, e ele tem mais medo do que você.
> Lutar => lv_cic ;; luta=L('floresta',3,'bandidoV:22 bandidoV:22 bandidoV:20 bandidoV:18','bertaJ')

# lv_cic floresta BERTAJ
Acaba. Você está de costas para o último, que não morreu. Você não o vê. Berta vê.
Ela se joga. O facão que ia abrir a sua garganta passa pelo queixo dela. Há muito sangue. Ela se senta na lama, com a mão no rosto, muito ofendida. — Você ia *morrer*, seu idiota — diz, entre os dedos. — No primeiro dia!
Você amarra a ferida com a própria camisa. Está chorando. Ela não. — Agora você me deve — fala Berta. — Vai ter que me aguentar a vida inteira.
> "Combinado." => lv_fim
> Não conseguir falar => lv_fim

# lv_fim sombras NING
O salão volta. Você está com a mão estendida, segurando um queixo que não está ali.
— *Vinte anos* — diz Ninguém, com a voz de quem descreve um vinho. — *Quando levo uma pessoa, eu fico com isso. Todas as pontas soltas. **É por isso que não consigo parar.** Você não imagina como é quieto, quando se é Ninguém.*
Pela primeira vez, você quase sente pena. É a coisa mais perigosa que já lhe aconteceu naquele palácio.
> Ouvir o relógio => noite3

# t_ultima salao BERTA
ato: Terceira noite · A última ronda
obj: Despedir-se do palácio.
Antes de decidir qualquer coisa, os seus pés fazem a ronda sozinhos. A adega. O corredor dos retratos. A cozinha, com pratos demais.
`.replace('t_ultima salao BERTA','t_ultima salao')+`
Na porta do quarto da rainha há uma marca no chão, na madeira, gasta por seis anos de alguém dormindo atravessado. Tem o formato do seu ombro. Se você sumir esta noite, vão trocar o assoalho e pensar que foi um móvel.
> Deitar-se ali um minuto => tu_deita
> Riscar o seu nome na madeira, embaixo => tu_risca ;; fx=f.riscou=1
> Seguir => tu_fim

# tu_deita salao
De baixo, você ouve o que ouviu todas as noites: a casa estalando, a guarda trocando, e, através do teto, muito baixo, uma vozinha conversando com a parede. Sempre achou que ele falava sozinho.
> Levantar-se => tu_fim

# tu_risca salao
Com a ponta da faca, letra por letra. Ao lado, já há um nome riscado, antigo, pequeno, quase liso. Alguém dormiu ali antes de você e teve a mesma ideia. Você não consegue ler. **Só dá para saber que tinha quatro letras e que apertou com força.**
> Levantar-se => tu_fim

# tu_fim salao RAINHA
A rainha passa por você no corredor, sozinha, levando um copo de leite. Não chama uma criada para isso. Nunca chamou. Por um instante, sem a coroa, com a colher na mão e o cabelo se soltando, ela é só uma pessoa cansada, subindo uma escada.
— Boa noite — ela diz. Você responde. São oito e vinte.
> Escolher um lado => noite3b

~ f.general :: **O velho general** diz que, no baile, sentiu gosto de remédio na boca e depois ficou bem. Aposentou-se. Cria coelhos.
~ f.riscou :: **Na madeira diante da porta** há dois nomes riscados. Um tem quatro letras. O outro é o seu.
`);
{ const C=AV('baile').CENAS, n=C.noite3, t3=n.txt; C.noite3b={mapa:n.mapa,ato:n.ato,obj:n.obj,txt:e=>t3(e).slice(-1),ops:n.ops,loja:1}; n.txt=e=>t3(e).slice(0,-1); n.ops=[{t:'Fazer a última ronda',vai:'t_ultima'}]; }
LIGAR('baile','noite2','hub','c_danca');
LIGAR('baile',['impede','deixa'],'escolha','p_parado');
LIGAR('baile',['escolha','escolha_eu','escolha_duas','escolha_fim'],'noite3','l_vinte');

/* ==================== O SINO DE FERROBRASA ==================== */
CA('sino',`
@ MARTA Marta, sua irmã | campones-04
@ INES Inês, sua mãe | campones-06
@ AMAN Amâncio, o sessenta e um | campones-03
@ PAI Seu pai | ferreiro-05

# a_dez estrada MARTA img=vila
ato: Dez anos atrás
obj: Lembrar a noite em que você foi embora.
Na janela do seu quarto antigo, com o toque de recolher nas ruas, você se lembra de outra noite.
Você tinha a mochila nas costas. Marta tinha nove anos e estava sentada em cima dela mesma, no degrau, para você não passar. — Quanto tempo? — perguntou. — Pouco. — Pouco quanto? — Você mostrou com os dedos, um pedacinho, como se o tempo coubesse ali.
Ela mediu a distância com os próprios dedos, séria. Guardou no bolso. — Está bem — disse. — Eu espero este tanto.
> Lembrar por que você foi embora => ad_porque
> Lembrar o que ela lhe deu => ad_deu

# ad_porque vila PAI
O seu pai estava na mina naquela época. Uma noite, voltou calado e quebrou a cadeira do conselho que tinha herdado. Bateu nela com o martelo até virar lenha. — Vá embora daqui — ele lhe disse. — Leve a Marta quando puder. **Não pergunte.**
Você perguntou. Ele não respondeu. Morreu no inverno seguinte. Sua mãe consertou a cadeira.
fx: f.paiSabia=1
> Voltar ao presente => ad_volta

# ad_deu estrada MARTA img=vila
Ela lhe deu uma pedra. Uma pedra comum, cinza, de estrada. — É para você ter que voltar para devolver — explicou. Você a carregou durante dez anos, por três reinos. Está no seu bolso agora. **Nunca contou a ninguém por que tinha uma pedra no bolso.**
fx: f.pedra=1
> Voltar ao presente => ad_volta

# ad_volta taverna INES
Inês está na porta do quarto. Traz um cobertor. — Eu ouvi a tábua ranger — diz. — Você sempre pisava nela. — Põe o cobertor na cama. — Seu pai sabia do sino. Pediu para sair do conselho. Eu peguei o lugar dele porque achei que, estando lá dentro, eu protegia vocês.
— E protegeu? — você pergunta.
Ela alisa o cobertor. — Dez anos — responde. — Dez anos o seu nome e o dela nunca saíram. Outros saíram. Eu fazia assim com a mão — ela mostra: um gesto mínimo, dois dedos — e o Barão entendia. — A mão dela para no ar. — **Foi a Marta que descobriu isso.** Um dia antes da Teresa. Ela viu o gesto.
> "Foi por isso que ela se ofereceu." => ad_foi
> Não dizer nada => ad_foi

# ad_foi taverna INES
— Ela olhou para mim, do meio da praça — diz a sua mãe —, e fez o gesto. Os dois dedos. — Inês se senta na cama pequena, que range. — Era para eu saber que ela sabia. Que ela não queria mais ser *protegida*.
O sino ainda não tocou de novo. Na rua, um cachorro late uma vez e se cala.
> Ficar com ela até as nove => ad_fim ;; fx=K('Você ficou com a sua mãe depois da confissão mais difícil.',1)
> Ir para a janela => ad_fim

# ad_fim vila
As luzes da rua se apagam, uma por uma. Você conta as casas escuras. Em cada uma, alguém está deitado de olhos abertos, agradecendo por não ser hoje.
> Esperar => noite1

# h_aman mina AMAN
ato: Na mina · O sessenta e um
obj: Descobrir quem está vivo aqui embaixo.
Numa galeria lateral há luz de vela. Um velho muito magro está sentado num caixote, jogando damas com uma pedra. Joga dos dois lados. Quando vê você, cobre o tabuleiro. — Não me leve — pede. — Eu já fui.
Chama-se Amâncio. Foi entregue há dois meses. Na hora de tirar os sapatos, demorou tanto com os cadarços que os guardas foram embora. O sino levou outra pessoa naquela noite: **a escolta voltou com um homem a menos e contou ao conselho que ele tinha tropeçado.**
— Eu só estava com os cadarços — repete Amâncio. — Eu tenho artrite.
> "Venha comigo." => ha_vem ;; fx=f.aman=1;K('Você levou Amâncio com você.',3)
> "Fique escondido. Eu volto para buscar o senhor." => ha_fica ;; fx=f.aman=2
> "Sabe que levaram outro no seu lugar?" => ha_sabe
* cura | Curar as mãos dele => ha_vem ;; fx=f.aman=1;K('Você curou as mãos de Amâncio.',3)
. Você segura as mãos tortas entre as suas. Os dedos se abrem, um por um, como uma planta. Ele os mexe diante da vela.
. — Agora eu ia conseguir desamarrar depressa — diz Amâncio, e a cara dele não sabe se fica contente.

# ha_sabe mina AMAN
Ele olha para o tabuleiro. — O Neves — responde. — Era o guarda mais novo. Eu ouvi. — Move uma peça. — Eu jogo com ele. Ele é ruim. Eu deixo ganhar.
> "Venha comigo." => ha_vem ;; fx=f.aman=1;K('Você levou Amâncio com você.',3)
> "Fique escondido. Eu volto para buscar o senhor." => ha_fica ;; fx=f.aman=2

# ha_vem mina AMAN
Ele anda devagar. Para em cada curva para mostrar coisas. — Aqui tem eco. Aqui pinga. Aqui eu tive medo na terça. — Conhece a mina inteira pelo tato. Mostra uma passagem estreita que desvia de um desabamento e economiza uma hora.
Numa curva, ele levanta a mão. Farejou alguma coisa antes de você. — Cachorros — sussurra. — Os da escolta. Soltaram e esqueceram. Estão com fome desde o Natal.
> Lutar => ha_fim ;; luta=L('mina',4,'cao:22:Cão_esquecido cao:22:Cão_esquecido '+(f.roqueVai||f.lado==='levante'?'cao:22:Cão_esquecido cao:22:Cão_esquecido':''),f.roqueVai?'roque':f.lado==='levante'?'dagna':'')
> Dar a eles o que você tem para comer => ha_caes ;; fx=K('Você alimentou os cães abandonados na mina.',2)

# ha_caes mina AMAN
São quatro, pele e osso. Engolem tudo em segundos e ficam olhando para as suas mãos vazias. Depois um deles lambe os dedos de Amâncio. Os outros se deitam aos pés dele. — Pronto — diz o velho, comovido. — Agora dá para jogar em seis.
> Continuar => ha_fim

# ha_fica mina AMAN
— Quando? — ele pergunta. Você mostra com os dedos, um pedacinho. Percebe o que fez e abaixa a mão.
Amâncio sorri com poucos dentes. — Está bem — diz. — Eu espero este tanto.
> Continuar => ha_fim

# ha_fim mina
Mais adiante, os trilhos acabam. Há uma grade, e atrás dela uma luz fraca, e no ar um cheiro que você conhece. É lavanda. Sua irmã sempre pôs lavanda nas roupas.
> Correr => cela

# z_acima cripta
ato: Antes da ponte · Lá em cima
obj: Mandar um último recado.
Há uma chaminé na pedra, da largura de um balde. Por ela chegam os sons da vila, muito pequenos. Um portão. Um bebê. Alguém lavando louça tarde demais. **Quatrocentas pessoas não sabem que estão ouvindo a última noite de alguma coisa.**
Dá para gritar por ali. Dá para ouvir se responderem.
> Gritar o nome da sua mãe => za_mae
> Gritar: "Saiam de casa!" => za_saiam ;; fx=f.gritou=1
> Escutar um pouco => za_ouve

# za_mae cripta INES
Demora. Então, de muito longe, vem um barulho de cadeira caindo e passos correndo. — {n}? — diz a voz dela, fina, dentro da pedra. Ela deve estar com a cabeça enfiada na lareira. — Você comeu?
É a coisa mais idiota que ela poderia perguntar. Você ri até doer. — Comi, mãe — responde.
> "Se eu não voltar..." => za_fim
> "Deixe a porta aberta." => za_fim ;; fx=f.portaMae=1

# za_saiam cripta
O grito sobe e se espalha. Uma janela se abre. Outra. — Quem é? — pergunta alguém. — É o sino — responde outra pessoa, apavorada. — O sino está *falando*. — Trancas correm. Você pediu para saírem, e eles se fecharam.
Mas uma voz de criança pergunta, clara como água: — Doeu?
> "Ainda não! Depois eu conto!" => za_fim ;; fx=K('Você respondeu à criança na chaminé.',1)

# za_ouve cripta
Alguém canta para um bebê. É a música que a sua mãe cantava. Alguém, em outra casa, percebe e canta junto, através da parede, baixinho. As duas nunca vão falar disso amanhã. É proibido cantar depois do toque.
> Continuar => za_fim

# za_fim cripta
O vento muda, e os sons vão embora. Só resta a respiração, embaixo. Você confere a arma, os cadarços, o bolso.
?f.pedra? A pedra está ali. Cinza, comum. Dez anos.
> Encarar a ponte => antessala

~ f.pedra&&['divida','aco','sobrou','barao'].includes(e.fimk) :: **A pedra cinza** foi devolvida. Marta a examinou por todos os lados, com muita seriedade, e disse que estava igual.
~ f.aman===1 :: **Amâncio** usa sapatos sem cadarço. Joga damas na praça, de graça, com qualquer um. Deixa todos ganharem.
~ f.aman===2 :: **Amâncio** esperou aquele tanto. Foram buscá-lo no dia seguinte. Ele tinha arrumado a galeria, para a visita.
`);
LIGAR('sino','s_carta','noite1','a_dez');
LIGAR('sino',['mortos_passa','mortos_fim'],'cela','h_aman');
LIGAR('sino',['s_fogueira','s_errado'],'antessala','z_acima');

/* ==================== HADRAK ==================== */
{ const lim=(e,k,n,a,b)=>{ e.f[k]=Math.max(a,Math.min(b,(e.f[k]||0)+n)); }, aj={mor:(e,n)=>lim(e,'moral',n,0,10),com:(e,n)=>lim(e,'com',n,0,40),gen:(e,n)=>lim(e,'gente',n,5,99)};
CA('cerco',`
@ MATIAS Matias, o intendente | comerciante-09
@ PRES Erik | campones-01
@ HELGA Tenente Helga | cavaleira-02
@ BRIDA Brida, a caçadora | barbara-02
@ NINA Nina | halfling-01
@ MEDICA Doutora Íris | curandeiro-01

# y_livro biblioteca NINA
ato: Dia 2 · Os papéis do morto
obj: Conhecer quem mandava antes de você.
fx: f.d=2
Você passa o segundo dia na escrivaninha de Aldo. Nas gavetas há contas, mapas e um maço de cartas que ele escreveu e nunca mandou. São todas para a mesma pessoa: um filho, chamado Lauro, que foi para o sul há vinte anos, depois de uma briga.
*"Lauro, hoje nevou. Lembrei de você no trenó."* *"Lauro, hoje não aconteceu nada."* São centenas. A última é da semana passada. *"Lauro, chegou {um mensageiro|uma mensageira} aqui no outono. Tem o seu jeito de não pedir ajuda. **Dei as chaves a el{e|a} porque é o que eu devia ter feito com você: confiado antes de ensinar.**"*
> Guardar as cartas para mandar a Lauro => yl_guarda ;; fx=f.lauro=1;K('Você guardou as cartas de Aldo ao filho.',1)
> Queimá-las. São papel seco => yl_queima ;; fx=A.mor(e,0);f.lauro=-1;K('Você queimou as cartas de um morto ao filho dele.',-2)
> Ler mais uma => yl_mais

# yl_mais biblioteca NINA
*"Lauro, um comandante não serve para decidir quem come. Serve para que os outros não precisem decidir. É pesado. Ninguém agradece. Se um dia alguém lhe agradecer, desconfie."*
Nina está lendo as figuras por cima do seu braço. — Ele falava sozinho — conta ela. — Mas usava voz de conversar.
> Guardar as cartas => yl_guarda ;; fx=f.lauro=1;K('Você guardou as cartas de Aldo ao filho.',1)

# yl_guarda biblioteca NINA
Você as amarra com um barbante. Nina traz a caixa em que o comandante guardava o tabaco. Cabem todas, certinho, como se ele tivesse medido. Ela põe em cima uma pena de coruja, *para o Lauro*, e fecha.
> Ir dormir => yl_ronda

# yl_queima biblioteca NINA
Queimam bem. Dão para esquentar as mãos durante uns seis minutos. Nina conta os papéis enquanto eles encolhem. — Vinte anos — ela diz. — Foi rápido.
> Ir dormir => yl_ronda

# yl_ronda vila MEDICA
Antes de se deitar, você faz a ronda, porque é o que as chaves parecem querer. Sessenta portas. Atrás de cada uma há um barulho: tosse, reza, riso, alguém contando uma história de quando era quente.
A Doutora Íris fuma na escada, no escuro. — O Aldo fazia isso — diz ela. — Toda noite. Passava, encostava a mão em cada porta e ia embora. A gente fingia que não ouvia. — Apaga o cigarro na neve. — **Depois que ele morreu, ninguém conseguiu dormir.**
> Encostar a mão em cada porta => d2 ;; fx=A.mor(e,1);f.ronda=1;K('Você encostou a mão em cada porta, como Aldo fazia.',1)
> Ir para a cama => d2

# y_xadrez masmorra PRES img=prisao
ato: Dia 13 · Uma partida
obj: Conversar com o inimigo.
fx: f.d=13
?f.pres!==1? Do lado de fora do muro, um rapaz ruivo de bandeira branca pede para falar com quem tem as chaves. Vocês se sentam na neve, com um muro de cada lado. Ele diz que se chama Erik. Traz um tabuleiro desenhado num pano.
?f.pres===1? Erik desenhou um tabuleiro no chão da cela. As peças são botões. — Você joga? — pergunta. — O outro comandante jogava comigo.
?f.pres===1? — O Aldo? Você está aqui há doze dias — você diz. Ele se espanta. — Não *aqui*. Do alto do muro. Ele gritava as jogadas, à noite. Bispo na casa quatro. Eu respondia. — Erik sorri. — A gente estava no meio de uma partida quando ele parou.
?f.pres!==1? — O outro comandante jogava comigo — diz Erik. — Do alto do muro. Gritava as jogadas, à noite. Bispo na casa quatro. Eu respondia. — Sorri. — A gente estava no meio de uma partida quando ele parou.
> Terminar a partida => yx_joga
> "Quem estava ganhando?" => yx_quem

# yx_quem masmorra PRES img=prisao
— Ninguém — responde Erik. — Acho que nenhum dos dois queria acabar.
> Terminar a partida => yx_joga

# yx_joga masmorra PRES img=prisao
Vocês jogam durante horas. Ele conta da irmã, que guarda os dentes de leite numa concha. Você conta de como veio parar ali com uma mensagem que já nem importava. Em algum momento, você percebe que não sabe mais de que cor são as suas peças.
Faltam três jogadas. Você pode ganhar. Ele também.
> Oferecer empate => yx_fim ;; fx=f.empate=1;K('Você ofereceu empate a um inimigo.',1)
> Ganhar => yx_fim
> Deixar que ele ganhe => yx_fim ;; fx=f.empate=1

# yx_fim masmorra PRES img=prisao
?f.empate? Erik olha para o tabuleiro por um bom tempo e então deita o próprio rei. Você deita o seu ao lado. — Agora eles podem dormir — ele diz.
?!f.empate? — Boa — admite Erik, e põe o rei na sua mão. É um botão de camisa. — Era da minha mãe. Pode ficar. Quem ganha fica.
Um grito no pátio interrompe os dois. É Helga, chamando o nome do intendente. Matias sumiu.
> Correr para fora => y_mat

# y_mat neve BRIDA
ato: Dia 13 · O homem que não sabia mentir
obj: Achar Matias.
Os livros de contas estão abertos na mesa dele, em ordem, com a pena limpa ao lado. A última linha diz: *"Consumo diário reduzido em uma ração. M."* As pegadas saem pelo portão pequeno e não têm mochila.
Ele não fugiu. **Ele se subtraiu.**
Brida segue o rastro. A neve apaga cada marca um minuto depois. — Ele pesa pouco — ela diz. — Não vai longe. Nem demora.
> Chamar por ele => ym_chama
> Correr na direção do vento => [int 9 Sentidos Aguçados] ym_acha | ym_lobos
* animal | Deixar que Cinza ache => ym_acha
. O lobo cheira o livro de contas, espirra por causa da tinta e sai em linha reta, sem hesitar nem uma vez.

# ym_chama neve
Quem responde não é Matias. São lobos, na ravina, em volta de um vulto encolhido.
> Lutar => ym_acha ;; luta=L('neve',4,'tropeiro:26 tropeiro:24 tropeiro:22','brida')

# ym_lobos neve
Você acha os lobos antes de achar o homem. Eles também estavam procurando.
> Lutar => ym_acha ;; luta=L('neve',4,'tropeiro:26 tropeiro:24 tropeiro:22','brida')

# ym_acha neve MATIAS
Ele está sentado embaixo de um pinheiro, sem casaco. O casaco está dobrado ao lado, com um bilhete: *para quem servir*. Está fazendo contas em voz alta. — Sessenta vezes meia — murmura. — Menos um. Dá mais quatro dias. **Quatro dias.** Vocês não deviam ter vindo. Vão ter que comer mais por causa do esforço.
> Vestir o casaco nele e carregá-lo => ym_volta ;; fx=f.matias=3;K('Você carregou Matias de volta para casa.',3)
> "A conta está errada. Você esqueceu uma coisa." => ym_conta
> Deixá-lo. É a escolha dele => ym_deixa ;; fx=A.gen(e,-1);f.matias=-1;K('Você deixou Matias debaixo do pinheiro.',-5)

# ym_conta neve MATIAS
Isso o desperta. Ninguém nunca achou um erro nas contas dele. — Onde? — pergunta, indignado, com os lábios azuis. — Você esqueceu de contar quem ia ter que dividir a farinha sem você — responde. — Ninguém mais sabe fazer isso. Em dois dias, a gente se mata.
Matias pensa. Os olhos se movem, fazendo a soma. — É verdade — diz, horrorizado. — *É verdade.* — E deixa que você o levante.
fx: f.matias=3; K('Você provou a Matias que ele fazia falta.',4)
> Voltar => ym_volta

# ym_volta vila MATIAS
Dona Jora o põe perto do fogo e bate nele com a colher de pau, chorando, até ele prometer. A fortaleza inteira ouviu. No dia seguinte, há seis bilhetes em cima do livro de contas. São pedidos bobos: que ele confira uma soma, que explique uma divisão. As pessoas ficaram, de repente, muito ruins em aritmética.
fx: A.mor(e,1)
> Dormir => d4

# ym_deixa vila HELGA
Você volta com o casaco. Serve em Bruno. Helga olha para o bilhete, para você, e não diz nada. No livro de contas, com outra letra, alguém escreve o número do dia. Está errado. Ninguém percebe.
> Dormir => d4

~ f.lauro===1&&!['silencio','graos'].includes(e.fimk) :: **Lauro** recebeu uma caixa de tabaco com quatrocentas cartas e uma pena de coruja. Chegou a Hadrak no verão. Não sabia o que dizer, então consertou o trenó.
~ f.matias===3&&f.abriu&&!['silencio','graos','mentira'].includes(e.fimk) :: **Matias** ensina aritmética. O primeiro problema é sempre o mesmo: quanto pesa uma pessoa que falta?
~ f.empate&&f.abriu&&!['silencio','graos','mentira'].includes(e.fimk) :: **Um tabuleiro de botões** fica montado em cima do muro. A partida não acaba. É esse o combinado.
`,aj);
LIGAR('cerco',['d1_vence','d1_pega','d1_corta'],'d2','y_livro');
LIGAR('cerco','pa_nome','d4','y_xadrez'); }

/* ==================== A CIDADE QUE TOSSE ==================== */
CA('peste',`
@ TEC O tecelão da rua de cima | campones-07
@ PULGA Pulga | bandido-08
@ AURORA Irmã Aurora | curandeiro-04
@ TADEU Doutor Tadeu | curandeiro-02
@ VOCE Alguém com a sua voz | espectro-01
@ MOR Capitã Morgana | guarda-07

# r_tabuas vila TEC img=beco
ato: Dia 2 · Ao entardecer
obj: Decidir o que fazer com uma porta pregada.
No fim da tarde, vem do Cais, o bairro dos estrangeiros, um barulho de multidão. Você vai ver o que é. No caminho, ouve batidas. Uma casa da rua dos tecelões foi pregada por fora, com tábuas novas. Há três riscos na porta e, embaixo, uma palavra: *DOENTES*.
— Ainda estamos aqui! — diz uma voz de homem, lá dentro. — Somos dois! Eu e a menina! A gente não está mais com febre! **A gente não está mais com febre!** — Ele deve estar repetindo isso há dias. A rua inteira ouve. A rua inteira fechou as janelas.
Quatro vizinhos sentados na calçada em frente guardam a porta. Têm porretes. Um deles é uma senhora com um terço.
> Arrancar as tábuas => rt_vizinhos
> Perguntar pela fresta há quantos dias a febre passou => rt_pergunta
> "Eles estão certos. É mais seguro." Seguir => rt_segue ;; fx=K('Você deixou um pai e uma filha presos numa casa pregada.',-4)

# rt_pergunta vila TEC img=beco
— Cinco — ele responde. — A minha mulher morreu na sexta. Eu e a Rita suamos tudo e ficamos bons. — Pela fresta aparece um olho de criança. — Cinco dias, moç{o|a}. Acabou a água ontem.
Cinco dias. **Eles não estão doentes. Estão curados.** Em quarenta dias, ninguém na cidade tinha reparado que havia gente que ficava boa, porque ninguém tinha aberto uma porta para ver.
fx: f.curados=1
> Explicar isso aos vizinhos => [int 9 Carismático,Genialidade] rt_abre | rt_vizinhos
> Arrancar as tábuas => rt_vizinhos

# rt_vizinhos vila img=beco
— Se abrir essa porta — diz a senhora do terço, levantando-se com dificuldade —, morre a rua. Eu tenho quatro netos. — Ela não está com raiva. Está fazendo o que todo mundo faz naquela cidade: uma conta.
> Passar por eles => rt_abre2 ;; luta=L('vila',2,'saqueador:16:Vizinho saqueador:16:Vizinho saqueador:14:Vizinho')
> Prometer ficar de quarentena com eles se estiver errad{o|a} => rt_abre ;; fx=K('Você se ofereceu para ser trancad'+(e.h.g==='f'?'a':'o')+' com os doentes.',3)

# rt_abre2 vila TEC img=beco
Os porretes caem. Ninguém saiu muito machucado; eles batiam de olhos fechados. A senhora do terço está sentada no meio-fio, de costas para a porta, tapando os ouvidos, esperando que a morte saia.
> Arrancar a última tábua => rt_abre

# rt_abre vila TEC img=beco
fx: f.tecelao=1; f.curados=1; K('Você abriu uma porta pregada e provou que havia curados.',4)
Eles saem piscando. O pai tem trinta anos e cabelo branco. A menina olha para o céu e dá um espirro, por causa da luz, e a rua inteira recua um passo.
— Estou boa — ela informa. Vai até a senhora do terço, que não se mexe, dura de pavor. Rita põe a mão na testa dela, muito profissional. — A senhora também está — diz.
**Naquela noite, por toda a cidade, ouve-se um barulho novo: pregos sendo arrancados.**
> Continuar para o Cais => cais ;; fx=f.mortos-=15

# rt_segue vila img=beco
As batidas continuam até você dobrar a esquina. São regulares. Duas fortes, uma fraca. A fraca é mais embaixo.
> Continuar => cais

# r_delirio templo VOCE
ato: Dia 4 · Febre
obj: Atravessar a noite.
?f.tosse>=1&&!f.voceCurado? Às três da manhã, a febre chega de verdade. Você sabe que está no hospital. Também sabe que está em casa, aos sete anos, e que há alguém sentado aos pés da cama.
?!(f.tosse>=1&&!f.voceCurado)? Você não dorme há quatro dias. Às três da manhã, encosta a cabeça na parede do hospital por um segundo. Quando abre os olhos, está em casa, aos sete anos, e há alguém sentado aos pés da cama.
Tem a sua cara, mais cansada. — Vamos ver o que você descobriu — diz. — De verdade. Sem público. — Conta nos dedos. — Uma moça boa que mata. Um médico bom que é um monstro. <<v.q_bispo||v.n4_bispo?'Um bispo covarde que contou a verdade.':'Um noviço que morreu contente.'>> E você. **Você é o quê?**
> "Eu sou quem descobre." => rd_descobre
> "Eu ainda não sei." => rd_naosei
> "Eu quero ir para casa." => rd_casa

# rd_descobre templo VOCE
— E depois? — a pessoa pergunta. — Você descobre, escreve o relatório e pega a estrada. Nunca ficou para ver o que acontece com quem estava *dentro* do relatório. — Mostra uma pilha de papéis até o teto. — Tem nome aqui que você nem lembra.
> Olhar os papéis => rd_vultos

# rd_naosei templo VOCE
— Boa resposta — diz a sua própria voz, com alguma surpresa. — O outro investigador disse "sou inocente". Morreu na terça. — Puxa a coberta até o seu queixo. — Durma. Ainda tem um pedaço ruim.
> Fechar os olhos => rd_vultos

# rd_casa templo VOCE
— Eu também — a pessoa responde. As duas ficam quietas, olhando para uma rachadura no teto que tem forma de coelho. Você tinha esquecido o coelho.
> Fechar os olhos => rd_vultos

# rd_vultos sombras
O quarto se enche. São setecentas pessoas, de camisola, em silêncio. Querem a mesma coisa que quer todo mundo que está com febre: água, e que alguém segure a mão delas. São muitas. Você só tem duas mãos.
> Lutar para acordar => rd_acorda ;; luta=L('sombras',4,'vulto:22 vulto:22 vulto:20')
> Estender as duas mãos => rd_maos ;; fx=DOR(6);K('Você deu as mãos aos mortos, no delírio.',2)

# rd_maos sombras
Queima. *(Você perde 6 de vida.)* São mãos demais, umas por cima das outras. Depois de um tempo, o peso muda. Não estão puxando. **Estão segurando.** É só isso que ela sente, você entende, todos os dias. É por isso que não consegue parar.
> Acordar => rd_acorda ;; fx=f.entendeu=1

# rd_acorda templo PULGA
Há uma mão fria na sua testa. É pequena. — Você estava falando — diz Pulga. — Falou um monte de nome. — Ela está sentada aos pés da cama, com o boné torto. — Eu fiquei respondendo *presente*.
Pela janela, o céu está da cor de um hematoma que começa a sarar.
> Levantar-se => d5

~ f.tecelao&&['quatro','todos'].includes(e.fimk) :: **Rita, a filha do tecelão,** passou o verão batendo em portas pregadas. Achou quarenta e uma pessoas boas.
~ !f.tecelao&&f.curados===undefined&&['quatro','todos'].includes(e.fimk) :: **A casa da rua dos tecelões** foi aberta no outono. Havia marcas de unha na altura de um adulto e na altura de uma criança.
`);
LIGAR('peste','hub_p','cais','r_tabuas');
LIGAR('peste','noite4','d5','r_delirio');

/* ==================== SANGUE NA AREIA ==================== */
{ const fama=(e,n)=>{ e.f.fama=Math.max(0,Math.min(10,(e.f.fama||0)+n)); e.f.preco=Math.max(300,300+e.f.fama*140-(e.f.desconto?200:0)); };
CA('arena',`
@ CASSIA Cássia, a treinadora | mercenario-05
@ ZURI Zuri | soldado-08
@ IVO Ivo | mercenario-06
@ CAPA O dono da mina | bandido-03
@ PEQ Um menino coberto de pó | campones-07
@ TAREK Mestre Tarek | barbaro-06

# x_minas mina CASSIA
ato: Sexta semana · As minas de sal
obj: Acompanhar Cássia numa compra.
Uma vez por ano, Cássia vai às minas comprar. Leva um lutador, para mostrar aos donos o que se faz com a mercadoria. Este ano é você. Zuri pediu para ir. Não abriu a boca a viagem inteira.
É um buraco no chão, com uma escada em caracol. Sobe por ela um cheiro de sal e um barulho de marteladas pequenas. **São pequenas porque os martelos são pequenos.** São crianças.
— Tenho dinheiro para três — diz Cássia, sem olhar para você. — São umas oitenta lá embaixo. Escolha comigo. No ano passado escolhi sozinha e não dormi até a Páscoa.
> Descer => xm_desce
> "Eu não vou escolher." => xm_naovou

# xm_naovou mina CASSIA
— Eu também dizia isso — ela responde. — Aí eu ia embora de mãos vazias, e eram três a menos. — Põe um pé na escada. — Não escolher também é um jeito de escolher. Só que mais limpo.
> Descer => xm_desce

# xm_desce mina PEQ
Elas não param de martelar quando vocês entram. Têm a pele branca de sal e os olhos enormes. Só uma para: um menino de uns oito anos, com um pano na cabeça. — Vocês vieram ver a gente lutar? — ele pergunta. — Eu luto muito bem.
Está mentindo. O braço dele tem a grossura de um cabo de colher. Atrás dele, outros param também. Endireitam as costas. Fazem pose. **Cada um tenta parecer mais forte do que é, para ser levado.**
Zuri está parada na escada, com a mão na parede, num lugar em que há riscos a unha. São os dela.
> Escolher os três mais fortes => xm_fortes ;; fx=f.minas='fortes'
> Escolher os três mais fracos => xm_fracos ;; fx=f.minas='fracos';K('Você escolheu as três crianças mais fracas da mina.',2)
> Pedir a Zuri que escolha => xm_zuri
> "Cássia. E se a gente levasse todas?" => xm_todas ;; fx=f.minas='todas'

# xm_fortes mina CASSIA
São os que vão durar. É o que ela sempre faz. O menino do pano na cabeça relaxa os ombros devagar e volta a martelar. — Ano que vem eu vou estar maior — ele avisa.
> Subir => xm_volta

# xm_fracos mina CASSIA
Cássia abre a boca para dizer que é um desperdício e a fecha. São três. Um deles não consegue subir a escada, e você o leva nas costas. Ele dorme antes do décimo degrau, com a boca aberta no seu pescoço.
> Subir => xm_volta ;; fx=f.zuri=(f.zuri||0)+1

# xm_zuri mina ZURI
Ela leva muito tempo. Passa por cada criança, olha nos olhos, diz alguma coisa. No fim, volta sem apontar para ninguém. — Eu perguntei quem queria ir *por último* — explica Zuri. — Três levantaram a mão. — Aponta. — São esses. Quem pensa nos outros aqui embaixo morre primeiro.
fx: f.minas='zuri'; f.zuri=(f.zuri||0)+2; K('Você deixou Zuri escolher, e ela escolheu os generosos.',2)
> Subir => xm_volta

# xm_todas mina CAPA
O dono da mina ri até tossir. — *Todas*? — Então repara na sua cara e para de rir. Bate com o cabo do chicote num cano. Do fundo da galeria, vem um arrastar de correntes. — Eu tenho um segurança — ele explica. — Come muito, mas compensa.
Cássia suspira, estala o pescoço e tira o casaco. — Dezenove anos — murmura. — Dezenove anos esperando alguém fazer essa pergunta idiota.
> Lutar => xm_livres ;; luta=L('mina',5,'trollM:'+(f.zuri>=2?74:62)+' capataz:30',(f.zuri>=2?'zuri ':'')+'cassia')
> "Era só uma pergunta." Levar três => xm_volta ;; fx=f.minas='tres'

# xm_livres mina ZURI
fx: f.oitenta=1; fama0=0; K('Você tirou oitenta crianças da mina de sal.',8)
`.replace('fama0=0; ','')+`
O troll está sentado, com a mão na cabeça. Quando Zuri solta a corrente do tornozelo dele, ele olha para o pé, abana os dedos e vai embora pela galeria mais larga, sem olhar para trás.
São oitenta e três. Sobem a escada em fila, piscando. O primeiro a ver o céu é o menino do pano. Fica com a cabeça para trás até cair sentado. — É *alto* — ele reclama.
Cássia conhece um convento. Conhece três fazendas e uma padeira. **Tinha a lista pronta, no bolso, dobrada tantas vezes que estava se desmanchando.**
> Voltar para a arena => xm_volta

# xm_volta estrada CASSIA
?f.oitenta? — O Governador vai descobrir — diz Cássia, conduzindo a carroça vazia. — Dou uma semana. — Está assobiando. Você nunca a tinha ouvido assobiar. É muito desafinada.
?!f.oitenta? Três crianças dormem no fundo da carroça, uma em cima da outra. Cássia não assobia. Para na última curva, desce, vomita atrás de uma pedra e volta com a mesma cara. — Vamos — diz.
Zuri fala pela primeira vez no dia. — Eu contei os degraus — ela informa. — São cento e doze. Quando eu subi, eu achava que eram mil.
> Continuar => xm_noite

# xm_noite masmorra TAREK img=arena
Naquela noite, Mestre Tarek está sentado no pátio, no escuro, com um saquinho de couro no colo, cheio de dentes. — Me contaram das minas — ele diz. — Quer saber por que eu fui o segundo durante quarenta anos? — Escolhe um dente pequeno, de leite. — Este não é meu. É de um garoto que lutou comigo na primeira final. Ele tinha onze anos. Eu também. Se eu ganhasse, ele morria. **Descobri naquele dia que era possível perder com muita habilidade.**
Guarda o dente. — Ele abriu uma loja de queijos — conta o velho. — Mandou um queijo todo ano, até morrer.
> Ficar mais um pouco => fe_carta ;; fx=f.tarek=2
> Dormir => fe_carta

~ f.oitenta&&!['mascara','livre','dono'].includes(e.fimk) :: **As oitenta e três crianças** da mina ainda se cumprimentam na rua. O menino do pano virou astrônomo.
~ f.minas&&!f.oitenta :: **As crianças que ficaram na mina** treinaram a pose durante um ano inteiro.
`,{fama});
LIGAR('arena',['fe_deita','fe_trai','fe_vence'],'fe_carta','x_minas'); }

/* ==================== O COFRE ==================== */
{ const EQ={goro:'goroA',nuri:'nuriA',tom:'tomA',sete:'seteA'}, tem=(e,k)=>(e.f.eq||[]).includes(k), al=(e,q)=>(e.f.eq||[]).filter(k=>EQ[k]).slice(0,q).map(k=>EQ[k]).join(' ');
CA('cofre',`
@ DALILA Dalila | assassino-07
@ AMIRA Amira, a aguadeira | comerciante-06
@ GORO Goro | barbaro-08
@ KARIM Karim, filho de Amira | halfling-01
@ HAMUN Hamun | djinn-01
@ CART O dono da carteira | nobre-07

# z_rio vila KARIM img=mercado
ato: Dez dias para o Festival
obj: Fazer o reconhecimento da cidade.
Você passa um dia fingindo ser turista. É a melhor maneira de aprender uma cidade: perguntar a quem gosta dela. O filho de Amira, Karim, se oferece como guia por duas moedas. — Uma para mim e uma para o peixe — explica. — Que peixe? — O que eu ainda vou pegar.
Ele mostra tudo. A ponte de onde se pula. A pedra que parece um camelo. A escadaria em que as lavadeiras cantam, cada degrau uma voz. No fim da tarde, para diante do templo e baixa a voz: — Aqui dentro mora o coração do deus. **A gente não faz barulho, porque ele está dormindo.**
> Pular da ponte com ele => zr_pula ;; fx=f.pulouP=1
> "E se o coração sumisse?" => zr_sumisse
> Contar as janelas do templo enquanto ele fala => zr_janelas ;; fx=f.susp=Math.max(0,(f.susp||0)-1)

# zr_pula vila KARIM img=mercado
São seis metros. No ar, há um segundo em que você não está planejando nada. A água está morna e doce, e uma dúzia de meninos aplaude, porque adulto não pula. Karim dá a nota: — Sete. As pernas ficaram tortas.
Você sai pingando. Uma lavadeira lhe joga uma toalha sem parar de cantar. São quatro horas da tarde.
> Voltar para o esconderijo => zr_goro ;; fx=K('Você pulou da ponte com os meninos de Qarim.',1)

# zr_sumisse vila KARIM img=mercado
Ele ri da pergunta. Depois percebe que é de verdade e a leva a sério, com a testa franzida. — Aí a gente ia ter que procurar — decide. — Todo mundo. Até a minha tia. — E, olhando para você com pena: — Na sua cidade ninguém procura?
> Voltar para o esconderijo => zr_goro ;; fx=f.procura=1

# zr_janelas vila KARIM img=mercado
São catorze. Karim conta outra vez, para ajudar. — Quinze — corrige. — Tem uma pequenininha ali em cima, de gato. — Você lhe dá uma terceira moeda. Sente um gosto ruim e não sabe de quê.
> Voltar para o esconderijo => zr_goro

# zr_goro taverna
<<A.n(e)>0?'Naquela noite, a equipe janta junta pela primeira vez. É um desastre.':'Naquela noite, a equipe inteira janta junta: você e Dalila. Sobra cadeira.'>>
?A.tem(e,'goro')? Goro cozinhou. Trouxe a filha, Lila, de sete anos, que faz perguntas. — Vocês são ladrões? — ela quer saber. Silêncio. — Somos *mudanceiros* — improvisa o pai. — A gente muda coisas de lugar.
?A.tem(e,'tom')? Vaga-lume come em pé, em cima do armário.
?A.tem(e,'sete')? Sete-Dedos abre o vinho sem saca-rolhas, sem quebrar a garrafa e sem que ninguém entenda como.
?A.tem(e,'nuri')? Nuri põe um punhado de areia no prato e conversa com ele.
Dalila senta-se na ponta e observa um por um, com uma expressão que você só vai entender muito depois. É a de quem decora rostos.
> Fazer um brinde => zr_brinde
> Perguntar a Dalila o que ela tem => zr_dal

# zr_brinde taverna DALILA
— Ao trabalho limpo — você diz. — Ao *antes* — corrige Dalila, e os copos batem.
> Dormir => plano ;; fx=f.brindou=1

# zr_dal taverna DALILA
— Fome — ela responde. O prato está cheio. — Sabe do que eu gosto em você? — diz depois, baixo. — Você escolhe gente quebrada e nunca pergunta em que lugar. — Bebe. — Às vezes, devia perguntar.
> "Em que lugar, Dalila?" => zr_dal2
> Deixar para depois => plano

# zr_dal2 taverna DALILA
Por um instante, ela vai dizer. Você vê a frase inteira chegar até a boca dela. Então alguém derruba o vinho, todo mundo grita, e, quando você olha de novo, ela já está rindo com os outros.
> Continuar => plano ;; fx=f.quaseD=1

# z_tarso taverna CART
ato: O deserto · Uma miragem
obj: Não acreditar no que vê.
No calor da tarde, o horizonte se dobra, e você está em Tarso, seis anos atrás. Chove. Você e Dalila estão sentad{o|a}s embaixo de um toldo, rindo, com uma carteira aberta no colo.
`.replace('sentad{o|a}s embaixo','lado a lado embaixo')+`
Dentro há um desenho de criança: duas pessoas de mãos dadas e um sol com óculos. — Vamos devolver — você diz. — Vamos — ela concorda. É a memória mais feliz que você tem.
Mas agora você vê o que não viu na época. Do outro lado da rua, embaixo de um guarda-chuva preto, há um homem de olhos brancos. **Dalila também o viu.** O sorriso dela não muda. Só a mão, dentro da sua, fica fria.
> Seguir Dalila, depois que ela se despediu => zt_segue
> Ficar mais um pouco embaixo do toldo => zt_fica

# zt_segue vila DALILA img=beco
Ela dobra a esquina e para diante do cego. — Eu trouxe a carteira — diz. — Era do seu cobrador. Agora estamos quites. — Farid cheira o ar. — Era — responde. — Mas você ficou com a mão de alguém na sua, agora há pouco. Senti daqui. Isso vale muito mais.
Ela devia ter corrido. Olha para trás, para a esquina, para onde *você* estava. — Deixe {ele|ela} fora disso — diz Dalila. — **O que você quiser. Mas deixe {ele|ela} fora disso.**
Foram seis anos. Você era a dívida.
fx: f.eraEu=1
> Acordar => zt_mir

# zt_fica taverna DALILA
A chuva não molha. Ela encosta a cabeça no seu ombro. — A gente podia ficar aqui — diz a miragem, com a voz exata. — Ninguém tem sede aqui.
O toldo tem um furo por onde entra sol. A água da poça é areia.
> Levantar-se => zt_mir

# zt_mir deserto
Quando você pisca, há três delas. Três Dalilas de vestido verde, feitas de vento e poeira, estendendo copos cheios. Dentro dos copos há areia. As miragens daquele deserto não querem enganar ninguém. Só estão com sede.
> Lutar => zt_fim ;; luta=L('deserto',6,'miragem:30 miragem:28 miragem:28',A.al(e,2))
> Recusar os três copos, com educação => [int 9 Mente de Ferro,Carismático] zt_fim | zt_bebe

# zt_bebe deserto
fx: DOR(10)
Você chega a pôr na boca. *(Você perde 10 de vida.)* Cospe areia durante uma hora.
> Continuar => zt_fim

# zt_fim deserto
O vento muda. Sobra uma laranja, seca, do tamanho de uma noz, meio enterrada. Alguém passou por ali não faz muito tempo e a descascou inteira, numa tira só. Você só conhece uma pessoa que faz isso.
> Guardar a casca => o_aldeia

~ f.pulouP&&['chuva','ouvinte','doce'].includes(e.fimk) :: **Na ponte de Qarim** há um placar com notas. Alguém mantém o seu sete, com um asterisco: "pernas".
~ f.eraEu&&['chuva','ouvinte','doce','seco'].includes(e.fimk) :: **Uma carta sem remetente** chegou de Tarso. Dentro havia um desenho de criança: duas pessoas de mãos dadas e um sol com óculos.
`,{tem,al,n:e=>(e.f.eq||[]).length});
LIGAR('cofre','equipe','plano','z_rio');
LIGAR('cofre','sede1','o_aldeia','z_tarso'); }

/* ==================== DOZE INVERNOS ==================== */
{ const lim=(e,k,n,x)=>{ e.f[k]=Math.max(0,Math.min(x,(e.f[k]||0)+n)); }, aj={lig:(e,n)=>lim(e,'lig',n,12),raiva:(e,n)=>lim(e,'raiva',n,10),esc:(e,n)=>lim(e,'esc',n,10)};
CA('filha',`
@ MENINA A menina | campones-04
@ MOCA Sua filha | arqueira-02
@ OMA Oma, a vizinha | campones-06
@ INSP O inspetor da Ordem | sacerdote-04
@ BRAM Mestre Bram | bardo-03
@ TEO Teo | campones-01

# v_dois vila MENINA img=vila
ato: Segundo inverno · Uma palavra por dia
obj: Aprender a língua dela.
fx: f.inv=2; DORME(1); G(20)
Ela fala pouco, e do jeito dela. *Frio* é tudo o que é ruim. *Sopa* é tudo o que é bom. O cachorro de Oma é sopa. Tomar banho é frio. Durante meses, você tenta descobrir em qual das duas palavras está.
Num dia de degelo, ela traz para dentro de casa, com as duas mãos em concha, uma coisa que se mexe. É um rato com a pata quebrada. Põe em cima da mesa e olha para você, esperando. **Ela viu você consertar um telhado. Acha que você conserta tudo.**
> Fazer uma tala com um palito => vd_tala ;; fx=A.lig(e,2);K('Você pôs uma tala na pata de um rato.',1)
> "Não dá para consertar tudo." => vd_nao
> Dar o rato ao gato => vd_gato ;; fx=A.lig(e,-2);A.raiva(e,1);K('Você deu o rato ao gato na frente dela.',-3)

# vd_tala vila MENINA img=vila
Leva uma hora. As suas mãos foram feitas para lanças. O rato morde você duas vezes. Ela segura a lanterna, sem piscar. Quando acaba, o bicho anda em círculos com uma perna dura, furioso, vivo.
Ela olha para o rato. Olha para você. — Sopa — decide.
Você precisa sair um pouco, para ver se a lenha está bem empilhada.
> Voltar para dentro => vd_noite ;; fx=f.sopaPal=1

# vd_nao vila MENINA img=vila
Ela pensa nisso. Leva o rato para o canto, deita-se ao lado dele no chão e fica ali. De madrugada, você ouve um sussurro que não acaba. Está contando ao rato uma história comprida, sem palavras, só com o tom. Quando amanhece, ela mesma cava o buraco.
> Ajudar a cavar => vd_noite ;; fx=A.lig(e,1)

# vd_gato vila MENINA img=vila
É rápido. Ela não chora. Fica olhando para o gato e depois para você, com uma cara que você conhece do espelho. É a cara de quem acabou de aprender uma coisa útil.
> Continuar => vd_noite

# vd_noite taverna MENINA
Naquela noite, venta. Ela não diz que tem medo. Só aparece do lado da sua cama e fica parada, com o cobertor arrastando. — Frio — ela diz.
> Abrir espaço => vd_pergunta ;; fx=A.lig(e,1)
> "Volte para a sua cama, {nome}." => vd_pergunta ;; fx=A.lig(e,-1)

# vd_pergunta taverna MENINA
No escuro, muito depois, quando você acha que ela já dormiu, a voz pergunta: — Ela era sopa?
Você demora. A dragoa. A panela de sopa no fundo da caverna. — Era — responde. — Acho que ela era muito sopa.
A menina suspira, satisfeita por alguém finalmente concordar com ela.
> Dormir => inv3 ;; fx=A.esc(e,-1)

# v_insp biblioteca INSP
ato: Sétimo inverno · A inspeção
obj: Passar pela inspeção da Ordem.
fx: f.inv=7; DORME(1); G(30)
Uma vez por ano, um inspetor da Ordem visita as escolas. Este tem chapéu de aba larga, uma maleta e uma voz macia. As crianças ficam em fila. Ele passa diante de cada uma com uma vela acesa e observa a chama.
Os pais assistem do fundo da sala. Você está entre a parede e a mãe de alguém, com a mão na maçaneta. Mestre Bram sua tanto que a gola escureceu.
?!v.i6_teo? Na ponta da fila está Teo, o filho do moleiro, o melhor amigo dela. Faz caretas para a vela.
Faltam quatro crianças. A chama está reta. Faltam três. <<f.nome>> olha para trás, procurando você.
> Piscar para ela, para que respire => vi_pisca
> Derrubar uma prateleira => vi_barulho ;; fx=f.barulho=1
> Abrir a janela: vento apaga vela => vi_janela
* ar agua sombra | Apagar a vela sem que ninguém perceba => vi_passou ;; fx=A.lig(e,1)
. A chama se deita e morre. O inspetor acende outra. Morre. Na terceira, ele olha para o teto, aborrecido. — Que prédio mal construído — anota.

# vi_pisca biblioteca INSP
Ela respira. A vela chega. A chama treme, estica-se e **se inclina na direção dela, como uma flor**. O inspetor para. Leva a vela mais perto. Mais perto.
— Curioso — ele diz.
— É que eu soprei para dentro — responde Teo, em voz alta, do outro lado da fila. — Assim, ó. — E sopra para dentro, e depois para fora, e apaga a vela, e cospe um pouco na maleta. A turma inteira cai na gargalhada.
> Aproveitar a confusão => vi_passou ;; fx=f.teo=Math.max(1,f.teo||0)

# vi_barulho biblioteca INSP
São quarenta anos de cadernos no chão. O inspetor vai ajudar, porque é educado. Enquanto recolhe papéis, a fila anda dois lugares para a frente sem que ninguém a mande andar. **Vinte crianças, de comum acordo, em silêncio, passaram <<f.nome>> para o lado de quem já tinha sido visto.**
Elas sabiam. Todas elas. Fazia anos.
> Sair com ela => vi_passou ;; fx=K('As crianças da escola protegeram a sua filha.',1)

# vi_janela biblioteca INSP
— Feche, por favor — pede o inspetor, sem se virar. Você fecha. — Obrigado. — Ele fica olhando para você um segundo a mais. — O senhor{|a} já foi da Ordem, não foi? Tem o jeito. Fica sempre perto da porta.
> "Fui. Aposentei." => vi_dor
> "Não." => vi_dor

# vi_dor biblioteca INSP
— E o braço? — pergunta ele, com naturalidade. — O senhor{|a} o segura o tempo todo. — Todos se viram. Atrás do inspetor, a fila anda dois lugares, sem barulho, e <<f.nome>> passa para o lado de quem já foi visto.
— Reumatismo — você responde. Ele sorri. — Dá muito, em ex-caçadores — comenta. E anota alguma coisa que você não consegue ler.
> Ir embora com ela => vi_passou ;; fx=A.esc(e,1);f.anotado=1

# vi_passou estrada MENINA
No caminho de casa, ela chuta uma pedra. — O homem da vela é um daqueles do *faltam seis*? — pergunta. — É amigo deles. — Eu ia ser um problema? — Você pensa no que dizer. Já mentiu tanto para ela que as mentiras começaram a precisar de prateleira.
— Você não é um problema — responde. — Você é uma *resposta* que eles não querem.
Ela anda um bom pedaço chutando a pedra. — Gostei dessa — diz.
> Seguir => vi_lobos ;; fx=A.lig(e,1)

# vi_lobos estrada INSP
Na curva do moinho, dois homens esperam, encostados numa cerca. A maleta do inspetor está no chão. — Só um exame mais demorado — diz um deles. — A menina volta na primavera.
> "Corra para a casa do Teo. Agora." => vi_luta ;; fx=f.mandouCorrer=1
> Pô-la atrás de você => vi_luta

# vi_luta estrada
Ninguém volta na primavera. Você sabe disso. Já foi quem ia buscar.
> Lutar => vi_fim ;; luta=L('estrada',4,'escudeiro:28 escudeiro:26')

# vi_fim taverna OMA
?f.mandouCorrer? Você a encontra embaixo da mesa do moleiro, com Teo sentado na frente, segurando um rolo de macarrão. — Senha? — exige ele. Você não sabe. — "Sopa" — sopra ela lá de baixo.
?!f.mandouCorrer? Ela não disse uma palavra durante a luta. Em casa, pega a sua mão machucada, examina como quem entende do assunto e assopra. O ar que sai é quente. O corte fecha um pouco.
Oma enterra a maleta no canteiro das roseiras. — Eles vão mandar outro — diz. — Mas não este ano. — Bate a terra com a pá. — Você devia contar a ela, sabe? Enquanto é você quem conta.
> "Eu sei." => inv9 ;; fx=A.esc(e,1)
> "Ano que vem." => inv9 ;; fx=A.esc(e,1);A.raiva(e,1)

# v_cafe taverna MOCA
ato: Décimo segundo inverno · A véspera
obj: Passar mais um dia.
fx: f.inv=12; DORME(1)
O último dia comum é um dia comum. Você só vai saber depois. Ela queima o pão. Vocês discutem por causa do balde. Teo passa para emprestar um livro e fica três horas, e não fala do livro.
À tarde, ela serra lenha de costas para você. As duas saliências sob o casaco se mexem com o esforço. — Se eu virar outra coisa — diz <<f.nome>>, sem parar a serra —, como você vai saber que sou eu?
> "Pelo jeito de não gostar de cenoura." => vc_ri ;; fx=A.lig(e,1)
> "Eu não vou saber. Vou perguntar." => vc_perg ;; fx=A.lig(e,2);K('Você prometeu perguntar.',2)
> "Você não vai virar nada." => vc_nada ;; fx=A.lig(e,-1);A.raiva(e,1)

# vc_ri vila MOCA img=vila
A serra para. Ela tenta não rir e solta um ronco pelo nariz, que solta uma faísca, que acende um montinho de serragem. Vocês apagam com os pés, ao mesmo tempo, sem comentar.
> Entrar para jantar => vc_noite

# vc_perg vila MOCA img=vila
Ela larga a serra. Fica olhando para as próprias mãos. — *Ela* sabia falar — lembra <<f.nome>>. — Você podia ter perguntado. — Podia — você responde. — Desta vez eu pergunto.
Ela assente, uma vez, como quem assina um papel. Continua serrando.
> Entrar para jantar => vc_noite

# vc_nada vila MOCA img=vila
— Certo — ela diz. Serra mais três toras, em silêncio, com cortes perfeitos. A última pega fogo sozinha, e ela a apaga com a mão nua, antes que você veja. Você viu.
> Entrar para jantar => vc_noite

# vc_noite taverna MOCA
Jantam. Lavam a louça. Ela para na porta do quarto, com a vela na mão, mais alta do que você. — Boa noite — diz. Vai entrando. Volta. — O sal — acrescenta, muito séria. — Aquela vez. Eu não ia pedir o sal.
A porta se fecha. Do lado de fora, começa a nevar.
> Ficar acordad{o|a} => inv12 ;; fx=A.lig(e,1)

~ f.sopaPal&&['sopa','voo','gente'].includes(e.fimk) :: **"Sopa"** é a senha da casa até hoje. Três gerações a usam, e só uma sabe por quê.
~ f.barulho :: **A prateleira de Mestre Bram** foi pregada na parede com onze pregos. Ele diz que é uma homenagem.
`.replace(/\{nome\}/g,"<<f.nome>>"),aj);
LIGAR('filha','inv1','inv3','v_dois');
LIGAR('filha','ip_fim','inv9','v_insp'); LIGAR('filha','ip_conta','inv9','v_insp');
LIGAR('filha','inv11','inv12','v_cafe'); }

/* ==================== CINCO DIAS ATÉ A FORCA ==================== */
CA('forca',`
@ APR {nome} | arqueira-02
@ NOVA Bia, a aprendiz | bandido-08
# nv_apr vila NOVA img=beco
ato: Dia 5 · A capital, ao anoitecer
obj: Ensinar o ofício, ou não.
Na porta do depósito das cordas há uma garota de uns dezesseis anos, sentada num rolo de cânhamo. Levanta-se num pulo. — Eu sou a Bia — diz. — A sua aprendiz. Me escolheram na semana passada. **Disseram que você ia precisar de alguém para o lugar.**
?f.abriu? Você nunca pediu aprendiz. Pensa na segunda folha da carta. O juiz é um homem que planeja.
?!f.abriu? Você nunca pediu aprendiz. Pensa no lacre vermelho. O juiz é um homem que planeja.
Ela está com um capuz novo dobrado embaixo do braço. — Eu tenho uma lista de perguntas — avisa Bia. — A primeira é: dói?
> "Neles ou em você?" => na_doi
> "Volte para casa." => na_casa
> Ensinar as três regras => na_regras

# na_doi vila NOVA img=beco
Ela não tinha pensado na segunda parte. Abaixa a lista. — Meu pai fazia caixões — conta. — Todo mundo gostava dele. Ele dizia: *alguém tem que fazer, então que faça direito.* — Olha para o rolo de corda. — Eu achei que fosse igual.
> "Seu pai conversava com os clientes?" => na_conversa
> Mostrar o nó => na_no

# na_casa vila NOVA img=beco
— Eu não tenho — ela responde, sem drama. — É por isso que escolheram a mim. — <<v.es_lino?'*Alguém sem família importante.* A frase volta com outra voz. ':''>>Todos os que aquele homem escolhe têm isso em comum. Você tinha uma cadeira a menos na mesa.
> Sentar-se ao lado dela => na_conversa

# na_regras vila NOVA img=beco
Ela escreve: *corda nova, rosto coberto, não conversar*. Lê o que escreveu. — E a quarta? — Não tem quarta. — Mas e o que a gente faz *depois*? — pergunta Bia. — Quando chega em casa?
Dezenove anos. Ninguém nunca tinha lhe perguntado isso.
> "Eu entalhava apitos." => na_conversa ;; fx=f.apitos=1
> "Nada. A gente não faz nada." => na_conversa

# na_conversa vila NOVA img=beco
?v.na_doi? — O meu pai conversava — responde ela, depois de pensar. — Com os mortos. Enquanto media. *"O senhor é alto, seu Joaquim."* Eu achava engraçado. — Dobra e desdobra o capuz. — Se eu não fizer amanhã, vão pôr outra pessoa?
?!v.na_doi? — O meu pai fazia caixões — ela conta, depois de um tempo. — Conversava com os mortos enquanto media. *"O senhor é alto, seu Joaquim."* Eu achava engraçado. — Dobra e desdobra o capuz. — Se eu não fizer amanhã, vão pôr outra pessoa?
— Vão — você diz.
— E se *ninguém* fizer?
Lá na praça, o carpinteiro martela o último degrau. É uma pergunta muito simples. Você fica com ela na mão, como se fica com um objeto de que não se conhece a utilidade.
> "Não sei. Nunca ninguém tentou." => na_fim ;; fx=f.bia=1;K('Você deixou a aprendiz fazer a pergunta que você nunca fez.',2)
> "Alguém sempre faz." => na_fim

# na_no vila NOVA img=beco
São sete voltas. Ela aprende na primeira tentativa. Tem mãos boas. É horrível. — Assim? — pergunta Bia, orgulhosa, e então olha para o que está segurando e para de sorrir devagar.
> Desfazer o nó => na_conversa ;; fx=K('Você ensinou o nó e depois o desfez.',0)

# na_fim vila NOVA img=beco
Ela guarda a lista. — Eu trouxe pão — diz Bia. — Quer metade? — É um pão ruim, de quartel. Vocês o comem sentad{o|a}s em cima de mil metros de corda, olhando as luzes se acenderem.
`.replace('sentad{o|a}s em cima','lado a lado, em cima')+`
Quando ela vai embora, esquece o capuz no banco. Ou não esquece. Você corre os dedos pelo pano novo. Nunca foi usado. **Podia continuar assim.**
> Entrar na cidade => capital ;; fx=f.capuzNovo=1

~ f.bia&&!['oficio','capuz','preco','luvas','flores'].includes(e.fimk) :: **Bia** faz caixões. Conversa com os clientes. O capuz novo virou pano de limpar serra.
~ f.capuzNovo&&['oficio','preco'].includes(e.fimk) :: **Bia** voltou para buscar o capuz.
`.replace('@ APR {nome} | arqueira-02\n',''));
TODAS('forca','capital','nv_apr',['na_fim',...Object.keys(AV('forca').CENAS).filter(k=>/^ca_/.test(k))]);

/* equilíbrio dos combates, medido com ferramentas/testar-combates.js: vida extra para chefes de fim de história */
raiz.PESO={'cerco/monstro':1.45,'cerco/cap_luta':1.6,'arena/ma_santo':1.45,'arena/gov':1.25,'filha/ha_vira':1.75,'filha/d_sobe':1.8,'filha/ub_entra':1.4,'filha/i6_lago':1.25,'cofre/ff_luta':1.25,'cofre/on_luta':1.4,'cofre/a2_luta':1.25,'cofre/sd_poco':1.25,'cofre/deserto1':1.25,'forca/le_defende':1.35,'forca/ra_luta':1.15,
 'cerco/d1_alarme':.72,'cerco/d1_luta':.9,'cerco/mo_luta':.72,'cerco/h_caca':.92,'peste/p1_noite':.75,'peste/ac_duque':.5,'peste/gf_briga':.68,'peste/ta_luta':.92,'filha/i3_estrada':.72,'filha/pr_neve':.72,'filha/u_nevasca':.88,'filha/u_luta2':.8,'arena/qu_corta':.85,'cofre/j_salao':.8,'cofre/g5':.9,'sino/s_crias':.75,'sino/barao_luta2':.62,'sino/lev_frente':.85,'mares/fundo_visto':.85,'baile/leal':.8,'peste/no_luta':.75,'forca/n1_preso':.8,'sino/s_vigia':.95,'baile/e_reflexos':.88,'baile/b_bebados':.9};
for(const [k,p] of Object.entries(raiz.PESO)){ const [a,c]=k.split('/'), cena=AV(a).CENAS[c]; if(!cena) throw new Error('peso sem cena '+k); for(const o of cena.ops) if(o.luta){ const L=o.luta; o.luta=e=>{ const r=JSON.parse(JSON.stringify(typeof L==='function'?L(e):L)); for(const i of r.inimigos){ i[3]=i[3]||{}; i[3].pv=Math.round((i[3].pv||M.CRIATURAS[i[0]].pv)*p); } return r; }; } }
})(typeof window!=='undefined'?window:globalThis);
