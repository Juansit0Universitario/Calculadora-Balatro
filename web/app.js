const API = 'http://localhost:8080'

const $ = s => document.querySelector(s)
const $$ = s => Array.from(document.querySelectorAll(s))

function showSplash(){
  const splash = document.getElementById('splash')
  const modeEl = document.getElementById('modeSelect')
  if(modeEl){ modeEl.classList.remove('show'); modeEl.classList.add('hidden'); modeEl.style.display='none' }
  if(splash){
    splash.style.display=''
    splash.classList.add('hide')
    setTimeout(()=>{ splash.classList.remove('hide') }, 30)
  }
}

function showSplashInstant(){
  const splash = document.getElementById('splash')
  const modeEl = document.getElementById('modeSelect')
  if(modeEl){ modeEl.classList.remove('show'); modeEl.classList.add('hidden'); modeEl.style.display='none' }
  if(splash){ splash.style.display=''; splash.classList.remove('hide') }
}

function showModeSelect(){
  const modeEl = document.getElementById('modeSelect')
  const splash = document.getElementById('splash')
  if(modeEl){ modeEl.classList.add('show'); modeEl.classList.remove('hidden'); modeEl.style.display='flex' }
  if(splash){ splash.classList.add('hide'); setTimeout(()=>{ splash.style.display='none' }, 400) }
}

function showModeSelectSoft(){
  const modeEl = document.getElementById('modeSelect')
  if(modeEl){ modeEl.classList.add('show'); modeEl.classList.remove('hidden'); modeEl.style.display='flex' }
  const splash = document.getElementById('splash')
  if(splash){ splash.style.display='none' }
}

function resetDealOverlay(){
  const overlay = document.getElementById('dealOverlay')
  if(!overlay) return
  const bg = overlay.querySelector('.deal-bg')
  const sweep = overlay.querySelector('.deal-sweep')
  const card = overlay.querySelector('.deal-card')
  const cover = overlay.querySelector('.deal-cover')
  const vignette = overlay.querySelector('.deal-vignette')
  overlay.style.display='none'
  overlay.classList.remove('fade')
  ;[bg,sweep,card,cover,vignette].forEach(el=>{ if(el){ el.classList.remove('show','expand','fade','dissolve','in','off','exit') } })
  if(card){ card.style.opacity='' }
}

function runDealAnimation(onComplete, opts={ earlyShowMode:true }){
  const overlay = document.getElementById('dealOverlay')
  if(!overlay){ onComplete && onComplete(); return }
  const splash = document.getElementById('splash')
  if(splash){ splash.style.display='' }
  if(overlay.parentElement && overlay.parentElement!==document.body){
    overlay.dataset.detached='1'
    document.body.appendChild(overlay)
  }
  resetDealOverlay()
  const bg = overlay.querySelector('.deal-bg')
  const sweep = overlay.querySelector('.deal-sweep')
  const card = overlay.querySelector('.deal-card')
  const cover = overlay.querySelector('.deal-cover')
  const vignette = overlay.querySelector('.deal-vignette')
  overlay.style.display='flex'
  sweep.classList.add('expand')
  setTimeout(()=>{ bg.classList.add('show') }, 200)
  if(opts.earlyShowMode){ setTimeout(()=>{ showModeSelectSoft() }, 200) }
  if(vignette){ vignette.classList.add('on') }
  setTimeout(()=>{ card.classList.add('show') }, 800)
  setTimeout(()=>{ if(bg) bg.classList.add('off'); if(sweep) sweep.classList.add('off'); if(cover) cover.classList.add('off') }, 1350)
  // listeners por ejecución, sin acumular
  const onSpinEnd = (e)=>{
    if(e.animationName==='cardSpin'){
      card.classList.add('exit')
    }
  }
  const onExitEnd = (e)=>{
    if(e.animationName==='cardExit'){
      if(vignette){ vignette.classList.add('off') }
      overlay.classList.add('fade')
    }
  }
  card.addEventListener('animationend', onSpinEnd, { once:true })
  card.addEventListener('animationend', onExitEnd, { once:true })
  overlay.addEventListener('animationend',(e)=>{
    if(e.animationName==='overlayOut'){
      overlay.style.display='none'
      if(overlay.dataset.detached && splash){ splash.appendChild(overlay); delete overlay.dataset.detached }
      onComplete && onComplete()
    }
  },{ once:true })
}

$$('.nav-btn').forEach(b=>{
  b.addEventListener('click',()=>{
    $$('.section').forEach(s=>s.classList.remove('active'))
    $('#'+b.dataset.section).classList.add('active')
    const k = `usage:${b.dataset.section}`
    const n = parseInt(localStorage.getItem(k)||'0',10)+1
    localStorage.setItem(k, String(n))
  })
})

const backBtn = $('#modeBack')
if(backBtn){
  backBtn.addEventListener('click',()=>{
    const screen = $('#modeScreen')
    const inner = screen.querySelector('.mode-inner')
    const sec = inner.firstElementChild
    if(sec){ document.querySelector('.main').appendChild(sec) }
    screen.classList.remove('show')
    screen.style.display=''
    const modeEl = $('#modeSelect')
    modeEl.classList.add('show')
    modeEl.classList.remove('hidden')
    modeEl.style.display='flex'
    const appEl = $('.app')
    appEl.classList.add('hidden')
  })
}
const selectBack = document.getElementById('selectBack')
if(selectBack){
  selectBack.addEventListener('click',()=>{
    const overlay = document.getElementById('dealOverlay')
    const splash = document.getElementById('splash')
    if(overlay){
      overlay.style.display='none'
      if(overlay.dataset.detached && splash){ splash.appendChild(overlay); delete overlay.dataset.detached }
      resetDealOverlay()
    }
    showSplashInstant()
  })
}
const playBtn = $('#play')
if(playBtn){ playBtn.addEventListener('click',()=>{ runDealAnimation(()=>{ const splash=document.getElementById('splash'); if(splash){ splash.classList.add('hide'); setTimeout(()=>{ splash.style.display='none' }, 400) } }, { earlyShowMode:true }) }) }

const modeCards = Array.from(document.querySelectorAll('.blind-card'))
modeCards.forEach(c=>{
  const head=c.querySelector('.blind-head')
  if(!head) return
  const activate=()=>{
    const modeEl = $('#modeSelect')
    modeEl.classList.remove('show')
    modeEl.style.display='none'
    const target = c.dataset.target
    const sec = document.getElementById(target)
    const appEl = $('.app')
    const screen = $('#modeScreen')
    const inner = screen.querySelector('.mode-inner')
    if(sec){
      inner.innerHTML=''
      inner.appendChild(sec)
      document.querySelectorAll('.section').forEach(s=>{ if(s!==sec) s.classList.remove('active') })
      sec.classList.add('active')
    }
    screen.classList.add('show')
    screen.classList.remove('hidden')
    screen.style.display='flex'
    appEl.style.display='none'
  }
  head.addEventListener('click', activate)
  head.addEventListener('keydown', e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); activate() } })
})

// Interacción mouse sobre cartas del banner
const supports3D = CSS.supports('transform', 'rotateX(1deg)') && CSS.supports('transform-style','preserve-3d')
const bannerStates = []

document.querySelectorAll('.cards-container').forEach(c=>{
  const hero=c.querySelector('.card-hero')
  if(!hero) return
  const img=hero.querySelector('img')
  const shine=hero.querySelector('s')
  const picker=document.createElement('input')
  picker.type='file'
  picker.accept='image/*'
  picker.style.display='none'
  c.appendChild(picker)
  hero.addEventListener('click',()=>picker.click())
  picker.addEventListener('change',()=>{
    const f=picker.files && picker.files[0]
    if(!f) return
    const reader=new FileReader()
    reader.onload=()=>{ img.src=reader.result; img.classList.add('photo'); hero.classList.add('photo-mode') }
    reader.readAsDataURL(f)
  })
  const state = {
    hover:false,
    rx:0, ry:0, rz:0, lift:-10,
    seed: Math.random()*1000,
    ay: 1.2 + Math.random()*0.8,
    arx: 0.2 + Math.random()*0.2,
    ary: 0.15 + Math.random()*0.2,
    arz: 0.35 + Math.random()*0.25,
    sp: 0.0005 + Math.random()*0.0003,
    cy:0, crx:0, cry:0, crz:0
  }
  bannerStates.push({ hero, shine, state })

  c.addEventListener('mousemove',e=>{
    const r=hero.getBoundingClientRect()
    const nx=(e.clientX-r.left)/r.width-0.5
    const ny=(e.clientY-r.top)/r.height-0.5
    state.rz = nx*4.5
    state.ry = nx*8
    state.rx = -ny*6
    state.lift = -12
    hero.style.setProperty('--rz', `${state.rz.toFixed(2)}deg`)
    if(supports3D){
      hero.style.setProperty('--ry', `${state.ry.toFixed(2)}deg`)
      hero.style.setProperty('--rx', `${state.rx.toFixed(2)}deg`)
    } else {
      hero.style.removeProperty('--ry')
      hero.style.removeProperty('--rx')
    }
    hero.style.setProperty('--lift', `${state.lift}px`)
    if(shine){
      let mxp=70 + nx*20
      let myp=25 + (-ny*15)
      mxp=Math.max(40, Math.min(95, mxp))
      myp=Math.max(5, Math.min(55, myp))
      const mx=`${mxp.toFixed(1)}%`
      const my=`${myp.toFixed(1)}%`
      shine.style.setProperty('--mx', mx)
      shine.style.setProperty('--my', my)
      shine.style.setProperty('--s-o', `.35`)
    }
  })
  c.addEventListener('mouseover',()=>{ c.classList.add('hover'); state.hover=true })
  c.addEventListener('mouseleave',()=>{
    hero.style.removeProperty('--rz')
    hero.style.removeProperty('--ry')
    hero.style.removeProperty('--rx')
    hero.style.removeProperty('--lift')
    hero.style.transform = ''
    if(shine){
      shine.style.removeProperty('--mx')
      shine.style.removeProperty('--my')
      shine.style.setProperty('--s-o', `0`)
    }
    c.classList.remove('hover')
    state.hover=false
    state.rx=0; state.ry=0; state.rz=0; state.lift=-10
  })
})

function runIdle(){
  const t = performance.now()
  bannerStates.forEach(({hero, state})=>{
    const targetY = state.hover ? 0 : Math.sin((t+state.seed)*state.sp) * state.ay
    const targetRX = state.hover ? 0 : Math.cos((t+state.seed)*state.sp*0.9) * state.arx
    const targetRY = state.hover ? 0 : Math.sin((t+state.seed)*state.sp*0.85) * state.ary
    const targetRZ = state.hover ? 0 : Math.sin((t+state.seed)*state.sp*0.92) * state.arz
    state.cy += (targetY - state.cy) * 0.05
    state.crx += (targetRX - state.crx) * 0.05
    state.cry += (targetRY - state.cry) * 0.05
    state.crz += (targetRZ - state.crz) * 0.05
    const lift = state.lift
    const rx = supports3D ? `${(state.rx+state.crx).toFixed(2)}deg` : ''
    const ry = supports3D ? `${(state.ry+state.cry).toFixed(2)}deg` : ''
    const rz = `${(state.rz+state.crz).toFixed(2)}deg`
    const y = (state.cy + lift)
    hero.style.transform = supports3D
      ? `translate3d(var(--idle-x,0), calc(var(--base-down,0) + ${y}px), 0) rotateX(${rx}) rotateY(${ry}) rotate(${rz})`
      : `translate3d(var(--idle-x,0), calc(var(--base-down,0) + ${y}px), 0) rotate(${rz})`
  })
  requestAnimationFrame(runIdle)
}
requestAnimationFrame(runIdle)

