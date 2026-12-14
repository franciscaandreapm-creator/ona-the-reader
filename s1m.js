/* Escape room 1 de I° medio (modo fácil) */
SALAS[2]=[
{g:"policial",t:"El caso del violín desaparecido",clave:"COARTADA",pista:"es lo que un sospechoso usa para probar dónde estaba",
intro:"El violín más antiguo del liceo desapareció durante un ensayo. Tu perrita detective debe abrir ocho candados para resolver el caso.",
fin:"El sábado, Martina tocó su solo con el violín antiguo, con permiso. Al final del concierto, la orquesta completa la aplaudió de pie.",
E:[
{t:"Escena 1: El ensayo interrumpido",P:[
"El jueves a las siete de la tarde, la orquesta de un liceo de Valparaíso ensayaba para el concierto de aniversario. Al terminar, la profesora Inés Valdés descubrió que el violín antiguo del liceo, donado por un exalumno en 1952, ya no estaba en su estuche.",
"La puerta de la sala de música no tenía la cerradura forzada y la ventana daba a un tercer piso. Solo cuatro personas tenían llave: la profesora, el auxiliar don Héctor, la estudiante Martina, que era la primera violinista, y el director del liceo.",
"Tu perrita detective recibió el caso. Su primera tarea fue revisar dónde estaba cada sospechoso entre las seis y las siete, el momento en que el estuche quedó sin vigilancia."]},
{t:"Escena 2: Las declaraciones",P:[
"Don Héctor dijo que a esa hora barría el gimnasio, y dos apoderados lo confirmaron. El director estaba en una reunión con el centro de padres; el acta tenía su firma a las seis y cuarto y a las siete menos cinco.",
"Martina aseguró que había ido a la biblioteca a estudiar. Sin embargo, la bibliotecaria afirmó que la biblioteca cerró ese día a las cinco y media por una fumigación. Cuando se lo preguntaron otra vez, Martina se puso nerviosa y cambió su versión: dijo que en realidad estaba en el patio.",
"La profesora Valdés, en cambio, había estado dirigiendo el ensayo frente a veinte estudiantes."]},
{t:"Escena 3: La verdad",P:[
"En el casillero de Martina apareció el violín, envuelto con cuidado en una bufanda. Cuando la detective le preguntó por qué lo había tomado, Martina rompió a llorar.",
"—No quería robarlo —explicó—. El concierto es el sábado y tengo que tocar un solo muy difícil. Quería practicar el fin de semana con ese violín, porque suena mucho mejor que el mío. Pensaba devolverlo el lunes antes de que alguien lo notara.",
"La profesora Valdés la escuchó en silencio. Luego le dijo que tomar algo sin permiso sigue siendo una falta, aunque la intención no sea quedárselo. Acordaron que Martina pediría disculpas a la orquesta y que, desde ahora, podría ensayar con el violín antiguo en la sala, con autorización."]}],
C:[
{e:0,k:"lec",sub:"Localizar",q:"¿Qué dato indica que quien tomó el violín probablemente tenía llave?",o:[["La cerradura de la puerta no estaba forzada","K"],["La sala estaba dentro del liceo","P"],["Había huellas en la ventana","N"],["La puerta estaba rota","C"]],w:"Si nadie forzó la cerradura, lo más probable es que alguien abriera con llave."},
{e:0,k:"voc",sub:"Hipónimos",q:"«Violín» es un hipónimo de…",o:[["instrumento de cuerda","K"],["orquesta","F"],["concierto","F"],["estuche","N"]],w:"Un hipónimo es una palabra de significado más específico incluida en otra más general: el violín es un tipo de instrumento de cuerda."},
{e:1,k:"lec",sub:"Interpretar",q:"¿Por qué la declaración de Martina resulta sospechosa?",o:[["Dijo estar en la biblioteca, pero estaba cerrada, y luego cambió su versión","K"],["Se puso nerviosa","P"],["Dos apoderados confirmaron que estaba en la biblioteca","C"],["Porque los primeros violinistas siempre mienten","A"]],w:"Su primera versión choca con lo que dijo la bibliotecaria, y después la cambió."},
{e:1,k:"voc",sub:"Parónimos",q:"Elige la palabra correcta: «Martina cambió su ___ cuando la interrogaron: se puso nerviosa».",o:[["actitud","K"],["aptitud","C"],["altitud","F"],["latitud","F"]],w:"«Actitud» es la manera de comportarse. «Aptitud» es una capacidad para hacer algo: se parecen, pero son parónimos."},
{e:1,k:"ort",w:"versión"},
{e:2,k:"lec",sub:"Motivación del personaje",q:"¿Por qué Martina tomó el violín?",o:[["Quería practicar su solo con un violín que sonaba mejor y pensaba devolverlo","K"],["Quería venderlo","C"],["Porque el concierto era el sábado","P"],["Porque la profesora se lo prestó","N"]],w:"Martina lo explica en el segundo párrafo de la escena 3."},
{e:2,k:"ord",sub:"Orden cronológico",q:"Ordena los hechos del caso.",items:["El violín desapareció durante el ensayo","Los sospechosos dieron sus declaraciones","Martina cambió su versión","El violín apareció en un casillero","Acordaron que Martina pediría disculpas"],w:"El caso va de la desaparición a las declaraciones, la prueba y la resolución."},
{e:2,k:"lec",sub:"Evaluar",q:"¿Qué enseñanza plantea la profesora Valdés?",o:[["Tomar algo sin permiso es una falta, aunque no se quiera quedar con ello","K"],["Si la intención es buena, no hay ninguna falta","C"],["Nadie debe tocar jamás un instrumento ajeno","A"],["Hay que ensayar más los jueves","F"]],w:"La profesora separa la intención de la acción: la intención no borra la falta."}
]}];
