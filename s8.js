/* Escape rooms de 8° básico en formato juego de mesa (tablero:true): dado, casillas y candados. 5 salas, de 8 a 10 candados. */
SALAS[1]=[
{tablero:true,g:"mitologico",t:"El Caleuche y la niebla de Chiloé",clave:"CALEUCHE",pista:"es el nombre del barco fantasma",
intro:"El nieto de un pescador de Chiloé desapareció en la niebla. Tu perrita detective debe abrir ocho candados para traerlo de vuelta a casa.",
fin:"Tomás volvió sano y salvo con su abuelo. Dicen que, en las noches de niebla, todavía se escucha un acordeón lejano en los canales de Chiloé.",
E:[
{t:"Escena 1: El muelle de Ancud",P:[
"Esa tarde, la niebla cubrió el muelle de Ancud como una sábana húmeda. Don Ramón, un pescador de manos agrietadas, remendaba sus redes mientras tarareaba una canción antigua. A su lado, tu perrita detective olfateaba el aire salado.",
"—Cuando la niebla llega así de espesa, hay que tener cuidado —dijo el pescador—. Mi nieto Tomás salió a buscar mariscos en su bote y todavía no regresa. Temo que lo haya encontrado el Caleuche.",
"Don Ramón explicó que el Caleuche es un barco fantasma que navega por los canales de Chiloé. Brilla con luces de colores, se escucha música de fiesta a bordo y desaparece bajo el agua cuando alguien se acerca demasiado. Según la leyenda, quienes suben a él no vuelven a ser los mismos."]},
{t:"Escena 2: Luces en el mar",P:[
"De pronto, entre la niebla aparecieron luces rojas, verdes y doradas. Se oía un acordeón y risas lejanas. El barco era enorme y parecía flotar sin tocar el agua. Tu perrita subió a una embarcación pequeña junto a don Ramón y remaron hacia la música.",
"En la cubierta del Caleuche los esperaba el capitán, un hombre alto con sombrero de copa y ojos brillantes como faroles. —El muchacho está aquí, pero solo saldrá si resuelven mis candados —dijo con voz grave—. Si fallan, se quedarán a bordo para siempre.",
"Tomás estaba sentado junto al mástil, tranquilo pero con mirada asustada. No estaba atado: el barco lo retenía con un encantamiento."]},
{t:"Escena 3: La ayuda de la Pincoya",P:[
"Cuando parecía que el último candado no cedería, del agua surgió una mujer de cabellos largos cubiertos de algas. Era la Pincoya, el espíritu del mar que, según los chilotes, trae abundancia a los pescadores.",
"Ella miró al capitán con firmeza. —Este niño pertenece a la isla —dijo—. Su abuelo siempre ha respetado el mar y nunca ha sacado más mariscos de los que necesita.",
"El capitán bajó la cabeza. Sabía que no podía contradecir a la Pincoya. Las luces se apagaron una a una, la música calló y el Caleuche se hundió lentamente. Tomás, don Ramón y tu perrita quedaron en el bote, mecidos por olas suaves, mientras la niebla se abría y aparecían las primeras estrellas."]}],
C:[
{e:0,k:"lec",sub:"Localizar",q:"¿Por qué está preocupado don Ramón?",o:[["Porque su nieto Tomás salió en bote y no ha regresado","K"],["Porque perdió sus redes en la niebla","C"],["Porque el Caleuche le robó su bote","N"],["Porque hay mucha niebla","P"]],w:"Don Ramón lo dice en el segundo párrafo: su nieto salió a buscar mariscos y no ha vuelto. La niebla es solo parte de la razón."},
{e:0,k:"voc",sub:"Significado en contexto",q:"En «manos agrietadas», la palabra «agrietadas» significa…",o:[["con grietas o partiduras en la piel","K"],["suaves y delicadas","C"],["muy limpias","N"],["pintadas de colores","N"]],w:"Las manos de un pescador suelen agrietarse por el agua salada y el frío."},
{e:1,k:"lec",sub:"Interpretar",q:"¿Qué sugiere que el barco «parecía flotar sin tocar el agua»?",o:[["Que es un barco mágico o sobrenatural","K"],["Que el barco era muy grande","P"],["Que nada de lo que ocurría era extraño","C"],["Que estaba hecho de plumas","N"]],w:"Un barco que flota sin tocar el agua no es normal: el detalle muestra que es un barco fantasma."},
{e:1,k:"ort",w:"embarcación"},
{e:1,k:"lec",sub:"Características del personaje",q:"¿Cómo es el capitán del Caleuche?",o:[["Misterioso y exigente: pone pruebas para liberar a Tomás","K"],["Amable y generoso: libera a Tomás sin condiciones","C"],["El ser más cruel que ha existido","A"],["Un pescador amigo de don Ramón","N"]],w:"El capitán exige que resuelvan sus candados y amenaza con dejarlos a bordo."},
{e:2,k:"voc",sub:"Correferencia",q:"En «Ella miró al capitán con firmeza», ¿a quién se refiere «Ella»?",o:[["A la Pincoya","K"],["A tu perrita detective","C"],["A la niebla","F"],["A la madre de Tomás","N"]],w:"«Ella» retoma a la mujer que surgió del agua en el párrafo anterior: la Pincoya."},
{e:2,k:"ord",sub:"Orden cronológico",q:"Ordena los hechos de la historia.",items:["Tomás salió a buscar mariscos y no regresó","Aparecieron luces y música entre la niebla","El capitán puso candados para liberar a Tomás","La Pincoya defendió al niño","El Caleuche se hundió y la niebla se abrió"],w:"La historia avanza del muelle al barco y termina con la ayuda de la Pincoya."},
{e:2,k:"lec",sub:"Tipo de texto",q:"El Caleuche y la Pincoya provienen de…",o:[["la mitología de Chiloé, transmitida en leyendas orales","K"],["un libro de ciencia sobre barcos","N"],["una noticia sobre el clima","F"],["todas las culturas del mundo por igual","A"]],w:"Son personajes de la mitología chilota, que se transmite de generación en generación."}
]},
/* ---------- Sala 2 · Mundo maravilloso · 8 candados ---------- */
{tablero:true,g:"maravilloso",t:"La feria de los sueños perdidos",clave:"FANTASIA",pista:"es lo que hace posible una feria como esta",
intro:"Un gato de bigotes plateados le robó el collar a tu perrita y la llevó hasta una feria que solo aparece una noche al año. Lanza el dado, avanza por el tablero y abre ocho candados para salvar un sueño antes de que se apague.",
fin:"Desde esa noche, en Valparaíso hay un joven que toca guitarra en la plaza los domingos. A veces, un gato de bigotes plateados se sienta a escucharlo.",
E:[
{t:"Escena 1: La feria que aparece a medianoche",P:[
"Una vez al año, cuando la luna llena coincide con el primer día del invierno, aparece en una plaza de Valparaíso una feria que nadie ha visto instalar. Sus toldos son de colores que no existen de día, y sus vendedores tienen sombras más largas que ellos mismos.",
"Tu perrita detective llegó persiguiendo a un gato de bigotes plateados que le había robado el collar. El gato se detuvo frente a un puesto con frascos de vidrio: en cada uno brillaba una luz pequeña que se movía como una luciérnaga encerrada.",
"—Son sueños perdidos —explicó la vendedora, una anciana de lentes redondos llamada doña Clarisa—. Cuando alguien deja de perseguir lo que quiere, su sueño se escapa y termina aquí. Yo los guardo hasta que alguien venga a buscarlos."]},
{t:"Escena 2: El frasco de Joaquín",P:[
"Uno de los frascos tenía una etiqueta escrita con letra infantil: «Joaquín, 13 años: ser músico». Doña Clarisa contó que Joaquín había dejado de tocar guitarra después de que unos compañeros se rieron de él en un acto del colegio. Desde entonces, su sueño brillaba cada vez más débil.",
"—Si un sueño pasa un año entero en un frasco, se apaga para siempre —advirtió la anciana—. A este le quedan pocas horas.",
"El gato de bigotes plateados maulló. Tu perrita entendió que no le había robado el collar por casualidad: la había traído hasta allí para que ayudara."]},
{t:"Escena 3: La canción de vuelta",P:[
"Doña Clarisa le explicó que un sueño no se puede devolver a la fuerza: la persona debe recordar por qué lo quería. Tu perrita llevó el frasco hasta la casa de Joaquín y lo dejó, sin hacer ruido, junto a su guitarra polvorienta.",
"Al amanecer, Joaquín despertó con una melodía en la cabeza que no recordaba haber escuchado nunca. Tomó la guitarra, sopló el polvo y empezó a tocar. Mientras sonaba la música, la luz salió del frasco y entró por la ventana como un pájaro que vuelve a su nido.",
"Esa noche, la feria desapareció de la plaza. Solo quedó, en el suelo, el collar de tu perrita y una nota de doña Clarisa: «Gracias por recordarle a alguien lo que era suyo»."]}],
C:[
{e:0,k:"lec",sub:"Localizar",q:"¿Cuándo aparece la feria?",o:[["Cuando la luna llena coincide con el primer día del invierno","K"],["Cuando hay luna llena","P"],["Todas las noches de invierno","C"],["Cuando llueve en Valparaíso","N"]],w:"Se necesitan las dos condiciones a la vez: luna llena y primer día del invierno."},
{e:0,k:"lec",sub:"Interpretar",q:"¿Qué sugiere que los vendedores tengan sombras «más largas que ellos mismos»?",o:[["Que la feria tiene algo mágico e inquietante","K"],["Que es mediodía y el sol está alto","C"],["Que los vendedores son muy altos","N"],["Que hay luna llena","P"]],w:"Es un detalle imposible en el mundo real: anuncia que estamos en un lugar mágico."},
{e:0,k:"lec",sub:"Localizar",q:"Según doña Clarisa, ¿cómo llega un sueño a la feria?",o:[["Se escapa cuando alguien deja de perseguir lo que quiere","K"],["Lo venden personas que ya no lo necesitan","C"],["Lo roba el gato de bigotes plateados","N"],["Se pierde","P"]],w:"La anciana explica la causa: dejar de perseguir lo que se quiere."},
{e:1,k:"ort",w:"guitarra"},
{e:1,k:"lec",sub:"Motivación del personaje",q:"¿Por qué Joaquín dejó de tocar guitarra?",o:[["Porque unos compañeros se rieron de él en un acto del colegio","K"],["Porque se le rompió la guitarra","N"],["Porque sus padres no lo dejaban tocar","N"],["Porque ya no le gustaba la música","C"]],w:"Joaquín no dejó de querer la música: dejó de tocar por la burla."},
{e:1,k:"voc",sub:"Correferencia",q:"En «la había traído hasta allí para que ayudara», ¿a quién había traído el gato?",o:[["A tu perrita detective","K"],["A doña Clarisa","C"],["A Joaquín","C"],["Al collar","F"]],w:"El gato robó el collar para que tu perrita lo siguiera hasta la feria."},
{e:2,k:"ord",sub:"Orden cronológico",q:"Ordena los hechos.",items:["El gato le robó el collar a tu perrita","Doña Clarisa le mostró los frascos de sueños","Tu perrita dejó el frasco junto a la guitarra","Joaquín volvió a tocar al amanecer","La feria desapareció de la plaza"],w:"Del robo del collar a la feria, y de la feria al sueño recuperado."},
{e:2,k:"lec",sub:"Interpretar",q:"¿Qué enseña la idea de que un sueño «no se puede devolver a la fuerza»?",o:[["Que cada persona debe reencontrarse por sí misma con lo que desea","K"],["Que los sueños perdidos nunca se recuperan","C"],["Que nadie puede ayudar a otra persona","A"],["Que hay que dejar el frasco sin hacer ruido","P"]],w:"Tu perrita ayuda, pero es Joaquín quien vuelve a tocar."}
]},
/* ---------- Sala 3 · Policial · 9 candados ---------- */
{tablero:true,g:"policial",t:"El caso del mural borrado",clave:"EVIDENCIA",pista:"es lo que se necesita antes de acusar a alguien",
intro:"El mural del 8°B amaneció cubierto de pintura gris y todos culpan al 8°A. Lanza el dado, avanza por el tablero y abre nueve candados para descubrir qué pasó de verdad.",
fin:"El nuevo mural tiene un colibrí más grande que el anterior. Los dos cursos lo pintaron juntos.",
E:[
{t:"Escena 1: El mural",P:[
"El 8°B había pasado un mes pintando un mural en la pared del patio: un enorme colibrí rodeado de flores nativas, con una frase en el centro: «Aquí todos cabemos». Lo inauguraron un viernes, con aplausos y fotos. El lunes, el mural amaneció cubierto con pintura gris.",
"La directora estaba furiosa. Exigió encontrar a los culpables y anunció que, si no aparecían, el 8°B no podría participar en la gira de estudios. Varios estudiantes acusaron de inmediato al 8°A, porque ese curso había perdido la votación para pintar el muro.",
"Tu perrita detective pidió calma. —Una acusación sin pruebas no es una investigación —dijo—. Es solo un rumor con apuro."]},
{t:"Escena 2: Lo que dicen las pistas",P:[
"Junto a la pared había un tarro de pintura gris vacío. En la etiqueta se leía el nombre de una ferretería y la fecha de compra: sábado 14, a las 9:15. El colegio estaba cerrado ese día, pero el auxiliar, don Ramón, había venido a reparar unas cañerías entre las ocho y las doce.",
"Don Ramón dijo que no vio a nadie. Sin embargo, recordó un detalle: cuando llegó, la reja trasera ya estaba abierta. También mencionó que la municipalidad había enviado una notificación al colegio el jueves anterior, pero que no sabía qué decía.",
"En la secretaría, tu perrita encontró la notificación. Decía que, según una ordenanza municipal, las paredes que dan a la calle no podían pintarse sin un permiso previo, y que en caso contrario debían cubrirse antes del lunes para evitar una multa."]},
{t:"Escena 3: La verdad gris",P:[
"La pared del mural daba justamente a la calle. Tu perrita fue a la ferretería y preguntó quién había comprado el tarro el sábado a las 9:15. El vendedor revisó la factura: la compra la había hecho la propia municipalidad, para su cuadrilla de mantención.",
"Nadie del 8°A había tocado el mural. Una cuadrilla municipal lo había cubierto siguiendo la ordenanza, porque el colegio no había pedido el permiso. La notificación había llegado, pero nadie la había leído a tiempo.",
"La directora pidió disculpas al 8°A frente a todo el colegio. Luego, junto con el centro de alumnos, solicitó el permiso a la municipalidad. Un mes después, el colibrí volvió a la pared. Esta vez, debajo de la frase, alguien agregó otra más pequeña: «Y todos merecemos ser escuchados antes de ser acusados»."]}],
C:[
{e:0,k:"lec",sub:"Localizar",q:"¿Qué representaba el mural?",o:[["Un colibrí rodeado de flores nativas, con la frase «Aquí todos cabemos»","K"],["Un colibrí","P"],["Un cóndor sobre la cordillera","N"],["Los rostros de los estudiantes del 8°B","N"]],w:"El mural tenía una imagen y una frase."},
{e:0,k:"lec",sub:"Inferencia",q:"¿Por qué varios estudiantes acusaron al 8°A?",o:[["Porque ese curso había perdido la votación para pintar el muro","K"],["Porque alguien los vio con pintura gris","N"],["Porque la directora los acusó primero","C"],["Porque el 8°A no iría a la gira","F"]],w:"La acusación se basaba en un motivo posible, no en una prueba."},
{e:0,k:"voc",sub:"Significado",q:"Tu perrita habla de «un rumor con apuro». Un rumor es…",o:[["una noticia que se difunde sin estar comprobada","K"],["una prueba confirmada por testigos","C"],["un ruido fuerte y repentino","N"],["una investigación policial","F"]],w:"Un rumor circula sin que nadie haya verificado si es cierto."},
{e:1,k:"lec",sub:"Localizar",q:"¿Qué datos aporta la etiqueta del tarro?",o:[["El nombre de la ferretería y la fecha y hora de compra","K"],["El nombre de la ferretería","P"],["El nombre de quien compró la pintura","C"],["El color del mural original","N"]],w:"La etiqueta no dice quién compró: eso se averigua después con la factura."},
{e:1,k:"ort",w:"notificación"},
{e:1,k:"voc",sub:"Polisemia",q:"En este texto, una «ordenanza municipal» es…",o:[["una norma dictada por la municipalidad","K"],["una persona que lleva recados en una oficina","F"],["un permiso para pintar murales","C"],["una orden de la directora","N"]],w:"«Ordenanza» también puede nombrar a un trabajador de oficina, pero aquí es una norma."},
{e:2,k:"lec",sub:"Conclusión",q:"¿Quién cubrió realmente el mural?",o:[["Una cuadrilla municipal, siguiendo la ordenanza","K"],["Estudiantes del 8°A, por venganza","C"],["Don Ramón, el auxiliar","C"],["La directora del colegio","N"]],w:"La factura de la ferretería resolvió el caso."},
{e:2,k:"ord",sub:"Orden real de los hechos",q:"Ordena los hechos según cuándo ocurrieron.",items:["Llegó la notificación de la municipalidad","Se inauguró el mural","Una cuadrilla compró pintura gris el sábado","El mural amaneció cubierto el lunes","La directora pidió disculpas al 8°A"],w:"La notificación llegó el jueves, antes incluso de la inauguración del viernes."},
{e:2,k:"lec",sub:"Evaluar",q:"¿Qué enseñanza agrega la nueva frase del mural?",o:[["Que antes de acusar hay que escuchar y buscar pruebas","K"],["Que todos caben en el colegio","P"],["Que nunca hay que acusar a nadie","A"],["Que los murales siempre necesitan permiso","F"]],w:"La frase nueva responde a lo que vivió el 8°A: fue acusado sin ser escuchado."}
]},
/* ---------- Sala 4 · Futurista · 9 candados ---------- */
{tablero:true,g:"futurista",t:"El dron que no volvió",clave:"ALGORITMO",pista:"es el conjunto de instrucciones que decide las rutas",
intro:"Año 2080. Un dron que llevaba un remedio urgente desapareció en medio de una tormenta en Chiloé. Lanza el dado, avanza por el tablero y abre nueve candados para entender qué falló.",
fin:"Don Ezequiel fue invitado a enseñarle al equipo de la base cómo se mueven las corrientes del canal. Ahora TEJUELA también aprende de los pescadores.",
E:[
{t:"Escena 1: Entregas desde el cielo",P:[
"En el año 2080, las islas del archipiélago de Chiloé estaban conectadas por una red de drones de reparto. Llevaban remedios, cartas y repuestos a las islas más pequeñas, donde las lanchas solo llegaban una vez por semana. El sistema era controlado por un algoritmo llamado TEJUELA, que decidía las rutas según el clima, el peso de la carga y la urgencia de cada pedido.",
"Una mañana de tormenta, el dron N-17 no regresó a la base de Castro. Llevaba insulina para don Belarmino, un anciano de una isla cercana que la necesitaba ese mismo día.",
"La operadora de la base, Millaray, revisó la pantalla. Según TEJUELA, el dron había seguido la ruta más corta, cruzando el canal justo cuando el viento era más fuerte."]},
{t:"Escena 2: La decisión del algoritmo",P:[
"Tu perrita revisó el registro de decisiones del sistema. Descubrió que TEJUELA había calculado dos rutas: una corta, por el canal abierto, y otra más larga, protegida por la costa. La ruta larga tardaba veinte minutos más, pero tenía un riesgo mucho menor.",
"El algoritmo eligió la ruta corta porque alguien lo había programado para priorizar siempre la rapidez en los pedidos urgentes. Nadie había previsto que, en una tormenta, llegar rápido podía significar no llegar.",
"Mientras tanto, un pescador avisó por radio que había visto un dron caído en la playa de un islote. Estaba dañado, pero su caja de carga seguía cerrada."]},
{t:"Escena 3: La última milla",P:[
"No había tiempo para enviar otro dron. Millaray llamó a don Ezequiel, un pescador que conocía cada corriente del canal. Él cruzó en su bote hasta la playa, rescató la caja y llevó la insulina hasta la casa de don Belarmino, que la recibió antes del anochecer.",
"Al día siguiente, Millaray y el equipo modificaron el programa. Desde entonces, cuando el viento supera cierto límite, TEJUELA debe elegir la ruta segura aunque sea más lenta, y avisar a una persona antes de despegar.",
"En la pantalla de la base, alguien pegó un papel escrito a mano: «Las máquinas calculan rutas; las personas deciden qué importa más»."]}],
C:[
{e:0,k:"lec",sub:"Localizar",q:"¿Por qué los drones eran tan importantes para las islas pequeñas?",o:[["Porque las lanchas solo llegaban una vez por semana","K"],["Porque llevaban remedios","P"],["Porque en Chiloé no existían lanchas","C"],["Porque eran más baratos que el correo","N"]],w:"Llevar remedios es lo que hacían; su importancia venía de que las lanchas pasaban poco."},
{e:0,k:"lec",sub:"Localizar",q:"¿Qué criterios usaba TEJUELA para decidir las rutas?",o:[["El clima, el peso de la carga y la urgencia del pedido","K"],["La urgencia de cada pedido","P"],["La distancia y el precio del envío","N"],["Solo la velocidad del viento","C"]],w:"El texto nombra tres criterios."},
{e:0,k:"voc",sub:"Hiperónimos",q:"«Remedios, cartas y repuestos» son ejemplos de…",o:[["la carga que transportaban los drones","K"],["las rutas que calculaba el algoritmo","F"],["las islas del archipiélago","F"],["los trabajadores de la base","N"]],w:"«Carga» es la palabra general que incluye a las demás."},
{e:1,k:"lec",sub:"Comparar",q:"¿Qué diferencia había entre las dos rutas?",o:[["La corta cruzaba el canal abierto; la larga tardaba veinte minutos más, pero era más segura","K"],["La larga tardaba veinte minutos más","P"],["La corta era más segura que la larga","C"],["La larga pasaba por la casa de don Ezequiel","N"]],w:"La comparación completa incluye tiempo y riesgo."},
{e:1,k:"lec",sub:"Interpretar",q:"¿Qué significa que «llegar rápido podía significar no llegar»?",o:[["Que priorizar la rapidez en una tormenta aumentaba el riesgo de perder el dron","K"],["Que el dron eligió la ruta corta","P"],["Que el dron llegó antes de tiempo","C"],["Que la insulina se venció en el camino","N"]],w:"La frase muestra que el criterio de rapidez no consideraba el peligro."},
{e:1,k:"ort",w:"previsto"},
{e:2,k:"lec",sub:"Localizar",q:"¿Quién llevó finalmente la insulina a don Belarmino?",o:[["Don Ezequiel, un pescador que rescató la caja en su bote","K"],["Un nuevo dron enviado desde Castro","C"],["Millaray, la operadora","C"],["Tu perrita detective","N"]],w:"No hubo tiempo para otro dron: ayudó alguien que conocía el canal."},
{e:2,k:"voc",sub:"Parónimos",q:"«Los drones servían para ___ de remedios a las islas». ¿Qué palabra significa «abastecer»?",o:[["proveer","K"],["prever","C"],["probar","F"],["prevenir","F"]],w:"«Proveer» es abastecer; «prever» es anticipar. Son parónimos."},
{e:2,k:"lec",sub:"Idea principal",q:"¿Qué idea expresa el papel pegado en la pantalla?",o:[["Las máquinas ayudan a calcular, pero las personas deben definir las prioridades","K"],["Las máquinas deben tomar todas las decisiones","C"],["Nunca hay que usar algoritmos","A"],["Las máquinas calculan rutas","P"]],w:"El papel distingue entre calcular y decidir qué importa."}
]},
/* ---------- Sala 5 · Terror cósmico (suave) · 10 candados ---------- */
{tablero:true,g:"terror",t:"La radio del faro",clave:"OBSERVADOR",pista:"es lo que parece haber del otro lado de la señal",
intro:"En un faro abandonado hay una radio que capta pitidos cada vez que se enciende la lámpara. Lanza el dado, avanza por el tablero y abre diez candados para descubrir el secreto del último farero.",
fin:"El observatorio todavía estudia la grabación. Amaro ya no graba videos de fantasmas: ahora quiere ser astrónomo.",
E:[
{t:"Escena 1: El faro abandonado",P:[
"En el extremo sur de la isla, sobre un acantilado negro, se levanta un faro que dejó de funcionar hace cuarenta años. Los pescadores de la caleta lo evitan. Dicen que, en las noches despejadas, su luz se enciende sola durante unos segundos, aunque ya no tiene electricidad.",
"Tu perrita detective llegó al faro con Amaro, un estudiante de octavo básico que quería grabar un video para su clase de ciencias. Amaro no creía en fantasmas. —Seguro es el reflejo de la luna en los vidrios —dijo, mientras subían la escalera de caracol.",
"En la sala de vigilancia encontraron una radio antigua, cubierta de polvo, y un cuaderno con tapas de cuero. La última página tenía fecha de 1986 y una frase escrita con letra apurada: «Ya no responde nadie desde la Tierra. Solo responde desde arriba»."]},
{t:"Escena 2: El cuaderno del farero",P:[
"El cuaderno pertenecía a Aurelio Navarro, el último farero. Durante años había anotado el clima, los barcos que pasaban y las reparaciones de la lámpara. Pero las últimas páginas eran distintas.",
"Aurelio contaba que una noche la radio había captado una señal extraña: una serie de pitidos que no correspondían a ningún barco. Al principio pensó que era una interferencia. Luego notó que los pitidos se repetían cada vez que él encendía la lámpara, como si alguien, muy lejos, respondiera a su luz.",
"Durante meses, Aurelio intentó descifrar el mensaje. En el margen había dibujado puntos unidos por líneas, como constelaciones. Debajo escribió: «No es un barco. No viene del mar. Mira hacia acá cada noche, como yo miro hacia allá»."]},
{t:"Escena 3: La señal",P:[
"Esa noche, el cielo estaba completamente despejado. Amaro conectó su linterna a la vieja lámpara del faro solo para probar. Apenas la luz se encendió, la radio crujió y comenzó a emitir pitidos: largos, cortos, largos.",
"Amaro retrocedió hasta la pared. Por primera vez, no dijo nada sobre reflejos ni explicaciones científicas. Tu perrita sintió cómo se le erizaba el pelo del lomo. Afuera, las estrellas parecían más cercanas que nunca, y una de ellas parpadeaba al mismo ritmo de los pitidos.",
"Amaro apagó la linterna. La radio guardó silencio. Cuando volvió a encenderla, los pitidos regresaron."]},
{t:"Escena 4: Lo que mira desde arriba",P:[
"Decidieron no volver a encender la luz. Bajaron la escalera en silencio, con la radio y el cuaderno en una mochila, y al día siguiente los entregaron al observatorio de la universidad más cercana.",
"Los astrónomos escucharon la grabación con atención. Dijeron que podía tratarse de una interferencia muy poco común, de un satélite antiguo o de un fenómeno todavía desconocido. Prometieron estudiarla con calma. Amaro se sintió aliviado al escuchar posibles explicaciones.",
"Pero esa noche, antes de dormir, miró por la ventana de su pieza. Una estrella parpadeaba lentamente: larga, corta, larga. Y Amaro no supo si debía cerrar la cortina o seguir mirando."]}],
C:[
{e:0,k:"lec",sub:"Localizar",q:"¿Qué cuentan los pescadores sobre el faro?",o:[["Que en noches despejadas su luz se enciende sola unos segundos","K"],["Que lo evitan","P"],["Que todavía funciona con electricidad","C"],["Que un farero sigue viviendo allí","N"]],w:"Evitarlo es lo que hacen; lo que cuentan es que la luz se enciende sola."},
{e:0,k:"lec",sub:"Características del personaje",q:"¿Cómo es Amaro al llegar al faro?",o:[["Escéptico: no cree en fantasmas y busca explicaciones científicas","K"],["Asustado y supersticioso","C"],["Desinteresado por la ciencia","C"],["Estudiante de octavo básico","P"]],w:"Ser estudiante de octavo es un dato, no un rasgo de su carácter."},
{e:0,k:"voc",sub:"Significado",q:"Una escalera «de caracol» es…",o:[["una escalera que sube girando en espiral","K"],["una escalera que se sube muy lento","F"],["una escalera hecha de conchas","N"],["una escalera de emergencia","N"]],w:"Se llama así por su forma, parecida a la concha de un caracol."},
{e:1,k:"ort",w:"interferencia"},
{e:1,k:"lec",sub:"Localizar",q:"¿Qué notó Aurelio sobre los pitidos?",o:[["Que se repetían cada vez que encendía la lámpara","K"],["Que se escuchaban solo cuando pasaban barcos","C"],["Que eran una serie de pitidos","P"],["Que venían desde la caleta","N"]],w:"La relación con la lámpara es lo que lo inquietó."},
{e:1,k:"voc",sub:"Correferencia",q:"En «Mira hacia acá cada noche, como yo miro hacia allá», ¿quién es el que «mira hacia acá»?",o:[["Lo que envía la señal desde el cielo","K"],["Un barco en el mar","C"],["Amaro","N"],["Aurelio, el farero","C"]],w:"Aurelio («yo») mira hacia el cielo; desde allá, algo mira hacia el faro."},
{e:2,k:"lec",sub:"Localizar",q:"¿Qué ocurrió cuando Amaro encendió la lámpara?",o:[["La radio emitió pitidos y una estrella parpadeó al mismo ritmo","K"],["La radio emitió pitidos","P"],["La lámpara se quemó","N"],["Apareció el fantasma del farero","N"]],w:"Los dos hechos juntos son lo que produce el miedo."},
{e:2,k:"lec",sub:"Interpretar",q:"¿Qué cambio muestra Amaro en la tercera escena?",o:[["Deja de buscar explicaciones y siente miedo ante lo desconocido","K"],["Retrocede hasta la pared","P"],["Se ríe de la situación","C"],["Decide quedarse a vivir en el faro","N"]],w:"Retroceder es la acción; el cambio es interior: el escéptico ya no tiene respuestas."},
{e:3,k:"ord",sub:"Orden cronológico",q:"Ordena los hechos.",items:["Aurelio escribió la última página del cuaderno","Amaro y tu perrita encontraron el cuaderno","Amaro conectó su linterna a la lámpara","Entregaron la radio al observatorio","Amaro vio una estrella parpadear desde su ventana"],w:"Del pasado del farero al presente de Amaro."},
{e:3,k:"lec",sub:"Género literario",q:"¿Por qué el final inquieta, aunque los astrónomos den posibles explicaciones?",o:[["Porque el misterio queda abierto y la señal parece seguir a Amaro","K"],["Porque los astrónomos confirman que es un extraterrestre","C"],["Porque la radio explota","N"],["Porque nada en el universo tiene explicación","A"]],w:"El terror cósmico deja una pregunta sin respuesta frente a algo enorme y desconocido."}
]}
];
