/* Escape room 1 de Adulto (modo fácil) */
SALAS[7]=[
{g:"maravilloso",t:"El almacén de doña Rosa",clave:"ALEGRIAS",pista:"es lo que vuelve al barrio cuando los vecinos se recuerdan",
intro:"Un viento gris hizo que los vecinos de un barrio olvidaran el cariño que se tenían. Tu perrita detective debe abrir ocho candados para devolverles la memoria.",
fin:"Desde entonces, la once en la vereda se repite cada año. Doña Rosa siempre deja una taza extra, por si tu perrita pasa a saludar.",
E:[
{t:"Escena 1: El almacén de la esquina",P:[
"Doña Rosa atendía hace treinta años el almacén de la esquina, en una población de Puente Alto. Conocía a todos sus vecinos por su nombre, sabía quién compraba pan amasado y quién pedía fiado hasta fin de mes. Pero una mañana nadie la saludó. Los vecinos entraban, compraban y salían sin mirarla, como si fueran desconocidos.",
"Esa noche, cuando cerró la cortina, la balanza del mostrador habló con voz de campana: —Un viento gris pasó por el barrio y se llevó la memoria del cariño. La gente recuerda las cosas, pero ya no recuerda a las personas.",
"Tu perrita detective, que dormía sobre un saco de harina, levantó las orejas. La balanza le explicó que el hechizo se rompería si alguien devolvía al barrio los recuerdos que compartían."]},
{t:"Escena 2: El cuaderno de fiado",P:[
"La pista estaba en el cuaderno de fiado, un libro gastado donde doña Rosa anotaba las deudas de sus vecinos. Pero entre los números había algo más: notas pequeñas escritas al margen. «La señora Marta pagó con un queque de cumpleaños». «Don Luis arregló la cortina gratis». «Los niños de la Cami cantaron en Navidad».",
"Tu perrita entendió que ese cuaderno no guardaba solo deudas: guardaba favores, celebraciones y ayudas. Cada nota era un recuerdo de cómo el barrio se había cuidado durante años.",
"Con la ayuda de la balanza, la tetera y una escoba muy conversadora, tu perrita copió los recuerdos en papeles de colores para devolverlos a cada casa."]},
{t:"Escena 3: La once en la vereda",P:[
"Al día siguiente, doña Rosa invitó a todo el barrio a tomar once en la vereda. Sobre una mesa larga puso pan amasado, mermelada y té. Junto a cada taza dejó uno de los papeles de colores.",
"A medida que los vecinos leían, algo cambiaba en sus caras. Don Luis se rió al recordar la cortina. La señora Marta abrazó a doña Rosa. Los niños volvieron a cantar el villancico de aquella Navidad. El viento gris se alejó por la avenida, sin fuerza para volver.",
"Esa noche, la balanza habló por última vez: —Las deudas se pagan con dinero, pero los barrios se sostienen con memoria. Después quedó en silencio, y doña Rosa, sonriendo, apagó la luz."]}],
C:[
{e:0,k:"lec",sub:"Localizar",q:"¿Qué cambió en el barrio una mañana?",o:[["Los vecinos dejaron de reconocer y saludar a doña Rosa","K"],["Los vecinos dejaron de comprar en el almacén","C"],["El almacén se quedó sin pan","N"],["Todos olvidaron absolutamente todo, incluso las cosas","A"]],w:"Los vecinos seguían comprando, pero sin mirarla, como si fueran desconocidos."},
{e:0,k:"voc",sub:"Significado",q:"Pedir algo «fiado» significa…",o:[["llevarlo ahora y pagarlo después","K"],["pagarlo por adelantado","C"],["recibirlo de regalo","N"],["comprarlo en oferta","N"]],w:"En el fiado, el almacenero confía en que el cliente pagará más adelante."},
{e:0,k:"lec",sub:"Localizar",q:"Según la balanza, ¿qué se llevó el viento gris?",o:[["La memoria del cariño: la gente recuerda las cosas, pero no a las personas","K"],["La memoria","P"],["Las cosas del almacén","C"],["La voz de doña Rosa","N"]],w:"La balanza precisa que no se perdió toda la memoria, sino la del cariño."},
{e:1,k:"lec",sub:"Interpretar",q:"¿Qué descubre tu perrita en el cuaderno de fiado?",o:[["Que además de deudas guarda favores, celebraciones y ayudas del barrio","K"],["Que tiene muchas deudas anotadas","P"],["Que está vacío","C"],["Que la escoba habla","F"]],w:"Las notas al margen muestran cómo el barrio se había cuidado durante años."},
{e:1,k:"ort",w:"favores"},
{e:2,k:"voc",sub:"Correferencia",q:"En «se alejó por la avenida, sin fuerza para volver», ¿quién no tiene fuerza para volver?",o:[["El viento gris","K"],["Los vecinos","C"],["Don Luis","N"],["La mesa larga","F"]],w:"El sujeto de la oración es «el viento gris»."},
{e:2,k:"ord",sub:"Orden cronológico",q:"Ordena los hechos.",items:["Los vecinos dejaron de saludar a doña Rosa","La balanza habló por primera vez","Tu perrita encontró las notas del cuaderno","Doña Rosa organizó una once en la vereda","El viento gris se alejó por la avenida"],w:"Del problema a la pista, y de la pista a la solución compartida."},
{e:2,k:"lec",sub:"Mensaje",q:"¿Qué mensaje transmite la frase final de la balanza?",o:[["Una comunidad se mantiene unida gracias a los recuerdos compartidos","K"],["Lo más importante de un barrio es pagar las deudas","C"],["El dinero no sirve para nada","A"],["Los almacenes deben cerrar temprano","F"]],w:"La balanza contrasta las deudas, que se pagan con dinero, con la memoria que une al barrio."}
]}];
