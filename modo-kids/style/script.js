// ═══ BLOCK DEFINITIONS ═══
const BLOCKS_BOLO = [
  { cls:'s-inicio', cc:'c-inicio', label:'INÍCIO' },
  { cls:'s-acao',   cc:'c-acao',   label:'Misture os ovos' },
  { cls:'s-acao',   cc:'c-acao',   label:'Adicione a farinha' },
  { cls:'s-acao',   cc:'c-acao',   label:'Ligue o forno' },
  { cls:'s-acao',   cc:'c-acao',   label:'Coloque na forma' },
  { cls:'s-se',     cc:'c-se',     label:'SE cresceu → tire do forno' },
  { cls:'s-repita', cc:'c-repita', label:'REPITA: misture bem' },
  { cls:'s-fim',    cc:'c-fim',    label:'FIM' },
];

const DESAFIOS = [
  { title:'Fazer um Misto', min:4, blocks:[
    {cls:'s-inicio',cc:'c-inicio',label:'INÍCIO'},
    {cls:'s-acao',  cc:'c-acao',  label:'Pegar o pão de forma'},
    {cls:'s-acao',  cc:'c-acao',  label:'Colocar queijo e presunto'},
    {cls:'s-acao',  cc:'c-acao',  label:'Fechar o sanduíche'},
    {cls:'s-acao',  cc:'c-acao',  label:'Colocar na sanduicheira'},
    {cls:'s-se',    cc:'c-se',    label:'SE ficou dourado → retirar'},
    {cls:'s-repita',cc:'c-repita',label:'REPITA: esperar 2 minutos'},
    {cls:'s-fim',   cc:'c-fim',   label:'FIM'},
  ]},
  { title:'Descascar uma Laranja', min:4, blocks:[
    {cls:'s-inicio',cc:'c-inicio',label:'INÍCIO'},
    {cls:'s-acao',  cc:'c-acao',  label:'Pegar a laranja'},
    {cls:'s-acao',  cc:'c-acao',  label:'Lavar a laranja'},
    {cls:'s-acao',  cc:'c-acao',  label:'Fazer um corte na casca'},
    {cls:'s-acao',  cc:'c-acao',  label:'Puxar a casca com os dedos'},
    {cls:'s-repita',cc:'c-repita',label:'REPITA: retire toda a casca'},
    {cls:'s-se',    cc:'c-se',    label:'SE ainda tem casca → continuar'},
    {cls:'s-acao',  cc:'c-acao',  label:'Separar os gomos'},
    {cls:'s-fim',   cc:'c-fim',   label:'FIM'},
  ]},
  { title:'Fazer um Nescau', min:4, blocks:[
    {cls:'s-inicio',cc:'c-inicio',label:'INÍCIO'},
    {cls:'s-acao',  cc:'c-acao',  label:'Pegar a caneca'},
    {cls:'s-acao',  cc:'c-acao',  label:'Colocar 2 colheres de Nescau'},
    {cls:'s-acao',  cc:'c-acao',  label:'Adicionar 200ml de leite'},
    {cls:'s-acao',  cc:'c-acao',  label:'Misturar bem com a colher'},
    {cls:'s-se',    cc:'c-se',    label:'SE quiser quente → aquecer'},
    {cls:'s-repita',cc:'c-repita',label:'REPITA: misturar até dissolver'},
    {cls:'s-fim',   cc:'c-fim',   label:'FIM'},
  ]},
  { title:'Escovar os Dentes', min:4, blocks:[
    {cls:'s-inicio',cc:'c-inicio',label:'INÍCIO'},
    {cls:'s-acao',  cc:'c-acao',  label:'Pegar a escova'},
    {cls:'s-acao',  cc:'c-acao',  label:'Molhar a escova'},
    {cls:'s-acao',  cc:'c-acao',  label:'Colocar pasta de dente'},
    {cls:'s-repita',cc:'c-repita',label:'REPITA: escovar por 2 minutos'},
    {cls:'s-acao',  cc:'c-acao',  label:'Escovar a língua também'},
    {cls:'s-acao',  cc:'c-acao',  label:'Enxaguar a boca'},
    {cls:'s-fim',   cc:'c-fim',   label:'FIM'},
  ]},
  { title:'Arrumar a Mochila', min:4, blocks:[
    {cls:'s-inicio',cc:'c-inicio',label:'INÍCIO'},
    {cls:'s-acao',  cc:'c-acao',  label:'Ver a agenda do dia'},
    {cls:'s-acao',  cc:'c-acao',  label:'Pegar os cadernos das matérias'},
    {cls:'s-acao',  cc:'c-acao',  label:'Pegar lápis, caneta e borracha'},
    {cls:'s-se',    cc:'c-se',    label:'SE tem Ed. Física → pegar tênis'},
    {cls:'s-repita',cc:'c-repita',label:'REPITA: verificar cada matéria'},
    {cls:'s-acao',  cc:'c-acao',  label:'Fechar a mochila'},
    {cls:'s-fim',   cc:'c-fim',   label:'FIM'},
  ]},
];

