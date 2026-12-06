// ===== TEMAS + REDENCIÓN + NIVEL GUARDADO - CORREGIDO =====
let temaActual = localStorage.getItem('tema_sqljourney') || 'base';
let temasComprados = JSON.parse(localStorage.getItem('temas_sqljourney') || '["base"]');
let temaPendiente = null;
let nivelActual = localStorage.getItem('nivel_sqljourney') || 'intro';
let nivel = nivelActual;

const PRECIOS_TEMA = { base:0, matrix:200, gameboy:300, fontanero:400, erizo:500, castillo:600, comepuntos:700, invasor:800, burbuja:900, bloques:1000, leyenda:1100, cazador:1200 };

function aplicarTema(){
  document.body.setAttribute('data-tema', temaActual);
  let sel = document.getElementById('selectorTema');
  if(sel) sel.value = temaActual;
}
function cambiarTema(nuevo){
  if(!temasComprados.includes(nuevo)){
    temaPendiente = nuevo;
    ('🔒 Ese tema cuesta ' + PRECIOS_TEMA[nuevo] + ' XP. Dale al botón 🛒 para comprarlo.');
    return;
  }
  temaPendiente = null;
  temaActual = nuevo;
  localStorage.setItem('tema_sqljourney', temaActual);
  aplicarTema();
}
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
  aplicarTema(); guardar();
  alert('🎉 Tema ' + sel + ' desbloqueado y aplicado!');
}

// ===== REDENCIÓN =====
var redencion = { activa:false, usada:false, antes:0, pregunta:null };

function normalizarSQL(s){ return (s||'').toLowerCase().replace(/\s+/g,' ').replace(/;\s*$/,'').trim(); }

function mostrarRedencion(r){
  if(redencion.usada){ racha = 0; redencion.usada = false; guardar(); return; }
  redencion.antes = r; redencion.activa = true;
  var hechos = getHechos().slice(-5);
  var nivelR = hechos[Math.floor(Math.random()*hechos.length)];
  var arr = PASOS_POR_NIVEL[nivelR] || PASOS_POR_NIVEL['intro'];
  redencion.pregunta = arr[Math.floor(Math.random()*arr.length)];
  // ✅ CORREGIDO - SIN DUPLICADO, ya no lleva "🔥 REDENCIÓN -" adelante
  // El título ya está en el HTML: <b>🔥 REDENCIÓN - 1 OPORTUNIDAD POR RACHA</b>
  el('redencionPregunta').textContent = 'Perdiste tu racha de ' + r + ' - Contesta para quedarte en ' + Math.floor(r/2) + ': ' + redencion.pregunta.q;
  el('redencionInput').value = '';
  el('redencionBox').style.display = 'block';
  el('redencionInput').focus();
}

function responderRedencion(){
  var ok = normalizarSQL(el('redencionInput').value) === normalizarSQL(redencion.pregunta.r);
  el('redencionBox').style.display = 'none';
  redencion.activa = false; redencion.usada = true;
  if(ok){
    racha = Math.floor(redencion.antes / 2);
    alert('🔥 REDENCIÓN LOGRADA! Te quedas en ' + racha + ' de ' + redencion.antes);
  } else {
    racha = 0; redencion.usada = false;
    alert('💀 REDENCIÓN FALLIDA. Racha a 0.');
  }
  guardar();
}

function cerrarRedencion(){
  el('redencionBox').style.display = 'none';
  redencion.activa = false; redencion.usada = false;
  racha = 0; guardar();
}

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

function prestigioActual(){var n = Math.floor(nivelesCompletados / 5);if(n > 12) n = 12;return n;}

// ===== FIX NIVEL - PARA QUE EL RELOAD NO REGRESE A 1 =====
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

function abrirStats(){
  var todos = document.querySelectorAll('#statsModal');
  for(var i = 1; i < todos.length; i++) todos[i].remove();
  let m = el('statsModal');
  if(!m){
    m = document.createElement('div');
    m.id = 'statsModal';
    m.className = 'modalStats';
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
    m.onclick = function(e){ if(e.target === m) cerrarStats(); };document.body.appendChild(m);}actualizarStatsUI();m.style.display = 'flex';
}
function cerrarStats(){ let m = el('statsModal'); if(m) m.style.display = 'none'; }

const firebaseConfig = { apiKey:"AIzaSyDLoXuNOGleHk6xwMpGMAkzBIL3H6qS6oc", authDomain:"sql-journey-7b207.firebaseapp.com", projectId:"sql-journey-7b207", storageBucket:"sql-journey-7b207.firebasestorage.app", messagingSenderId:"871790996919", appId:"1:871790996919:web:97392da49ca11b9e60cc32" };
let auth = null, db = null, usuarioActual = null, cargandoNube = false;

function iniciarFirebase(){
  try{
    if(typeof firebase === 'undefined') return;
    firebase.initializeApp(firebaseConfig);
    auth = firebase.auth(); db = firebase.firestore();
    auth.onAuthStateChanged(u => {
      if(u){
        usuarioActual = u;
        el('btnLogin').textContent = '✅ ' + (u.displayName ? u.displayName.split(' ')[0] : 'YO');
        cargarDesdeNube();
      } else {
        usuarioActual = null;
        el('btnLogin').textContent = '🔑 ENTRAR CON GOOGLE';
      }
    });
  }catch(e){}
}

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

      // ✅ Poner el selector y el tema en lo que bajó de la nube
      if(el('nivel')) el('nivel').value = nivelActual;aplicarTema();guardar();} else {guardarEnNube();}cargandoNube = false;}).catch(() => cargandoNube = false);}

document.addEventListener('copy', e => {if(e.target.closest && e.target.closest('.nocopy,#msg,#pregunta')){e.preventDefault();try{ e.clipboardData.setData('text/plain','🚫 EN SQL JOURNEY NO SE COPIA, SE TIPEA.'); }catch(err){}}});
document.addEventListener('contextmenu', e => { if(e.target.closest && e.target.closest('.nocopy')) e.preventDefault(); });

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
        o.type = tipo || 'sawtooth';
        o.frequency.setValueAtTime(f1, c.currentTime);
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

function prestigioActual(){ return Math.min(12, examenesPasados); }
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
  lsSet('nivel_sqljourney', nivelActual); // ✅ ESTA LÍNEA FALTABA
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
var misionActiva = false, misionIdx = -1;
var diariaActiva = false, diariaPreguntas = [], diariaIdx = 0, diariaScore = 0, diariaTotal = 7, diariaNecesario = 5;

