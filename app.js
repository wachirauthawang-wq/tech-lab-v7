let c=0,s=0,mode='home',step=0,codingMode='detail';const main=document.querySelector('#main'),foot=document.querySelector('#foot');const num=i=>String(i+1).padStart(2,'0');const esc=x=>String(x).replace(/[&<>"']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]));const stages=['Scenario','Think','Sensor','Equipment','Connection','System Design','Block Explorer','Coding 01','Coding 02','Coding 03','Ask AI'];
const photoExtensions = ['webp','png','jpg','jpeg','gif','svg','avif','bmp','WEBP','PNG','JPG','JPEG'];
function tryNextImage(img) {
  const base = img.dataset.base;
  const original = img.getAttribute('src').slice(base.length + 1);
  const index = img.dataset.attempt === '' ? -1 : Number(img.dataset.attempt);
  const next = photoExtensions.findIndex((ext, i) => i > index && ext !== original);
  if (next >= 0) {
    img.dataset.attempt = next;
    img.src = base + '.' + photoExtensions[next];
  } else {
    img.onerror = null;
    img.classList.add('hidden');
    img.nextElementSibling.classList.remove('hidden');
  }
}
function picture(path,label,size='1600 × 900'){return `<div class="media-frame"><img class="hidden" src="${esc(path)}" alt="${esc(label)}" onload="this.classList.remove('hidden');this.nextElementSibling.classList.add('hidden')" data-base="${esc(path.replace(/\.[^.]+$/,''))}" data-attempt="" onerror="tryNextImage(this)"><div class="placeholder"><i>▧</i><b>${esc(label)}</b><small>ช่องพักรูป · ใส่ไฟล์ตามชื่อด้านล่าง</small><small>${esc(path.replace(/\.[^.]+$/,''))}.*</small><small>WEBP / PNG / JPG / JPEG / GIF / SVG / AVIF / BMP</small><small>${size} px</small></div></div>`}function home(){mode='home';main.innerHTML=`<section class="hero"><div class="eyebrow">OPENBIT / MICROBLOCK / M.2</div><h1>TECH LAB AI</h1><p>ห้องปฏิบัติการเทคโนโลยี · คิด ออกแบบ ลงมือทำ ทดลอง ใช้ AI ช่วยปรับปรุง</p><span>10 ภารกิจ / 110 ขั้นตอน / 20 คาบ</span></section><div class="grid">${CASES.map((x,i)=>`<article class="card mission-card"><div class="mission-icon">${["☀","♨","♧","◈","♫","↔","◇","▣","☁","✦"][i]}</div><div class="eyebrow">CASE ${num(i)}</div><h2>${esc(x.name)}</h2><p>${esc(x.problem)}</p><p class="tag">${i===0?'บทเรียนหลัก':'โครงบทเรียน · รอตรวจสอบฮาร์ดแวร์'}</p><button onclick="openCase(${i})">เริ่มภารกิจ →</button></article>`).join('')}</div>`;foot.innerHTML='TECH LAB / Offline classroom';window.scrollTo(0,0)}function openCase(i){c=i;s=0;step=0;codingMode='detail';render()}
function go(i, { reverse = false } = {}) {
  if (i < 0 || i >= stages.length) return;
  const showBlocks = isCodingSlide(i);
  const continuing = presentation.open && showBlocks;
  if (presentation.open && !showBlocks) presentation.close();
  if (showBlocks && !continuing) codingMode = 'detail';
  s = i;
  step = reverse && continuing ? lastPresentationStep() : 0;
  render();
  window.scrollTo(0, 0);
  if (!showBlocks) return;
  if (continuing) updatePresentation();
  else openPresentation();
  const control = reverse && continuing ? 'back' : 'next';
  presentation.querySelector(`[data-presentation="${control}"]`).focus();
}
const blocks=[['Control','forever','ทำซ้ำตลอดเวลา',''],['Input','analog read pin','อ่านค่าแอนะล็อกจากขาที่กำหนด','input'],['Variables','set / get','บันทึกและอ่านค่าตัวแปร','variable'],['Advanced','Print','แสดงค่าใน Terminal','advanced'],['Control','if else','เลือกเส้นทางตามเงื่อนไข',''],['Operators','< / >','เปรียบเทียบตัวเลข','operator'],['Output','digital write','ส่งสัญญาณดิจิทัล','output'],['Control','wait ... seconds','หน่วงเวลา','']];const b=(t,cl='')=>`<div class="block ${cl}">${t}</div>`;const smartLightGuide = {
  8: {
    goal: 'อ่านค่าแสงจากเซนเซอร์ที่ช่อง 0/AN0 แล้วดูค่าบนจอ LED ของ OpenBIT และใน Terminal',
    hints: [
      'หาวิธีอ่านค่าจากขาที่ต่อเซนเซอร์ แล้วเก็บค่าที่ได้ไว้ในตัวแปร light',
      'ส่งค่าของ light ไปแสดงใน Terminal เพื่อให้เห็นค่าที่อ่านได้',
      'แสดงตัวเลข light แบบเลื่อนบนจอ LED โดยใช้ create text with แปลงค่าเป็นข้อความก่อน',
      'เว้น 0.5 วินาทีก่อนอ่านรอบถัดไป เพื่อให้อ่านผลใน Terminal ทัน'
    ],
    checks: [
      'เปิด Terminal แล้วส่องแสงและบังเซนเซอร์สลับกัน ค่าที่แสดงควรเปลี่ยนตามแสง จากนั้นเทียบค่าที่เลื่อนบนจอ LED กับค่ารอบเดียวกันใน Terminal',
      'จดค่าตอนมืดและตอนสว่างอย่างละหนึ่งค่า เพื่อนำไปเลือกเกณฑ์ในหน้าถัดไป'
    ]
  },
  9: {
    goal: 'ใช้ค่าที่วัดได้กำหนดเกณฑ์แยกสภาพมืดกับสว่าง',
    hints: [
      'เก็บค่าที่อ่านได้ใน light ทุกครั้งที่วนซ้ำ',
      'ใช้บล็อก set ตั้งค่า threshold ก่อนถึง if ภาพใช้ 80 เป็นตัวอย่าง ให้ใช้เกณฑ์จากค่าที่วัดจริง',
      'เลือก threshold ระหว่างค่าตอนมืดกับตอนสว่าง แล้วเลือกเครื่องหมายให้เงื่อนไขเป็นจริงตอนมืด',
      'แสดงข้อความคนละคำใน Terminal เพื่อบอกว่าเข้ากรณีมืดหรือสว่าง',
      'เว้น 0.5 วินาทีหลังพิมพ์ผล เพื่อให้อ่านข้อความใน Terminal ทัน'
    ],
    checks: [
      'ตั้งค่า threshold ให้อยู่ระหว่างสองค่าที่จดไว้ ใช้ < เมื่อค่าตอนมืดต่ำกว่า หรือ > เมื่อค่าตอนมืดสูงกว่า',
      'ทดสอบทั้งสองสภาพ Terminal ควรแสดง DARK ตอนมืดและ BRIGHT ตอนสว่าง'
    ]
  },
  10: {
    goal: 'ควบคุมไฟตามสภาพแสง พร้อมแสดงค่าที่อ่านบนจอ OpenBIT และใน Terminal',
    hints: [
      'อ่านค่าจากขาเซนเซอร์อีกครั้งในแต่ละรอบ แล้วเก็บไว้ใน light',
      'ใช้บล็อก set ตั้งค่า threshold ก่อนถึง if ภาพใช้ 80 เป็นตัวอย่าง ให้ใช้เกณฑ์จากค่าที่วัดจริง',
      'นำเกณฑ์และเครื่องหมายเปรียบเทียบที่ทดสอบผ่านจากหน้าก่อนมาใช้',
      'เลือกคำสั่งส่งสัญญาณดิจิทัลไปยังขาที่ต่อ LED เพื่อเปิดไฟตอนมืด',
      'เพิ่มทางเลือกสำหรับกรณีที่เงื่อนไขมืดไม่เป็นจริง',
      'สั่งปิดไฟในทางเลือกที่เพิ่มมา โดยใช้ขา LED เดิม',
      'หลังจบ if / else ให้พิมพ์ค่า light ไปยัง Terminal เพื่อเห็นตัวเลขทุกครั้งที่อ่าน',
      'ต่อบล็อก display show scroll แล้วใช้ create text with แปลง light เป็นข้อความก่อนส่งไปจอ LED',
      'เว้น 0.5 วินาทีหลังแสดงค่า ก่อนเริ่มอ่านแสงรอบใหม่'
    ],
    checks: [
      'ก่อนทดสอบ ให้ทำนายว่าไฟจะเปิดหรือปิดในแต่ละสภาพ แล้วลองทำให้เซนเซอร์มืดและสว่าง',
      'เทียบผลจริงกับที่ทำนายไว้ ไฟควรเปิดตอนมืดและปิดตอนสว่าง หากผลสลับกัน ให้ตรวจเครื่องหมายเปรียบเทียบกับระดับสัญญาณของ LED', 
      'เทียบตัวเลขที่เลื่อนบนจอ OpenBIT กับค่าที่พิมพ์ใน Terminal รอบเดียวกัน'
    ]
  }
};
function getCodingLesson(page) {
  if (c > 0) {
    const guide = caseGuides[c];
    const model = caseFrames[c + 1][page];
    const short = codingMode === 'short';
    const position = short ? model.detail.length - 1 : step;
    const image = short && step === 0 ? `teach-case-${c + 1}-${page}-0.svg` : `detail-case-${c + 1}-${page}-${position}.svg`;
    return {
      frames: model[codingMode],
      image,
      checks: [guide.checks[page - 8]],
      note: 'โค้ดร่างสำหรับทดลอง ปรับพอร์ต ค่า และส่วนเสริมให้ตรงกับชุดจริง' + (guide.extension ? ' · ' + guide.extension : '')
    };
  }
  const guide = smartLightGuide[page];
  const model = smartLightFrames[page];
  const frames = model[codingMode];
  const short = codingMode === 'short';
  const final = model.detail.length - 1;
  const image = short && step === 0 ? `teach-${page}-0.svg` : `detail-${page}-${short ? final : step}.svg`;
  const note = page === 8
    ? 'ต่อเซนเซอร์แสงที่ 0/AN0 แล้วเลือก P0 ในบล็อก analog read pin'
    : 'ค่า 80 เป็นตัวอย่าง ใช้เกณฑ์ระหว่างค่ามืดและสว่างที่วัดจริง';
  return { frames, image, note, checks: guide.checks };
}

function coding() {
  const lesson = getCodingLesson(s + 1);
  const { frames, checks, note, image } = lesson;
  const [category, action] = frames[step];
  const next = frames[step + 1];
  const short = codingMode === 'short';
  const activity = next
    ? short
      ? `<div class="coding-activity"><strong>${esc(category)}</strong><p>${esc(action)}</p></div>`
      : `<div class="coding-activity"><strong>ลองต่อขั้นถัดไป</strong>
          <p>${esc(lesson.hints?.[step] ?? 'สังเกตช่องว่างหรือจุดต่อ แล้วทายว่าบล็อกชิ้นถัดไปจะเข้าตรงไหน')}</p>
          <p>ค้นหาในหมวด <b>${esc(next[0])}</b></p></div>`
    : `<div class="coding-activity coding-check"><strong>ลองตรวจบนบอร์ด</strong>
        <ul>${checks.map(check => `<li>${esc(check)}</li>`).join('')}</ul></div>`;
  return `<div class="card">
    <div class="eyebrow">${short ? 'โจทย์หน้าห้อง' : 'BLOCK WORKSPACE'} · ${step + 1}/${frames.length}</div>
    ${activity}
    <div class="coding-preview"><img src="assets/images/block-${image}" alt="${esc(action)}" draggable="false"></div>
    <div class="toolbar">
      <button onclick="step--;render()" ${step === 0 ? 'disabled' : ''}>ย้อน${short ? 'โจทย์' : 'บล็อก'}</button>
      <button onclick="step++;render()" ${next ? '' : 'disabled'}>${short ? 'เผยคำตอบ' : 'เผยอีกหนึ่งบล็อก'}</button>
    </div>
    <p class="muted">${esc(note)}</p>
  </div>`;
}
function sim(){return `<div class="sim"><b>แบบจำลอง Smart Light</b><div id="lamp" class="lamp"></div><p id="status" style="text-align:center"></p><label>ค่าแสงจำลอง <input id="light" type="range" min="0" max="1000" value="250" oninput="updateSim()"></label><label>เกณฑ์ <input id="threshold" type="range" min="0" max="1000" value="500" oninput="updateSim()"></label><label><input id="reverse" type="checkbox" onchange="updateSim()"> ค่ามืดสูงกว่าค่าสว่าง</label><p class="muted" style="color:#c4d2e8">ตัวเลขสมมติ ไม่ใช่ค่าที่วัดจาก OpenBIT</p></div>`}function updateSim(){let a=+document.querySelector('#light').value,t=+document.querySelector('#threshold').value,on=document.querySelector('#reverse').checked?a>t:a<t;document.querySelector('#lamp').classList.toggle('on',on);document.querySelector('#status').textContent=`Light ${a} / Threshold ${t} → LED ${on?'ON':'OFF'}`}
const explorerImages = [
  ['Control', [['forever', 'forever']]],
  ['Input', [['analog', 'analog read pin P0']]],
  ['Display', [['display-light', 'display show scroll color']]],
  ['Variables', [['set', 'set item to'], ['get', 'item']]],
  ['Advanced', [['print', 'print to terminal']]],
  ['Control', [['if-else', 'if / else']]],
  ['Operators', [['less', 'less than'], ['greater', 'greater than']]],
  ['Output', [['digital', 'digital write 1 to pin P1']]],
  ['Control', [['wait', 'wait 1 seconds']]]
];
function blockExplorer() {
  return `<div class="card explorer-card"><ul class="explorer-blocks">${explorerImages.map(([category, images]) =>
    `<li><span class="explorer-category">${category}</span><div class="explorer-images">${images.map(([file, label]) =>
      `<img src="assets/images/block-${file}.svg" alt="${label}" draggable="false">`
    ).join('')}</div></li>`
  ).join('')}</ul></div>`;
}
function render(){mode='lesson';let x=CASES[c],y=x.slides[s] || aiSlides[s-10],left=s>=10?aiPanel(x):picture(y.image,y.title),body=y.body;if(c===0){if(s===5)left=`<div class="card"><h2>INPUT → PROCESS → OUTPUT</h2><p>01 · ZX-02F อ่านค่าแสง</p><p>↓</p><p>02 · OpenBIT เปรียบเทียบกับเกณฑ์</p><p>↓</p><p>03 · ZX-LED เปิดหรือปิด</p></div>`;if(s===6)left=blockExplorer();if(s>=7&&s<=9){left=coding();body=smartLightGuide[s+1].goal;}if(s===8||s===9)body+=' — ทดลองแบบจำลองด้านล่าง';}if(s===3)left=caseEquipment(c);if(c>0&&s===6)left=caseBlockLesson(c);if(c>0&&isCodingSlide(s))left=coding();if(s===5){left=ipoFlow(x,c);body='ปรับค่าจำลองแล้วสังเกตว่าเอาต์พุตเปลี่ยนเมื่อใด';}main.innerHTML=`<div class="eyebrow">CASE ${num(c)} / ${esc(x.name)} / ${num(s)}</div><div class="progress"><div style="width:${(s+1)/stages.length*100}%"></div></div><h1>${stages[s]} — ${esc(y.title)}</h1><div class="split ${s===5?'ipo-layout':''}">${left}<section class="card"><div class="eyebrow">LEARNING MISSION</div><h2>${esc(x.name)}</h2><p>${esc(body)}</p><div class="task"><b>ภารกิจนักเรียน</b><p>${esc(y.task)}</p></div>${s===4?'<p class="note">ถอดไฟก่อนต่อสาย ตรวจพอร์ตและแรงดันจริง ห้ามต่อไฟบ้าน</p>':''}${c===0&&(s===8||s===9)?sim():''}${c>0&&s<6?'<p class="note">ตรวจอุปกรณ์และพอร์ตตามชุดจริงก่อนทดลอง</p>':''}</section></div>`;foot.innerHTML=`<button onclick="go(s-1)" ${s===0?'disabled':''}>← ก่อนหน้า</button><div class="dots">${stages.map((a,i)=>`<button title="${a}" class="${i===s?'active':''}" onclick="go(${i})">${i+1}</button>`).join('')}</div><button onclick="${s===stages.length-1?'home()':'go(s+1)'}">${s===stages.length-1?'จบภารกิจ':'ถัดไป →'}</button>`;if(document.querySelector('#lamp'))updateSim();if(s===5)updateIpoSimulation(main.querySelector('.ipo-panel'),c);addPresentationButton()}
function catalog(kind){mode='catalog';main.innerHTML=`<h1>${kind==='equipment'?'คลังอุปกรณ์':'Block Explorer'}</h1><div class="grid">${kind==='blocks'?blocks.map(a=>`<article class="card"><div class="eyebrow">${a[0]}</div>${b(esc(a[1]),a[3])}<p>${a[2]}</p></article>`).join(''):IMAGES.filter(x=>x[0].startsWith('assets/images/equipment-')).map(x=>`<article class="card">${picture(x[0],x[1],x[2])}<h2>${esc(x[1])}</h2></article>`).join('')}</div>`;foot.innerHTML='<button onclick="home()">หน้าหลัก</button><button onclick="render()">กลับบทเรียน</button>';window.scrollTo(0,0)}home();

// Keep navigation outside the fitted slide; home and catalogs remain scrollable.
function fitSlide(){if(mode!=='lesson')return;const frame=main.querySelector('.slide-frame');if(!frame)return;const css=getComputedStyle(main);const w=main.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight);const h=main.clientHeight-16;if(w<=0||h<=0)return;frame.style.width=Math.max(w,640)+'px';frame.style.transform='none';const scale=Math.min(1,w/frame.offsetWidth,h/frame.offsetHeight);frame.style.transform=`scale(${scale})`;}
const originalRender=render,originalHome=home,originalCatalog=catalog;
render=function(){document.body.classList.add('lesson');originalRender();const frame=document.createElement('div');frame.className='slide-frame';while(main.firstChild)frame.appendChild(main.firstChild);main.appendChild(frame);fitSlide();requestAnimationFrame(fitSlide);};
home=function(){document.body.classList.remove('lesson');originalHome();};
catalog=function(kind){document.body.classList.remove('lesson');originalCatalog(kind);};
window.addEventListener('resize',fitSlide);document.addEventListener('fullscreenchange',fitSlide);main.addEventListener('load',fitSlide,true);main.addEventListener('error',()=>requestAnimationFrame(fitSlide),true);if(document.fonts)document.fonts.ready.then(fitSlide);

const presentation = document.querySelector('#block-presentation');

function addPresentationButton() {
  if (s < 7 || s > 9) return;
  const toolbar = main.querySelector('.split > .card .toolbar');
  if (!toolbar) return;
  const modes = [['short', 'ฉายโจทย์เต็มจอ'], ['detail', 'ดูวิธีต่อแบบละเอียด']];
  for (const [mode, label] of modes) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'presentation-open';
    button.dataset.codingMode = mode;
    button.textContent = mode === codingMode && step > 0
      ? (mode === 'detail' ? 'สอนต่อแบบละเอียด' : 'ฉายโจทย์ต่อ')
      : label;
    button.addEventListener('click', () => {
      if (codingMode !== mode) {
        codingMode = mode;
        step = 0;
        render();
      }
      openPresentation();
    });
    toolbar.append(button);
  }
}
function openPresentation() {
  updatePresentation();
  presentation.showModal();
  if (!document.fullscreenElement) presentation.requestFullscreen?.().catch(() => {});
  presentation.querySelector('[data-presentation="next"]').focus();
}
function lastPresentationStep() {
  return getCodingLesson(s + 1).frames.length - 1;
}
function updatePresentation() {
  const last = lastPresentationStep();
  const stage = presentation.querySelector('.presentation-stage');
  presentation.querySelector('h2').textContent = `${CASES[c].name} · หน้า ${s + 1}`;
  presentation.querySelector('output').textContent = `${step + 1} / ${last + 1}`;
  presentation.querySelector('[data-presentation="first"]').disabled = step === 0;
  presentation.querySelector('[data-presentation="back"]').disabled = step === 0;
  const next = presentation.querySelector('[data-presentation="next"]');
  next.disabled = false;
  next.textContent = step === last
    ? (s === stages.length - 1 ? 'จบภารกิจ →' : 'หน้าถัดไป →')
    : codingMode === 'short' ? 'เผยคำตอบ →' : 'เผยขั้นถัดไป →';
  const source = main.querySelector('.coding-preview img');
  const content = (source || main.querySelector('.coding-activity')).cloneNode(true);
  const explanation = presentationExplanation();
  presentation.querySelector('.presentation-note-label').hidden = codingMode === 'short' && step === 0;
  presentation.querySelector('.presentation-category').textContent = explanation.category;
  presentation.querySelector('.presentation-meaning').textContent = explanation.meaning;
  stage.replaceChildren(content);
  stage.scrollTop = 0;
}