// ═══ BUILD SCRATCH BLOCK ELEMENT (palette) ═══
function makePaletteBlock(b) {
  const wrap = document.createElement('div');
  wrap.className = 's-block-wrap';

  const el = document.createElement('div');
  el.className = 's-block ' + b.cls;
  el.textContent = b.label;
  el.draggable = true;
  el.dataset.label = b.label;
  el.dataset.cc = b.cc;
  el.addEventListener('dragstart', e => {
    e.dataTransfer.setData('text/plain', JSON.stringify({label:b.label, cc:b.cc}));
  });
  el.addEventListener('touchstart', touchStart, {passive:true});
  el.addEventListener('touchmove',  touchMove,  {passive:false});
  el.addEventListener('touchend',   touchEnd,   {passive:true});

  wrap.appendChild(el);
  return wrap;
}

function buildPalette(containerId, blocks) {
  const c = document.getElementById(containerId);
  c.innerHTML = '';
  blocks.forEach(b => c.appendChild(makePaletteBlock(b)));
}

// build bolo palette on load
buildPalette('bolo-palette', BLOCKS_BOLO);

// ═══ DROP ═══
function dropBlock(e, canvasId, emptyId) {
  e.preventDefault();
  const raw = e.dataTransfer.getData('text/plain');
  if (!raw) return;
  let data;
  try { data = JSON.parse(raw); } catch(_) { return; }
  appendCanvasBlock(canvasId, emptyId, data.label, data.cc);
}

function appendCanvasBlock(canvasId, emptyId, label, cc) {
  const canvas = document.getElementById(canvasId);
  const empty  = document.getElementById(emptyId);
  if (empty) empty.style.display = 'none';

  // wrapper gives room for the bottom plug
  const wrap = document.createElement('div');
  wrap.className = 'c-block-wrap';

  const el = document.createElement('div');
  el.className = 'c-block ' + cc;
  el.draggable = true;
  el.dataset.label = label;
  el.dataset.cc = cc;

  const span = document.createElement('span');
  span.textContent = label;

  const rm = document.createElement('button');
  rm.className = 'rm-btn';
  rm.textContent = '✕';
  rm.onclick = () => { wrap.remove(); syncEmpty(canvasId, emptyId); };

  el.appendChild(span);
  el.appendChild(rm);
  wrap.appendChild(el);

  // drag from canvas back
  el.addEventListener('dragstart', e => {
    e.dataTransfer.setData('text/plain', JSON.stringify({label, cc}));
    setTimeout(() => { wrap.remove(); syncEmpty(canvasId, emptyId); }, 0);
  });
  el.addEventListener('touchstart', touchStart, {passive:true});
  el.addEventListener('touchmove',  touchMove,  {passive:false});
  el.addEventListener('touchend',   touchEnd,   {passive:true});

  canvas.appendChild(wrap);
}

function syncEmpty(canvasId, emptyId) {
  const canvas = document.getElementById(canvasId);
  const empty  = document.getElementById(emptyId);
  if (!empty) return;
  empty.style.display = canvas.querySelectorAll('.c-block-wrap').length === 0 ? 'block' : 'none';
}

