// ===== SQL JOURNEY - PARTE 1/4 =====
function norm(s){
  if(!s) return '';
  return String(s).toLowerCase().replace(/;/g,'').replace(/"/g,"'").replace(/\s+/g,' ').replace(/\s*([(),=<>!]+)\s*/g,'$1').trim();
}
function normalizarSQL(s){ return norm(s); }
var ORDEN_NIVELES = ['intro','distinct','where','combo','paren','in','between','like','alias','math','round','fechas','joins','union','autojoin','groupby','having','orderby'];
var progresoNivel = {};
var idActualGlobal = 0;

let temaActual = localStorage.getItem('tema_sqljourney') || 'base';
let temasComprados = JSON.parse(localStorage.getItem('temas_sqljourney') || '["base"]');
let temaPendiente = null;
let nivelActual = localStorage.getItem('nivel_sqljourney') || 'intro';
let nivel = nivelActual;
const PRECIOS_TEMA = { base:0, matrix:200, gameboy:300, fontanero:400, erizo:500, castillo:600, comepuntos:700, invasor:800, burbuja:900, bloques:1000, leyenda:1100, cazador:1200 };
function aplicarTema(){document.body.setAttribute('data-tema', temaActual);let sel = document.getElementById('selectorTema');
  if(sel) sel.value = temaActual;}
function cambiarTema(nuevo){if(!temasComprados.includes(nuevo)){temaPendiente = nuevo;alert('🔒 Ese tema cuesta ' + PRECIOS_TEMA[nuevo] + ' XP. Dale al botón 🛒 para comprarlo.');return;}temaPendiente = null;temaActual = nuevo;localStorage.setItem('tema_sqljourney', temaActual);aplicarTema();}
function comprarTema(){
  let sel = temaPendiente || document.getElementById('selectorTema').value;
  if(temasComprados.includes(sel)) return alert('✅ Ya tienes ese tema, solo selecciónalo.');
  let precio = PRECIOS_TEMA[sel];
  if(xp < precio) return alert('😢 Te faltan XP. Tienes ' + xp + ' y cuesta ' + precio);
  xp -= precio;
  temasComprados.push(sel);
  localStorage.setItem('temas_sqljourney', JSON.stringify(temasComprados));
  temaActual = sel;
  temaPendiente = null;
  localStorage.setItem('tema_sqljourney', temaActual);
  aplicarTema();
  guardar();
  alert('🎉 Tema ' + sel + ' desbloqueado y aplicado!');
}
// ===== REDENCIÓN =====
var redencion = { activa:false, usada:false, antes:0, pregunta:null };
function mostrarRedencion(r){if(redencion.usada){ racha = 0; redencion.usada = false; guardar(); return; }redencion.antes = r; redencion.activa = true;var hechos = getHechos().slice(-5);var nivelR = hechos[Math.floor(Math.random()*hechos.length)];
  var arr = PASOS_POR_NIVEL[nivelR] || PASOS_POR_NIVEL['intro'];redencion.pregunta = arr[Math.floor(Math.random()*arr.length)];
  el('redencionPregunta').textContent = 'Perdiste tu racha de ' + r + ' - Contesta para quedarte en ' + Math.floor(r/2) + ': ' + redencion.pregunta.q;el('redencionInput').value = '';el('redencionBox').style.display = 'block';el('redencionInput').focus();
  el('redencionInput').onkeydown = function(e){ if(e.key === 'Enter'){ e.preventDefault(); responderRedencion(); } };}
function responderRedencion(){var ok = norm(el('redencionInput').value) === norm(redencion.pregunta.r);el('redencionBox').style.display = 'none';redencion.activa = false; redencion.usada = true;
  if(ok){racha = Math.floor(redencion.antes / 2);alert('🔥 REDENCIÓN LOGRADA! Te quedas en ' + racha + ' de ' + redencion.antes);} else {racha = 0; redencion.usada = false;alert('💀 REDENCIÓN FALLIDA. Racha a 0.');}guardar();}
function cerrarRedencion(){el('redencionBox').style.display = 'none';redencion.activa = false; redencion.usada = false;racha = 0; guardar();}

function el(i){ return document.getElementById(i) }
function lsGet(k,d){ try{ var v = localStorage.getItem(k); return v === null ? d : v }catch(e){ return d } }
function lsSet(k,v){ try{ localStorage.setItem(k,v) }catch(e){} }
var xp = +lsGet('xp_sqljourney','0') || 0, racha = +lsGet('racha_sqljourney','0') || 0;
var nivelesCompletados = +lsGet('nivelesCompletados_sqljourney','0') || 0, examenesPasados = +lsGet('examenesPasados_sqljourney','0') || 0;
var nivelesHechos = []; try{ nivelesHechos = JSON.parse(lsGet('levelsDone_sqljourney','[]')) || [] }catch(e){ nivelesHechos = [] }
if(nivelesHechos.length !== nivelesCompletados){ nivelesCompletados = nivelesHechos.length; lsSet('nivelesCompletados_sqljourney', nivelesCompletados) }
var misionesHechas = []; try{ misionesHechas = JSON.parse(lsGet('misionesDone_sqljourney','[]')) || [] }catch(e){ misionesHechas = [] }
var PRESTIGIOS = ['SIN PRESTIGIO','1 - HELLO WORLD','2 - PRIMER COMMIT','3 - SELECT SUPREMO','4 - WHERE LEGENDARIO','5 - INDEX INDESTRUCTIBLE','6 - PRIMARY KEY','7 - FOREIGN KEY MASTER','8 - INNER JOIN ELITE','9 - DBA','10 - ROOT ACCESS ETERNO','11 - KERNEL OVERLORD','12 - DIOS DEL SQL'];
var NOMBRES = {intro:'Nivel 1: Introduccion (50)',distinct:'Nivel 2: DISTINCT (50)',where:'Nivel 3: WHERE (50)',combo:'Nivel 4: AND OR NOT (50)',paren:'Nivel 5: Parentesis (50)',in:'Nivel 6: IN / NOT IN (50)',between:'Nivel 7: BETWEEN / NOT BETWEEN (50)',like:'Nivel 8: LIKE / NOT LIKE (50)',alias:'Nivel 9: AS - Alias (50)',math:'Nivel 10: Operadores (50)',round:'Nivel 11: ROUND (50)',fechas:'Nivel 12: Fechas (50)',joins:'Nivel 13: JOINs (50)',union:'Nivel 14: UNION (50)',autojoin:'Nivel 15: AUTOJOIN (50)',groupby:'Nivel 16: GROUP BY (50)',having:'Nivel 17: HAVING (50)',orderby:'Nivel 18: ORDER BY (50)',maestro:'👑 Maestro: 900 - TODOS'};
var NIV_TIT = {intro:'NIVEL 1 - INTRODUCCION',distinct:'NIVEL 2 - DISTINCT',where:'NIVEL 3 - WHERE',combo:'NIVEL 4 - AND OR NOT',paren:'NIVEL 5 - PARENTESIS',in:'NIVEL 6 - IN / NOT IN',between:'NIVEL 7 - BETWEEN / NOT BETWEEN',like:'NIVEL 8 - LIKE / NOT LIKE',alias:'NIVEL 9 - AS ALIAS',math:'NIVEL 10 - OPERADORES',round:'NIVEL 11 - ROUND',fechas:'NIVEL 12 - FECHAS',joins:'NIVEL 13 - JOINS',union:'NIVEL 14 - UNION',autojoin:'NIVEL 15 - AUTOJOIN',groupby:'NIVEL 16 - GROUP BY',having:'NIVEL 17 - HAVING',orderby:'NIVEL 18 - ORDER BY'};
var stats = {comandosCompletos:0,examenesPrestigio:0,mejorRacha:0,combo5:0,combo10:0,combo15:0,combo20:0,combo25:0,combo30:0,mejorWPM:0,diariaHechas:0};
var tiempoInicio = null, wpmActual = 0;
function empezarWPM(){ if(!tiempoInicio) tiempoInicio = Date.now(); }
function calcularWPM(texto){ if(!tiempoInicio) return 0; var min = (Date.now()-tiempoInicio)/60000; if(min <= 0) return 0; return Math.round((texto.length/5)/min); }
function prestigioActual(){ return Math.min(12, examenesPasados); }
function cambiarNivel(){nivelActual = el('nivel').value;nivel = nivelActual;lsSet('nivel_sqljourney', nivelActual);guardar();}
function actualizarStatsUI(){
  var set = function(id, val){ var n = el(id); if(n) n.textContent = val; };
  set('s-comandos', stats.comandosCompletos || 0);
  set('s-examenes', examenesPasados || 0);
  set('s-prestigioEx', stats.examenesPrestigio || 0);
  set('s-misiones', (misionesHechas.length || 0) + '/13');
  set('s-diaria', stats.diariaHechas || 0);
  set('s-prestigio', prestigioActual());
  set('s-mejorRacha', stats.mejorRacha || 0);
  set('s-wpm', stats.mejorWPM || 0);
  set('s-c5', stats.combo5 || 0);
  set('s-c10', stats.combo10 || 0);
  set('s-c15', stats.combo15 || 0);
  set('s-c20', stats.combo20 || 0);
  set('s-c25', stats.combo25 || 0);
  set('s-c30', stats.combo30 || 0);
}
function abrirStats(){var todos = document.querySelectorAll('#statsModal');for(var i = 1; i < todos.length; i++) todos[i].remove();let m = el('statsModal');if(!m){m = document.createElement('div');m.id = 'statsModal';m.className = 'modalStats';
    m.innerHTML = '<div class="modalBox"><b>📊 TUS ESTADÍSTICAS</b><br><br>'
      + '⭐ Comandos: <span id="s-comandos">0</span><br>'
      + '📝 Exámenes: <span id="s-examenes">0</span><br>'
      + '👑 Exámenes prestigio: <span id="s-prestigioEx">0</span><br>'
      + '🎯 Misiones: <span id="s-misiones">0/13</span><br>'
      + '📅 Diaria: <span id="s-diaria">0</span><br>'
      + '💎 Prestigio: <span id="s-prestigio">0</span><br>'
      + '🔥 Mejor racha: <span id="s-mejorRacha">0</span><br>'
      + '⚡ Mejor WPM: <span id="s-wpm">0</span><br>'
      + 'Racha 5: <span id="s-c5">0</span><br>'
      + 'Racha 10: <span id="s-c10">0</span><br>'
      + 'Racha 15: <span id="s-c15">0</span><br>'
      + 'Racha 20: <span id="s-c20">0</span><br>'
      + 'Racha 25: <span id="s-c25">0</span><br>'
      + 'Racha 30: <span id="s-c30">0</span><br><br>'
      + '<button type="button" class="btn" onclick="cerrarStats()">CERRAR</button></div>';
    m.onclick = function(e){ if(e.target === m) cerrarStats(); };document.body.appendChild(m);}actualizarStatsUI();m.style.display = 'flex';}
function cerrarStats(){ let m = el('statsModal'); if(m) m.style.display = 'none'; }
// -----FireBase----
const firebaseConfig = { apiKey:"AIzaSyDLoXuNOGleHk6xwMpGMAkzBIL3H6qS6oc", authDomain:"sql-journey-7b207.firebaseapp.com", projectId:"sql-journey-7b207", storageBucket:"sql-journey-7b207.firebasestorage.app", messagingSenderId:"871790996919", appId:"1:871790996919:web:97392da49ca11b9e60cc32" };
let auth = null, db = null, usuarioActual = null, cargandoNube = false;
function iniciarFirebase(){try{if(typeof firebase === 'undefined') return;firebase.initializeApp(firebaseConfig);auth = firebase.auth(); db = firebase.firestore();auth.onAuthStateChanged(u => {if(u){
  usuarioActual = u;el('btnLogin').textContent = '✅ ' + (u.displayName ? u.displayName.split(' ')[0] : 'YO');cargarDesdeNube();} else {usuarioActual = null;el('btnLogin').textContent = '🔑 ENTRAR CON GOOGLE';}});}catch(e){}}
function loginGoogle(){if(!auth) return alert('Espera 2 seg...');if(usuarioActual){ if(confirm('¿Cerrar sesión?')) auth.signOut(); return; }auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(e => alert(e.message));}
function guardarEnNube(){if(!usuarioActual || !db || cargandoNube) return;db.collection('progreso').doc(usuarioActual.uid).set({xp, racha, nivelesCompletados, examenesPasados,nivelesHechos, misionesHechas, stats,nivelActual, temaActual, temasComprados,actualizado: new Date()}, {merge:true}).catch(()=>{});}
function cargarDesdeNube(){if(!usuarioActual || !db) return;cargandoNube = true;db.collection('progreso').doc(usuarioActual.uid).get().then(doc => {if(doc.exists){var d = doc.data();xp = d.xp || 0; racha = d.racha || 0;
nivelesCompletados = d.nivelesCompletados || 0;examenesPasados = d.examenesPasados || 0;nivelesHechos = d.nivelesHechos || [];misionesHechas = d.misionesHechas || [];if(d.stats) stats = Object.assign(stats, d.stats);
if(d.nivelActual){ nivelActual = d.nivelActual; nivel = d.nivelActual; }if(d.temaActual){ temaActual = d.temaActual; }if(d.temasComprados) temasComprados = d.temasComprados;
lsSet('xp_sqljourney', xp);
lsSet('racha_sqljourney', racha);
lsSet('nivelesCompletados_sqljourney', nivelesCompletados);
lsSet('examenesPasados_sqljourney', examenesPasados);
lsSet('levelsDone_sqljourney', JSON.stringify(nivelesHechos));
lsSet('misionesDone_sqljourney', JSON.stringify(misionesHechas));
lsSet('nivel_sqljourney', nivelActual);
lsSet('tema_sqljourney', temaActual);
lsSet('temas_sqljourney', JSON.stringify(temasComprados));
if(el('nivel')) el('nivel').value = nivelActual;aplicarTema();guardar();} else {guardarEnNube();}cargandoNube = false;}).catch(() => cargandoNube = false);}
//-----Anti-Cheats----
document.addEventListener('copy', e => {if(e.target.closest && e.target.closest('.nocopy,#msg,#pregunta')){e.preventDefault();try{ e.clipboardData.setData('text/plain','🚫 EN SQL JOURNEY NO SE COPIA, SE TIPEA.'); }catch(err){}}});
document.addEventListener('contextmenu', e => { if(e.target.closest && e.target.closest('.nocopy')) e.preventDefault(); });
// -----Sonido-----
var audioCtx = null;
function sonidoGamer(t){
  try{
    if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if(audioCtx.state === 'suspended') audioCtx.resume();
    var c = audioCtx;
    function nota(freq, delay, dur, tipo, vol){
      setTimeout(() => {
        var o = c.createOscillator(), g = c.createGain();
        o.type = tipo || 'square'; o.frequency.value = freq;
        g.gain.setValueAtTime(vol || .14, c.currentTime);
        g.gain.exponentialRampToValueAtTime(.001, c.currentTime + dur);
        o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + dur);
      }, delay);
    }
    function barrido(f1, f2, delay, dur, tipo){
      setTimeout(() => {
        var o = c.createOscillator(), g = c.createGain();
        o.type = tipo || 'sawtooth'; o.frequency.setValueAtTime(f1, c.currentTime);
        o.frequency.exponentialRampToValueAtTime(f2, c.currentTime + dur);
        g.gain.setValueAtTime(.12, c.currentTime);
        g.gain.exponentialRampToValueAtTime(.001, c.currentTime + dur);
        o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + dur);
      }, delay);
    }
    if(t === 'power15'){ [523,659,784,1046,1318,1568,2093].forEach((f,i) => nota(f, i*90, .18, 'square', .13)); barrido(200, 2000, 0, .7, 'sawtooth'); nota(2637, 700, .6, 'square', .16); nota(1318, 700, .6, 'square', .12); return; }
    if(t === 'ring20'){ nota(2093, 0, .4, 'sine', .2); nota(2637, 0, .4, 'sine', .2); nota(3135, 80, .35, 'sine', .15); barrido(400, 3500, 150, .5, 'sine'); nota(1046, 650, .25, 'square', .15); nota(1568, 800, .4, 'square', .15); return; }
    if(t === 'boss25'){ [150,120,90,60].forEach((f,i) => nota(f, i*120, .3, 'sawtooth', .18)); barrido(800, 80, 0, .5, 'sawtooth'); nota(523, 500, .25, 'square', .14); nota(784, 650, .25, 'square', .14); nota(1046, 800, .6, 'square', .16); return; }
    if(t === 'fanfarria30'){ var seq = [[523,0],[523,150],[523,300],[659,450],[784,600],[1046,750],[784,900],[1046,1050],[1174,1200],[1318,1350],[1568,1500],[2093,1700]]; seq.forEach(n => nota(n[0], n[1], .3, 'square', .14)); nota(2637, 1900, .8, 'square', .16); return; }
    var S = { wah:[[392,0,.35],[370,350,.35],[349,700,.35],[311,1050,.6]], mario:[[659,0,.25],[784,120,.25],[1318,240,.25],[1046,360,.25],[1174,480,.25],[1568,700,.5]], racha5:[[392,0,.08],[523,80,.08],[659,160,.08],[784,240,.08],[1046,320,.15]], racha10:[[1046,0,.09],[1318,90,.09],[1568,180,.09],[2093,270,.09],[2637,540,.09],[3135,810,.2]] };
    if(S[t]){ S[t].forEach(n => nota(n[0], n[1], n[2], 'square', .14)); return; }
    var o = c.createOscillator(), g = c.createGain();
    o.connect(g); g.connect(c.destination);
    var tt = c.currentTime;
    if(t === 'bien'){ o.frequency.setValueAtTime(523, tt); o.frequency.setValueAtTime(784, tt + .08); }
    else if(t === 'mal'){ o.frequency.setValueAtTime(200, tt); o.frequency.setValueAtTime(120, tt + .12); }
    else { o.frequency.setValueAtTime(523, tt); o.frequency.setValueAtTime(659, tt + .1); o.frequency.setValueAtTime(784, tt + .2); }
    o.type = 'square'; g.gain.setValueAtTime(.12, tt); g.gain.exponentialRampToValueAtTime(.001, tt + .35); o.start(tt); o.stop(tt + .35);
  }catch(e){}
}
function guardarNivelesHechos(){ lsSet('levelsDone_sqljourney', JSON.stringify(nivelesHechos)); }
function marcarNivelHecho(n){ if(n == 'maestro') return; if(!nivelesHechos.includes(n)){ nivelesHechos.push(n); guardarNivelesHechos(); } actualizarDesplegable(); }
function actualizarDesplegable(){
  var s = el('nivel'); if(!s) return;
  for(var i = 0; i < s.options.length; i++){ var o = s.options[i]; o.text = (nivelesHechos.includes(o.value) ? '✅ ' : '') + (NOMBRES[o.value] || o.text); }
}
function mostrarPrestigio(){var e = el('prestigioBox'); if(!e) return;var p = prestigioActual();e.innerHTML = p >= 12 ? '🏆 PRESTIGIO MAXIMO 12/12 - DIOS DEL SQL' : p == 0 ? '⭐ SIN PRESTIGIO - Llevas ' + nivelesCompletados + ' niveles - Examenes: ' + examenesPasados : '🏆 PRESTIGIO ' + PRESTIGIOS[p] + ' - Niveles: ' + nivelesCompletados;}
function mostrarExamenBox(){var eb = el('examenBox'); if(!eb) return;eb.style.display = 'block';var deber = Math.floor(nivelesCompletados / 3);var esPrest = (nivelesCompletados > 0 && nivelesCompletados % 5 == 0);
var yaHecho = esPrest ? (examenesPasados > deber) : (examenesPasados >= deber && nivelesCompletados > 0);
if(nivelesCompletados > 0 && yaHecho){ eb.innerHTML = '✅ EXAMEN COMPLETADO - Ya pasaste este bloque.<br>📝 Siguiente examen: Completa hasta ' + ((examenesPasados + 1) * 3) + ' niveles. Examenes: ' + examenesPasados; return; }
eb.innerHTML = nivelesCompletados > 0 && nivelesCompletados % 5 == 0 ? '🔥 EXAMEN DE PRESTIGIO DESBLOQUEADO - PROYECTO DINAMICO 15 pasos, necesitas 11/15' : nivelesCompletados > 0 && nivelesCompletados % 3 == 0 ? '📝 EXAMEN DESBLOQUEADO - 10 preguntas, necesitas 7/10' : '📝 Llevas ' + nivelesCompletados + ' niveles - Completa 3 para tu primer EXAMEN. Examenes: ' + examenesPasados;}
function rangoR(r){ return r >= 30 ? '👑 GOD MODE - 30' : r >= 20 ? '☠️ KERNEL PANIC - 20' : r >= 15 ? '🔥 ROOT ACCESS - 15' : r >= 10 ? '🚀 DEPLOY EXITOSO - 10' : r >= 8 ? '😈 MERGE SIN CONFLICTOS - 8' : r >= 5 ? '🔥 OVERKILL - 5' : r >= 4 ? '🎯 TRIPLE QUERY - 4' : r >= 3 ? '✌️ DOUBLE SELECT - 3' : r >= 2 ? '👊 PRIMERA SANGRE - 2' : '>> PLAYER 1 - EMPIEZA_'; }
function guardar(){
  lsSet('xp_sqljourney', xp);
  lsSet('racha_sqljourney', racha);
  lsSet('nivelesCompletados_sqljourney', nivelesCompletados);
  lsSet('examenesPasados_sqljourney', examenesPasados);
  lsSet('misionesDone_sqljourney', JSON.stringify(misionesHechas));
  lsSet('nivel_sqljourney', nivelActual);
  lsSet('tema_sqljourney', temaActual);
  lsSet('temas_sqljourney', JSON.stringify(temasComprados));
  if(el('xp')) el('xp').textContent = xp;
  if(el('streak')) el('streak').textContent = racha;
  if(el('rango')) el('rango').textContent = rangoR(racha);
  if(el('numRacha')) el('numRacha').textContent = racha;
  if(el('wpm')) el('wpm').textContent = wpmActual;
  mostrarPrestigio(); mostrarExamenBox();
  if(typeof mostrarMisionBox === 'function') mostrarMisionBox();
  if(typeof mostrarDiariaBox === 'function') mostrarDiariaBox();
  actualizarDesplegable();
  guardarEnNube();
}
function mez(a){ return a.sort(() => Math.random() - 0.5); }
function mostrarPista(){if(examenActivo || misionActiva || diariaActiva){ el('msg').innerHTML = '<span class="bad">🚫 EN EXAMEN / MISION / DIARIA NO HAY PISTA.</span>'; return; }el('ayudaBox').style.display = 'block';el('btnPista').textContent = '💡 PISTA ACTIVADA';el('btnPista').disabled = true;}
var idActual = -1, forzado = null, respondido = false, resp = '', respReal = '', modo = 'type';
var examenActivo = false, examenPreguntas = [], examenIdx = 0, examenScore = 0, examenTotal = 10, examenEsPrestigio = false, examenNecesario = 7;
var misionActiva = false, misionIdx = -1, misionActual = null;
var diariaActiva = false, diariaPreguntas = [], diariaIdx = 0, diariaScore = 0, diariaTotal = 7, diariaNecesario = 5;
function hoyStr(){ var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
function diariaHechaHoy(){ return lsGet('diariaFecha_sqljourney', '') === hoyStr(); }
function mostrarDiariaBox(){var db=el('diariaBox'); if(!db) return; db.style.display='block';if(diariaHechaHoy()){db.innerHTML='✅ MISIÓN DIARIA COMPLETADA HOY - Vuelve mañana por otra. Diaria hechas: '+(stats.diariaHechas||0);}else{db.innerHTML='📅 MISIÓN DIARIA DISPONIBLE - Mini proyecto de 7 pasos con tus niveles guardados - 5/7 para pasar +50 XP';}}

// ===== PARTE 2/4 - MISIONES =====
var MISIONES=[
{id:'R1',tier:'RECLUTA',unlock:10,titulo:'RECLUTA 1 - Filtra a los pros',historia:'Un estudio indie te contrata: "Saca solo a los players pros." 20 pasos.',pasos:[
{q:'Saca todo de players donde level > 10. Tipea:',r:'SELECT * FROM players WHERE level > 10',usa:['WHERE']},
{q:'Saca todo de players donde level > 15. Tipea:',r:'SELECT * FROM players WHERE level > 15',usa:['WHERE']},
{q:'Saca todo de players donde level < 5. Tipea:',r:'SELECT * FROM players WHERE level < 5',usa:['WHERE']},
{q:'Saca todo de players donde level = 20. Tipea:',r:'SELECT * FROM players WHERE level = 20',usa:['WHERE']},
{q:'Saca nickname de players donde level > 10. Tipea:',r:'SELECT nickname FROM players WHERE level > 10',usa:['WHERE']},
{q:'Saca nickname, level donde level >= 18. Tipea:',r:'SELECT nickname, level FROM players WHERE level >= 18',usa:['WHERE']},
{q:"Saca todo donde level > 10 AND guild = 'Nova'. Tipea:",r:"SELECT * FROM players WHERE level > 10 AND guild = 'Nova'",usa:['WHERE','AND']},
{q:'Saca todo donde level > 10 OR level < 3. Tipea:',r:'SELECT * FROM players WHERE level > 10 OR level < 3',usa:['WHERE','OR']},
{q:'Saca todo donde level BETWEEN 10 AND 20. Tipea:',r:'SELECT * FROM players WHERE level BETWEEN 10 AND 20',usa:['BETWEEN']},
{q:'Saca todo donde level NOT BETWEEN 10 AND 20. Tipea:',r:'SELECT * FROM players WHERE level NOT BETWEEN 10 AND 20',usa:['BETWEEN','NOT']},
{q:"Saca todo donde nickname LIKE 'N%'. Tipea:",r:"SELECT * FROM players WHERE nickname LIKE 'N%'",usa:['LIKE']},
{q:"Saca todo donde nickname LIKE '%x%'. Tipea:",r:"SELECT * FROM players WHERE nickname LIKE '%x%'",usa:['LIKE']},
{q:"Saca todo donde nickname IN ('Nova','Rex'). Tipea:",r:"SELECT * FROM players WHERE nickname IN ('Nova', 'Rex')",usa:['IN']},
{q:'Saca todo donde level IS NOT NULL. Tipea:',r:'SELECT * FROM players WHERE level IS NOT NULL',usa:['WHERE']},
{q:'Saca todo donde level > 10 ORDER BY level DESC. Tipea:',r:'SELECT * FROM players WHERE level > 10 ORDER BY level DESC',usa:['WHERE','ORDER BY']},
{q:'Saca top 5 donde level > 10 ORDER BY level DESC LIMIT 5. Tipea:',r:'SELECT * FROM players WHERE level > 10 ORDER BY level DESC LIMIT 5',usa:['WHERE','ORDER BY','LIMIT']},
{q:'Saca DISTINCT guild donde level > 10. Tipea:',r:'SELECT DISTINCT guild FROM players WHERE level > 10',usa:['DISTINCT','WHERE']},
{q:'Cuenta players donde level > 10. Tipea:',r:'SELECT COUNT(*) FROM players WHERE level > 10',usa:['COUNT','WHERE']},
{q:'Saca guild, COUNT(*) donde level > 10 GROUP BY guild. Tipea:',r:'SELECT guild, COUNT(*) FROM players WHERE level > 10 GROUP BY guild',usa:['WHERE','GROUP BY']},
{q:'BOSS: Saca guild, COUNT(*) donde level > 10 GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC. Tipea:',r:'SELECT guild, COUNT(*) FROM players WHERE level > 10 GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC',usa:['WHERE','GROUP BY','HAVING','ORDER BY']}
]},
{id:'R2',tier:'RECLUTA',unlock:10,titulo:'RECLUTA 2 - Busca por alias',historia:'El gremio te pide encontrar players por alias. 20 pasos.',pasos:[
{q:"Saca todo donde nickname LIKE 'N%'. Tipea:",r:"SELECT * FROM players WHERE nickname LIKE 'N%'",usa:['LIKE']},
{q:"Saca todo donde nickname LIKE 'A%'. Tipea:",r:"SELECT * FROM players WHERE nickname LIKE 'A%'",usa:['LIKE']},
{q:"Saca todo donde nickname LIKE '%a'. Tipea:",r:"SELECT * FROM players WHERE nickname LIKE '%a'",usa:['LIKE']},
{q:"Saca todo donde nickname LIKE '%ar%'. Tipea:",r:"SELECT * FROM players WHERE nickname LIKE '%ar%'",usa:['LIKE']},
{q:"Saca nickname donde nickname LIKE 'R%'. Tipea:",r:"SELECT nickname FROM players WHERE nickname LIKE 'R%'",usa:['LIKE']},
{q:"Saca todo donde nickname NOT LIKE 'N%'. Tipea:",r:"SELECT * FROM players WHERE nickname NOT LIKE 'N%'",usa:['LIKE','NOT']},
{q:"Saca todo donde nickname LIKE '_ex'. Tipea:",r:"SELECT * FROM players WHERE nickname LIKE '_ex'",usa:['LIKE']},
{q:"Saca todo donde nickname LIKE 'N_v%'. Tipea:",r:"SELECT * FROM players WHERE nickname LIKE 'N_v%'",usa:['LIKE']},
{q:"Saca todo donde nickname LIKE 'K%' AND level > 10. Tipea:",r:"SELECT * FROM players WHERE nickname LIKE 'K%' AND level > 10",usa:['LIKE','WHERE']},
{q:"Saca todo donde nickname LIKE '%o%' OR level < 5. Tipea:",r:"SELECT * FROM players WHERE nickname LIKE '%o%' OR level < 5",usa:['LIKE','OR']},
{q:"Saca todo donde guild LIKE 'N%'. Tipea:",r:"SELECT * FROM players WHERE guild LIKE 'N%'",usa:['LIKE']},
{q:"Saca DISTINCT nickname donde nickname LIKE 'S%'. Tipea:",r:"SELECT DISTINCT nickname FROM players WHERE nickname LIKE 'S%'",usa:['DISTINCT','LIKE']},
{q:"Cuenta donde nickname LIKE 'N%'. Tipea:",r:"SELECT COUNT(*) FROM players WHERE nickname LIKE 'N%'",usa:['COUNT','LIKE']},
{q:"Saca todo donde nickname LIKE 'N%' ORDER BY nickname ASC. Tipea:",r:"SELECT * FROM players WHERE nickname LIKE 'N%' ORDER BY nickname ASC",usa:['LIKE','ORDER BY']},
{q:"Saca todo donde nickname LIKE 'N%' LIMIT 5. Tipea:",r:"SELECT * FROM players WHERE nickname LIKE 'N%' LIMIT 5",usa:['LIKE','LIMIT']},
{q:"Saca nickname AS alias donde nickname LIKE 'N%'. Tipea:",r:"SELECT nickname AS alias FROM players WHERE nickname LIKE 'N%'",usa:['AS','LIKE']},
{q:"Saca todo donde nickname LIKE 'N%' AND guild IN ('Nova','Rex'). Tipea:",r:"SELECT * FROM players WHERE nickname LIKE 'N%' AND guild IN ('Nova', 'Rex')",usa:['LIKE','IN']},
{q:"Saca todo donde nickname LIKE 'N%' AND level BETWEEN 10 AND 20. Tipea:",r:"SELECT * FROM players WHERE nickname LIKE 'N%' AND level BETWEEN 10 AND 20",usa:['LIKE','BETWEEN']},
{q:"Saca guild, COUNT(*) donde nickname LIKE 'N%' GROUP BY guild. Tipea:",r:"SELECT guild, COUNT(*) FROM players WHERE nickname LIKE 'N%' GROUP BY guild",usa:['LIKE','GROUP BY']},
{q:"BOSS: Saca guild, COUNT(*) donde nickname LIKE 'N%' GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC. Tipea:",r:"SELECT guild, COUNT(*) FROM players WHERE nickname LIKE 'N%' GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC",usa:['LIKE','GROUP BY','HAVING','ORDER BY']}
]},
{id:'R3',tier:'RECLUTA',unlock:10,titulo:'RECLUTA 3 - Rango medio',historia:'Necesitan players de nivel medio. 20 pasos.',pasos:[
{q:'Saca todo donde level BETWEEN 10 AND 20. Tipea:',r:'SELECT * FROM players WHERE level BETWEEN 10 AND 20',usa:['BETWEEN']},
{q:'Saca todo donde level BETWEEN 5 AND 15. Tipea:',r:'SELECT * FROM players WHERE level BETWEEN 5 AND 15',usa:['BETWEEN']},
{q:'Saca todo donde level BETWEEN 1 AND 10. Tipea:',r:'SELECT * FROM players WHERE level BETWEEN 1 AND 10',usa:['BETWEEN']},
{q:'Saca todo donde level NOT BETWEEN 10 AND 20. Tipea:',r:'SELECT * FROM players WHERE level NOT BETWEEN 10 AND 20',usa:['BETWEEN','NOT']},
{q:'Saca nickname donde level BETWEEN 10 AND 20. Tipea:',r:'SELECT nickname FROM players WHERE level BETWEEN 10 AND 20',usa:['BETWEEN']},
{q:'Saca todo donde power BETWEEN 50 AND 100. Tipea:',r:'SELECT * FROM players WHERE power BETWEEN 50 AND 100',usa:['BETWEEN']},
{q:"Saca todo donde level BETWEEN 10 AND 20 AND guild = 'Nova'. Tipea:",r:"SELECT * FROM players WHERE level BETWEEN 10 AND 20 AND guild = 'Nova'",usa:['BETWEEN','AND']},
{q:'Saca todo donde level BETWEEN 10 AND 20 OR level = 30. Tipea:',r:'SELECT * FROM players WHERE level BETWEEN 10 AND 20 OR level = 30',usa:['BETWEEN','OR']},
{q:'Saca todo donde level BETWEEN 10 AND 20 ORDER BY level ASC. Tipea:',r:'SELECT * FROM players WHERE level BETWEEN 10 AND 20 ORDER BY level ASC',usa:['BETWEEN','ORDER BY']},
{q:'Saca todo donde level BETWEEN 10 AND 20 ORDER BY level DESC LIMIT 5. Tipea:',r:'SELECT * FROM players WHERE level BETWEEN 10 AND 20 ORDER BY level DESC LIMIT 5',usa:['BETWEEN','ORDER BY','LIMIT']},
{q:'Cuenta donde level BETWEEN 10 AND 20. Tipea:',r:'SELECT COUNT(*) FROM players WHERE level BETWEEN 10 AND 20',usa:['COUNT','BETWEEN']},
{q:'Saca DISTINCT guild donde level BETWEEN 10 AND 20. Tipea:',r:'SELECT DISTINCT guild FROM players WHERE level BETWEEN 10 AND 20',usa:['DISTINCT','BETWEEN']},
{q:"Saca todo donde nickname BETWEEN 'A' AND 'M'. Tipea:",r:"SELECT * FROM players WHERE nickname BETWEEN 'A' AND 'M'",usa:['BETWEEN']},
{q:"Saca todo donde level BETWEEN 10 AND 20 AND nickname LIKE 'N%'. Tipea:",r:"SELECT * FROM players WHERE level BETWEEN 10 AND 20 AND nickname LIKE 'N%'",usa:['BETWEEN','LIKE']},
{q:"Saca todo donde level BETWEEN 10 AND 20 AND nickname IN ('Nova','Rex'). Tipea:",r:"SELECT * FROM players WHERE level BETWEEN 10 AND 20 AND nickname IN ('Nova', 'Rex')",usa:['BETWEEN','IN']},
{q:'Saca nickname AS alias donde level BETWEEN 10 AND 20. Tipea:',r:'SELECT nickname AS alias FROM players WHERE level BETWEEN 10 AND 20',usa:['AS','BETWEEN']},
{q:'Saca guild, COUNT(*) donde level BETWEEN 10 AND 20 GROUP BY guild. Tipea:',r:'SELECT guild, COUNT(*) FROM players WHERE level BETWEEN 10 AND 20 GROUP BY guild',usa:['BETWEEN','GROUP BY']},
{q:'Saca guild, AVG(level) donde level BETWEEN 10 AND 20 GROUP BY guild. Tipea:',r:'SELECT guild, AVG(level) FROM players WHERE level BETWEEN 10 AND 20 GROUP BY guild',usa:['BETWEEN','GROUP BY','AVG']},
{q:'Saca guild, COUNT(*) donde level BETWEEN 10 AND 20 GROUP BY guild HAVING COUNT(*) > 1. Tipea:',r:'SELECT guild, COUNT(*) FROM players WHERE level BETWEEN 10 AND 20 GROUP BY guild HAVING COUNT(*) > 1',usa:['BETWEEN','GROUP BY','HAVING']},
{q:'BOSS: Saca guild, COUNT(*) donde level BETWEEN 10 AND 20 GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC. Tipea:',r:'SELECT guild, COUNT(*) FROM players WHERE level BETWEEN 10 AND 20 GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC',usa:['BETWEEN','GROUP BY','HAVING','ORDER BY']}
]},
{id:'R4',tier:'RECLUTA',unlock:10,titulo:'RECLUTA 4 - Top por gremio',historia:'Quieren ver a Nova, Rex y Kai. 20 pasos.',pasos:[
{q:"Saca todo donde nickname IN ('Nova','Rex','Kai'). Tipea:",r:"SELECT * FROM players WHERE nickname IN ('Nova', 'Rex', 'Kai')",usa:['IN']},
{q:"Saca todo donde nickname IN ('Nova','Rex'). Tipea:",r:"SELECT * FROM players WHERE nickname IN ('Nova', 'Rex')",usa:['IN']},
{q:"Saca todo donde nickname NOT IN ('Nova','Rex'). Tipea:",r:"SELECT * FROM players WHERE nickname NOT IN ('Nova', 'Rex')",usa:['IN','NOT']},
{q:"Saca todo donde guild IN ('Nova','Rex'). Tipea:",r:"SELECT * FROM players WHERE guild IN ('Nova', 'Rex')",usa:['IN']},
{q:"Saca todo donde level IN (10,20,30). Tipea:",r:'SELECT * FROM players WHERE level IN (10, 20, 30)',usa:['IN']},
{q:"Saca nickname donde nickname IN ('Nova','Kai'). Tipea:",r:"SELECT nickname FROM players WHERE nickname IN ('Nova', 'Kai')",usa:['IN']},
{q:"Saca todo donde nickname IN ('Nova','Rex','Kai') AND level > 10. Tipea:",r:"SELECT * FROM players WHERE nickname IN ('Nova', 'Rex', 'Kai') AND level > 10",usa:['IN','WHERE']},
{q:"Saca todo donde nickname IN ('Nova','Rex') OR level < 5. Tipea:",r:"SELECT * FROM players WHERE nickname IN ('Nova', 'Rex') OR level < 5",usa:['IN','OR']},
{q:"Saca todo donde nickname IN ('Nova','Rex','Kai') ORDER BY nickname ASC. Tipea:",r:"SELECT * FROM players WHERE nickname IN ('Nova', 'Rex', 'Kai') ORDER BY nickname ASC",usa:['IN','ORDER BY']},
{q:"Saca todo donde nickname IN ('Nova','Rex','Kai') LIMIT 5. Tipea:",r:"SELECT * FROM players WHERE nickname IN ('Nova', 'Rex', 'Kai') LIMIT 5",usa:['IN','LIMIT']},
{q:"Cuenta donde nickname IN ('Nova','Rex','Kai'). Tipea:",r:"SELECT COUNT(*) FROM players WHERE nickname IN ('Nova', 'Rex', 'Kai')",usa:['COUNT','IN']},
{q:"Saca DISTINCT guild donde nickname IN ('Nova','Rex','Kai'). Tipea:",r:"SELECT DISTINCT guild FROM players WHERE nickname IN ('Nova', 'Rex', 'Kai')",usa:['DISTINCT','IN']},
{q:"Saca todo donde nickname IN ('Nova','Rex') AND nickname LIKE 'N%'. Tipea:",r:"SELECT * FROM players WHERE nickname IN ('Nova', 'Rex') AND nickname LIKE 'N%'",usa:['IN','LIKE']},
{q:"Saca todo donde nickname IN ('Nova','Rex') AND level BETWEEN 10 AND 20. Tipea:",r:"SELECT * FROM players WHERE nickname IN ('Nova', 'Rex') AND level BETWEEN 10 AND 20",usa:['IN','BETWEEN']},
{q:"Saca nickname AS alias donde nickname IN ('Nova','Rex'). Tipea:",r:"SELECT nickname AS alias FROM players WHERE nickname IN ('Nova', 'Rex')",usa:['AS','IN']},
{q:"Saca todo donde guild IN ('Nova','Rex','Kai') AND power > 50. Tipea:",r:"SELECT * FROM players WHERE guild IN ('Nova', 'Rex', 'Kai') AND power > 50",usa:['IN','WHERE']},
{q:"Saca guild, COUNT(*) donde nickname IN ('Nova','Rex','Kai') GROUP BY guild. Tipea:",r:"SELECT guild, COUNT(*) FROM players WHERE nickname IN ('Nova', 'Rex', 'Kai') GROUP BY guild",usa:['IN','GROUP BY']},
{q:"Saca guild, COUNT(*) donde guild IN ('Nova','Rex') GROUP BY guild HAVING COUNT(*) > 1. Tipea:",r:"SELECT guild, COUNT(*) FROM players WHERE guild IN ('Nova', 'Rex') GROUP BY guild HAVING COUNT(*) > 1",usa:['IN','GROUP BY','HAVING']},
{q:"Saca todo donde nickname IN (SELECT nickname FROM champions). Tipea:",r:'SELECT * FROM players WHERE nickname IN (SELECT nickname FROM champions)',usa:['IN','SUBQUERY']},
{q:"BOSS: Saca guild, COUNT(*) donde nickname IN ('Nova','Rex','Kai') GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC. Tipea:",r:"SELECT guild, COUNT(*) FROM players WHERE nickname IN ('Nova', 'Rex', 'Kai') GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC",usa:['IN','GROUP BY','HAVING','ORDER BY']}
]},
{id:'R5',tier:'RECLUTA',unlock:10,titulo:'RECLUTA 5 - Alias limpios',historia:'El cliente quiere ver nickname como alias. 20 pasos.',pasos:[
{q:'Saca nickname como alias de players. Tipea:',r:'SELECT nickname AS alias FROM players',usa:['AS']},
{q:'Saca level como nivel de players. Tipea:',r:'SELECT level AS nivel FROM players',usa:['AS']},
{q:'Saca nickname, level como nivel. Tipea:',r:'SELECT nickname, level AS nivel FROM players',usa:['AS']},
{q:'Saca nickname AS alias, guild AS gremio. Tipea:',r:'SELECT nickname AS alias, guild AS gremio FROM players',usa:['AS']},
{q:'Saca nickname alias sin AS. Tipea:',r:'SELECT nickname alias FROM players',usa:['AS']},
{q:'Saca COUNT(*) como total de players. Tipea:',r:'SELECT COUNT(*) AS total FROM players',usa:['AS','COUNT']},
{q:'Saca nickname como alias donde level > 10. Tipea:',r:'SELECT nickname AS alias FROM players WHERE level > 10',usa:['AS','WHERE']},
{q:"Saca nickname como alias donde nickname LIKE 'N%'. Tipea:",r:"SELECT nickname AS alias FROM players WHERE nickname LIKE 'N%'",usa:['AS','LIKE']},
{q:'Saca nickname como alias ORDER BY alias ASC. Tipea:',r:'SELECT nickname AS alias FROM players ORDER BY alias ASC',usa:['AS','ORDER BY']},
{q:'Saca nickname como alias LIMIT 5. Tipea:',r:'SELECT nickname AS alias FROM players LIMIT 5',usa:['AS','LIMIT']},
{q:'Saca guild como gremio, COUNT(*) como total GROUP BY guild. Tipea:',r:'SELECT guild AS gremio, COUNT(*) AS total FROM players GROUP BY guild',usa:['AS','GROUP BY']},
{q:'Saca AVG(level) como promedio de players. Tipea:',r:'SELECT AVG(level) AS promedio FROM players',usa:['AS','AVG']},
{q:'Saca MAX(level) como maximo. Tipea:',r:'SELECT MAX(level) AS maximo FROM players',usa:['AS','MAX']},
{q:'Saca MIN(level) como minimo. Tipea:',r:'SELECT MIN(level) AS minimo FROM players',usa:['AS','MIN']},
{q:'Saca SUM(level) como suma. Tipea:',r:'SELECT SUM(level) AS suma FROM players',usa:['AS','SUM']},
{q:'Saca nickname como alias, level + 10 como bonus. Tipea:',r:'SELECT nickname AS alias, level + 10 AS bonus FROM players',usa:['AS']},
{q:'Saca UPPER(nickname) como alias_mayus. Tipea:',r:'SELECT UPPER(nickname) AS alias_mayus FROM players',usa:['AS','UPPER']},
{q:'Saca DISTINCT guild como gremio. Tipea:',r:'SELECT DISTINCT guild AS gremio FROM players',usa:['AS','DISTINCT']},
{q:'Saca nickname como alias donde level BETWEEN 10 AND 20. Tipea:',r:'SELECT nickname AS alias FROM players WHERE level BETWEEN 10 AND 20',usa:['AS','BETWEEN']},
{q:'BOSS: Saca guild como gremio, COUNT(*) como total donde level > 10 GROUP BY guild HAVING COUNT(*) > 1 ORDER BY total DESC. Tipea:',r:'SELECT guild AS gremio, COUNT(*) AS total FROM players WHERE level > 10 GROUP BY guild HAVING COUNT(*) > 1 ORDER BY total DESC',usa:['AS','GROUP BY','HAVING','ORDER BY']}
]},
{id:'G1',tier:'GREMIO',unlock:15,titulo:'GREMIO 1 - Quien SI jugo',historia:'Junta players con matches. 20 pasos.',pasos:[
{q:'Junta players con matches INNER JOIN. Tipea:',r:'SELECT players.nickname, matches.score FROM players INNER JOIN matches ON players.id = matches.player_id',usa:['INNER JOIN']},
{q:'Junta players con matches, solo score > 100. Tipea:',r:'SELECT players.nickname, matches.score FROM players INNER JOIN matches ON players.id = matches.player_id WHERE matches.score > 100',usa:['INNER JOIN','WHERE']},
{q:'Junta players con matches, solo score > 50 AND level > 10. Tipea:',r:'SELECT players.nickname, matches.score FROM players INNER JOIN matches ON players.id = matches.player_id WHERE matches.score > 50 AND players.level > 10',usa:['INNER JOIN','WHERE']},
{q:'Junta con JOIN corto. Tipea:',r:'SELECT players.nickname, matches.score FROM players JOIN matches ON players.id = matches.player_id',usa:['INNER JOIN']},
{q:'Junta y ordena por score DESC. Tipea:',r:'SELECT players.nickname, matches.score FROM players INNER JOIN matches ON players.id = matches.player_id ORDER BY matches.score DESC',usa:['INNER JOIN','ORDER BY']},
{q:'Junta y saca top 5 por score. Tipea:',r:'SELECT players.nickname, matches.score FROM players INNER JOIN matches ON players.id = matches.player_id ORDER BY matches.score DESC LIMIT 5',usa:['INNER JOIN','ORDER BY','LIMIT']},
{q:'Junta y cuenta matches por player. Tipea:',r:'SELECT players.nickname, COUNT(*) FROM players INNER JOIN matches ON players.id = matches.player_id GROUP BY players.nickname',usa:['INNER JOIN','GROUP BY']},
{q:'Junta y suma score por player. Tipea:',r:'SELECT players.nickname, SUM(matches.score) FROM players INNER JOIN matches ON players.id = matches.player_id GROUP BY players.nickname',usa:['INNER JOIN','GROUP BY','SUM']},
{q:'Junta y saca AVG score por player. Tipea:',r:'SELECT players.nickname, AVG(matches.score) FROM players INNER JOIN matches ON players.id = matches.player_id GROUP BY players.nickname',usa:['INNER JOIN','GROUP BY','AVG']},
{q:'Junta 3 tablas: players, matches, guilds. Tipea:',r:'SELECT players.nickname, matches.score, guilds.name FROM players INNER JOIN matches ON players.id = matches.player_id INNER JOIN guilds ON players.guild_id = guilds.id',usa:['INNER JOIN']},
{q:"Junta players con matches donde guild = 'Nova'. Tipea:",r:"SELECT players.nickname, matches.score FROM players INNER JOIN matches ON players.id = matches.player_id WHERE players.guild = 'Nova'",usa:['INNER JOIN','WHERE']},
{q:"Junta players con matches donde nickname LIKE 'N%'. Tipea:",r:"SELECT players.nickname, matches.score FROM players INNER JOIN matches ON players.id = matches.player_id WHERE players.nickname LIKE 'N%'",usa:['INNER JOIN','LIKE']},
{q:'Junta y filtra players con level BETWEEN 10 AND 20. Tipea:',r:'SELECT players.nickname, matches.score FROM players INNER JOIN matches ON players.id = matches.player_id WHERE players.level BETWEEN 10 AND 20',usa:['INNER JOIN','BETWEEN']},
{q:'Junta y usa alias p y m. Tipea:',r:'SELECT p.nickname, m.score FROM players p INNER JOIN matches m ON p.id = m.player_id',usa:['INNER JOIN','AS']},
{q:'Junta y saca DISTINCT nickname. Tipea:',r:'SELECT DISTINCT players.nickname FROM players INNER JOIN matches ON players.id = matches.player_id',usa:['INNER JOIN','DISTINCT']},
{q:'Junta y saca MAX score por player. Tipea:',r:'SELECT players.nickname, MAX(matches.score) FROM players INNER JOIN matches ON players.id = matches.player_id GROUP BY players.nickname',usa:['INNER JOIN','GROUP BY','MAX']},
{q:'Junta y saca players con mas de 5 matches HAVING. Tipea:',r:'SELECT players.nickname, COUNT(*) FROM players INNER JOIN matches ON players.id = matches.player_id GROUP BY players.nickname HAVING COUNT(*) > 5',usa:['INNER JOIN','GROUP BY','HAVING']},
{q:'Junta y ordena por total score DESC. Tipea:',r:'SELECT players.nickname, SUM(matches.score) FROM players INNER JOIN matches ON players.id = matches.player_id GROUP BY players.nickname ORDER BY SUM(matches.score) DESC',usa:['INNER JOIN','GROUP BY','ORDER BY']},
{q:'Junta y saca guild, SUM(score) GROUP BY guild. Tipea:',r:'SELECT players.guild, SUM(matches.score) FROM players INNER JOIN matches ON players.id = matches.player_id GROUP BY players.guild',usa:['INNER JOIN','GROUP BY']},
{q:'BOSS: Saca top 3 guilds por score total con JOIN + GROUP BY + HAVING + ORDER BY + LIMIT. Tipea:',r:'SELECT players.guild, SUM(matches.score) FROM players INNER JOIN matches ON players.id = matches.player_id GROUP BY players.guild HAVING SUM(matches.score) > 100 ORDER BY SUM(matches.score) DESC LIMIT 3',usa:['INNER JOIN','GROUP BY','HAVING','ORDER BY','LIMIT']}
]},
{id:'G2',tier:'GREMIO',unlock:15,titulo:'GREMIO 2 - Quien NUNCA jugo',historia:'TODOS los players aunque no hayan jugado. 20 pasos.',pasos:[
{q:'Junta players con matches LEFT JOIN. Tipea:',r:'SELECT players.nickname, matches.score FROM players LEFT JOIN matches ON players.id = matches.player_id',usa:['LEFT JOIN']},
{q:'Saca solo los que NUNCA jugaron. Tipea:',r:'SELECT players.nickname FROM players LEFT JOIN matches ON players.id = matches.player_id WHERE matches.player_id IS NULL',usa:['LEFT JOIN','WHERE']},
{q:'Saca solo los que SI jugaron con LEFT JOIN. Tipea:',r:'SELECT players.nickname FROM players LEFT JOIN matches ON players.id = matches.player_id WHERE matches.player_id IS NOT NULL',usa:['LEFT JOIN','WHERE']},
{q:'LEFT JOIN y ordena por nickname ASC. Tipea:',r:'SELECT players.nickname, matches.score FROM players LEFT JOIN matches ON players.id = matches.player_id ORDER BY players.nickname ASC',usa:['LEFT JOIN','ORDER BY']},
{q:'LEFT JOIN y cuenta matches por player. Tipea:',r:'SELECT players.nickname, COUNT(matches.id) FROM players LEFT JOIN matches ON players.id = matches.player_id GROUP BY players.nickname',usa:['LEFT JOIN','GROUP BY']},
{q:'LEFT JOIN con alias p y m. Tipea:',r:'SELECT p.nickname, m.score FROM players p LEFT JOIN matches m ON p.id = m.player_id',usa:['LEFT JOIN','AS']},
{q:'LEFT JOIN donde level > 10. Tipea:',r:'SELECT players.nickname, matches.score FROM players LEFT JOIN matches ON players.id = matches.player_id WHERE players.level > 10',usa:['LEFT JOIN','WHERE']},
{q:"LEFT JOIN donde nickname LIKE 'N%'. Tipea:",r:"SELECT players.nickname, matches.score FROM players LEFT JOIN matches ON players.id = matches.player_id WHERE players.nickname LIKE 'N%'",usa:['LEFT JOIN','LIKE']},
{q:'RIGHT JOIN players con matches. Tipea:',r:'SELECT players.nickname, matches.score FROM players RIGHT JOIN matches ON players.id = matches.player_id',usa:['RIGHT JOIN']},
{q:'FULL JOIN simulado con LEFT + UNION. Tipea:',r:'SELECT players.nickname, matches.score FROM players LEFT JOIN matches ON players.id = matches.player_id UNION SELECT players.nickname, matches.score FROM players RIGHT JOIN matches ON players.id = matches.player_id',usa:['LEFT JOIN','UNION']},
{q:'LEFT JOIN y saca COALESCE(score, 0). Tipea:',r:'SELECT players.nickname, COALESCE(matches.score, 0) FROM players LEFT JOIN matches ON players.id = matches.player_id',usa:['LEFT JOIN','COALESCE']},
{q:'LEFT JOIN y saca IFNULL(score, 0). Tipea:',r:'SELECT players.nickname, IFNULL(matches.score, 0) FROM players LEFT JOIN matches ON players.id = matches.player_id',usa:['LEFT JOIN']},
{q:"LEFT JOIN y filtra guild Nova. Tipea:",r:"SELECT players.nickname, matches.score FROM players LEFT JOIN matches ON players.id = matches.player_id WHERE players.guild = 'Nova'",usa:['LEFT JOIN','WHERE']},
{q:'LEFT JOIN y saca DISTINCT nickname. Tipea:',r:'SELECT DISTINCT players.nickname FROM players LEFT JOIN matches ON players.id = matches.player_id',usa:['LEFT JOIN','DISTINCT']},
{q:'LEFT JOIN y saca top 5. Tipea:',r:'SELECT players.nickname, matches.score FROM players LEFT JOIN matches ON players.id = matches.player_id LIMIT 5',usa:['LEFT JOIN','LIMIT']},
{q:'LEFT JOIN guilds con players. Tipea:',r:'SELECT guilds.name, players.nickname FROM guilds LEFT JOIN players ON guilds.id = players.guild_id',usa:['LEFT JOIN']},
{q:'Saca guilds sin players. Tipea:',r:'SELECT guilds.name FROM guilds LEFT JOIN players ON guilds.id = players.guild_id WHERE players.id IS NULL',usa:['LEFT JOIN','WHERE']},
{q:'LEFT JOIN y SUM score por player. Tipea:',r:'SELECT players.nickname, SUM(matches.score) FROM players LEFT JOIN matches ON players.id = matches.player_id GROUP BY players.nickname',usa:['LEFT JOIN','GROUP BY']},
{q:'LEFT JOIN y HAVING COUNT < 1. Tipea:',r:'SELECT players.nickname, COUNT(matches.id) FROM players LEFT JOIN matches ON players.id = matches.player_id GROUP BY players.nickname HAVING COUNT(matches.id) < 1',usa:['LEFT JOIN','GROUP BY','HAVING']},
{q:'BOSS: Saca players sin jugar, ordenados, con LEFT JOIN + WHERE IS NULL + ORDER BY. Tipea:',r:'SELECT players.nickname FROM players LEFT JOIN matches ON players.id = matches.player_id WHERE matches.player_id IS NULL ORDER BY players.nickname ASC',usa:['LEFT JOIN','WHERE','ORDER BY']}
]},
{id:'G3',tier:'GREMIO',unlock:15,titulo:'GREMIO 3 - Junta listas',historia:'Pega listas sin repetidos. 20 pasos.',pasos:[
{q:'Pega nickname de gods y champions UNION. Tipea:',r:'SELECT nickname FROM gods UNION SELECT nickname FROM champions',usa:['UNION']},
{q:'Pega nickname UNION ALL. Tipea:',r:'SELECT nickname FROM gods UNION ALL SELECT nickname FROM champions',usa:['UNION ALL']},
{q:'Pega nickname de players y gods UNION. Tipea:',r:'SELECT nickname FROM players UNION SELECT nickname FROM gods',usa:['UNION']},
{q:'Pega guild de players y warriors UNION. Tipea:',r:'SELECT guild FROM players UNION SELECT guild FROM warriors',usa:['UNION']},
{q:'Pega nickname UNION ORDER BY nickname. Tipea:',r:'SELECT nickname FROM gods UNION SELECT nickname FROM champions ORDER BY nickname ASC',usa:['UNION','ORDER BY']},
{q:'Pega nickname UNION LIMIT 5. Tipea:',r:'SELECT nickname FROM gods UNION SELECT nickname FROM champions LIMIT 5',usa:['UNION','LIMIT']},
{q:'Pega nickname de 3 tablas UNION. Tipea:',r:'SELECT nickname FROM gods UNION SELECT nickname FROM champions UNION SELECT nickname FROM players',usa:['UNION']},
{q:'Pega nickname donde level > 10 UNION. Tipea:',r:'SELECT nickname FROM players WHERE level > 10 UNION SELECT nickname FROM gods',usa:['UNION','WHERE']},
{q:'Pega nickname con alias UNION. Tipea:',r:'SELECT nickname AS nombre FROM gods UNION SELECT nickname AS nombre FROM champions',usa:['UNION','AS']},
{q:'INTERSECT: nickname en players y champions. Tipea:',r:'SELECT nickname FROM players INTERSECT SELECT nickname FROM champions',usa:['INTERSECT']},
{q:'EXCEPT: nickname en players pero no en champions. Tipea:',r:'SELECT nickname FROM players EXCEPT SELECT nickname FROM champions',usa:['EXCEPT']},
{q:'UNION con COUNT. Tipea:',r:'SELECT COUNT(*) FROM (SELECT nickname FROM gods UNION SELECT nickname FROM champions)',usa:['UNION','COUNT']},
{q:'Pega level de players y warriors UNION. Tipea:',r:'SELECT level FROM players UNION SELECT level FROM warriors',usa:['UNION']},
{q:'Pega nickname UNION con DISTINCT implicito. Tipea:',r:'SELECT DISTINCT nickname FROM gods UNION SELECT DISTINCT nickname FROM champions',usa:['UNION','DISTINCT']},
{q:"Pega nickname UNION ALL y filtra LIKE N%. Tipea:",r:"SELECT nickname FROM gods WHERE nickname LIKE 'N%' UNION ALL SELECT nickname FROM champions WHERE nickname LIKE 'N%'",usa:['UNION ALL','LIKE']},
{q:'Pega nickname de gods UNION y saca COUNT por nombre. Tipea:',r:'SELECT nickname, COUNT(*) FROM (SELECT nickname FROM gods UNION ALL SELECT nickname FROM champions) GROUP BY nickname',usa:['UNION ALL','GROUP BY']},
{q:'UNION de guilds ordenado DESC. Tipea:',r:'SELECT guild FROM players UNION SELECT guild FROM warriors ORDER BY guild DESC',usa:['UNION','ORDER BY']},
{q:'UNION de nickname y guild. Tipea:',r:'SELECT nickname FROM players UNION SELECT guild FROM warriors',usa:['UNION']},
{q:"Pega nickname UNION con WHERE IN. Tipea:",r:"SELECT nickname FROM gods WHERE nickname IN ('Nova','Rex') UNION SELECT nickname FROM champions WHERE nickname IN ('Nova','Rex')",usa:['UNION','IN']},
{q:'BOSS: Pega top 10 nickname de 3 tablas UNION + ORDER BY + LIMIT. Tipea:',r:'SELECT nickname FROM gods UNION SELECT nickname FROM champions UNION SELECT nickname FROM players ORDER BY nickname ASC LIMIT 10',usa:['UNION','ORDER BY','LIMIT']}
]},
{id:'G4',tier:'GREMIO',unlock:15,titulo:'GREMIO 4 - Maestro y aprendiz',historia:'Saca assassin y su mentor. 20 pasos.',pasos:[
{q:'Saca assassin y mentor de assassins. Tipea:',r:'SELECT a.nickname AS assassin, b.nickname AS mentor FROM assassins a JOIN assassins b ON a.mentor_id = b.id',usa:['AUTOJOIN']},
{q:'Saca assassin y mentor con LEFT JOIN. Tipea:',r:'SELECT a.nickname AS assassin, b.nickname AS mentor FROM assassins a LEFT JOIN assassins b ON a.mentor_id = b.id',usa:['AUTOJOIN','LEFT JOIN']},
{q:'Saca assassins sin mentor. Tipea:',r:'SELECT a.nickname AS assassin FROM assassins a LEFT JOIN assassins b ON a.mentor_id = b.id WHERE b.id IS NULL',usa:['AUTOJOIN','LEFT JOIN']},
{q:'Saca assassin, mentor y level del mentor. Tipea:',r:'SELECT a.nickname AS assassin, b.nickname AS mentor, b.level FROM assassins a JOIN assassins b ON a.mentor_id = b.id',usa:['AUTOJOIN']},
{q:'Saca assassin donde mentor level > 20. Tipea:',r:'SELECT a.nickname AS assassin, b.nickname AS mentor FROM assassins a JOIN assassins b ON a.mentor_id = b.id WHERE b.level > 20',usa:['AUTOJOIN','WHERE']},
{q:'Saca assassin ORDER BY assassin ASC. Tipea:',r:'SELECT a.nickname AS assassin, b.nickname AS mentor FROM assassins a JOIN assassins b ON a.mentor_id = b.id ORDER BY assassin ASC',usa:['AUTOJOIN','ORDER BY']},
{q:'Saca employees y manager de employees. Tipea:',r:'SELECT a.nickname AS employee, b.nickname AS manager FROM employees a JOIN employees b ON a.manager_id = b.id',usa:['AUTOJOIN']},
{q:'Saca players y su referido. Tipea:',r:'SELECT a.nickname AS player, b.nickname AS referido FROM players a JOIN players b ON a.referido_id = b.id',usa:['AUTOJOIN']},
{q:'Saca categorias y su padre. Tipea:',r:'SELECT a.name AS categoria, b.name AS padre FROM categories a JOIN categories b ON a.parent_id = b.id',usa:['AUTOJOIN']},
{q:'Saca assassin y mentor donde assassin level > mentor level. Tipea:',r:'SELECT a.nickname AS assassin, b.nickname AS mentor FROM assassins a JOIN assassins b ON a.mentor_id = b.id WHERE a.level > b.level',usa:['AUTOJOIN','WHERE']},
{q:'Saca assassin y mentor donde mismo guild. Tipea:',r:'SELECT a.nickname AS assassin, b.nickname AS mentor FROM assassins a JOIN assassins b ON a.mentor_id = b.id WHERE a.guild = b.guild',usa:['AUTOJOIN','WHERE']},
{q:'Saca COUNT de aprendices por mentor. Tipea:',r:'SELECT b.nickname AS mentor, COUNT(*) FROM assassins a JOIN assassins b ON a.mentor_id = b.id GROUP BY b.nickname',usa:['AUTOJOIN','GROUP BY']},
{q:'Saca mentor con mas de 2 aprendices HAVING. Tipea:',r:'SELECT b.nickname AS mentor, COUNT(*) FROM assassins a JOIN assassins b ON a.mentor_id = b.id GROUP BY b.nickname HAVING COUNT(*) > 2',usa:['AUTOJOIN','GROUP BY','HAVING']},
{q:'Saca assassin, mentor, guild del assassin. Tipea:',r:'SELECT a.nickname AS assassin, b.nickname AS mentor, a.guild FROM assassins a JOIN assassins b ON a.mentor_id = b.id',usa:['AUTOJOIN']},
{q:"Saca assassin donde mentor LIKE N%. Tipea:",r:"SELECT a.nickname AS assassin, b.nickname AS mentor FROM assassins a JOIN assassins b ON a.mentor_id = b.id WHERE b.nickname LIKE 'N%'",usa:['AUTOJOIN','LIKE']},
{q:'Saca assassin y mentor LIMIT 5. Tipea:',r:'SELECT a.nickname AS assassin, b.nickname AS mentor FROM assassins a JOIN assassins b ON a.mentor_id = b.id LIMIT 5',usa:['AUTOJOIN','LIMIT']},
{q:'Saca assassin, mentor y diferencia de level. Tipea:',r:'SELECT a.nickname AS assassin, b.nickname AS mentor, b.level - a.level AS diff FROM assassins a JOIN assassins b ON a.mentor_id = b.id',usa:['AUTOJOIN']},
{q:'Saca assassin sin mentor con LEFT JOIN + IS NULL. Tipea:',r:'SELECT a.nickname AS assassin FROM assassins a LEFT JOIN assassins b ON a.mentor_id = b.id WHERE b.id IS NULL ORDER BY a.nickname ASC',usa:['AUTOJOIN','LEFT JOIN','ORDER BY']},
{q:'Saca mentor, COUNT aprendices ORDER BY COUNT DESC. Tipea:',r:'SELECT b.nickname AS mentor, COUNT(*) AS total FROM assassins a JOIN assassins b ON a.mentor_id = b.id GROUP BY b.nickname ORDER BY total DESC',usa:['AUTOJOIN','GROUP BY','ORDER BY']},
{q:'BOSS: Saca mentor, COUNT aprendices con HAVING > 1 ORDER BY total DESC LIMIT 3. Tipea:',r:'SELECT b.nickname AS mentor, COUNT(*) AS total FROM assassins a JOIN assassins b ON a.mentor_id = b.id GROUP BY b.nickname HAVING COUNT(*) > 1 ORDER BY total DESC LIMIT 3',usa:['AUTOJOIN','GROUP BY','HAVING','ORDER BY','LIMIT']}
]},
{id:'G5',tier:'GREMIO',unlock:15,titulo:'GREMIO 5 - Cuenta tu ejercito',historia:'Cuenta warriors por guild. 20 pasos.',pasos:[
{q:'Cuenta warriors por guild GROUP BY. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild',usa:['GROUP BY']},
{q:'Cuenta players por guild GROUP BY. Tipea:',r:'SELECT guild, COUNT(*) FROM players GROUP BY guild',usa:['GROUP BY']},
{q:'Saca guild, AVG(power) de warriors GROUP BY guild. Tipea:',r:'SELECT guild, AVG(power) FROM warriors GROUP BY guild',usa:['GROUP BY','AVG']},
{q:'Saca guild, MAX(power) GROUP BY guild. Tipea:',r:'SELECT guild, MAX(power) FROM warriors GROUP BY guild',usa:['GROUP BY','MAX']},
{q:'Saca guild, MIN(power) GROUP BY guild. Tipea:',r:'SELECT guild, MIN(power) FROM warriors GROUP BY guild',usa:['GROUP BY','MIN']},
{q:'Saca guild, SUM(power) GROUP BY guild. Tipea:',r:'SELECT guild, SUM(power) FROM warriors GROUP BY guild',usa:['GROUP BY','SUM']},
{q:'Saca guild, COUNT(*) donde power > 50 GROUP BY guild. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors WHERE power > 50 GROUP BY guild',usa:['WHERE','GROUP BY']},
{q:'Saca guild, COUNT(*) GROUP BY guild HAVING COUNT(*) > 2. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild HAVING COUNT(*) > 2',usa:['GROUP BY','HAVING']},
{q:'Saca guild, COUNT(*) GROUP BY guild ORDER BY COUNT(*) DESC. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild ORDER BY COUNT(*) DESC',usa:['GROUP BY','ORDER BY']},
{q:'Saca guild, COUNT(*) GROUP BY guild ORDER BY COUNT(*) DESC LIMIT 3. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild ORDER BY COUNT(*) DESC LIMIT 3',usa:['GROUP BY','ORDER BY','LIMIT']},
{q:'Saca guild, AVG(level) de players GROUP BY guild. Tipea:',r:'SELECT guild, AVG(level) FROM players GROUP BY guild',usa:['GROUP BY','AVG']},
{q:'Saca guild, COUNT(*) AS total GROUP BY guild. Tipea:',r:'SELECT guild AS gremio, COUNT(*) AS total FROM warriors GROUP BY guild',usa:['GROUP BY','AS']},
{q:'Saca level, COUNT(*) de players GROUP BY level. Tipea:',r:'SELECT level, COUNT(*) FROM players GROUP BY level',usa:['GROUP BY']},
{q:'Saca guild, level, COUNT(*) GROUP BY guild, level. Tipea:',r:'SELECT guild, level, COUNT(*) FROM players GROUP BY guild, level',usa:['GROUP BY']},
{q:"Saca guild, COUNT(*) donde nickname LIKE 'N%' GROUP BY guild. Tipea:",r:"SELECT guild, COUNT(*) FROM players WHERE nickname LIKE 'N%' GROUP BY guild",usa:['GROUP BY','LIKE']},
{q:'Saca guild, SUM(score) de matches GROUP BY guild. Tipea:',r:'SELECT players.guild, SUM(matches.score) FROM players INNER JOIN matches ON players.id = matches.player_id GROUP BY players.guild',usa:['INNER JOIN','GROUP BY']},
{q:'Saca guild, COUNT(DISTINCT nickname) GROUP BY guild. Tipea:',r:'SELECT guild, COUNT(DISTINCT nickname) FROM players GROUP BY guild',usa:['GROUP BY','DISTINCT']},
{q:'Saca guild, AVG(power) HAVING AVG(power) > 60. Tipea:',r:'SELECT guild, AVG(power) FROM warriors GROUP BY guild HAVING AVG(power) > 60',usa:['GROUP BY','HAVING','AVG']},
{q:'Saca guild, SUM(power) HAVING SUM(power) > 500. Tipea:',r:'SELECT guild, SUM(power) FROM warriors GROUP BY guild HAVING SUM(power) > 500',usa:['GROUP BY','HAVING','SUM']},
{q:'BOSS: Saca guild, COUNT(*), AVG(power) donde power > 50 GROUP BY guild HAVING COUNT(*) > 1 ORDER BY AVG(power) DESC. Tipea:',r:'SELECT guild, COUNT(*), AVG(power) FROM warriors WHERE power > 50 GROUP BY guild HAVING COUNT(*) > 1 ORDER BY AVG(power) DESC',usa:['WHERE','GROUP BY','HAVING','ORDER BY']}
]},
{id:'J1',tier:'JEFE FINAL',unlock:18,titulo:'JEFE FINAL 1 - Ranking',historia:'Ranking de gremios. 20 pasos.',pasos:[
{q:'Saca guild con mas de 2 warriors, ordenado DESC. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild HAVING COUNT(*) > 2 ORDER BY COUNT(*) DESC',usa:['GROUP BY','HAVING','ORDER BY']},
{q:'Saca guild, COUNT(*) GROUP BY guild HAVING COUNT(*) > 1. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild HAVING COUNT(*) > 1',usa:['GROUP BY','HAVING']},
{q:'Saca guild, COUNT(*) GROUP BY guild HAVING COUNT(*) > 5. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild HAVING COUNT(*) > 5',usa:['GROUP BY','HAVING']},
{q:'Saca guild, AVG(power) GROUP BY guild HAVING AVG(power) > 60. Tipea:',r:'SELECT guild, AVG(power) FROM warriors GROUP BY guild HAVING AVG(power) > 60',usa:['GROUP BY','HAVING','AVG']},
{q:'Saca guild, SUM(power) GROUP BY guild HAVING SUM(power) > 500. Tipea:',r:'SELECT guild, SUM(power) FROM warriors GROUP BY guild HAVING SUM(power) > 500',usa:['GROUP BY','HAVING','SUM']},
{q:'Saca guild, MAX(power) GROUP BY guild HAVING MAX(power) > 100. Tipea:',r:'SELECT guild, MAX(power) FROM warriors GROUP BY guild HAVING MAX(power) > 100',usa:['GROUP BY','HAVING','MAX']},
{q:'Saca guild, COUNT(*) donde power > 50 GROUP BY guild HAVING COUNT(*) > 1. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors WHERE power > 50 GROUP BY guild HAVING COUNT(*) > 1',usa:['WHERE','GROUP BY','HAVING']},
{q:'Saca guild, COUNT(*) GROUP BY guild ORDER BY COUNT(*) ASC. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild ORDER BY COUNT(*) ASC',usa:['GROUP BY','ORDER BY']},
{q:'Saca guild, COUNT(*) GROUP BY guild ORDER BY COUNT(*) DESC LIMIT 3. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild ORDER BY COUNT(*) DESC LIMIT 3',usa:['GROUP BY','ORDER BY','LIMIT']},
{q:'Saca guild, COUNT(*) AS total GROUP BY guild HAVING total > 2. Tipea:',r:'SELECT guild, COUNT(*) AS total FROM warriors GROUP BY guild HAVING total > 2',usa:['GROUP BY','HAVING']},
{q:'Saca guild, COUNT(DISTINCT nickname) GROUP BY guild HAVING COUNT(DISTINCT nickname) > 2. Tipea:',r:'SELECT guild, COUNT(DISTINCT nickname) FROM warriors GROUP BY guild HAVING COUNT(DISTINCT nickname) > 2',usa:['GROUP BY','HAVING','DISTINCT']},
{q:'Saca guild, AVG(power) GROUP BY guild ORDER BY AVG(power) DESC. Tipea:',r:'SELECT guild, AVG(power) FROM warriors GROUP BY guild ORDER BY AVG(power) DESC',usa:['GROUP BY','ORDER BY','AVG']},
{q:'Saca guild, SUM(power) GROUP BY guild ORDER BY SUM(power) DESC. Tipea:',r:'SELECT guild, SUM(power) FROM warriors GROUP BY guild ORDER BY SUM(power) DESC',usa:['GROUP BY','ORDER BY','SUM']},
{q:"Saca guild, COUNT(*) donde guild IN ('Nova','Rex') GROUP BY guild HAVING COUNT(*) > 1. Tipea:",r:"SELECT guild, COUNT(*) FROM warriors WHERE guild IN ('Nova', 'Rex') GROUP BY guild HAVING COUNT(*) > 1",usa:['WHERE','GROUP BY','HAVING','IN']},
{q:'Saca guild, COUNT(*) donde level BETWEEN 10 AND 20 GROUP BY guild HAVING COUNT(*) > 1. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors WHERE level BETWEEN 10 AND 20 GROUP BY guild HAVING COUNT(*) > 1',usa:['WHERE','GROUP BY','HAVING','BETWEEN']},
{q:'Saca guild, COUNT(*) GROUP BY guild HAVING COUNT(*) BETWEEN 2 AND 10. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild HAVING COUNT(*) BETWEEN 2 AND 10',usa:['GROUP BY','HAVING','BETWEEN']},
{q:'Saca guild, COUNT(*) GROUP BY guild HAVING COUNT(*) > 2 AND AVG(power) > 50. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild HAVING COUNT(*) > 2 AND AVG(power) > 50',usa:['GROUP BY','HAVING']},
{q:'Saca guild, COUNT(*) de warriors con JOIN a guilds GROUP BY. Tipea:',r:'SELECT guilds.name, COUNT(*) FROM warriors INNER JOIN guilds ON warriors.guild_id = guilds.id GROUP BY guilds.name HAVING COUNT(*) > 2',usa:['INNER JOIN','GROUP BY','HAVING']},
{q:'Saca guild, COUNT(*) GROUP BY guild HAVING COUNT(*) > 2 ORDER BY COUNT(*) DESC, guild ASC. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild HAVING COUNT(*) > 2 ORDER BY COUNT(*) DESC, guild ASC',usa:['GROUP BY','HAVING','ORDER BY']},
{q:'BOSS: Saca guild, COUNT(*), AVG(power) donde power > 50 GROUP BY guild HAVING COUNT(*) > 1 ORDER BY AVG(power) DESC LIMIT 3. Tipea:',r:'SELECT guild, COUNT(*), AVG(power) FROM warriors WHERE power > 50 GROUP BY guild HAVING COUNT(*) > 1 ORDER BY AVG(power) DESC LIMIT 3',usa:['WHERE','GROUP BY','HAVING','ORDER BY','LIMIT']}
]},
{id:'J2',tier:'JEFE FINAL',unlock:18,titulo:'JEFE FINAL 2 - Proyecto indie',historia:'Reporte completo. 20 pasos.',pasos:[
{q:'Saca guild, COUNT(*) de warriors con power > 50, solo guilds con mas de 1, ordenado DESC. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors WHERE power > 50 GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC',usa:['WHERE','GROUP BY','HAVING','ORDER BY']},
{q:'Saca guild, COUNT(*) donde power > 100 GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors WHERE power > 100 GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC',usa:['WHERE','GROUP BY','HAVING','ORDER BY']},
{q:'Saca guild, AVG(power) donde power > 50 GROUP BY guild HAVING AVG(power) > 60 ORDER BY AVG(power) DESC. Tipea:',r:'SELECT guild, AVG(power) FROM warriors WHERE power > 50 GROUP BY guild HAVING AVG(power) > 60 ORDER BY AVG(power) DESC',usa:['WHERE','GROUP BY','HAVING','ORDER BY','AVG']},
{q:'Saca guild, SUM(power) donde power > 50 GROUP BY guild HAVING SUM(power) > 200 ORDER BY SUM(power) DESC. Tipea:',r:'SELECT guild, SUM(power) FROM warriors WHERE power > 50 GROUP BY guild HAVING SUM(power) > 200 ORDER BY SUM(power) DESC',usa:['WHERE','GROUP BY','HAVING','ORDER BY','SUM']},
{q:'Saca guild, COUNT(*) donde level > 10 GROUP BY guild HAVING COUNT(*) > 2 ORDER BY COUNT(*) DESC. Tipea:',r:'SELECT guild, COUNT(*) FROM players WHERE level > 10 GROUP BY guild HAVING COUNT(*) > 2 ORDER BY COUNT(*) DESC',usa:['WHERE','GROUP BY','HAVING','ORDER BY']},
{q:"Saca guild, COUNT(*) donde nickname LIKE 'N%' GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC. Tipea:",r:"SELECT guild, COUNT(*) FROM players WHERE nickname LIKE 'N%' GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC",usa:['WHERE','GROUP BY','HAVING','ORDER BY','LIKE']},
{q:"Saca guild, COUNT(*) donde guild IN ('Nova','Rex') GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC. Tipea:",r:"SELECT guild, COUNT(*) FROM warriors WHERE guild IN ('Nova', 'Rex') GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC",usa:['WHERE','GROUP BY','HAVING','ORDER BY','IN']},
{q:'Saca guild, COUNT(*) donde power BETWEEN 50 AND 100 GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors WHERE power BETWEEN 50 AND 100 GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC',usa:['WHERE','GROUP BY','HAVING','ORDER BY','BETWEEN']},
{q:'Saca guild, COUNT(*) GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) ASC LIMIT 5. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) ASC LIMIT 5',usa:['GROUP BY','HAVING','ORDER BY','LIMIT']},
{q:'Saca guild, COUNT(*) AS total GROUP BY guild HAVING total > 2 ORDER BY total DESC. Tipea:',r:'SELECT guild, COUNT(*) AS total FROM warriors GROUP BY guild HAVING total > 2 ORDER BY total DESC',usa:['GROUP BY','HAVING','ORDER BY','AS']},
{q:'Saca guild, AVG(power) AS prom GROUP BY guild HAVING prom > 60 ORDER BY prom DESC. Tipea:',r:'SELECT guild, AVG(power) AS prom FROM warriors GROUP BY guild HAVING prom > 60 ORDER BY prom DESC',usa:['GROUP BY','HAVING','ORDER BY','AS','AVG']},
{q:'Saca guild, COUNT(*) con JOIN players-matches GROUP BY guild HAVING COUNT(*) > 5 ORDER BY COUNT(*) DESC. Tipea:',r:'SELECT players.guild, COUNT(*) FROM players INNER JOIN matches ON players.id = matches.player_id GROUP BY players.guild HAVING COUNT(*) > 5 ORDER BY COUNT(*) DESC',usa:['INNER JOIN','GROUP BY','HAVING','ORDER BY']},
{q:'Saca guild, SUM(score) con JOIN GROUP BY guild HAVING SUM(score) > 500 ORDER BY SUM(score) DESC. Tipea:',r:'SELECT players.guild, SUM(matches.score) FROM players INNER JOIN matches ON players.id = matches.player_id GROUP BY players.guild HAVING SUM(matches.score) > 500 ORDER BY SUM(matches.score) DESC',usa:['INNER JOIN','GROUP BY','HAVING','ORDER BY']},
{q:'Saca guild, COUNT(*) donde power > 50 AND level > 10 GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors WHERE power > 50 AND level > 10 GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC',usa:['WHERE','GROUP BY','HAVING','ORDER BY']},
{q:'Saca guild, COUNT(*) GROUP BY guild HAVING COUNT(*) > 1 AND AVG(power) > 50 ORDER BY COUNT(*) DESC. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild HAVING COUNT(*) > 1 AND AVG(power) > 50 ORDER BY COUNT(*) DESC',usa:['GROUP BY','HAVING','ORDER BY']},
{q:'Saca guild, COUNT(*) GROUP BY guild, level HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC. Tipea:',r:'SELECT guild, level, COUNT(*) FROM warriors GROUP BY guild, level HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC',usa:['GROUP BY','HAVING','ORDER BY']},
{q:'Saca DISTINCT guild, COUNT(*) GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC. Tipea:',r:'SELECT DISTINCT guild, COUNT(*) FROM warriors GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC',usa:['DISTINCT','GROUP BY','HAVING','ORDER BY']},
{q:'Saca guild, COUNT(*) donde power > 50 GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC LIMIT 3. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors WHERE power > 50 GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC LIMIT 3',usa:['WHERE','GROUP BY','HAVING','ORDER BY','LIMIT']},
{q:'Saca guild, COUNT(*), AVG(power) GROUP BY guild HAVING COUNT(*) > 1 ORDER BY AVG(power) DESC. Tipea:',r:'SELECT guild, COUNT(*), AVG(power) FROM warriors GROUP BY guild HAVING COUNT(*) > 1 ORDER BY AVG(power) DESC',usa:['GROUP BY','HAVING','ORDER BY','AVG']},
{q:'BOSS FINAL: Saca guild, COUNT(*), SUM(power), AVG(power) donde power > 50 GROUP BY guild HAVING COUNT(*) > 1 AND AVG(power) > 60 ORDER BY SUM(power) DESC LIMIT 3. Tipea:',r:'SELECT guild, COUNT(*), SUM(power), AVG(power) FROM warriors WHERE power > 50 GROUP BY guild HAVING COUNT(*) > 1 AND AVG(power) > 60 ORDER BY SUM(power) DESC LIMIT 3',usa:['WHERE','GROUP BY','HAVING','ORDER BY','SUM','AVG']}
]},
{id:'J3',tier:'JEFE FINAL',unlock:18,titulo:'JEFE FINAL 3 - Boss de Bosses',historia:'Top sin repetidos, ordenados. 20 pasos.',pasos:[
{q:'Saca DISTINCT guild de warriors ordenado por guild ASC. Tipea:',r:'SELECT DISTINCT guild FROM warriors ORDER BY guild ASC',usa:['DISTINCT','ORDER BY']},
{q:'Saca DISTINCT guild de warriors ordenado DESC. Tipea:',r:'SELECT DISTINCT guild FROM warriors ORDER BY guild DESC',usa:['DISTINCT','ORDER BY']},
{q:'Saca DISTINCT nickname de players. Tipea:',r:'SELECT DISTINCT nickname FROM players',usa:['DISTINCT']},
{q:'Saca DISTINCT guild de players. Tipea:',r:'SELECT DISTINCT guild FROM players',usa:['DISTINCT']},
{q:'Saca DISTINCT level de players ORDER BY level ASC. Tipea:',r:'SELECT DISTINCT level FROM players ORDER BY level ASC',usa:['DISTINCT','ORDER BY']},
{q:'Saca DISTINCT guild donde power > 50. Tipea:',r:'SELECT DISTINCT guild FROM warriors WHERE power > 50',usa:['DISTINCT','WHERE']},
{q:"Saca DISTINCT guild donde nickname LIKE 'N%'. Tipea:",r:"SELECT DISTINCT guild FROM players WHERE nickname LIKE 'N%'",usa:['DISTINCT','LIKE']},
{q:'Saca DISTINCT guild, level de warriors. Tipea:',r:'SELECT DISTINCT guild, level FROM warriors',usa:['DISTINCT']},
{q:'Saca DISTINCT guild ORDER BY guild ASC LIMIT 5. Tipea:',r:'SELECT DISTINCT guild FROM warriors ORDER BY guild ASC LIMIT 5',usa:['DISTINCT','ORDER BY','LIMIT']},
{q:'Saca COUNT(DISTINCT guild) de warriors. Tipea:',r:'SELECT COUNT(DISTINCT guild) FROM warriors',usa:['COUNT','DISTINCT']},
{q:'Saca COUNT(DISTINCT nickname) de players. Tipea:',r:'SELECT COUNT(DISTINCT nickname) FROM players',usa:['COUNT','DISTINCT']},
{q:'Saca DISTINCT guild con JOIN players-matches. Tipea:',r:'SELECT DISTINCT players.guild FROM players INNER JOIN matches ON players.id = matches.player_id',usa:['DISTINCT','INNER JOIN']},
{q:'Saca DISTINCT guild donde level BETWEEN 10 AND 20 ORDER BY guild ASC. Tipea:',r:'SELECT DISTINCT guild FROM players WHERE level BETWEEN 10 AND 20 ORDER BY guild ASC',usa:['DISTINCT','BETWEEN','ORDER BY']},
{q:"Saca DISTINCT guild donde guild IN ('Nova','Rex') ORDER BY guild ASC. Tipea:",r:"SELECT DISTINCT guild FROM warriors WHERE guild IN ('Nova', 'Rex') ORDER BY guild ASC",usa:['DISTINCT','IN','ORDER BY']},
{q:'Saca DISTINCT nickname AS alias ORDER BY alias ASC. Tipea:',r:'SELECT DISTINCT nickname AS alias FROM players ORDER BY alias ASC',usa:['DISTINCT','AS','ORDER BY']},
{q:'Saca DISTINCT guild, COUNT(*) GROUP BY guild. Tipea:',r:'SELECT DISTINCT guild, COUNT(*) FROM warriors GROUP BY guild',usa:['DISTINCT','GROUP BY']},
{q:'Saca DISTINCT guild GROUP BY guild HAVING COUNT(*) > 1 ORDER BY guild ASC. Tipea:',r:'SELECT DISTINCT guild FROM warriors GROUP BY guild HAVING COUNT(*) > 1 ORDER BY guild ASC',usa:['DISTINCT','GROUP BY','HAVING','ORDER BY']},
{q:'Saca DISTINCT guild UNION DISTINCT guild. Tipea:',r:'SELECT DISTINCT guild FROM players UNION SELECT DISTINCT guild FROM warriors',usa:['DISTINCT','UNION']},
{q:'Saca DISTINCT guild ORDER BY guild ASC, COUNT(*) DESC. Tipea:',r:'SELECT DISTINCT guild FROM warriors ORDER BY guild ASC',usa:['DISTINCT','ORDER BY']},
{q:'BOSS FINAL: Saca DISTINCT guild de warriors donde power > 50 ORDER BY guild ASC LIMIT 10. Tipea:',r:'SELECT DISTINCT guild FROM warriors WHERE power > 50 ORDER BY guild ASC LIMIT 10',usa:['DISTINCT','WHERE','ORDER BY','LIMIT']}]},
];
var misionPaso = 0, misionScore = 0;
function mostrarMisionBox(){var mb=el('misionBox'); if(!mb) return; mb.style.display='block';var hechas=misionesHechas.length;if(nivelesCompletados<10){mb.innerHTML='🎯 MISIONES 🔒 - Se desbloquean en Nivel 10. Llevas '+nivelesCompletados+'/10 niveles. Misiones: '+hechas+'/13';}else if(nivelesCompletados<15){mb.innerHTML='🎯 MISIONES - RECLUTA DESBLOQUEADO ✅ (5/5) - GREMIO en Nivel 15 - Misiones: '+hechas+'/13';}else if(nivelesCompletados<18){mb.innerHTML='🎯 MISIONES - RECLUTA + GREMIO DESBLOQUEADOS ✅ - JEFE FINAL en Nivel 18 - Misiones: '+hechas+'/13';}else{mb.innerHTML='🎯 MISIONES - TODO DESBLOQUEADO 🔥 - Misiones: '+hechas+'/13';}}
function abrirMisiones(){if(examenActivo||misionActiva||diariaActiva) return alert('Termina lo que estas haciendo primero.');var html='<div style="text-align:left;line-height:1.8">';MISIONES.forEach(function(m,i){var desbloq=nivelesCompletados>=m.unlock;var hecha=misionesHechas.includes(m.id);html+='<div style="border:1px solid '+(hecha?'#00ff9d':desbloq?'#ffe600':'#333')+';padding:10px;margin:8px 0;background:#000"><b>'+(hecha?'✅ ':desbloq?'▶ ':'🔒 ')+m.titulo+' - 20 PASOS</b><br><span style="color:#ccc;font-size:12px">'+m.historia+'</span><br><button class="btnMision" '+(desbloq?'onclick="iniciarMision('+i+')"':'disabled')+'>'+(hecha?'REPETIR':'JUGAR')+' - '+(desbloq?'DESBLOQUEADO':'NIVEL '+m.unlock)+'</button></div>';});html+='<button class="btn" onclick="siguiente()">VOLVER A NIVELES</button></div>';el('tema').textContent='🎯 MISIONES - '+misionesHechas.length+'/13';el('pregunta').innerHTML='Elige tu mision. Son casos de vida real, tipo entrevista, pero con skin de juego. Cada una tiene 20 pasos.';el('opciones').innerHTML=html;el('msg').textContent='';}
function mostrarPasoMision(){
  var m=MISIONES[misionIdx];
  var paso=m.pasos[misionPaso];
  el('tema').textContent='🎯 MISION '+m.tier+' - '+m.titulo+' - PASO '+(misionPaso+1)+'/20 - Aciertos: '+misionScore;
  el('pregunta').innerHTML=m.historia+'<br><br><b>PASO '+(misionPaso+1)+'/20:</b><br>'+paso.q;
  el('esquemaBox').style.display='block';
  resp=paso.r; respReal=paso.r; modo='type';
  window._lastOpts=null; renderOpciones(false);
  el('btnSiguiente').disabled=true; el('btnSiguiente').textContent='SIGUIENTE ➜ 🔒';
  el('msg').innerHTML='';
}
function iniciarMision(i){var m=MISIONES[i];if(nivelesCompletados<m.unlock) return alert('🔒 Necesitas Nivel '+m.unlock+'. Llevas '+nivelesCompletados+'.');misionActiva=true; misionIdx=i; misionActual=m;misionPaso=0; misionScore=0; respondido=false;mostrarPasoMision();}
function checarMision(val){
  if(respondido) return;
  var ok = norm(val || '') === norm(respReal);
  respondido = true;
  if(ok){
    misionScore++;
    el('msg').innerHTML = '<span class="good">✅ PASO ' + (misionPaso+1) + '/20 BIEN! Aciertos: ' + misionScore + '/20</span>';
    sonidoGamer('mario');
  } else {
    el('msg').innerHTML = '<span class="bad">❌ NO JALO en paso ' + (misionPaso+1) + ' - Correcta era:<br><code>' + respReal + '</code></span>';
    sonidoGamer('mal');
  }
  el('btnSiguiente').disabled = false;
  el('btnSiguiente').textContent = 'SIGUIENTE PASO ➜';
}
function siguientePasoMision(){
  if(!misionActiva) return;
  misionPaso++;
  respondido = false;
  if(misionPaso >= 20){
    misionActiva = false;
    var m = MISIONES[misionIdx];
    if(misionScore >= 15){
      xp += 30;
      racha++;
      if(!misionesHechas.includes(m.id)) misionesHechas.push(m.id);
      el('msg').innerHTML = '<span class="good">✅ MISION COMPLETADA! ' + misionScore + '/20 - +30 XP - ' + m.titulo + '</span>';
      sonidoGamer('mario');
    } else {
      racha = 0;
      el('msg').innerHTML = '<span class="bad">❌ MISION NO PASADA - Sacaste ' + misionScore + '/20, necesitas 15/20. Intenta de nuevo.</span>';
      sonidoGamer('mal');
    }
    el('btnSiguiente').disabled = false;
    el('btnSiguiente').textContent = 'SIGUIENTE MISION ➜';
    guardar();
    return;
  }
  mostrarPasoMision();
}

// ===== PARTE 3/4 - BURBUJA, DIARIA, EXAMEN, PASOS =====
function dedupe(id){
  var t = document.querySelectorAll('#' + id);
  for(var i = 1; i < t.length; i++) t[i].remove();
}
function getHechos(){
  var h = ORDEN_NIVELES.filter(function(n){ return nivelesHechos.includes(n) });
  return h.length ? h : ['intro','distinct','where'];
}
const TIERS = [
  [30, 'tier-7'],
  [20, 'tier-6'],
  [15, 'tier-5'],
  [10, 'tier-4'],
  [7,  'tier-3'],
  [3,  'tier-2'],
  [0,  'tier-1']
];
function actualizarBurbujaRacha(){
  dedupe('burbujaRacha');
  const b = el('burbujaRacha'), n = el('numRacha');
  if(!b || !n) return;
  n.textContent = racha;
  b.className = (TIERS.find(([min]) => racha >= min) || TIERS.at(-1))[1];
}
function construirPrestigioDinamico(){
  var bloque = getHechos().slice(-5), pasos = [];
  bloque.forEach(function(nivel){
    (PASOS_POR_NIVEL[nivel] || []).slice(0,3).forEach(function(p){
      pasos.push({ q: '[' + NIV_TIT[nivel] + '] ' + p.q, r: p.r });
    });
  });
  for(var i = 0; pasos.length < 15 && pasos.length; i++)
    pasos.push({ q: 'REPASO - ' + pasos[i % pasos.length].q, r: pasos[i % pasos.length].r });
  PRESTIGIO_DINAMICO = pasos.slice(0,15).map(function(p, idx){
    p.q = 'PASO ' + (idx+1) + '/15 - ' + p.q; return p;
  });
  return PRESTIGIO_DINAMICO;
}
function construirDiaria(){
  var hechos = getHechos(), d = new Date();
  var seed = d.getDate() + d.getMonth()*31 + d.getFullYear()*372, pasos = [];
  for(var i = 0; i < 7; i++){
    var nivel = hechos[i % hechos.length];
    var arr = PASOS_POR_NIVEL[nivel] || PASOS_POR_NIVEL['intro'];
    var p = arr[(seed + i) % arr.length];
    pasos.push({ q: (i == 6 ? 'PASO 7/7 - MINI JEFE 🔥 - ' : 'PASO ' + (i+1) + '/7 - [' + NIV_TIT[nivel] + '] ') + p.q, r: p.r, nivel: nivel });
  }
  return pasos;
}
let diariaEsReRoll = false;
let diariaReRolls = parseInt(localStorage.getItem('diaria_rerolls') || '0');
let diariaReRollFecha = localStorage.getItem('diaria_rerolls_fecha') || '';
function resetReRollsSiEsNuevoDia(){
  let hoy = hoyStr();
  if(diariaReRollFecha !== hoy){
    diariaReRolls = 0;
    diariaReRollFecha = hoy;
    localStorage.setItem('diaria_rerolls', '0');
    localStorage.setItem('diaria_rerolls_fecha', hoy);
  }
}
function hacerReRollDiaria(){
  resetReRollsSiEsNuevoDia();
  if(examenActivo || misionActiva || diariaActiva) return alert('Termina lo que estas haciendo primero.');
  if(diariaReRolls >= 2) return alert('❌ Ya usaste tus 2 re-rolls de hoy. Vuelve mañana.');
  if(xp < 50) return alert('😢 Te faltan XP. Tienes ' + xp + ' y el re-roll cuesta 50 XP.');
  xp -= 50;
  diariaReRolls++;
  localStorage.setItem('diaria_rerolls', String(diariaReRolls));
  localStorage.setItem('diaria_rerolls_fecha', hoyStr());
  guardar();
  alert('🔄 Re-roll ' + diariaReRolls + '/2 usado. -50 XP. ¡Nueva diaria con preguntas nuevas!');
  iniciarDiaria(true);
}
function iniciarDiaria(esReRoll){
  resetReRollsSiEsNuevoDia();
  if(examenActivo || misionActiva || diariaActiva) return alert('Termina lo que estas haciendo primero.');
  if(!esReRoll && diariaHechaHoy()){
    el('diariaBox').style.display = 'block';
    el('diariaBox').innerHTML = '📅 DIARIA COMPLETADA HOY<br>Re-rolls usados: ' + diariaReRolls + '/2<br><br>' +
      (diariaReRolls < 2 ? '<button onclick="hacerReRollDiaria()">🔄 OTRA DIARIA POR 50 XP (' + (2 - diariaReRolls) + ' restantes)</button>' : '❌ Ya usaste tus 2 re-rolls. Vuelve mañana.');
    return;
  }
  diariaEsReRoll = !!esReRoll;
  diariaActiva = true;
  diariaIdx = 0;
  diariaScore = 0;
  diariaPreguntas = construirDiaria();
  el('btnPista').disabled = true;
  el('btnPista').textContent = '🚫 SIN PISTA EN DIARIA';
  alert('🎯 MISIÓN DIARIA' + (diariaEsReRoll ? ' - RE-ROLL ' + diariaReRolls + '/2' : ' - MINI PROYECTO') + '\n\n7 pasos con solo tus niveles guardados: ' + nivelesHechos.join(', ') + '\nNecesitas 5/7 para pasar +50 XP.\nEres el admin del torneo, arma la lista paso a paso.');
  siguienteDiaria();
}
function siguienteDiaria(){
  if(diariaIdx >= diariaTotal){ terminarDiaria(); return; }
  respondido = false;
  el('msg').textContent = '';
  el('ayudaBox').style.display = 'none';
  el('btnSiguiente').disabled = true;
  el('btnSiguiente').textContent = 'SIGUIENTE ➜ 🔒';
  var cur = diariaPreguntas[diariaIdx];
  el('tema').textContent = '🎯 MISIÓN DIARIA ' + (diariaIdx+1) + '/7 - Score: ' + diariaScore + (diariaEsReRoll ? ' - RE-ROLL' : '');
  el('contador').textContent = 'DIARIA - Paso ' + (diariaIdx+1) + ' / 7';
  el('barra').style.width = (diariaIdx / diariaTotal * 100) + '%';
  el('esquemaBox').style.display = 'block';
  resp = cur.r; respReal = cur.r; modo = 'type'; window._lastOpts = null;
  el('pregunta').innerHTML = cur.q;
  el('ayuda').textContent = '';
  renderOpciones(false);
}
function checarDiaria(val){
  if(respondido) return;
  const ok = norm(val || '') === norm(respReal);
  respondido = true;
  if(ok) diariaScore++;
  el('msg').innerHTML = ok
    ? `<span class="good">✅ CORRECTA - Llevas ${diariaScore}/${diariaIdx+1}</span>`
    : `<span class="bad">❌ INCORRECTA - Correcta era:<br><code>${respReal}</code></span>`;
  el('btnSiguiente').disabled = false;
  el('btnSiguiente').textContent = 'SIGUIENTE DIARIA ➜';
  if(ok) sonidoGamer('bien'); else sonidoGamer('mal');
}
function terminarDiaria(){
  diariaActiva = false;
  var paso = diariaScore >= diariaNecesario;
  el('tema').textContent = '🎯 MISIÓN DIARIA TERMINADA';
  el('pregunta').innerHTML = paso ? '🎉 ¡MISIÓN DIARIA COMPLETADA! 🎉<br>Score: ' + diariaScore + '/7 - +50 XP' : '😢 NO PASASTE LA DIARIA<br>Score: ' + diariaScore + '/7 - Necesitabas 5/7';
  el('opciones').innerHTML = '<div style="text-align:center;padding:14px;color:#fff">' + (paso ? '¡Calentamiento listo! Ahora dale a tu nivel.' : 'Mañana tienes otra, no pierdes progreso.') + '</div>';
  el('btnSiguiente').disabled = true;
  el('btnSiguiente').textContent = 'SIGUIENTE ➜ 🔒';
  el('btnPista').disabled = false;
  el('btnPista').textContent = '💡 VER PISTA';
  el('contador').textContent = 'Diaria terminada';
  el('barra').style.width = '100%';
  if(!diariaEsReRoll){ lsSet('diariaFecha_sqljourney', hoyStr()); }
  if(paso){
    xp += 50;
    if(!diariaEsReRoll){ stats.diariaHechas = (stats.diariaHechas || 0) + 1; }
    alert('🎉 ¡MISIÓN DIARIA COMPLETADA! +50 XP' + (diariaEsReRoll ? ' (Re-roll, no cuenta en tu contador de diarias)' : ''));
  } else {
    alert('😢 No pasaste la diaria de hoy. Mañana tienes otra.');
  }
  if(!diariaEsReRoll){
    el('diariaBox').style.display = 'block';
    el('diariaBox').innerHTML = '📅 DIARIA COMPLETADA HOY<br>Re-rolls usados: ' + diariaReRolls + '/2<br><br>' +
      (diariaReRolls < 2 ? '<button onclick="hacerReRollDiaria()">🔄 OTRA DIARIA POR 50 XP (' + (2 - diariaReRolls) + ' restantes)</button>' : '❌ Ya usaste tus 2 re-rolls. Vuelve mañana.');
  }
  diariaEsReRoll = false;
  guardar();
  actualizarBurbujaRacha();
}
var PRESTIGIO_DINAMICO = [];
function iniciarExamen(){
  if(examenActivo){ siguienteExamen(); return; }
  if(diariaActiva) return alert('Termina tu misión diaria primero.');
  var deber = Math.floor(nivelesCompletados / 3);
  var esPrest = (nivelesCompletados > 0 && nivelesCompletados % 5 == 0);
  var yaHecho = esPrest ? (examenesPasados > deber) : (examenesPasados >= deber);
  if(nivelesCompletados < 3 || yaHecho){
    alert(nivelesCompletados < 3 ? '📝 Necesitas 3 niveles. Llevas ' + nivelesCompletados + '/3.' : '🔒 Ya hiciste el examen de este bloque. Completa hasta ' + ((examenesPasados + 1) * 3) + ' niveles.');
    return;
  }
  examenEsPrestigio = (nivelesCompletados % 5 == 0);
  examenTotal = examenEsPrestigio ? 15 : 10;
  examenNecesario = examenEsPrestigio ? 11 : 7;
  examenActivo = true; examenIdx = 0; examenScore = 0; examenPreguntas = [];
  if(examenEsPrestigio){
    var pasos = construirPrestigioDinamico();
    for(var i = 0; i < pasos.length; i++) examenPreguntas.push({ n:'prestigio_dinamico', id:i });
  } else {
    var todos = Object.keys(NIV_TIT);
    var pool = todos.filter(t => nivelesHechos.includes(t));
    if(!pool.length) pool = ['intro','distinct','where'];
    for(var i = 0; i < examenTotal; i++) examenPreguntas.push({ n: pool[Math.floor(Math.random() * pool.length)], id: Math.floor(Math.random() * 50) });
  }
  el('btnExamen').textContent = '📝 EXAMEN EN CURSO';
  el('btnPista').disabled = true;
  el('btnPista').textContent = '🚫 SIN PISTA EN EXAMEN';
  alert((examenEsPrestigio ? '🔥 EXAMEN DE PRESTIGIO DINAMICO 🔥\n\nTu proyecto se armo solo con tus ultimos 5 niveles: ' + nivelesHechos.slice(-5).map(function(n){ return NIV_TIT[n]; }).join(', ') + '\n\n' : '📝 EXAMEN 📝\n\n') + examenTotal + ' preguntas - Necesitas ' + examenNecesario + '/' + examenTotal + ' para pasar.');
  siguienteExamen();
}
function siguienteExamen(){
  if(examenIdx >= examenTotal){ terminarExamen(); return; }
  respondido = false;
  el('msg').textContent = '';
  el('ayudaBox').style.display = 'none';
  el('btnSiguiente').disabled = true;
  el('btnSiguiente').textContent = 'SIGUIENTE ➜ 🔒';
  var cur = examenPreguntas[examenIdx];
  el('tema').textContent = (examenEsPrestigio ? '🔥 EXAMEN DE PRESTIGIO - PROYECTO ' : '📝 EXAMEN ') + (examenIdx + 1) + '/' + examenTotal + ' - Score: ' + examenScore;
  el('contador').textContent = 'EXAMEN - Pregunta ' + (examenIdx + 1) + ' / ' + examenTotal;
  el('barra').style.width = (examenIdx / examenTotal * 100) + '%';
  el('esquemaBox').style.display = examenEsPrestigio ? 'block' : 'none';
  var g;
  if(cur.n == 'prestigio_dinamico'){
    var paso = PRESTIGIO_DINAMICO[cur.id];
    g = { q: paso.q, modo:'type', resp: paso.r, h:'' };
  } else {
    g = gen(cur.n, cur.id);
  }
  resp = g.resp; respReal = g.resp; modo = g.modo; window._lastOpts = g.opts || null;
  el('pregunta').innerHTML = g.q;
  el('ayuda').textContent = '';
  renderOpciones(true);
}
function checarExamen(val){
  if(respondido) return;
  var ok = modo == 'type' ? norm(val || '') === norm(respReal) : val === respReal;
  respondido = true;
  if(ok){ examenScore++; el('msg').innerHTML = '<span class="good">✅ CORRECTA - Llevas ' + examenScore + '/' + (examenIdx + 1) + '</span>'; }
  else { el('msg').innerHTML = '<span class="bad">❌ INCORRECTA - Correcta era:<br><code>' + respReal + '</code></span>'; }
  el('btnSiguiente').disabled = false;
  el('btnSiguiente').textContent = 'SIGUIENTE EXAMEN ➜';
  if(ok) sonidoGamer('bien'); else sonidoGamer('mal');
}
function terminarExamen(){
  examenActivo = false;
  var paso = examenScore >= examenNecesario;
  el('tema').textContent = '📝 EXAMEN TERMINADO';
  el('pregunta').innerHTML = paso ? '🎉 ¡PASASTE EL EXAMEN! 🎉<br>Score: ' + examenScore + '/' + examenTotal : '😢 REPROBASTE<br>Score: ' + examenScore + '/' + examenTotal;
  el('opciones').innerHTML = '<div style="text-align:center;padding:14px;color:#fff">' + (paso ? '¡Eres un monstruo!' : 'Repasalo y vuelve a intentarlo.') + '</div>';
  el('btnSiguiente').disabled = true;
  el('btnSiguiente').textContent = 'SIGUIENTE ➜ 🔒';
  el('btnExamen').textContent = '📝 INICIAR EXAMEN';
  el('btnPista').disabled = false;
  el('btnPista').textContent = '💡 VER PISTA';
  el('contador').textContent = 'Examen terminado';
  el('barra').style.width = '100%';
  if(paso){examenesPasados++;if(examenEsPrestigio) stats.examenesPrestigio++;xp += examenEsPrestigio ? 200 : 100;alert(examenEsPrestigio ? '🏆 ¡PRESTIGIO DESBLOQUEADO! ' + PRESTIGIOS[prestigioActual()] : '🎉 ¡EXAMEN PASADO! +100 XP');} else {
    alert('😢 REPROBASTE. Necesitabas ' + examenNecesario + '.');}guardar(); actualizarBurbujaRacha();}

// ===== PASOS_POR_NIVEL COMPLETO =====
var PASOS_POR_NIVEL = {
  intro: [
    {q:'Muestra toda la tabla <b>usuarios</b>', r:'SELECT * FROM usuarios', h:'SELECT * FROM tabla'},
    {q:'Muestra toda la tabla <b>players</b>', r:'SELECT * FROM players', h:'SELECT * FROM tabla'},
    {q:'Muestra toda la tabla <b>warriors</b>', r:'SELECT * FROM warriors', h:'SELECT * FROM tabla'},
    {q:'Muestra <b>nickname</b> de players', r:'SELECT nickname FROM players', h:'SELECT columna FROM tabla'},
    {q:'Muestra <b>nickname, level</b> de players', r:'SELECT nickname, level FROM players', h:'SELECT a, b FROM tabla'},
    {q:'Muestra <b>guild</b> de players', r:'SELECT guild FROM players', h:'SELECT columna FROM tabla'},
    {q:'Muestra <b>nombre, edad</b> de usuarios', r:'SELECT nombre, edad FROM usuarios', h:'SELECT a, b FROM tabla'},
    {q:'Muestra <b>id</b> de players', r:'SELECT id FROM players', h:'SELECT columna FROM tabla'},
    {q:'Muestra <b>score</b> de matches', r:'SELECT score FROM matches', h:'SELECT columna FROM tabla'},
    {q:'Muestra <b>name</b> de guilds', r:'SELECT name FROM guilds', h:'SELECT columna FROM tabla'}
  ],
  distinct: [
    {q:'Muestra los <b>guild distintos</b> de players', r:'SELECT DISTINCT guild FROM players', h:'SELECT DISTINCT columna'},
    {q:'Muestra los <b>paises distintos</b> de usuarios', r:'SELECT DISTINCT pais FROM usuarios', h:'SELECT DISTINCT columna'},
    {q:'Muestra los <b>nickname distintos</b> de players', r:'SELECT DISTINCT nickname FROM players', h:'SELECT DISTINCT columna'},
    {q:'Muestra los <b>level distintos</b> de players', r:'SELECT DISTINCT level FROM players', h:'SELECT DISTINCT columna'},
    {q:'Muestra los <b>guild distintos</b> de warriors', r:'SELECT DISTINCT guild FROM warriors', h:'SELECT DISTINCT columna'},
    {q:'Cuenta <b>guild distintos</b> de players', r:'SELECT COUNT(DISTINCT guild) FROM players', h:'COUNT(DISTINCT columna)'},
    {q:'Muestra <b>DISTINCT level</b> de warriors ORDER BY level ASC', r:'SELECT DISTINCT level FROM warriors ORDER BY level ASC', h:'DISTINCT + ORDER BY'},
    {q:'Muestra <b>DISTINCT guild</b> donde power > 50', r:'SELECT DISTINCT guild FROM warriors WHERE power > 50', h:'DISTINCT + WHERE'},
    {q:'Muestra <b>DISTINCT nickname</b> donde level > 10', r:'SELECT DISTINCT nickname FROM players WHERE level > 10', h:'DISTINCT + WHERE'},
    {q:'Muestra <b>DISTINCT guild, level</b> de warriors', r:'SELECT DISTINCT guild, level FROM warriors', h:'SELECT DISTINCT a, b'}
  ],
  where: [
    {q:'Muestra players donde <b>level > 10</b>', r:'SELECT * FROM players WHERE level > 10', h:'Usa WHERE'},
    {q:'Muestra players donde <b>level < 5</b>', r:'SELECT * FROM players WHERE level < 5', h:'Usa WHERE'},
    {q:'Muestra players donde <b>level = 20</b>', r:'SELECT * FROM players WHERE level = 20', h:'Usa WHERE'},
    {q:'Muestra players donde <b>level >= 18</b>', r:'SELECT * FROM players WHERE level >= 18', h:'Usa WHERE'},
    {q:'Muestra <b>nickname</b> donde level > 10', r:'SELECT nickname FROM players WHERE level > 10', h:'SELECT columna WHERE'},
    {q:'Muestra usuarios donde <b>edad > 18</b>', r:'SELECT * FROM usuarios WHERE edad > 18', h:'Usa WHERE'},
    {q:'Muestra warriors donde <b>power > 50</b>', r:'SELECT * FROM warriors WHERE power > 50', h:'Usa WHERE'},
    {q:"Muestra players donde <b>guild = Nova</b>", r:"SELECT * FROM players WHERE guild = 'Nova'", h:"WHERE columna = 'texto'"},
    {q:'Muestra players donde <b>level IS NOT NULL</b>', r:'SELECT * FROM players WHERE level IS NOT NULL', h:'IS NOT NULL'},
    {q:'Muestra players donde <b>level IS NULL</b>', r:'SELECT * FROM players WHERE level IS NULL', h:'IS NULL'}
  ],
  combo: [
    {q:"Muestra players donde <b>level > 10 AND guild = Nova</b>", r:"SELECT * FROM players WHERE level > 10 AND guild = 'Nova'", h:'Usa AND'},
    {q:'Muestra players donde <b>level > 10 OR level < 3</b>', r:'SELECT * FROM players WHERE level > 10 OR level < 3', h:'Usa OR'},
    {q:'Muestra players donde <b>level > 10 AND level < 20</b>', r:'SELECT * FROM players WHERE level > 10 AND level < 20', h:'Usa AND'},
    {q:'Muestra players donde <b>NOT level > 10</b>', r:'SELECT * FROM players WHERE NOT level > 10', h:'Usa NOT'},
    {q:"Muestra players donde <b>level > 10 AND nickname LIKE N%</b>", r:"SELECT * FROM players WHERE level > 10 AND nickname LIKE 'N%'", h:'AND + LIKE'},
    {q:"Muestra usuarios donde <b>edad > 18 AND pais = Mexico</b>", r:"SELECT * FROM usuarios WHERE edad > 18 AND pais = 'Mexico'", h:'Usa AND'},
    {q:'Muestra warriors donde <b>power > 50 AND level > 10</b>', r:'SELECT * FROM warriors WHERE power > 50 AND level > 10', h:'Usa AND'},
    {q:"Muestra players donde <b>guild = Nova OR guild = Rex</b>", r:"SELECT * FROM players WHERE guild = 'Nova' OR guild = 'Rex'", h:'Usa OR'},
    {q:"Muestra players donde <b>level > 10 AND guild IN (Nova, Rex)</b>", r:"SELECT * FROM players WHERE level > 10 AND guild IN ('Nova', 'Rex')", h:'AND + IN'},
    {q:"Muestra players donde <b>NOT guild = Nova</b>", r:"SELECT * FROM players WHERE NOT guild = 'Nova'", h:'Usa NOT'}
  ],
  paren: [
    {q:"Muestra players donde <b>(level > 10 OR level < 3) AND guild = Nova</b>", r:"SELECT * FROM players WHERE (level > 10 OR level < 3) AND guild = 'Nova'", h:'Usa parentesis'},
    {q:"Muestra usuarios donde <b>(edad > 18 OR edad < 10) AND pais = Mexico</b>", r:"SELECT * FROM usuarios WHERE (edad > 18 OR edad < 10) AND pais = 'Mexico'", h:'Usa parentesis'},
    {q:"Muestra players donde <b>(level > 10 AND guild = Nova) OR level = 1</b>", r:"SELECT * FROM players WHERE (level > 10 AND guild = 'Nova') OR level = 1", h:'Usa parentesis'},
    {q:"Muestra players donde <b>level > 10 AND (guild = Nova OR guild = Rex)</b>", r:"SELECT * FROM players WHERE level > 10 AND (guild = 'Nova' OR guild = 'Rex')", h:'Usa parentesis'},
    {q:'Muestra warriors donde <b>(power > 50 OR power < 10) AND level > 5</b>', r:'SELECT * FROM warriors WHERE (power > 50 OR power < 10) AND level > 5', h:'Usa parentesis'},
    {q:"Muestra players donde <b>(nickname LIKE N% OR nickname LIKE R%) AND level > 10</b>", r:"SELECT * FROM players WHERE (nickname LIKE 'N%' OR nickname LIKE 'R%') AND level > 10", h:'Usa parentesis'},
    {q:"Muestra players donde <b>NOT (level > 10 AND guild = Nova)</b>", r:"SELECT * FROM players WHERE NOT (level > 10 AND guild = 'Nova')", h:'NOT + parentesis'},
    {q:'Muestra players donde <b>(level BETWEEN 10 AND 20) OR level = 30</b>', r:'SELECT * FROM players WHERE (level BETWEEN 10 AND 20) OR level = 30', h:'Usa parentesis'},
    {q:"Muestra players donde <b>(level IN (10,20)) AND guild = Nova</b>", r:"SELECT * FROM players WHERE (level IN (10, 20)) AND guild = 'Nova'", h:'Usa parentesis'},
    {q:'Muestra players donde <b>((level > 10))</b>', r:'SELECT * FROM players WHERE ((level > 10))', h:'Doble parentesis'}
  ],
  in: [
    {q:"Muestra players donde <b>nickname IN (Nova, Rex)</b>", r:"SELECT * FROM players WHERE nickname IN ('Nova', 'Rex')", h:'Usa IN'},
    {q:"Muestra players donde <b>nickname NOT IN (Nova, Rex)</b>", r:"SELECT * FROM players WHERE nickname NOT IN ('Nova', 'Rex')", h:'Usa NOT IN'},
    {q:'Muestra players donde <b>level IN (10, 20, 30)</b>', r:'SELECT * FROM players WHERE level IN (10, 20, 30)', h:'Usa IN'},
    {q:"Muestra players donde <b>guild IN (Nova, Rex, Kai)</b>", r:"SELECT * FROM players WHERE guild IN ('Nova', 'Rex', 'Kai')", h:'Usa IN'},
    {q:"Muestra players donde <b>nickname IN (Nova, Rex) AND level > 10</b>", r:"SELECT * FROM players WHERE nickname IN ('Nova', 'Rex') AND level > 10", h:'IN + AND'},
    {q:'Muestra players donde <b>nickname IN (SELECT nickname FROM champions)</b>', r:'SELECT * FROM players WHERE nickname IN (SELECT nickname FROM champions)', h:'IN + subquery'},
    {q:"Muestra <b>nickname</b> donde nickname IN (Nova, Kai)", r:"SELECT nickname FROM players WHERE nickname IN ('Nova', 'Kai')", h:'Usa IN'},
    {q:"Muestra players donde <b>guild NOT IN (Nova)</b>", r:"SELECT * FROM players WHERE guild NOT IN ('Nova')", h:'Usa NOT IN'},
    {q:'Cuenta players donde <b>nickname IN (Nova, Rex, Kai)</b>', r:"SELECT COUNT(*) FROM players WHERE nickname IN ('Nova', 'Rex', 'Kai')", h:'COUNT + IN'},
    {q:"Muestra players donde <b>level IN (10, 20) ORDER BY level ASC</b>", r:'SELECT * FROM players WHERE level IN (10, 20) ORDER BY level ASC', h:'IN + ORDER BY'}
  ],
  between: [
    {q:'Muestra players donde <b>level BETWEEN 10 AND 20</b>', r:'SELECT * FROM players WHERE level BETWEEN 10 AND 20', h:'Usa BETWEEN'},
    {q:'Muestra players donde <b>level NOT BETWEEN 10 AND 20</b>', r:'SELECT * FROM players WHERE level NOT BETWEEN 10 AND 20', h:'Usa NOT BETWEEN'},
    {q:'Muestra players donde <b>power BETWEEN 50 AND 100</b>', r:'SELECT * FROM players WHERE power BETWEEN 50 AND 100', h:'Usa BETWEEN'},
    {q:'Muestra players donde <b>level BETWEEN 1 AND 10</b>', r:'SELECT * FROM players WHERE level BETWEEN 1 AND 10', h:'Usa BETWEEN'},
    {q:"Muestra players donde <b>level BETWEEN 10 AND 20 AND guild = Nova</b>", r:"SELECT * FROM players WHERE level BETWEEN 10 AND 20 AND guild = 'Nova'", h:'BETWEEN + AND'},
    {q:'Muestra players donde <b>level BETWEEN 10 AND 20 ORDER BY level ASC</b>', r:'SELECT * FROM players WHERE level BETWEEN 10 AND 20 ORDER BY level ASC', h:'BETWEEN + ORDER BY'},
    {q:'Cuenta players donde <b>level BETWEEN 10 AND 20</b>', r:'SELECT COUNT(*) FROM players WHERE level BETWEEN 10 AND 20', h:'COUNT + BETWEEN'},
    {q:"Muestra players donde <b>nickname BETWEEN A AND M</b>", r:"SELECT * FROM players WHERE nickname BETWEEN 'A' AND 'M'", h:'BETWEEN con texto'},
    {q:'Muestra <b>nickname</b> donde level BETWEEN 10 AND 20', r:'SELECT nickname FROM players WHERE level BETWEEN 10 AND 20', h:'BETWEEN'},
    {q:'Muestra players donde <b>level NOT BETWEEN 5 AND 15</b>', r:'SELECT * FROM players WHERE level NOT BETWEEN 5 AND 15', h:'Usa NOT BETWEEN'}
  ],
  like: [
    {q:"Muestra players donde <b>nickname LIKE N%</b>", r:"SELECT * FROM players WHERE nickname LIKE 'N%'", h:'Usa LIKE'},
    {q:"Muestra players donde <b>nickname LIKE %x%</b>", r:"SELECT * FROM players WHERE nickname LIKE '%x%'", h:'Usa LIKE'},
    {q:"Muestra players donde <b>nickname NOT LIKE N%</b>", r:"SELECT * FROM players WHERE nickname NOT LIKE 'N%'", h:'Usa NOT LIKE'},
    {q:"Muestra players donde <b>nickname LIKE _ex</b>", r:"SELECT * FROM players WHERE nickname LIKE '_ex'", h:'_ es un caracter'},
    {q:"Muestra players donde <b>nickname LIKE %a</b>", r:"SELECT * FROM players WHERE nickname LIKE '%a'", h:'Usa LIKE'},
    {q:"Muestra players donde <b>nickname LIKE K% AND level > 10</b>", r:"SELECT * FROM players WHERE nickname LIKE 'K%' AND level > 10", h:'LIKE + AND'},
    {q:'Muestra usuarios donde <b>nombre LIKE A%</b>', r:"SELECT * FROM usuarios WHERE nombre LIKE 'A%'", h:'Usa LIKE'},
    {q:"Muestra <b>nickname</b> donde nickname LIKE R%", r:"SELECT nickname FROM players WHERE nickname LIKE 'R%'", h:'Usa LIKE'},
    {q:"Cuenta players donde <b>nickname LIKE N%</b>", r:"SELECT COUNT(*) FROM players WHERE nickname LIKE 'N%'", h:'COUNT + LIKE'},
    {q:"Muestra players donde <b>guild LIKE N%</b>", r:"SELECT * FROM players WHERE guild LIKE 'N%'", h:'Usa LIKE'}
  ],
  alias: [
    {q:'Saca <b>nickname como alias</b>', r:'SELECT nickname AS alias FROM players', h:'Usa AS'},
    {q:'Saca <b>level como nivel</b>', r:'SELECT level AS nivel FROM players', h:'Usa AS'},
    {q:'Saca <b>nickname, level como nivel</b>', r:'SELECT nickname, level AS nivel FROM players', h:'Usa AS'},
    {q:'Saca <b>nickname AS alias, guild AS gremio</b>', r:'SELECT nickname AS alias, guild AS gremio FROM players', h:'Usa AS'},
    {q:'Saca <b>nickname alias sin AS</b>', r:'SELECT nickname alias FROM players', h:'Sin AS tambien jala'},
    {q:'Saca <b>COUNT(*) como total</b>', r:'SELECT COUNT(*) AS total FROM players', h:'COUNT AS'},
    {q:'Saca <b>nickname como alias donde level > 10</b>', r:'SELECT nickname AS alias FROM players WHERE level > 10', h:'AS + WHERE'},
    {q:'Saca <b>AVG(level) como promedio</b>', r:'SELECT AVG(level) AS promedio FROM players', h:'AVG AS'},
    {q:'Saca <b>MAX(level) como maximo</b>', r:'SELECT MAX(level) AS maximo FROM players', h:'MAX AS'},
    {q:'Saca <b>nickname como alias ORDER BY alias ASC</b>', r:'SELECT nickname AS alias FROM players ORDER BY alias ASC', h:'AS + ORDER BY'}
  ],
  math: [
    {q:'Muestra players donde <b>level + 5 > 20</b>', r:'SELECT * FROM players WHERE level + 5 > 20', h:'Usa +'},
    {q:'Saca <b>level + 10 como bonus</b>', r:'SELECT level + 10 AS bonus FROM players', h:'Usa +'},
    {q:'Muestra players donde <b>level * 2 > 20</b>', r:'SELECT * FROM players WHERE level * 2 > 20', h:'Usa *'},
    {q:'Saca <b>level - 5 como diff</b>', r:'SELECT level - 5 AS diff FROM players', h:'Usa -'},
    {q:'Muestra players donde <b>level % 2 = 0</b>', r:'SELECT * FROM players WHERE level % 2 = 0', h:'Usa %'},
    {q:'Saca <b>level / 2 como mitad</b>', r:'SELECT level / 2 AS mitad FROM players', h:'Usa /'},
    {q:'Muestra players donde <b>power - 10 > 40</b>', r:'SELECT * FROM players WHERE power - 10 > 40', h:'Usa -'},
    {q:'Saca <b>nickname, level + 10 AS bonus</b>', r:'SELECT nickname, level + 10 AS bonus FROM players', h:'Usa +'},
    {q:'Muestra players donde <b>level + power > 100</b>', r:'SELECT * FROM players WHERE level + power > 100', h:'Usa +'},
    {q:'Saca <b>level * 10 como score</b>', r:'SELECT level * 10 AS score FROM players', h:'Usa *'}
  ],
  round: [
    {q:'Saca <b>ROUND(AVG(level), 0)</b> de players', r:'SELECT ROUND(AVG(level), 0) FROM players', h:'Usa ROUND'},
    {q:'Saca <b>ROUND(AVG(power))</b> de warriors', r:'SELECT ROUND(AVG(power)) FROM warriors', h:'Usa ROUND'},
    {q:'Saca <b>ROUND(AVG(level), 2) como prom</b>', r:'SELECT ROUND(AVG(level), 2) AS prom FROM players', h:'ROUND + AS'},
    {q:'Saca <b>ROUND(3.567, 1)</b>', r:'SELECT ROUND(3.567, 1)', h:'ROUND(numero, decimales)'},
    {q:'Saca <b>ROUND(level / 3, 0)</b> de players', r:'SELECT ROUND(level / 3, 0) FROM players', h:'Usa ROUND'},
    {q:'Saca <b>ROUND(AVG(power), 0) AS prom</b> GROUP BY guild', r:'SELECT guild, ROUND(AVG(power), 0) AS prom FROM warriors GROUP BY guild', h:'ROUND + GROUP BY'},
    {q:'Saca <b>ROUND(MAX(level), 0)</b>', r:'SELECT ROUND(MAX(level), 0) FROM players', h:'Usa ROUND'},
    {q:'Saca <b>ROUND(AVG(level))</b> donde level > 10', r:'SELECT ROUND(AVG(level)) FROM players WHERE level > 10', h:'ROUND + WHERE'},
    {q:'Saca <b>ROUND(AVG(score), 1)</b> de matches', r:'SELECT ROUND(AVG(score), 1) FROM matches', h:'Usa ROUND'},
    {q:'Saca <b>ROUND(SUM(power) / COUNT(*), 2)</b> de warriors', r:'SELECT ROUND(SUM(power) / COUNT(*), 2) FROM warriors', h:'ROUND + SUM'}
  ],
  fechas: [
    {q:'Muestra matches donde <b>YEAR(fecha) = 2024</b>', r:'SELECT * FROM matches WHERE YEAR(fecha) = 2024', h:'Usa YEAR()'},
    {q:"Muestra players donde <b>created_at > 2024-01-01</b>", r:"SELECT * FROM players WHERE created_at > '2024-01-01'", h:'Fecha con comillas'},
    {q:'Saca <b>YEAR(created_at)</b> de players', r:'SELECT YEAR(created_at) FROM players', h:'Usa YEAR()'},
    {q:'Muestra matches donde <b>MONTH(fecha) = 1</b>', r:'SELECT * FROM matches WHERE MONTH(fecha) = 1', h:'Usa MONTH()'},
    {q:'Muestra players donde <b>DAY(created_at) = 15</b>', r:'SELECT * FROM players WHERE DAY(created_at) = 15', h:'Usa DAY()'},
    {q:'Saca <b>NOW()</b>', r:'SELECT NOW()', h:'Fecha actual'},
    {q:'Saca <b>CURDATE()</b>', r:'SELECT CURDATE()', h:'Fecha de hoy'},
    {q:"Muestra matches donde <b>fecha BETWEEN 2024-01-01 AND 2024-12-31</b>", r:"SELECT * FROM matches WHERE fecha BETWEEN '2024-01-01' AND '2024-12-31'", h:'BETWEEN con fechas'},
    {q:'Muestra players <b>ORDER BY created_at DESC</b>', r:'SELECT * FROM players ORDER BY created_at DESC', h:'ORDER BY fecha'},
    {q:"Saca <b>DATE_FORMAT(created_at, %Y)</b> de players", r:"SELECT DATE_FORMAT(created_at, '%Y') FROM players", h:'DATE_FORMAT'}
  ],
  joins: [
    {q:'Junta players con matches <b>INNER JOIN</b>', r:'SELECT players.nickname, matches.score FROM players INNER JOIN matches ON players.id = matches.player_id', h:'Usa INNER JOIN ON'},
    {q:'Junta players con matches <b>JOIN corto</b>', r:'SELECT players.nickname, matches.score FROM players JOIN matches ON players.id = matches.player_id', h:'Usa JOIN ON'},
    {q:'Junta players con matches <b>LEFT JOIN</b>', r:'SELECT players.nickname, matches.score FROM players LEFT JOIN matches ON players.id = matches.player_id', h:'Usa LEFT JOIN'},
    {q:'Junta players con matches donde <b>score > 100</b>', r:'SELECT players.nickname, matches.score FROM players INNER JOIN matches ON players.id = matches.player_id WHERE matches.score > 100', h:'JOIN + WHERE'},
    {q:'Junta players con matches <b>ORDER BY score DESC</b>', r:'SELECT players.nickname, matches.score FROM players INNER JOIN matches ON players.id = matches.player_id ORDER BY matches.score DESC', h:'JOIN + ORDER BY'},
    {q:'Junta players con matches con <b>alias p y m</b>', r:'SELECT p.nickname, m.score FROM players p INNER JOIN matches m ON p.id = m.player_id', h:'Alias + JOIN'},
    {q:'Junta <b>3 tablas: players, matches, guilds</b>', r:'SELECT players.nickname, matches.score, guilds.name FROM players INNER JOIN matches ON players.id = matches.player_id INNER JOIN guilds ON players.guild_id = guilds.id', h:'Doble JOIN'},
    {q:'Saca solo players que <b>NUNCA jugaron con LEFT JOIN + IS NULL</b>', r:'SELECT players.nickname FROM players LEFT JOIN matches ON players.id = matches.player_id WHERE matches.player_id IS NULL', h:'LEFT JOIN + IS NULL'},
    {q:'Junta players con matches y <b>cuenta por player</b>', r:'SELECT players.nickname, COUNT(*) FROM players INNER JOIN matches ON players.id = matches.player_id GROUP BY players.nickname', h:'JOIN + GROUP BY'},
    {q:'Junta players con matches <b>RIGHT JOIN</b>', r:'SELECT players.nickname, matches.score FROM players RIGHT JOIN matches ON players.id = matches.player_id', h:'Usa RIGHT JOIN'}
  ],
  union: [
    {q:'Pega nickname de gods y champions <b>UNION</b>', r:'SELECT nickname FROM gods UNION SELECT nickname FROM champions', h:'Usa UNION'},
    {q:'Pega nickname <b>UNION ALL</b>', r:'SELECT nickname FROM gods UNION ALL SELECT nickname FROM champions', h:'Usa UNION ALL'},
    {q:'Pega nickname de players y gods <b>UNION</b>', r:'SELECT nickname FROM players UNION SELECT nickname FROM gods', h:'Usa UNION'},
    {q:'Pega nickname UNION <b>ORDER BY nickname</b>', r:'SELECT nickname FROM gods UNION SELECT nickname FROM champions ORDER BY nickname ASC', h:'UNION + ORDER BY'},
    {q:'Pega nickname UNION <b>LIMIT 5</b>', r:'SELECT nickname FROM gods UNION SELECT nickname FROM champions LIMIT 5', h:'UNION + LIMIT'},
    {q:'Pega nickname de <b>3 tablas UNION</b>', r:'SELECT nickname FROM gods UNION SELECT nickname FROM champions UNION SELECT nickname FROM players', h:'Triple UNION'},
    {q:'<b>INTERSECT:</b> nickname en players y champions', r:'SELECT nickname FROM players INTERSECT SELECT nickname FROM champions', h:'Usa INTERSECT'},
    {q:'<b>EXCEPT:</b> nickname en players pero no en champions', r:'SELECT nickname FROM players EXCEPT SELECT nickname FROM champions', h:'Usa EXCEPT'},
    {q:'Pega guild de players y warriors <b>UNION</b>', r:'SELECT guild FROM players UNION SELECT guild FROM warriors', h:'Usa UNION'},
    {q:'Pega nickname con <b>alias UNION</b>', r:'SELECT nickname AS nombre FROM gods UNION SELECT nickname AS nombre FROM champions', h:'UNION + AS'}
  ],
  autojoin: [
    {q:'Saca <b>assassin y mentor</b> de assassins', r:'SELECT a.nickname AS assassin, b.nickname AS mentor FROM assassins a JOIN assassins b ON a.mentor_id = b.id', h:'AUTOJOIN a y b'},
    {q:'Saca <b>assassin y mentor con LEFT JOIN</b>', r:'SELECT a.nickname AS assassin, b.nickname AS mentor FROM assassins a LEFT JOIN assassins b ON a.mentor_id = b.id', h:'AUTOJOIN + LEFT'},
    {q:'Saca <b>assassins sin mentor</b>', r:'SELECT a.nickname AS assassin FROM assassins a LEFT JOIN assassins b ON a.mentor_id = b.id WHERE b.id IS NULL', h:'AUTOJOIN + IS NULL'},
    {q:'Saca <b>employees y manager</b>', r:'SELECT a.nickname AS employee, b.nickname AS manager FROM employees a JOIN employees b ON a.manager_id = b.id', h:'AUTOJOIN'},
    {q:'Saca <b>categorias y su padre</b>', r:'SELECT a.name AS categoria, b.name AS padre FROM categories a JOIN categories b ON a.parent_id = b.id', h:'AUTOJOIN'},
    {q:'Saca assassin donde <b>mentor level > 20</b>', r:'SELECT a.nickname AS assassin, b.nickname AS mentor FROM assassins a JOIN assassins b ON a.mentor_id = b.id WHERE b.level > 20', h:'AUTOJOIN + WHERE'},
    {q:'Saca <b>COUNT de aprendices por mentor</b>', r:'SELECT b.nickname AS mentor, COUNT(*) FROM assassins a JOIN assassins b ON a.mentor_id = b.id GROUP BY b.nickname', h:'AUTOJOIN + GROUP BY'},
    {q:'Saca assassin <b>ORDER BY assassin ASC</b>', r:'SELECT a.nickname AS assassin, b.nickname AS mentor FROM assassins a JOIN assassins b ON a.mentor_id = b.id ORDER BY assassin ASC', h:'AUTOJOIN + ORDER BY'},
    {q:'Saca <b>players y su referido</b>', r:'SELECT a.nickname AS player, b.nickname AS referido FROM players a JOIN players b ON a.referido_id = b.id', h:'AUTOJOIN'},
    {q:'Saca assassin y mentor <b>LIMIT 5</b>', r:'SELECT a.nickname AS assassin, b.nickname AS mentor FROM assassins a JOIN assassins b ON a.mentor_id = b.id LIMIT 5', h:'AUTOJOIN + LIMIT'}
  ],
  groupby: [
    {q:'Cuenta warriors <b>por guild GROUP BY</b>', r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild', h:'Usa GROUP BY'},
    {q:'Saca <b>guild, AVG(power)</b> GROUP BY guild', r:'SELECT guild, AVG(power) FROM warriors GROUP BY guild', h:'GROUP BY + AVG'},
    {q:'Saca <b>guild, MAX(power)</b> GROUP BY guild', r:'SELECT guild, MAX(power) FROM warriors GROUP BY guild', h:'GROUP BY + MAX'},
    {q:'Saca <b>guild, SUM(power)</b> GROUP BY guild', r:'SELECT guild, SUM(power) FROM warriors GROUP BY guild', h:'GROUP BY + SUM'},
    {q:'Saca <b>guild, COUNT(*) donde power > 50</b> GROUP BY guild', r:'SELECT guild, COUNT(*) FROM warriors WHERE power > 50 GROUP BY guild', h:'WHERE + GROUP BY'},
    {q:'Saca <b>guild, COUNT(*) ORDER BY COUNT(*) DESC</b>', r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild ORDER BY COUNT(*) DESC', h:'GROUP BY + ORDER BY'},
    {q:'Saca <b>level, COUNT(*)</b> GROUP BY level', r:'SELECT level, COUNT(*) FROM players GROUP BY level', h:'GROUP BY level'},
    {q:'Saca <b>guild, level, COUNT(*)</b> GROUP BY guild, level', r:'SELECT guild, level, COUNT(*) FROM players GROUP BY guild, level', h:'GROUP BY doble'},
    {q:'Saca <b>guild, COUNT(*) AS total</b> GROUP BY guild', r:'SELECT guild AS gremio, COUNT(*) AS total FROM warriors GROUP BY guild', h:'GROUP BY + AS'},
    {q:'Saca <b>guild, COUNT(DISTINCT nickname)</b> GROUP BY guild', r:'SELECT guild, COUNT(DISTINCT nickname) FROM players GROUP BY guild', h:'GROUP BY + DISTINCT'}
  ],
  having: [
    {q:'Saca <b>guild, COUNT(*) HAVING COUNT(*) > 2</b>', r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild HAVING COUNT(*) > 2', h:'Usa HAVING'},
    {q:'Saca <b>guild, AVG(power) HAVING AVG(power) > 60</b>', r:'SELECT guild, AVG(power) FROM warriors GROUP BY guild HAVING AVG(power) > 60', h:'HAVING + AVG'},
    {q:'Saca <b>guild, SUM(power) HAVING SUM(power) > 500</b>', r:'SELECT guild, SUM(power) FROM warriors GROUP BY guild HAVING SUM(power) > 500', h:'HAVING + SUM'},
    {q:'Saca <b>guild, COUNT(*) donde power > 50 HAVING COUNT(*) > 1</b>', r:'SELECT guild, COUNT(*) FROM warriors WHERE power > 50 GROUP BY guild HAVING COUNT(*) > 1', h:'WHERE + GROUP BY + HAVING'},
    {q:'Saca <b>guild, COUNT(*) HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC</b>', r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC', h:'HAVING + ORDER BY'},
    {q:'Saca <b>guild, COUNT(*) AS total HAVING total > 2</b>', r:'SELECT guild, COUNT(*) AS total FROM warriors GROUP BY guild HAVING total > 2', h:'HAVING con alias'},
    {q:'Saca <b>guild, MAX(power) HAVING MAX(power) > 100</b>', r:'SELECT guild, MAX(power) FROM warriors GROUP BY guild HAVING MAX(power) > 100', h:'HAVING + MAX'},
    {q:'Saca <b>guild, COUNT(*) HAVING COUNT(*) BETWEEN 2 AND 10</b>', r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild HAVING COUNT(*) BETWEEN 2 AND 10', h:'HAVING + BETWEEN'},
    {q:'Saca <b>guild, COUNT(*) HAVING COUNT(*) > 2 AND AVG(power) > 50</b>', r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild HAVING COUNT(*) > 2 AND AVG(power) > 50', h:'HAVING + AND'},
    {q:'Saca <b>guild, COUNT(*) con JOIN HAVING COUNT(*) > 2</b>', r:'SELECT guilds.name, COUNT(*) FROM warriors INNER JOIN guilds ON warriors.guild_id = guilds.id GROUP BY guilds.name HAVING COUNT(*) > 2', h:'JOIN + HAVING'}
  ],
  orderby: [
    {q:'Muestra players <b>ORDER BY level DESC</b>', r:'SELECT * FROM players ORDER BY level DESC', h:'Usa ORDER BY DESC'},
    {q:'Muestra players <b>ORDER BY nickname ASC</b>', r:'SELECT * FROM players ORDER BY nickname ASC', h:'Usa ORDER BY ASC'},
    {q:'Muestra players donde level > 10 <b>ORDER BY level DESC</b>', r:'SELECT * FROM players WHERE level > 10 ORDER BY level DESC', h:'WHERE + ORDER BY'},
    {q:'Muestra players <b>ORDER BY level DESC LIMIT 5</b>', r:'SELECT * FROM players ORDER BY level DESC LIMIT 5', h:'ORDER BY + LIMIT'},
    {q:'Muestra warriors <b>ORDER BY power DESC, level ASC</b>', r:'SELECT * FROM warriors ORDER BY power DESC, level ASC', h:'Doble ORDER BY'},
    {q:'Muestra <b>DISTINCT guild ORDER BY guild ASC</b>', r:'SELECT DISTINCT guild FROM warriors ORDER BY guild ASC', h:'DISTINCT + ORDER BY'},
    {q:'Muestra players <b>ORDER BY guild ASC, level DESC</b>', r:'SELECT * FROM players ORDER BY guild ASC, level DESC', h:'Doble ORDER BY'},
    {q:'Muestra usuarios <b>ORDER BY edad DESC</b>', r:'SELECT * FROM usuarios ORDER BY edad DESC', h:'Usa ORDER BY'},
    {q:'Saca <b>TOP 5 ORDER BY score DESC</b> de matches', r:'SELECT * FROM matches ORDER BY score DESC LIMIT 5', h:'ORDER BY + LIMIT'},
    {q:'Muestra players <b>ORDER BY level ASC LIMIT 10</b>', r:'SELECT * FROM players ORDER BY level ASC LIMIT 10', h:'ORDER BY + LIMIT'}
  ]
};
function gen(nn, id){
  var arr = PASOS_POR_NIVEL[nn] || PASOS_POR_NIVEL['intro'];
  var idx = 0;
  if(typeof id === 'number' && id >= 0 && id < 1000){
    idx = id % arr.length;
  } else {
    idx = Math.floor(Math.random() * arr.length);
  }
  var p = arr[idx];
  return { q: p.q, h: p.h || '', resp: p.r, modo: 'type', opts: null };
}

function renderOpciones(esExamen){
  const box = el('opciones');
  box.innerHTML = '';
  const checarActual = (v) => esExamen ? checarExamen(v)
    : diariaActiva ? checarDiaria(v)
    : misionActiva ? checarMision(v)
    : checar(v);
  if(modo === 'mc'){
    const opcionesMostrar = window._lastOpts || [respReal];
    opcionesMostrar.forEach(o => {
      const b = document.createElement('button');
      b.className = 'opt';
      b.textContent = o;
      b.disabled = respondido;
      b.onclick = () => {
        if(respondido) return;
        checarActual(o);
      };
      box.appendChild(b);
    });
    return;
  }
  const inp = document.createElement('input');
  inp.className = 'inputResp';
  inp.id = 'inpResp';
  inp.placeholder = esExamen ? 'Examen - Sin pista - Escribe tu SQL...'
    : diariaActiva ? 'Diaria - Sin pista - Escribe tu SQL...'
    : 'Escribe tu SQL aqui - NO SE PUEDE PEGAR, TIPEA...';
  inp.autocomplete = 'off';
  inp.autocapitalize = 'off';
  inp.autocorrect = 'off';
  inp.spellcheck = false;
  inp.onpaste = e => e.preventDefault();
  inp.oninput = () => empezarWPM();
  inp.onkeydown = e => {
    if(e.key !== 'Enter') return;
    e.preventDefault();
    if(respondido) return intentarSiguiente();
    checarActual(inp.value);
  };
  box.appendChild(inp);
  const btn = document.createElement('button');
  btn.className = 'btn';
  btn.style.background = esExamen ? '#ff2e88' : diariaActiva ? '#ffe600' : '#00e5ff';
  btn.style.color = '#000';
  btn.textContent = esExamen ? '▶ RESPONDER EXAMEN'
    : diariaActiva ? '▶ RESPONDER DIARIA'
    : '▶ EJECUTAR QUERY';
  btn.onclick = () => {
    if(respondido) return intentarSiguiente();
    checarActual(inp.value);
  };
  box.appendChild(btn);
  setTimeout(() => { try{ inp.focus(); }catch(e){} }, 100);
}
function sacarId(x){
  if(typeof x === 'number') return x;
  if(x && typeof x === 'object') return x.id ?? x.ID ?? 0;
  return parseInt(String(x || '').replace(/\D/g, ''), 10) || 0;
}
function siguiente(){
  if(examenActivo) return siguienteExamen();
  if(diariaActiva) return siguienteDiaria();
  if(misionActiva) return siguientePasoMision();
  respondido = false;
  el('msg').textContent = '';
  el('ayudaBox').style.display = 'none';
  el('esquemaBox').style.display = 'none';
  const btnPista = el('btnPista'), btnSig = el('btnSiguiente');
  btnPista.disabled = false;
  btnPista.textContent = '💡 VER PISTA';
  btnSig.disabled = true;
  btnSig.textContent = 'SIGUIENTE ➜ 🔒';
  const cur = nivelActual;
  const nn = cur === 'maestro'
    ? Object.keys(NIV_TIT)[Math.floor(Math.random() * Object.keys(NIV_TIT).length)]
    : cur;
  el('tema').textContent = (cur === 'maestro' ? '👑 MAESTRO - ' + NIV_TIT[nn] : NIV_TIT[cur]) + ' - Llevas ' + (progresoNivel[nn]||0) + '/50';
  // CORREGIDO: antes sacarId siempre daba 0 y siempre salia la misma pregunta. Ahora usa contador global.
  idActualGlobal++;
  idActual = idActualGlobal;
  const g = gen(nn, idActualGlobal);
  resp = respReal = g.resp;
  modo = g.modo;
  window._lastOpts = g.opts || null;
  el('pregunta').innerHTML = g.q;
  el('ayuda').textContent = g.h || '';
  renderOpciones(false);
}
function checar(val){
  if(redencion.activa) return;
  if(examenActivo){ checarExamen(val); return; }
  if(diariaActiva){ checarDiaria(val); return; }
  if(misionActiva){ checarMision(val); return; }
  if(respondido) return;
  var ok = modo == 'type' ? norm(val || '') === norm(respReal) : val === respReal;
  if(ok){
    respondido = true;
    var gano = modo == 'type' ? 15 : 10;
    xp += gano; racha++;
    // CORREGIDO: esto faltaba, ahora si cuenta progreso y desbloquea niveles / misiones
    var curN = nivelActual === 'maestro' ? 'intro' : nivelActual;
    progresoNivel[curN] = (progresoNivel[curN]||0) + 1;
    if(progresoNivel[curN] >= 50){
      progresoNivel[curN] = 0;
      if(!nivelesHechos.includes(curN)){ nivelesHechos.push(curN); guardarNivelesHechos(); }
      nivelesCompletados = nivelesHechos.length;
      alert('🎉 NIVEL COMPLETADO! ' + NIV_TIT[curN] + ' - Ya llevas ' + nivelesCompletados + ' niveles. ¡Sigue!');
    }
    if(modo == 'type'){wpmActual = calcularWPM(val || '');if(wpmActual > stats.mejorWPM) stats.mejorWPM = wpmActual;}
    stats.comandosCompletos++;
    if(racha > stats.mejorRacha) stats.mejorRacha = racha;
    if(racha === 5) stats.combo5++;
    if(racha === 10) stats.combo10++;
    if(racha === 15) stats.combo15++;
    if(racha === 20) stats.combo20++;
    if(racha === 25) stats.combo25++;
    if(racha === 30) stats.combo30++;
    tiempoInicio = null;
    sonidoGamer(racha == 30 ? 'fanfarria30' : racha == 25 ? 'boss25' : racha == 20 ? 'power15' : racha == 15 ? 'ring20' : racha == 10 ? 'racha10' : racha == 5 ? 'racha5' : racha >= 2 ? 'racha' : 'bien');
    el('msg').innerHTML = '<span class="good">✅ ¡COMPILÓ! +' + gano + ' XP - ' + wpmActual + ' WPM - Dale ENTER / TAP SIGUIENTE</span>';
    el('btnSiguiente').disabled = false;
    el('btnSiguiente').textContent = 'SIGUIENTE ➜ (ENTER / TAP)';
  } else {
    var rachaPerdida = racha;
    tiempoInicio = null;
    sonidoGamer('mal');
    el('msg').innerHTML = '<span class="bad">❌ ERROR 404: TU QUERY NO JALÓ - Respuesta:<br><code>' + respReal + '</code><br>LEELA y VUELVE A TIPEARLA</span>';
    if(rachaPerdida >= 3 && !redencion.usada){mostrarRedencion(rachaPerdida);} else {racha = 0;redencion.usada = false;}
    if(modo == 'type'){var inp = el('inpResp');if(inp){ inp.value = ''; setTimeout(() => { try{ inp.focus(); }catch(e){} }, 50); }}
  }
  guardar();
  actualizarBurbujaRacha();
}
function intentarSiguiente(){
  if(redencion.activa) return;
  if(!respondido) return;
  if(examenActivo){ siguienteExamen(); return; }
  if(diariaActiva){ siguienteDiaria(); return; }
  if(misionActiva){ siguientePasoMision(); return; }
  siguiente();
}
document.addEventListener('keydown', e => {
  if(e.key !== 'Enter') return;
  if(redencion?.activa) return;
  if(!respondido && modo === 'type'){
    const inp = document.getElementById('inpResp');
    if(!inp) return;
    e.preventDefault();
    if(examenActivo) checarExamen(inp.value);
    else if(diariaActiva) checarDiaria(inp.value);
    else if(misionActiva) checarMision(inp.value);
    else checar(inp.value);
  } else if(respondido){
    e.preventDefault();
    intentarSiguiente();
  }
});
function repetirEjercicio(){
  if(examenActivo || misionActiva || diariaActiva)
    return alert('🚫 En examen / misión / diaria no puedes repetir.');
  forzado = idActual;
  siguiente();
}
function cambiarNivel(){
  if(examenActivo || misionActiva || diariaActiva)
    return alert('🚫 Termina lo que estás haciendo primero.');
  nivelActual = nivel = el('nivel').value;
  lsSet('nivel_sqljourney', nivelActual);
  guardar();
  siguiente();
}
function resetear(){
  try{ localStorage.removeItem('mazoSQLJourney_' + nivelActual); }catch(e){}
  siguiente();
}
if(el('nivel')) el('nivel').value = nivelActual;
aplicarTema();
guardar();
actualizarBurbujaRacha();
siguiente();
iniciarFirebase();
// ===== PARCHE BOTON SIGUIENTE - PEGALO AL FINAL =====
function cablearBotonSiguiente(){
  var b = el('btnSiguiente');
  if(!b) return;
  b.disabled = false;
  b.onclick = function(e){
    if(e) e.preventDefault();
    intentarSiguiente();
  };
  // por si tu HTML lo tiene como type=submit y te recarga la pagina
  b.type = 'button';
}
// Cablealo cada vez que cambia de paso
var _origMostrarPaso = mostrarPasoMision;
mostrarPasoMision = function(){ _origMostrarPaso(); cablearBotonSiguiente(); el('btnSiguiente').disabled = true; el('btnSiguiente').textContent = 'SIGUIENTE ➜ 🔒'; };
var _origChecarMision = checarMision;
checarMision = function(v){ _origChecarMision(v); cablearBotonSiguiente(); el('btnSiguiente').disabled = false; el('btnSiguiente').textContent = 'SIGUIENTE PASO ➜'; };
cablearBotonSiguiente();
// ===== FIX TAP CELULAR - PEGALO AL FINAL =====
function fixTapCelular(){
  var botones = [el('btnSiguiente')].concat(Array.from(document.querySelectorAll('#opciones .btn')));
  botones.forEach(function(b){
    if(!b || b.dataset.tapFix) return;
    b.dataset.tapFix = "1";
    b.style.touchAction = "manipulation";
    b.style.pointerEvents = "auto";
    function hacerTap(e){
      if(e) e.preventDefault();
      intentarSiguiente();
    }
    b.addEventListener('touchend', hacerTap, {passive:false});
    b.addEventListener('click', function(e){
      // si ya lo hizo el touch, no lo dupliques
      if(b.dataset.yaTap === "1"){ b.dataset.yaTap = "0"; return; }
      hacerTap(e);
    });
    b.addEventListener('touchstart', function(){ b.dataset.yaTap = "1"; });
  });
  // que la burbuja de racha no te tape el boton
  var burb = el('burbujaRacha');
  if(burb) burb.style.pointerEvents = "auto";
}
setInterval(fixTapCelular, 500);
fixTapCelular();