function hoyStr(){ var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
function diariaHechaHoy(){ return lsGet('diariaFecha_sqljourney', '') === hoyStr(); }
function mostrarDiariaBox(){var db=el('diariaBox');db.style.display='block';if(diariaHechaHoy()){db.innerHTML='✅ MISIÓN DIARIA COMPLETADA HOY - Vuelve mañana por otra. Diaria hechas: '+(stats.diariaHechas||0);}else{db.innerHTML='📅 MISIÓN DIARIA DISPONIBLE - Mini proyecto de 7 pasos con tus niveles guardados - 5/7 para pasar +50 XP';}}
var MISIONES=[
{id:'R1',tier:'RECLUTA',unlock:10,titulo:'RECLUTA 1 - Filtra a los pros',historia:'Un estudio indie te contrata: "Saca solo a los players pros."',q:'Saca todo de players donde level > 10. Tipea:',r:'SELECT * FROM players WHERE level > 10',usa:['WHERE']},
{id:'R2',tier:'RECLUTA',unlock:10,titulo:'RECLUTA 2 - Busca por alias',historia:'El gremio te pide encontrar players que empiezan con N.',q:'Saca todo de players donde nickname LIKE N%. Tipea:',r:"SELECT * FROM players WHERE nickname LIKE 'N%'",usa:['LIKE']},
{id:'R3',tier:'RECLUTA',unlock:10,titulo:'RECLUTA 3 - Rango medio',historia:'Necesitan players de nivel medio para un torneo.',q:'Saca todo de players donde level BETWEEN 10 AND 20. Tipea:',r:'SELECT * FROM players WHERE level BETWEEN 10 AND 20',usa:['BETWEEN']},
{id:'R4',tier:'RECLUTA',unlock:10,titulo:'RECLUTA 4 - Top por gremio',historia:'Quieren ver a Nova, Rex y Kai para el equipo.',q:'Saca todo de players donde nickname IN (Nova, Rex, Kai). Tipea:',r:"SELECT * FROM players WHERE nickname IN ('Nova', 'Rex', 'Kai')",usa:['IN']},
{id:'R5',tier:'RECLUTA',unlock:10,titulo:'RECLUTA 5 - aliass limpios',historia:'El cliente quiere ver nickname como alias.',q:'Saca nickname como alias de players. Tipea:',r:'SELECT nickname AS alias FROM players',usa:['AS']},
{id:'G1',tier:'GREMIO',unlock:15,titulo:'GREMIO 1 - Quien SI jugo',historia:'Junta players con matches, solo los que SI jugaron.',q:'Junta players con matches INNER JOIN. Tipea:',r:'SELECT players.nickname, matches.score FROM players INNER JOIN matches ON players.id = matches.player_id',usa:['INNER JOIN']},
{id:'G2',tier:'GREMIO',unlock:15,titulo:'GREMIO 2 - Quien NUNCA jugo',historia:'El jefe quiere TODOS los players aunque no hayan jugado.',q:'Junta players con matches LEFT JOIN. Tipea:',r:'SELECT players.nickname, matches.score FROM players LEFT JOIN matches ON players.id = matches.player_id',usa:['LEFT JOIN']},
{id:'G3',tier:'GREMIO',unlock:15,titulo:'GREMIO 3 - Junta listas',historia:'Pega dioses y campeones sin repetidos.',q:'Pega nickname de gods y champions UNION. Tipea:',r:'SELECT nickname FROM gods UNION SELECT nickname FROM champions',usa:['UNION']},
{id:'G4',tier:'GREMIO',unlock:15,titulo:'GREMIO 4 - Maestro y aprendiz',historia:'Saca assassin y su mentor de la misma tabla.',q:'Saca assassin y mentor de assassins. Tipea:',r:'SELECT a.nickname AS assassin, b.nickname AS mentor FROM assassins a JOIN assassins b ON a.mentor_id = b.id',usa:['AUTOJOIN']},
{id:'G5',tier:'GREMIO',unlock:15,titulo:'GREMIO 5 - Cuenta tu ejercito',historia:'Cuenta warriors por guild para el reporte.',q:'Cuenta warriors por guild. GROUP BY. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild',usa:['GROUP BY']},
{id:'J1',tier:'JEFE FINAL',unlock:18,titulo:'JEFE FINAL 1 - Ranking',historia:'Entrevista real: ranking de gremios con mas de 2 warriors.',q:'Saca guild con mas de 2 warriors, ordenado DESC. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild HAVING COUNT(*) > 2 ORDER BY COUNT(*) DESC',usa:['GROUP BY','HAVING','ORDER BY']},
{id:'J2',tier:'JEFE FINAL',unlock:18,titulo:'JEFE FINAL 2 - Proyecto indie',historia:'Te piden el reporte completo: players con level > 10, agrupados y ordenados.',q:'Saca guild, COUNT(*) de warriors con power > 50, solo guilds con mas de 1, ordenado DESC. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors WHERE power > 50 GROUP BY guild HAVING COUNT(*) > 1 ORDER BY COUNT(*) DESC',usa:['WHERE','GROUP BY','HAVING','ORDER BY']},
{id:'J3',tier:'JEFE FINAL',unlock:18,titulo:'JEFE FINAL 3 - Boss de Bosses',historia:'El cliente final: "Dame los players top, sin repetidos, ordenados." Tu decides la query.',q:'Saca DISTINCT guild de warriors ordenado por guild ASC. Tipea:',r:'SELECT DISTINCT guild FROM warriors ORDER BY guild ASC',usa:['DISTINCT','ORDER BY']}
];
function mostrarMisionBox(){var mb=el('misionBox');mb.style.display='block';var hechas=misionesHechas.length;if(nivelesCompletados<10){mb.innerHTML='🎯 MISIONES 🔒 - Se desbloquean en Nivel 10. Llevas '+nivelesCompletados+'/10 niveles. Misiones: '+hechas+'/13';}else if(nivelesCompletados<15){mb.innerHTML='🎯 MISIONES - RECLUTA DESBLOQUEADO ✅ (5/5) - GREMIO en Nivel 15 - Misiones: '+hechas+'/13';}else if(nivelesCompletados<18){mb.innerHTML='🎯 MISIONES - RECLUTA + GREMIO DESBLOQUEADOS ✅ - JEFE FINAL en Nivel 18 - Misiones: '+hechas+'/13';}else{mb.innerHTML='🎯 MISIONES - TODO DESBLOQUEADO 🔥 - Misiones: '+hechas+'/13';}}
function abrirMisiones(){if(examenActivo||misionActiva||diariaActiva) return alert('Termina lo que estas haciendo primero.');var html='<div style="text-align:left;line-height:1.8">';MISIONES.forEach(function(m,i){var desbloq=nivelesCompletados>=m.unlock;var hecha=misionesHechas.includes(m.id);html+='<div style="border:1px solid '+(hecha?'#00ff9d':desbloq?'#ffe600':'#333')+';padding:10px;margin:8px 0;background:#000"><b>'+(hecha?'✅ ':desbloq?'▶ ':'🔒 ')+m.titulo+'</b><br><span style="color:#ccc;font-size:12px">'+m.historia+'</span><br><button class="btnMision" '+(desbloq?'onclick="iniciarMision('+i+')"':'disabled')+'>'+(hecha?'REPETIR':'JUGAR')+' - '+(desbloq?'DESBLOQUEADO':'NIVEL '+m.unlock)+'</button></div>';});html+='<button class="btn" onclick="siguiente()">VOLVER A NIVELES</button></div>';el('tema').textContent='🎯 MISIONES - '+misionesHechas.length+'/13';el('pregunta').innerHTML='Elige tu mision. Son casos de vida real, tipo entrevista, pero con skin de juego.';el('opciones').innerHTML=html;el('msg').textContent='';}
function iniciarMision(i){var m=MISIONES[i];if(nivelesCompletados<m.unlock) return alert('🔒 Necesitas Nivel '+m.unlock+'. Llevas '+nivelesCompletados+'.');misionActiva=true;misionIdx=i;respondido=false;el('tema').textContent='🎯 MISION '+m.tier+' - '+m.titulo;el('pregunta').innerHTML=m.historia+'<br><br>'+m.q;el('esquemaBox').style.display='block';resp=m.r;respReal=m.r;modo='type';window._lastOpts=null;renderOpciones(false);el('btnSiguiente').disabled=true;el('btnSiguiente').textContent='SIGUIENTE ➜ 🔒';}
function checarMision(val){if(respondido) return;var ok=norm(val||'')===norm(respReal);respondido=true;if(ok){xp+=30;racha++;if(!misionesHechas.includes(MISIONES[misionIdx].id)) misionesHechas.push(MISIONES[misionIdx].id);el('msg').innerHTML='<span class="good">✅ MISION COMPLETADA! +30 XP - '+MISIONES[misionIdx].titulo+'</span>';sonidoGamer('mario');}else{racha=0;el('msg').innerHTML='<span class="bad">❌ NO JALO - Correcta era:<br><code>'+respReal+'</code></span>';sonidoGamer('mal');}el('btnSiguiente').disabled=false;el('btnSiguiente').textContent='SIGUIENTE MISION ➜';guardar();}
function getMazo(n){try{var m=JSON.parse(lsGet('mazoSQLJourney_'+n,'null'));if(m&&m.length&&m.length<=50)return m}catch(e){}var a=[];for(var i=0;i<50;i++)a.push(i);return mez(a)}
function sacarId(n){var tot=50;if(forzado!==null){var f=forzado;forzado=null;var mm=getMazo(n);var ix=mm.indexOf(f);if(ix!==-1)mm.splice(ix,1);lsSet('mazoSQLJourney_'+n,JSON.stringify(mm));el('contador').textContent='Ejercicio REPETIDO';return f}var m=getMazo(n);var id=m.shift();if(!m.length){if(n!=='maestro'&&!nivelesHechos.includes(n))nivelesCompletados++;marcarNivelHecho(n);lsSet('nivelesCompletados_sqljourney',nivelesCompletados);m=[];for(var i=0;i<tot;i++)m.push(i);m=mez(m);setTimeout(()=>{alert('🎉 NIVEL COMPLETADO AL 100%! Llevas '+nivelesCompletados+' niveles.');guardar()},300)}lsSet('mazoSQLJourney_'+n,JSON.stringify(m));el('contador').textContent='Ejercicio '+(tot-m.length)+' / '+tot+' - Quedan '+m.length;el('barra').style.width=((tot-m.length)/tot*100)+'%';return id}
function norm(s){return s.toLowerCase().replace(/["“”]/g,"'").replace(/[‘’´`]/g,"'").replace(/;/g,'').replace(/\s+/g,' ').replace(/\s*,\s*/g,', ').replace(/\s*\(\s*/g,' ( ').replace(/\s*\)\s*/g,' ) ').replace(/\s+/g,' ').trim()}
function pk(a,i){return a[i%a.length]}
var TABLAS=[{t:'players',c:['id','nickname','level','xp','created_at']},{t:'warriors',c:['id','nickname','power','guild']},{t:'weapons',c:['id','name','damage','rarity']},{t:'matches',c:['id','player_id','score','result','played_at']},{t:'champions',c:['id','nickname','role','power']},{t:'gods',c:['id','nickname','pantheon','power']},{t:'heroes',c:['id','nickname','class','level']},{t:'assassins',c:['id','nickname','mentor_id','stealth']},{t:'bosses',c:['id','name','hp','dungeon']},{t:'quests',c:['id','title','reward','difficulty']}];
function numCol(T){return T.t=='weapons'?'damage':T.t=='matches'?'score':['warriors','champions','gods'].includes(T.t)?'power':T.t=='bosses'?'hp':T.t=='quests'?'reward':'level'}
function txtCol(T){return T.t=='weapons'||T.t=='bosses'?'name':T.t=='quests'?'title':'nickname'}
function MC(q,correct,others,h){return {q,modo:'mc',opts:mez([correct].concat(others)),resp:correct,h}}
function TY(q,r,h){return {q,modo:'type',resp:r,h}}
function VF(q,esVerdadero,h){return MC('V o F: '+q, esVerdadero?'Verdadero':'Falso', [esVerdadero?'Falso':'Verdadero'], h)}
function Q(q,correct,a,b,h){return MC(q,correct,[a,b],h)}
var TEORIA={intro:[Q('¿Que es SQL?','Lenguaje para manejar bases de datos','Un videojuego','Un tipo de Excel','SQL = Structured Query Language.'),Q('¿Que es una base de datos?','Un conjunto organizado de datos, como tu inventario de armas','Una carpeta de fotos','Una pagina web','Datos en tablas. Ej: players.'),Q('¿Que es una tabla?','Conjunto de filas y columnas, como la tabla de players','Un mueble','Un archivo de Word','Tabla = filas + columnas.'),Q('¿Que es una fila?','Un registro completo, como un player','Una columna','Una BD','Fila = un registro.'),Q('¿Que es una columna?','Un campo / atributo, como nickname o level','Una fila','Una tabla','Columna = campo.'),Q('¿Que es un campo?','Lo mismo que una columna, un atributo','Una fila','Una tabla','Campo = columna. Ej: nickname.'),Q('¿Que es un registro?','Lo mismo que una fila, un dato completo','Una columna','Una tabla','Registro = fila.'),Q('¿Que hace SELECT?','Muestra / consulta datos','Borra datos','Crea tabla','SELECT = consultar.'),Q('¿Que hace FROM?','Indica de que tabla sacar datos','Filtra','Ordena','SELECT ... FROM players.'),Q('¿Que significa SELECT * ?','Selecciona TODAS las columnas','Nada','Solo id','* = todo.'),VF('Una tabla tiene filas y columnas.',true,'Verdadero.'),VF('SELECT * trae todas las columnas.',true,'Verdadero.'),VF('FROM indica de que tabla sacar datos.',true,'Verdadero.'),VF('Una fila es lo mismo que un registro.',true,'Verdadero.'),VF('Una columna es lo mismo que un campo.',true,'Verdadero.'),VF('SQL es un lenguaje para manejar bases de datos.',true,'Verdadero.'),VF('SELECT borra datos.',false,'Falso. SELECT solo muestra.'),VF('Una base de datos es una carpeta de fotos.',false,'Falso. Es datos organizados.'),Q('¿Que es un dato?','Un valor guardado, como un nickname o un level','Una tabla','Un comando','Dato = valor.'),Q('¿Para que sirve SQL?','Para consultar, guardar y organizar datos','Para jugar','Para navegar','SQL = manejar datos.'),Q('¿Que tabla usamos para jugadores?','players','users','department','En SQL Journey usamos players.'),Q('¿Que tabla usamos para guerreros?','warriors','employees','products','warriors = guerreros.'),Q('¿Que es un valor?','Un dato concreto, como 18 o Nova','Una tabla','Un comando','Valor = dato. Ej: 18.'),Q('¿Que es una llave primaria?','Un campo que identifica a cada fila sin repetirse','Una columna cualquiera','Una tabla','PRIMARY KEY = id unico.'),Q('¿Que es una llave foranea?','Un campo que apunta al id de otra tabla','Un campo cualquiera','Una tabla borrada','FOREIGN KEY = conecta tablas.')],distinct:[Q('¿Que hace DISTINCT?','Muestra solo valores unicos','Muestra todo','Borra para siempre','SELECT DISTINCT guild FROM warriors.'),Q('¿Donde va DISTINCT?','Despues de SELECT, antes de la columna','Despues de WHERE','Al final','SELECT DISTINCT col FROM tabla.'),Q('¿Que quita DISTINCT?','Los duplicados','Las filas vacias','Las tablas','DISTINCT = sin repetidos.'),VF('DISTINCT quita duplicados.',true,'Verdadero.'),VF('DISTINCT borra datos para siempre.',false,'Falso. Solo los oculta.'),VF('SELECT DISTINCT guild FROM warriors trae guilds sin repetir.',true,'Verdadero.'),Q('¿Para que sirve DISTINCT en un juego?','Para ver guilds sin repetir','Para borrar players','Para ordenar','Ver valores unicos.'),Q('¿Que pasa si no usas DISTINCT?','Te salen valores repetidos','No sale nada','Se borra todo','Sin DISTINCT hay duplicados.'),VF('DISTINCT y UNION hacen lo mismo.',false,'Falso. DISTINCT quita duplicados, UNION pega resultados.'),Q('¿Cual es la sintaxis correcta?','SELECT DISTINCT guild FROM warriors','SELECT guild DISTINCT FROM warriors','DISTINCT SELECT guild','SELECT DISTINCT col FROM tabla.')],where:[Q('¿Que hace WHERE?','Filtra filas','Ordena','Crea tabla','WHERE va despues de FROM.'),Q('¿Que hace IS NULL?','Busca filas donde el campo esta vacio','Busca filas llenas','Suma','IS NULL = esta vacio.'),Q('¿Que hace IS NOT NULL?','Busca filas donde el campo SI tiene valor','Busca filas vacias','Suma','IS NOT NULL = si tiene valor.'),Q('¿Que operadores puedes usar en WHERE?','> < = >= <= !=','Solo =','Solo AND','Comparadores.'),VF('WHERE va despues de FROM.',true,'Verdadero.'),VF('WHERE filtra filas antes de agrupar.',true,'Verdadero. WHERE antes de GROUP BY.'),VF('IS NULL busca filas vacias.',true,'Verdadero.'),Q('¿Donde va WHERE?','Despues de FROM, antes de GROUP BY','Despues de ORDER BY','Antes de SELECT','SELECT - FROM - WHERE - GROUP BY.'),Q('¿Que hace WHERE level > 10?','Trae solo players con level mayor a 10','Trae todos','Borra','Filtra.'),VF('WHERE level = 18 trae solo level 18.',true,'Verdadero.')],combo:[Q('¿AND significa?','Y - las dos deben cumplirse','O - una','No - niega','AND = Y.'),Q('¿OR significa?','O - con que una se cumpla basta','Y - las dos','No - niega','OR es mas permisivo.'),Q('¿Que hace NOT?','Niega una condicion','Suma','Filtra con lista','NOT = lo contrario.'),VF('AND exige que se cumplan las 2 condiciones.',true,'Verdadero.'),VF('OR exige que se cumplan las 2 condiciones.',false,'Falso. OR = con una basta.'),VF('NOT (level > 10) trae level <= 10.',true,'Verdadero. NOT niega.'),Q('¿Que pasa con WHERE level > 18 AND level < 30?','Solo filas que cumplan LAS DOS','Filas que cumplan UNA','Ninguna','AND exige las dos.'),Q('¿Que pasa con WHERE level > 18 OR level < 10?','Filas que cumplan UNA de las dos','Solo las 2','Ninguna','OR es permisivo.'),Q('¿Que hace NOT?','Invierte el resultado','Suma','Ordena','NOT = no.'),VF('NOT niega la condicion.',true,'Verdadero.')],paren:[Q('¿Que hacen los parentesis?','Agrupan y dan prioridad','Decorar','Borrar','Primero lo del parentesis.'),Q('¿Que se resuelve primero en (A AND B) OR C?','Lo del parentesis','Lo de afuera','Todo igual','Parentesis = prioridad.'),VF('(A OR B) AND C primero hace A OR B.',true,'Verdadero.'),VF('Sin parentesis, AND tiene mas prioridad que OR.',true,'Verdadero.'),Q('¿Para que sirven los parentesis en SQL?','Para dejar claro que va primero','Para decorar','Para borrar','Claridad y prioridad.'),Q('¿Que pasa si no usas parentesis?','SQL usa su prioridad y puede dar otro resultado','No pasa nada','Se borra','Mejor pon parentesis.'),VF('Los parentesis cambian el orden de evaluacion.',true,'Verdadero.'),Q('¿Cual se hace primero? (level > 10 OR level < 5) AND guild = Nova','Lo del parentesis','Lo de afuera','Todo igual','Parentesis primero.'),Q('¿Que significa (A AND B)?','A y B deben cumplirse','A o B','Ninguna','AND dentro del parentesis.'),VF('Parentesis = prioridad.',true,'Verdadero.')],in:[Q('¿Que hace IN?','Busca en una lista de valores','Suma','Busca texto','IN = en una lista.'),Q('¿Que hace NOT IN?','Trae lo que NO esta en la lista','Trae lo que SI esta','Suma','NOT IN = fuera de la lista.'),Q('¿Cual es la sintaxis de IN?','WHERE level IN (18, 20, 25)','WHERE level = 18, 20','WHERE IN level','IN (valores).'),VF('IN busca en una lista.',true,'Verdadero.'),VF('NOT IN trae lo que NO esta en la lista.',true,'Verdadero.'),VF('IN (18, 20) es lo mismo que level=18 OR level=20.',true,'Verdadero. IN es un OR corto.'),Q('¿Para que sirve IN en un juego?','Para buscar varios levels o nicknames a la vez','Para sumar','Para ordenar','Lista.'),Q('¿Que trae WHERE nickname IN (Nova, Rex)?','Solo Nova y Rex','Todos menos ellos','Ninguno','Solo la lista.'),Q('¿Que trae WHERE level NOT IN (18, 20)?','Todos menos 18 y 20','Solo 18 y 20','Ninguno','NOT IN = fuera.'),VF('NOT IN es lo contrario de IN.',true,'Verdadero.')],between:[Q('¿Que hace BETWEEN?','Busca entre dos valores, incluye los extremos','Busca en una lista','Busca texto','BETWEEN incluye extremos.'),Q('¿Que hace NOT BETWEEN?','Trae lo que NO esta entre esos 2 valores','Trae lo que SI esta','Busca texto','NOT BETWEEN = fuera del rango.'),VF('BETWEEN incluye los extremos.',true,'Verdadero. BETWEEN 10 AND 20 incluye 10 y 20.'),VF('NOT BETWEEN trae lo que esta fuera del rango.',true,'Verdadero.'),Q('¿Cual es la sintaxis?','WHERE level BETWEEN 10 AND 20','WHERE level IN 10-20','WHERE BETWEEN level','BETWEEN a AND b.'),Q('¿Que trae BETWEEN 10 AND 20?','Del 10 al 20 incluyendo 10 y 20','Solo 10','Solo 20','Rango completo.'),Q('¿Que trae NOT BETWEEN 10 AND 20?','Menor a 10 o mayor a 20','Del 10 al 20','Solo 10','Fuera del rango.'),Q('¿BETWEEN sirve para fechas?','Si, tambien para fechas','No, solo numeros','No, solo texto','BETWEEN sirve para fechas y numeros.'),VF('BETWEEN 10 AND 20 es lo mismo que level>=10 AND level<=20.',true,'Verdadero.'),Q('¿Que es mas corto? BETWEEN o >= AND <= ?','BETWEEN','>= AND <=','Son iguales','BETWEEN es mas corto.')],like:[Q('¿Que hace LIKE?','Busca texto que se parezca','Busca en lista','Suma','LIKE + % y _.'),Q('¿Que significa % en LIKE?','Cualquier cantidad de letras','Una sola letra','Un numero','% = muchas letras.'),Q('¿Que significa _ en LIKE?','Una sola letra','Muchas letras','Un numero','_ = exactamente una letra.'),Q('¿Que hace NOT LIKE?','Trae lo que NO se parece al texto','Trae lo que SI se parece','Suma','NOT LIKE = que no coincida.'),VF('LIKE busca texto parecido.',true,'Verdadero.'),VF('NOT LIKE trae lo que NO coincide.',true,'Verdadero.'),Q('¿Que trae nickname LIKE N%?','Nicknames que empiezan con N','Que terminan con N','Que tienen N','N% = empieza con N.'),Q('¿Que trae nickname LIKE %a?','Nicknames que terminan con a','Que empiezan con a','Que tienen a','%a = termina con a.'),Q('¿Que trae nickname LIKE %ov%?','Nicknames que tienen ov en medio','Que empiezan con ov','Que terminan con ov','%ov% = contiene ov.'),VF('_ es una sola letra y % son muchas.',true,'Verdadero.')],alias:[Q('¿Que hace AS?','Pone un alias a columna o tabla','Filtra','Suma','AS = alias.'),Q('¿AS cambia la tabla real?','No, solo cambia como se ve en el resultado','Si, la cambia','La borra','AS no cambia nada real.'),VF('AS es solo un alias.',true,'Verdadero.'),VF('SELECT nickname AS alias cambia el nombre en el resultado.',true,'Verdadero.'),Q('¿Para que sirve AS en un juego?','Para mostrar nickname como alias','Para borrar','Para filtrar','alias.'),Q('¿Cual es la sintaxis?','SELECT nickname AS alias FROM players','SELECT AS nickname','SELECT nickname FROM AS','SELECT col AS alias.'),Q('¿Se puede usar AS con tablas?','Si, tambien con tablas','No, solo columnas','No, nunca','AS sirve para tablas tambien.'),VF('AS no cambia la tabla real.',true,'Verdadero.'),Q('¿Que es un alias?','Un apodo','Un filtro','Una suma','Alias = alias.'),Q('¿Que hace SELECT damage AS dano FROM weapons?','Muestra damage como dano','Borra damage','Filtra','alias.')],math:[Q('¿Que hace % en SQL? Ej: 10 % 3','Da el resto de la division, 1','Da porcentaje','Da error','% = modulo.'),Q('¿Que hace UPPER?','Convierte el texto a MAYUSCULAS','A minusculas','Cuenta letras','UPPER = MAYUSCULAS.'),Q('¿Que hace LOWER?','Convierte el texto a minusculas','A mayusculas','Cuenta letras','LOWER = minusculas.'),Q('¿Que hace LENGTH?','Cuenta cuantos caracteres tiene el texto','Suma numeros','Cuenta filas','LENGTH = largo del texto.'),VF('10 % 3 = 1.',true,'Verdadero. Sobra 1.'),VF('UPPER convierte a mayusculas.',true,'Verdadero.'),VF('LENGTH cuenta caracteres.',true,'Verdadero.'),Q('¿Que hace damage * 1.16?','Multiplica damage por 1.16','Suma','Resta','Operacion.'),Q('¿Que hace damage % 2 = 0?','Busca damage par','Busca damage impar','Suma','Par = resto 0.'),Q('¿Se pueden hacer cuentas en SELECT?','Si, dentro del SELECT','No, nunca','Solo en WHERE','Si se puede.')],round:[Q('¿Que hace ROUND(damage, 2)?','Redondea a 2 decimales','Redondea a entero','Borra decimales','ROUND(col, 2) = 2 decimales.'),Q('¿Que hace ROUND(damage, 0)?','Redondea a entero sin decimales','A 2 decimales','Borra','ROUND(col, 0) = entero.'),VF('ROUND redondea.',true,'Verdadero.'),VF('ROUND(damage, 2) deja 2 decimales.',true,'Verdadero.'),Q('¿Para que sirve ROUND en un juego?','Para dejar el damage con pocos decimales','Para borrar','Para filtrar','Redondear.'),Q('¿Cual es la sintaxis?','SELECT ROUND(damage, 2) FROM weapons','SELECT damage ROUND','SELECT ROUND FROM damage','SELECT ROUND(col, decimales).'),Q('¿Que hace ROUND(3.567, 2)?','Deja 3.57','Deja 3.5','Deja 3','Redondea a 2.'),VF('ROUND(3.567, 0) = 4.',true,'Verdadero.'),VF('ROUND cambia la tabla real.',false,'Falso. Solo el resultado.'),Q('¿Que hace ROUND con 1 decimal?','ROUND(col, 1)','ROUND(col, 0)','ROUND(col, 2)','ROUND(col, 1).')],fechas:[Q('¿Que hace julianday(fecha)?','Convierte la fecha a numero para poder restarla','Saca el año','Saca el mes','julianday() sirve para restar fechas.'),Q('¿Que hace YEAR(fecha)?','Saca solo el año','Saca el mes','Saca el dia','YEAR = año.'),Q('¿Que hace MONTH(fecha)?','Saca solo el mes','Saca el año','Saca el dia','MONTH = mes.'),VF('Las fechas van entre comillas.',true,'Verdadero. 2024-01-01 va con comillas.'),VF('julianday sirve para restar fechas.',true,'Verdadero.'),Q('¿Como se restan fechas?','julianday(fecha2) - julianday(fecha1)','fecha2 - fecha1','fecha2 + fecha1','julianday para restar.'),Q('¿Que formato tiene una fecha?','aaaa-mm-dd','dd-mm-aaaa','mm-dd-aaaa','aaaa-mm-dd.'),Q('¿Que hace BETWEEN con fechas?','Busca fechas entre 2 fechas','Busca numeros','Busca texto','BETWEEN con fechas.'),VF('YEAR(played_at) = 2024 trae solo 2024.',true,'Verdadero.'),Q('¿Que hace MONTH = 5?','Trae solo mayo','Trae solo 2024','Trae todo','5 = mayo.')],joins:[Q('¿Que hace INNER JOIN?','Junta 2 tablas, solo los que tienen pareja','Trae todos aunque no tengan pareja','Pega resultados','INNER = solo parejas.'),Q('¿Que hace LEFT JOIN?','Trae TODOS los de la izquierda, aunque no tengan pareja','Solo parejas','Pega resultados','LEFT = izquierda completa.'),Q('¿Que hace ON en un JOIN?','Dice como se conectan las 2 tablas','Filtra','Ordena','ON = conexion.'),VF('INNER JOIN solo trae parejas.',true,'Verdadero.'),VF('LEFT JOIN trae todos los de la izquierda.',true,'Verdadero.'),Q('¿Que es un JOIN?','Juntar 2 tablas por una columna en comun','Pegar resultados','Filtrar','JOIN = juntar horizontal.'),Q('¿Que es la llave foranea en un JOIN?','La columna que conecta con el id de otra tabla','Una columna cualquiera','Una tabla','FK = conexion.'),VF('JOIN pega horizontal y UNION pega vertical.',true,'Verdadero.'),Q('¿Que hace ON players.id = matches.player_id?','Conecta players con matches','Filtra','Ordena','ON conecta.'),Q('¿Cual JOIN trae todos aunque no tengan pareja?','LEFT JOIN','INNER JOIN','UNION','LEFT JOIN.')],union:[Q('¿Que hace UNION?','Pega 2 resultados uno abajo del otro, sin repetidos','Junta por columna','Filtra','UNION = sin duplicados.'),Q('¿Que hace UNION ALL?','Pega 2 resultados con repetidos','Pega sin repetidos','Junta por columna','UNION ALL = con duplicados.'),Q('¿Cuantas columnas deben tener los 2 SELECT en UNION?','La misma cantidad','No importa','Solo 1','Mismo numero de columnas.'),VF('UNION quita repetidos.',true,'Verdadero.'),VF('UNION ALL si deja repetidos.',true,'Verdadero.'),Q('¿UNION pega horizontal o vertical?','Vertical, uno abajo del otro','Horizontal','No pega','UNION = vertical.'),Q('¿Que es mas rapido, UNION o UNION ALL?','UNION ALL, porque no quita duplicados','UNION','Son iguales','UNION ALL es mas rapido.'),VF('UNION y JOIN son lo mismo.',false,'Falso. UNION pega vertical, JOIN horizontal.'),Q('¿Que hace SELECT nickname FROM gods UNION SELECT nickname FROM champions?','Pega gods y champions sin repetidos','Junta por id','Filtra','UNION.'),Q('¿Para que sirve UNION en un juego?','Para juntar listas de players de 2 tablas','Para borrar','Para ordenar','Juntar listas.')],autojoin:[Q('¿Que es AUTOJOIN / SELF-JOIN?','Una tabla se junta consigo misma','Juntar 2 tablas diferentes','Pegar resultados','SELF-JOIN = misma tabla, 2 aliass.'),Q('¿Por que AUTOJOIN usa aliass a y b?','Porque es la misma tabla y si no, SQL se confunde','Porque se ve bonito','Porque es obligatorio','Sin aliass, SQL no sabe cual es cual.'),Q('¿Que tabla se usa en un SELF-JOIN?','La misma tabla 2 veces con aliass diferentes','2 tablas diferentes','Ninguna tabla','SELF = uno mismo.'),VF('AUTOJOIN usa la misma tabla 2 veces.',true,'Verdadero.'),VF('Sin aliass, AUTOJOIN se confunde.',true,'Verdadero.'),Q('¿Que significa a = assassin, b = mentor?','a es el assassin y b es su mentor','Son 2 tablas','Son 2 columnas','aliass.'),Q('¿Que hace ON a.mentor_id = b.id?','Conecta assassin con su mentor','Filtra','Ordena','ON conecta.'),Q('¿Para que sirve AUTOJOIN en un juego?','Para sacar assassin y su mentor de la misma tabla','Para borrar','Para ordenar','Mentor y aprendiz.'),VF('AUTOJOIN necesita aliass.',true,'Verdadero.'),Q('¿Cual es la sintaxis base?','FROM assassins a JOIN assassins b ON a.mentor_id = b.id','FROM assassins JOIN assassins','FROM a JOIN b','Con aliass a y b.')],groupby:[Q('¿Que hace GROUP BY?','Agrupa filas iguales para contar o sumar','Ordena','Filtra','GROUP BY = agrupar.'),Q('¿Que hace COUNT?','Cuenta cuantas filas hay','Suma','Saca promedio','COUNT(*) = contar.'),Q('¿Que hace SUM?','Suma los valores de una columna','Cuenta','Saca promedio','SUM(score) = suma.'),Q('¿Que hace AVG?','Saca el promedio','Suma','Cuenta','AVG = promedio.'),Q('¿Que hace MIN?','Saca el valor mas chico','Saca el mas grande','Cuenta','MIN = minimo.'),Q('¿Que hace MAX?','Saca el valor mas grande','Saca el mas chico','Cuenta','MAX = maximo.'),VF('GROUP BY agrupa filas iguales.',true,'Verdadero.'),VF('GROUP BY casi siempre va con COUNT, SUM o AVG.',true,'Verdadero.'),Q('¿Que hace GROUP BY guild?','Agrupa warriors por guild','Ordena','Filtra','Agrupar por guild.'),Q('¿Que hace SELECT guild, COUNT(*) FROM warriors GROUP BY guild?','Cuenta warriors por guild','Ordena','Filtra','Contar por grupo.')],having:[Q('¿Que hace HAVING?','Filtra grupos despues de GROUP BY','Filtra filas antes','Ordena','HAVING filtra grupos.'),Q('¿Diferencia entre WHERE y HAVING?','WHERE filtra filas, HAVING filtra grupos despues de GROUP BY','Son iguales','WHERE filtra grupos','WHERE antes, HAVING despues.'),Q('¿Donde va HAVING?','Despues de GROUP BY','Antes de SELECT','Antes de FROM','SELECT - FROM - WHERE - GROUP BY - HAVING - ORDER BY'),VF('HAVING va despues de GROUP BY.',true,'Verdadero.'),VF('WHERE filtra filas y HAVING filtra grupos.',true,'Verdadero.'),Q('¿Se puede usar HAVING sin GROUP BY?','Si, pero casi siempre va con GROUP BY','No, nunca','Solo con JOIN','Raro sin GROUP BY.'),Q('¿Que hace HAVING COUNT(*) > 2?','Trae solo grupos con mas de 2','Trae todos','Borra','Filtra grupos.'),Q('¿Que hace HAVING SUM(score) > 500?','Trae solo players con mas de 500 en total','Trae todos','Borra','Filtra SUM.'),VF('HAVING filtra el resultado del COUNT o SUM.',true,'Verdadero.'),Q('¿Cual va primero, WHERE o HAVING?','WHERE','HAVING','Son iguales','WHERE antes.')],orderby:[Q('¿Que hace ORDER BY?','Ordena los resultados','Filtra','Agrupa','ORDER BY va al final.'),Q('¿Que significa ASC?','De menor a mayor / ascendente','De mayor a menor','Sin orden','ASC = ascendente.'),Q('¿Que significa DESC?','De mayor a menor / descendente','De menor a mayor','Sin orden','DESC = descendente.'),VF('ORDER BY va al final.',true,'Verdadero.'),VF('DESC es de mayor a menor.',true,'Verdadero.'),VF('ASC es de menor a mayor.',true,'Verdadero.'),Q('¿Si no pones ASC ni DESC, que pasa?','Es ASC por defecto','Es DESC','Da error','Por defecto es ASC.'),Q('¿Que hace ORDER BY level DESC?','Ordena de mayor a menor por level','De menor a mayor','No ordena','DESC.'),Q('¿Que hace ORDER BY damage ASC?','Ordena de menor a mayor por damage','De menor a mayor','No ordena','ASC.'),Q('¿ORDER BY puede ordenar por 2 columnas?','Si, ORDER BY guild, level','No, solo 1','Solo con GROUP BY','Si se puede.')]};

function teoriaDe(n,id){var a=TEORIA[n];if(!a)return null;var lim=n=='intro'?25:10;if(id>=lim)return null;return a[id%a.length]}

function gen(n,id){
  var T=pk(TABLAS,id),col=pk(T.c,id),v=10+(id*7)%60,nc=numCol(T),tc=txtCol(T);
  var teo=teoriaDe(n,id);if(teo)return teo;
  if(n=='intro')return TY('Saca <code>'+col+'</code> de <code>'+T.t+'</code>. Tipea:','SELECT '+col+' FROM '+T.t,'SELECT columna FROM tabla');
  if(n=='distinct')return TY('Saca valores UNICOS de <code>'+col+'</code> en <code>'+T.t+'</code>. Tipea:','SELECT DISTINCT '+col+' FROM '+T.t,'SELECT DISTINCT columna FROM tabla');
  if(n=='where'){var op=pk(['>','<','=','>=','<=','!='],id);return TY('Saca todo de <code>'+T.t+'</code> donde <code>'+nc+' '+op+' '+v+'</code>. Tipea:','SELECT * FROM '+T.t+' WHERE '+nc+' '+op+' '+v,'SELECT * FROM tabla WHERE condicion')}
  if(n=='combo'){var c1=nc+' > '+v,c2=nc+' < '+(v+20),cb=id%3==0?c1+' AND '+c2:id%3==1?c1+' OR '+c2:'NOT ('+c1+')';return TY('Saca todo de <code>'+T.t+'</code> donde <code>'+cb+'</code>. Tipea:','SELECT * FROM '+T.t+' WHERE '+cb,'AND / OR / NOT')}
  if(n=='paren'){var a=nc+' > '+v,b=nc+' < '+(v+15),c=tc+" = 'Nova'",ex=id%3==0?'('+a+' AND '+b+') OR '+c:id%3==1?a+' AND ('+b+' OR '+c+')':'('+a+' OR '+b+') AND '+c;return TY('Saca todo de <code>'+T.t+'</code> donde <code>'+ex+'</code>. Tipea:','SELECT * FROM '+T.t+' WHERE '+ex,'Copia parentesis tal cual.')}
  if(n=='in'){var li=id%3==0?'(18, 20, 25)':id%3==1?"('Nova', 'Rex', 'Kai')":'(100, 200, 300)',cc=id%3==1?tc:nc;if(id%4==3)return TY('Saca todo de <code>'+T.t+'</code> donde <code>'+cc+' NOT IN '+li+'</code>. Tipea:','SELECT * FROM '+T.t+' WHERE '+cc+' NOT IN '+li,'NOT IN = que NO este en la lista.');return TY('Saca todo de <code>'+T.t+'</code> donde <code>'+cc+' IN '+li+'</code>. Tipea:','SELECT * FROM '+T.t+' WHERE '+cc+' IN '+li,'SELECT * FROM tabla WHERE col IN (valores)')}
  if(n=='between'){var b1=10+(id*3)%20,b2=b1+15;if(id%4==3)return TY('Saca todo de <code>'+T.t+'</code> donde <code>'+nc+' NOT BETWEEN '+b1+' AND '+b2+'</code>. Tipea:','SELECT * FROM '+T.t+' WHERE '+nc+' NOT BETWEEN '+b1+' AND '+b2,'NOT BETWEEN = fuera del rango.');return TY('Saca todo de <code>'+T.t+'</code> donde <code>'+nc+' BETWEEN '+b1+' AND '+b2+'</code>. Tipea:','SELECT * FROM '+T.t+' WHERE '+nc+' BETWEEN '+b1+' AND '+b2,'SELECT * FROM tabla WHERE col BETWEEN a AND b')}
  if(n=='like'){var pat=id%4==0?"'N%'":id%4==1?"'%a'":id%4==2?"'%ov%'":"'N_v'";if(id%4==3)return TY('Saca todo de <code>'+T.t+'</code> donde <code>'+tc+' NOT LIKE '+pat+'</code>. Tipea:','SELECT * FROM '+T.t+' WHERE '+tc+' NOT LIKE '+pat,'NOT LIKE = que NO se parezca.');return TY('Saca todo de <code>'+T.t+'</code> donde <code>'+tc+' LIKE '+pat+'</code>. Tipea:','SELECT * FROM '+T.t+' WHERE '+tc+' LIKE '+pat,"LIKE busca texto. 'N%' = empieza con N")}
  if(n=='alias'){var al=id%3==0?'alias':id%3==1?'dano':'puntaje',orig=id%3==0?tc:id%3==1?'damage':'score',tab=id%3==0?T.t:id%3==1?'weapons':'matches';return TY('Saca <code>'+orig+'</code> de <code>'+tab+'</code> pero con alias <code>'+al+'</code>. Tipea:','SELECT '+orig+' AS '+al+' FROM '+tab,'SELECT columna AS alias FROM tabla')}
  if(n=='math'){var ex2=id%5==0?'damage * 1.16':id%5==1?'damage + 10':id%5==2?'damage - 5':id%5==3?'damage / 2':'damage % 2';if(id%5==4)return TY('Saca todo de <code>weapons</code> donde <code>damage % 2 = 0</code> (dano par). Tipea:','SELECT * FROM weapons WHERE damage % 2 = 0','% 2 = 0 = es par.');return TY('Saca <code>'+ex2+'</code> de <code>weapons</code>. Tipea:','SELECT '+ex2+' FROM weapons','Cuentas dentro del SELECT.')}
  // ✅ CORREGIDO ROUND - Antes solo weapons/damage, ahora 12 variantes
  if(n=='round'){
    var ROUND_OPS = [
      {q:'Saca <code>damage</code> de <code>weapons</code> redondeado a <code>1</code> decimales. Tipea:', r:'SELECT ROUND(damage, 1) FROM weapons'},
      {q:'Saca <code>damage</code> de <code>weapons</code> redondeado a <code>0</code> decimales. Tipea:', r:'SELECT ROUND(damage, 0) FROM weapons'},
      {q:'Saca <code>damage</code> de <code>weapons</code> redondeado a <code>2</code> decimales. Tipea:', r:'SELECT ROUND(damage, 2) FROM weapons'},
      {q:'Saca <code>xp</code> de <code>players</code> dividido entre 3 y redondeado a <code>1</code> decimal. Tipea:', r:'SELECT ROUND(xp / 3, 1) FROM players'},
      {q:'Saca <code>score</code> de <code>matches</code> dividido entre 2 y redondeado a <code>1</code> decimal. Tipea:', r:'SELECT ROUND(score / 2, 1) FROM matches'},
      {q:'Saca <code>power</code> de <code>warriors</code> dividido entre 3 y redondeado a <code>2</code> decimales. Tipea:', r:'SELECT ROUND(power / 3, 2) FROM warriors'},
      {q:'Saca <code>power</code> de <code>gods</code> redondeado a <code>0</code> decimales. Tipea:', r:'SELECT ROUND(power, 0) FROM gods'},
      {q:'Saca <code>hp</code> de <code>bosses</code> dividido entre 7 y redondeado a <code>1</code> decimal. Tipea:', r:'SELECT ROUND(hp / 7, 1) FROM bosses'},
      {q:'Saca <code>reward</code> de <code>quests</code> dividido entre 4 y redondeado a <code>2</code> decimales. Tipea:', r:'SELECT ROUND(reward / 4, 2) FROM quests'},
      {q:'Saca <code>level</code> de <code>heroes</code> redondeado a <code>1</code> decimal. Tipea:', r:'SELECT ROUND(level, 1) FROM heroes'},
      {q:'Saca <code>stealth</code> de <code>assassins</code> dividido entre 2 y redondeado a <code>1</code> decimal. Tipea:', r:'SELECT ROUND(stealth / 2, 1) FROM assassins'},
      {q:'Saca <code>damage</code> de <code>weapons</code> redondeado a <code>1</code> decimal con alias <code>redondeado</code>. Tipea:', r:'SELECT ROUND(damage, 1) AS redondeado FROM weapons'},
    ];
    var op = ROUND_OPS[id % ROUND_OPS.length];
    return TY(op.q, op.r, 'SELECT ROUND(columna, decimales) FROM tabla');
  }
  if(n=='fechas'){if(id%6==1)return TY('Saca todo de <code>matches</code> donde <code>played_at</code> entre <code>2024-01-01</code> y <code>2024-12-31</code>. Tipea:',"SELECT * FROM matches WHERE played_at BETWEEN '2024-01-01' AND '2024-12-31'","Fechas entre comillas.");if(id%6==2)return TY('Saca todo de <code>matches</code> donde <code>YEAR(played_at) = 2024</code>. Tipea:','SELECT * FROM matches WHERE YEAR(played_at) = 2024','YEAR(fecha) = año.');if(id%6==3)return TY('Saca todo de <code>players</code> donde <code>MONTH(created_at) = 5</code>. Tipea:','SELECT * FROM players WHERE MONTH(created_at) = 5','MONTH = mes. 5 = mayo.');if(id%6==4)return TY('¿Cuantos dias hay entre <code>2024-01-01</code> y <code>2024-12-04</code>? Usa <code>julianday()</code>. Tipea:',"SELECT julianday('2024-12-04') - julianday('2024-01-01')",'julianday(fecha2) - julianday(fecha1).');return TY('Convierte <code>2024-12-04</code> a dia juliano. Tipea:',"SELECT julianday('2024-12-04')","SELECT julianday('aaaa-mm-dd')")}
  if(n=='joins'){if(id%3==0)return TY('Junta <code>players</code> con <code>matches</code>, solo los que SI jugaron. INNER JOIN por <code>players.id = matches.player_id</code>. Tipea:','SELECT players.nickname, matches.score FROM players INNER JOIN matches ON players.id = matches.player_id','FROM t1 INNER JOIN t2 ON t1.id = t2.fk');if(id%3==1)return TY('Junta <code>players</code> con <code>matches</code>, TODOS los players aunque NO hayan jugado. LEFT JOIN. Tipea:','SELECT players.nickname, matches.score FROM players LEFT JOIN matches ON players.id = matches.player_id','LEFT JOIN = todos los de la izquierda.');return TY('Junta <code>heroes</code> con <code>matches</code> por <code>heroes.id = matches.player_id</code>. INNER JOIN. Tipea:','SELECT heroes.nickname, matches.score FROM heroes INNER JOIN matches ON heroes.id = matches.player_id','Misma estructura.')}
  if(n=='union'){if(id%4==1)return TY('Pega nicknames de <code>gods</code> y <code>champions</code> CON repetidos. UNION ALL. Tipea:','SELECT nickname FROM gods UNION ALL SELECT nickname FROM champions','UNION ALL deja repetidos.');if(id%4==2)return TY('Pega <code>nickname</code> de <code>warriors</code> y <code>players</code> sin repetidos. Tipea:','SELECT nickname FROM warriors UNION SELECT nickname FROM players','Misma estructura.');return TY('Pega nicknames de <code>gods</code> y <code>champions</code> SIN repetidos. UNION. Tipea:','SELECT nickname FROM gods UNION SELECT nickname FROM champions','SELECT ... UNION SELECT ...')}
  if(n=='autojoin')return TY('En <code>assassins</code> estan assassins y mentores. Saca assassin y mentor. Usa <code>a.mentor_id = b.id</code>. Tipea:','SELECT a.nickname AS assassin, b.nickname AS mentor FROM assassins a JOIN assassins b ON a.mentor_id = b.id','SELECT a.nickname, b.nickname FROM assassins a JOIN assassins b ON ...');
  if(n=='groupby'){if(id%4==1)return TY('Saca promedio de <code>power</code> por cada <code>guild</code> en <code>warriors</code>. Tipea:','SELECT guild, AVG(power) FROM warriors GROUP BY guild','AVG = promedio.');if(id%4==2)return TY('Suma <code>score</code> de <code>matches</code> por cada <code>player_id</code>. Tipea:','SELECT player_id, SUM(score) FROM matches GROUP BY player_id','SUM(score) por cada player_id.');if(id%4==3)return TY('Saca el MAX de <code>power</code> por cada <code>guild</code>. Tipea:','SELECT guild, MAX(power) FROM warriors GROUP BY guild','MAX = maximo.');return TY('Cuenta cuantos warriors hay por cada <code>guild</code> en <code>warriors</code>. GROUP BY. Tipea:','SELECT guild, COUNT(*) FROM warriors GROUP BY guild','SELECT columna, COUNT(*) FROM tabla GROUP BY columna')}
  if(n=='having'){if(id%4==0)return TY('Saca <code>guild</code> con MAS de 2 warriors. GROUP BY + HAVING COUNT(*) &gt; 2. Tipea:','SELECT guild, COUNT(*) FROM warriors GROUP BY guild HAVING COUNT(*) > 2','SELECT ... GROUP BY ... HAVING COUNT(*) > 2');return TY('Saca <code>player_id</code> que hayan hecho MAS de 500 en total. HAVING SUM(score) &gt; 500. Tipea:','SELECT player_id, SUM(score) FROM matches GROUP BY player_id HAVING SUM(score) > 500','HAVING filtra el SUM.')}
  if(n=='orderby'){if(id%4==1)return TY('Saca todo de <code>weapons</code> ordenado por <code>damage</code> de MENOR a MAYOR. ORDER BY damage ASC. Tipea:','SELECT * FROM weapons ORDER BY damage ASC','ASC = menor a mayor.');if(id%4==2)return TY('Saca todo de <code>warriors</code> ordenado por <code>power</code> DESC. Tipea:','SELECT * FROM warriors ORDER BY power DESC','ORDER BY siempre al final.');return TY('Saca todo de <code>players</code> ordenado por <code>level</code> de MAYOR a MENOR. ORDER BY level DESC. Tipea:','SELECT * FROM players ORDER BY level DESC','DESC = mayor a menor.')}
  return TY('SELECT','SELECT','');
}

var PASOS_POR_NIVEL={intro:[{q:'Saca TODOS los players de tu juego. Tipea:',r:'SELECT * FROM players'},{q:'Saca nickname de players. Tipea:',r:'SELECT nickname FROM players'},{q:'Saca level de players. Tipea:',r:'SELECT level FROM players'}],distinct:[{q:'Saca los guilds SIN REPETIR para ver tus equipos. Revisa tu esquema. Tipea:',r:'SELECT DISTINCT guild FROM warriors'},{q:'Saca los power SIN REPETIR de warriors. Tipea:',r:'SELECT DISTINCT power FROM warriors'},{q:'Saca los nickname SIN REPETIR de players. Tipea:',r:'SELECT DISTINCT nickname FROM players'}],where:[{q:'Saca solo los players con level mayor a 10. Tipea:',r:'SELECT * FROM players WHERE level > 10'},{q:'Saca solo los players con level = 18. Tipea:',r:'SELECT * FROM players WHERE level = 18'},{q:'Saca solo los warriors con power mayor a 50. Tipea:',r:'SELECT * FROM warriors WHERE power > 50'}],combo:[{q:'Saca players con level mayor a 10 Y menor a 30. Tipea:',r:'SELECT * FROM players WHERE level > 10 AND level < 30'},{q:'Saca players con level mayor a 18 O menor a 10. Tipea:',r:'SELECT * FROM players WHERE level > 18 OR level < 10'},{q:'Saca players que NO tengan level mayor a 10. Tipea:',r:'SELECT * FROM players WHERE NOT (level > 10)'}],paren:[{q:'Saca players donde (level mayor a 10 Y menor a 30) O nickname sea Nova. Tipea:',r:"SELECT * FROM players WHERE (level > 10 AND level < 30) OR nickname = 'Nova'"},{q:'Saca players donde level mayor a 10 Y (level menor a 30 O nickname sea Nova). Tipea:',r:"SELECT * FROM players WHERE level > 10 AND (level < 30 OR nickname = 'Nova')"},{q:'Saca players donde (level mayor a 10 O menor a 5) Y nickname sea Nova. Tipea:',r:"SELECT * FROM players WHERE (level > 10 OR level < 5) AND nickname = 'Nova'"}],in:[{q:'Saca los players que son Nova, Rex o Kai. Tipea:',r:"SELECT * FROM players WHERE nickname IN ('Nova', 'Rex', 'Kai')"},{q:'Saca los players con level 18, 20 o 25. Tipea:',r:'SELECT * FROM players WHERE level IN (18, 20, 25)'},{q:'Saca los players que NO son Nova, Rex o Kai. Tipea:',r:"SELECT * FROM players WHERE nickname NOT IN ('Nova', 'Rex', 'Kai')"}],between:[{q:'Saca los players con level entre 10 y 20. Tipea:',r:'SELECT * FROM players WHERE level BETWEEN 10 AND 20'},{q:'Saca los players con level entre 20 y 40. Tipea:',r:'SELECT * FROM players WHERE level BETWEEN 20 AND 40'},{q:'Saca los players que NO esten entre 10 y 20. Tipea:',r:'SELECT * FROM players WHERE level NOT BETWEEN 10 AND 20'}],like:[{q:'Saca los players que empiezan con N. Tipea:',r:"SELECT * FROM players WHERE nickname LIKE 'N%'"},{q:'Saca los players que terminan con a. Tipea:',r:"SELECT * FROM players WHERE nickname LIKE '%a'"},{q:'Saca los players que tienen ov en medio. Tipea:',r:"SELECT * FROM players WHERE nickname LIKE '%ov%'"}],alias:[{q:'Saca nickname como alias de players. Tipea:',r:'SELECT nickname AS alias FROM players'},{q:'Saca damage como dano de weapons. Tipea:',r:'SELECT damage AS dano FROM weapons'},{q:'Saca score como puntaje de matches. Tipea:',r:'SELECT score AS puntaje FROM matches'}],math:[{q:'Saca damage de weapons multiplicado por 1.16. Tipea:',r:'SELECT damage * 1.16 FROM weapons'},{q:'Saca damage de weapons mas 10. Tipea:',r:'SELECT damage + 10 FROM weapons'},{q:'Saca los weapons con damage par. Tipea:',r:'SELECT * FROM weapons WHERE damage % 2 = 0'}],
// ✅ CORREGIDO ROUND en PASOS_POR_NIVEL - Este es el que usan redención / diaria / prestigio
round:[
  {q:'Saca damage de weapons redondeado a entero. Tipea:',r:'SELECT ROUND(damage, 0) FROM weapons'},
  {q:'Saca damage de weapons redondeado a 2 decimales. Tipea:',r:'SELECT ROUND(damage, 2) FROM weapons'},
  {q:'Saca damage de weapons redondeado a 1 decimal. Tipea:',r:'SELECT ROUND(damage, 1) FROM weapons'},
  {q:'Saca xp de players dividido entre 3 y redondeado a 1 decimal. Tipea:',r:'SELECT ROUND(xp / 3, 1) FROM players'},
  {q:'Saca score de matches dividido entre 2 y redondeado a 1 decimal. Tipea:',r:'SELECT ROUND(score / 2, 1) FROM matches'},
  {q:'Saca power de warriors dividido entre 3 y redondeado a 2 decimales. Tipea:',r:'SELECT ROUND(power / 3, 2) FROM warriors'},
  {q:'Saca hp de bosses dividido entre 7 y redondeado a 1 decimal. Tipea:',r:'SELECT ROUND(hp / 7, 1) FROM bosses'},
  {q:'Saca reward de quests dividido entre 4 y redondeado a 2 decimales. Tipea:',r:'SELECT ROUND(reward / 4, 2) FROM quests'},
  {q:'Saca stealth de assassins dividido entre 2 y redondeado a 1 decimal. Tipea:',r:'SELECT ROUND(stealth / 2, 1) FROM assassins'}
],
fechas:[{q:'Saca los matches que fueron en 2024. Tipea:',r:'SELECT * FROM matches WHERE YEAR(played_at) = 2024'},{q:'Saca los matches entre 2024-01-01 y 2024-12-31. Tipea:',r:"SELECT * FROM matches WHERE played_at BETWEEN '2024-01-01' AND '2024-12-31'"},{q:'Saca los players creados en mayo. Tipea:',r:'SELECT * FROM players WHERE MONTH(created_at) = 5'}],joins:[{q:'Junta players con matches, solo los que SI jugaron. Tipea:',r:'SELECT players.nickname, matches.score FROM players INNER JOIN matches ON players.id = matches.player_id'},{q:'Junta players con matches, TODOS aunque NO hayan jugado. Tipea:',r:'SELECT players.nickname, matches.score FROM players LEFT JOIN matches ON players.id = matches.player_id'},{q:'Junta heroes con matches por heroes.id = matches.player_id. Tipea:',r:'SELECT heroes.nickname, matches.score FROM heroes INNER JOIN matches ON heroes.id = matches.player_id'}],union:[{q:'Pega nicknames de gods y champions sin repetidos. Tipea:',r:'SELECT nickname FROM gods UNION SELECT nickname FROM champions'},{q:'Pega nicknames de gods y champions CON repetidos. Tipea:',r:'SELECT nickname FROM gods UNION ALL SELECT nickname FROM champions'},{q:'Pega nickname de warriors y players sin repetidos. Tipea:',r:'SELECT nickname FROM warriors UNION SELECT nickname FROM players'}],autojoin:[{q:'Saca assassin y su mentor de la misma tabla assassins. Tipea:',r:'SELECT a.nickname AS assassin, b.nickname AS mentor FROM assassins a JOIN assassins b ON a.mentor_id = b.id'},{q:'Saca assassin y mentor, solo los que tienen mentor. Tipea:',r:'SELECT a.nickname AS assassin, b.nickname AS mentor FROM assassins a JOIN assassins b ON a.mentor_id = b.id'},{q:'Saca nickname del assassin y nickname del mentor. Tipea:',r:'SELECT a.nickname AS assassin, b.nickname AS mentor FROM assassins a JOIN assassins b ON a.mentor_id = b.id'}],groupby:[{q:'Cuenta cuantos warriors hay por cada guild. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild'},{q:'Saca promedio de power por cada guild. Tipea:',r:'SELECT guild, AVG(power) FROM warriors GROUP BY guild'},{q:'Suma score por cada player_id en matches. Tipea:',r:'SELECT player_id, SUM(score) FROM matches GROUP BY player_id'}],having:[{q:'Saca guild con MAS de 2 warriors. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild HAVING COUNT(*) > 2'},{q:'Saca player_id que hayan hecho MAS de 500 en total. Tipea:',r:'SELECT player_id, SUM(score) FROM matches GROUP BY player_id HAVING SUM(score) > 500'},{q:'Saca guild con mas de 2 warriors, ordenado. Tipea:',r:'SELECT guild, COUNT(*) FROM warriors GROUP BY guild HAVING COUNT(*) > 2 ORDER BY COUNT(*) DESC'}],orderby:[{q:'Saca todo de players ordenado por level de MAYOR a MENOR. Tipea:',r:'SELECT * FROM players ORDER BY level DESC'},{q:'Saca todo de weapons ordenado por damage de MENOR a MAYOR. Tipea:',r:'SELECT * FROM weapons ORDER BY damage ASC'},{q:'Saca todo de warriors ordenado por power DESC. Tipea:',r:'SELECT * FROM warriors ORDER BY power DESC'}]};
var PRESTIGIO_DINAMICO = [];
var ORDEN_NIVELES = ['intro','distinct','where','combo','paren','in','between','like','alias','math','round','fechas','joins','union','autojoin','groupby','having','orderby'];
var TIERS = [[30,'tier-30'],[25,'tier-25'],[20,'tier-20'],[15,'tier-15'],[10,'tier-10'],[5,'tier-5'],[0,'tier-1']];

// 1 sola funcion para borrar duplicados, la usas en stats y en burbuja
function dedupe(id){
  var t = document.querySelectorAll('#' + id);
  for(var i = 1; i < t.length; i++) t[i].remove();
}
function getHechos(){
  var h = ORDEN_NIVELES.filter(function(n){ return nivelesHechos.includes(n) });
  return h.length ? h : ['intro','distinct','where'];
}

// Burbuja: antes eran 7 if/else repetidos, ahora es 1 busqueda en la tabla
function actualizarBurbujaRacha(){
  dedupe('burbujaRacha');
  var b = el('burbujaRacha'), n = el('numRacha');
  if(!b || !n) return;
  n.textContent = racha;
  // Busca el primer tier que le quede a tu racha y lo pone, sin 7 if
  var tier = 'tier-1';
  for(var i = 0; i < TIERS.length; i++) if(racha >= TIERS[i][0]){ tier = TIERS[i][1]; break; }
  b.className = tier;
}

function construirPrestigioDinamico(){
  var bloque = getHechos().slice(-5), pasos = [];
  // 3 por nivel, sin forEach dentro de forEach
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
// ===== RE-ROLL DIARIA - MAX 2, NO CUENTA EN CONTADOR =====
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
  iniciarDiaria(true); // true = es re-roll
}

function iniciarDiaria(esReRoll){
  resetReRollsSiEsNuevoDia();
  if(examenActivo || misionActiva || diariaActiva) return alert('Termina lo que estas haciendo primero.');

  // Si ya hizo la gratis y NO es re-roll, no entra, le muestra el boton de re-roll
  if(!esReRoll && diariaHechaHoy()){
    el('diariaBox').style.display = 'block';
    el('diariaBox').innerHTML = '📅 DIARIA COMPLETADA HOY<br>Re-rolls usados: ' + diariaReRolls + '/2<br><br>' +
      (diariaReRolls < 2 
        ? '<button onclick="hacerReRollDiaria()">🔄 OTRA DIARIA POR 50 XP (' + (2 - diariaReRolls) + ' restantes)</button>' 
        : '❌ Ya usaste tus 2 re-rolls. Vuelve mañana.');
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
  var ok = norm(val || '') === norm(respReal);
  respondido = true;
  if(ok){
    diariaScore++;
    el('msg').innerHTML = '<span class="good">✅ CORRECTA - Llevas ' + diariaScore + '/' + (diariaIdx+1) + '</span>';
  } else {
    el('msg').innerHTML = '<span class="bad">❌ INCORRECTA - Correcta era:<br><code>' + respReal + '</code></span>';
  }
  el('btnSiguiente').disabled = false;
  el('btnSiguiente').textContent = 'SIGUIENTE PASO ➜ (ENTER / TAP)';
  diariaIdx++;
}

function terminarDiaria(){
  diariaActiva = false;
  el('esquemaBox').style.display = 'none';
  var paso = diariaScore >= diariaNecesario;
  sonidoGamer(paso ? 'mario' : 'wah');
  el('tema').textContent = 'RESULTADO DIARIA';
  el('pregunta').innerHTML = paso ? '🎉 ¡MISIÓN DIARIA COMPLETADA! 🎉<br>Score: ' + diariaScore + '/7 - +50 XP' : '😢 NO PASASTE LA DIARIA<br>Score: ' + diariaScore + '/7 - Necesitabas 5/7';
  el('opciones').innerHTML = '<div style="text-align:center;padding:14px;color:#fff">' + (paso ? '¡Calentamiento listo! Ahora dale a tu nivel.' : 'Mañana tienes otra, no pierdes progreso.') + '</div>';
  el('btnSiguiente').disabled = true;
  el('btnSiguiente').textContent = 'SIGUIENTE ➜ 🔒';
  el('btnPista').disabled = false;
  el('btnPista').textContent = '💡 VER PISTA';
  el('contador').textContent = 'Diaria terminada';
  el('barra').style.width = '100%';

  // ✅ SOLO la gratis marca el día como hecho y cuenta en el contador
  if(!diariaEsReRoll){
    lsSet('diariaFecha_sqljourney', hoyStr());
  }

  if(paso){
    xp += 50;
    // ✅ SOLO la gratis suma al contador, el re-roll NO
    if(!diariaEsReRoll){
      stats.diariaHechas = (stats.diariaHechas || 0) + 1;
    }
    alert('🎉 ¡MISIÓN DIARIA COMPLETADA! +50 XP' + (diariaEsReRoll ? ' (Re-roll, no cuenta en tu contador de diarias)' : ''));
  } else {
    alert('😢 No pasaste la diaria de hoy. Mañana tienes otra.');
  }

  // Si terminó la gratis, le dejamos el botón de re-roll visible
  if(!diariaEsReRoll){
    el('diariaBox').style.display = 'block';
    el('diariaBox').innerHTML = '📅 DIARIA COMPLETADA HOY<br>Re-rolls usados: ' + diariaReRolls + '/2<br><br>' +
      (diariaReRolls < 2 
        ? '<button onclick="hacerReRollDiaria()">🔄 OTRA DIARIA POR 50 XP (' + (2 - diariaReRolls) + ' restantes)</button>' 
        : '❌ Ya usaste tus 2 re-rolls. Vuelve mañana.');
  }

  diariaEsReRoll = false;
  guardar();
  actualizarBurbujaRacha();
}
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
  el('btnSiguiente').textContent = 'SIGUIENTE PREGUNTA ➜ (ENTER / TAP)';
  examenIdx++;
}

function terminarExamen(){
  examenActivo = false;
  el('esquemaBox').style.display = 'none';
  var paso = examenScore >= examenNecesario;
  sonidoGamer(paso ? 'mario' : 'wah');
  el('tema').textContent = 'RESULTADO EXAMEN';
  el('pregunta').innerHTML = paso ? '🎉 ¡PASASTE EL EXAMEN! 🎉<br>Score: ' + examenScore + '/' + examenTotal : '😢 REPROBASTE<br>Score: ' + examenScore + '/' + examenTotal;
  el('opciones').innerHTML = '<div style="text-align:center;padding:14px;color:#fff">' + (paso ? '¡Eres un monstruo!' : 'Repasalo y vuelve a intentarlo.') + '</div>';
  el('btnSiguiente').disabled = true;
  el('btnSiguiente').textContent = 'SIGUIENTE ➜ 🔒';
  el('btnExamen').textContent = '📝 INICIAR EXAMEN';
  el('btnPista').disabled = false;
  el('btnPista').textContent = '💡 VER PISTA';
  el('contador').textContent = 'Examen terminado';
  el('barra').style.width = '100%';
  if(paso){
    examenesPasados++;
    if(examenEsPrestigio) stats.examenesPrestigio++;
    xp += examenEsPrestigio ? 200 : 100;
    alert(examenEsPrestigio ? '🏆 ¡PRESTIGIO DESBLOQUEADO! ' + PRESTIGIOS[prestigioActual()] : '🎉 ¡EXAMEN PASADO! +100 XP');
  } else {
    alert('😢 REPROBASTE. Necesitabas ' + examenNecesario + '.');
  }
  guardar(); actualizarBurbujaRacha();
}

function renderOpciones(esExamen){var box = el('opciones'); box.innerHTML = '';if(modo == 'mc'){var opcionesMostrar = window._lastOpts || [respReal];opcionesMostrar.forEach(o => {var b = document.createElement('button');b.className = 'opt'; b.textContent = o;b.onclick = () => esExamen ? checarExamen(o) : (diariaActiva ? checarDiaria(o) : (misionActiva ? checarMision(o) : checar(o)));box.appendChild(b);});} else {
  var inp = document.createElement('input');inp.className = 'inputResp'; inp.id = 'inpResp';inp.placeholder = esExamen ? 'Examen - Sin pista - Escribe tu SQL...' : (diariaActiva ? 'Diaria - Sin pista - Escribe tu SQL...' : 'Escribe tu SQL aqui - NO SE PUEDE PEGAR, TIPEA...');
    inp.autocomplete = 'off'; inp.autocapitalize = 'off'; inp.autocorrect = 'off'; inp.spellcheck = false;inp.onpaste = () => false;inp.onkeydown = e => {if(e.key === 'Enter'){e.preventDefault();
    esExamen ? (respondido ? intentarSiguiente() : checarExamen(inp.value)) : (diariaActiva ? (respondido ? intentarSiguiente() : checarDiaria(inp.value)) : (misionActiva ? (respondido ? intentarSiguiente() : checarMision(inp.value)) : checar(inp.value)));}};
    inp.oninput = () => empezarWPM();
    box.appendChild(inp);
    var btn = document.createElement('button');
    btn.className = 'btn';
    btn.style.background = esExamen ? '#ff2e88' : (diariaActiva ? '#ffe600' : '#00e5ff');
    btn.style.color = '#000';
    btn.textContent = esExamen ? '▶ RESPONDER EXAMEN' : (diariaActiva ? '▶ RESPONDER DIARIA' : '▶ EJECUTAR QUERY');
    btn.onclick = () => esExamen ? checarExamen(inp.value) : (diariaActiva ? checarDiaria(inp.value) : (misionActiva ? checarMision(inp.value) : checar(inp.value)));
    box.appendChild(btn);
    setTimeout(() => { try{ inp.focus(); }catch(e){} }, 100);
  }
}
function siguiente(){
  if(examenActivo){ siguienteExamen(); return; }
  if(diariaActiva){ siguienteDiaria(); return; }
  if(misionActiva){ misionActiva = false; el('esquemaBox').style.display = 'none'; abrirMisiones(); return; }
  respondido = false;
  el('msg').textContent = '';
  el('ayudaBox').style.display = 'none';
  el('btnPista').disabled = false;
  el('btnPista').textContent = '💡 VER PISTA';
  el('btnSiguiente').disabled = true;
  el('btnSiguiente').textContent = 'SIGUIENTE ➜ 🔒';
  el('esquemaBox').style.display = 'none';
  var cur = nivelActual, nn = cur;
  if(cur == 'maestro'){
    var arr = Object.keys(NIV_TIT);
    nn = arr[Math.floor(Math.random() * arr.length)];
    el('tema').textContent = '👑 MAESTRO - ' + NIV_TIT[nn];
  } else {
    el('tema').textContent = NIV_TIT[cur];
  }
  idActual = sacarId(cur);
  var g = gen(nn, idActual);
  resp = g.resp; respReal = g.resp; modo = g.modo; window._lastOpts = g.opts || null;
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
    if(modo == 'type'){wpmActual = calcularWPM(val || '');if(wpmActual > stats.mejorWPM) stats.mejorWPM = wpmActual;}
    stats.comandosCompletos++;
    if(racha > stats.mejorRacha) stats.mejorRacha = racha;if(racha === 5) stats.combo5++;if(racha === 10) stats.combo10++;if(racha === 15) stats.combo15++;if(racha === 20) stats.combo20++;if(racha === 25) stats.combo25++;if(racha === 30) stats.combo30++;tiempoInicio = null;
    sonidoGamer(racha == 30 ? 'fanfarria30' : racha == 25 ? 'boss25' : racha == 20 ? 'power15' : racha == 15 ? 'ring20' : racha == 10 ? 'racha10' : racha == 5 ? 'racha5' : racha >= 2 ? 'racha' : 'bien');el('msg').innerHTML = '<span class="good">✅ ¡COMPILÓ! +' + gano + ' XP - ' + wpmActual + ' WPM - Dale ENTER / TAP SIGUIENTE</span>';el('btnSiguiente').disabled = false;el('btnSiguiente').textContent = 'SIGUIENTE ➜ (ENTER / TAP)';} else {
    var rachaPerdida = racha;tiempoInicio = null;sonidoGamer('mal');
    el('msg').innerHTML = '<span class="bad">❌ ERROR 404: TU QUERY NO JALÓ - Respuesta:<br><code>' + respReal + '</code><br>LEELA y VUELVE A TIPEARLA</span>';if(rachaPerdida >= 3 && !redencion.usada){mostrarRedencion(rachaPerdida);} else {racha = 0;redencion.usada = false;}
    if(modo == 'type'){var inp = el('inpResp');if(inp){ inp.value = ''; setTimeout(() => { try{ inp.focus(); }catch(e){} }, 50); }}}guardar();actualizarBurbujaRacha();}
function intentarSiguiente(){if(!respondido) return;if(examenActivo){ siguienteExamen(); return; }if(diariaActiva){ siguienteDiaria(); return; }if(misionActiva){ misionActiva = false; abrirMisiones(); return; }siguiente();}
document.addEventListener('keydown', e => {if(e.key !== 'Enter') return;if(!respondido && modo === 'type'){var inp = document.getElementById('inpResp');if(inp){e.preventDefault();if(examenActivo) checarExamen(inp.value);else if(diariaActiva) checarDiaria(inp.value);else if(misionActiva) checarMision(inp.value);else checar(inp.value);}} else if(respondido){e.preventDefault();intentarSiguiente();}});
function repetirEjercicio(){if(examenActivo || misionActiva || diariaActiva) return alert('🚫 En examen / mision / diaria no puedes repetir.');forzado = idActual; siguiente();}
function cambiarNivel(){if(examenActivo || misionActiva || diariaActiva) return alert('🚫 Termina lo que estas haciendo primero.');nivelActual = el('nivel').value;nivel = nivelActual;lsSet('nivel_sqljourney', nivelActual);guardar(); siguiente();}
function resetear(){  try{ localStorage.removeItem('mazoSQLJourney_' + nivelActual); }catch(e){} siguiente();}
if(el('nivel')) el('nivel').value = nivelActual; // ✅ ESTA LÍNEA FALTABA - por eso veías Nivel 10 abajo pero Nivel 1 arriba
aplicarTema();guardar();actualizarBurbujaRacha();siguiente();iniciarFirebase();