function clearCanvas(canvasId, emptyId, fbId) {
  document.getElementById(canvasId).querySelectorAll('.c-block-wrap').forEach(b => b.remove());
  syncEmpty(canvasId, emptyId);
  const fb = document.getElementById(fbId);
  if (fb) fb.style.display = 'none';
}

// ═══ TOUCH DRAG ═══
let _touchData = null;
let _ghost = null;

function touchStart(e) {
  // el might be the wrapper — find the actual block with dataset
  let el = e.currentTarget;
  if (!el.dataset.label) el = el.querySelector('[data-label]') || el;
  _touchData = {
    label: el.dataset.label,
    cc: el.dataset.cc,
    fromCanvas: el.classList.contains('c-block'),
    el
  };
}
function touchMove(e) {
  e.preventDefault();
  const t = e.touches[0];
  if (!_ghost && _touchData) {
    _ghost = document.createElement('div');
    _ghost.className = 's-block ' + (_touchData.cc.replace('c-','s-'));
    _ghost.textContent = _touchData.label;
    _ghost.style.cssText = 'position:fixed;opacity:.8;pointer-events:none;z-index:9999;';
    document.body.appendChild(_ghost);
  }
  if (_ghost) { _ghost.style.left = (t.clientX-40)+'px'; _ghost.style.top = (t.clientY-20)+'px'; }
}
function touchEnd(e) {
  if (_ghost) { _ghost.remove(); _ghost = null; }
  if (!_touchData) return;
  const t = e.changedTouches[0];
  const el = document.elementFromPoint(t.clientX, t.clientY);
  const canvas = el && (el.classList.contains('block-canvas') ? el : el.closest('.block-canvas'));
  if (canvas) {
    const id = canvas.id;
    const emptyId = id.replace('canvas','empty');
    if (_touchData.fromCanvas) _touchData.el.remove(), syncEmpty(id, emptyId);
    appendCanvasBlock(id, emptyId, _touchData.label, _touchData.cc);
  }
  _touchData = null;
}

// ═══ CHECK ALGO ═══
function getCanvasLabels(canvasId) {
  return [...document.getElementById(canvasId).querySelectorAll('.c-block span')].map(s=>s.textContent);
}

function checkAlgo(canvasId, fbId) {
  const blocks = getCanvasLabels(canvasId);
  const fb = document.getElementById(fbId);
  fb.style.display = 'block';
  if (!blocks.length) { fb.className='feedback fb-err'; fb.textContent='Adicione pelo menos alguns blocos antes de verificar!'; return; }
  const hasI = blocks.some(b=>b==='INÍCIO'), hasF = blocks.some(b=>b==='FIM');
  if (hasI && hasF) { fb.className='feedback fb-ok'; fb.textContent='Ótimo trabalho! Seu algoritmo tem INÍCIO e FIM — isso é perfeito! Ada Lovelace ficaria orgulhosa!'; }
  else if (!hasI)   { fb.className='feedback fb-err'; fb.textContent='Todo algoritmo precisa começar com o bloco INÍCIO! Adicione ele no começo!'; }
  else              { fb.className='feedback fb-err'; fb.textContent='Faltou o bloco FIM! Todo algoritmo precisa terminar com FIM!'; }
}

// ═══ DESAFIO ═══
let currentDesafio = null;
function selectDesafio(i) {
  currentDesafio = DESAFIOS[i];
  document.getElementById('d-title-display').textContent = currentDesafio.title;
  buildPalette('desafio-palette', currentDesafio.blocks);
  clearCanvas('desafio-canvas','desafio-empty','desafio-fb');
  document.getElementById('desafio-selector').style.display = 'none';
  document.getElementById('desafio-builder').style.display  = 'block';
}
function backToSelector() {
  document.getElementById('desafio-selector').style.display = '';
  document.getElementById('desafio-builder').style.display  = 'none';
}
function checkDesafio() {
  const blocks = getCanvasLabels('desafio-canvas');
  const fb=document.getElementById('desafio-fb');
  fb.style.display='block';
  if(!blocks.length){fb.className='feedback fb-err';fb.textContent='Adicione alguns blocos antes de verificar!';return;}
  const hasI=blocks.some(b=>b==='INÍCIO'), hasF=blocks.some(b=>b==='FIM'), hasMin=blocks.length>=(currentDesafio?.min||3);
  if(hasI&&hasF&&hasMin){fb.className='feedback fb-ok';fb.textContent='Parabéns! Algoritmo incrível! Você tem INÍCIO, passos organizados e FIM! Ada Lovelace estaria muito orgulhosa de você!';}
  else if(!hasI&&!hasF){fb.className='feedback fb-err';fb.textContent='Faltam os blocos INÍCIO e FIM! Todo algoritmo precisa deles!';}
  else if(!hasI){fb.className='feedback fb-err';fb.textContent='Coloque o bloco INÍCIO no começo do seu algoritmo!';}
  else if(!hasF){fb.className='feedback fb-err';fb.textContent='Coloque o bloco FIM no final do seu algoritmo!';}
  else{fb.className='feedback fb-err';fb.textContent=`Bom começo! Tente adicionar mais passos — você precisa de pelo menos ${currentDesafio.min} blocos!`;}
}

