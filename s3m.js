/* Escape room 1 de III° medio (modo fácil) */
SALAS[4]=[
{g:"distopico",t:"El Ministerio de las Palabras Felices",clave:"LIBERTAD",pista:"es lo que encuentras al otro lado de la muralla",
intro:"Tu perrita despertó en Ciudad Clara, donde el gobierno borra cada año las palabras que no le gustan. Debe abrir ocho candados y escribir la palabra prohibida para escapar.",
fin:"Del otro lado de la muralla, tu perrita aprendió una palabra nueva cada día. Las anotó todas en un cuaderno, por si alguna vez alguien volvía a necesitarlas.",
E:[
{t:"Escena 1: El diccionario oficial",P:[
"En Ciudad Clara, el Ministerio de las Palabras Felices publica cada año un nuevo diccionario oficial. La edición de este año tiene apenas ochocientas palabras. Ya no existen «tristeza», «injusticia» ni «protesta»: según el Ministerio, si nadie puede nombrar un problema, el problema desaparece.",
"Los habitantes deben saludar con la frase reglamentaria: «Todo está bien». Las pantallas de las calles repiten que Ciudad Clara es el lugar más feliz del mundo, y los niños aprenden a escribir solo con las palabras aprobadas.",
"Tu perrita detective despertó en una plaza de esa ciudad, con una cinta en el collar que decía: «Ciudadana 7.204». Para escapar, debía encontrar la palabra prohibida que abre la puerta de la muralla."]},
{t:"Escena 2: La biblioteca subterránea",P:[
"Una anciana llamada Rebeca la guio en silencio hasta un sótano. Allí, entre cajas de manzanas, había cientos de libros antiguos que Rebeca había escondido antes de la gran depuración. —Aquí guardamos las palabras que nos quitaron —susurró.",
"Rebeca le explicó que la gente no era feliz, sino que había olvidado cómo decir que no lo era. —Cuando a una persona le quitan las palabras, también le quitan la posibilidad de pedir ayuda —dijo, acariciando el lomo de un diccionario viejo.",
"Un grupo de jóvenes se reunía allí cada semana para leer en voz alta. Copiaban a mano palabras perdidas y las escondían en notas dentro de los pliegues de su ropa."]},
{t:"Escena 3: La puerta de la muralla",P:[
"La puerta de la muralla tenía un panel con letras. Un guardia, que parecía cansado, observó a tu perrita mientras ella reunía las letras correctas. Cuando estaba a punto de terminar, el guardia se acercó y, en voz muy baja, dijo una palabra que no estaba en el diccionario oficial: «Ojalá».",
"Tu perrita comprendió que incluso dentro del sistema había personas que resistían. Escribió la palabra en el panel y la puerta se abrió con un chirrido. Al otro lado no había un paraíso, sino un campo común, con días buenos y días malos. Pero ahí cada persona podía nombrar lo que sentía.",
"Antes de cruzar, miró hacia atrás. En una ventana alta, Rebeca levantaba un libro como si fuera una linterna."]}],
C:[
{e:0,k:"lec",sub:"Localizar",q:"¿Qué razón da el Ministerio para eliminar palabras?",o:[["Si nadie puede nombrar un problema, el problema desaparece","K"],["Las palabras eliminadas venían de otros idiomas","N"],["Todas las palabras causan problemas","A"],["La ciudad tiene una muralla","F"]],w:"Está en el primer párrafo: es el argumento oficial del Ministerio."},
{e:0,k:"lec",sub:"Interpretar",q:"¿Qué se critica al mostrar un diccionario cada vez más pequeño?",o:[["Que controlar el lenguaje es una forma de controlar lo que las personas pueden pensar y reclamar","K"],["Que los diccionarios son demasiado caros","N"],["Que Ciudad Clara realmente es el lugar más feliz del mundo","C"],["Que es importante saludar con cortesía","F"]],w:"Sin palabras como «injusticia» o «protesta», nadie puede reclamar: esa es la crítica del relato."},
{e:0,k:"voc",sub:"Sinónimos",q:"En «la frase reglamentaria», «reglamentaria» significa…",o:[["obligatoria por norma","K"],["espontánea","C"],["alegre","N"],["secreta","N"]],w:"Lo reglamentario está establecido por un reglamento: no es opcional."},
{e:1,k:"ort",w:"escondido"},
{e:1,k:"lec",sub:"Características del personaje",q:"¿Qué rasgo caracteriza a Rebeca?",o:[["Valiente y cuidadosa: protege libros a escondidas pese al riesgo","K"],["Obediente con el Ministerio","C"],["Es la directora del Ministerio","N"],["Es la única persona en el mundo que lee","A"]],w:"Rebeca esconde libros prohibidos y guía a otros en secreto."},
{e:1,k:"lec",sub:"Evaluar",q:"Según Rebeca, ¿qué pierde una persona cuando le quitan las palabras?",o:[["La posibilidad de pedir ayuda","K"],["Sus libros antiguos","P"],["La tristeza, que desaparece de verdad","C"],["Las cajas de manzanas","F"]],w:"Es la cita central de la escena 2."},
{e:2,k:"voc",sub:"Parónimos",q:"Elige la palabra correcta: «El guardia sabía que, al hablar, iba a ___ una norma del Ministerio».",o:[["infringir","K"],["infligir","C"],["infundir","F"],["fingir","N"]],w:"«Infringir» es quebrantar una norma. «Infligir» es causar un daño o un castigo: son parónimos."},
{e:2,k:"lec",sub:"Género literario",q:"¿Qué rasgo hace que este relato sea distópico?",o:[["Presenta una sociedad que se dice perfecta, pero controla y oprime a sus habitantes","K"],["Muestra un mundo verdaderamente feliz y justo","C"],["Ocurre en el pasado de un país real","N"],["Tiene una muralla","P"]],w:"La distopía muestra una sociedad aparentemente ideal que en realidad es opresiva."}
]}];