const trayOverlay = document.getElementById('trayOverlay')
const trayTitle = document.getElementById('trayTitle')
const trayBody = document.getElementById('trayBody')
const trayClose = document.getElementById('trayClose')
function openTray(title, bodyHTML){
  trayTitle.textContent = title
  trayBody.innerHTML = bodyHTML
  trayOverlay.classList.add('show')
  trayOverlay.hidden = false
}
function closeTray(){
  trayOverlay.classList.remove('show')
  trayOverlay.hidden = true
}
if(trayClose){ trayClose.addEventListener('click', closeTray) }
trayOverlay && trayOverlay.addEventListener('click', (e)=>{ if(e.target===trayOverlay) closeTray() })

const infoBtn = document.getElementById('infoBtn')
if(infoBtn){
  infoBtn.addEventListener('click',()=>{
    const current = localStorage.getItem('lang') || 'es'
    const t = i18n[current] || i18n.es
    openTray(t.infoBtn, `
      <div class="tray-section">
        <div class="tray-row"><span class="tray-k">${t.infoStudents}</span><span class="tray-v">Juan López, Jenifer Urbano, Nicolas Díaz, Drako Salazar, Nicolas Mora</span></div>
        <div class="tray-row"><span class="tray-k">${t.infoSubject}</span><span class="tray-v">Álgebra Lineal</span></div>
        <div class="tray-row"><span class="tray-k">${t.infoTeacher}</span><span class="tray-v">Jairo Fajardo</span></div>
        <div class="tray-row"><span class="tray-k">${t.infoProject}</span><span class="tray-v">Calculadora visual de matrices y vectores</span></div>
        <div class="tray-row"><span class="tray-k">${t.infoAbout}</span><span class="tray-v">${t.infoVersion}</span></div>
      </div>
    `)
  })
}

const historialBtn = document.getElementById('historialBtn')
if(historialBtn){
  historialBtn.addEventListener('click',()=>{
    const m = parseInt(localStorage.getItem('usage:matrices')||'0',10)
    const v = parseInt(localStorage.getItem('usage:vectores')||'0',10)
    const s = parseInt(localStorage.getItem('usage:sistemas')||'0',10)
    const current = localStorage.getItem('lang') || 'es'
    const t = i18n[current] || i18n.es
    openTray(t.historyTitle, `
      <div class="tray-section">
        <div class="tray-row"><span class="tray-k">${t.matrices}</span><span class="tray-v">${m}</span></div>
        <div class="tray-row"><span class="tray-k">${t.vectores}</span><span class="tray-v">${v}</span></div>
        <div class="tray-row"><span class="tray-k">${t.sistemas}</span><span class="tray-v">${s}</span></div>
      </div>
    `)
  })
}

const ajustesBtn = document.getElementById('ajustesBtn')
if(ajustesBtn){
  ajustesBtn.addEventListener('click',()=>{
    const current = localStorage.getItem('lang') || 'es'
    const t = i18n[current] || i18n.es
    openTray(t.ajustes, `
      <div class="tray-section">
        <label class="tray-row"><span class="tray-k">${t.settingsIdle}</span><input type="checkbox" id="stIdle"></label>
        <label class="tray-row"><span class="tray-k">${t.settingsHover}</span><input type="range" id="stHover" min="0" max="10" value="6"></label>
        <label class="tray-row"><span class="tray-k">${t.settingsGap}</span><input type="range" id="stGap" min="2" max="14" value="6"></label>
      </div>
    `)
    const stIdle = document.getElementById('stIdle')
    const stHover = document.getElementById('stHover')
    const stGap = document.getElementById('stGap')
    if(stIdle){ stIdle.checked = !document.body.classList.contains('no-idle'); stIdle.addEventListener('change',()=>{ document.body.classList.toggle('no-idle', !stIdle.checked) }) }
    if(stHover){ stHover.addEventListener('input',()=>{
      const v = parseInt(stHover.value,10)
      document.querySelectorAll('.cards-container').forEach(c=>{ c.style.setProperty('--hover-int', v) })
    }) }
    if(stGap){ stGap.addEventListener('input',()=>{
      const v = parseInt(stGap.value,10)
      const row = document.querySelector('.cards-row')
      if(row){ row.style.gap = `${v}px` }
    }) }
  })
}

const funcionesBtn = document.getElementById('funcionesBtn')
if(funcionesBtn){
  funcionesBtn.addEventListener('click',()=>{
    const current = localStorage.getItem('lang') || 'es'
    const t = i18n[current] || i18n.es
    openTray(t.funciones, `
      <div class="tray-section">
        <div class="tray-row"><span class="tray-k">${t.matrices}</span><span class="tray-v">${t.funcMatricesDesc}</span></div>
        <div class="tray-row"><span class="tray-k">${t.vectores}</span><span class="tray-v">${t.funcVectorsDesc}</span></div>
        <div class="tray-row"><span class="tray-k">${t.sistemas}</span><span class="tray-v">${t.funcSystemsDesc}</span></div>
        <div class="tray-row"><span class="tray-k">${t.funcUI}</span><span class="tray-v">${t.funcUIDesc}</span></div>
      </div>
    `)
  })
}

