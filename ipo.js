const ipoModels = [
  {input:'🌗', output:'💡', fields:[['ค่าแสง',0,160,60,'']], rule:'แสงต่ำกว่า 80', evaluate:([v])=>v<80?['เปิดไฟ','on']:['ปิดไฟ','off']},
  {input:'🌡️', output:'🚦', fields:[['อุณหภูมิ',20,40,28,'°C']], rule:'อุณหภูมิสูงกว่า 30°C', evaluate:([v])=>v>30?['ไฟแดง · ร้อนเกินเกณฑ์','alert']:['ไฟเขียว · อยู่ในเกณฑ์','ok']},
  {input:'🌱', output:'💡', fields:[['ค่าความชื้นดิน',0,1000,400,'']], rule:'ค่าเซนเซอร์ต่ำกว่า 500 ถือว่าดินแห้ง', evaluate:([v])=>v<500?['เปิดไฟเตือน · ดินแห้ง','alert']:['ปิดไฟเตือน · ดินชื้น','off']},
  {input:'💧', output:'🔔', fields:[['ค่าตรวจจับน้ำ',0,1000,300,'']], rule:'ค่าสูงกว่า 500 ถือว่าพบความเปียก', evaluate:([v])=>v>500?['จำลองเสียงเตือน','alert']:['เงียบ','off']},
  {input:'🎙️', output:'🚦', fields:[['ค่าระดับเสียง',0,1000,350,'']], rule:'ค่าสัญญาณเสียงสูงกว่า 500', evaluate:([v])=>v>500?['ไฟแดง · เสียงเกินเกณฑ์','alert']:['ไฟเขียว · เสียงอยู่ในเกณฑ์','ok']},
  {input:'👆', output:'🚦', fields:[['ปุ่มข้ามถนน',['ปล่อย','กด']]], rule:'เมื่อกดปุ่ม ให้เริ่มลำดับสัญญาณข้าม', evaluate:([v])=>v?['ไฟเขียวดับ → ไฟเหลือง → ไฟแดง → กลับไฟเขียว','on']:['ไฟเขียว · รอกดปุ่ม','ok']},
  {input:'↔️', output:'🔔', fields:[['ความเร่งต่างจากตอนวางนิ่ง',0,500,100,'mg']], rule:'ขนาดความเปลี่ยนแปลงสูงกว่า 200 mg', evaluate:([v])=>v>200?['จำลองเสียงเตือน · ตรวจพบการเคลื่อนไหว','alert']:['เงียบ · อยู่ในเกณฑ์','off']},
  {input:'👆', output:'🚪', fields:[['ปุ่มเปิดประตู',['ปล่อย','กด']]], rule:'ตรวจว่ากดหรือปล่อยปุ่ม', evaluate:([v])=>v?['เปิดประตู · เซอร์โว 45°','on']:['ปิดประตู · เซอร์โว 0°','off']},
  {input:'🌦️', output:'🖥️', fields:[['อุณหภูมิ',10,45,27,'°C'],['ความชื้น',0,100,65,'%RH'],['สถานะเซนเซอร์',['อ่านไม่สำเร็จ','อ่านสำเร็จ'],1]], rule:'ตรวจสถานะการอ่านก่อนส่งข้อมูลให้ OLED', evaluate:([t,h,valid])=>valid?[`${t} °C · ${h} %RH`,'ok']:['แจ้งข้อผิดพลาด · อ่านค่าไม่ได้','alert']},
  {input:'🎚️', output:'💡', fields:[['ค่าอินพุตที่เลือก',0,1000,400,''],['เกณฑ์ที่กลุ่มกำหนด',0,1000,500,'']], rule:'ตัวอย่าง เปรียบเทียบอินพุตกับเกณฑ์ที่กลุ่มกำหนด', evaluate:([v,t])=>v>t?['สั่งเอาต์พุตทำงาน','on']:['อยู่ในสถานะปกติ','off']}
];

function ipoFlow(lesson, caseIndex) {
  const model = ipoModels[caseIndex];
  const cards = [
    ['INPUT','ข้อมูลเข้า',model.input,lesson.sensor],
    ['PROCESS','ประมวลผล','⚙️','OpenBIT'],
    ['OUTPUT','ผลลัพธ์',model.output,lesson.out]
  ];
  const controls = model.fields.map(([label, min, max, value, unit], i) =>
    Array.isArray(min)
      ? `<label class="ipo-control">${esc(label)}<select data-sim-field>${min.map((option, n) => `<option value="${n}" ${n === (max ?? 0) ? 'selected' : ''}>${esc(option)}</option>`).join('')}</select></label>`
      : `<label class="ipo-control">${esc(label)}<input type="range" min="${min}" max="${max}" value="${value}" data-sim-field data-unit="${unit}" aria-describedby="ipo-reading-${i}"><span id="ipo-reading-${i}"></span></label>`
  ).join('');
  return `<div class="ipo-panel" oninput="updateIpoSimulation(this, ${caseIndex})">
    <div class="ipo-grid">${cards.map(([key, title, icon, name], i) => `<article class="ipo-card">
      <div class="eyebrow">${key}</div><h2>${title}</h2>
      <div class="ipo-symbol" aria-hidden="true">${icon}</div>
      <b>${esc(name)}</b>
      ${[controls,`<p class="ipo-rule">${esc(model.rule)}</p>`,'<output class="ipo-result" aria-live="polite"></output>'][i]}
    </article>`).join('')}</div>
    <p class="ipo-repeat">↶ อ่านค่าใหม่ → ประเมินเงื่อนไข → อัปเดตผลลัพธ์</p>
    <small>ค่าจำลองสำหรับทดลองบนเว็บ เกณฑ์ตัวอย่างปรับได้เมื่อวัดกับชุดจริง</small>
  </div>`;
}

function updateIpoSimulation(panel, caseIndex) {
  const values = Array.from(panel.querySelectorAll('[data-sim-field]'), control => {
    if (control.type === 'range') {
      control.nextElementSibling.textContent = [control.value, control.dataset.unit].filter(Boolean).join(' ');
    }
    return Number(control.value);
  });
  const [message, state] = ipoModels[caseIndex].evaluate(values);
  const output = panel.querySelector('.ipo-result');
  output.value = message;
  output.dataset.state = state;
}