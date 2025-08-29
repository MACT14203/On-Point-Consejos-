/* ========= Personajes ========= */
const CHARACTERS = [
  { key:"bianca",     name:"Bianca",     img:"https://i.imgur.com/R3lx49v.png" },
  { key:"amelia",     name:"Amelia",     img:"https://i.imgur.com/2UqyoJM.png" },
  { key:"mely",       name:"Mely",       img:"https://i.imgur.com/0nyPv4B.png" },
  { key:"alek",       name:"Alek",       img:"https://i.imgur.com/qB0zbsF.png" },
  { key:"alexandra",  name:"Alexandra",  img:"https://i.imgur.com/7vSNhgC.png" },
  { key:"jj",         name:"JJ",         img:"https://i.imgur.com/sU34rcL.png" },
  { key:"carlos",     name:"Carlos",     img:"https://i.imgur.com/OK1ulrY.png" },
  { key:"robert",     name:"Robert",     img:"https://i.imgur.com/zhGfm02.png" },
  { key:"rosangela",  name:"Rosángela",  img:"https://i.imgur.com/efSLkp3.png" }
];

/* ========= Util ========= */
const $ = s => document.querySelector(s);
function shuffle(arr){
  const a = arr.slice();
  for (let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}

/* ========= Frases por personaje (20 c/u) ========= */
const tips_bianca = [
  "Equipo, instrucciones nivel preescolar: paso 1, paso 2, snack, paso 3.",
  "It is what it is… but because si no sigues el Gantt, te quedas sin stickers.",
  "No escucho dudas; luego no los quiero en mi Teams preguntando lo mismo.",
  "Si me entiendes a la primera, te invito a comer… otra vez.",
  "Sprint sin recogido de pendientes no es sprint, es maratón con cajas.",
  "Hagan las tareas rápido, como yo en la trotadora del trabajo.",
  "Checklist claro, drama cero. It is what it is.",
  "Briefs cortos: si ocupa más que un wrap, es novela.",
  "Si digo ‘but because’, viene instrucción importante. Abre OneNote.",
  "Gantt al día o me pongo en modo mamá gallina.",
  "Los archivos van en su carpeta; no es ‘tesoro escondido’. Gracias.",
  "Reunión de 15 min, no de 50. Mis piecitos ya están en la trotadora.",
  "Alineación hoy = menos mensajes en Teams mañana.",
  "Si mandas un ‘lo hago luego’, yo escucho ‘se me va a olvidar’.",
  "No subas ‘final_final’ sin versión. I’m speedy, no psíquica.",
  "Si te doy un ejemplo es para que lo copies, no para que lo reinventes.",
  "Planifica, ejecuta, recoge. Repite. It is what it is.",
  "Si te pierdes, vuelve a las instrucciones de nene: paso a paso.",
  "El scope no es buffet, no te sirvas extra sin avisar.",
  "Yo corro; ustedes entregan. Equipo win–win."
];
const tips_alek = [
  "¿Problema mínimo? Perfecto, mi deporte favorito. To' bien.",
  "Si la fila avanza lento, es porque alguien olvidó pedalear.",
  "Trae el issue con datos, no con suspiros.",
  "Solución simple > presentación elegante.",
  "To' bien… hasta que no. Por eso monitoreo todo.",
  "Si tardas más en explicar que en arreglar, arregla.",
  "Las excusas no arreglan bugs; los commits sí.",
  "Un bloqueo a tiempo evita cinco incendios.",
  "Velocidad con criterio, no con prisa.",
  "Si dudas, corta alcance. Entrega algo que funcione.",
  "Me gusta la bicicleta; no dar vueltas con el problema.",
  "To' bien con los riesgos… si están mapeados.",
  "Checklist > memoria heroica.",
  "Si necesitas tres reuniones, era un comentario en Planner.",
  "Lo perfecto no llega a producción; lo bueno, sí.",
  "Antes de opinar, mide. Después, decide.",
  "Si el plan depende de ‘todo sale’, ajusta ahora.",
  "To' bien con el retrabajo… si es cero.",
  "Cada día tiene un fix; hoy no se va sin el suyo."
];
const tips_mely = [
  "Liderar con intencionalidad: menos ruido, más propósito.",
  "Idea + café = prototipo. Piper aprueba este mensaje.",
  "Regalos pequeños, impactos grandes: cultura se siembra.",
  "Visionar es gratis; ejecutar paga las cuentas.",
  "Si el slide no tiene violeta, ¿es siquiera nuestro?",
  "Queen de fondo, backlog al día.",
  "Los dátiles son el snack oficial de los brainstorms.",
  "Typos pasan; falta de intención, no.",
  "La memoria de elefante es para aprender, no para cobrar.",
  "Viajar te enseña que todo proceso tiene otra ruta.",
  "Inspiración sin agenda es turismo; con agenda, es estrategia.",
  "Piper y yo: dupla creativa. Tú traes los datos.",
  "Regala feedback como regalo: con cariño y propósito.",
  "Si no modela futuro, es solo queja del presente.",
  "El ejemplo lidera más que el título.",
  "Celebremos micro-ganancias; sostienen los maratones.",
  "Intencionalidad también es decir ‘no’.",
  "Una visión cabe en una frase; un plan, en Planner.",
  "Si el equipo brilla, la visión se nota.",
  "Café en mano, estrategia en marcha."
];
const tips_amelia = [
  "Let me double chequear eso antes de firmarlo.",
  "Process first, feelings después. I’m sorry, I’m COO.",
  "OneNote o no pasó. Así de simple.",
  "To-do list claro, mañana productivo.",
  "Anime time después del cierre, ¿deal?",
  "Si el procedimiento no es replicable, no es procedimiento.",
  "Double chequear números salva reputaciones.",
  "Less meetings, more doing. Thank you.",
  "Documenta hoy; tu futuro tú habla inglés también.",
  "Entre ‘casi listo’ y ‘listo’ hay un check.",
  "Si no está en OneNote, está en el limbo.",
  "Otaku sí, caótica no. Orden primero.",
  "Cambia la suposición, cambia el plan. Double chequear.",
  "Scope creep detected. Rolling back… kindly.",
  "Checklist en To Do: tu superpoder silencioso.",
  "La excelencia es un hábito, not a sprint.",
  "Minutas en inglés, cariño en español.",
  "Pide claridad. It costs zero.",
  "Si no hay dueño, no hay entrega.",
  "Lo simple funciona. The rest is anime filler."
];
const tips_carlos = [
  "Firmen su Deltek antes del café… o después del vino.",
  "Cada centavo cuenta; el IVU también.",
  "Tranquilo, pero no ciego: números primero.",
  "Humor sarcástico, presupuesto exacto.",
  "Presupuesto sin evidencia es poesía cara.",
  "Cierre de mes: fairway cerrado, Excel abierto.",
  "Si no está justificado, no está aprobado.",
  "ROI o no voy.",
  "La hora del vino empieza cuando cierras el reporte.",
  "La conciliación semanal ahorra bogeys financieros.",
  "Gasto urgente sin plan = doble bogey.",
  "Cash flow respira mejor con datos.",
  "Cada compra tiene objetivo o antojo. Adivina cuál apruebo.",
  "Si duele al leer, duele al auditar. Arregla.",
  "Deltek firmado, conciencia tranquila.",
  "El Excel no perdona el coma mal puesto.",
  "Ahorro pequeño repetido ya no es pequeño.",
  "El golf enseña: paciencia y precisión.",
  "El presupuesto no es buffet libre.",
  "Vino sin cierre… no aplica."
];
const tips_robert = [
  "Envíalo por Zoho; el WhatsApp no es repositorio.",
  "Reporta el phishing, no lo celebres.",
  "Reinicia, pero cuéntame qué pasó.",
  "MFA no es estorbo; es candado.",
  "Backups existen para restaurar, no para decorar.",
  "Ticket con pasos, no con sustos.",
  "Si pesa 200MB, comparte enlace.",
  "Actualiza hoy; el parche no muerde.",
  "Cierra sesión en equipos compartidos. Siempre.",
  "Excel gigante: cálculo manual o RIP RAM.",
  "No pegues contraseñas en notas. Gestor, please.",
  "Si Teams no escucha, revisa el input.",
  "No instales ‘limpiadores mágicos’.",
  "VPN no es teletransporte; paciencia.",
  "Cuidado con USB regalados: souvenirs peligrosos.",
  "Ciclismo: dos ruedas. Soporte: una cola. Coge turno.",
  "Zoho primero, luego me llamas.",
  "Los logs también cuentan historias.",
  "Si aceptas un push que no pediste, no digas que no te dije.",
  "Drama off, solución on."
];
const tips_jj = [
  "Traje fuentes, citas y anexos… y todavía no decido.",
  "La parálisis por análisis también se gestiona.",
  "Sí, puedo… y luego veo cómo.",
  "Un buen refrán vale por tres slides.",
  "Los datos históricos no son nostalgia: son contexto.",
  "Si te digo ‘sí’, también te digo ‘dame tiempo’.",
  "Biblioteca andante, pero con deadlines.",
  "‘Vísteme despacio que tengo prisa’ aplica a proyectos.",
  "Reunión sin agenda: ‘Mucho ruido y pocas nueces’.",
  "Cuando dudes: ‘A buen entendedor, pocas palabras’… pero con KPIs.",
  "Si el Excel no cuadra, ‘No por mucho madrugar amanece más temprano’.",
  "Prometer todo es fácil; entregar todo es arte.",
  "Comparo con años previos para no tropezar dos veces.",
  "‘Camarón que se duerme…’ se queda sin grant.",
  "Mi sí confía; mi plan aterriza.",
  "Un dato sin contexto es refrán sin moraleja.",
  "‘Al pan, pan’; al backlog, dueños.",
  "Decidir también es decir ‘no’. Lo anoto.",
  "Si dudo, leo más… y luego resumo.",
  "Primero entiendo, luego ejecuto. Así evito sustos."
];
const tips_rosangela = [
  "Coge un turno y te lo resuelvo en Power BI.",
  "Si es Excel, sí; si es magia, también, pero avisa.",
  "Un buen modelo responde antes de que preguntes.",
  "Limpia los datos y el insight aparece.",
  "Power Query es mi cardio.",
  "DAX con cariño, visual con intención.",
  "Un form sin validación es fábrica de errores.",
  "No colecciones hojas; diseña un dataset.",
  "Coge un turno: uno a la vez, por favor.",
  "Medir bien ahora evita explicaciones luego.",
  "Si es urgente y sin datos, es cuento.",
  "Una medida por objetivo, no por antojo.",
  "Dashboard bonito; más bonito si responde preguntas.",
  "Documenta el ETL o tendrás déjà vu eterno.",
  "Si no lo puedo reproducir, no cuenta.",
  "Excel también hace BI… pero BI hace más.",
  "Los filtros son amigos; úsalos con intención.",
  "Coge un turno, que la cola también es un dato.",
  "Un buen tooltip educa sin hablar.",
  "Primero el modelo, luego el gráfico."
];
const tips_alexandra = [
  "Actualízalo en Planner y lo vemos en el Gantt.",
  "SOP claro, equipo calmado.",
  "Soy pasiva, no pasiva-agresiva: proceso ante todo.",
  "Si no está en el diagrama, no existe.",
  "Cada hito con dueño, cada dueño con fecha.",
  "Un Gantt sin actualización es mural decorativo.",
  "Paso a paso: error menos, avance más.",
  "Plantilla hoy, consistencia mañana.",
  "Actualiza en Planner antes del stand-up.",
  "Un SOP no es cárcel; es mapa.",
  "Las excepciones también se documentan.",
  "Si cambia el alcance, cambia el cronograma.",
  "Calidad no sucede por accidente; se agenda.",
  "Responsables visibles, cuellos de botella visibles.",
  "Procura el ‘on track’ con pruebas, no promesas.",
  "Revisa dependencias antes de mover fechas.",
  "Versión de documento o confusión garantizada.",
  "Menos opiniones, más procedimiento.",
  "Un buen Gantt se entiende sin traductor.",
  "Actualízalo en Planner… y respira."
];

/* Mapa: key -> frases */
const adviceByKey = {
  bianca: tips_bianca,
  alek: tips_alek,
  mely: tips_mely,
  amelia: tips_amelia,
  carlos: tips_carlos,
  robert: tips_robert,
  jj: tips_jj,
  rosangela: tips_rosangela,
  alexandra: tips_alexandra
};

/* Decks por personaje (sin repetición hasta agotar) */
const decks = {};
for (const key in adviceByKey){
  decks[key] = shuffle(adviceByKey[key]);
}
function nextAdviceForKey(key){
  if (!decks[key] || decks[key].length === 0){
    decks[key] = shuffle(adviceByKey[key]);
  }
  return decks[key].pop();
}

/* Rotación de personajes (sin consecutivo repetido) */
let characterDeck = shuffle(CHARACTERS);
let lastKey = null;
function nextCharacter(){
  if (characterDeck.length === 0) characterDeck = shuffle(CHARACTERS);
  let pick = characterDeck.pop();
  if (lastKey && pick.key === lastKey){
    if (characterDeck.length === 0) characterDeck = shuffle(CHARACTERS);
    pick = characterDeck.pop();
  }
  lastKey = pick.key;
  return pick;
}

/* UI refs */
const img    = $("#character");
const bubble = $("#bubble");
const nameEl = $("#name");
const btn    = $("#btn");
const wrap   = $("#charWrap");
const installBtn = document.getElementById('installBtn');

/* Render inicial */
let current = nextCharacter();
renderCharacter(current);

function renderCharacter(ch){
  img.src = ch.img;
  img.alt = ch.name;
  nameEl.textContent = ch.name;
}
function showAdviceForCurrent(){
  const text = nextAdviceForKey(current.key);
  bubble.textContent = `${current.name}: ${text}`;
  bubble.classList.remove("show");
  void bubble.offsetWidth;
  bubble.classList.add("show");
}

/* Interacciones */
wrap.addEventListener("click", () => {
  img.classList.remove("bounce");
  void img.offsetWidth;
  img.classList.add("bounce");
  showAdviceForCurrent();
});
btn.addEventListener("click", () => {
  btn.classList.remove("glow");
  void btn.offsetWidth;
  btn.classList.add("glow");

  current = nextCharacter();
  renderCharacter(current);

  img.classList.remove("bounce");
  void img.offsetWidth;
  img.classList.add("bounce");

  showAdviceForCurrent();
});

/* PWA: botón instalar */
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.hidden = false;
});
installBtn.addEventListener('click', async () => {
  if (!deferredPrompt){
    alert("Para instalar: usa HTTPS + manifest + service worker (ej. GitHub Pages).");
    return;
  }
  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;
  if (outcome === 'accepted') installBtn.hidden = true;
  deferredPrompt = null;
});

console.log("On Point Consejos PWA listo.");