const i18n = {
  es: {
    langName: 'Español',
    splashTitle: 'CALCULADORA VISUAL',
    infoTitle: 'Mas informacion',
    infoBtn: 'Detalles',
    play: 'PLAY',
    historial: 'HISTORIAL',
    ajustes: 'AJUSTES',
    funciones: 'FUNCIONES',
    select: 'Seleccionar',
    matrices: 'Matrices',
    sistemas: 'Sistemas',
    vectores: 'Vectores',
    modeBack: 'VOLVER',
    selectBack: 'VOLVER AL INICIO',
    navMatrices: 'MATRICES',
    navSistemas: 'SISTEMAS',
    navVectores: 'VECTORES',
    userLabel: 'Usuario',
    titleMatrices: 'OPERACIONES CON MATRICES',
    titleSistemas: 'SISTEMAS DE ECUACIONES LINEALES',
    titleVectores: 'OPERACIONES CON VECTORES',
    trayTitle: 'Idiomas',
    close: 'Cerrar',
    esLabel: 'Español',
    enLabel: 'Inglés',
    ptLabel: 'Portugués',
    frLabel: 'Francés',
    deLabel: 'Alemán',
    itLabel: 'Italiano',
    infoStudents: 'Estudiantes',
    infoSubject: 'Materia',
    infoTeacher: 'Docente',
    infoProject: 'Proyecto',
    infoAbout: 'Acerca',
    infoVersion: 'Versión 1.0',
    settingsIdle: 'Animación pasiva cartas',
    settingsHover: 'Intensidad hover',
    settingsGap: 'Separación entre cartas',
    functionsTitle: 'Funciones',
    funcMatricesDesc: 'Suma, multiplicación, visualización',
    funcVectorsDesc: 'Suma, producto punto y cruz',
    funcSystemsDesc: 'Cramer y matriz inversa',
    funcUI: 'Interfaz',
    funcUIDesc: 'Animaciones, personalización y banners',
    historyTitle: 'Historial'
    ,rowsA:'Filas A',colsA:'Columnas A',rowsB:'Filas B',colsB:'Columnas B'
    ,createMatrices:'CREAR MATRICES'
    ,gridA:'Matriz A',gridB:'Matriz B'
    ,sumMatrices:'SUMAR',mulMatrices:'MULTIPLICAR',transposeMatrix:'TRASPONER A',inverseMatrix:'INVERSA A',clearMatrices:'LIMPIAR'
    ,systemN:'Tamaño n',createSystem:'CREAR SISTEMA',gridSystemA:'Matriz A',gridSystemB:'Vector b',solveCramer:'CRAMER',solveInverse:'MATRIZ INVERSA'
    ,vecModePanelTitle:'Entrada',vecInputMode:'Modo',vecModePolar:'Magnitud y Ángulo',vecModeCart:'Componentes (x, y)'
    ,v1Title:'Vector 1',v2Title:'Vector 2'
    ,v1Mag:'Magnitud',v1Ang:'Ángulo (°)',v1X:'Componente X',v1Y:'Componente Y'
    ,v2Mag:'Magnitud',v2Ang:'Ángulo (°)',v2X:'Componente X',v2Y:'Componente Y'
    ,transformPanelTitle:'Transformación',transDx:'Traslado dx',transDy:'Traslado dy',transAng:'Ángulo rotación (°)'
    ,axisX:'Eje X',axisY:'Eje Y',transAxisLabel:'Reflexión'
    ,targetV1:'Vector 1',targetV2:'Vector 2',transTargetLabel:'Aplicar a'
    ,sumVectors:'SUMAR',dotVectors:'PRODUCTO PUNTO',crossVectors:'PRODUCTO CRUZ',translateVector:'TRASLADAR',rotateVector:'ROTAR',reflectVector:'REFLEJAR'
    ,matricesDescMain:'Operaciones básicas con matrices',matricesDescNote:'Suma, multiplicación y visualización matricial'
    ,sistemasDescMain:'Resolver sistemas lineales cuadrados',sistemasDescNote:'Métodos: Cramer y Matriz Inversa'
    ,vectoresDescMain:'Operaciones con vectores en el plano',vectoresDescNote:'Suma, producto punto y cruz con gráfica'
  },
  en: {
    langName: 'English',
    splashTitle: 'VISUAL CALCULATOR',
    infoTitle: 'More info',
    infoBtn: 'Details',
    play: 'PLAY',
    historial: 'HISTORY',
    ajustes: 'SETTINGS',
    funciones: 'FUNCTIONS',
    select: 'Select',
    matrices: 'Matrices',
    sistemas: 'Systems',
    vectores: 'Vectors',
    modeBack: 'BACK',
    selectBack: 'BACK TO HOME',
    navMatrices: 'MATRICES',
    navSistemas: 'SYSTEMS',
    navVectores: 'VECTORS',
    userLabel: 'User',
    titleMatrices: 'MATRIX OPERATIONS',
    titleSistemas: 'LINEAR SYSTEMS',
    titleVectores: 'VECTOR OPERATIONS',
    trayTitle: 'Languages',
    close: 'Close',
    esLabel: 'Spanish',
    enLabel: 'English',
    ptLabel: 'Portuguese',
    frLabel: 'French',
    deLabel: 'German',
    itLabel: 'Italian',
    infoStudents: 'Students',
    infoSubject: 'Subject',
    infoTeacher: 'Teacher',
    infoProject: 'Project',
    infoAbout: 'About',
    infoVersion: 'Version 1.0',
    settingsIdle: 'Passive card animation',
    settingsHover: 'Hover intensity',
    settingsGap: 'Card spacing',
    functionsTitle: 'Functions',
    funcMatricesDesc: 'Addition, multiplication, visualization',
    funcVectorsDesc: 'Addition, dot and cross product',
    funcSystemsDesc: 'Cramer and inverse matrix',
    funcUI: 'Interface',
    funcUIDesc: 'Animations, customization and banners',
    historyTitle: 'History'
    ,rowsA:'Rows A',colsA:'Columns A',rowsB:'Rows B',colsB:'Columns B'
    ,createMatrices:'CREATE MATRICES'
    ,gridA:'Matrix A',gridB:'Matrix B'
    ,sumMatrices:'ADD',mulMatrices:'MULTIPLY',transposeMatrix:'TRANSPOSE A',inverseMatrix:'INVERSE A',clearMatrices:'CLEAR'
    ,systemN:'Size n',createSystem:'CREATE SYSTEM',gridSystemA:'Matrix A',gridSystemB:'Vector b',solveCramer:'CRAMER',solveInverse:'MATRIX INVERSE'
    ,vecModePanelTitle:'Input',vecInputMode:'Mode',vecModePolar:'Magnitude & Angle',vecModeCart:'Components (x, y)'
    ,v1Title:'Vector 1',v2Title:'Vector 2'
    ,v1Mag:'Magnitude',v1Ang:'Angle (°)',v1X:'X Component',v1Y:'Y Component'
    ,v2Mag:'Magnitude',v2Ang:'Angle (°)',v2X:'X Component',v2Y:'Y Component'
    ,transformPanelTitle:'Transform',transDx:'Translate dx',transDy:'Translate dy',transAng:'Rotation angle (°)'
    ,axisX:'Axis X',axisY:'Axis Y',transAxisLabel:'Reflection'
    ,targetV1:'Vector 1',targetV2:'Vector 2',transTargetLabel:'Apply to'
    ,sumVectors:'ADD',dotVectors:'DOT PRODUCT',crossVectors:'CROSS PRODUCT',translateVector:'TRANSLATE',rotateVector:'ROTATE',reflectVector:'REFLECT'
    ,matricesDescMain:'Basic matrix operations',matricesDescNote:'Addition, multiplication and visualization'
    ,sistemasDescMain:'Solve square linear systems',sistemasDescNote:'Methods: Cramer and inverse matrix'
    ,vectoresDescMain:'Vector operations in the plane',vectoresDescNote:'Addition, dot and cross with graph'
  },
  pt: {
    langName: 'Português',
    splashTitle: 'CALCULADORA VISUAL',
    infoTitle: 'Mais informações',
    infoBtn: 'Detalhes',
    play: 'PLAY',
    historial: 'HISTÓRICO',
    ajustes: 'AJUSTES',
    funciones: 'FUNÇÕES',
    select: 'Selecionar',
    matrices: 'Matrizes',
    sistemas: 'Sistemas',
    vectores: 'Vetores',
    modeBack: 'VOLTAR',
    selectBack: 'VOLTAR AO INÍCIO',
    navMatrices: 'MATRIZES',
    navSistemas: 'SISTEMAS',
    navVectores: 'VETORES',
    userLabel: 'Usuário',
    titleMatrices: 'OPERAÇÕES COM MATRIZES',
    titleSistemas: 'SISTEMAS LINEARES',
    titleVectores: 'OPERAÇÕES COM VETORES',
    trayTitle: 'Idiomas',
    close: 'Fechar',
    esLabel: 'Espanhol',
    enLabel: 'Inglês',
    ptLabel: 'Português',
    frLabel: 'Francês',
    deLabel: 'Alemão',
    itLabel: 'Italiano',
    infoStudents: 'Estudantes',
    infoSubject: 'Disciplina',
    infoTeacher: 'Professor',
    infoProject: 'Projeto',
    infoAbout: 'Sobre',
    infoVersion: 'Versão 1.0',
    settingsIdle: 'Animação passiva das cartas',
    settingsHover: 'Intensidade do hover',
    settingsGap: 'Espaçamento entre cartas',
    functionsTitle: 'Funções',
    funcMatricesDesc: 'Soma, multiplicação, visualização',
    funcVectorsDesc: 'Soma, produto escalar e vetorial',
    funcSystemsDesc: 'Cramer e matriz inversa',
    funcUI: 'Interface',
    funcUIDesc: 'Animações, personalização e banners',
    historyTitle: 'Histórico'
    ,rowsA:'Linhas A',colsA:'Colunas A',rowsB:'Linhas B',colsB:'Colunas B'
    ,createMatrices:'CRIAR MATRIZES'
    ,gridA:'Matriz A',gridB:'Matriz B'
    ,sumMatrices:'SOMAR',mulMatrices:'MULTIPLICAR',transposeMatrix:'TRANSPOR A',inverseMatrix:'INVERSA A',clearMatrices:'LIMPAR'
    ,systemN:'Tamanho n',createSystem:'CRIAR SISTEMA',gridSystemA:'Matriz A',gridSystemB:'Vetor b',solveCramer:'CRAMER',solveInverse:'MATRIZ INVERSA'
    ,vecModePanelTitle:'Entrada',vecInputMode:'Modo',vecModePolar:'Magnitude e Ângulo',vecModeCart:'Componentes (x, y)'
    ,v1Title:'Vetor 1',v2Title:'Vetor 2'
    ,v1Mag:'Magnitude',v1Ang:'Ângulo (°)',v1X:'Componente X',v1Y:'Componente Y'
    ,v2Mag:'Magnitude',v2Ang:'Ângulo (°)',v2X:'Componente X',v2Y:'Componente Y'
    ,transformPanelTitle:'Transformação',transDx:'Transladar dx',transDy:'Transladar dy',transAng:'Ângulo de rotação (°)'
    ,axisX:'Eixo X',axisY:'Eixo Y',transAxisLabel:'Reflexão'
    ,targetV1:'Vetor 1',targetV2:'Vetor 2',transTargetLabel:'Aplicar a'
    ,sumVectors:'SOMAR',dotVectors:'PRODUTO ESCALAR',crossVectors:'PRODUTO VETORIAL',translateVector:'TRANSLADAR',rotateVector:'ROTACIONAR',reflectVector:'REFLETIR'
    ,matricesDescMain:'Operações básicas com matrizes',matricesDescNote:'Soma, multiplicação e visualização matricial'
    ,sistemasDescMain:'Resolver sistemas lineares quadrados',sistemasDescNote:'Métodos: Cramer e matriz inversa'
    ,vectoresDescMain:'Operações com vetores no plano',vectoresDescNote:'Soma, produto escalar e vetorial com gráfico'
  },
  fr: {
    langName: 'Français',
    splashTitle: 'CALCULATRICE VISUELLE',
    infoTitle: 'Plus d\'infos',
    infoBtn: 'Détails',
    play: 'PLAY',
    historial: 'HISTORIQUE',
    ajustes: 'RÉGLAGES',
    funciones: 'FONCTIONS',
    select: 'Sélectionner',
    matrices: 'Matrices',
    sistemas: 'Systèmes',
    vectores: 'Vecteurs',
    modeBack: 'RETOUR',
    selectBack: 'RETOUR À L\'ACCUEIL',
    navMatrices: 'MATRICES',
    navSistemas: 'SYSTÈMES',
    navVectores: 'VECTEURS',
    userLabel: 'Utilisateur',
    titleMatrices: 'OPÉRATIONS SUR MATRICES',
    titleSistemas: 'SYSTÈMES LINÉAIRES',
    titleVectores: 'OPÉRATIONS SUR VECTEURS',
    trayTitle: 'Langues',
    close: 'Fermer',
    esLabel: 'Espagnol',
    enLabel: 'Anglais',
    ptLabel: 'Portugais',
    frLabel: 'Français',
    deLabel: 'Allemand',
    itLabel: 'Italien',
    infoStudents: 'Étudiants',
    infoSubject: 'Matière',
    infoTeacher: 'Enseignant',
    infoProject: 'Projet',
    infoAbout: 'À propos',
    infoVersion: 'Version 1.0',
    settingsIdle: 'Animation passive des cartes',
    settingsHover: 'Intensité du survol',
    settingsGap: 'Espacement des cartes',
    functionsTitle: 'Fonctions',
    funcMatricesDesc: 'Somme, multiplication, visualisation',
    funcVectorsDesc: 'Somme, produit scalaire et vectoriel',
    funcSystemsDesc: 'Cramer et matrice inverse',
    funcUI: 'Interface',
    funcUIDesc: 'Animations, personnalisation et bannières',
    historyTitle: 'Historique'
    ,rowsA:'Lignes A',colsA:'Colonnes A',rowsB:'Lignes B',colsB:'Colonnes B'
    ,createMatrices:'CRÉER MATRICES'
    ,gridA:'Matrice A',gridB:'Matrice B'
    ,sumMatrices:'ADDITION',mulMatrices:'MULTIPLICATION',transposeMatrix:'TRANSPOSE A',inverseMatrix:'INVERSE A',clearMatrices:'EFFACER'
    ,systemN:'Taille n',createSystem:'CRÉER SYSTÈME',gridSystemA:'Matrice A',gridSystemB:'Vecteur b',solveCramer:'CRAMER',solveInverse:'MATRICE INVERSE'
    ,vecModePanelTitle:'Entrée',vecInputMode:'Mode',vecModePolar:'Magnitude et Angle',vecModeCart:'Composants (x, y)'
    ,v1Title:'Vecteur 1',v2Title:'Vecteur 2'
    ,v1Mag:'Magnitude',v1Ang:'Angle (°)',v1X:'Composante X',v1Y:'Composante Y'
    ,v2Mag:'Magnitude',v2Ang:'Angle (°)',v2X:'Composante X',v2Y:'Composante Y'
    ,transformPanelTitle:'Transformation',transDx:'Translation dx',transDy:'Translation dy',transAng:'Angle de rotation (°)'
    ,axisX:'Axe X',axisY:'Axe Y',transAxisLabel:'Réflexion'
    ,targetV1:'Vecteur 1',targetV2:'Vecteur 2',transTargetLabel:'Appliquer à'
    ,sumVectors:'ADDITION',dotVectors:'PRODUIT SCALAIRE',crossVectors:'PRODUIT VECTORIEL',translateVector:'TRANSLATION',rotateVector:'ROTATION',reflectVector:'RÉFLEXION'
    ,matricesDescMain:'Opérations de base sur matrices',matricesDescNote:'Addition, multiplication et visualisation matricielle'
    ,sistemasDescMain:'Résoudre des systèmes linéaires carrés',sistemasDescNote:'Méthodes : Cramer et matrice inverse'
    ,vectoresDescMain:'Opérations sur les vecteurs dans le plan',vectoresDescNote:'Somme, produit scalaire et vectoriel avec graphique'
  },
  de: {
    langName: 'Deutsch',
    splashTitle: 'VISUELLER RECHNER',
    infoTitle: 'Mehr Infos',
    infoBtn: 'Details',
    play: 'PLAY',
    historial: 'VERLAUF',
    ajustes: 'EINSTELLUNGEN',
    funciones: 'FUNKTIONEN',
    select: 'Auswählen',
    matrices: 'Matrizen',
    sistemas: 'Systeme',
    vectores: 'Vektoren',
    modeBack: 'ZURÜCK',
    selectBack: 'ZURÜCK ZUM START',
    navMatrices: 'MATRIZEN',
    navSistemas: 'SYSTEME',
    navVectores: 'VEKTOREN',
    userLabel: 'Benutzer',
    titleMatrices: 'MATRIXOPERATIONEN',
    titleSistemas: 'LINEARE SYSTEME',
    titleVectores: 'VEKTOROPERATIONEN',
    trayTitle: 'Sprachen',
    close: 'Schließen',
    esLabel: 'Spanisch',
    enLabel: 'Englisch',
    ptLabel: 'Portugiesisch',
    frLabel: 'Französisch',
    deLabel: 'Deutsch',
    itLabel: 'Italienisch',
    infoStudents: 'Studierende',
    infoSubject: 'Fach',
    infoTeacher: 'Lehrkraft',
    infoProject: 'Projekt',
    infoAbout: 'Über',
    infoVersion: 'Version 1.0',
    settingsIdle: 'Passive Kartenanimation',
    settingsHover: 'Hover-Intensität',
    settingsGap: 'Kartenabstand',
    functionsTitle: 'Funktionen',
    funcMatricesDesc: 'Addition, Multiplikation, Visualisierung',
    funcVectorsDesc: 'Addition, Skalar- und Kreuzprodukt',
    funcSystemsDesc: 'Cramer und inverse Matrix',
    funcUI: 'Interface',
    funcUIDesc: 'Animationen, Anpassung und Banner',
    historyTitle: 'Verlauf'
    ,rowsA:'Zeilen A',colsA:'Spalten A',rowsB:'Zeilen B',colsB:'Spalten B'
    ,createMatrices:'MATRIZEN ERSTELLEN'
    ,gridA:'Matrix A',gridB:'Matrix B'
    ,sumMatrices:'ADDIEREN',mulMatrices:'MULTIPLIZIEREN',transposeMatrix:'TRANSPOSE A',inverseMatrix:'INVERSE A',clearMatrices:'LEEREN'
    ,systemN:'Größe n',createSystem:'SYSTEM ERSTELLEN',gridSystemA:'Matrix A',gridSystemB:'Vektor b',solveCramer:'CRAMER',solveInverse:'INVERSEMATRIX'
    ,vecModePanelTitle:'Eingabe',vecInputMode:'Modus',vecModePolar:'Magnitude & Winkel',vecModeCart:'Komponenten (x, y)'
    ,v1Title:'Vektor 1',v2Title:'Vektor 2'
    ,v1Mag:'Betrag',v1Ang:'Winkel (°)',v1X:'X-Komponente',v1Y:'Y-Komponente'
    ,v2Mag:'Betrag',v2Ang:'Winkel (°)',v2X:'X-Komponente',v2Y:'Y-Komponente'
    ,transformPanelTitle:'Transformation',transDx:'Verschiebung dx',transDy:'Verschiebung dy',transAng:'Rotationswinkel (°)'
    ,axisX:'Achse X',axisY:'Achse Y',transAxisLabel:'Spiegelung'
    ,targetV1:'Vektor 1',targetV2:'Vektor 2',transTargetLabel:'Anwenden auf'
    ,sumVectors:'ADDIEREN',dotVectors:'SKALARPRODUKT',crossVectors:'KREUZPRODUKT',translateVector:'VERSCHIEBEN',rotateVector:'ROTIEREN',reflectVector:'SPIEGELN'
    ,matricesDescMain:'Grundlegende Matrixoperationen',matricesDescNote:'Addition, Multiplikation und Visualisierung'
    ,sistemasDescMain:'Quadratische lineare Systeme lösen',sistemasDescNote:'Methoden: Cramer und inverse Matrix'
    ,vectoresDescMain:'Vektoroperationen in der Ebene',vectoresDescNote:'Addition, Skalar- und Kreuzprodukt mit Grafik'
  },
  it: {
    langName: 'Italiano',
    splashTitle: 'CALCOLATRICE VISIVA',
    infoTitle: 'Più info',
    infoBtn: 'Dettagli',
    play: 'PLAY',
    historial: 'STORICO',
    ajustes: 'IMPOSTAZIONI',
    funciones: 'FUNZIONI',
    select: 'Seleziona',
    matrices: 'Matrici',
    sistemas: 'Sistemi',
    vectores: 'Vettori',
    modeBack: 'INDIETRO',
    selectBack: 'TORNA ALL\'INIZIO',
    navMatrices: 'MATRICI',
    navSistemas: 'SISTEMI',
    navVectores: 'VETTORI',
    userLabel: 'Utente',
    titleMatrices: 'OPERAZIONI CON MATRICI',
    titleSistemas: 'SISTEMI LINEARI',
    titleVectores: 'OPERAZIONI CON VETTORI',
    trayTitle: 'Lingue',
    close: 'Chiudi',
    esLabel: 'Spagnolo',
    enLabel: 'Inglese',
    ptLabel: 'Portoghese',
    frLabel: 'Francese',
    deLabel: 'Tedesco',
    itLabel: 'Italiano',
    infoStudents: 'Studenti',
    infoSubject: 'Materia',
    infoTeacher: 'Docente',
    infoProject: 'Progetto',
    infoAbout: 'Informazioni',
    infoVersion: 'Versione 1.0',
    settingsIdle: 'Animazione passiva carte',
    settingsHover: 'Intensità hover',
    settingsGap: 'Spaziatura carte',
    functionsTitle: 'Funzioni',
    funcMatricesDesc: 'Somma, moltiplicazione, visualizzazione',
    funcVectorsDesc: 'Somma, prodotto scalare e vettoriale',
    funcSystemsDesc: 'Cramer e matrice inversa',
    funcUI: 'Interfaccia',
    funcUIDesc: 'Animazioni, personalizzazione e banner',
    historyTitle: 'Storico'
    ,rowsA:'Righe A',colsA:'Colonne A',rowsB:'Righe B',colsB:'Colonne B'
    ,createMatrices:'CREA MATRICI'
    ,gridA:'Matrice A',gridB:'Matrice B'
    ,sumMatrices:'SOMMA',mulMatrices:'MOLTIPLICA',transposeMatrix:'TRASPORRE A',inverseMatrix:'INVERSA A',clearMatrices:'PULIRE'
    ,systemN:'Dimensione n',createSystem:'CREA SISTEMA',gridSystemA:'Matrice A',gridSystemB:'Vettore b',solveCramer:'CRAMER',solveInverse:'MATRICE INVERSA'
    ,vecModePanelTitle:'Input',vecInputMode:'Modalità',vecModePolar:'Magnitudine e Angolo',vecModeCart:'Componenti (x, y)'
    ,v1Title:'Vettore 1',v2Title:'Vettore 2'
    ,v1Mag:'Magnitudine',v1Ang:'Angolo (°)',v1X:'Componente X',v1Y:'Componente Y'
    ,v2Mag:'Magnitudine',v2Ang:'Angolo (°)',v2X:'Componente X',v2Y:'Componente Y'
    ,transformPanelTitle:'Trasformazione',transDx:'Traslazione dx',transDy:'Traslazione dy',transAng:'Angolo di rotazione (°)'
    ,axisX:'Asse X',axisY:'Asse Y',transAxisLabel:'Riflessione'
    ,targetV1:'Vettore 1',targetV2:'Vettore 2',transTargetLabel:'Applica a'
    ,sumVectors:'SOMMA',dotVectors:'PRODOTTO SCALARE',crossVectors:'PRODOTTO VETTORIALE',translateVector:'TRASLARE',rotateVector:'RUOTARE',reflectVector:'RIFLETTERE'
    ,matricesDescMain:'Operazioni di base con matrici',matricesDescNote:'Somma, moltiplicazione e visualizzazione matriciale'
    ,sistemasDescMain:'Risolvi sistemi lineari quadrati',sistemasDescNote:'Metodi: Cramer e matrice inversa'
    ,vectoresDescMain:'Operazioni sui vettori nel piano',vectoresDescNote:'Somma, prodotto scalare e vettoriale con grafico'
  },
  ja: {
    langName: '日本語',
    splashTitle: 'ビジュアル計算機',
    infoTitle: '詳細情報',
    infoBtn: '詳細',
    play: 'プレイ',
    historial: '履歴',
    ajustes: '設定',
    funciones: '機能',
    select: '選択',
    matrices: '行列',
    sistemas: 'システム',
    vectores: 'ベクトル',
    modeBack: '戻る',
    selectBack: '最初に戻る',
    navMatrices: '行列',
    navSistemas: 'システム',
    navVectores: 'ベクトル',
    userLabel: 'ユーザー',
    titleMatrices: '行列の操作',
    titleSistemas: '線形システム',
    titleVectores: 'ベクトルの操作',
    trayTitle: '言語',
    close: '閉じる',
    jaLabel: '日本語',
    mcLabel: 'Minecraft',
    infoStudents: '学生',
    infoSubject: '科目',
    infoTeacher: '教師',
    infoProject: 'プロジェクト',
    infoAbout: '概要',
    infoVersion: 'バージョン 1.0',
    settingsIdle: 'カードのパッシブアニメーション',
    settingsHover: 'ホバー強度',
    settingsGap: 'カード間隔',
    functionsTitle: '機能',
    funcMatricesDesc: '加算・乗算・可視化',
    funcVectorsDesc: '加算・内積・外積',
    funcSystemsDesc: 'クラメルと逆行列',
    funcUI: 'インターフェース',
    funcUIDesc: 'アニメーション・カスタマイズ・バナー',
    historyTitle: '履歴'
    ,rowsA:'行列Aの行',colsA:'行列Aの列',rowsB:'行列Bの行',colsB:'行列Bの列'
    ,createMatrices:'行列を作成'
    ,gridA:'行列A',gridB:'行列B'
    ,sumMatrices:'加算',mulMatrices:'乗算',transposeMatrix:'Aの転置',inverseMatrix:'Aの逆行列',clearMatrices:'クリア'
    ,systemN:'サイズ n',createSystem:'システム作成',gridSystemA:'行列A',gridSystemB:'ベクトルb',solveCramer:'クラメル',solveInverse:'逆行列法'
    ,vecModePanelTitle:'入力',vecInputMode:'モード',vecModePolar:'大きさと角度',vecModeCart:'成分 (x, y)'
    ,v1Title:'ベクトル1',v2Title:'ベクトル2'
    ,v1Mag:'大きさ',v1Ang:'角度 (°)',v1X:'X成分',v1Y:'Y成分'
    ,v2Mag:'大きさ',v2Ang:'角度 (°)',v2X:'X成分',v2Y:'Y成分'
    ,transformPanelTitle:'変換',transDx:'平行移動 dx',transDy:'平行移動 dy',transAng:'回転角 (°)'
    ,axisX:'軸X',axisY:'軸Y',transAxisLabel:'反射'
    ,targetV1:'ベクトル1',targetV2:'ベクトル2',transTargetLabel:'適用先'
    ,sumVectors:'加算',dotVectors:'内積',crossVectors:'外積',translateVector:'移動',rotateVector:'回転',reflectVector:'反射'
    ,matricesDescMain:'基本的な行列操作',matricesDescNote:'加算・乗算・可視化'
    ,sistemasDescMain:'正方の線形方程式を解く',sistemasDescNote:'手法：クラメルと逆行列'
    ,vectoresDescMain:'平面でのベクトル操作',vectoresDescNote:'加算・内積・外積（グラフ付き）'
  },
  zh: {
    langName: '中文',
    splashTitle: '可视化计算器',
    infoTitle: '更多信息',
    infoBtn: '详情',
    play: '开始',
    historial: '历史',
    ajustes: '设置',
    funciones: '功能',
    select: '选择',
    matrices: '矩阵',
    sistemas: '系统',
    vectores: '向量',
    modeBack: '返回',
    selectBack: '返回到首页',
    navMatrices: '矩阵',
    navSistemas: '系统',
    navVectores: '向量',
    userLabel: '用户',
    titleMatrices: '矩阵运算',
    titleSistemas: '线性方程组',
    titleVectores: '向量运算',
    trayTitle: '语言',
    close: '关闭',
    zhLabel: '中文',
    koLabel: '韩语',
    infoStudents: '学生',
    infoSubject: '科目',
    infoTeacher: '教师',
    infoProject: '项目',
    infoAbout: '关于',
    infoVersion: '版本 1.0',
    settingsIdle: '卡片被动动画',
    settingsHover: '悬停强度',
    settingsGap: '卡片间距',
    functionsTitle: '功能',
    funcMatricesDesc: '加法、乘法、可视化',
    funcVectorsDesc: '加法、点积和叉积',
    funcSystemsDesc: '克莱姆与逆矩阵',
    funcUI: '界面',
    funcUIDesc: '动画、定制和横幅',
    historyTitle: '历史'
    ,rowsA:'A 行数',colsA:'A 列数',rowsB:'B 行数',colsB:'B 列数'
    ,createMatrices:'创建矩阵'
    ,gridA:'矩阵 A',gridB:'矩阵 B'
    ,sumMatrices:'加法',mulMatrices:'乘法',transposeMatrix:'A 转置',inverseMatrix:'A 逆矩阵',clearMatrices:'清空'
    ,systemN:'大小 n',createSystem:'创建系统',gridSystemA:'矩阵 A',gridSystemB:'向量 b',solveCramer:'克莱姆',solveInverse:'逆矩阵法'
    ,vecModePanelTitle:'输入',vecInputMode:'模式',vecModePolar:'大小与角度',vecModeCart:'分量 (x, y)'
    ,v1Title:'向量 1',v2Title:'向量 2'
    ,v1Mag:'大小',v1Ang:'角度 (°)',v1X:'X 分量',v1Y:'Y 分量'
    ,v2Mag:'大小',v2Ang:'角度 (°)',v2X:'X 分量',v2Y:'Y 分量'
    ,transformPanelTitle:'变换',transDx:'平移 dx',transDy:'平移 dy',transAng:'旋转角 (°)'
    ,axisX:'X 轴',axisY:'Y 轴',transAxisLabel:'反射'
    ,targetV1:'向量 1',targetV2:'向量 2',transTargetLabel:'应用到'
    ,sumVectors:'加法',dotVectors:'点积',crossVectors:'叉积',translateVector:'平移',rotateVector:'旋转',reflectVector:'反射'
    ,matricesDescMain:'基础矩阵运算',matricesDescNote:'加法、乘法与可视化'
    ,sistemasDescMain:'求解方阵线性系统',sistemasDescNote:'方法：克莱姆与逆矩阵'
    ,vectoresDescMain:'平面向量运算',vectoresDescNote:'加法、点积和叉积（含图形）'
  },
  ko: {
    langName: '한국어',
    splashTitle: '비주얼 계산기',
    infoTitle: '자세한 정보',
    infoBtn: '상세',
    play: '시작',
    historial: '기록',
    ajustes: '설정',
    funciones: '기능',
    select: '선택',
    matrices: '행렬',
    sistemas: '시스템',
    vectores: '벡터',
    modeBack: '뒤로',
    selectBack: '처음으로',
    navMatrices: '행렬',
    navSistemas: '시스템',
    navVectores: '벡터',
    userLabel: '사용자',
    titleMatrices: '행렬 연산',
    titleSistemas: '선형 시스템',
    titleVectores: '벡터 연산',
    trayTitle: '언어',
    close: '닫기',
    zhLabel: '중국어',
    koLabel: '한국어',
    infoStudents: '학생',
    infoSubject: '과목',
    infoTeacher: '교사',
    infoProject: '프로젝트',
    infoAbout: '정보',
    infoVersion: '버전 1.0',
    settingsIdle: '카드 패시브 애니메이션',
    settingsHover: '호버 강도',
    settingsGap: '카드 간격',
    functionsTitle: '기능',
    funcMatricesDesc: '더하기, 곱하기, 시각화',
    funcVectorsDesc: '더하기, 내적과 외적',
    funcSystemsDesc: '크래머와 역행렬',
    funcUI: '인터페이스',
    funcUIDesc: '애니메이션, 커스터마이즈, 배너',
    historyTitle: '기록'
    ,rowsA:'A 행',colsA:'A 열',rowsB:'B 행',colsB:'B 열'
    ,createMatrices:'행렬 생성'
    ,gridA:'행렬 A',gridB:'행렬 B'
    ,sumMatrices:'더하기',mulMatrices:'곱하기',transposeMatrix:'A 전치',inverseMatrix:'A 역행렬',clearMatrices:'지우기'
    ,systemN:'크기 n',createSystem:'시스템 생성',gridSystemA:'행렬 A',gridSystemB:'벡터 b',solveCramer:'크래머',solveInverse:'역행렬법'
    ,vecModePanelTitle:'입력',vecInputMode:'모드',vecModePolar:'크기와 각도',vecModeCart:'성분 (x, y)'
    ,v1Title:'벡터 1',v2Title:'벡터 2'
    ,v1Mag:'크기',v1Ang:'각도 (°)',v1X:'X 성분',v1Y:'Y 성분'
    ,v2Mag:'크기',v2Ang:'각도 (°)',v2X:'X 성분',v2Y:'Y 성분'
    ,transformPanelTitle:'변환',transDx:'이동 dx',transDy:'이동 dy',transAng:'회전 각 (°)'
    ,axisX:'X 축',axisY:'Y 축',transAxisLabel:'반사'
    ,targetV1:'벡터 1',targetV2:'벡터 2',transTargetLabel:'적용 대상'
    ,sumVectors:'더하기',dotVectors:'내적',crossVectors:'외적',translateVector:'이동',rotateVector:'회전',reflectVector:'반사'
    ,matricesDescMain:'기본 행렬 연산',matricesDescNote:'덧셈, 곱셈, 시각화'
    ,sistemasDescMain:'정방 선형 시스템 해석',sistemasDescNote:'방법: 크래머와 역행렬'
    ,vectoresDescMain:'평면에서의 벡터 연산',vectoresDescNote:'덧셈, 내적, 외적 (그래프 포함)'
  }
}

