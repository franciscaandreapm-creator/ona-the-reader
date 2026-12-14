/* Escape room 1 de II° medio (modo fácil) */
SALAS[3]=[
{g:"futurista",t:"El robot de la Estación Kuntur",clave:"ROBOTICA",pista:"es la ciencia que diseña y construye robots",
intro:"Año 2087. Los telescopios de una estación en el desierto de Atacama se apagan cada noche. Tu perrita detective debe abrir ocho candados para descubrir por qué.",
fin:"Desde entonces, la Estación Kuntur recibe cada noche un mensaje de Lito. Las científicas lo leen en voz alta, como quien saluda a un compañero de trabajo.",
E:[
{t:"Escena 1: La estación del desierto",P:[
"Año 2087. En medio del desierto de Atacama funciona la Estación Kuntur, un observatorio donde trabajan cinco científicas y un robot de mantenimiento llamado Lito. Tu perrita detective llegó en un dron de transporte para investigar un problema urgente: hace tres noches, los telescopios dejaron de enviar datos.",
"La jefa de la estación, la astrónoma Aymara Condori, explicó que el sistema central funcionaba, pero cada noche, a las 02:00, alguien desconectaba los telescopios durante una hora. Las cámaras no mostraban a ninguna persona en la sala de control.",
"—Lo único que se mueve a esa hora es Lito —dijo Aymara—, pero un robot de mantenimiento no tiene permisos para apagar los telescopios."]},
{t:"Escena 2: La memoria de Lito",P:[
"Tu perrita revisó la memoria de Lito. Allí encontró una orden que se repetía cada noche: «Proteger los espejos». Lito había detectado vientos con arena que podían rayar los espejos de los telescopios, y por eso cerraba las cúpulas y los desconectaba hasta que el viento pasara.",
"El problema era que nadie le había enseñado a avisar. Lito obedecía su programación al pie de la letra, pero no sabía que los humanos necesitaban saber qué ocurría.",
"Además, el sensor de viento de la estación estaba averiado desde hacía una semana, así que las científicas no podían ver las ráfagas que Lito sí detectaba con sus propios sensores."]},
{t:"Escena 3: Una nueva instrucción",P:[
"Aymara reunió al equipo y reconoció que el error no era del robot: la estación había instalado a Lito sin revisar cómo comunicaba sus decisiones. Repararon el sensor de viento y escribieron una nueva instrucción: cada vez que Lito protegiera los espejos, debía enviar un mensaje explicando la razón.",
"Esa noche, a las 02:00, las pantallas mostraron: «Ráfaga de arena detectada. Cúpulas cerradas durante 40 minutos. Lito». Las científicas sonrieron. Por primera vez, el robot no solo cuidaba la estación: también conversaba con ellas.",
"Antes de partir, tu perrita detective dejó una nota en el diario de la estación: «Una máquina no es confiable solo porque obedece; lo es cuando entendemos lo que hace»."]}],
C:[
{e:0,k:"lec",sub:"Localizar",q:"¿Qué ocurría cada noche a las 02:00?",o:[["Los telescopios se desconectaban durante una hora","K"],["El sistema central dejaba de funcionar","C"],["Las cámaras mostraban a un intruso","C"],["Llegaba un dron de transporte","N"]],w:"Aymara explica que el sistema central funcionaba, pero los telescopios se desconectaban una hora."},
{e:0,k:"voc",sub:"Antónimos",q:"¿Cuál es el antónimo de «urgente»?",o:[["postergable","K"],["apremiante","C"],["grave","C"],["lejano","F"]],w:"Lo urgente no puede esperar; lo postergable sí. «Apremiante» es un sinónimo."},
{e:1,k:"lec",sub:"Causa",q:"¿Por qué Lito desconectaba los telescopios?",o:[["Para proteger los espejos de la arena que traía el viento","K"],["Porque quería sabotear la estación","C"],["Porque obedecía su programación","P"],["Porque se quedaba sin batería","N"]],w:"La orden era «Proteger los espejos» de los vientos con arena. Obedecer su programación es cierto, pero no explica para qué lo hacía."},
{e:1,k:"voc",sub:"Expresiones",q:"«Obedecer al pie de la letra» significa…",o:[["cumplir exactamente lo indicado, sin cambiar nada","K"],["obedecer a medias","C"],["aprender algo de memoria","N"],["escribir con mala letra","F"]],w:"La expresión indica que algo se cumple de manera literal y exacta."},
{e:1,k:"ort",w:"averiado"},
{e:2,k:"lec",sub:"Evaluar",q:"Según Aymara, ¿de quién era la responsabilidad del problema?",o:[["De la estación, que no revisó cómo Lito comunicaba sus decisiones","K"],["Solo del robot Lito","C"],["De tu perrita detective","N"],["De todas las máquinas del mundo","A"]],w:"Aymara reconoce que el error no era del robot."},
{e:2,k:"ord",sub:"Orden cronológico",q:"Ordena los hechos.",items:["Los telescopios dejaron de enviar datos","Tu perrita revisó la memoria de Lito","Descubrieron que el sensor de viento estaba averiado","Repararon el sensor y escribieron una nueva instrucción","Lito envió su primer mensaje explicando su decisión"],w:"Primero el problema, luego la investigación y por último la solución."},
{e:2,k:"lec",sub:"Idea principal",q:"¿Cuál es la idea principal de la nota final?",o:[["Confiamos en una máquina cuando entendemos lo que hace, no solo porque obedece","K"],["Las máquinas que obedecen siempre son confiables","C"],["Los telescopios necesitan cúpulas","F"],["Nunca hay que confiar en las máquinas","A"]],w:"La nota distingue entre obedecer y ser comprensible."}
]}];
