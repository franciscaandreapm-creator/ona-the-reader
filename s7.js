/* Escape rooms de 7° básico: 10 salas de dificultad creciente (8 a 12 candados). C: candados. k: lec (alternativas), ord (ordenar), voc (vocabulario), ort (ortografía, w = palabra de la escena). */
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
]},
/* ---------- Sala 2 · Mitológico · 8 candados ---------- */
{g:"mitologico",t:"Tren Tren y Cai Cai",clave:"TRENTREN",pista:"es el nombre de la serpiente que protegió a la gente",
intro:"Tu perrita viajó a un tiempo muy antiguo, cuando el mar quiso cubrir la tierra del sur de Chile. Debe abrir ocho candados para ayudar a una comunidad a resistir.",
fin:"Tu perrita guardó la concha de Ayelén en su collar. Cada vez que la escucha, le parece oír el mar del sur y una voz que le recuerda que nadie se salva solo.",
E:[
{t:"Escena 1: El cerro que crece",P:[
"Tu perrita detective apareció en una ladera verde del sur de Chile, en un tiempo muy antiguo. El cielo estaba oscuro y el mar rugía con una fuerza que nunca había escuchado. Una niña mapuche llamada Ayelén corría cerro arriba llevando un cántaro de agua.",
"—¡Sube rápido! —gritó Ayelén—. Cai Cai Vilu, la serpiente del mar, está enojada. Hace subir las aguas para cubrir la tierra.",
"Ayelén explicó que su abuela le había contado esta historia muchas veces. En el mar vivía Cai Cai Vilu, y en la tierra, Tren Tren Vilu, una serpiente protectora. Cuando el mar subía, Tren Tren elevaba los cerros para salvar a las personas."]},
{t:"Escena 2: La lucha de las serpientes",P:[
"Desde la cima, vieron cómo las olas golpeaban la montaña. Cada vez que el agua subía, el cerro crecía un poco más, como si respirara. Las familias se apretaban unas contra otras, compartiendo mantas y alimentos.",
"Pero el cerro estaba cansado. Ayelén dijo que Tren Tren necesitaba ayuda: la gente debía mantener la calma, cuidarse entre todos y no abandonar a nadie. —Mi abuela dice que la fuerza de Tren Tren crece cuando las personas se ayudan —susurró.",
"Tu perrita vio a un anciano que no podía subir más. Sin pensarlo, Ayelén y otros niños lo tomaron de los brazos y lo llevaron hasta la cima."]},
{t:"Escena 3: El agua se retira",P:[
"Al amanecer, Cai Cai Vilu se rindió. Las aguas bajaron lentamente y dejaron la tierra cubierta de algas, conchas y troncos. Muchos valles habían cambiado de forma, y donde antes había llanuras ahora se veían islas.",
"La abuela de Ayelén explicó que así se formaron muchas islas y canales del sur. Luego agregó que esta historia no solo explica el paisaje: también recuerda que, en los momentos difíciles, una comunidad se salva cuando nadie queda atrás.",
"Ayelén le regaló a tu perrita una pequeña concha. —Para que recuerdes el nombre de quien nos protegió —dijo."]}],
C:[
{e:0,k:"lec",sub:"Localizar",q:"¿Quién era Cai Cai Vilu?",o:[["La serpiente del mar, que hacía subir las aguas","K"],["La serpiente de la tierra, que protegía a las personas","C"],["La abuela de Ayelén","N"],["Un cerro muy alto","F"]],w:"Ayelén lo explica: Cai Cai Vilu vive en el mar; Tren Tren Vilu, en la tierra."},
{e:0,k:"voc",sub:"Correferencia",q:"En «Hace subir las aguas para cubrir la tierra», ¿quién hace subir las aguas?",o:[["Cai Cai Vilu","K"],["Tren Tren Vilu","C"],["Ayelén","N"],["El cántaro","F"]],w:"La oración anterior nombra a Cai Cai Vilu, y el verbo «hace» se refiere a ella."},
{e:1,k:"lec",sub:"Localizar",q:"¿Qué ocurría con el cerro cada vez que el agua subía?",o:[["Crecía un poco más","K"],["Se hundía en el mar","C"],["Se partía en dos","N"],["Se quedaba siempre igual","C"]],w:"El texto dice que el cerro crecía «como si respirara»."},
{e:1,k:"voc",sub:"Sinónimos",q:"En la escena, «susurró» significa…",o:[["habló en voz muy baja","K"],["gritó con fuerza","C"],["cantó una canción","N"],["corrió rápido","F"]],w:"Susurrar es hablar muy bajito. Gritar sería lo contrario."},
{e:1,k:"lec",sub:"Características del personaje",q:"¿Qué muestra Ayelén cuando ayuda al anciano?",o:[["Que es solidaria y no deja a nadie atrás","K"],["Que es egoísta","C"],["Que es fuerte","P"],["Que es nieta del anciano","N"]],w:"Ayelén pone en práctica lo que dijo su abuela: no abandonar a nadie."},
{e:2,k:"ort",w:"valles"},
{e:2,k:"lec",sub:"Propósito del mito",q:"Además de entretener, ¿qué explica este mito?",o:[["El origen de islas y canales del sur, y el valor de cuidarse en comunidad","K"],["El origen de las islas del sur","P"],["Cómo se pesca en el mar","N"],["Que las serpientes son siempre malvadas","A"]],w:"La abuela explica las dos cosas: el paisaje y la enseñanza sobre la comunidad."},
{e:2,k:"ord",sub:"Orden cronológico",q:"Ordena los hechos.",items:["Tu perrita encontró a Ayelén corriendo cerro arriba","Las familias se reunieron en la cima","Los niños ayudaron a un anciano a llegar a la cima","Las aguas bajaron al amanecer","Ayelén le regaló una concha a tu perrita"],w:"La historia va de la huida al cerro hasta el amanecer y la despedida."}
]},
/* ---------- Sala 3 · Policial · 9 candados ---------- */
{g:"policial",t:"La hámster desaparecida del 7°B",clave:"HUELLITAS",pista:"son las marcas que deja un animal al caminar",
intro:"Canela, la hámster del curso, desapareció de su jaula durante el fin de semana. Tu perrita detective debe abrir nueve candados sin acusar a nadie antes de tiempo.",
fin:"Canela volvió a su jaula, ahora con un candado pequeño. El 7°B pegó en la pared una lista de cuidados, y el primer punto dice: «Revisar el pestillo».",
E:[
{t:"Escena 1: La jaula vacía",P:[
"El lunes en la mañana, el 7°B descubrió que Canela, la hámster del curso, no estaba en su jaula. La puerta de la jaula estaba abierta, pero no rota. En el suelo había semillas de girasol desparramadas y un rastro de aserrín que llegaba hasta la estantería.",
"La profesora jefe, la señora Patricia, recordó que el viernes la encargada de cuidar a Canela había sido Josefa. Josefa aseguró que había cerrado la jaula antes de irse, aunque admitió que ese día salió apurada porque la esperaba su papá.",
"Tu perrita detective observó todo con atención. Un buen detective no culpa a nadie antes de reunir las pistas."]},
{t:"Escena 2: Las pistas",P:[
"Detrás de la estantería, tu perrita encontró pequeñas huellas en el polvo y un trozo de papel mordisqueado. Las huellas seguían hacia un agujero en la pared, junto al enchufe.",
"El auxiliar, don Manuel, contó que el sábado había entrado a la sala para encerar el piso. Recordó que la jaula estaba sobre una silla y que él la movió al suelo para limpiar. —La dejé al lado de la estantería —dijo—, pero no me fijé si la puerta estaba bien cerrada.",
"Josefa mostró una foto que había tomado el viernes antes de irse: en ella se veía la jaula cerrada, con el pestillo puesto."]},
{t:"Escena 3: Canela aparece",P:[
"Los estudiantes pusieron semillas de girasol frente al agujero y esperaron en silencio. Después de unos minutos, asomó un hocico rosado. ¡Era Canela! Había armado un nido con papel y aserrín dentro de la pared.",
"La profesora concluyó que, al mover la jaula, el pestillo probablemente se soltó con el golpe. Nadie había sido descuidado a propósito. Aun así, el curso decidió poner un candado pequeño en la jaula y escribir una lista de cuidados.",
"Josefa sonrió aliviada. Tu perrita detective anotó en su libreta: «Antes de acusar, hay que revisar todas las pistas»."]}],
C:[
{e:0,k:"lec",sub:"Localizar",q:"¿Qué pistas había cerca de la jaula?",o:[["Semillas de girasol desparramadas y un rastro de aserrín","K"],["Semillas de girasol","P"],["Una nota de despedida","N"],["Los restos de una jaula rota","C"]],w:"El primer párrafo menciona las dos pistas. La jaula estaba abierta, pero no rota."},
{e:0,k:"lec",sub:"Inferencia",q:"¿Por qué al principio Josefa parecía sospechosa?",o:[["Era la encargada de Canela el viernes y salió apurada","K"],["La vieron sacar a Canela de la jaula","C"],["Tenía la llave de la sala","N"],["Le gustan mucho los hámsteres","F"]],w:"Ser la última encargada y salir apurada la hacía parecer descuidada, aunque eso no era una prueba."},
{e:0,k:"voc",sub:"Sinónimos",q:"«Semillas desparramadas» significa que las semillas estaban…",o:[["esparcidas por el suelo","K"],["ordenadas en fila","C"],["comidas por completo","N"],["guardadas en una bolsa","C"]],w:"Desparramar es esparcir algo en distintas direcciones."},
{e:1,k:"lec",sub:"Interpretar pistas",q:"¿Qué indican las huellas y el papel mordisqueado?",o:[["Que Canela escapó por su cuenta hacia el agujero de la pared","K"],["Que alguien se llevó a Canela en una mochila","C"],["Que había un gato en la sala","N"],["Que Canela tenía hambre","P"]],w:"Las huellas pequeñas van hacia el agujero: Canela se fue caminando."},
{e:1,k:"voc",sub:"Parónimos",q:"«Don Manuel entró a la sala para ___ el piso», es decir, para darle cera. ¿Qué palabra corresponde?",o:[["encerar","K"],["encerrar","C"],["cerrar","F"],["enterrar","N"]],w:"«Encerar» es dar cera; «encerrar» es meter algo en un lugar cerrado. Son parónimos."},
{e:1,k:"lec",sub:"Evaluar",q:"¿Por qué la foto de Josefa es una prueba importante?",o:[["Demuestra que la jaula estaba cerrada cuando ella se fue","K"],["Demuestra que Josefa dejó la jaula abierta","C"],["Muestra cómo era la jaula","P"],["Muestra a don Manuel limpiando","N"]],w:"La foto prueba que la jaula se abrió después de que Josefa se fue."},
{e:2,k:"ort",w:"pestillo"},
{e:2,k:"lec",sub:"Conclusión",q:"¿Cómo se explica finalmente la fuga de Canela?",o:[["El pestillo se soltó cuando movieron la jaula para limpiar","K"],["Josefa olvidó cerrar la jaula","C"],["Alguien abrió la jaula a propósito","C"],["Los hámsteres siempre se escapan solos","A"]],w:"La profesora concluye que el golpe al mover la jaula soltó el pestillo."},
{e:2,k:"ord",sub:"Orden real de los hechos",q:"Ordena los hechos según cuándo ocurrieron, no según cuándo se contaron.",items:["Josefa cerró la jaula y le tomó una foto","Don Manuel movió la jaula para encerar el piso","El curso encontró la jaula vacía","Tu perrita siguió las huellas hasta el agujero","Canela salió atraída por las semillas"],w:"Viernes, sábado y lunes: el orden real no es el mismo en que la historia lo cuenta."}
]},
/* ---------- Sala 4 · Futurista · 9 candados ---------- */
{g:"futurista",t:"La semilla de Neo Santiago",clave:"HOLOGRAMA",pista:"es la imagen de luz que reemplazó a los árboles",
intro:"Año 2150. En Neo Santiago ya no quedan árboles verdaderos. Tu perrita detective debe abrir nueve candados para ayudar a Antü a salvar una semilla antes de que lleguen los robots de limpieza.",
fin:"Años después, en el cerro de Neo Santiago crece un pequeño bosque. Junto a la araucaria más antigua hay un cartel: «Plantada por Antü. Alguien tenía que empezar».",
E:[
{t:"Escena 1: El parque de luz",P:[
"En el año 2150, Neo Santiago brillaba día y noche. Los parques ya no tenían árboles verdaderos: en su lugar había hologramas de araucarias, quillayes y peumos que se movían con un viento simulado. Se veían perfectos, pero no daban sombra ni olían a nada.",
"Antü, una niña de doce años, encontró algo extraño en el bolsillo de un abrigo antiguo de su bisabuela: una semilla café, dura y pequeña. Ningún escáner de la ciudad pudo identificarla. —Es un piñón —le explicó su bisabuela por videollamada—. Es la semilla de la araucaria.",
"Tu perrita detective apareció junto a Antü justo cuando una alarma sonó en su pulsera: los robots de limpieza recogerían cualquier objeto orgánico de la ciudad en dos horas."]},
{t:"Escena 2: La última tierra",P:[
"Antü sabía que en Neo Santiago casi no quedaba tierra. Las calles, los techos y hasta los parques estaban cubiertos de paneles. Pero recordó un lugar: el antiguo cerro, que la ciudad había cerrado hacía cincuenta años porque «no era rentable».",
"Para llegar, tuvieron que cruzar un túnel donde los hologramas fallaban. Por momentos, los árboles de luz se apagaban y dejaban ver muros grises. Antü se detuvo. —Nunca había visto la ciudad sin hologramas —dijo—. Parece más pequeña y más triste.",
"En la cima del cerro encontraron un trozo de tierra húmeda, rodeado de piedras. Allí todavía crecían pastos silvestres y unas flores amarillas que ningún holograma mostraba."]},
{t:"Escena 3: La semilla",P:[
"Antü cavó un hoyo con las manos y enterró el piñón. Tu perrita la ayudó a regarlo con el agua de su botella. Los robots de limpieza llegaron poco después, pero sus sensores no detectaron la semilla bajo la tierra.",
"Antü sabía que una araucaria crece muy lentamente: puede tardar décadas en ser un árbol alto. Probablemente ella sería una anciana cuando el árbol diera sus primeros piñones. Aun así, sonrió. —Alguien tiene que empezar —dijo.",
"Esa noche, Antü publicó un mensaje en la red de la ciudad: «Hay tierra en el cerro. Si tienen semillas reales, tráiganlas». A la mañana siguiente, había veinte personas esperando en la entrada del túnel."]}],
C:[
{e:0,k:"lec",sub:"Localizar",q:"¿Qué les faltaba a los árboles holográficos?",o:[["No daban sombra ni tenían olor","K"],["Se veían imperfectos y borrosos","C"],["Estaban siempre apagados","N"],["No daban sombra","P"]],w:"El texto dice que se veían perfectos, «pero no daban sombra ni olían a nada»."},
{e:0,k:"voc",sub:"Hipónimos",q:"Araucaria, quillay y peumo son hipónimos de…",o:[["árbol","K"],["parque","F"],["flor","N"],["holograma","C"]],w:"Son tipos de árbol: «árbol» es la palabra general, o hiperónimo."},
{e:0,k:"lec",sub:"Inferencia",q:"¿Por qué era urgente actuar?",o:[["Los robots recogerían todo objeto orgánico en dos horas","K"],["La bisabuela necesitaba la semilla de vuelta","N"],["El parque iba a cerrar esa noche","N"],["Antü tenía solo doce años","F"]],w:"La alarma de la pulsera anuncia que llegarán los robots de limpieza."},
{e:1,k:"voc",sub:"Significado en contexto",q:"El cerro se cerró porque «no era rentable». ¿Qué significa «rentable»?",o:[["que produce ganancias económicas","K"],["que siempre produce pérdidas","C"],["que es muy antiguo","N"],["que se puede arrendar","F"]],w:"Algo rentable deja ganancias. La ciudad cerró el cerro porque no le daba dinero."},
{e:1,k:"lec",sub:"Interpretar",q:"¿Qué descubre Antü cuando fallan los hologramas?",o:[["Que la ciudad real es gris y más triste de lo que parece","K"],["Que la ciudad es más bonita sin hologramas","C"],["Que el túnel está lleno de árboles verdaderos","N"],["Que los hologramas a veces se apagan","P"]],w:"Antü dice que la ciudad sin hologramas «parece más pequeña y más triste»."},
{e:1,k:"ort",w:"húmeda"},
{e:2,k:"lec",sub:"Características del personaje",q:"¿Qué actitud muestra Antü al decir «Alguien tiene que empezar»?",o:[["Perseverancia: actúa aunque no verá pronto el resultado","K"],["Impaciencia: quiere ver el árbol al día siguiente","C"],["Desánimo: cree que nada sirve","C"],["Miedo a los robots de limpieza","N"]],w:"Antü sabe que la araucaria tardará décadas, y aun así la planta."},
{e:2,k:"lec",sub:"Interpretar el final",q:"¿Qué muestra el final del relato?",o:[["Que una acción pequeña puede inspirar a otras personas","K"],["Que nadie respondió al mensaje de Antü","C"],["Que los robots destruyeron el cerro","N"],["Que todos los problemas de la ciudad se resolvieron","A"]],w:"Veinte personas llegan al túnel: la acción de Antü contagia a otros."},
{e:2,k:"ord",sub:"Orden cronológico",q:"Ordena los hechos.",items:["Antü encontró una semilla en un abrigo antiguo","Su bisabuela le explicó qué era un piñón","Cruzaron el túnel donde fallaban los hologramas","Antü plantó la semilla en el cerro","Veinte personas llegaron a la entrada del túnel"],w:"La historia avanza desde el hallazgo de la semilla hasta la respuesta de la ciudad."}
]},
/* ---------- Sala 5 · Distópico · 10 candados ---------- */
{g:"distopico",t:"La escuela sin recreos",clave:"RECREACION",pista:"es la palabra que nombra el tiempo para jugar y descansar",
intro:"En la Escuela Eficiente se eliminaron los recreos y cada minuto se mide con una pulsera. Tu perrita detective debe abrir diez candados para ayudar a Bruno a demostrar que el descanso también sirve para aprender.",
fin:"El recreo de prueba se volvió permanente. En la pared del patio, alguien pintó una frase: «Descansar también es aprender». Nadie sabe quién fue, pero Bruno sonríe cada vez que pasa por ahí.",
E:[
{t:"Escena 1: La Escuela Eficiente",P:[
"La Escuela Eficiente tenía una regla que todos debían cumplir: «El tiempo es productividad». Por eso, hacía tres años el director había eliminado los recreos. Los estudiantes pasaban de una clase a otra sin pausa, y cada uno llevaba una pulsera que medía cuántos minutos estaba concentrado.",
"En las paredes había pantallas con un ranking. Los primeros lugares recibían puntos para comprar útiles; los últimos debían quedarse después de clases. Nadie corría por los pasillos ni conversaba en voz alta, porque las risas restaban puntos.",
"Tu perrita detective entró en la escuela escondida en la mochila de Bruno, un estudiante de séptimo que siempre estaba en los últimos lugares del ranking."]},
{t:"Escena 2: El cuaderno de Bruno",P:[
"Bruno le mostró a tu perrita un cuaderno secreto. Había anotado sus resultados durante un mes. Los días en que lograba caminar unos minutos al aire libre, aunque fuera a escondidas, sus notas mejoraban. Los días sin pausa, olvidaba casi todo lo que estudiaba.",
"—No soy flojo —le dijo Bruno—. Mi cerebro se cansa. Leí en un libro de la biblioteca que el descanso ayuda a ordenar lo aprendido. Pero si lo digo, el director dirá que solo quiero jugar.",
"Tu perrita le propuso algo: no reclamar sin pruebas, sino investigar junto a otros compañeros y presentar los resultados."]},
{t:"Escena 3: El experimento",P:[
"Durante dos semanas, quince estudiantes se turnaron para tomar cinco minutos de pausa cada hora, mientras otros quince seguían el horario normal. Anotaron sus resultados en pruebas cortas. La profesora de ciencias, la señora Gloria, aceptó revisar los datos en secreto.",
"Los resultados fueron claros: el grupo con pausas recordó más contenidos y cometió menos errores. Además, sus integrantes dijeron sentirse menos irritables. La profesora Gloria advirtió que el experimento era pequeño y que convenía repetirlo, pero reconoció que los datos eran interesantes."]},
{t:"Escena 4: La asamblea",P:[
"En la asamblea de fin de mes, Bruno pidió la palabra. Con la voz temblorosa, presentó un gráfico y explicó el experimento. Algunos profesores murmuraron; el director frunció el ceño.",
"Entonces la profesora Gloria se puso de pie y confirmó que los datos eran reales. Varios apoderados aplaudieron. Después de una larga discusión, el director aceptó probar un recreo de quince minutos durante un semestre.",
"Al día siguiente, por primera vez en tres años, se escuchó una pelota rebotando en el patio. Bruno no estaba en el primer lugar del ranking, pero estaba sonriendo."]}],
C:[
{e:0,k:"lec",sub:"Localizar",q:"¿Por qué el director eliminó los recreos?",o:[["Porque pensaba que todo el tiempo debía usarse para producir","K"],["Porque los estudiantes lo pidieron","C"],["Porque el patio estaba en reparación","N"],["Porque existía una regla en la escuela","P"]],w:"La regla «El tiempo es productividad» explica la decisión. Decir solo que había una regla no explica cuál ni por qué."},
{e:0,k:"lec",sub:"Interpretar",q:"¿Qué muestra el detalle de que «las risas restaban puntos»?",o:[["Que la escuela castigaba incluso la alegría para mantener el control","K"],["Que la escuela premiaba el buen humor","C"],["Que en la escuela había un ranking","P"],["Que en todas las escuelas está prohibido reírse","A"]],w:"Castigar la risa muestra hasta qué punto la escuela controla a sus estudiantes: es un rasgo distópico."},
{e:0,k:"voc",sub:"Significado",q:"«Productividad» significa…",o:[["capacidad de lograr resultados en cierto tiempo","K"],["falta de trabajo o de actividad","C"],["cantidad de productos que vende una tienda","N"],["tiempo libre para descansar","C"]],w:"La escuela medía cuánto «producía» cada estudiante por minuto."},
{e:1,k:"lec",sub:"Localizar",q:"¿Qué descubrió Bruno al anotar sus resultados?",o:[["Que los días con una pausa al aire libre sus notas mejoraban","K"],["Que estudiar sin pausa lo hacía recordar más","C"],["Que olvidaba casi todo lo que estudiaba","P"],["Que el director también salía a caminar","N"]],w:"Bruno comparó días con pausa y días sin pausa. Olvidar le pasaba solo los días sin pausa."},
{e:1,k:"voc",sub:"Antónimos",q:"¿Cuál es el antónimo de «flojo»?",o:[["trabajador","K"],["perezoso","C"],["cansado","F"],["distraído","F"]],w:"«Perezoso» es un sinónimo de flojo. Lo contrario es «trabajador»."},
{e:1,k:"lec",sub:"Evaluar",q:"¿Por qué tu perrita propone investigar antes de reclamar?",o:[["Porque un reclamo con pruebas es más difícil de rechazar","K"],["Porque reclamar siempre es malo","A"],["Porque quería ganar puntos en el ranking","N"],["Porque el cuaderno estaba escondido","F"]],w:"Bruno temía que no le creyeran. Las pruebas convierten una opinión en un argumento."},
{e:2,k:"lec",sub:"Lectura precisa",q:"¿Qué advirtió la profesora Gloria sobre el experimento?",o:[["Que era pequeño y convenía repetirlo, aunque los datos eran interesantes","K"],["Que los datos eran interesantes","P"],["Que demostraba sin ninguna duda que los recreos funcionan","C"],["Que los experimentos escolares nunca sirven","A"]],w:"La profesora valora los datos, pero también reconoce sus límites."},
{e:2,k:"ort",w:"irritables"},
{e:3,k:"voc",sub:"Correferencia",q:"En «Con la voz temblorosa, presentó un gráfico», ¿quién presentó el gráfico?",o:[["Bruno","K"],["El director","C"],["La profesora Gloria","C"],["Un apoderado","N"]],w:"La oración anterior dice que Bruno pidió la palabra: él es quien presenta."},
{e:3,k:"ord",sub:"Orden cronológico",q:"Ordena los hechos.",items:["El director eliminó los recreos","Bruno anotó sus resultados en un cuaderno secreto","Treinta estudiantes participaron en el experimento","Bruno presentó el gráfico en la asamblea","Se escuchó una pelota rebotando en el patio"],w:"De la regla injusta a la investigación, y de la investigación al cambio."}
]},
/* ---------- Sala 6 · Mundo maravilloso · 10 candados ---------- */
{g:"maravilloso",t:"La dragona que tenía hipo",clave:"DRAGONCITO",pista:"es una forma cariñosa de llamar a un dragón pequeño",
intro:"Fumarola, la dragona que calienta el reino de Ventisca, amaneció con un hipo mágico y el pueblo se está congelando. Tu perrita detective debe abrir diez candados para descubrir qué le pasa.",
fin:"Desde entonces, cada invierno, Fumarola visita la escuela del reino. Les cuenta a los niños que una vez tuvo un hipo de nieve, y que se le quitó cuando se atrevió a decir lo que sentía.",
E:[
{t:"Escena 1: El reino de Ventisca",P:[
"En el reino de Ventisca, al norte de las montañas de hielo, vivía Fumarola, una dragona pequeña que debía calentar las casas del pueblo durante el invierno. Cada tarde soplaba un fuego suave sobre las chimeneas y los vecinos le dejaban tazas de leche tibia como agradecimiento.",
"Pero una mañana Fumarola amaneció con hipo. Cada vez que hipaba, en vez de fuego le salían burbujas de jabón, copos de nieve o, peor aún, pequeñas tormentas de granizo. El pueblo empezaba a congelarse.",
"La reina Amapola llamó a tu perrita detective. —Los sabios dicen que el hipo de un dragón no es una enfermedad, sino una señal —explicó—. Algo le preocupa a Fumarola y no sabe decirlo."]},
{t:"Escena 2: Los remedios fallidos",P:[
"Los habitantes probaron todos los remedios conocidos. El panadero le dio a Fumarola un vaso de agua al revés; la costurera la asustó con un grito; el alcalde le pidió que aguantara la respiración mientras contaba hasta cien. Nada funcionó: el hipo empeoró y una nevada cubrió la plaza.",
"Tu perrita observó que el hipo aparecía con más fuerza cada vez que alguien hablaba del «gran concurso». Al preguntar, descubrió que en una semana se celebraría el Concurso de Dragones del Reino, y que Fumarola, por ser la dragona del pueblo, debía participar.",
"—Nunca ha volado frente a tanta gente —comentó un niño—. Y los otros dragones son enormes."]},
{t:"Escena 3: La conversación en la cueva",P:[
"Tu perrita subió a la cueva de Fumarola. La encontró enroscada, con la cola tapándole la cara. Al principio no quiso hablar, pero luego confesó en voz baja: —Tengo miedo de hacer el ridículo. Soy la más pequeña. Todos se van a reír de mí.",
"Tu perrita no le dijo que su miedo era tonto. Le contó, en cambio, que ella también sentía nervios antes de cada caso, y que los nervios no significan que una no sea capaz, sino que algo le importa.",
"Fumarola levantó la cabeza. Mientras conversaban, el hipo se volvió más suave y, por primera vez en días, de su nariz salió una pequeña chispa."]},
{t:"Escena 4: El concurso",P:[
"El día del concurso, Fumarola no ganó la prueba de vuelo más alto ni la de fuego más grande. Pero en la prueba de precisión encendió cien velas en un pastel sin derretir ni una gota de cera. El público aplaudió de pie.",
"Esa noche regresó al pueblo y calentó todas las chimeneas. Los vecinos le dejaron, como siempre, tazas de leche tibia. Fumarola ya no tenía hipo, y había aprendido algo que guardaría para siempre: hablar de lo que sentimos también es una forma de valentía."]}],
C:[
{e:0,k:"lec",sub:"Localizar",q:"¿Qué trabajo tenía Fumarola en el pueblo?",o:[["Calentar las casas durante el invierno","K"],["Cuidar el castillo de la reina","N"],["Traer la nieve al reino","C"],["Soplar fuego","P"]],w:"Soplar fuego es solo una parte: su trabajo era calentar las casas en invierno."},
{e:0,k:"voc",sub:"Sinónimos",q:"Le dejaban «leche tibia». ¿Qué significa «tibia»?",o:[["templada, ni fría ni caliente","K"],["hirviendo","C"],["helada","C"],["muy dulce","N"]],w:"Algo tibio está entre frío y caliente."},
{e:0,k:"lec",sub:"Localizar",q:"Según los sabios, ¿qué significa el hipo de un dragón?",o:[["Que algo le preocupa y no sabe decirlo","K"],["Que está gravemente enfermo","C"],["Que tomó leche demasiado fría","N"],["Que todos los dragones tienen hipo en invierno","A"]],w:"La reina explica que el hipo «no es una enfermedad, sino una señal»."},
{e:1,k:"lec",sub:"Interpretar",q:"¿Por qué fallaron los remedios del pueblo?",o:[["Atacaban el hipo, pero no la preocupación que lo causaba","K"],["Eran remedios muy antiguos","N"],["Fumarola se negó a probarlos","C"],["El hipo empeoró con ellos","P"]],w:"Que el hipo empeorara es un hecho, no la razón. Los remedios fallaron porque el problema era una preocupación."},
{e:1,k:"lec",sub:"Inferencia",q:"¿Qué pista descubre tu perrita sobre la causa del hipo?",o:[["Empeoraba cada vez que alguien hablaba del concurso","K"],["Aparecía solo cuando nevaba","C"],["Se calmaba cuando comía pan","N"],["Aparecía siempre en las mañanas","N"]],w:"Relacionar el hipo con el concurso lleva a tu perrita a la verdadera causa."},
{e:2,k:"voc",sub:"Correferencia",q:"En «Al principio no quiso hablar», ¿quién no quiso hablar?",o:[["Fumarola","K"],["Tu perrita detective","C"],["La reina Amapola","N"],["El niño del pueblo","N"]],w:"La oración anterior describe a Fumarola en su cueva."},
{e:2,k:"lec",sub:"Evaluar",q:"¿Por qué la respuesta de tu perrita ayuda a Fumarola?",o:[["No desprecia su miedo y le muestra que los nervios indican que algo le importa","K"],["Le dice que su miedo es una tontería","C"],["Le cuenta que ella también tiene nervios","P"],["Le promete que va a ganar el concurso","N"]],w:"Contar sus propios nervios es parte de la respuesta, pero lo que ayuda es el sentido que le da: los nervios muestran que algo importa."},
{e:3,k:"ort",w:"precisión"},
{e:3,k:"ord",sub:"Orden cronológico",q:"Ordena los hechos.",items:["Fumarola amaneció con hipo","El pueblo probó varios remedios","Tu perrita descubrió lo del concurso","Fumarola confesó su miedo en la cueva","Fumarola encendió cien velas en el concurso"],w:"Del problema a los intentos fallidos, y de la conversación a la solución."},
{e:3,k:"lec",sub:"Mensaje",q:"¿Cuál es la enseñanza principal del relato?",o:[["Hablar de lo que sentimos también es una forma de valentía","K"],["Hay que participar siempre en los concursos","P"],["Solo los dragones grandes pueden ganar","C"],["Ganar es lo único importante","A"]],w:"El narrador lo dice en la última oración: es lo que Fumarola aprendió."}
]},
/* ---------- Sala 7 · Mitológico · 11 candados ---------- */
{g:"mitologico",t:"Teseo y el Laberinto",clave:"INTELIGENTE",pista:"es lo que tuvo que ser Teseo para salir del Laberinto",
intro:"Tu perrita viajó a la antigua Grecia. Catorce jóvenes de Atenas serán encerrados en el Laberinto del Minotauro. Debe abrir once candados para seguir el mito hasta su final.",
fin:"Tu perrita regresó a casa con un trozo de hilo rojo en el collar. Le recuerda que los héroes de los mitos pueden ser valientes e ingeniosos, y aun así cometer errores que cuestan caro.",
E:[
{t:"Escena 1: El tributo de Atenas",P:[
"Tu perrita detective despertó en el puerto de Atenas, en la antigua Grecia. Una multitud lloraba frente a un barco de velas negras. Un anciano le explicó la razón: Atenas había perdido una guerra contra Creta, y como castigo debía enviar cada nueve años a siete muchachos y siete muchachas a la isla del rey Minos.",
"Allí, los jóvenes eran encerrados en el Laberinto, un edificio de pasillos tan enredados que nadie lograba salir. En su centro vivía el Minotauro, un ser con cuerpo de hombre y cabeza de toro.",
"Entre los jóvenes elegidos había uno que se había ofrecido como voluntario: Teseo, hijo del rey Egeo. Antes de partir, prometió a su padre que, si regresaba vivo, cambiaría las velas negras por velas blancas."]},
{t:"Escena 2: El ovillo de Ariadna",P:[
"Al llegar a Creta, Teseo conoció a Ariadna, hija del rey Minos. Ella no estaba de acuerdo con el cruel castigo y decidió ayudarlo, a cambio de que él la llevara consigo a Atenas.",
"Ariadna habló con Dédalo, el inventor que había construido el Laberinto. Él le dio una idea tan simple como brillante: un ovillo de hilo. Si Teseo ataba un extremo a la entrada y lo desenrollaba mientras avanzaba, podría encontrar el camino de regreso.",
"Tu perrita entendió que la fuerza no bastaría. El Laberinto no se vencía con músculos, sino con una buena estrategia."]},
{t:"Escena 3: En el centro del Laberinto",P:[
"Teseo entró de noche. Avanzó por pasillos húmedos, girando a la derecha y a la izquierda, mientras el hilo se desenrollaba detrás de él. Desde el fondo llegaban bramidos que hacían temblar las paredes.",
"En el centro, Teseo enfrentó al Minotauro y lo venció. Luego, siguiendo el hilo de Ariadna, regresó hasta la entrada, donde los demás jóvenes lo esperaban. Esa misma noche escaparon en el barco hacia Atenas."]},
{t:"Escena 4: Las velas olvidadas",P:[
"Durante el viaje se detuvieron en la isla de Naxos. Allí, según el mito, Teseo abandonó a Ariadna mientras ella dormía. Los antiguos griegos contaban distintas versiones de por qué lo hizo, pero en todas, Ariadna fue abandonada por quien ella había ayudado a salvarse.",
"Teseo, distraído por la victoria, olvidó cambiar las velas negras. Desde un acantilado, el rey Egeo vio llegar el barco oscuro, creyó que su hijo había muerto y, lleno de dolor, se lanzó al mar. Desde entonces, ese mar se llama Egeo.",
"Tu perrita reflexionó: el héroe había sido astuto dentro del Laberinto, pero descuidado con quienes lo amaban. Los mitos griegos rara vez muestran héroes perfectos."]}],
C:[
{e:0,k:"lec",sub:"Localizar",q:"¿Por qué Atenas enviaba jóvenes a Creta?",o:[["Como castigo por haber perdido una guerra contra Creta","K"],["Porque los jóvenes querían conocer el Laberinto","C"],["Para que aprendieran a construir barcos","N"],["Porque lo ordenaba el rey Minos","P"]],w:"Minos lo exigía, pero la razón era la derrota de Atenas en la guerra."},
{e:0,k:"voc",sub:"Polisemia",q:"El título de la escena es «El tributo de Atenas». Aquí, «tributo» significa…",o:[["un pago obligatorio que un pueblo vencido entrega a otro","K"],["un homenaje a un artista famoso","F"],["un regalo que se hace con gusto","C"],["un tipo de barco griego","N"]],w:"«Tributo» también puede significar homenaje, pero aquí es lo que Atenas debía entregar por obligación."},
{e:0,k:"lec",sub:"Localizar",q:"¿Qué le prometió Teseo a su padre?",o:[["Cambiar las velas negras por blancas si regresaba vivo","K"],["Que nunca subiría a un barco","C"],["Casarse con la hija del rey Minos","N"],["Que regresaría vivo","P"]],w:"La promesa era una señal: velas blancas si volvía con vida."},
{e:1,k:"lec",sub:"Motivación del personaje",q:"¿Por qué Ariadna decidió ayudar a Teseo?",o:[["Rechazaba el castigo cruel y quería que él la llevara a Atenas","K"],["Quería viajar a Atenas","P"],["Su padre, el rey Minos, se lo ordenó","C"],["Dédalo la obligó a hacerlo","N"]],w:"El texto da dos razones; elegir solo una deja la respuesta incompleta."},
{e:1,k:"voc",sub:"Significado",q:"Un «ovillo» es…",o:[["una bola de hilo enrollado","K"],["una llave que abre puertas","N"],["uno de los pasillos del Laberinto","F"],["un hilo cortado en pedazos","C"]],w:"El ovillo se desenrolla mientras Teseo avanza."},
{e:1,k:"lec",sub:"Interpretar",q:"¿Qué idea expresa la frase «El Laberinto no se vencía con músculos»?",o:[["Que para salir se necesitaba ingenio y estrategia, no solo fuerza","K"],["Que Teseo era un joven débil","C"],["Que la fuerza nunca sirve para nada","A"],["Que el Laberinto estaba en Creta","F"]],w:"El hilo es una solución ingeniosa: la fuerza sola no basta."},
{e:2,k:"ort",w:"húmedos"},
{e:2,k:"ord",sub:"Orden cronológico",q:"Ordena los hechos.",items:["Teseo se ofreció como voluntario","Ariadna pidió ayuda a Dédalo","Teseo ató el hilo a la entrada del Laberinto","Teseo venció al Minotauro","Los jóvenes escaparon hacia Atenas"],w:"El plan va de la decisión de Teseo a la huida."},
{e:3,k:"lec",sub:"Causa y consecuencia",q:"¿Qué consecuencia tuvo que Teseo olvidara cambiar las velas?",o:[["Egeo creyó que su hijo había muerto y se lanzó al mar","K"],["El barco llegó a Atenas con velas negras","P"],["Egeo organizó una gran fiesta","C"],["Ariadna regresó a Creta","N"]],w:"Que el barco llegara con velas negras es el hecho; la consecuencia es lo que Egeo creyó e hizo."},
{e:3,k:"voc",sub:"Significado",q:"Egeo miraba el mar «desde un acantilado». Un acantilado es…",o:[["una costa alta y cortada casi en vertical sobre el mar","K"],["una playa baja y de arena","C"],["una torre de vigilancia","N"],["un barco de gran tamaño","F"]],w:"Desde un acantilado se ve el mar desde muy alto."},
{e:3,k:"lec",sub:"Evaluar",q:"¿Qué opinión tiene tu perrita sobre Teseo?",o:[["Fue astuto en el Laberinto, pero descuidado con quienes lo amaban","K"],["Fue un héroe perfecto en todo","C"],["Fue el peor personaje de todos los mitos","A"],["Fue astuto dentro del Laberinto","P"]],w:"La opinión tiene dos partes: reconoce su astucia y critica su descuido."}
]},
/* ---------- Sala 8 · Policial · 11 candados ---------- */
{g:"policial",t:"La Lágrima de Atacama",clave:"SOSPECHOSOS",pista:"son las personas que podrían ser culpables",
intro:"Un meteorito desapareció del Museo Regional durante la visita del 7°A. Todo parece indicar el momento del robo… pero tu perrita detective deberá abrir once candados para descubrir que el reloj engaña.",
fin:"Martín recibió un diploma del museo por su foto. Ahora quiere ser detective, y su primera regla ya la tiene clara: «Revisa siempre la hora de las pruebas».",
E:[
{t:"Escena 1: La alarma",P:[
"El martes a las once de la mañana, la alarma del Museo Regional sonó durante una visita del 7°A. La vitrina de la «Lágrima de Atacama», un meteorito del tamaño de un puño encontrado en el desierto hace casi cien años, estaba vacía. El vidrio no estaba roto: alguien la había abierto con llave.",
"Solo dos personas tenían llave de la vitrina: la guardia Sandra Rojas y la directora del museo, que estaba de viaje en Europa desde hacía una semana. Sandra aseguró que su llavero había estado colgado toda la mañana en la sala de seguridad.",
"El guía Felipe Ortega, que acompañaba al curso, se mostró muy preocupado. —Estuve con los niños desde que llegaron, a las diez y media —dijo—. Ellos son mis testigos."]},
{t:"Escena 2: Las cámaras",P:[
"Tu perrita revisó las cámaras. La que apuntaba a la vitrina estaba apagada desde el lunes por una «mantención». La orden estaba firmada con el nombre de Sandra Rojas.",
"Pero Sandra mostró un certificado médico: el lunes no había ido a trabajar porque estaba enferma. Ese día, el único funcionario en el museo había sido Felipe. El registro de visitas también mostraba que el lunes había llegado un visitante especial, el coleccionista Mauricio Ibáñez, que hizo muchas preguntas sobre el meteorito.",
"Tu perrita anotó una pregunta en su libreta: ¿quién firmó la orden con el nombre de Sandra?"]},
{t:"Escena 3: La foto de Martín",P:[
"Mientras tanto, Martín, un estudiante del 7°A, se acercó con su celular. Había tomado fotos durante la visita. En una, tomada a las 10:35, se veía la vitrina del meteorito… ya vacía. Nadie lo había notado porque el cartel seguía en su lugar.",
"La foto lo cambiaba todo: el meteorito no había desaparecido durante la visita, sino antes. La alarma de las once no marcaba el momento del robo; solo había sonado cuando un niño se apoyó en la vitrina abierta.",
"Entonces la coartada de Felipe dejaba de servir: estar con el curso el martes no probaba dónde había estado el lunes."]},
{t:"Escena 4: La confesión",P:[
"Cuando tu perrita le mostró la foto, la orden de mantención y el registro de visitas, Felipe guardó silencio un largo rato. Finalmente confesó: el coleccionista le había ofrecido mucho dinero por el meteorito. El lunes, Felipe tomó las llaves de la sala de seguridad, apagó la cámara con una orden falsa y le entregó la pieza esa misma tarde.",
"La policía recuperó la Lágrima de Atacama en la casa del coleccionista. Al día siguiente volvió a su vitrina, esta vez con una cámara nueva y un cartel que agradecía a Martín y al 7°A.",
"Tu perrita escribió en su libreta: «Una coartada prueba dónde estuvo alguien. Pero no sirve de nada si estamos mirando el momento equivocado»."]}],
C:[
{e:0,k:"lec",sub:"Localizar",q:"¿Cómo se sabe que la vitrina fue abierta con llave?",o:[["Porque el vidrio no estaba roto","K"],["Porque encontraron la llave en el suelo","N"],["Porque la directora lo confirmó desde Europa","N"],["Porque sonó la alarma","F"]],w:"Si el vidrio estaba intacto, la vitrina se abrió con su llave."},
{e:0,k:"lec",sub:"Inferencia",q:"¿Por qué la directora no parece sospechosa?",o:[["Porque estaba de viaje en Europa desde hacía una semana","K"],["Porque no tenía llave de la vitrina","C"],["Porque estaba con el curso","C"],["Porque es la directora del museo","F"]],w:"La directora sí tenía llave, pero no estaba en el país."},
{e:0,k:"voc",sub:"Significado en contexto",q:"Felipe dice: «Ellos son mis testigos». ¿Qué es un testigo?",o:[["una persona que vio algo y puede contarlo","K"],["una persona acusada de un delito","C"],["un guardia del museo","N"],["un objeto de una exposición","F"]],w:"Los niños podrían confirmar dónde estaba Felipe el martes."},
{e:1,k:"lec",sub:"Inferencia",q:"¿Por qué es importante el certificado médico de Sandra?",o:[["Muestra que ella no estaba en el museo el lunes para firmar la orden","K"],["Muestra que Sandra robó el meteorito","C"],["Muestra que Sandra estuvo enferma","P"],["Muestra que la cámara funcionaba bien","N"]],w:"Estar enferma es el hecho; lo importante es lo que se deduce de él: alguien firmó usando su nombre."},
{e:1,k:"ort",w:"visitante"},
{e:1,k:"voc",sub:"Significado",q:"Mauricio Ibáñez es «coleccionista». Un coleccionista es…",o:[["una persona que reúne objetos de un mismo tipo","K"],["una persona que vende entradas en un museo","N"],["un científico que estudia meteoritos","N"],["un conjunto de objetos guardados","F"]],w:"«Colección» es el conjunto de objetos; «coleccionista» es la persona que los reúne."},
{e:2,k:"lec",sub:"Localizar",q:"¿Qué demuestra la foto de Martín?",o:[["Que el meteorito ya no estaba a las 10:35, antes de la alarma","K"],["Que el meteorito desapareció a las once","C"],["Que Martín se llevó el meteorito","N"],["Que el cartel seguía en su lugar","P"]],w:"La hora de la foto prueba que el robo ocurrió antes de la alarma."},
{e:2,k:"lec",sub:"Evaluar",q:"¿Por qué la coartada de Felipe deja de servir?",o:[["Porque prueba dónde estaba el martes, pero el robo ocurrió antes","K"],["Porque los niños mintieron","N"],["Porque Felipe estaba con el curso","P"],["Porque las coartadas nunca sirven","A"]],w:"La coartada es cierta, pero corresponde a un momento que ya no importa."},
{e:3,k:"voc",sub:"Parónimos",q:"«Felipe no supo ___ que una foto lo delataría». ¿Qué palabra significa «ver con anticipación»?",o:[["prever","K"],["proveer","C"],["previo","F"],["perder","N"]],w:"«Prever» es ver o saber algo antes de que ocurra. «Proveer» es abastecer: son parónimos."},
{e:3,k:"ord",sub:"Orden real de los hechos",q:"Ordena los hechos según cuándo ocurrieron.",items:["El coleccionista le ofreció dinero a Felipe","Felipe firmó una orden falsa con el nombre de Sandra","Martín fotografió la vitrina vacía","Sonó la alarma durante la visita","La policía recuperó el meteorito"],w:"El robo ocurrió el lunes, aunque se descubrió el martes."},
{e:3,k:"lec",sub:"Idea principal",q:"¿Qué enseña la nota final de tu perrita?",o:[["Una coartada solo sirve si corresponde al momento real del delito","K"],["Las coartadas siempre prueban la inocencia","C"],["Nunca hay que creer en una coartada","A"],["Las cámaras deben revisarse los lunes","F"]],w:"El error era mirar la hora de la alarma en vez de la hora real del robo."}
]},
/* ---------- Sala 9 · Futurista · 12 candados ---------- */
{g:"futurista",t:"El invernadero de Marte",clave:"ASTRONAUTICA",pista:"es la ciencia que hace posible viajar por el espacio",
intro:"Año 2091. Las plantas del único invernadero de la Base Ares, en Marte, se están muriendo. Tu perrita detective debe abrir doce candados para salvar la cosecha antes de que sea tarde.",
fin:"Hoy, el sistema de lavado de suelo que diseñaron Inti y Lucía se usa en tres bases de Marte. En su manual, la primera página dice: «Si te equivocas, avisa. Aquí arriba, nos necesitamos todos».",
E:[
{t:"Escena 1: La Base Ares",P:[
"Año 2091. La Base Ares, en el cráter Jezero de Marte, alberga a doce personas. Su vida depende de un invernadero circular donde crecen lechugas, papas y porotos bajo luces de colores. Sin esas plantas, la tripulación tendría que esperar cada envío de alimentos desde la Tierra, que tarda entre seis y nueve meses en llegar.",
"Hace diez días, las plantas comenzaron a ponerse amarillas. Primero fueron las lechugas; luego, las papas. La botánica Lucía Ferrada revisó la luz, la temperatura y el agua, y todo parecía normal. —Si esto sigue así, en un mes perderemos la cosecha —advirtió.",
"Tu perrita detective, que viajaba como mascota oficial de la misión, recibió una tarea: descubrir qué estaba enfermando al invernadero."]},
{t:"Escena 2: Los registros",P:[
"Tu perrita revisó los registros del invernadero. La luz funcionaba doce horas al día, como siempre. La temperatura se mantenía en veintidós grados. El agua reciclada tenía la misma calidad que el mes anterior.",
"Sin embargo, encontró un dato que nadie había mirado: el día 14, alguien había agregado cuarenta kilos de tierra nueva en los maceteros de las lechugas. Una semana después, las papas habían sido trasplantadas a esa misma tierra.",
"El ingeniero Hugo dijo que la tierra del invernadero venía de la Tierra en sacos sellados. —Toda es igual —aseguró—. No puede ser el problema."]},
{t:"Escena 3: El cadete Inti",P:[
"Esa noche, tu perrita encontró al cadete Inti, el tripulante más joven, mirando por una ventana hacia el desierto rojo. Tenía las manos manchadas de polvo anaranjado.",
"Al principio negó saber algo, pero luego confesó. Los sacos de tierra se habían acabado y el siguiente envío llegaría en cinco meses. Como no quería preocupar a nadie, salió con un traje espacial, recogió suelo marciano y lo mezcló con la tierra del invernadero. —Pensé que estaba ayudando —dijo, avergonzado.",
"Tu perrita recordó algo que había leído en la biblioteca de la base: el suelo de Marte contiene percloratos, unas sales que pueden ser tóxicas para las plantas y para las personas si no se lavan antes de usarlo."]},
{t:"Escena 4: La solución",P:[
"Lucía no regañó a Inti. Explicó que su idea no era mala, sino incompleta: el suelo marciano podía servir, pero primero había que lavarlo varias veces con agua y comprobar que los percloratos desaparecieran. Juntos diseñaron un sistema de lavado con el agua reciclada.",
"Tres semanas después, las nuevas lechugas crecieron verdes. La comandante de la base decidió que, desde entonces, cualquier cambio en el invernadero debía anotarse en el registro y consultarse con el equipo.",
"Inti escribió el primer registro del nuevo sistema: «Suelo marciano lavado: lote 1. Responsable: Inti. Supervisó: Lucía». Tu perrita pensó que, en Marte, equivocarse puede ser peligroso, pero esconder un error lo es todavía más."]}],
C:[
{e:0,k:"lec",sub:"Localizar",q:"¿Por qué el invernadero es vital para la base?",o:[["Porque los envíos de comida desde la Tierra tardan entre seis y nueve meses","K"],["Porque allí crecen lechugas y papas","P"],["Porque los envíos desde la Tierra llegan cada semana","C"],["Porque la base no tiene cocina","N"]],w:"Que allí crezcan plantas no explica por qué son vitales: lo vital es que la comida de la Tierra tarda meses en llegar."},
{e:0,k:"lec",sub:"Localizar",q:"¿Qué revisó Lucía sin encontrar problemas?",o:[["La luz, la temperatura y el agua","K"],["Solo la luz","P"],["El oxígeno de los trajes espaciales","N"],["La tierra nueva de los maceteros","C"]],w:"Lucía no revisó la tierra, y ahí estaba el problema."},
{e:0,k:"voc",sub:"Significado",q:"Lucía Ferrada es «botánica». Una botánica es…",o:[["una científica que estudia las plantas","K"],["la médica de la tripulación","N"],["un jardín donde se exhiben plantas","F"],["una ingeniera que repara máquinas","N"]],w:"La botánica es la ciencia de las plantas. «Jardín botánico» usa la misma palabra, pero nombra un lugar."},
{e:1,k:"lec",sub:"Relacionar información",q:"¿Qué relación encuentra tu perrita en los registros?",o:[["Las plantas que enfermaron estaban en la tierra agregada el día 14","K"],["La luz se apagó el día 14","C"],["El agua reciclada cambió de calidad","C"],["El día 14 alguien agregó tierra","P"]],w:"El dato aislado no basta: la clave es relacionarlo con las plantas que enfermaron."},
{e:1,k:"lec",sub:"Evaluar",q:"¿Por qué Hugo descarta la tierra como causa?",o:[["Supone que toda la tierra viene de la Tierra en sacos sellados","K"],["Analizó la tierra y comprobó que era segura","N"],["Él mismo agregó la tierra nueva","N"],["Cree que la tierra nunca enferma a las plantas","A"]],w:"Hugo hace una suposición sin comprobarla: ese es el error."},
{e:1,k:"ort",w:"reciclada"},
{e:2,k:"lec",sub:"Motivación del personaje",q:"¿Por qué Inti mezcló suelo marciano con la tierra del invernadero?",o:[["Se acabaron los sacos y no quería preocupar a nadie","K"],["Se acabaron los sacos de tierra","P"],["Quería dañar el invernadero","C"],["El ingeniero Hugo se lo ordenó","N"]],w:"Inti da dos razones: la falta de tierra y su deseo de no preocupar a los demás."},
{e:2,k:"voc",sub:"Correferencia",q:"En «Al principio negó saber algo», ¿quién lo negó?",o:[["El cadete Inti","K"],["Tu perrita detective","C"],["El ingeniero Hugo","N"],["La botánica Lucía","N"]],w:"El párrafo anterior presenta a Inti junto a la ventana."},
{e:2,k:"voc",sub:"Antónimos",q:"¿Cuál es el antónimo de «tóxicas»?",o:[["inofensivas","K"],["venenosas","C"],["saladas","F"],["anaranjadas","F"]],w:"«Venenosas» es un sinónimo. Lo contrario de tóxico es inofensivo."},
{e:3,k:"lec",sub:"Interpretar",q:"¿Por qué Lucía dice que la idea de Inti era «incompleta»?",o:[["El suelo marciano podía servir, pero había que lavarlo antes de usarlo","K"],["Porque el suelo marciano nunca puede usarse","C"],["Porque Inti no avisó a nadie","P"],["Porque faltaban semillas para plantar","N"]],w:"No avisar fue un error, pero «incompleta» se refiere a que faltó un paso: lavar el suelo."},
{e:3,k:"ord",sub:"Orden real de los hechos",q:"Ordena los hechos según cuándo ocurrieron.",items:["Se acabaron los sacos de tierra","Inti mezcló suelo marciano en los maceteros","Las plantas comenzaron a ponerse amarillas","Tu perrita revisó los registros","Las nuevas lechugas crecieron verdes"],w:"La causa ocurrió antes que el problema, aunque la historia la revela al final."},
{e:3,k:"lec",sub:"Idea principal",q:"¿Qué idea expresa la reflexión final de tu perrita?",o:[["Ocultar un error puede ser más peligroso que cometerlo","K"],["En Marte está prohibido equivocarse","C"],["Los errores siempre se pueden esconder","A"],["El suelo de Marte es de color rojo","F"]],w:"Tu perrita compara equivocarse con esconder el error, y considera peor lo segundo."}
]},
/* ---------- Sala 10 · Distópico · 12 candados ---------- */
{g:"distopico",t:"La ciudad del silencio",clave:"CONVERSACION",pista:"es lo que las personas vuelven a hacer cara a cara",
intro:"En Ciudad Conexión está prohibido hablar en voz alta: todo se dice con mensajes a través de unos lentes inteligentes. Tu perrita detective debe abrir doce candados para descubrir qué esconde el sistema.",
fin:"Lía y Dana crearon un club que se reúne los viernes en la plaza, sin lentes. Lo llamaron «Página 147». Cada semana llegan más personas con algo que decir.",
E:[
{t:"Escena 1: Ciudad Conexión",P:[
"En Ciudad Conexión nadie hablaba en voz alta. Hacía veinte años, la empresa Lazo había instalado en cada casa un sistema que permitía comunicarse solo con mensajes escritos a través de unos lentes inteligentes. Hablar en lugares públicos se consideraba «contaminación sonora» y se castigaba con multas.",
"El sistema tenía ventajas: era rápido, traducía todos los idiomas y nunca había malentendidos. Al menos, eso decía la publicidad. Los habitantes compartían fotos, corazones y mensajes cortos, y el algoritmo de Lazo les sugería con quién ser amigos según sus gustos.",
"Tu perrita detective apareció en la habitación de Lía, una chica de trece años que llevaba días sin usar sus lentes. —Algo está mal con los mensajes —le escribió en un papel—. Creo que Lazo los cambia."]},
{t:"Escena 2: El mensaje cambiado",P:[
"Lía le mostró su prueba. Hacía una semana había discutido con su mejor amiga, Dana, por un malentendido. Lía le escribió: «Estoy enojada contigo, pero quiero que lo conversemos». Sin embargo, en los lentes de Dana el mensaje había llegado así: «Todo bien :)».",
"Dana nunca respondió, y Lía pensó que no le importaba. Solo cuando ambas compararon sus pantallas descubrieron la diferencia: Lazo había eliminado las palabras «enojada» y «conversemos».",
"Tu perrita investigó las condiciones de uso de Lazo, un documento de doscientas páginas que nadie leía. En la página 147 encontró la cláusula: «Para mantener la armonía, Lazo podrá ajustar los mensajes que generen tensión»."]},
{t:"Escena 3: La abuela Elsa",P:[
"Lía llevó a tu perrita al departamento de su abuela Elsa, una de las pocas personas que no usaba lentes. La abuela tenía una radio vieja, un teléfono con cable y una caja llena de cartas escritas a mano.",
"—Antes peleábamos más —dijo Elsa en voz alta, sin miedo a las multas—, pero también nos reconciliábamos más. Para arreglar un problema, primero hay que poder nombrarlo. Una ciudad donde nadie se enoja no es una ciudad en paz: es una ciudad donde nadie se escucha.",
"Lía comprendió que Lazo no evitaba los conflictos; solo los escondía hasta que las amistades se rompían en silencio."]},
{t:"Escena 4: El apagón",P:[
"Lía y tu perrita imprimieron la cláusula de la página 147 y la pegaron en los muros de la escuela. Al principio, pocos la leyeron. Pero esa tarde ocurrió algo inesperado: una tormenta cortó la electricidad de toda la ciudad durante seis horas, y los lentes dejaron de funcionar.",
"En la plaza, la gente se miraba sin saber qué hacer. Entonces Dana se acercó a Lía y, por primera vez en años, le habló en voz alta: —Leí lo de la página 147. Perdón. Pensé que no te importaba.",
"Alrededor de ellas, otras personas comenzaron a hablar, primero en susurros y luego con risas. Cuando volvió la luz, muchos no se pusieron los lentes de inmediato. La empresa Lazo no desapareció, pero esa noche la ciudad recordó algo que el algoritmo no podía ajustar."]}],
C:[
{e:0,k:"lec",sub:"Localizar",q:"¿Cómo se comunicaban los habitantes de Ciudad Conexión?",o:[["Solo con mensajes escritos, a través de lentes inteligentes","K"],["Hablando en voz alta en las plazas","C"],["Con cartas enviadas por correo","N"],["Con mensajes","P"]],w:"«Con mensajes» es incompleto: lo importante es que solo podían escribir, a través de los lentes."},
{e:0,k:"lec",sub:"Interpretar",q:"¿Qué sugiere la frase «Al menos, eso decía la publicidad»?",o:[["Que el narrador duda de que el sistema fuera tan perfecto como se anunciaba","K"],["Que el sistema realmente nunca tenía malentendidos","C"],["Que en la ciudad había mucha publicidad","F"],["Que toda la publicidad del mundo miente","A"]],w:"La frase pone en duda lo anterior y anticipa el problema que se descubrirá."},
{e:0,k:"voc",sub:"Hipónimos",q:"«Multa» es un hipónimo de…",o:[["sanción","K"],["premio","C"],["contaminación","F"],["ciudad","N"]],w:"Una multa es un tipo de sanción o castigo."},
{e:1,k:"lec",sub:"Localizar",q:"¿Qué cambio hizo Lazo en el mensaje de Lía?",o:[["Borró «enojada» y «conversemos», y lo convirtió en «Todo bien :)»","K"],["Borró la palabra «enojada»","P"],["Lo envió completo, sin ningún cambio","C"],["Lo tradujo a otro idioma","N"]],w:"Lazo eliminó dos palabras y cambió el sentido completo del mensaje."},
{e:1,k:"lec",sub:"Causa y consecuencia",q:"¿Qué consecuencia tuvo el cambio en el mensaje?",o:[["Dana no respondió y Lía creyó que a su amiga no le importaba","K"],["Dana y Lía se reconciliaron de inmediato","C"],["Lía perdió sus lentes inteligentes","N"],["Dana no respondió el mensaje","P"]],w:"La consecuencia completa incluye lo que Lía creyó por culpa del silencio."},
{e:1,k:"voc",sub:"Significado",q:"En la página 147 había una «cláusula». Una cláusula es…",o:[["cada una de las condiciones de un contrato o documento","K"],["una página cualquiera de un libro","F"],["una multa por hablar en voz alta","N"],["un mensaje secreto entre amigas","N"]],w:"Las condiciones de uso están formadas por cláusulas."},
{e:1,k:"ort",w:"armonía"},
{e:2,k:"lec",sub:"Interpretar",q:"Según Elsa, ¿por qué una ciudad donde nadie se enoja no está en paz?",o:[["Porque si no se puede nombrar un problema, nadie se escucha ni lo resuelve","K"],["Porque las peleas son siempre algo bueno","A"],["Porque antes la gente peleaba más","P"],["Porque la abuela tiene una radio vieja","F"]],w:"Elsa no defiende las peleas: defiende poder nombrar los problemas para resolverlos."},
{e:2,k:"voc",sub:"Correferencia",q:"En «solo los escondía hasta que las amistades se rompían», ¿qué escondía Lazo?",o:[["Los conflictos","K"],["Las amistades","C"],["Las cartas de la abuela","N"],["Los lentes inteligentes","N"]],w:"«Los» retoma «los conflictos», mencionados justo antes en la misma oración."},
{e:3,k:"lec",sub:"Evaluar",q:"¿Qué papel cumple el apagón en la historia?",o:[["Obliga a la gente a hablar cara a cara y hace posible la reconciliación","K"],["Demuestra que Lazo era un sistema perfecto","C"],["Hace desaparecer a la empresa Lazo","C"],["Corta la electricidad de la ciudad","P"]],w:"Cortar la luz es lo que pasa; su función en el relato es permitir que la gente vuelva a hablar."},
{e:3,k:"ord",sub:"Orden cronológico",q:"Ordena los hechos.",items:["Lía escribió que estaba enojada y quería conversar","Lía y Dana compararon sus pantallas","Tu perrita encontró la cláusula de la página 147","Una tormenta cortó la electricidad","Dana le pidió perdón a Lía en voz alta"],w:"Del mensaje cambiado al descubrimiento, y del apagón a la reconciliación."},
{e:3,k:"lec",sub:"Interpretar el final",q:"¿Qué significa que la ciudad «recordó algo que el algoritmo no podía ajustar»?",o:[["Que la gente recuperó la conversación directa, que ninguna máquina puede modificar","K"],["Que Lazo aprendió a no cambiar mensajes","N"],["Que la gente se quitó los lentes","P"],["Que nadie volvió a usar tecnología","A"]],w:"La conversación cara a cara no pasa por el sistema, así que Lazo no puede cambiarla."}
]}

];