function applyLang(lang){
  const t = i18n[lang] || i18n.es
  document.documentElement.lang = lang
  const splashTitle = document.querySelector('.splash-title')
  if(splashTitle) splashTitle.textContent = t.splashTitle
  const infoTitle = document.querySelector('.info-title')
  const infoBtn = document.getElementById('infoBtn')
  if(infoTitle) infoTitle.textContent = t.infoTitle
  if(infoBtn) infoBtn.textContent = t.infoBtn
  const play = document.getElementById('play')
  const historial = document.getElementById('historialBtn')
  const ajustes = document.getElementById('ajustesBtn')
  const funciones = document.getElementById('funcionesBtn')
  if(play) play.textContent = t.play
  if(historial) historial.textContent = t.historial
  if(ajustes) ajustes.textContent = t.ajustes
  if(funciones) funciones.textContent = t.funciones
  document.querySelectorAll('.blind-card .blind-head').forEach(el=>{ el.textContent = t.select })
  const titles = Array.from(document.querySelectorAll('.blind-card'))
  titles.forEach(el=>{
    const tt = el.querySelector('.blind-title')
    if(!tt) return
    if(el.classList.contains('blue')) tt.textContent = t.matrices
    else if(el.classList.contains('orange')) tt.textContent = t.sistemas
    else if(el.classList.contains('purple')) tt.textContent = t.vectores
  })
  const bdBlue = document.querySelector('.blind-card.blue .blind-desc')
  if(bdBlue){
    const p = bdBlue.querySelector('p')
    const note = bdBlue.querySelector('.note')
    if(p){ p.textContent = t.matricesDescMain; p.setAttribute('data-text', t.matricesDescMain) }
    if(note){ note.textContent = t.matricesDescNote; note.setAttribute('data-text', t.matricesDescNote) }
  }
  const bdOrange = document.querySelector('.blind-card.orange .blind-desc')
  if(bdOrange){
    const p = bdOrange.querySelector('p')
    const note = bdOrange.querySelector('.note')
    if(p){ p.textContent = t.sistemasDescMain; p.setAttribute('data-text', t.sistemasDescMain) }
    if(note){ note.textContent = t.sistemasDescNote; note.setAttribute('data-text', t.sistemasDescNote) }
  }
  const bdPurple = document.querySelector('.blind-card.purple .blind-desc')
  if(bdPurple){
    const p = bdPurple.querySelector('p')
    const note = bdPurple.querySelector('.note')
    if(p){ p.textContent = t.vectoresDescMain; p.setAttribute('data-text', t.vectoresDescMain) }
    if(note){ note.textContent = t.vectoresDescNote; note.setAttribute('data-text', t.vectoresDescNote) }
  }
  const modeBack = document.getElementById('modeBack')
  if(modeBack) modeBack.textContent = t.modeBack
  const selectBack = document.getElementById('selectBack')
  if(selectBack) selectBack.textContent = t.selectBack
  const trayClose = document.getElementById('trayClose')
  if(trayClose) trayClose.textContent = t.close
  const navBtns = Array.from(document.querySelectorAll('.nav-btn'))
  navBtns.forEach(btn=>{
    if(btn.dataset.section==='matrices') btn.textContent = t.navMatrices
    else if(btn.dataset.section==='sistemas') btn.textContent = t.navSistemas
    else if(btn.dataset.section==='vectores') btn.textContent = t.navVectores
  })
  const user = document.querySelector('.sidebar .user')
  if(user){
    const lines = user.innerHTML.split('<br>')
    const name = lines[1] || 'Juansito'
    user.innerHTML = `${t.userLabel}<br>${name}`
  }
  const st = Array.from(document.querySelectorAll('.section-title'))
  st.forEach(el=>{
    if(el.classList.contains('blue')) el.textContent = t.titleMatrices
    else if(el.classList.contains('orange')) el.textContent = t.titleSistemas
    else if(el.classList.contains('green')) el.textContent = t.titleVectores
  })
  const langBtn = document.getElementById('langBtn')
  if(langBtn) langBtn.textContent = t.trayTitle

  const setLabel = (inputId, text)=>{
    const el=document.getElementById(inputId)
    if(!el) return
    const lab=el.previousElementSibling
    if(lab && lab.tagName==='LABEL') lab.textContent=text
  }
  const setText = (id, text)=>{ const el=document.getElementById(id); if(el) el.textContent=text }
  const setPanelTitleBefore = (id, text)=>{
    const el=document.getElementById(id)
    if(el){ const tEl=el.previousElementSibling; if(tEl && tEl.classList.contains('panel-title')) tEl.textContent=text }
  }

  setLabel('rowsA', t.rowsA)
  setLabel('colsA', t.colsA)
  setLabel('rowsB', t.rowsB)
  setLabel('colsB', t.colsB)
  setText('createMatrices', t.createMatrices)
  setPanelTitleBefore('gridA', t.gridA)
  setPanelTitleBefore('gridB', t.gridB)
  setText('sumMatrices', t.sumMatrices)
  setText('mulMatrices', t.mulMatrices)
  setText('transposeMatrix', t.transposeMatrix)
  setText('inverseMatrix', t.inverseMatrix)
  setText('clearMatrices', t.clearMatrices)

  setLabel('systemN', t.systemN)
  setText('createSystem', t.createSystem)
  setPanelTitleBefore('gridSystemA', t.gridSystemA)
  setPanelTitleBefore('gridSystemB', t.gridSystemB)
  setText('solveCramer', t.solveCramer)
  setText('solveInverse', t.solveInverse)

  const vecModePanel=document.getElementById('vecModePanel')
  if(vecModePanel){ const tEl=vecModePanel.querySelector('.panel-title'); if(tEl) tEl.textContent = t.vecModePanelTitle }
  setLabel('vecInputMode', t.vecInputMode)
  const modeSel=document.getElementById('vecInputMode')
  if(modeSel){
    const opts=modeSel.querySelectorAll('option')
    opts.forEach(o=>{
      if(o.value==='polar') o.textContent = t.vecModePolar
      if(o.value==='cart') o.textContent = t.vecModeCart
    })
  }
  const v1Title=document.querySelector('.vcol .panel-title.blue')
  if(v1Title) v1Title.textContent = t.v1Title
  const v2Title=document.querySelector('.vcol .panel-title.orange')
  if(v2Title) v2Title.textContent = t.v2Title
  setLabel('v1Mag', t.v1Mag)
  setLabel('v1Ang', t.v1Ang)
  setLabel('v1X', t.v1X)
  setLabel('v1Y', t.v1Y)
  setLabel('v2Mag', t.v2Mag)
  setLabel('v2Ang', t.v2Ang)
  setLabel('v2X', t.v2X)
  setLabel('v2Y', t.v2Y)
  const transPanel=document.getElementById('transformPanel')
  if(transPanel){ const tEl=transPanel.querySelector('.panel-title'); if(tEl) tEl.textContent = t.transformPanelTitle }
  setLabel('transDx', t.transDx)
  setLabel('transDy', t.transDy)
  setLabel('transAng', t.transAng)
  const transAxis=document.getElementById('transAxis')
  if(transAxis){ const opts=transAxis.querySelectorAll('option'); opts.forEach(o=>{ if(o.value==='x') o.textContent = lang==='en'?'Axis X':'Eje X'; if(o.value==='y') o.textContent = lang==='en'?'Axis Y':'Eje Y' }) }
  if(transAxis){ const opts=transAxis.querySelectorAll('option'); opts.forEach(o=>{ if(o.value==='x') o.textContent = t.axisX; if(o.value==='y') o.textContent = t.axisY }) }
  setLabel('transAxis', t.transAxisLabel)
  const transTarget=document.getElementById('transTarget')
  if(transTarget){ const opts=transTarget.querySelectorAll('option'); opts.forEach(o=>{ if(o.value==='v1') o.textContent = t.targetV1; if(o.value==='v2') o.textContent = t.targetV2 }) }
  setLabel('transTarget', t.transTargetLabel)
  setText('sumVectors', t.sumVectors)
  setText('dotVectors', t.dotVectors)
  setText('crossVectors', t.crossVectors)
  setText('translateVector', t.translateVector)
  setText('rotateVector', t.rotateVector)
  setText('reflectVector', t.reflectVector)
}

