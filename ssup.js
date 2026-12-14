/* Escape room 1 de Estudios superiores (modo fácil) */
SALAS[6]=[
{g:"policial",t:"El capítulo robado",clave:"TESTIGOS",pista:"son las personas que vieron o saben lo que ocurrió",
intro:"Un capítulo de una tesis apareció publicado bajo otro nombre. Tu perrita detective debe abrir ocho candados para demostrar quién filtró el texto.",
fin:"Valentina aprobó su tesis con distinción. Desde entonces, guarda cada versión de sus trabajos con fecha, por si alguna vez tiene que demostrar otra vez que son suyos.",
E:[
{t:"Escena 1: La tesis copiada",P:[
"A tres semanas de defender su tesis en Lingüística, Valentina Muñoz descubrió que un capítulo completo de su investigación había sido publicado en un blog académico bajo el nombre de otro autor, un tal «R. Aguirre». El texto era idéntico, incluso con una errata en la página doce que ella nunca había corregido.",
"Valentina había compartido el archivo con tres personas: su profesor guía, Rodrigo Arancibia; su compañero de seminario, Simón Leiva; y una correctora de estilo, Paula Ortiz, a quien había contratado para revisar la redacción.",
"Tu perrita detective aceptó el caso con una condición: no acusar a nadie sin pruebas. En una investigación seria, las sospechas no reemplazan la evidencia."]},
{t:"Escena 2: Las pistas digitales",P:[
"El blog indicaba que el artículo se había publicado el 3 de mayo. Sin embargo, Valentina había enviado el capítulo a su profesor el 10 de mayo y a Simón el 15. Solo Paula lo había recibido antes, el 28 de abril.",
"Además, el archivo publicado conservaba en sus propiedades un nombre de usuario: «paulaortiz_correcciones». Ante la evidencia, Paula reconoció que había subido el texto, pero sostuvo que no lo hizo para robarlo: un cliente anónimo le había pagado para publicar «ejemplos de buena redacción» firmados con un seudónimo.",
"Tu perrita revisó los correos de Paula. El supuesto cliente existía, pero usaba una cuenta creada el mismo día del encargo y nunca respondió otro mensaje."]},
{t:"Escena 3: La resolución",P:[
"La universidad concluyó que Paula había vulnerado la confidencialidad de su contrato, aunque no fue posible identificar al cliente anónimo. El blog retiró la publicación y añadió una nota reconociendo la autoría de Valentina.",
"Valentina pudo defender su tesis en la fecha prevista. En el acta, la comisión dejó constancia de que el capítulo era de su autoría, gracias a los registros de envío y a las versiones guardadas de su archivo.",
"Al cerrar el caso, tu perrita anotó en su libreta: «Los hechos se prueban con fechas, registros y testigos; las intuiciones solo nos indican dónde buscar»."]}],
C:[
{e:0,k:"lec",sub:"Localizar",q:"¿Qué detalle prueba que el texto publicado era una copia exacta?",o:[["Conservaba una errata de la página doce","K"],["Trataba sobre lingüística","P"],["Tenía la firma de Valentina","N"],["Estaba completamente corregido","C"]],w:"Una errata idéntica es una huella: indica que se copió el archivo original."},
{e:0,k:"lec",sub:"Evaluar",q:"¿Por qué la detective pone como condición no acusar sin pruebas?",o:[["Porque en una investigación seria las sospechas no reemplazan la evidencia","K"],["Porque ya sabía quién era el culpable","C"],["Porque el caso trataba de lingüística","F"],["Porque nunca se debe sospechar de nadie","A"]],w:"Lo dice el tercer párrafo de la escena 1."},
{e:1,k:"lec",sub:"Inferencia",q:"¿Por qué las fechas descartan al profesor y a Simón como fuente de la filtración?",o:[["Recibieron el capítulo después de que se publicara en el blog","K"],["Lo recibieron antes que Paula","C"],["Estaban de viaje en mayo","N"],["Porque Valentina confiaba en ellos","P"]],w:"El blog lo publicó el 3 de mayo; ellos lo recibieron el 10 y el 15."},
{e:1,k:"voc",sub:"Significado",q:"Un «seudónimo» es…",o:[["un nombre falso que usa un autor en lugar del suyo","K"],["un texto cuyo autor se desconoce","C"],["una palabra de significado parecido a otra","F"],["un apodo cariñoso entre amigos","N"]],w:"«Pseudo» significa falso y «ónimo», nombre. Un texto sin autor conocido es anónimo; una palabra de significado parecido es un sinónimo."},
{e:1,k:"ort",w:"evidencia"},
{e:2,k:"voc",sub:"Polisemia",q:"En «la comisión dejó constancia», ¿qué significa «constancia»?",o:[["registro escrito que certifica un hecho","K"],["firmeza y perseverancia en un propósito","F"],["algo que no cambia nunca","C"],["la cantidad de personas de una comisión","N"]],w:"«Constancia» tiene dos significados. En este contexto es un registro oficial; «perseverancia» es su otro significado, que no corresponde aquí."},
{e:2,k:"lec",sub:"Idea principal",q:"¿Cuál es la idea central de la nota final?",o:[["Los hechos se demuestran con evidencias; la intuición solo orienta la búsqueda","K"],["La intuición basta para resolver un caso","C"],["Los testigos siempre dicen la verdad","A"],["Las tesis deben entregarse a tiempo","F"]],w:"La nota distingue entre pruebas e intuiciones."},
{e:2,k:"ord",sub:"Orden cronológico",q:"Ordena los hechos según las fechas del caso.",items:["Paula recibió el capítulo","El texto apareció publicado en el blog","Valentina envió el capítulo a su profesor","Se descubrió el usuario en las propiedades del archivo","Valentina defendió su tesis"],w:"28 de abril, 3 de mayo, 10 de mayo; después vinieron la investigación y la defensa."}
]}];
