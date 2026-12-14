/* Escape room 1 de IV° medio (modo fácil) */
SALAS[5]=[
{g:"terror",t:"Lo que canta bajo el hielo",clave:"INFINITO",pista:"es lo que parece no tener final",
intro:"Una base científica en la Antártica captó un sonido extraño bajo el hielo. Tu perrita detective debe abrir ocho candados antes de que nadie más pierda el sueño.",
fin:"En primavera, los micrófonos siguieron apagados. Nadie quiso ser el primero en volver a encenderlos.",
E:[
{t:"Escena 1: La base en el hielo",P:[
"En pleno invierno antártico, cuando el sol no sale durante semanas, la base científica recibió una grabación extraña. Los micrófonos sumergidos en un lago bajo el hielo habían captado un sonido lento y profundo, como un canto que duraba exactamente once minutos y luego se repetía.",
"El glaciólogo Esteban Riquelme llevaba cuatro días sin dormir analizando la señal. Había llenado las paredes de su habitación con números escritos a mano. —No es un animal ni un temblor —repetía—. Es demasiado ordenado. Es como si alguien contara.",
"Tu perrita detective llegó en el último vuelo antes de la tormenta. Debía averiguar qué le ocurría a Esteban y apagar los micrófonos antes de que el resto del equipo también dejara de dormir."]},
{t:"Escena 2: Los números en la pared",P:[
"En la pared, Esteban había anotado la duración de cada canto. Al observarlos, tu perrita notó algo inquietante: cada nuevo canto era un segundo más largo que el anterior, y la secuencia no parecía tener final.",
"La doctora de la base explicó que Esteban mostraba síntomas de falta de sueño: confundía horas, hablaba solo y aseguraba que el hielo «respiraba». Aun así, nadie podía explicar el origen del sonido. Las computadoras lo registraban con total claridad.",
"Esa noche, la luz de la base parpadeó al mismo ritmo del canto. Los perros de trineo, que nunca se asustaban, aullaron hacia el suelo, como si escucharan algo debajo de ellos."]},
{t:"Escena 3: El silencio",P:[
"Tu perrita bajó al cuarto de los micrófonos y desconectó los cables uno por uno. El canto se detuvo. Durante varios minutos solo se oyó el viento golpeando las paredes de metal.",
"Esteban durmió diecinueve horas seguidas. Al despertar, no recordaba haber escrito los números. El equipo decidió enviar las grabaciones a un centro de investigación del continente y no volver a encender los micrófonos hasta la primavera.",
"En el vuelo de regreso, tu perrita miró por la ventanilla el hielo infinito. Sabía que había hecho lo correcto. Pero no podía olvidar una idea: que algo, muy abajo, quizás todavía estaba contando, y que ahora nadie lo escuchaba."]}],
C:[
{e:0,k:"lec",sub:"Localizar",q:"¿Cuánto duraba el canto de la primera grabación?",o:[["Exactamente once minutos","K"],["Era tan breve que nadie pudo medirlo","C"],["Diecinueve minutos","N"],["Lo mismo que el invierno antártico","F"]],w:"El primer párrafo dice que duraba «exactamente once minutos» y luego se repetía."},
{e:0,k:"voc",sub:"Significado",q:"Un «glaciólogo» es…",o:[["un científico que estudia los glaciares y el hielo","K"],["un médico especialista en el frío","N"],["un piloto de aviones polares","N"],["una persona a la que le gustan los helados","F"]],w:"«Glaciólogo» viene de «glaciar» y del sufijo «-logo», que indica a quien estudia algo."},
{e:0,k:"lec",sub:"Interpretar",q:"¿Por qué Esteban dice «Es como si alguien contara»?",o:[["Porque el sonido es demasiado ordenado para tener un origen natural","K"],["Porque lleva días sin dormir","P"],["Porque escuchó una voz que decía números","C"],["Porque es profesor de matemáticas","N"]],w:"Esteban descarta un animal o un temblor porque el sonido es demasiado ordenado."},
{e:1,k:"lec",sub:"Localizar",q:"¿Qué patrón descubre tu perrita en los números?",o:[["Cada canto dura un segundo más que el anterior","K"],["Todos los cantos duran exactamente lo mismo","C"],["Los números forman la fecha de un terremoto","N"],["La base tiene seis habitaciones","F"]],w:"Está en el primer párrafo de la escena 2."},
{e:1,k:"ort",w:"síntomas"},
{e:1,k:"lec",sub:"Evaluar",q:"¿Qué recurso usa el texto para generar terror?",o:[["Deja sin explicar el origen del sonido y suma señales inquietantes","K"],["Explica claramente que el sonido era un animal","C"],["Muestra un monstruo que ataca la base","N"],["Describe el frío de la Antártica","P"]],w:"El terror cósmico inquieta con lo desconocido, no con monstruos visibles."},
{e:2,k:"ord",sub:"Orden cronológico",q:"Ordena los hechos.",items:["La base captó un canto bajo el hielo","Esteban llenó las paredes de números","Las luces parpadearon y los perros aullaron","Tu perrita desconectó los micrófonos","Esteban durmió diecinueve horas"],w:"La tensión crece hasta que tu perrita apaga los micrófonos."},
{e:2,k:"lec",sub:"Interpretar el final",q:"¿Qué sugiere el final del relato?",o:[["Que la amenaza podría seguir existiendo, aunque ya nadie la escuche","K"],["Que el misterio quedó completamente resuelto","C"],["Que Esteban inventó el sonido","N"],["Que el hielo siempre esconde monstruos","A"]],w:"El final es abierto: apagar los micrófonos no responde qué estaba contando."}
]}];