function setLang(lang){
  localStorage.setItem('lang', lang)
  applyLang(lang)
  trayOverlay.classList.remove('show')
  trayOverlay.hidden = true
}

const langBtn = document.getElementById('langBtn')
if(langBtn){
  langBtn.addEventListener('click',()=>{
    const current = localStorage.getItem('lang') || 'es'
    const t = i18n[current] || i18n.es
    const codes = Object.keys(i18n)
    const body = `
      <div class="tray-section langs">
        ${codes.map(code=>{
          const name = (i18n[code] && i18n[code].langName) ? i18n[code].langName : code.toUpperCase()
          return `<div class=\"lang-item\"><button class=\"btn gray big\" data-lang=\"${code}\">${name}</button></div>`
        }).join('')}
      </div>
    `
    openTray(t.trayTitle, body)
    Array.from(document.querySelectorAll('[data-lang]')).forEach(btn=>{
      btn.addEventListener('click',()=>setLang(btn.dataset.lang))
    })
  })
}

// Enlaces para los botones pequeños de la mini-bar
;['topIcon','githubBtn2'].forEach(id=>{
  const el=document.getElementById(id)
  if(!el) return
  el.addEventListener('click',()=>{
    const url = el.dataset.link
    if(url && /^https?:\/\//.test(url)){
      window.open(url, '_blank')
    }
  })
})


applyLang(localStorage.getItem('lang') || 'es')

const titleEls = Array.from(document.querySelectorAll('.blind-title'))
titleEls.forEach(el=>{
  const text = el.textContent
  el.textContent = ''
  Array.from(text).forEach((ch,i)=>{
    const span=document.createElement('span')
    span.textContent=ch
    span.className='title-letter'
    span.style.animationDelay=`${i*240}ms`
    el.appendChild(span)
  })
})

// Información: sin animaciones ni envoltorios; restaurar texto plano
document.querySelectorAll('.blind-desc p, .blind-desc .note').forEach(el=>{
  const text = el.textContent.trim()
  el.textContent = text
  el.classList.add('glitch')
  el.setAttribute('data-text', text)
})

// Asignar colores por columna: primero blanco, segundo azul suave
Array.from(document.querySelectorAll('.blind-card .blind-desc')).forEach(block=>{
  const main = block.querySelector('p.glitch:not(.note)')
  const note = block.querySelector('p.note.glitch')
  if(main){ main.classList.remove('glitch-blue'); main.classList.add('glitch-white') }
  if(note){ note.classList.remove('glitch-white'); note.classList.add('glitch-blue') }
})

// Fondo OGL se monta vía Balatro.js desde index.html

// Animación reactiva al mouse para la imagen del título
const titleImg = document.querySelector('.splash-title-img')
const titleWrap = document.querySelector('.splash-title-img-wrap')
if(titleImg && titleWrap){
  const target = { x:0, y:0, r:0, s:1.20 }
  const current = { x:0, y:0, r:0, s:1.20 }
  let hovered = false
  function onMove(e){
    const rect = titleWrap.getBoundingClientRect()
    const dx = (e.clientX - rect.left) / rect.width - 0.5
    const dy = (e.clientY - rect.top) / rect.height - 0.5
    target.x = dx * 22
    target.y = dy * 16
    target.r = dx * 4
    target.s = 1.28
    hovered = true
  }
  function onEnter(){ hovered = true }
  function onLeave(){ hovered = false; target.x = 0; target.y = 0; target.r = 0; target.s = 1.18 }
  function loop(){
    current.x += (target.x - current.x) * 0.12
    current.y += (target.y - current.y) * 0.12
    current.r += (target.r - current.r) * 0.12
    current.s += (target.s - current.s) * 0.10
    titleImg.style.transform = `translate(${current.x}px, ${current.y}px) rotate(${current.r}deg) scale(${current.s})`
    const ox = current.x * 1.4
    const oy = current.y * 1.8
    const alpha = hovered ? 0.65 : 0.40
    titleImg.style.filter = `drop-shadow(${ox}px ${oy}px 36px rgba(0,153,255,${alpha}))`
    requestAnimationFrame(loop)
  }
  titleWrap.addEventListener('mousemove', onMove)
  titleWrap.addEventListener('mouseenter', onEnter)
  titleWrap.addEventListener('mouseleave', onLeave)
  requestAnimationFrame(loop)
}

const grids = { A:[], B:[], SA:[], SB:[] }

function buildGrid(container, rows, cols, fill=''){
  container.innerHTML = ''
  container.style.gridTemplateColumns = `repeat(${cols}, 72px)`
  const entries = []
  for(let i=0;i<rows;i++){
    const row=[]
    for(let j=0;j<cols;j++){
      const wrap=document.createElement('div')
      wrap.className='matrix-cell'
      const inp=document.createElement('input')
      inp.type='text'; inp.value=fill
      inp.placeholder='0'
      const prev=document.createElement('div')
      prev.className='cell-pretty'
      wrap.appendChild(inp); wrap.appendChild(prev); container.appendChild(wrap)
      function sanitize(v){ return v.replace(/[a-zA-Z]/g,'') }
      function formatPreview(v){ prev.innerHTML = formatMathDisplay(v) }
      function updatePretty(){
        const v=(inp.value||'').trim()
        if(v===''){
          prev.textContent='0'
          prev.classList.add('placeholder')
          wrap.classList.remove('formatted')
        }else{
          prev.classList.remove('placeholder')
          formatPreview(v)
        }
      }
      function commit(){
        const v=(inp.value||'').trim()
        if(v===''){
          updatePretty()
        }else{
          wrap.classList.add('formatted')
          formatPreview(v)
        }
      }
      inp.addEventListener('focus',()=>{ wrap.classList.remove('formatted') })
      inp.addEventListener('input',()=>{ inp.value=sanitize(inp.value); updatePretty() })
      inp.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key==='NumpadEnter'){ e.preventDefault(); commit(); inp.blur() } })
      inp.addEventListener('blur',()=>{ commit() })
      updatePretty()
      row.push(inp)
    }
    entries.push(row)
  }
  return entries
}

function parseExpr(s){
  const t=(s==null?"":String(s)).trim().toLowerCase()
  if(t===""||t==="-") return 0
  let u=t.replace(/π|pi/g,String(Math.PI)).replace(/\be\b/g,String(Math.E)).replace(/,/g,'.')
  u = u.replace(/\^/g,'**')
  u = u.replace(/√\s*\(([^)]+)\)/g,'Math.sqrt($1)').replace(/√\s*([0-9\.]+)/g,'Math.sqrt($1)')
  if(!/^[0-9\.,\s\+\-\*\/\^\(\)√]+$/.test(t)){
    const n=Number(t)
    return Number.isFinite(n)?n:0
  }
  try{ return Function('return ('+u+')')() }catch{ const n=Number(u); return Number.isFinite(n)?n:0 }
}

function formatMathDisplay(expr){
  const v=(expr||'').trim()
  if(v.includes('√')){
    const inner=v.replace(/√/g,'').replace(/^\((.*)\)$/,'$1')
    return `<span class="rad">√</span><span class="rad-arg">${inner}</span>`
  }
  const frac=v.match(/^\s*([\-\+]?\d+(?:[\.,]\d+)?)\s*\/\s*([\-\+]?\d+(?:[\.,]\d+)?)\s*$/)
  if(frac){
    return `<span class="frac"><span class="num">${frac[1]}</span><span class="bar"></span><span class="den">${frac[2]}</span></span>`
  }
  const pow=v.match(/^\s*([\-\+]?\d+(?:[\.,]\d+)?)\s*\^\s*(\d+)\s*$/)
  if(pow){
    return `<span class="pow"><span class="base">${pow[1]}</span><span class="exp">${pow[2]}</span></span>`
  }
  return v
}

function readGrid(entries){
  return entries.map(r=>r.map(e=>parseExpr(e.value)))
}

function readInt(id){
  const el=document.getElementById(id)
  const v=(el&&el.value||'').trim()
  if(!/^[0-9]+$/.test(v)) return NaN
  return parseInt(v,10)
}

function isEmpty(id){
  const el=document.getElementById(id)
  return !el || (String(el.value||'').trim()==='')
}

$('#createMatrices').addEventListener('click',()=>{
  if(isEmpty('rowsA')||isEmpty('colsA')||isEmpty('rowsB')||isEmpty('colsB')){
    showMessage('#matrixResult','Complete los campos de tamaño (filas y columnas) antes de crear matrices.',true);return
  }
  const ra=readInt('rowsA'), ca=readInt('colsA')
  const rb=readInt('rowsB'), cb=readInt('colsB')
  if(!Number.isInteger(ra)||!Number.isInteger(ca)||!Number.isInteger(rb)||!Number.isInteger(cb)||ra<1||ca<1||rb<1||cb<1){
    showMessage('#matrixResult','Ingrese números enteros positivos para filas y columnas.',true);return
  }
  grids.A = buildGrid($('#gridA'), ra, ca)
  grids.B = buildGrid($('#gridB'), rb, cb)
  showMessage('#matrixResult','Matrices creadas',false)
})

$('#clearMatrices').addEventListener('click',()=>{
  $('#gridA').innerHTML=''; $('#gridB').innerHTML=''; grids.A=[]; grids.B=[]
  $('#matrixResult').innerHTML=''
})

$('#sumMatrices').addEventListener('click',async()=>{
  if(!grids.A.length||!grids.B.length){showMessage('#matrixResult','Cree las matrices primero.',true);return}
  const A=readGrid(grids.A), B=readGrid(grids.B)
  if(A.length!==B.length||A[0].length!==B[0].length){showMessage('#matrixResult','Las matrices deben tener la misma dimensión para poder sumarse.',true);return}
  const res=await post('/api/matrix/add',{matrix_a:A,matrix_b:B})
  renderMatrixResult('#matrixResult', res.result)
  appendProcessMatrixSum('#matrixResult', A, B, res.result)
})

$('#mulMatrices').addEventListener('click',async()=>{
  if(!grids.A.length||!grids.B.length){showMessage('#matrixResult','Cree las matrices primero.',true);return}
  const A=readGrid(grids.A), B=readGrid(grids.B)
  if(A[0].length!==B.length){showMessage('#matrixResult','El número de columnas de A debe coincidir con el número de filas de B.',true);return}
  const res=await post('/api/matrix/multiply',{matrix_a:A,matrix_b:B})
  renderMatrixResult('#matrixResult', res.result)
  appendProcessMatrixMul('#matrixResult', A, B, res.result)
})

function renderMatrixResult(selector, matrix){
  const panel=$(selector); panel.classList.remove('error'); panel.classList.add('success'); panel.innerHTML=''
  const grid=document.createElement('div')
  grid.className='matrix-grid'
  grid.style.gridTemplateColumns=`repeat(${matrix[0].length}, 72px)`
  matrix.forEach((row,i)=>row.forEach((val,j)=>{
    const cell=document.createElement('input')
    cell.value=Number(val).toFixed(2)
    cell.readOnly=true
    cell.style.borderColor = val>0?'#33cc99':val<0?'#ff3333':'#b0b8c8'
    grid.appendChild(cell)
  }))
  panel.appendChild(grid)
}
function appendProcessMatrixSum(sel, A, B, C){
  const panel=$(sel)
  const p=document.createElement('div'); p.className='process'
  if(A.length&&B.length){
    const ex=`c[0,0]=${A[0][0]} + ${B[0][0]} = ${Number(C[0][0]).toFixed(2)}`
    p.textContent=`Se verificó tamaño igual (${A.length}x${A[0].length}). Ejemplo: ${ex}`
  }
  panel.appendChild(p)
}
function appendProcessMatrixMul(sel, A, B, C){
  const panel=$(sel)
  const p=document.createElement('div'); p.className='process'
  if(A.length&&B.length){
    const terms=A[0].map((_,k)=>`${A[0][k]}×${B[k][0]}`).join(' + ')
    const ex=`c[0,0]=${terms} = ${Number(C[0][0]).toFixed(2)}`
    p.textContent=`Se verificó columnas de A igual a filas de B (${A[0].length}=${B.length}). Ejemplo: ${ex}`
  }
  panel.appendChild(p)
}

$('#createSystem').addEventListener('click',()=>{
  const n=readInt('systemN')
  if(!Number.isInteger(n)||n<2){showMessage('#systemResult','Ingrese un tamaño entero (n ≥ 2) para el sistema.',true);return}
  grids.SA = buildGrid($('#gridSystemA'), n, n)
  $('#gridSystemB').innerHTML=''
  grids.SB = buildGrid($('#gridSystemB'), n, 1)
  showMessage('#systemResult','Sistema creado',false)
})

$('#solveCramer').addEventListener('click',async()=>{
  if(!grids.SA.length){showMessage('#systemResult','Cree el sistema primero.',true);return}
  const A=readGrid(grids.SA), b=readGrid(grids.SB).map(r=>r[0])
  try{const res=await post('/api/system/cramer',{matrix_a:A,vector_b:b}); renderSystemResult(res,'Cramer')}
  catch(e){showMessage('#systemResult',e.message,true)}
  try{const res2=await post('/api/system/cramer',{matrix_a:A,vector_b:b}); appendProcessSystem('Cramer', A, b, res2)}catch{}
})

$('#solveInverse').addEventListener('click',async()=>{
  if(!grids.SA.length){showMessage('#systemResult','Cree el sistema primero.',true);return}
  const A=readGrid(grids.SA), b=readGrid(grids.SB).map(r=>r[0])
  try{const res=await post('/api/system/inverse',{matrix_a:A,vector_b:b}); renderSystemResult(res,'Matriz Inversa')}
  catch(e){showMessage('#systemResult',e.message,true)}
  try{const res2=await post('/api/system/inverse',{matrix_a:A,vector_b:b}); appendProcessSystem('Matriz Inversa', A, b, res2)}catch{}
})

function renderSystemResult(res, method){
  const panel=$('#systemResult'); panel.classList.remove('error'); panel.classList.add('success'); panel.innerHTML=''
  const title=document.createElement('div'); title.textContent=`Resultado - ${method}`
  const list=document.createElement('div')
  list.style.marginTop='8px'
  const sols=(res.solutions||[]).map((v,i)=>`x${i+1} = ${Number(v).toFixed(4)}`).join('\n')
  list.textContent=`Determinante de A: ${Number(res.determinant||0).toFixed(4)}\n${sols}`
  panel.appendChild(title); panel.appendChild(list)
}
function appendProcessSystem(method, A, b, res){
  const panel=$('#systemResult')
  const p=document.createElement('div'); p.className='process'
  const det=Number(res.determinant||0).toFixed(4)
  const x=res.solutions||[]
  const ex=x.length?`x1 ≈ ${Number(x[0]).toFixed(4)}`:''
  p.textContent=`Se resolvió Ax=b por ${method}. Det(A)=${det}. ${ex}`
  panel.appendChild(p)
}

$('#sumVectors').addEventListener('click',async()=>{
  const tp=$('#transformPanel'); if(tp) tp.classList.add('hidden')
  const data = readVectors(); const res=await post('/api/vector/add',data); renderVectorResult(res); drawVectors(data,res)
  appendProcessVectors('Suma', data, res)
})
$('#dotVectors').addEventListener('click',async()=>{
  const tp=$('#transformPanel'); if(tp) tp.classList.add('hidden')
  const data = readVectors(); const res=await post('/api/vector/dot',data); renderVectorResult(res); drawVectors(data)
  appendProcessVectors('Producto Punto', data, res)
})
$('#crossVectors').addEventListener('click',async()=>{
  const tp=$('#transformPanel'); if(tp) tp.classList.add('hidden')
  const data = readVectors(); const res=await post('/api/vector/cross',data); renderVectorResult(res); drawVectors(data)
  appendProcessVectors('Producto Cruz', data, res)
})

function readVectors(){
  const modeSel = document.getElementById('vecInputMode')
  const mode = modeSel ? modeSel.value : 'polar'
  if(mode==='cart'){
    const v1x=parseExpr($('#v1X').value), v1y=parseExpr($('#v1Y').value)
    const v2x=parseExpr($('#v2X').value), v2y=parseExpr($('#v2Y').value)
    const v1m=Math.hypot(v1x,v1y), v1a=(Math.atan2(v1y,v1x)*180/Math.PI)
    const v2m=Math.hypot(v2x,v2y), v2a=(Math.atan2(v2y,v2x)*180/Math.PI)
    return { vector1:{ magnitude:v1m, angle:v1a }, vector2:{ magnitude:v2m, angle:v2a } }
  }else{
    const v1m=parseExpr($('#v1Mag').value), v1a=parseExpr($('#v1Ang').value)
    const v2m=parseExpr($('#v2Mag').value), v2a=parseExpr($('#v2Ang').value)
    const c1=polarToXY(v1m,v1a), c2=polarToXY(v2m,v2a)
    const d1=$('#v1Comp'), d2=$('#v2Comp')
    if(d1){ d1.textContent = `Componentes: (${Number(c1.x).toFixed(2)}, ${Number(c1.y).toFixed(2)})` }
    if(d2){ d2.textContent = `Componentes: (${Number(c2.x).toFixed(2)}, ${Number(c2.y).toFixed(2)})` }
    return { vector1:{ magnitude:v1m, angle:v1a }, vector2:{ magnitude:v2m, angle:v2a } }
  }
}

function renderVectorResult(res){
  const panel=$('#vectorResult'); panel.classList.remove('error'); panel.classList.add('success'); panel.innerHTML=''
  const desc=document.createElement('div')
  desc.className='process'
  if(res && (res.operation==='Traslado' || res.operation==='Rotación' || res.operation==='Reflexión') && Array.isArray(res.result_components)){
    const rx=Number(res.result_components[0]), ry=Number(res.result_components[1])
    const mag=Math.hypot(rx,ry), ang=(Math.atan2(ry,rx)*180/Math.PI)
    const tgt=(res.target||'v1').toUpperCase()
    desc.textContent=`${res.operation} de ${tgt}: r = (${rx.toFixed(2)}, ${ry.toFixed(2)})\nMagnitud ≈ ${mag.toFixed(2)}, Ángulo ≈ ${ang.toFixed(2)}°`
  }else if(res && Array.isArray(res.result_components) && res.result_components.length>=2){
    const rx=Number(res.result_components[0])
    const ry=Number(res.result_components[1])
    const mag=res.result_magnitude!=null?Number(res.result_magnitude):Math.hypot(rx,ry)
    const ang=res.result_angle!=null?Number(res.result_angle):(Math.atan2(ry,rx)*180/Math.PI)
    desc.textContent=`Suma de vectores: r = (${rx.toFixed(2)}, ${ry.toFixed(2)})\nMagnitud ≈ ${mag.toFixed(2)}, Ángulo ≈ ${ang.toFixed(2)}°`
  }else if(res && typeof res.result==='number'){
    desc.textContent=`Producto punto: ${Number(res.result).toFixed(2)}`
  }else if(res && Array.isArray(res.result_components) && res.result_components.length===3){
    const c=res.result_components.map(n=>Number(n).toFixed(2)).join(', ')
    desc.textContent=`Producto cruz: r = (${c})`
  }else{
    desc.textContent=`Operación realizada`
  }
  panel.appendChild(desc)
}
function appendProcessVectors(op, data, res){
  const panel=$('#vectorResult')
  const p=document.createElement('div'); p.className='process'
  const v1x=(data.vector1.magnitude*Math.cos(data.vector1.angle*Math.PI/180)).toFixed(2)
  const v1y=(data.vector1.magnitude*Math.sin(data.vector1.angle*Math.PI/180)).toFixed(2)
  const v2x=(data.vector2.magnitude*Math.cos(data.vector2.angle*Math.PI/180)).toFixed(2)
  const v2y=(data.vector2.magnitude*Math.sin(data.vector2.angle*Math.PI/180)).toFixed(2)
  let t=`v1=(${v1x},${v1y}), v2=(${v2x},${v2y})`
  if(op==='Suma'&&res&&res.result_components){t+=` ⇒ r=(${Number(res.result_components[0]).toFixed(2)},${Number(res.result_components[1]).toFixed(2)})`}
  if(op==='Traslado'&&res&&res.result_components){
    const tgt=(data.target||'v1').toUpperCase()
    const bx=tgt==='V2'?v2x:v1x, by=tgt==='V2'?v2y:v1y
    t=`${tgt}=(${bx},${by}), d=(${Number(data.dx||0).toFixed(2)},${Number(data.dy||0).toFixed(2)}) ⇒ r=(${Number(res.result_components[0]).toFixed(2)},${Number(res.result_components[1]).toFixed(2)})`
  }
  if(op==='Rotación'&&res&&res.result_components){
    const tgt=(data.target||'v1').toUpperCase()
    const bx=tgt==='V2'?v2x:v1x, by=tgt==='V2'?v2y:v1y
    t=`${tgt}=(${bx},${by}), θ=${Number(data.angle||0).toFixed(2)}° ⇒ r=(${Number(res.result_components[0]).toFixed(2)},${Number(res.result_components[1]).toFixed(2)})`
  }
  if(op==='Reflexión'&&res&&res.result_components){
    const tgt=(data.target||'v1').toUpperCase()
    const bx=tgt==='V2'?v2x:v1x, by=tgt==='V2'?v2y:v1y
    t=`${tgt}=(${bx},${by}), eje=${String(data.axis||'x').toUpperCase()} ⇒ r=(${Number(res.result_components[0]).toFixed(2)},${Number(res.result_components[1]).toFixed(2)})`
  }
  p.textContent=`${op}. ${t}`
  panel.appendChild(p)
}

async function post(path, data){
  try{
    const r = await fetch(API+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
    const j = await r.json()
    if(!r.ok) throw new Error(j.error||'Error')
    return j
  }catch{
    return computeLocal(path, data)
  }
}

function showMessage(selector, msg, error){
  const el=$(selector); el.classList.toggle('error',!!error); el.classList.toggle('success',!error); el.textContent=msg
}

function polarToXY(m,a){const rad=a*Math.PI/180;return {x:m*Math.cos(rad),y:m*Math.sin(rad)}}

function updateVectorMode(){
  const modeSel=document.getElementById('vecInputMode')
  const mode=modeSel?modeSel.value:'polar'
  const showCart=mode==='cart'
  document.querySelectorAll('.mode-cart').forEach(el=>{ el.classList.toggle('hidden', !showCart) })
  document.querySelectorAll('.mode-polar').forEach(el=>{ el.classList.toggle('hidden', showCart) })
  const c1=$('#v1Comp'), c2=$('#v2Comp')
  if(c1) c1.classList.toggle('hidden', showCart)
  if(c2) c2.classList.toggle('hidden', showCart)
  if(!showCart){
    const v = readVectors()
    // readVectors already updates components display in polar mode
  }
}

{ const modeSel=document.getElementById('vecInputMode'); if(modeSel){ modeSel.addEventListener('change', updateVectorMode); updateVectorMode() } }
;['v1Mag','v1Ang','v2Mag','v2Ang'].forEach(id=>{ const el=document.getElementById(id); if(el){ el.addEventListener('input',()=>{ const v=readVectors() }) } })

function drawVectors(data, res){
  const c = $('#vectorCanvas'), ctx=c.getContext('2d')
  ctx.clearRect(0,0,c.width,c.height)
  const w=c.width,h=c.height
  const origin={x:w/2,y:h/2}
  ctx.fillStyle='#0b0f19'; ctx.fillRect(0,0,w,h)
  ctx.strokeStyle='#2d3548'; ctx.lineWidth=1
  for(let x=0;x<w;x+=50){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke()}
  for(let y=0;y<h;y+=50){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}
  ctx.strokeStyle='#4a5568'; ctx.lineWidth=2
  ctx.beginPath(); ctx.moveTo(0,origin.y); ctx.lineTo(w,origin.y); ctx.stroke()
  ctx.beginPath(); ctx.moveTo(origin.x,0); ctx.lineTo(origin.x,h); ctx.stroke()
  function drawArrow(vec,color){
    const scale=20
    const x=origin.x+vec.x*scale, y=origin.y-vec.y*scale
    ctx.strokeStyle=color; ctx.fillStyle=color; ctx.lineWidth=3
    ctx.beginPath(); ctx.moveTo(origin.x,origin.y); ctx.lineTo(x,y); ctx.stroke()
    const ang=Math.atan2(origin.y-y,x-origin.x)
    const head=10
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.lineTo(x-head*Math.cos(ang-Math.PI/6), y+head*Math.sin(ang-Math.PI/6));
    ctx.lineTo(x-head*Math.cos(ang+Math.PI/6), y+head*Math.sin(ang+Math.PI/6));
    ctx.closePath(); ctx.fill()
  }
  const v1=polarToXY(data.vector1.magnitude,data.vector1.angle)
  const v2=polarToXY(data.vector2.magnitude,data.vector2.angle)
  drawArrow(v1,'#0099ff'); drawArrow(v2,'#ff9900')
  if(res&&res.result_components){const r={x:res.result_components[0],y:res.result_components[1]}; drawArrow(r,'#33cc99')}
}

function computeLocal(path, data){
  if(path==='/api/matrix/add'){
    const A=data.matrix_a,B=data.matrix_b
    const C=A.map((row,i)=>row.map((v,j)=>Number(v)+Number(B[i][j])))
    return { result: C }
  }
  if(path==='/api/matrix/multiply'){
    const A=data.matrix_a,B=data.matrix_b
    const r=A.length,c=B[0].length,k=A[0].length
    const C=Array.from({length:r},()=>Array(c).fill(0))
    for(let i=0;i<r;i++) for(let j=0;j<c;j++){ let s=0; for(let t=0;t<k;t++) s+=Number(A[i][t])*Number(B[t][j]); C[i][j]=s }
    return { result: C }
  }
  if(path==='/api/system/cramer'){
    const A=data.matrix_a,b=data.vector_b
    const detA=determinant(A)
    if(Math.abs(detA)<1e-12) return { determinant: detA, solutions: [] }
    const n=A.length
    const sols=Array(n).fill(0)
    for(let i=0;i<n;i++){
      const Ai=A.map((row,r)=>row.map((val,c)=>c===i?Number(b[r]):Number(val)))
      const d=determinant(Ai)
      sols[i]=d/detA
    }
    return { determinant: detA, solutions: sols }
  }
  if(path==='/api/system/inverse'){
    const A=data.matrix_a,b=data.vector_b
    const inv=matrixInverse(A)
    const detA=determinant(A)
    if(!inv) return { determinant: detA, solutions: [] }
    const n=A.length
    const sols=Array(n).fill(0)
    for(let i=0;i<n;i++){
      let s=0
      for(let j=0;j<n;j++) s+=Number(inv[i][j])*Number(b[j])
      sols[i]=s
    }
    return { determinant: detA, solutions: sols }
  }
  if(path==='/api/vector/add'){
    const v1=data.vector1,v2=data.vector2
    const r1={x:v1.magnitude*Math.cos(v1.angle*Math.PI/180), y:v1.magnitude*Math.sin(v1.angle*Math.PI/180)}
    const r2={x:v2.magnitude*Math.cos(v2.angle*Math.PI/180), y:v2.magnitude*Math.sin(v2.angle*Math.PI/180)}
    const rx=r1.x+r2.x, ry=r1.y+r2.y
    const mag=Math.hypot(rx,ry), ang=(Math.atan2(ry,rx)*180/Math.PI)
    return { operation:'Suma', result_components:[rx,ry], result_magnitude:mag, result_angle:ang }
  }
  if(path==='/api/vector/dot'){
    const v1=data.vector1,v2=data.vector2
    const r1={x:v1.magnitude*Math.cos(v1.angle*Math.PI/180), y:v1.magnitude*Math.sin(v1.angle*Math.PI/180)}
    const r2={x:v2.magnitude*Math.cos(v2.angle*Math.PI/180), y:v2.magnitude*Math.sin(v2.angle*Math.PI/180)}
    const dot=r1.x*r2.x + r1.y*r2.y
    return { result: dot }
  }
  if(path==='/api/vector/cross'){
    const v1=data.vector1,v2=data.vector2
    const r1={x:v1.magnitude*Math.cos(v1.angle*Math.PI/180), y:v1.magnitude*Math.sin(v1.angle*Math.PI/180)}
    const r2={x:v2.magnitude*Math.cos(v2.angle*Math.PI/180), y:v2.magnitude*Math.sin(v2.angle*Math.PI/180)}
    const z=r1.x*r2.y - r1.y*r2.x
    return { result_components:[0,0,z] }
  }
  return { }
}

function determinant(A){
  const n=A.length
  const M=A.map(row=>row.map(Number))
  let sign=1
  for(let i=0;i<n;i++){
    let p=i
    for(let r=i;r<n;r++) if(Math.abs(M[r][i])>Math.abs(M[p][i])) p=r
    if(Math.abs(M[p][i])<1e-12) return 0
    if(p!==i){ [M[i],M[p]]=[M[p],M[i]]; sign*=-1 }
    for(let r=i+1;r<n;r++){
      const f=M[r][i]/M[i][i]
      for(let j=i;j<n;j++) M[r][j]-=f*M[i][j]
    }
  }
  let d=sign
  for(let i=0;i<n;i++) d*=M[i][i]
  return d
}

// Fondo por CSS: sin manejadores de subida/pegar
$('#transposeMatrix').addEventListener('click',()=>{
  if(!grids.A.length){showMessage('#matrixResult','Primero crea las matrices',true);return}
  const A=readGrid(grids.A)
  const T=matrixTranspose(A)
  renderMatrixResult('#matrixResult', T)
  appendProcessMatrixTranspose('#matrixResult', A, T)
})

$('#inverseMatrix').addEventListener('click',()=>{
  if(!grids.A.length){showMessage('#matrixResult','Primero crea las matrices',true);return}
  const A=readGrid(grids.A)
  if(A.length!==A[0].length){showMessage('#matrixResult','La inversa requiere matriz cuadrada',true);return}
  const inv=matrixInverse(A)
  if(!inv){showMessage('#matrixResult','La matriz no es invertible',true);return}
  renderMatrixResult('#matrixResult', inv)
  appendProcessMatrixInverse('#matrixResult', A, inv)
})

function matrixTranspose(A){
  const r=A.length,c=A[0].length, T=Array.from({length:c},()=>Array(r).fill(0))
  for(let i=0;i<r;i++) for(let j=0;j<c;j++) T[j][i]=A[i][j]
  return T
}

function matrixInverse(A){
  const n=A.length
  const M=A.map(row=>row.map(Number))
  const I=Array.from({length:n},(_,i)=>Array.from({length:n},(__,j)=>i===j?1:0))
  for(let i=0;i<n;i++){
    let pivot=M[i][i]
    let row=i
    for(let r=i;r<n;r++){if(Math.abs(M[r][i])>Math.abs(pivot)){pivot=M[r][i];row=r}}
    if(Math.abs(pivot)<1e-12) return null
    if(row!==i){[M[i],M[row]]=[M[row],M[i]];[I[i],I[row]]=[I[row],I[i]]}
    const p=M[i][i]
    for(let j=0;j<n;j++){M[i][j]/=p; I[i][j]/=p}
    for(let r=0;r<n;r++) if(r!==i){const f=M[r][i]; for(let j=0;j<n;j++){M[r][j]-=f*M[i][j]; I[r][j]-=f*I[i][j]}}
  }
  return I
}

function appendProcessMatrixTranspose(sel, A, T){
  const panel=$(sel)
  const p=document.createElement('div'); p.className='process'
  p.textContent=`Se trasponió A (${A.length}x${A[0].length}) → (${T.length}x${T[0].length}). Ejemplo: t[0,1]=a[1,0]=${A[1]&&A[1][0]!==undefined?Number(A[1][0]).toFixed(2):''}`
  panel.appendChild(p)
}

function appendProcessMatrixInverse(sel, A, inv){
  const panel=$(sel)
  const p=document.createElement('div'); p.className='process'
  p.textContent=`Se aplicó Gauss-Jordan a A (${A.length}x${A[0].length}). Elemento inv[0,0]≈${Number(inv[0][0]).toFixed(4)}`
  panel.appendChild(p)
}

$('#translateVector').addEventListener('click',()=>{
  $('#transformPanel').classList.remove('hidden')
  const data=readVectors()
  const target=$('#transTarget')?$('#transTarget').value:'v1'
  const base=target==='v2'?data.vector2:data.vector1
  const v=polarToXY(base.magnitude, base.angle)
  const dx=parseExpr($('#transDx').value||'0'), dy=parseExpr($('#transDy').value||'0')
  const rx=v.x+dx, ry=v.y+dy
  const res={operation:'Traslado', target, result_components:[rx, ry]}
  renderVectorResult(res); drawVectors(data,res); appendProcessVectors('Traslado', {vector1:data.vector1, vector2:data.vector2, dx, dy, target}, res)
})

$('#rotateVector').addEventListener('click',()=>{
  $('#transformPanel').classList.remove('hidden')
  const data=readVectors()
  const target=$('#transTarget')?$('#transTarget').value:'v1'
  const base=target==='v2'?data.vector2:data.vector1
  const v=polarToXY(base.magnitude, base.angle)
  const ang=parseExpr($('#transAng').value||'0')
  const rad=ang*Math.PI/180
  const rx=v.x*Math.cos(rad)-v.y*Math.sin(rad), ry=v.x*Math.sin(rad)+v.y*Math.cos(rad)
  const res={operation:'Rotación', target, result_components:[rx, ry]}
  renderVectorResult(res); drawVectors(data,res); appendProcessVectors('Rotación', {vector1:data.vector1, vector2:data.vector2, angle:ang, target}, res)
})

$('#reflectVector').addEventListener('click',()=>{
  $('#transformPanel').classList.remove('hidden')
  const data=readVectors()
  const target=$('#transTarget')?$('#transTarget').value:'v1'
  const base=target==='v2'?data.vector2:data.vector1
  const v=polarToXY(base.magnitude, base.angle)
  const axis=($('#transAxis').value||'x')
  const rx=axis==='y'?-v.x:v.x, ry=axis==='x'?-v.y:v.y
  const res={operation:'Reflexión', target, result_components:[rx, ry]}
  renderVectorResult(res); drawVectors(data,res); appendProcessVectors('Reflexión', {vector1:data.vector1, vector2:data.vector2, axis, target}, res)
})