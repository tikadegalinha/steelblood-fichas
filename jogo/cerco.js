/* O Último Pão de Hadrak: cerco de inverno. Comida, gente e moral são contadas dia a dia. */
(function(raiz){
'use strict';
const M=raiz.M, at=M.at;
Object.assign(M.CRIATURAS,{
 sitiante:{nome:'Sitiante',ret:'barbaro-03',a:[3,2,1],pv:28,def:8,mov:4,ac:[at('Machado de gelo',{d:1,mais:3})]},
 sitArq:{nome:'Arqueira sitiante',ret:'arqueiro-07',a:[2,3,1],pv:20,def:8,mov:4,longe:1,ac:[at('Flecha de osso',{attr:'agi',d:1,mais:3,alc:8})]},
 amotinado:{nome:'Soldado amotinado',ret:'soldado-01',a:[2,2,1],pv:26,def:9,mov:4,ac:[at('Lança',{d:1,mais:3})]},
 ulfo:{nome:'Ulfo',ret:'ferreiro-07',a:[4,2,1],pv:56,def:9,mov:4,ac:[at('Marreta',{d:2,mais:3})]},
 carnical:{nome:'Coisa do porão',ret:'carnical-01',a:[3,3,1],pv:44,def:9,mov:5,ac:[at('Unhas',{d:2,mais:2,ef:'paralisa',n:1,dif:9})]},
 yeti:{nome:'O que desce da montanha',sub:'Os antigos punham um lugar na mesa para ele',ret:'yeti-01',a:[5,2,2],pv:112,def:9,rd:1,mov:4,tam:2,chefe:1,ac:[at('Braços enormes',{d:2,mais:3}),at('Sopro da montanha',{attr:'int',tipo:'marca',forma:'cone',d:3,mais:4,alc:7,el:'Água',ef:'paralisa',cd:3}),at('Varrer',{d:1,mais:4,giro:1,cd:2})]},
 brida:{nome:'Brida',ret:'barbara-02',a:[4,3,1],pv:58,def:9,mov:5,ac:[at('Dois machados',{d:2,mais:3})]},
 helga:{nome:'Tenente Helga',ret:'cavaleira-02',a:[3,3,2],pv:60,def:10,mov:4,ac:[at('Espada da guarnição',{d:2,mais:3})]},
 helgaI:{nome:'Tenente Helga',ret:'cavaleira-02',a:[3,3,2],pv:54,def:10,mov:4,ac:[at('Espada da guarnição',{d:2,mais:2}),at('Estocada',{d:2,mais:7,cd:3})]}});
const A={dia:e=>{ const f=e.f; f.com=Math.max(0,f.com-(f.racao===0?1:f.racao===2?3:2)); if(f.com<=0){ f.gente=Math.max(8,f.gente-5); f.moral=Math.max(0,f.moral-2); } if(f.racao===0) f.moral=Math.max(0,f.moral-1); if(f.racao===2) f.moral=Math.min(10,f.moral+1); },
 com:(e,n)=>{ e.f.com=Math.max(0,e.f.com+n); }, mor:(e,n)=>{ e.f.moral=Math.max(0,Math.min(10,e.f.moral+n)); }, gen:(e,n)=>{ e.f.gente=Math.max(5,e.f.gente+n); }};
raiz.CONTAR({id:'cerco',nome:'O Último Pão de Hadrak',ret:'cavaleira-02',capa:'fortaleza-gelo',genero:'Sobrevivência · você decide quem come',sub:'O comandante morreu e deixou as chaves com você. Há sessenta e uma pessoas dentro da fortaleza, um exército do lado de fora, neve até as janelas e comida para nove dias.',pergunta:'Quem fica com as chaves?',botao:'Assumir o comando',morte:'fim_muralha',ajuda:A,
 loja:{nome:'O armeiro da fortaleza',fala:'— Moeda aqui não compra comida. Mas aço eu ainda tenho.'},
 medidas:e=>[['Dia',e.f.d||1],['Comida',(e.f.com??18)+' sacos',(e.f.com??18)<=5],['Gente',e.f.gente??61],['Moral',(e.f.moral??5)+' de 10',(e.f.moral??5)<=2]],
 relogio:e=>({tit:'O cerco',txt:`Dia ${e.f.d||1}. Há comida para ${e.f.com??18} meias rações. O passo da montanha só abre na primavera.`})},`
@ HELGA Tenente Helga | cavaleira-02
@ MATIAS Matias, o intendente | comerciante-09
@ BRIDA Brida, a caçadora | barbara-02
@ ULFO Ulfo, o ferreiro | ferreiro-07
@ PADRE Padre Anselmo | sacerdote-01
@ NINA Nina | halfling-01
@ JORA Dona Jora, a cozinheira | campones-06
@ COMAND Comandante Aldo | cavaleiro-04
@ PRES Erik, o prisioneiro | campones-01
@ SAVA Sava, chefe dos sitiantes | druida-02
@ MEDICA Doutora Íris | curandeiro-01
$ carta O comandante Aldo recebeu uma carta no dia em que morreu. Ela não estava entre as coisas dele.
$ celeiro Os números do celeiro não batem. Alguém tirou seis sacos de farinha nas últimas duas semanas.
$ criancas Os sitiantes têm crianças no acampamento. Exércitos não trazem crianças.
$ fome Do lado de fora também há fome. Eles não estão cercando a fortaleza. Estão presos do lado dela.
$ paz A guerra já tinha acabado quando você recebeu as chaves. A ordem era abrir os portões e acolher quem estivesse no passo. Alguém escondeu essa ordem.
$ preco A paz tinha uma condição: entregar quem mandou incendiar os celeiros do norte. Foi alguém desta fortaleza.
$ montanha Alguma coisa desce da montanha quando o inverno é longo demais. Os antigos deixavam comida para ela do lado de fora do muro.
$ tunel Há um túnel de gelo entre o poço da fortaleza e a encosta sul. Por ele passa uma pessoa de cada vez.

# inicio fort HELGA
ato: Dia 1 · Fortaleza de Hadrak
obj: Assumir o comando de Hadrak.
fx: f.com=18; f.gente=61; f.moral=5; f.racao=1; f.d=1
O comandante Aldo morreu às quatro da manhã. Às cinco, a Tenente Helga acordou você e pôs um molho de chaves na sua mão.
— Está no testamento dele — ela diz. — Você. Não eu. — Helga serviu ali durante doze anos. Você chegou no outono, com uma mensagem, e a neve fechou o passo antes que pudesse voltar. — Eu também não entendi.
Você olha pela seteira. Do lado de fora há fogueiras, muitas, em semicírculo. Dois meses de cerco. Do lado de dentro há sessenta e uma pessoas: vinte e quatro soldados, trinta e sete moradores que correram para lá quando a neve veio. **E dezoito sacos de farinha.** O passo só abre daqui a cinquenta dias.
> Ver o corpo do comandante => i_corpo
> Reunir todos no pátio agora mesmo => i_patio
> Contar a comida com as próprias mãos => i_celeiro
> "Fique você com as chaves, tenente." => i_helga

# i_helga fort HELGA
Ela olha para as chaves por tempo suficiente para você saber que as quer. — Não — responde Helga. — Se ele escolheu você, foi por algum motivo. Aldo nunca fazia nada sem motivo. — E, em voz mais baixa: — Eu preciso descobrir qual.
> Ficar com elas => i_patio ;; fx=f.helga=1

# i_corpo laboratorio MEDICA
`.replace('i_corpo laboratorio','i_corpo lab').replace(/ fort /g,' vila ')+`
fx: P('carta'); f.helga=(f.helga||0)
A Doutora Íris já lavou o corpo. — Coração — ela diz. — Tinha sessenta e oito anos e dava metade da ração dele para os outros. — Ela hesita. — Ele estava lendo alguma coisa quando aconteceu. Os dedos ficaram assim, dobrados. Precisei de força para abrir a mão. Mas, quando cheguei, já não havia nada nela.
Você olha para os dedos. No polegar há um resto de cera azul. **Azul é a cor dos correios do rei.** Nenhum mensageiro passa por aquele cerco há dois meses.
> "Quem chegou aqui antes da senhora?" => i_corpo2
> Ir para o pátio => i_patio

# i_corpo2 lab MEDICA
— O padre, para rezar. Matias, para anotar a morte nos livros. E Helga. — Ela cobre o rosto do comandante. — Helga estava segurando a outra mão dele.
> Ir para o pátio => i_patio ;; fx=f.susp=1

# i_celeiro masmorra MATIAS
fx: P('celeiro')
Matias, o intendente, é magro, limpo e muito nervoso. Seus livros são perfeitos: cada saco, cada data, cada assinatura. Segundo eles, há vinte e quatro sacos no celeiro.
Você conta de novo. São dezoito.
— Ratos — diz Matias, depressa demais. Você olha para o chão varrido. — Ratos que dobram os sacos vazios e os guardam? — Ele tira os óculos e os limpa numa camisa que já está limpa.
> Pressioná-lo => [int 9 Carismático,Sentidos Aguçados] i_mat_fala | i_mat_cala
> Guardar isso para depois => i_patio ;; fx=f.matias=1

# i_mat_fala masmorra MATIAS
fx: f.matias=2
— Eu não como — ele diz. — Juro pela minha filha. Eu descobri há dez dias e tive medo de contar ao comandante, porque a chave é só minha. — Os olhos dele estão molhados. — Alguém entra aqui à noite. Sem quebrar nada. Eu não durmo mais tentando descobrir quem.
> Mandar que ele não conte a ninguém => i_patio ;; fx=f.segredo=1
> Mandar que ele conte a todos, no pátio => i_patio ;; fx=f.aberto=1

# i_mat_cala masmorra MATIAS
— Eu refaço a conta — ele promete, fechando o livro contra o peito. — Vou refazer a conta quantas vezes for preciso. — Quando você sai, ouve o ferrolho correr por dentro.
> Ir para o pátio => i_patio ;; fx=f.matias=1

# i_patio vila HELGA
obj: Decidir a ração.
Eles estão todos ali, de pé na neve, respirando fumaça. Uma cozinheira com um bebê que não é dela. Um ferreiro do tamanho de uma porta. Uma caçadora com o rosto pintado de cinza, que olha para o muro, e não para você. Uma menina muito pequena, sozinha, com um gorro enorme.
Ninguém pergunta quem é você. Perguntam: — **Quanto?**
Dezoito sacos. Cinquenta dias. Você já fez a conta, e ela não fecha de jeito nenhum.
> Meia ração para todos, sem exceção => i_igual ;; fx=f.racao=1;K('Você deu a mesma ração a todos.',1)
> Um quarto de ração. Vai doer, mas dura => i_pouco ;; fx=f.racao=0;f.moral=3
> Ração inteira para quem luta, metade para quem não luta => i_soldado ;; fx=f.racao=2;f.classe=1;f.moral=5;K('Você decidiu que quem carrega uma lança come mais.',-2)
> Dizer a verdade: não vai dar => i_verdade ;; fx=f.racao=1;f.honesto=1;K('Você contou a todos que a comida não vai durar.',2)

# i_igual vila JORA
A cozinheira, Dona Jora, faz que sim com a cabeça. — Dá para fazer sopa — ela calcula. — Sopa engana. — E ninguém reclama, porque ninguém viu a sua panela, e todos resolveram esperar para ver.
> Dispensar todos => i_nina

# i_pouco vila ULFO
Um murmúrio. Ulfo, o ferreiro, dá um passo à frente e o chão parece notar. — Com um quarto eu não levanto a marreta — ele diz. — Sem marreta não tem portão. — Ele não está ameaçando. Está informando.
> Manter a decisão => i_nina
> Dar meia ração a quem trabalha pesado => i_nina ;; fx=f.racao=1;f.moral=4

# i_soldado vila JORA
Os soldados não olham para o lado. Os moradores, sim. Dona Jora ajeita o bebê no colo. — E ele? — ela pergunta. — Ele luta? — O bebê espirra.
> "Se o portão cair, ele não come nunca mais." => i_nina
> "Crianças comem igual aos soldados." => i_nina ;; fx=f.criancas=1;K('Você pôs as crianças na mesma ração dos soldados.',2)

# i_verdade vila PADRE
Você diz o número. Dezoito. Diz o outro. Cinquenta. Ninguém grita. É como se todos soltassem ao mesmo tempo uma coisa que estavam segurando.
— Obrigado — diz o Padre Anselmo, no silêncio. — O comandante nos dizia para ter fé. — Ele sorri um pouco. — É mais fácil ter fé com um número.
> Dispensar todos => i_nina

# i_nina vila NINA
Todos vão embora, menos a menina do gorro. Ela tem uns sete anos. Segue você pelo pátio, três passos atrás, pisando nas suas pegadas.
— Eu era do comandante — ela explica. — Eu levava os recados. Eu conheço todos os buracos. — Olha para as chaves na sua cintura. — Agora eu sou sua. Meu nome é Nina. **Eu como pouco.**
> "Então você é {o meu|a minha} mensageir{o|a}, Nina." => d1_noite ;; fx=f.nina=2;K('Você deu a Nina um posto e uma ração.',2)
> "Vá para perto do fogo com os outros." => d1_noite ;; fx=f.nina=1
> "Que buracos você conhece?" => i_buracos ;; fx=f.nina=2

# i_buracos vila NINA
fx: P('tunel')
Ela conta nos dedos. O buraco da chaminé grande. O buraco atrás do altar, onde o padre guarda vinho. O buraco do celeiro, que dá no telhado e em que só cabe *ela*. — E o do poço — diz Nina, baixando a voz. — Lá embaixo tem um caminho no gelo. Vai até o outro lado do muro. O comandante disse que era segredo de guerra.
> "Continua sendo." => d1_noite

# d1_noite vila BRIDA
ato: Dia 1 · Noite
obj: Passar a primeira noite na muralha.
Brida, a caçadora, está no alto do muro. Não é da guarnição. Entrou com os moradores, trazendo dois machados e nenhum parente.
— Olhe as fogueiras — ela diz. — Conte. — São sessenta. — Ontem eram sessenta e quatro. Antes de ontem, setenta. — Ela cospe para o lado. — Dois meses olhando. Eles nunca treinam. Nunca constroem torre. Nunca atacam com vontade. **Que tipo de exército é esse?**
Antes que você responda, há um barulho de gancho na pedra. Alguém está subindo o muro.
> Dar o alarme => d1_alarme ;; fx=f.alarme=1
> Esperar em silêncio que subam => [agi 9 Furtividade,Sentidos Aguçados] d1_espera | d1_luta
> Cortar a corda => d1_corta ;; fx=K('Você cortou a corda sem ver quem subia.',-2)
* luz fogo | Iluminar o muro de cima a baixo => d1_pega ;; fx=f.viuFome=1
. A luz desce pela pedra. Há três pessoas na corda. Não estão de armadura. Estão enroladas em cobertores, e uma delas é uma velha.
. Elas olham para cima, cegas, com as bocas abertas. A corda se solta do gancho. Duas caem na neve fofa e correm. A terceira fica pendurada no parapeito, pelas mãos.

# d1_alarme vila
O sino toca, e a fortaleza inteira acorda. Quando os soldados chegam, três vultos já pularam o parapeito. Não correm para o portão, como você esperava. Correm para a **cozinha**.
> Interceptá-los => d1_vence ;; luta=L('vila',1,'sitiante:18 sitiante:16 sitArq:12')

# d1_luta vila
Você pisa no gelo solto. Eles viram as cabeças ao mesmo tempo.
> Lutar => d1_vence ;; luta=L('vila',1,'sitiante:18 sitiante:16 sitArq:12','brida')

# d1_espera vila BRIDA
Você e Brida encostam na parede. Três vultos passam a um palmo de vocês. O último tosse, e é uma tosse que você conhece: é a mesma que ouve toda noite no dormitório.
Eles descem a escada na direção da cozinha. Não olham para o portão. Não olham para o arsenal.
> Seguir e ver o que querem => d1_pega ;; fx=f.viuFome=1
> Atacar por trás => d1_vence ;; luta=L('vila',1,'sitiante:18 sitiante:16 sitArq:12','brida','h')

# d1_corta vila BRIDA
A corda some na escuridão. Há um grito, depois um som abafado, depois nada.
De manhã, embaixo do muro, a neve tem três marcas. Brida desce para olhar e volta com uma coisa na mão. É uma meia cheia de casca de árvore. — Comida — ela diz. — A deles.
> Guardar a meia => d2 ;; fx=f.viuFome=1;P('fome')

# d1_vence vila HELGA
O último deles está de joelhos na porta da cozinha. É um rapaz ruivo, com os lábios rachados. Na mão não há arma nenhuma. Há uma concha.
— Um prisioneiro — diz Helga, chegando com a espada fora da bainha. — Não temos o que dar de comer a prisioneiro.
> "Prenda-o. Quero falar com ele." => d2 ;; fx=f.pres=1;K('Você poupou o prisioneiro.',2)
> "Então não teremos prisioneiro." => d2 ;; fx=f.pres=-1;K('Você mandou matar o prisioneiro desarmado.',-5)
> Levá-lo de volta ao muro e soltá-lo com um pão => d2 ;; fx=f.pres=2;A.com(e,-1);K('Você soltou o prisioneiro com um pão na mão.',4)

# d1_pega vila PRES
É um rapaz ruivo, com os lábios rachados. Não tenta fugir. Está olhando para a panela no fogo, com a sopa rala do dia seguinte, e a garganta dele se mexe sozinha.
— Só um pouco — ele pede. Fala a sua língua com sotaque do norte. — Não é para mim.
> Encher uma tigela => d2 ;; fx=f.pres=1;f.sopa=1;P('fome');K('Você deu sopa a um inimigo.',2)
> "Prendam-no." => d2 ;; fx=f.pres=1
> Deixá-lo levar a panela inteira e ir embora => d2 ;; fx=f.pres=2;A.com(e,-1);P('fome');K('Você deixou o inimigo levar a sopa do dia.',4)

# d2 vila NINA nivel
ato: Dia 3
obj: Governar a fortaleza.
fx: f.d=3; A.dia(e); DORME(1); e.horas=5
Nina acorda você puxando o seu dedo. — Todo mundo quer falar — ela diz. — Fiz uma fila. — E fez mesmo. Há uma fila no corredor.
?f.com<=12? A cozinheira passou a contar os feijões em voz alta.
Você aprende a primeira regra do comando: o dia tem menos horas do que gente.
> Atender => hub2

# hub2 vila NINA loja
ato: Dia 3 · A fila
obj: Resolver o que der. Não vai dar para tudo.
?e.horas>0? Dá para resolver **<<e.horas===1?'mais uma coisa':e.horas+' coisas'>>** hoje.
?e.horas<=0? Anoitece às três da tarde. O resto da fila vai embora sem reclamar, o que é pior.
> Falar com o prisioneiro => h_pres ;; uma ;; custa ;; se=f.pres===1
> Vigiar o celeiro à noite e pegar o ladrão => h_ladrao ;; uma ;; custa
> Sair com Brida para caçar => h_caca ;; uma ;; custa
> Ajudar Ulfo, o ferreiro, a reforçar o portão => h_portao ;; uma ;; custa
> Ir à enfermaria => h_enf ;; uma ;; custa
> <<T('carta')?'Procurar a carta azul nas coisas do comandante':'Mexer nas gavetas do comandante'>> => h_carta ;; uma ;; custa
> Fechar a fila e ir dormir => e6 ;; se=e.horas<=1

# h_pres masmorra PRES img=prisao
fx: P('criancas'); f.falouPres=1
Ele se chama Erik. Está sentado no canto mais longe da porta, para não tomar o calor de quem passa.
— O senhor{|a} acha que a gente é um exército — ele diz. — A gente também achava. No começo havia capitães. Foram embora no primeiro mês, com os cavalos. — Ele mostra os dedos: dois estão pretos. — Sobrou quem não tinha para onde ir. O passo fechou atrás de nós.
— Quantos são? — Ele pensa se deve responder. — Duzentos e poucos. Quase metade não tem idade para segurar uma lança. Minha irmã tem quatro anos. **Ela pergunta por que as pessoas do castelo não gostam da gente.**
> "Por que nunca disseram isso?" => hp_disse
> Levar isso a Helga => hub2 ;; fx=f.helga=(f.helga||0)+1
> "Você está mentindo para que eu abra o portão." => hub2

# hp_disse masmorra PRES img=prisao
— Dissemos — responde Erik, sem entender. — A Sava veio ao portão com um pano branco. Três vezes. Da última, atiraram nela.
Você nunca ouviu falar disso. Nem o livro do comandante tem uma linha sobre um pano branco. — Quem atirou? — Uma mulher — diz Erik. — De armadura.
> Guardar isso => hub2 ;; fx=f.susp=(f.susp||0)+1;f.pano=1

# h_ladrao masmorra
Você se deita atrás dos sacos, com uma manta, e espera. O frio tem um barulho. Por volta da meia-noite, há outro.
Uma tábua do teto se mexe. Um gorro enorme desce, depois dois pés pequenos. **Nina** enche uma meia de farinha com muito cuidado, sem derramar. Amarra. Põe a tábua de volta.
Você pode ver para onde ela vai. Ela não vai para a cama. Vai para a capela.
> Segui-la => hl_segue
> Pegá-la agora => hl_pega

# hl_pega masmorra NINA
Ela não grita. Fica olhando para a meia na própria mão. — Não é roubo — diz Nina. — É recado. O comandante mandava. Todo dia. Eu só continuei, porque ninguém falou para parar.
— Recado para quem? — Ela morde o lábio. Prometeu a um morto que não contaria.
> Prometer que não vai ficar brav{o|a} => hl_segue
> Trancá-la até que fale => hub2 ;; fx=f.nina=-1;P('celeiro');K('Você trancou Nina, de sete anos, numa despensa.',-4)

# hl_segue cripta NINA
fx: P('celeiro','tunel','fome'); f.ninaSabe=1
Atrás do altar há uma escada, e embaixo dela, o poço. Nina desce como um gato. No fundo há um túnel de gelo azul em que você precisa andar de joelhos.
Do outro lado, na encosta, há uma pedra chata. Ela põe a meia em cima e apita baixinho. Uma mão pequena sai da neve, pega a meia e deixa outra coisa no lugar. É um boneco de palha, sem um braço.
— É da Lili — explica Nina. — Ela tem quatro anos. A gente nunca conversou, porque é inimiga. Mas ela sempre deixa alguma coisa. — E então: — O comandante dizia que uma meia por dia não ganha nem perde guerra. Ele dizia que só **conta**.
> Deixar que continue => hub2 ;; fx=f.meia=1;A.com(e,-1);K('Você deixou Nina continuar levando farinha para o outro lado.',4)
> Proibir. São sessenta e uma bocas => hub2 ;; fx=f.meia=-1;K('Você proibiu a meia de farinha.',-2)
> Pôr duas meias => hub2 ;; fx=f.meia=2;A.com(e,-2);K('Você mandou o dobro de farinha para as crianças do outro lado.',5)

# h_caca neve BRIDA
Brida anda na neve sem afundar. Você afunda. Ela segue um rastro que você não vê, e o rastro leva a um alce morto. Está inteiro e congelado de pé, como uma estátua.
— Não foi lobo — ela diz. Põe a mão no pelo. — Não foi frio. Alguma coisa o assustou até o coração parar. — Em volta do animal há uma pegada. Uma só. Você cabe deitad{o|a} dentro dela.
— Minha avó punha um prato do lado de fora, nos invernos compridos — conta Brida. — Eu achava que era para os gatos.
Atrás de vocês, alguém arma um arco. São quatro sitiantes. Também estavam seguindo o alce.
> Oferecer metade da carne => [int 9 Carismático] hc_divide | hc_luta
> Lutar pelo alce => hc_vence ;; luta=L('neve',3,'sitiante:24 sitiante:22 sitArq:18','brida')
> Recuar e deixar o alce => hub2 ;; fx=P('montanha');A.mor(e,-1)
* animal | Mandar Cinza sentar entre os dois grupos => hc_divide
. O lobo se senta no meio, bem em cima do sangue congelado, e boceja. Ninguém sabe o que fazer com um lobo que boceja.
. Uma das arqueiras baixa o arco para rir. É um riso curto, enferrujado. Depois disso, fica difícil atirar em alguém.

# hc_divide neve BRIDA
fx: A.com(e,3); P('montanha','fome'); f.dividiu=1; K('Você dividiu a caça com os sitiantes.',3)
Ninguém guarda as armas, mas ninguém as levanta. Vocês cortam o alce em dois, com os mesmos gestos, dos dois lados do bicho. Uma mulher do lado deles tem um cobertor com uma flor bordada, igual à que se borda na sua vila.
Quando terminam, ela empurra o fígado para o seu lado. É a melhor parte. — Para quem estiver doente — diz.
> Voltar com a carne => hub2

# hc_luta neve
A palavra "metade" é quase igual em todas as línguas. Mas eles estão com fome demais para ouvir metades.
> Lutar => hc_vence ;; luta=L('neve',3,'sitiante:24 sitiante:22 sitArq:18','brida')

# hc_vence neve BRIDA
fx: A.com(e,6); P('montanha'); K('Você matou caçadores famintos pela carne de um alce.',-3)
Vocês voltam arrastando seis sacos de carne. No bolso de um deles, Brida achou uma lista de nomes, com um risco ao lado de cada um que já tinha comido naquela semana. Havia muitos sem risco.
Ela não mostra a mais ninguém. Mostra só a você.
> Voltar com a carne => hub2

# h_portao vila ULFO
Ulfo trabalha sem camisa a dez graus abaixo de zero. — Segura — ele diz, e você segura uma viga que pesa mais do que você.
— Este portão abre para dentro — ele resmunga, entre uma martelada e outra. — Isso é portão de casa, não de guerra. Hadrak era um **abrigo**. Está escrito em cima do arco, embaixo da neve. Ninguém lê. *"Quem vier do frio, entre."* — Ele cospe um prego. — Meu avô cobriu com reboco quando começou a guerra. Tinha vergonha.
> Terminar o reforço => hub2 ;; fx=f.portao=1;f.ulfo=1
> Pedir que ele tire o reboco => hub2 ;; fx=f.frase=1;f.ulfo=2;A.mor(e,1);K('Você mandou descobrir a frase em cima do portão.',1)

# h_enf lab MEDICA
Há onze pessoas em catres. Sete vão melhorar se comerem. Quatro não vão melhorar.
— Eu preciso que alguém diga em voz alta — fala a Doutora Íris. Ela não dorme há muito tempo. — Os quatro comem o mesmo que os outros. Se eu parar de dar comida a eles, os sete vivem. — Um dos quatro é um velho que assobia. Assobia agora. — Não vou decidir isso sozinha. Não me formei para isso.
> "Todos comem." => he_todos ;; fx=A.com(e,-1);K('Você não deixou que tirassem a comida dos que iam morrer.',2)
> "Dê aos sete." => he_sete ;; fx=A.gen(e,-4);f.quatro=1;K('Você mandou parar de alimentar quatro doentes.',-4)
> Ir até os quatro e perguntar a eles => he_quatro
* cura | Curar quem ainda dá para curar => hub2 ;; fx=A.mor(e,2);f.curou=1;K('Você curou os doentes da enfermaria.',4)
. Você vai de catre em catre até as suas mãos tremerem. Dos onze, dez se sentam. O velho continua deitado, mas para de assobiar para perguntar o que há para o jantar.
. — Você podia ter feito isso no primeiro dia — diz Íris. Não é uma queixa. Ela está sentada no chão, dormindo de olhos abertos.

# he_todos lab MEDICA
Ela faz que sim, e você percebe que era isso que ela queria ouvir e o que mais temia ouvir. — Então vou precisar de mais lenha — diz Íris. — E de um milagre pequeno.
> Voltar => hub2

# he_sete lab MEDICA
fx: A.mor(e,-1)
Íris anota. A mão dela é firme. À noite, o assobio para. A fortaleza inteira percebe, e ninguém pergunta.
> Voltar => hub2

# he_quatro lab MEDICA
fx: K('Você perguntou aos quatro doentes o que eles queriam.',2); A.mor(e,1); f.perguntou=1
O velho para de assobiar. — Eu tenho um neto na cozinha — ele diz. — Dê a minha parte a ele e diga que sobrou. — Os outros três se olham. Uma mulher de olhos fundos pergunta se pode comer hoje, só hoje, e parar amanhã.
Ela come devagar. Diz que está ótimo. É água com sal.
> Voltar => hub2 ;; fx=A.gen(e,-3);A.com(e,1)

# h_carta biblioteca HELGA
Você está com a gaveta do comandante aberta quando percebe que não está {sozinho|sozinha}. Helga está na porta. Não pergunta o que você procura.
— Aldo me ensinou a ler — ela diz. — Eu tinha quinze anos e assinava com um xis. — Ela anda até a janela. — Se você achasse uma coisa que acabasse com tudo pelo que lutou, mostraria a alguém?
Embaixo da escrivaninha há um pedaço de cera azul, partida. Azul é a cor dos correios do rei. A carta que ela fechava não está em lugar nenhum.
> Mostrar a cera a ela => [int 9 Carismático,Sentidos Aguçados] hk_sabe | hk_nega
> Guardar a cera e fingir que não viu nada => hub2 ;; fx=P('carta');f.cera=1

# hk_sabe biblioteca HELGA
fx: P('carta'); f.susp=(f.susp||0)+2; f.cera=1
Ela olha para a cera por um segundo a mais do que devia. — É do ano passado — responde Helga. Aldo limpava aquela escrivaninha todos os dias.
— Tenente — você diz. Ela já está no corredor. — **Depois do inverno** — ela responde, sem se virar. — Eu conto depois do inverno. Prometo. Só preciso que estas pessoas cheguem lá com raiva de alguém. Raiva esquenta.
> Deixá-la ir => hub2

# hk_nega biblioteca HELGA
fx: P('carta'); f.cera=1; f.susp=(f.susp||0)+1
— Não sei o que é isso — ela diz. É a primeira vez que você vê Helga desviar o olhar.
> Voltar => hub2

# e6 vila MEDICA
ato: Dia 6 · A neve em cima
obj: Tirar os soterrados.
fx: f.d=6; f.soter=0
O teto do dormitório cede às três da tarde. Não há barulho de madeira quebrando. Há um suspiro, e depois um silêncio comprido, com poeira branca no lugar de um quarto.
Embaixo há catorze pessoas. A Doutora Íris encosta o ouvido na neve e levanta dois dedos: ouve batidas em **dois** lugares. — À esquerda são os catres dos soldados — ela diz. — À direita ficava a família do padeiro. — Olha para as suas mãos. — O ar dura uns vinte minutos. Vocês são seis com pás.
> Cavar à esquerda. Os soldados seguram o muro => e6_esq ;; fx=f.soter=1;A.gen(e,-4);K('Você cavou primeiro onde estavam os soldados.',-2)
> Cavar à direita. Há crianças ali => e6_dir ;; fx=f.soter=2;A.gen(e,-3);K('Você cavou primeiro onde estavam as crianças.',2)
> Dividir as pás => [for 10 Forte] e6_dois | e6_meio
> Chamar todos, até os doentes. Cavar com panelas => e6_todos ;; se=f.moral>=5
* fogo terra | Abrir a neve com o seu poder => e6_dois ;; fx=A.mor(e,2)
. A neve abre como uma porta de dois lados. A água escorre pelos degraus, fumegando.
. Ninguém diz obrigado. Estão ocupados demais puxando braços. Mais tarde, você encontra na sua porta um cobertor dobrado com muito capricho.

# e6_esq vila HELGA
Saem oito, um por um, azuis e vivos. Bruno, o sargento, é o último. Está abraçado a um rapaz de dezesseis anos e não larga.
As batidas do outro lado eram fracas e regulares. Param enquanto vocês ainda estão tirando o terceiro soldado. O padeiro tinha posto o filho menor em cima dos ombros, para que ficasse mais perto do ar. — Estava quase — diz Íris. — Faltava um palmo.
Helga cobre o menino com a capa. — Você fez certo — ela diz. — Eu teria feito igual. — Vindo dela, você não sabe se é um consolo.
> Continuar => e8

# e6_dir vila MEDICA
Você ouve o choro antes de ver. O padeiro segura o filho menor em cima dos ombros, com a neve no queixo. Saem todos os seis.
Quando chegam ao outro lado, quatro soldados estão mortos, em fila, com os braços entrelaçados. Bruno, o sargento, está vivo. Olha para as crianças enroladas nos cobertores e depois para você. — Está certo — ele diz. — Está certo. — A segunda vez sai diferente da primeira.
> Continuar => e8 ;; fx=f.brunoRaiva=1

# e6_dois vila MEDICA
fx: K('Você tirou catorze pessoas vivas de baixo da neve.',4); A.mor(e,1)
Catorze. Íris conta duas vezes, tocando a cabeça de cada um, como se faz com ovos. O padeiro beija a pá. Bruno beija o padeiro. Ninguém sabe direito o que fazer com tanta sorte.
> Continuar => e8

# e6_meio vila MEDICA
fx: A.gen(e,-4); f.soter=3; DOR(4)
Você cava até as unhas saírem. *(Você perde 4 de vida.)* Três pás de cada lado são pouco para os dois. Saem dez.
Dos quatro que ficaram, dois são de um lado e dois do outro. — Foi justo — diz Íris, enxugando a testa. E depois, com horror: — Eu acabei de dizer que foi *justo*.
> Continuar => e8

# e6_todos vila JORA
fx: K('A fortaleza inteira cavou com panelas e tirou todos de baixo da neve.',4); A.mor(e,2)
Quarenta pessoas, com panelas, bacias, um elmo, as mãos. O velho que assobia cava de joelhos e assobia para marcar o ritmo. **Saem os catorze.**
Naquela noite, dormem todos juntos na capela, empilhados. Alguém ronca. Alguém reclama. É a primeira noite quente do cerco.
> Continuar => e8

# e8 neve BRIDA
ato: Dia 7 · O trenó do lago
obj: Buscar o trenó de grãos afundado no lago.
fx: f.d=7
Brida sabia de uma coisa e não queria contar. — No outono, um trenó de cevada passou pelo gelo do lago antes da hora — ela diz, por fim. — Afundou metade. O condutor congelou sentado. São umas quatro horas a pé. — Ela esfrega as mãos. — O gelo está grosso agora. Acho.
?f.pres===1? — Eu sei onde é — diz uma voz lá embaixo, pela grade. É Erik, o prisioneiro. — O condutor era meu tio.
> Ir com Brida e levar Erik como guia => e8_lago ;; se=f.pres===1 ;; fx=f.erikGuia=1;K('Você confiou em Erik fora da cela.',2)
> Ir só com Brida => e8_lago
> Mandar os moradores mais fracos. Se caírem, são menos bocas => e8_fracos ;; fx=K('Você mandou os mais fracos andarem sobre o gelo.',-7)

# e8_fracos neve BRIDA
Vão seis. Voltam quatro, com dois sacos. Ninguém conta o que aconteceu no lago. Um deles, um professor, devolve a você as luvas emprestadas. — Obrigado — ele diz, com muita educação. — Elas não eram do meu número. — Nunca mais fala com você.
fx: A.gen(e,-2); A.com(e,2); A.mor(e,-2)
> Continuar => solst

# e8_lago neve BRIDA
O lago é uma folha branca, sem uma marca. No meio, há uma ponta de madeira e, sentado nela, um homem coberto de gelo, com as rédeas na mão. Parece esperar alguém abrir uma porteira.
O gelo canta embaixo dos seus pés. É um som bonito. Brida para. — Quando cantar grosso, corre — ela explica. — Quando ficar quieto, reza.
> Rastejar até o trenó, com uma corda na cintura => [agi 9 Acrobacia] e8_pega | e8_cai
> Quebrar o gelo em volta e puxar tudo com força => [for 10 Forte] e8_pega | e8_cai
> Pedir licença ao homem sentado antes de mexer => e8_licenca
* agua | Engrossar o gelo com um toque => e8_pega ;; fx=f.gelo=1
. O gelo fica azul, depois preto, depois duro como o chão de uma igreja. Para de cantar.
. — Isso é trapaça — diz Brida, encantada, e dá um pulo no mesmo lugar, para experimentar.

# e8_licenca neve BRIDA
fx: f.licenca=1
Você tira o gorro diante dele. Diz que há sessenta pessoas com fome e outras duzentas do outro lado do muro. É bobagem. Brida não ri.
?f.erikGuia? Erik se ajoelha, tira as rédeas dos dedos do tio, um por um, e as enrola no próprio pulso. — Ele chegou — diz. — Pode descer agora.
A corda se solta com facilidade, como se alguém tivesse parado de segurar.
> Puxar o trenó => e8_pega ;; fx=K('Você pediu licença a um morto.',1)

# e8_cai neve
fx: DOR(8)
O gelo fica quieto. Depois não há mais gelo. A água é tão fria que não parece água. Parece um grito. *(Você perde 8 de vida.)*
?f.erikGuia? A mão que agarra o seu colarinho tem dois dedos pretos. **Erik podia ter corrido.** Estava solto, a cem passos da própria gente. Ele puxa você para fora e fica deitado ao seu lado, batendo os dentes. — Minha irmã ia ficar brava — ele explica.
?!f.erikGuia? Brida puxa você pela corda, xingando em três línguas. Tira as próprias peles e as joga em cima de você.
> Puxar o trenó, tremendo => e8_pega

# e8_pega neve BRIDA
fx: A.com(e,5)
São cinco sacos de cevada. Molhados, congelados, perfeitos. Brida cheira um deles de olhos fechados.
Vocês já estão na margem quando ela ergue a mão. Há lobos no bosque. Não uivam. Seguem vocês há uma hora, muito magros, em leque. E na frente deles, de pé, há uma coisa que já foi um soldado, com neve no lugar dos olhos.
> Lutar pelo trenó => e8_fim ;; luta=L('neve',3,'zumbi:30:Soldado_congelado lobo:22:Lobo_magro lobo:22:Lobo_magro',"brida")
> Soltar um saco e correr => e8_fim ;; fx=A.com(e,-1);f.lobos=1

# e8_fim neve BRIDA
?f.lobos? Os lobos param no saco. O soldado congelado continua andando atrás de vocês, sem pressa, até o portão. Bate duas vezes. Depois se deita na neve, como quem finalmente chegou em casa.
?!f.lobos? No casaco do soldado há uma insígnia de Hadrak. — Era do turno da noite — diz Brida. — Saiu em novembro para mijar. — Vocês o levam junto, em cima da cevada.
Na volta, os sinos tocam. Alguém conta os sacos em voz alta, e um pátio inteiro conta junto.
?f.erikGuia? Erik estende os pulsos para as algemas, sem que ninguém peça.
> Tirar as algemas dele de vez => solst ;; se=f.erikGuia ;; fx=f.erikLivre=1;K('Você soltou Erik dentro da fortaleza.',3)
> Guardar a cevada => solst

# solst vila PADRE
ato: Dia 8 · A noite do solstício
obj: Decidir o que fazer com uma noite.
fx: f.d=8; f.sol=1
É a noite mais comprida do ano. Em Hadrak, sempre foi festa: um lampião em cada janela, uma canção, um bolo de frutas. O padre veio perguntar o que você quer fazer. — Temos óleo para um lampião — diz. — E uma ameixa.
Do lado de fora, as fogueiras estão muito baixas.
> Acender o lampião no alto do muro => so_luz ;; fx=A.mor(e,1)
> Cantar => so_canta
> Usar a noite para atacar o acampamento de surpresa => so_ataca ;; nota=Helga tem um plano
> Mandar todos dormirem. Festa gasta comida => so_dorme ;; fx=A.mor(e,-1)

# so_luz vila PADRE
Um lampião só, no alto do muro, na noite mais escura do ano. Ele balança com o vento.
Passa um tempo. Então, do outro lado, alguém levanta uma tocha acima da cabeça. Segura até o braço cansar. Outra pessoa pega a tocha e continua segurando. **Fazem isso a noite toda.**
> Ficar olhando => so_canta

# so_canta vila JORA
Dona Jora começa. A voz dela é um desastre. É uma canção de ninar, muito velha, sobre uma casa com a porta aberta. As pessoas entram no segundo verso, uma por uma.
No terceiro, você percebe que há vozes demais. O som está vindo **dos dois lados do muro**. A letra é diferente. A música é a mesma. Na parte do refrão, eles fazem uma segunda voz, como se tivessem ensaiado juntos a vida toda.
Quando acaba, ninguém se mexe. Helga está de costas, com a testa na pedra.
> Cortar a ameixa em sessenta pedaços => so_ameixa ;; fx=A.mor(e,2);K('Você repartiu uma ameixa entre toda a fortaleza.',1)
> Jogar a ameixa por cima do muro => so_joga ;; fx=A.mor(e,1);f.ameixa=1;K('Você jogou a última fruta para o lado de fora.',3)

# so_ameixa taverna NINA
São sessenta pedaços do tamanho de uma unha. Nina põe o dela na boca e não mastiga. Fica assim a noite toda, falando esquisito. — Ainda tem — ela informa, a cada hora.
> Dormir => d3

# so_joga vila NINA
Ela some no escuro. Há um silêncio espantado. Depois, uma voz de velha grita alguma coisa.
— O que ela disse? — você pergunta. Nina escuta com a mão em concha. — Ela perguntou se tem *caroço* — responde. — Eles querem plantar.
> Dormir => d3

# so_dorme vila PADRE
O padre apaga o lampião com os dedos. — Eu entendo — ele diz. Do outro lado do muro, começam a cantar. É a mesma música que se canta em Hadrak. Na fortaleza inteira, as pessoas ficam deitadas no escuro, de olhos abertos, **mexendo os lábios**.
> Dormir => d3

# so_ataca neve HELGA
Helga já escolheu dez homens. — Estão cantando — ela diz. — Nem vão ouvir. — E estão mesmo. A canção chega pelo vento. Um dos soldados começa a acompanhar baixinho e se interrompe, envergonhado.
Vocês estão a trinta passos. Os que cantam estão de mãos dadas em volta de uma fogueira de nada. Os guardas são três, e um deles usa muletas.
> Dar o sinal => so_mata ;; fx=K('Você atacou o acampamento durante uma canção.',-7) ;; luta=L('acampamento',3,'sitiante:26 sitiante:26 sitArq:20','helga','h')
> Fazer sinal para voltar => so_volta ;; fx=K('Você desistiu do ataque a trinta passos da fogueira.',2)

# so_mata acampamento HELGA
fx: A.com(e,1); A.mor(e,-1); f.massacre=1
Os outros correram para a neve. A música parou no meio de um verso. Vocês revistam as barracas procurando mantimentos.
Encontram um saco. Dentro há raízes, cascas e quarenta bonecos de palha, um para cada criança. Era a noite do solstício para eles também. Helga segura um dos bonecos. **A mão dela treme tanto que a palha solta.**
> Voltar => d3

# so_volta neve HELGA
Helga não discute. Fica para trás, na neve, ouvindo. Quando alcança vocês, tem o rosto molhado. — O vento — ela explica.
> Voltar => d3

# e12 taverna NINA
ato: Dia 12 · Um parto
obj: Ajudar no parto.
fx: f.d=12
Uma mulher dos que chegaram por último, Rute, entra em trabalho de parto com um mês de antecedência. Íris está com febre e mal fica de pé. — Está virado — ela diz. — Eu preciso de alguém com mão pequena, ou de alguém com coragem.
Nina olha para as próprias mãos.
> "Nina, você consegue?" => pa_nina ;; se=f.nina>=1 ;; fx=f.partoNina=1
> Fazer você mesm{o|a}, com Íris orientando => [int 9 Genialidade,Sentidos Aguçados] pa_eu | pa_ruim
> Buscar uma parteira do outro lado do muro => pa_norte ;; nota=Pelo túnel, à noite ;; se=T('tunel')||f.erikLivre
* cura luz | Pôr as mãos na barriga dela => pa_eu ;; fx=K('Você fez nascer uma criança no meio do cerco.',3)
. Você sente o bebê como quem sente um peixe na rede. Ele se vira sozinho, devagar, na direção do calor.
. — Isso — diz Íris, espantada. — Isso. Mais uma vez, Rute.

# pa_nina taverna NINA
fx: f.bebe=1; K('Nina ajudou uma criança a nascer.',2); A.mor(e,2)
Ela lava as mãos três vezes. Não fecha os olhos. — Achei um pé — informa Nina, no tom com que entrega recados. — Agora achei o outro. — Rute grita. Nina não. — Ele disse que já vem.
É uma menina. Pesa menos do que um pão. Nina a segura com os braços esticados, sem respirar, e olha para você. — Ela também vai ter ração? — pergunta.
> "Vai." => pa_nome

# pa_eu taverna MEDICA
fx: f.bebe=1; A.mor(e,2)
Dura até o amanhecer. No fim, há mais uma pessoa em Hadrak. É a única vez que o número sobe.
> Segurá-la perto do fogo => pa_nome

# pa_ruim taverna MEDICA
fx: f.bebe=1; A.gen(e,-1); A.mor(e,1); f.ruteMorta=1
A menina vive. Rute, não. Pediu para segurar a filha antes e segurou. Depois os braços foram ficando frouxos, e Íris pegou a criança no ar.
— Você fez tudo certo — diz Íris. — Às vezes é isso que é tão ruim.
> Segurar a menina perto do fogo => pa_nome

# pa_norte acampamento SAVA
fx: f.bebe=1; f.parteira=1; K('Você atravessou o muro para buscar uma parteira inimiga.',4); A.mor(e,2)
A parteira é a própria chefe deles, uma velha chamada Sava, com uma cicatriz de flecha no ombro. Ela ouve, pega uma sacola e vem. Não faz nenhuma pergunta.
Passa a noite de joelhos ao lado de Rute. Ninguém entende as palavras dela, e todos entendem o que ela diz. Pela manhã, limpa a menina, embrulha e a põe nos braços da mãe. Na saída, para diante do portão, do lado de dentro, e passa a mão na madeira. — É grosso — ela comenta. E volta pelo túnel.
> Ver o bebê => pa_nome ;; fx=P('criancas')

# pa_nome taverna JORA
Todos querem ver. Passam em fila. Até Bruno. Até Matias, que toca o pé dela com um dedo e sai depressa.
— Precisa de um nome — diz Dona Jora. Olham para você. É o tipo de coisa que quem tem as chaves decide.
> "Primavera." => d4 ;; fx=f.nomeB='Primavera'
> "Alda, por causa do comandante." => d4 ;; fx=f.nomeB='Alda'
> "A mãe escolhe. Ou ela mesma, quando crescer." => d4 ;; fx=f.nomeB='a menina sem nome'

# e17 taverna ULFO nivel
ato: Duzentas e sessenta pessoas
obj: Fazer caber todo mundo.
fx: f.d=17
Na primeira noite, ninguém dorme. São pessoas demais e medo demais. Os de Hadrak se deitam de um lado do salão. Os do norte, do outro. No meio há um corredor vazio, da largura de uma pessoa, e ninguém o atravessa.
Ulfo deu falta de um machado. Um homem do norte deu falta de um cobertor. Às duas da manhã, os dois estão de pé, gritando em línguas diferentes, e as pessoas começam a se levantar atrás de cada um.
> Procurar o machado e o cobertor => [int 9 Sentidos Aguçados] ja_acha | ja_briga
> Deitar-se no meio do corredor vazio => ja_deita
> Separar os dois à força => ja_briga
* trevas ar mente | Apagar todas as luzes de uma vez => ja_deita
. No escuro completo, ninguém sabe quem é de onde. As vozes param. Alguém tropeça, pede desculpa, e a desculpa é igual nas duas línguas.
. Quando a primeira vela volta a acender, as pessoas estão sentadas onde caíram, todas misturadas. **Ninguém volta para o seu lado.**

# ja_acha taverna NINA
O machado está embaixo da escada, cortando lenha para uma casinha de palha. O cobertor é o telhado. Dentro há sete crianças, dormindo em pilha, quatro de um lado e três do outro. Você não consegue dizer quais.
Ulfo olha. O homem do norte olha. Ulfo tira a própria capa e a põe em cima do telhado, porque estava entrando vento.
> Deixá-los dormir => cap

# ja_deita taverna JORA
Você se deita no corredor, no chão, com a cabeça na mochila. Ninguém entende. Você fecha os olhos.
Um tempo depois, alguém se deita do seu lado esquerdo. É Dona Jora, pelo cheiro de sopa. Outro alguém se deita do lado direito. É Sava, a chefe dos que vieram de fora, e ela ronca. Pela manhã, não há mais corredor.
> Levantar-se => cap ;; fx=K('Você dormiu no meio do salão, entre os dois povos.',2)

# ja_briga taverna ULFO
fx: DOR(6)
Você leva o soco dos dois. *(Você perde 6 de vida.)* É tão ridículo que alguém ri. Depois o homem do norte ri. Ulfo é o último. Ri como quem não lembra direito como se faz.
Mais tarde, acham o machado e o cobertor embaixo da escada. Eram sete crianças fazendo uma casa.
> Pôr gelo no olho => cap

# cap vila BRIDA
ato: Os cavalos
obj: Defender o portão de quem abandonou os outros.
fx: f.d=18
Brida ouve primeiro. São cascos. Sava empalidece quando vê os estandartes. — São os nossos capitães — ela diz. — Os que levaram os cavalos e a comida no primeiro mês e nos deixaram aqui.
Vinte homens bem alimentados param diante do muro. O da frente tem uma capa de urso. — Soubemos que abriram a porta — ele grita. — Muito obrigado! Viemos buscar **o que é nosso**: as mulheres que sabem costurar, os rapazes que servem para soldado e qualquer grão que haja aí. Os velhos podem ficar.
Todos olham para você. Uns do seu lado do pátio, outros do outro. Um mensageiro do norte repete as palavras em voz baixa para quem não entendeu.
> "Aqui dentro não há nada que seja seu." => cap_luta
> Perguntar a Sava o que ela quer fazer => cap_sava
> Entregar alguns do norte em troca de paz => cap_entrega ;; fx=A.gen(e,-9);K('Você entregou nove pessoas que tinha acabado de acolher.',-9)

# cap_sava vila SAVA
Ela pede que a ajudem a subir no muro. É pequena lá em cima. — Ragnar! — ela grita. — Eu troquei as suas fraldas! — Alguns cavaleiros riem antes de conseguirem parar.
— Desça desse cavalo e carregue água — diz Sava —, ou vá embora com fome. São as duas coisas que tenho para você.
Dos vinte, onze desmontam. Ficam parados na neve, com o chapéu na mão, sem saber por qual porta se entra. O homem da capa de urso saca a espada, furioso, porque é o que lhe resta.
> Descer e enfrentar os que ficaram => cap_luta ;; fx=f.capMenos=1;K('Você deixou Sava falar pelo povo dela.',1)

# cap_entrega vila SAVA
Escolhem nove. Uma delas é a mulher da flor bordada no cobertor. Ela não grita. Tira o cobertor dos ombros e o dá a uma menina de Hadrak que está tremendo.
Sava desce do muro sem ajuda. — Eu dormi ao seu lado — diz a você. Vai sentar-se perto da porta e fica ali, de costas, até o fim daquela história.
> Fechar o portão => vespmon

# cap_luta vila
O portão abre para dentro. Desta vez, abre porque **você** quer. Do lado direito está Bruno, com a lança. Do esquerdo, um rapaz do norte, com a dele. Os dois respiram no mesmo ritmo.
> Lutar => cap_fim ;; luta=L('vila',6,f.capMenos?'sitiante:40:Ragnar_Capa_de_Urso sitiante:30:Desertor sitArq:24:Desertora':'sitiante:40:Ragnar_Capa_de_Urso sitiante:30:Desertor sitiante:30:Desertor sitArq:24:Desertora','brida ulfo')

# cap_fim vila SAVA
fx: A.com(e,4); K('Você defendeu, com os dois povos juntos, quem tinha entrado.',3)
O homem da capa de urso senta na neve e pede água. Alguém dá. É o rapaz a quem ele tinha roubado o cavalo.
Nas bolsas das selas há pão branco, linguiça, uma torta. **Uma torta inteira.** Dona Jora a carrega para dentro como se fosse um santo de procissão.
> Dividir a torta => vespmon

# cap_m vila HELGA
ato: Os cavalos
obj: Defender o que restou.
fx: f.d=19
No dia seguinte chegam cavaleiros. São vinte, bem alimentados, com capas de urso. Param entre os montinhos de neve, do lado de fora do muro, e tiram as luvas com calma.
— São os nossos — grita o da frente, apontando para baixo. — Eram. Que serviço bem-feito. — Ele ri, admirado. — Vocês e a gente podíamos trabalhar juntos.
Você descobre que existe uma coisa pior do que ser odiado por certas pessoas. É elas gostarem de você.
> "Fora daqui." => cap_mluta
> Vender a eles três sacos, por ouro => m_monstro ;; nota=+250 moedas ;; fx=G(250);A.com(e,-3);K('Você fez negócio com os desertores em cima dos mortos.',-6)

# cap_mluta vila
Eles dão de ombros. Já sabem que vocês são poucos. Contaram as flechas.
> Lutar => m_monstro ;; luta=L('vila',5,'sitiante:36:Ragnar_Capa_de_Urso sitiante:28:Desertor sitArq:22:Desertora','helga')

# d3 vila JORA nivel
ato: Dia 9
obj: Descobrir quem está virando a fortaleza contra você.
fx: f.d=9; A.dia(e); A.dia(e); DORME(1)
Uma semana. As pessoas passaram a andar devagar, para gastar menos. Ninguém mais conversa de pé.
?f.com<=0? O celeiro está vazio. Dona Jora ferve cintos. Diz que couro bom dá um caldo honesto.
?f.com>0&&f.com<=6? Dona Jora acrescenta serragem à farinha e olha para você, desafiando você a comentar.
?f.com>6? Dona Jora diz que nunca viu tanta gente agradecer por uma sopa tão ruim.
?f.nina>=2? Nina está mais magra. Você descobre que ela dá metade da ração ao bebê da cozinha. — Ele não sabe dividir — ela explica.
Naquela manhã, há uma frase escrita a carvão na porta do seu quarto: **QUEM VEIO DE FORA COME A NOSSA COMIDA.**
> Apagar a frase e não falar nada => d3_apaga
> Deixá-la ali e convocar todos para lê-la => d3_le
> Descobrir quem escreveu => [int 9 Sentidos Aguçados,Genialidade] d3_quem | d3_apaga

# d3_quem vila ULFO
O carvão é de forja. Só há uma forja. Ulfo não nega.
— Fui eu — ele diz. — Não é sobre você. É sobre **eles**. — Aponta para os moradores do outro lado do pátio, os que chegaram por último. — A gente fala deles, à noite. Vinte e quatro soldados. Trinta e sete bocas. Você sabe o que os homens calculam quando não conseguem dormir?
> "Sei. Eu calculo também." => d3_ulfo ;; fx=f.ulfo=(f.ulfo||0)+1
> "Se tocar em alguém, vai para o lado de fora do muro." => d3_ulfo ;; fx=f.ulfo=(f.ulfo||0)-1

# d3_ulfo vila ULFO
Ele fica muito tempo olhando para as próprias mãos. — Amanhã à noite — diz, por fim. — Eles vão tentar pegar o celeiro. São uns dez. O Matias, o intendente, vai abrir a porta. — Ele joga o carvão na neve. — Eu ia junto. Ainda não sei se vou.
> Seguir => motim ;; fx=f.avisado=1

# d3_apaga vila NINA
Você esfrega até a madeira ficar cinza. Quando se vira, Nina está olhando. — Tem outra na porta da capela — ela avisa. — E uma no poço. Na do poço erraram "nossa". — Ela lhe dá um pano. — Eu ajudo.
> Limpar as três => motim

# d3_le vila PADRE
fx: A.mor(e,1); K('Você leu em voz alta a ofensa escrita na sua porta.',1)
Você lê em voz alta. Depois pergunta: — Quem aqui nasceu em Hadrak? — Sobem quatro mãos. Todos os outros vieram do frio, em algum inverno.
?f.frase? Alguém olha para o arco do portão, onde a frase antiga apareceu embaixo do reboco. *Quem vier do frio, entre.* Depois outra pessoa olha. Depois todas.
Ninguém confessa. Mas, no dia seguinte, a frase não está mais lá, e não foi você quem a apagou.
> Seguir => motim ;; fx=f.leu=1

# motim masmorra MATIAS
ato: Dia 10 · Noite
obj: Impedir o motim.
fx: f.d=10
O sino da capela toca três vezes. Não é hora de missa.
O celeiro está aberto. Há dez soldados diante dele, com lanças. Matias segura a lanterna e a chave e chora sem parar. — Eles disseram que iam matar a minha filha — ele repete. — Que filha? — pergunta um dos soldados. — Você não tem filha aqui. — E Matias, muito baixo: — Ela ficou em Alqueive.
— É simples — diz o líder deles, <<v.e6_esq||v.e6_dir?'o sargento Bruno':'um sargento chamado Bruno'>>. — A gente pega metade e tranca os de fora na capela. Não vamos machucar ninguém. Só não vamos **olhar**.
?f.ulfo>=2? Ulfo está parado no meio do caminho, entre você e eles, com a marreta no ombro. Vira-se devagar. **Vira-se para eles.** — Escreveram uma coisa bonita no meu portão — ele diz.
> "Então vai ter que passar por mim." => mo_luta
> Pôr as chaves no chão. "Quem quiser decidir quem morre, pode pegar" => [int f.moral>=6||f.leu?8:10 Carismático] mo_chaves | mo_luta
> Oferecer a eles a ração inteira, em segredo => mo_compra ;; fx=f.racao=2;f.comprou=1;A.com(e,-3);K('Você comprou os amotinados com a comida dos outros.',-4)
> Chamar os moradores e deixar que eles defendam o celeiro => mo_povo ;; se=f.moral>=5
* protecao | Ficar na porta e aguentar => mo_chaves ;; fx=DOR(10)
. As lanças batem no escudo que não é bem um escudo. *(Você perde 10 de vida.)* Você não devolve nenhum golpe. Só não sai da frente.
. O mais novo deles é o primeiro a baixar a lança. — {Ele|Ela} nem está brav{o|a} — diz. — Por que você nem está brav{o|a}?

# mo_luta masmorra
Bruno suspira, como se você o tivesse decepcionado, e abaixa a ponta da lança.
> Lutar => mo_vence ;; luta=L('masmorra',4,f.ulfo>=2?'amotinado:30:Sargento_Bruno amotinado amotinado amotinado':'amotinado:30:Sargento_Bruno amotinado amotinado:22',f.ulfo>=2?'ulfo':'')

# mo_vence masmorra HELGA
fx: A.gen(e,-3)
Três dos seus homens estão no chão do celeiro. Há farinha vermelha. Dona Jora chega com uma peneira, ajoelha-se e começa a separar o que ainda dá para usar. Ninguém acha estranho.
Helga olha para os sete que se renderam. — A lei militar é a forca — ela diz. — Sete a menos. São sete rações.
> "Forca." => e12 ;; fx=A.gen(e,-7);A.mor(e,-2);f.forca=1;K('Você enforcou sete soldados rendidos.',-7)
> "Eles vão comer por último e trabalhar primeiro." => e12 ;; fx=f.perdao=1;A.mor(e,1);K('Você perdoou os amotinados.',3)
> "Ponham-nos do lado de fora do portão." => e12 ;; fx=A.gen(e,-7);f.exilio=1;K('Você expulsou sete homens para a neve.',-4)

# mo_chaves masmorra HELGA
fx: K('Você pôs as chaves no chão, e ninguém teve coragem de pegá-las.',3); f.perdao=1; A.mor(e,2)
As chaves fazem um barulho pequeno na pedra. Bruno olha para elas. É um homem comum, com frio. Dá um passo. Para.
— Eu não sei fazer isso — ele diz, e é a frase mais verdadeira que alguém disse naquela fortaleza. Encosta a lança na parede. Os outros vão encostando também, uma por uma, com cuidado, como guarda-chuvas.
> Recolher as chaves => e12

# mo_povo masmorra JORA
fx: K('Os moradores defenderam o celeiro com você.',2); A.mor(e,1)
Eles vêm de camisola. Trinta e tantas pessoas, com panelas, bengalas, uma pá de forno. Dona Jora está na frente, com o bebê amarrado nas costas.
— Bruno — ela diz. — Eu lavo a sua roupa. Eu sei onde você se machucou no ombro. Vai me trancar na capela? — O sargento fica vermelho até as orelhas. As lanças baixam.
> Mandar todos dormirem => e12 ;; fx=f.perdao=1

# mo_compra masmorra MATIAS
Eles aceitam. Comem ali mesmo, de costas para a porta, sem se olhar.
Matias refaz os livros de madrugada. Agora há duas colunas: a que todos podem ver e a outra. — A letra ficou igual — ele diz, com horror. — Ninguém vai notar. — Você olha para os números e descobre que consegue ler as duas sem sentir nada.
> Dormir => e12

# d4 cemiterio PADRE nivel
ato: Dia 14
obj: Descobrir o que há embaixo da capela.
fx: f.d=14; A.dia(e); A.dia(e); DORME(1)
O chão está congelado demais para covas. O Padre Anselmo guarda os mortos na cripta. São dezenove desde o começo do inverno. — O frio os conserva — ele diz. — Na primavera eu rezo direito.
Naquela manhã, ele procura você antes da missa. Fecha a porta. — Eu contei — diz o padre. — Ontem eram dezenove. **Hoje são dezesseis.**
> Descer à cripta com ele => k_cripta
> Perguntar quem tem a chave => k_chave
> Pedir que ele não conte a ninguém => k_chave ;; fx=f.segCripta=1

# k_chave cripta PADRE
?!f.segCripta? — Ninguém — ele diz. — Não há chave. Quem ia roubar um morto? — E então ele entende a própria pergunta. Senta-se no degrau do altar. — Meu Deus — diz o padre. — Meu Deus. A sopa de ontem tinha carne.
?f.segCripta? — E eu ia contar o quê? — ele diz. — Quem ia roubar um morto? — E então ele entende a própria pergunta. Senta-se no degrau do altar. — Meu Deus — diz o padre. — Meu Deus. A sopa de ontem tinha carne.
> Ir à cozinha => k_jora
> Descer à cripta => k_cripta

# k_jora taverna JORA
A cozinheira está mexendo a panela. Não olha para você. — Brida trouxe um cervo — ela diz. Brida não caça nada há uma semana.
Você espera. A colher continua girando. — O bebê parou de chorar anteontem — diz Dona Jora. — Você sabe o que isso quer dizer, quando eles param? Eu sabia. Já enterrei três. — Ela apoia a colher na borda. — Ontem ele chorou de novo. **Alto.** Eu nunca ouvi coisa mais bonita. Pode me enforcar. Só me deixe terminar a panela.
Metade da fortaleza já comeu. Agora mesmo, no pátio, alguém ri.
> Jogar a panela na neve e contar a todos => k_conta ;; fx=A.mor(e,-3);A.com(e,0);f.contouSopa=1;K('Você contou à fortaleza o que havia na sopa.',0)
> "Ninguém pode saber. Nunca. E não se repete." => k_cala ;; fx=f.sopaSegredo=1;K('Você guardou o segredo de Dona Jora.',0)
> "Quantos dias ainda dá?" => k_continua ;; fx=f.carne=1;A.com(e,6);A.mor(e,1);K('Você mandou Dona Jora continuar.',-6)
> "Você tirou três? Só três?" => k_tres

# k_tres taverna JORA
A colher para. — Um — ela diz. — Eu desci uma vez. Peguei o velho Tito, que me pediu. Ele pediu antes de morrer, juro. "Não me desperdice, Jora." — Ela se vira, e está com medo de verdade. — Um só. **Quem levou os outros dois?**
> Descer à cripta => k_cripta ;; fx=f.joraUm=1;f.sopaSegredo=1

# k_conta vila JORA
Ninguém fala. Um homem se afasta e vomita. Uma mulher continua segurando a tigela com as duas mãos. Está vazia, e ela passa o dedo na borda e lambe o dedo, olhando para você, com lágrimas descendo pelo rosto.
Dona Jora tira o avental, dobra e o põe no chão. O bebê, nas costas dela, reclama de fome. Ninguém tem coragem de se aproximar para bater nela. Ninguém tem coragem de se aproximar para abraçá-la.
> Descer à cripta e contar de novo. Faltam três => k_cripta

# k_cala taverna JORA
— Então agora somos duas pessoas — ela diz. Põe a tampa na panela. — Pesa menos? — pergunta, com esperança. Você pensa. — Não — responde.
> Descer à cripta e contar de novo. Faltam três => k_cripta

# k_continua taverna JORA
Ela não agradece. Olha para você como se tivesse ouvido um barulho no escuro. — Eu achei que você ia dizer não — diz Dona Jora. — Eu estava contando com isso.
> Descer à cripta e contar de novo. Faltam três => k_cripta

# k_cripta cripta PADRE
A cripta é comprida e baixa. O padre segura a vela. No fundo, uma laje foi arrastada, e atrás dela há um buraco que vocês não conheciam. As marcas em volta não são de ferramenta. São de unha.
De lá vem um cheiro doce e um som de mastigação.
> Entrar primeiro => k_coisa
> Mandar o padre sair e fechar a laje por fora => k_fecha ;; nota=Alguma coisa vai continuar viva aí embaixo
> Chamar para ver se responde => k_chama
* luz | Encher a cripta de luz => k_nome
. A luz entra no buraco e encontra dois olhos brancos. A coisa cobre o rosto com os braços finos. No pulso há uma pulseira de couro, dessas que os soldados fazem no quartel.
. O padre dá um passo. — Tomás? — ele diz.

# k_chama cripta PADRE
A mastigação para. Depois, uma voz rouca, de quem não a usa há muito tempo, diz: — *Já é primavera?*
O padre deixa cair a vela.
> Acender outra => k_nome

# k_coisa cripta
Ele é rápido. Tem braços compridos demais e a pele cinzenta. Ainda usa metade de um uniforme.
> Lutar => k_depois ;; luta=L('cripta',4,'carnical:62')

# k_nome cripta PADRE
fx: f.tomas=1
— É o Tomás — diz o padre. — Sumiu em novembro, na primeira nevasca. Rezamos por ele. — Ele devia ter se perdido no túnel, sozinho, sem nada para comer além do que havia ali. Em algum momento, deixou de ser uma pessoa com fome e virou só a fome.
A coisa olha para a vela. — *Eu não machuquei ninguém vivo* — diz Tomás. — *Eu espero que eles morram primeiro. Eu espero.* — Ele treme. — *Está ficando difícil esperar.*
> Acabar com o sofrimento dele => k_mata ;; fx=K('Você deu a Tomás uma morte rápida.',1)
> Soltá-lo na montanha, longe dali => k_solta ;; fx=f.tomasSolto=1;K('Você soltou Tomás na montanha.',2)
> Fechar a laje e deixar os mortos para ele => k_fecha

# k_mata cripta PADRE
Ele abaixa a cabeça para facilitar. O padre reza a parte dos vivos, e não a dos mortos. Faz questão.
> Subir => k_depois

# k_solta neve
Vocês o levam pelo túnel. Do lado de fora, ele se encolhe diante do céu, tão grande. Fareja o ar. Olha para a montanha.
— *Tem alguém lá em cima* — diz Tomás. — *Maior do que eu. Também está com fome. Está descendo.* — E sobe a encosta de quatro, sem afundar na neve.
> Voltar => k_depois ;; fx=P('montanha')

# k_fecha cripta PADRE
A laje raspa de volta ao lugar. A mastigação recomeça, paciente. — Eles já estão mortos — diz o padre. Vai repetir isso até a primavera.
> Subir => k_depois ;; fx=f.laje=1

# k_depois cripta HELGA
Na escada, você encontra Helga. Está de capa, com neve nos ombros. Veio do **túnel**. Na mão tem um papel dobrado com um lacre azul partido ao meio, e estava procurando um lugar escuro para enfiá-lo.
Ninguém se mexe.
?f.cera? A outra metade do lacre está no seu bolso há onze dias.
— Me dê isso, tenente — você diz.
> Estender a mão e esperar => c_carta ;; se=f.susp>=2||f.cera
> Tomar à força => [for 9 Forte,Acrobacia] c_carta | c_rasga
> "Seja o que for, já custou gente demais." => [int 9 Carismático] c_carta | c_rasga

# c_rasga cripta HELGA
Ela é mais rápida. Encosta o papel na vela. Você consegue salvar metade, com os dedos queimados. *(Você perde 5 de vida.)*
fx: DOR(5)
Metade é suficiente.
> Ler => c_carta

# c_carta cripta HELGA virada
ato: Dia 14 · A carta
obj: Decidir o que fazer com a verdade.
fx: P('paz','carta')
*"Ao comandante de Hadrak. A guerra terminou. Suspenda toda hostilidade. As famílias do norte que ficaram presas no passo estão sob proteção do Rei. **Abra os portões, divida o que tiver e aguarde.** Um comboio de grãos sobe pelo passo velho e chega em trinta dias."*
Está datada de seis dias antes da morte de Aldo. Vocês poderiam ter aberto o portão no primeiro dia.
— Leia o resto — diz Helga. Ela está encostada na parede, muito reta. *"Condição da paz: será entregue ao norte quem ordenou o incêndio dos celeiros de Varn, em que morreram trezentas pessoas de fome."*
— Fui eu — ela diz. — Era uma ordem. Eu tinha vinte e seis anos e uma tocha. **Eu fiz esse inverno.** Aldo leu a carta, olhou para mim e o coração dele parou. Eu estava segurando a mão dele.
> "Você deixou pessoas morrerem para não ser entregue." => c_acusa
> "Por que não fugiu?" => c_foge
> "O comboio. Chega em trinta dias. Quantos dias são hoje?" => c_conta

# c_acusa cripta HELGA
— Deixei — ela concorda. — No começo era por mim. Um dia, dois. Depois morreu a primeira criança lá fora, e eu pensei: agora não dá mais para contar. Se eu contar, foi à toa. Aí morreu a segunda.
Helga tira o elmo. Tem o cabelo grisalho, e você nunca tinha visto. — Eu não durmo desde aquilo. Fico no muro. **Conto as fogueiras.**
> Decidir => c_decide

# c_foge cripta HELGA
— Porque eu saberia o caminho e vocês não — ela responde. — Eu fiquei para defender a fortaleza. De verdade. Só não contei de *quem* ela precisava ser defendida. — Ela olha para o papel. — De mim, no fim das contas.
> Decidir => c_decide

# c_conta cripta HELGA
— Dez — diz Helga. Ela já fez a conta. Faz a conta todas as noites. — O comboio chega em dez dias, se a montanha deixar. A gente tem comida para quatro. Eles não têm nada.
Dez dias. Duzentas pessoas de um lado, <<f.gente>> do outro. E um portão que abre para dentro.
> Decidir => c_decide

# c_decide cripta HELGA
O padre está na escada. Ouviu tudo. Nina está atrás do padre. Ela sempre está.
> Ler a carta em voz alta no pátio, esta noite => x_ler ;; nota=Caminho do portão ;; fx=f.via='portao';K('Você leu a carta do rei para toda a fortaleza.',4)
> Ir {sozinho|sozinha} ao acampamento pelo túnel falar com a chefe deles => x_tunel ;; nota=Caminho do acampamento ;; fx=f.via='tunel'
> Queimar a carta. Dez dias passam depressa => x_queima ;; nota=Caminho do silêncio ;; fx=f.via='muro';K('Você queimou a ordem do rei.',-7)
> Vender o silêncio: Helga tem o soldo de doze anos guardado => x_vende ;; nota=+300 moedas ;; fx=f.via='muro';G(300);f.vendeuCarta=1;K('Você vendeu a Helga o seu silêncio.',-9)

# x_vende cripta HELGA
Ela não entende na primeira vez. Na segunda, ri, um riso que parece tosse. — Está embaixo da minha cama — diz. — Doze anos. Eu ia comprar uma vinha. — E, quando você já está subindo: — Eu queimei trezentas pessoas porque me mandaram. Você não precisou nem que mandassem.
> Queimar a carta => x_queima

# x_queima cripta NINA
O papel azul encolhe na chama. Nina olha do alto da escada. Não sabe ler, mas sabe que o comandante segurou aquele papel até morrer.
— Era recado — ela diz. — A gente não queima recado.
Naquela noite, ela não dorme no pé da sua cama.
> Subir para a muralha => m_muro ;; fx=f.nina=0

# x_ler vila HELGA
ato: Dia 14 · Noite
Você lê no meio do pátio. Quando chega a "abra os portões", alguém começa a rir, e o riso vira outra coisa. Uma mulher diz: — Meu marido morreu na muralha na semana passada. **Na semana passada.**
Olham para Helga. Ela não se escondeu. Está ao pé da escada, sem armadura, de camisa, com os braços caídos. Alguém pega uma corda. É Bruno. É sempre alguém comum.
> "Ela vai ser entregue ao norte, como o rei mandou." => xl_entrega ;; fx=f.helgaVai=1
> Pôr-se na frente dela => [int f.moral>=6?8:10 Carismático] xl_frente | xl_corda
> Deixar que a fortaleza decida => xl_corda

# xl_frente vila HELGA
fx: f.helga=3; f.helgaVai=1; K('Você impediu que enforcassem Helga no pátio.',2)
— Quem aqui nunca obedeceu a uma ordem ruim? — você pergunta. Ninguém baixa a corda, mas ninguém dá mais um passo.
Quem fala é Helga. — Eu vou — ela diz. — Amanhã. Quando vocês abrirem, eu saio primeiro. Sozinha. Devia ter saído há duas semanas. — E pede a Dona Jora um pente.
> Preparar a abertura => p_vespera

# xl_entrega vila HELGA
Ela faz que sim com a cabeça. — É o certo — diz. E, só para você: — Posso ir andando? Não me leve amarrada. Quero que vejam que eu fui.
> Preparar a abertura => p_vespera

# xl_corda vila HELGA
fx: f.helgaMorta=1; A.gen(e,-1); K('Helga foi enforcada no pátio, sem julgamento.',-3)
Não demora. Quando acaba, todos ficam olhando para cima, com a boca um pouco aberta, como crianças que quebraram uma coisa. Bruno solta a ponta da corda e olha para as mãos.
Nina recolhe o elmo dela do chão. Ele é grande demais. Ela o carrega abraçado.
> Preparar a abertura => p_vespera

# p_vespera vila ULFO nivel loja
ato: A véspera
obj: Preparar a abertura do portão.
fx: f.d=15; DORME(1)
sempre: if(!f.pv){ f.pv=1; e.horas=3; }
Metade da fortaleza não quer abrir. São duzentas bocas. O argumento deles é bom: é uma conta de subtração.
?e.horas>0? Dá para preparar **<<e.horas>1?e.horas+' coisas':'mais uma coisa'>>** antes do amanhecer.
> Convencer os que têm medo, de porta em porta => pv_portas ;; uma ;; custa
> Dividir a comida que resta em porções, para todos os que vão entrar => pv_divide ;; uma ;; custa
> Pôr arqueiros escondidos, por precaução => pv_arco ;; uma ;; custa
> Perguntar a Brida o que é a pegada na neve => pv_brida ;; uma ;; custa
> Abrir o portão => portao ;; se=e.horas<=0

# pv_portas taverna JORA
fx: A.mor(e,2); f.portas=1
Você bate em cada porta. Não discute números. Pergunta de onde cada um veio e quem lhes abriu a porta na primeira noite. Quase todos dizem o mesmo nome: Aldo.
Um velho fecha a porta na sua cara. Dez minutos depois, aparece no pátio com um cobertor sobrando.
> Voltar => p_vespera

# pv_divide taverna JORA
fx: f.dividiuTudo=1; K('Você dividiu a última comida por duzentas e sessenta pessoas.',4)
Dona Jora corta o último pão em pedaços do tamanho de um dado. Leva a noite toda. Conta até duzentos e sessenta e para. Falta um. Ela olha para os quadradinhos, tira o próprio e o põe na fileira.
— É ridículo — ela diz. — Olha o tamanho disso. — São os pedaços de pão mais bonitos que você já viu.
> Voltar => p_vespera

# pv_arco vila BRUNO
`.replace('pv_arco vila BRUNO','pv_arco vila')+`
fx: f.arqueiros=1
Seis arcos atrás das ameias. — Só se eles atacarem — você explica. — E como a gente vai saber? — pergunta um rapaz. Você devia ter uma resposta para isso.
> Voltar => p_vespera

# pv_brida neve BRIDA
fx: P('montanha'); f.prato=1
— A gente fala *ele* — diz Brida. — Não tem nome. Vem quando o inverno passa da conta. Come o que encontra. Muro não segura.
— Sua avó punha um prato. — Punha — ela concorda. — Mas não era pela comida. Ela sentava junto, no frio, com o prato dela. **Era para ele não comer sozinho.** — Brida ri, sem jeito. — Ela morreu com noventa e um anos.
> Voltar => p_vespera

# x_tunel neve NINA
ato: Dia 14 · O outro lado
obj: Chegar ao acampamento e falar com Sava.
Você sai pelo túnel com a carta no casaco. Nina vai na frente, porque você não caberia sem que ela empurrasse a neve. Na pedra chata há uma menininha de gorro vermelho, enrolada em três panos. Ela olha para Nina. Nina olha para ela. É a primeira vez que se veem inteiras.
— Você é menor do que eu achava — diz Nina. A outra pensa. — Você também — responde.
Vocês três andam entre as fogueiras. Ninguém impede. As pessoas olham, e não há raiva no rosto delas. Só curiosidade, do tipo cansado.
> Perguntar por Sava => t_sava

# t_sava acampamento SAVA
Sava tem setenta anos e uma cicatriz de flecha no ombro. A tenda dela é a mais fria de todas. Deu as peles para as crianças.
— Eu fui ao seu portão três vezes — ela diz. — Agora vem você. — Lê a carta sem mudar de expressão. Lê de novo. Dobra o papel. — Quarenta e um — diz Sava. — É quantos eu enterrei desde a data que está escrita aqui.
Lá fora, uma mulher canta para alguém dormir.
> "Eu não sabia. Isso não muda nada, mas eu não sabia." => t_perdao ;; fx=f.sava=1
> "Quem fez isso está na fortaleza. Vou entregá-la." => t_helga ;; fx=f.helgaVai=1
> "Preciso que vocês não ataquem quando o portão abrir." => t_acordo

# t_perdao acampamento SAVA
Ela olha para você por um bom tempo. — Você veio — responde Sava. — Os outros só gritavam do alto. — Ela parte um pedaço de casca de árvore e lhe dá metade. É o jantar dela. **Você come.** Tem gosto de lápis.
> Voltar com ela até o portão => p_vespera ;; fx=f.casca=1;K('Você comeu casca de árvore com a chefe dos sitiantes.',2)

# t_helga acampamento SAVA
— A dos celeiros — repete Sava. — Imaginei um monstro, sabe? Dez anos imaginando. Ela é alta? — É — você diz. — Tem o cabelo grisalho. — Sava fecha os olhos. — Que pena — diz ela. — Era mais fácil quando ela não tinha cabelo.
> Voltar com ela até o portão => p_vespera ;; fx=f.sava=1

# t_acordo acampamento SAVA
— Com o quê? — ela pergunta, e ergue uma lança. A ponta é de osso. O cabo está rachado. — Diga ao seu pessoal que eu também tenho medo. Tenho medo de abrir a porta para os meus e só conseguir levar metade.
> Voltar com ela até o portão => p_vespera

# m_muro vila HELGA nivel virada
ato: O muro
obj: Aguentar até o comboio.
fx: f.d=18; A.dia(e); A.dia(e); DORME(1); A.mor(e,-1)
Você espera. É só isso: esperar. Do lado de fora, as fogueiras diminuem. Quarenta. Trinta e duas. Helga conta em voz alta, ao seu lado, e ninguém diz o que o número significa.
Na quarta noite, eles vêm. Não trazem escadas. Trazem um tronco e as mãos. No escuro, você ouve vozes de mulher. Batem no portão, no mesmo ritmo, durante horas. Não é um ataque. **Estão pedindo.**
> Mandar atirar => m_atira ;; fx=f.atirou=1;K('Você mandou atirar em quem batia no portão.',-8)
> Tapar os ouvidos => m_tapa ;; fx=K('Você deixou que batessem no portão até pararem.',-5)
> Descer e abrir a porta => p_vespera ;; fx=f.via='portao';f.tarde=1;K('Você abriu o portão. Tarde, mas abriu.',3)

# m_atira vila HELGA
As flechas fazem pouco barulho. As batidas param na terceira salva. Um rapaz ao seu lado larga o arco e pergunta quantos anos precisa ter para ir embora do exército.
Pela manhã há neve nova. Ela cobre tudo, com educação. Só fica de fora uma ponta de gorro vermelho.
> Não olhar => cap_m

# m_tapa vila HELGA
Param às quatro e meia. O silêncio é muito pior. Dona Jora ri sozinha na cozinha.
Pela manhã, Helga desce para ver. Volta e se senta no degrau. — Estavam abraçados — diz. — Por causa do frio. Não consegui separar. — Passa a mão no rosto. — Nem tentei muito.
> Entrar => cap_m

# m_monstro neve
As fogueiras do outro lado se apagaram. Todas. É o que você queria.
Naquela noite, o chão treme. Os mortos do lado de fora são muitos, e alguma coisa na montanha sentiu o cheiro. **Desce devagar, quebrando pinheiros.** Come o que encontra na neve. Depois levanta a cabeça e olha para o muro.
> Lutar no portão => monstro

# portao vila SAVA virada
ato: O portão
obj: Abrir.
fx: f.d=16; f.abriu=1
A tranca demora a ceder. Fazia dois meses. O portão de Hadrak abre para dentro.
Eles estão a vinte passos. Duzentas pessoas, em silêncio, enroladas no que tinham. Na frente, <<v.t_sava||v.pa_norte?'Sava, muito reta':'uma velha com uma cicatriz de flecha'>>. Ninguém corre. Uma criança pergunta alguma coisa, e a mãe tapa a boca dela.
?f.helgaVai&&!f.helgaMorta? Helga sai primeiro. Anda sozinha pela neve, sem espada, até parar diante de <<v.t_sava||v.pa_norte?'Sava':'Sava, a velha que chefia todos eles'>>. Ajoelha-se. Diz o próprio nome e o nome do lugar que queimou.
?f.arqueiros? Em cima do muro, alguém respira fundo demais. Você ouve a corda de um arco ranger.
> "Entrem." => po_entra
> Descer até eles com o pão nas mãos => po_entra ;; se=f.dividiuTudo
> Dar o sinal aos arqueiros => po_trai ;; se=f.arqueiros ;; nota=Duzentas bocas a menos ;; fx=K('Você abriu o portão e mandou atirar em quem entrava.',-15)

# po_trai vila
Eles não têm onde se esconder. Você escolheu bem o lugar.
> Fechar o portão => fim_silencio ;; nota=Final

# po_entra vila SAVA
?f.arqueiros&&!f.portas? A flecha sai sozinha. É o rapaz que não sabia como ia saber. Acerta a neve, entre duas crianças. **Ninguém respira.** Você anda até a flecha, arranca-a do chão e quebra no joelho, para que todos vejam dos dois lados.
?f.helgaVai&&!f.helgaMorta? Sava olha para Helga ajoelhada. Todos esperam. — Levante — ela diz. — Você vai carregar os que não conseguem andar. **Todos eles.** Depois a gente conversa sobre o resto da sua vida. — E Helga carrega. São dezessete viagens.
Entram devagar, limpando os pés, como quem entra na casa dos outros. Uma mulher de Hadrak reconhece uma flor bordada num cobertor. Um homem do norte tira o gorro para a frase em cima do arco.
?f.meia>=1? Nina e Lili estão embaixo da escada, com um boneco de palha de um braço só. Discutem se ele é soldado ou padeiro.
> Fechar o portão antes que a neve entre => e17

# vespmon neve BRIDA nivel loja
ato: Dentro, todos
obj: Aguentar até o comboio chegar.
fx: f.d=20; DORME(1); f.com=Math.max(1,f.com-4)
Há duzentas e tantas pessoas dormindo no chão, umas em cima das outras. É a primeira vez em meses que ninguém morre de frio. De fome é outra história. O pão acabou ontem.
sempre: if(!f.vm){ f.vm=1; e.horas=3; }
— Está descendo — diz Brida. Você também sente, na sola dos pés. — Uma noite, talvez duas. O comboio chega em quatro dias, e ele está no meio do caminho.
?e.horas>0? Você tem tempo para **<<e.horas>1?e.horas+' coisas':'mais uma coisa'>>**.
> Treinar juntos: soldados e gente do norte => vp_treina ;; uma ;; custa
> Pôr um prato do lado de fora do muro => vp_prato ;; uma ;; custa ;; se=T('montanha')
> Sentar-se com Helga => vp_helga ;; uma ;; custa ;; se=!f.helgaMorta
> Deixar Nina ensinar o túnel às outras crianças => vp_tunel ;; uma ;; custa ;; se=T('tunel')
> Ir para o portão => monstro ;; se=e.horas<=2

# vp_treina vila ULFO
fx: f.treino=1; e.h.fio+=2
Eles seguram as lanças de jeitos diferentes. Bruno começa a corrigir um rapaz do norte e para no meio. — O seu é melhor — admite. Ulfo derrete os ganchos com que tinham subido o muro e faz pontas novas. *(Seus ataques com arma causam +2 de dano.)*
> Voltar => vespmon

# vp_prato neve
fx: f.pratoFora=1; K('Você pôs na neve um prato de comida que não tinha.',2)
Você põe uma tigela de sopa na neve e se senta ao lado, com a sua. É água quente e uma casca de batata. Sente-se ridícul{o|a} durante uma hora.
Depois disso, já não sente. Há dois pontos claros no alto da encosta, muito longe um do outro. Olham para a tigela. Olham para você. **Não se mexem até você terminar de comer.**
> Voltar => vespmon

# vp_helga vila HELGA
fx: f.helgaFala=1
Ela está limpando botas de crianças. — O que acontece comigo se eu sobreviver a isto? — pergunta. — O norte vai julgar você — você responde. — E você?
> "Eu também vou." => vespmon ;; fx=K('Você disse a Helga que não a absolvia.',0);f.helga=1
> "Eu vou estar lá, para dizer o que mais você fez." => vespmon ;; fx=f.helga=3;K('Você prometeu falar por Helga no julgamento.',2)

# vp_tunel cripta NINA
fx: f.criancasSalvas=1; K('Você preparou uma saída para as crianças.',2)
Nina faz fila. Há quarenta e três crianças, das duas línguas. — Primeiro os pequenos — ela explica. — Segura no pé de quem está na frente. Se escurecer, assobia. — Ela dá o elmo grande do comandante a um garoto que está com medo. — Se acontecer alguma coisa — diz a você —, eu levo o recado até o comboio.
> Voltar => vespmon

# monstro neve
ato: A noite mais longa
obj: Impedir que ele entre.
O portão estala. Pela fresta entra um ar que gela a água nos baldes. Depois entra uma mão. **Ela tem o tamanho de uma mesa.**
Você nunca viu nada tão magro. As costelas dele parecem o casco de um navio. Ele não está com raiva. Tem fome desde antes de Hadrak existir.
?f.pratoFora? Ele para. Olha para você. No pelo do peito, congelada, há uma tigela.
?f.abriu? Atrás de você há soldados e gente do norte, ombro com ombro, cada um segurando a lança do seu jeito.
?!f.abriu? Atrás de você há poucos soldados. Do lado de fora, não há mais ninguém entre ele e o muro. Você cuidou disso.
> Lutar => mon_vence | fim_muralha ;; luta=L('neve',f.abriu?6:5,'yeti:'+(f.abriu?118:104)+(f.pratoFora?'':'') ,(f.abriu?'brida ':'')+(!f.helgaMorta?'helga':f.ulfo>=2?'ulfo':''))
> Baixar a arma e se sentar na neve, na frente dele => [int f.prato?8:10 Mente de Ferro,Carismático] mon_senta | mon_bate ;; se=f.pratoFora

# mon_bate neve
fx: DOR(12)
A sua mão treme, e a arma faz barulho. Ele se assusta como um cavalo. *(Você perde 12 de vida.)*
> Lutar => mon_vence | fim_muralha ;; luta=L('neve',6,'yeti:104','brida '+(!f.helgaMorta?'helga':''))

# mon_senta neve
fx: f.monPaz=1; K('Você se sentou para comer com a criatura da montanha.',4)
Você pede uma tigela. Alguém a traz. É Nina. Ela põe uma na sua frente e outra, a maior que achou, na frente dele. É água com neve derretida. Não há mais nada.
Ele olha para a tigela vazia. Olha para a sua, vazia também. Olha para duzentas e tantas pessoas magras. Alguma coisa muda no rosto enorme.
Ele se senta. A muralha treme. Encosta as costas no portão, do lado de fora, **de frente para o vento**, e fica ali. Naquela noite, pela primeira vez no inverno, não entra frio nenhum.
> Esperar o amanhecer => comboio

# mon_vence neve
fx: f.monMorto=1
Ele cai de lado, devagar, como uma árvore. Leva muito tempo para fechar os olhos. No estômago dele, quando o abrem, não há nada além de pedras.
?f.abriu? Alguém do norte começa a cortar a carne. Alguém de Hadrak segura a perna para ajudar. Há comida para quatro dias.
?!f.abriu? Dona Jora começa a cortar a carne sem dizer nada. Há comida para um mês. Agora são poucos.
> Esperar o amanhecer => comboio

# comboio vila NINA
ato: O comboio
obj: Responder ao mensageiro do rei.
fx: f.d=24
As carroças aparecem no passo velho numa manhã sem vento. São trinta, cheias de grãos até a borda. O capitão do comboio desmonta no portão com uma lista na mão.
?f.abriu? Ele olha para dentro e vê duzentas e tantas pessoas em volta de uma panela. — Hadrak obedeceu à ordem — ele anota. — Ótimo. No dia certo? — O silêncio cai.
?!f.abriu? Ele olha para a neve do lado de fora do muro. Há montinhos. Muitos. Ele tira o chapéu. — O rei mandou abrir — diz. — A carta não chegou?
Nina está ao seu lado, com o elmo na cabeça.
> "Chegou. Alguém a escondeu. Aqui está o nome." => jul ;; se=!f.vendeuCarta&&!f.helgaMorta ;; fx=f.contouHelga=1
> "Chegou. Fui eu que demorei a abrir." => fim_culpa ;; nota=Final. Assumir a culpa no lugar de Helga
> "Abrimos assim que lemos." => fim_portao ;; nota=Final ;; se=f.abriu&&!f.monPaz
> Apontar para quem está sentado do lado de fora do muro => fim_mesa ;; nota=Final ;; se=f.abriu&&f.monPaz
> "Não. Nunca chegou carta nenhuma." => fim_mentira ;; nota=Final ;; se=!f.abriu
> Contar as carroças e fazer uma proposta ao capitão => fim_graos ;; nota=Final. Trinta carroças valem uma fortuna no sul

# jul salao HELGA
ato: O julgamento
obj: Dizer o que você sabe de Helga.
Fazem o julgamento ali mesmo, no salão, porque ninguém quer esperar a primavera. De um lado se senta o norte. Do outro, Hadrak. Helga está de pé no meio, sem algemas.
Ela confessa tudo antes que perguntem. Os celeiros. A carta. Os dias de silêncio. Sava ouve com o queixo apoiado na bengala. — Alguém fala por ela? — pergunta o capitão. **O silêncio é comprido.**
> Falar das dezessete viagens carregando gente, e da noite no portão => ju_fala ;; se=f.abriu
> Dizer só a verdade: "Ela fez um inverno. Depois segurou o muro." => ju_fala
> Não falar nada => ju_nada

# ju_fala salao SAVA
fx: K('Você falou por Helga sem esconder nada.',2)
Sava bate a bengala no chão. — Eu passei dez anos querendo que ela morresse — diz. — Agora que posso, vejo que ela serve para mais coisas viva. — E aponta para a janela. — Trezentas pessoas morreram de fome em Varn. A terra ainda está lá, preta. **Que ela a plante.** Que dê de comer a trezentas. E, quando terminar, que me chame.
Helga abre a boca duas vezes. — Eu não sei plantar — diz. — Eu sei — responde Sava. — Vai demorar.
> Assinar embaixo => fim_varn ;; nota=Final ;; se=f.abriu
> Assinar embaixo => fim_mentira ;; nota=Final ;; se=!f.abriu

# ju_nada salao HELGA
fx: K('Você ficou em silêncio no julgamento de Helga.',-1)
Helga procura o seu rosto na sala. Encontra. Faz que sim com a cabeça, como quem diz *está certo*. É levada para o pátio.
Dona Jora pede para lavar o rosto dela antes. Ninguém proíbe.
> Assinar embaixo => fim_portao ;; nota=Final ;; se=f.abriu
> Assinar embaixo => fim_mentira ;; nota=Final ;; se=!f.abriu

! mesa bom 6 yeti-01 neve | Um lugar na mesa | Os antigos não punham só o prato. Eles se sentavam junto.
O capitão do comboio olha para o que está encostado no portão, coberto de neve até os ombros, dormindo. Deixa cair a lista.
— Ele está conosco — explica Nina.
A primeira panela que sai dos grãos do rei é a maior já feita em Hadrak. Dona Jora precisa de uma escada para mexê-la. Servem primeiro as crianças, depois os velhos. Depois, quatro homens carregam uma tina até o lado de fora. Alguém leva uma cadeira. Alguém leva outra. **No fim, a fortaleza inteira está comendo na neve.**
Ele vai embora na primavera, sem que ninguém veja. No portão há uma pedra redonda, lisa, do tamanho de um boi. É um presente, acham. Ou um prato.

! portao bom 4 druida-02 vila | Quem vier do frio | O portão de Hadrak abre para dentro.
Assina-se o papel. O capitão distribui os grãos e pergunta quem é de Hadrak e quem é do norte, para fazer duas filas. Ninguém se mexe. Ele pergunta de novo. — A gente não sabe mais — diz Brida. Fazem uma fila só.
?f.tarde? Do lado de fora há uma terceira fila, embaixo da neve, dos que bateram antes de você abrir. Você lê os nomes deles em voz alta, no pátio. Sava ouve até o fim.
O passo abre na primavera. Mais da metade fica. Você podia ir embora: era só {um mensageiro|uma mensageira}, afinal. Entregou a mensagem.
Na última manhã, Nina devolve as chaves. — O comandante escolheu você porque você tinha vindo de fora — ela diz. — Ele me falou. Ele disse: *"Quem veio do frio lembra como é a porta."*

! varn bom 5 cavaleira-02 floresta | Terra preta | Ela sabia queimar. Teve que aprender o resto.
No primeiro ano, nada nasce em Varn. Helga cava errado. Rega demais. As pessoas do norte olham da cerca, de braços cruzados. Uma velha não aguenta mais ver aquilo e atravessa. Mostra a profundidade certa com o dedo. Vai embora sem dizer uma palavra.
No terceiro ano, há cevada. Pouca. Helga a colhe sozinha, faz trezentos pães, menores do que a palma da mão, e os põe no chão, um ao lado do outro, onde ficavam os celeiros.
Você visita uma vez por ano. Ela está cada vez mais queimada de sol e cada vez mais calada. No décimo ano, há uma mesa comprida no campo, com gente sentada. **Sava está na ponta. Deixou uma cadeira vazia ao lado dela.** Helga fica em pé, longe, com o chapéu na mão, até que alguém grite que a comida está esfriando.

! culpa amargo 4 cavaleiro-04 masmorra | O nome no papel | Alguém tinha que responder. Você já estava com as chaves.
Helga tenta falar. Você já assinou. É uma assinatura, nada mais. O capitão a sopra para secar.
Dão a você sete anos. A cela é seca e tem uma janela. No primeiro inverno, chega um pacote: um pão, duro como pedra, que levou um mês para atravessar o reino. No segundo inverno, chegam doze. **No terceiro, o carcereiro reclama que não tem mais onde pôr.**
Helga escreve toda semana. Nunca agradece. Só conta o que fez naquele dia, linha por linha, como quem presta contas: *Hoje consertei um telhado. Hoje carreguei água. Hoje não consegui levantar, mas amanhã levanto.*
No dia em que você sai, há uma menina de catorze anos no portão, com um elmo velho debaixo do braço. — Trouxe um recado — diz Nina. E abraça você. Era esse o recado.

! mentira ruim -4 fantasma-03 neve | Montinhos na neve | A carta nunca chegou. Todos concordaram.
É fácil. Ninguém desmente. O rei manda uma medalha pelo cerco de Hadrak. Está gravado: *resistiram*.
Quando a neve derrete, o trabalho leva onze dias. Você manda fazer uma cova grande, longe da estrada. Nina para na beira com um boneco de palha de um braço só. Desce, põe em cima de um gorro vermelho e sobe de novo.
Ela não vai mais atrás de você no pátio. Um dia, você descobre que ela aprendeu a ler. Está raspando o reboco do arco do portão com uma faca, letra por letra. — Quero saber o que estava escrito — ela diz. **E lê em voz alta. Depois olha para você.**

! silencio ruim -8 guarda-08 neve | A conta de subtração | Duzentas bocas a menos. Fechou certinho.
O comboio chega e encontra Hadrak bem alimentada. Sobrou farinha. O capitão elogia a disciplina.
Ninguém ali fala mais do que precisa. As pessoas comem de costas umas para as outras.<<f.forca||f.exilio?'':' Bruno se enforca em março.'>> Dona Jora vai embora com o bebê nas costas, a pé, sem dizer para onde.
Uma noite, você ouve bater no portão, sempre no mesmo ritmo, com muita educação. Desce com a lanterna. Não há ninguém. Volta para a cama. **Batem de novo.** Você tem as chaves. Vai ter as chaves para sempre.

! graos ruim -9 comerciante-01 estrada | Trinta carroças | O preço do pão sobe muito no fim do inverno.
O capitão tem dívidas. Quase todo mundo tem. Vocês acertam por um terço para ele. — Hadrak caiu antes de chegarmos — ele ensaia. — Uma tragédia.
As carroças dão meia-volta no passo. Do alto do muro, eles acham que é uma manobra. Acenam. Alguém ergue uma criança nos ombros para que ela veja melhor.
Você fica {rico|rica} naquela primavera. O pão nunca esteve tão caro. Numa feira do sul, uma menina que carrega um elmo grande demais para na frente da sua barraca. É pele e osso. Deve ter atravessado a montanha a pé. Ela olha para os sacos, para o selo do rei em cada um deles, para você. — **Eu vim trazer o recado** — diz Nina. E não consegue lembrar qual era.

! muralha amargo 0 cavaleiro-morte-01 neve semep | A chave no gelo | A noite foi mais comprida do que você.
Você cai junto do portão, com a mão na tranca. A neve faz o resto, sem pressa.
Alguém pega as chaves da sua cintura. É uma mão pequena. Ela sabe todos os buracos, todos os recados e quem comia pouco.
Na primavera, os que passam por ali contam que a fortaleza de Hadrak está vazia e que o portão está aberto. Em cima do arco há uma frase. Alguém gastou muito tempo para limpá-la.

~ f.nina>=1&&!['mentira','silencio','graos'].includes(e.fimk) :: **Nina** cresceu e continuou levando recados. Diz que o mais difícil de todos foi uma meia de farinha.
~ f.meia>=1&&f.abriu&&!['silencio','graos','mentira'].includes(e.fimk) :: **Lili** aprendeu a palavra "vizinha" antes de aprender a palavra "guerra".
~ f.sopaSegredo&&!f.contouSopa&&!['silencio','graos','mentira'].includes(e.fimk) :: **Dona Jora** nunca contou. Você também não. Todo ano, no mesmo dia, ela põe um prato para o velho Tito e pede que você se sente com ela.
~ f.contouSopa&&!['silencio','graos'].includes(e.fimk) :: **Dona Jora** voltou à cozinha no dia seguinte, porque ninguém mais sabia fazer o fogo pegar. Ninguém agradeceu. Todos comeram.
~ f.carne&&!['silencio','graos'].includes(e.fimk) :: **O bebê da cozinha** cresceu forte. Ninguém conta a ele por quê. Ele pergunta por que todos os adultos ficam quietos quando ele repete o prato.
~ f.tomasSolto :: **Tomás** foi visto uma vez, na primavera, sentado numa pedra ao sol. Comia framboesas. Fugiu quando chegaram perto.
~ f.laje :: **A laje da cripta** foi rebocada. Quando o padre reza, reza mais alto, para não ouvir.
~ f.forca :: **Os sete enforcados** tinham nome. Bruno era um deles. Tinha escrito uma carta à mãe explicando que o comando agora era "justo".
~ f.exilio :: **Os sete expulsos** bateram no acampamento do norte naquela noite. Deixaram que entrassem. Ninguém perguntou de que lado eram.
~ f.perdao&&!f.forca&&!['silencio','graos','mentira'].includes(e.fimk) :: **O sargento Bruno** se casou com uma mulher do norte. No casamento, Dona Jora remendou o ombro da camisa dele.
~ f.quatro :: **O velho que assobiava** tinha ensinado a música ao neto. O menino a assobia sem saber de onde a conhece.
~ f.vendeuCarta :: **O soldo de Helga** continua embaixo de uma cama. Agora é a sua. Você nunca comprou nada com ele.
~ f.helgaMorta :: **Helga** foi enterrada do lado de fora do muro. <<['silencio','graos','mentira'].includes(e.fimk)?'Ninguém marcou o lugar.':'Sava mandou plantar cevada em cima.'>>
~ f.bebe&&!['silencio','graos'].includes(e.fimk) :: **<<f.nomeB||'A menina'>>** nasceu no dia 12 do cerco. Todos em Hadrak dizem que são padrinhos dela, e ninguém está mentindo.
~ f.erikLivre&&f.abriu&&!['silencio','graos','mentira'].includes(e.fimk) :: **Erik** guia trenós pelo lago. Antes de atravessar, sempre cumprimenta alguém que ninguém mais vê.
~ f.ameixa&&f.abriu&&!['silencio','graos','mentira'].includes(e.fimk) :: **A ameixeira** ao lado do portão deu fruto no sétimo ano.
~ f.frase&&f.abriu&&!['silencio','graos','mentira'].includes(e.fimk) :: **A frase do portão** foi pintada de vermelho por Ulfo. Ele diz que o avô ia gostar.
`);
})(typeof window!=='undefined'?window:globalThis);