// ═══ QUIZ ═══
const QUIZ=[
  {q:"Ada foi a primeira pessoa a escrever um algoritmo.", ok:true},
  {q:"A Máquina Analítica foi inventada por Ada Lovelace.", ok:false, ex:"A máquina foi inventada por Charles Babbage. Ada escreveu os programas para ela!"},
  {q:"O computador moderno se baseia nas ideias de Ada Lovelace.", ok:true},
  {q:"Na lógica E (AND), basta uma das condições ser verdadeira para o resultado ser verdadeiro.", ok:false, ex:"No E (AND), as DUAS condições precisam ser verdadeiras!"},
];
let qAnswers={};

function renderQuiz(){
  const c=document.getElementById('quiz-container');
  c.innerHTML='';
  QUIZ.forEach((q,i)=>{
    const d=document.createElement('div');
    d.className='quiz-q';
    d.innerHTML=`
      <div class="quiz-num">Questão ${i+1}</div>
      <p>${q.q}</p>
      <div class="d-flex gap-2 flex-wrap">
        <button class="vf-btn vf-v" id="qv${i}" onclick="answerQ(${i},true)">Verdadeiro</button>
        <button class="vf-btn vf-f" id="qf${i}" onclick="answerQ(${i},false)">Falso</button>
      </div>
      <div id="qe${i}" style="display:none;font-size:.82rem;margin-top:.5rem;padding:.45rem .7rem;border-radius:8px"></div>`;
    c.appendChild(d);
  });
}

function answerQ(i,val){
  qAnswers[i]=val;
  const v=document.getElementById(`qv${i}`), f=document.getElementById(`qf${i}`);
  v.style.opacity=f.style.opacity='0.45';
  v.style.outline=f.style.outline='none';
  if(val){v.style.opacity='1';v.style.outline='3px solid #065F46';}
  else   {f.style.opacity='1';f.style.outline='3px solid #7F1D1D';}
}

function showQuizResult(){
  let correct=0;
  QUIZ.forEach((q,i)=>{
    if(qAnswers[i]===undefined) return;
    const e=document.getElementById(`qe${i}`);
    e.style.display='block';
    if(qAnswers[i]===q.ok){correct++;e.style.background='#D1FAE5';e.style.color='#065F46';e.textContent='Correto!';}
    else{e.style.background='#FEE2E2';e.style.color='#7F1D1D';e.textContent=(q.ex||(q.ok?'A afirmação é VERDADEIRA!':'A afirmação é FALSA!'));}
  });
  const ans=Object.keys(qAnswers).length, res=document.getElementById('quiz-result');
  res.style.display='block';
  if(ans<QUIZ.length){res.style.color='var(--orange)';res.textContent=`Responda todas as ${QUIZ.length} questões antes!`;return;}
  const pct=Math.round(correct/QUIZ.length*100);
  res.style.color=pct>=60?'var(--green)':'var(--orange)';
  res.textContent=`Você acertou ${correct} de ${QUIZ.length} (${pct}%)! ${pct>=80?'Incrível!':pct>=60?'Muito bem!':'Continue praticando!'}`;
}

function resetQuiz(){qAnswers={};renderQuiz();document.getElementById('quiz-result').style.display='none';}
renderQuiz();