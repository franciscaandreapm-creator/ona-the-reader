/* Escape rooms de 7° básico. C: candados. k: lec (alternativas), ord (ordenar), voc (vocabulario), ort (ortografía, w = palabra de la escena). */
SALAS[0]=[
{g:"maravilloso",t:"El bosque de los relojes dormidos",clave:"ENCANTOS",pista:"es lo que hacen las hadas con su magia",
intro:"Tu perrita detective cruzó una puerta de musgo y quedó atrapada en un bosque donde el tiempo se detuvo. Para volver a casa, deben abrir ocho candados y descubrir la palabra mágica.",
fin:"Las campanas del bosque sonaron otra vez y la puerta de musgo se abrió hacia tu casa. Desde entonces, cada vez que un reloj hace tic tac, alguien en el bosque sonríe.",
E:[
{t:"Escena 1: El claro en silencio",P:[
"En el centro del bosque había un claro lleno de relojes colgados de las ramas. Eran de todos los tamaños: algunos pequeños como una nuez y otros grandes como una ventana. Todos marcaban exactamente las tres y cuarto.",
"Una hada diminuta, de alas transparentes, se acercó volando con dificultad. Se llamaba Lumen. —Desde que se detuvo el tiempo, las flores no se abren y los pájaros olvidaron sus canciones —explicó con voz cansada.",
"Lumen contó que la culpable era Grisella, una bruja que odiaba el ruido. Una noche, harta del tic tac, lanzó un hechizo de silencio y escondió la llave del gran reloj en algún lugar del bosque."]},
{t:"Escena 2: El puente de los acertijos",P:[
"Para buscar la llave, había que cruzar el río por un puente custodiado por un sapo enorme con sombrero de copa. El sapo no era malvado: solo era muy estricto y amaba las palabras.",
"—Nadie cruza sin responder bien —croó—. Antes de ayer pasó un zorro tramposo que quiso engañarme. Ahora vive del otro lado, pero se le olvidó cómo volver.",
"Lumen susurró que el sapo era justo: si respondías con honestidad, aunque te equivocaras, te daba otra oportunidad. Lo que no soportaba eran las mentiras."]},
{t:"Escena 3: La casa de Grisella",P:[
"Al otro lado del río estaba la casa de Grisella, hecha de corteza y con las ventanas cerradas. Dentro no se oía nada. Sobre la mesa había una taza de té fría y un cuaderno abierto.",
"En el cuaderno, Grisella había escrito: «No odio los relojes. Odio que el tiempo pase tan rápido. Desde que mi hermana se fue lejos, cada tic tac me recuerda que no ha vuelto».",
"Debajo del cuaderno brillaba la llave dorada. Lumen comprendió que Grisella no era cruel, sino que estaba triste. Decidieron llevar la llave al gran reloj y, de paso, invitar a Grisella a escuchar con ellas cómo volvía el sonido del bosque."]}],
C:[
{e:0,k:"lec",sub:"Localizar",q:"¿Qué hora marcaban todos los relojes del claro?",o:[["Las tres y cuarto","K"],["Las doce en punto","N"],["Cada uno una hora distinta","C"],["Las tres y media","N"]],w:"La escena dice que todos marcaban «exactamente las tres y cuarto»."},
{e:0,k:"lec",sub:"Causa y consecuencia",q:"¿Qué consecuencia tuvo que el tiempo se detuviera?",o:[["Las flores no se abrían y los pájaros olvidaron sus canciones","K"],["Los relojes empezaron a correr más rápido","C"],["Lumen perdió sus alas","N"],["Todos los animales se fueron del bosque","A"]],w:"Lumen lo explica en el segundo párrafo."},
{e:0,k:"voc",sub:"Sinónimo",q:"En la escena, la palabra «diminuta» significa lo mismo que…",o:[["muy pequeña","K"],["muy rápida","N"],["muy enojada","N"],["muy grande","C"]],w:"«Diminuta» es sinónimo de muy pequeña; «grande» sería su antónimo."},
{e:1,k:"lec",sub:"Características del personaje",q:"¿Cómo es el sapo del puente?",o:[["Estricto, pero justo y amante de las palabras","K"],["Malvado y tramposo","C"],["Distraído y olvidadizo","N"],["Solo estricto","P"]],w:"El texto dice que no era malvado, que era estricto y amaba las palabras, y Lumen agrega que era justo."},
{e:1,k:"ort",w:"honestidad"},
{e:1,k:"voc",sub:"Antónimo",q:"¿Cuál es el antónimo de «tramposo»?",o:[["honesto","K"],["astuto","C"],["engañador","C"],["veloz","F"]],w:"Lo contrario de tramposo es honesto. «Engañador» es un sinónimo y «astuto» se le parece."},
{e:2,k:"lec",sub:"Motivación del personaje",q:"¿Por qué Grisella detuvo el tiempo?",o:[["Porque el tic tac le recordaba que su hermana no había vuelto","K"],["Porque odiaba los relojes de verdad","C"],["Porque quería que las flores no se abrieran","N"],["Porque le gustaba el ruido","C"]],w:"Su cuaderno revela la verdadera razón: la tristeza por su hermana."},
{e:2,k:"ord",sub:"Orden cronológico",q:"Ordena los hechos de la historia.",items:["Grisella escondió la llave del gran reloj","Lumen pidió ayuda a la perrita detective","El sapo puso a prueba a los viajeros en el puente","Encontraron el cuaderno y la llave en la casa de Grisella"],w:"Primero el hechizo, luego el encuentro con Lumen, el puente y por último la casa."}
]}
];