function presentationExplanation() {
  const [category, action] = getCodingLesson(s + 1).frames[step];
  return { category, meaning: action };
}
function movePresentation(action) {
  if (action === 'close') {
    presentation.close();
    return;
  }
  const control = presentation.querySelector(`[data-presentation="${action}"]`);
  if (!control || control.disabled) return;
  if (action === 'next' && step === lastPresentationStep()) {
    moveWithRemote(1);
    return;
  }
  step = action === 'first' ? 0 : step + (action === 'next' ? 1 : -1);
  render();
  updatePresentation();
  if (control.disabled) {
    presentation.querySelector(action === 'next' ? '[data-presentation="back"]' : '[data-presentation="next"]').focus();
  }
}

presentation.addEventListener('click', event => {
  const button = event.target.closest('[data-presentation]');
  if (button) movePresentation(button.dataset.presentation);
});
function isCodingSlide(slide) {
  return slide >= 7 && slide <= 9;
}
function moveWithRemote(direction) {
  const wasOpen = presentation.open;
  if (wasOpen && (direction > 0 ? step < lastPresentationStep() : step > 0)) {
    movePresentation(direction > 0 ? 'next' : 'back');
    return;
  }

  const target = s + direction;
  if (target === stages.length) {
    if (wasOpen) presentation.close();
    home();
    return;
  }
  go(target, { reverse: direction < 0 });
}
document.addEventListener('keydown', event => {
  const direction = {
    ArrowRight: 1, ArrowDown: 1, PageDown: 1,
    ArrowLeft: -1, ArrowUp: -1, PageUp: -1
  }[event.key];
  if (!direction || mode !== 'lesson' || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.target.closest?.('input, textarea, select, [contenteditable]')) return;
  event.preventDefault();
  if (!event.repeat) moveWithRemote(direction);
});
presentation.addEventListener('close', () => {
  if (document.fullscreenElement === presentation) document.exitFullscreen().catch(() => {});
  if (!presentation.open) main.querySelector(`.presentation-open[data-coding-mode="${codingMode}"]`)?.focus();
});
const aiChallenges=['ปรับเกณฑ์แสงให้เหมาะกับห้องจริง','ตรวจเกณฑ์อุณหภูมิและความถี่อ่านค่า','ปรับเกณฑ์จากดินแห้งและชื้น','ลดการเตือนผิดจากค่าความเปียก','ปรับเกณฑ์เสียงจากสภาพจริง','ปรับเวลาสัญญาณในแบบจำลอง','ปรับเกณฑ์การเคลื่อนไหว','ปรับมุมหรือเวลาของเซอร์โวภายในช่วงปลอดภัย','ปรับช่วงเวลาอ่านค่าและตรวจข้อผิดพลาด','ปรับพารามิเตอร์ตามโจทย์ของกลุ่ม'];
const aiSlides=[{title:'คำถามสำหรับ AI',body:'รันโปรแกรม สังเกตค่าจริง แล้วแคปภาพบล็อกและ Terminal ไปถาม AI',task:'ใช้คำใบ้เพื่อเลือกปรับทีละค่า ทดลองซ้ำ และบันทึกผลในใบงานของตนเอง'}];
function aiPrompt(){const x=CASES[c];return `ฉันเป็นนักเรียน ม.2 ใช้ OpenBIT และ microBlock ภารกิจ ${x.name} เป้าหมาย: ${aiChallenges[c]}\nฉันจะแนบภาพบล็อกและค่าที่อ่านได้จากการทดลองจริง พร้อมอธิบายผลที่คาดหวังและผลที่เกิดขึ้น ช่วยตั้งคำถามและให้คำใบ้ทีละขั้นว่าควรตรวจหรือปรับค่าใด เพราะอะไร ไม่ต้องให้โค้ดสำเร็จรูป หากข้อมูลไม่พอให้ถามเพิ่ม`;} 
function aiPanel(x){return `<div class="card"><h2>AI Consultation</h2><p>${esc(aiChallenges[c])}</p><p>แคปเฉพาะบล็อกและ Terminal ไม่ส่งชื่อ ใบหน้า หรือข้อมูลส่วนตัว</p><textarea id="aiPrompt" rows="7" readonly>${esc(aiPrompt())}</textarea><button onclick="copyAiPrompt()">คัดลอก Prompt</button><p>นำไปวางใน AI ที่ครูอนุญาต พร้อมภาพและผลทดลองจริง</p></div>`;}
function copyAiPrompt(){const t=document.querySelector('#aiPrompt');t.select();try{if(!document.execCommand('copy')) throw Error();alert('คัดลอกแล้ว');}catch(e){alert('กด Ctrl+C เพื่อคัดลอกข้อความที่เลือก');}}
