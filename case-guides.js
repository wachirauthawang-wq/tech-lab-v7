const caseBlockRefs = {
  forever: ['Control', 'forever'],
  analog: ['Input', 'analog read pin'],
  'button-read': ['Input', 'digital read pin'],
  'sound-read': ['Input', 'sound level (0–4095)'],
  'imu-update': ['Input', 'IMU update'],
  acceleration: ['Input', 'acceleration (mg)'],
  set: ['Variables', 'set item to'],
  print: ['Advanced', 'print to terminal'],
  'if-else': ['Control', 'if / else'],
  less: ['Operators', '<'],
  greater: ['Operators', '>'],
  equal: ['Operators', '='],
  digital: ['Output', 'digital write'],
  buzzer: ['Output', 'buzzer tone'],
  servo: ['Output', 'Servo pin set angle'],
  'rgb-dot': ['Display', 'display dot at set color'],
  'display-light': ['Display', 'display show scroll'],
  wait: ['Control', 'wait seconds']
};

const caseGuides = [
  null,
  {
    read: 'ใช้บล็อกอ่าน TMP75 จากส่วนเสริมของชุดที่ติดตั้ง เก็บค่า °C ใน temperature แล้วพิมพ์ใน Terminal',
    condition: 'ตั้ง threshold เป็น 30 °C สำหรับตัวอย่าง แล้วตรวจ temperature > threshold',
    output: 'ให้ไฟ RGB แดงเมื่อเกินเกณฑ์ และเขียวเมื่ออยู่ในช่วงปกติ ถ้าใช้ RGB บนจอ OpenBIT ให้ใช้จุดเดิมแล้วเปลี่ยนสี ถ้าเป็น RGB ภายนอกให้เลือกบล็อกตามชนิดโมดูล',
    checks: ['เทียบค่าอุณหภูมิในสภาพปกติกับเมื่ออุ่นเซนเซอร์อย่างอ่อน ๆ', 'ทดสอบต่ำกว่า เท่ากับ และสูงกว่า 30 °C', 'ต่ำกว่าหรือเท่ากับเกณฑ์ต้องเขียว สูงกว่าต้องแดง'],
    refs: [[], ['greater'], ['rgb-dot']],
    extension: 'ตรวจว่ามีส่วนเสริม TMP75 สำหรับชุดที่ใช้ และอ่านค่าจากเซนเซอร์ได้ก่อนเริ่ม'
  },
  {
    read: 'อ่านสัญญาณแอนะล็อกจากขาที่ต่อ ZX-SOIL เก็บใน soil แล้วพิมพ์ใน Terminal',
    condition: 'วัดดินแห้งกับดินชื้น แล้วตั้ง threshold ระหว่างสองค่า ใช้ < เมื่อดินแห้งให้ค่าต่ำกว่า หรือ > เมื่อให้ค่าสูงกว่า',
    output: 'เมื่อเข้าเงื่อนไขดินแห้งให้เขียนระดับเปิดไปที่ขา ZX-LED ใน else ให้เขียนระดับปิดที่ขาเดิม',
    checks: ['จดค่าจากดินแห้งและดินชื้นอย่างละชุด', 'เปรียบเทียบค่าจริงทั้งสองฝั่งของเกณฑ์', 'ไฟต้องเตือนเฉพาะตอนดินแห้ง'],
    refs: [['analog'], ['less', 'greater'], ['digital']]
  },
  {
    read: 'อ่านสัญญาณแอนะล็อกจากขาที่ต่อ ZX-WATER เก็บใน water แล้วพิมพ์ใน Terminal',
    condition: 'วัดค่าของแผ่นตรวจจับตอนแห้งกับตอนเปียก แล้วเลือกเกณฑ์และเครื่องหมายตามค่าที่วัด',
    output: 'เมื่อพบความเปียกให้ Buzzer ส่งเสียงช่วงสั้น ๆ ในแต่ละรอบ เมื่อแห้งให้ข้ามคำสั่งส่งเสียง',
    checks: ['แตะน้ำที่ส่วนตรวจจับแล้วสังเกตค่าที่เปลี่ยน', 'ทดสอบว่าเกณฑ์แยกแห้งกับเปียกได้', 'เสียงต้องดังเมื่อเปียกและหยุดหลังกลับมาแห้ง'],
    refs: [['analog'], ['less', 'greater'], ['buzzer']]
  },
  {
    read: 'ใช้ sound level ของไมโครโฟนบน OpenBIT เก็บค่าใน sound แล้วพิมพ์ใน Terminal ค่านี้เป็นระดับสัญญาณ',
    condition: 'วัดช่วงเงียบและช่วงมีเสียง แล้วตั้ง threshold จากค่าที่วัด ใช้ sound > threshold',
    output: 'ตั้งไฟ RGB สีแดงเมื่อเสียงเกินเกณฑ์ และสีเขียวเมื่ออยู่ในเกณฑ์ ใช้บล็อก Display ถ้าเลือกแสดงผลบนจอ OpenBIT',
    checks: ['จดช่วงค่าตอนเงียบและตอนมีเสียง', 'ใช้เสียงปกติทดสอบค่าทั้งสองฝั่งของเกณฑ์', 'ตรวจว่าไฟกลับเป็นเขียวเมื่อเสียงเบาลง'],
    refs: [['sound-read'], ['greater'], ['rgb-dot']]
  },
  {
    read: 'ใช้ digital read pin จากขาที่ต่อ ZX-BUTTON เก็บสถานะใน button แล้วพิมพ์ใน Terminal',
    condition: 'สังเกตว่ากดแล้วได้ 0 หรือ 1 แล้วเปรียบเทียบ button = ค่าตอนกด',
    output: 'กำหนดไฟรอเป็นค่าเริ่มต้น เมื่อกดปุ่มให้สั่งไฟแต่ละดวงตามลำดับที่ออกแบบ ใช้ wait คั่นแต่ละช่วง แล้วกลับสู่ไฟรอ',
    checks: ['จดค่าตอนกดและตอนปล่อยจริง', 'กดสั้น ๆ แล้วตรวจว่าเข้าเงื่อนไขตามที่กำหนด', 'ทดสอบลำดับไฟครบหนึ่งรอบและตรวจการกลับสู่ไฟรอ'],
    refs: [['button-read'], ['equal'], ['digital', 'wait']]
  },
  {
    read: 'อ่านความเร่งแกนที่ใช้ตรวจการเคลื่อนไหว เก็บค่าใน motion แล้วพิมพ์ใน Terminal หากชุดบล็อกที่ใช้ต้องอัปเดต IMU ให้อัปเดตก่อนอ่าน',
    condition: 'วัดค่าเมื่อวางนิ่งเป็น baseline แล้วเทียบขนาดของ motion − baseline กับ threshold ที่ได้จากการทดลอง',
    output: 'ส่งเสียงสั้นเมื่อความเปลี่ยนแปลงเกินเกณฑ์ และข้ามคำสั่งส่งเสียงเมื่ออยู่ในช่วงปกติ',
    checks: ['จดค่าตอนวางนิ่งและตอนขยับในแกนที่เลือก', 'ลองขยับทั้งสองทิศทางและตรวจว่าใช้ขนาดความเปลี่ยนแปลง', 'ทดสอบให้เสียงเกิดเฉพาะตอนขยับเกินเกณฑ์'],
    refs: [['acceleration'], ['greater'], ['buzzer']]
  },
  {
    read: 'อ่าน ZX-BUTTON ด้วย digital read pin แล้วพิมพ์สถานะตอนกดและตอนปล่อย',
    condition: 'ใช้ button = ค่าตอนกดที่วัดได้จริง',
    output: 'สั่ง Servo ที่ขาสัญญาณไปยังมุมเปิดเมื่อกดและกลับมาที่มุมปิดเมื่อปล่อย ใช้มุมที่กลไกขยับได้จริง ภาพแสดงมุมตัวอย่าง',
    checks: ['บันทึกสถานะปุ่มทั้งสองแบบ', 'ตรวจเงื่อนไขด้วยการกดและปล่อย', 'ทดสอบมุมทีละตำแหน่งและตรวจว่ากลไกไม่ติด'],
    refs: [['button-read'], ['equal'], ['servo']],
    extension: 'ถ้าเมนู Output ของ OpenBIT ไม่มีบล็อก Servo ให้ตรวจส่วนเสริมที่รองรับ KSERVO-270 ก่อนทดลอง'
  },
  {
    read: 'ใช้ส่วนเสริม SHT30 อ่านอุณหภูมิและความชื้น แยกเก็บในสองตัวแปร แล้วพิมพ์ค่าพร้อมหน่วยทั้งคู่',
    condition: 'ใช้สถานะสำเร็จหรือค่าบ่งชี้ข้อผิดพลาดตามที่ส่วนเสริมรายงานก่อนนำค่าทั้งคู่ไปใช้',
    output: 'ใช้ส่วนเสริม ZX-OLED แสดงอุณหภูมิ °C และความชื้น %RH คนละบรรทัด เมื่ออ่านไม่สำเร็จให้แสดงข้อความผิดพลาดตามวิธีที่ชุดรองรับ',
    checks: ['ตรวจให้ Terminal แสดงสองค่าพร้อมหน่วย', 'ตรวจวิธีแยกอ่านสำเร็จกับอ่านผิดพลาดที่ส่วนเสริมมีให้', 'เทียบค่าบน OLED กับค่ารอบเดียวกันใน Terminal'],
    refs: [[], [], []],
    extension: 'ชื่อบล็อก SHT30 และ OLED ขึ้นกับส่วนเสริมที่ติดตั้ง ตรวจคำสั่งกับชุดจริง'
  },
  {
    read: 'เลือกเซนเซอร์หรือปุ่ม ระบุพอร์ตและชนิดสัญญาณ แล้วพิมพ์ค่าที่อ่านเพื่อทำความรู้จักอินพุต',
    condition: 'ตั้งเงื่อนไขจากข้อมูลที่วัดหรือสถานะที่สังเกตได้ ระบุว่ากรณีใดควรเป็นจริง',
    output: 'เลือกเอาต์พุตและกำหนดผลที่ต้องการทั้งใน if และ else ให้ชัด แล้วประกอบตามอุปกรณ์ของกลุ่ม',
    checks: ['บันทึกอินพุตจากอย่างน้อยสองสภาพ', 'ทดสอบอย่างน้อยหนึ่งกรณีต่อผลจริงและเท็จ', 'เทียบผลที่คาดกับผลบนอุปกรณ์แล้วบันทึกสิ่งที่ต้องปรับ'],
    refs: [['analog', 'button-read'], ['greater', 'equal'], ['digital', 'display-light']],
    extension: 'ภาพในหน้านี้เป็นตัวเลือกสำหรับออกแบบงาน เลือกเฉพาะบล็อกที่ตรงกับอุปกรณ์ของกลุ่ม'
  }
];

function caseReferenceList(ids) {
  return `<ul class="explorer-blocks">${ids.map(id => {
    const [category, label] = caseBlockRefs[id];
    return `<li><span class="explorer-category">${category}</span><div class="explorer-images"><img src="assets/images/block-${id}.svg" alt="${esc(label)}" draggable="false"></div></li>`;
  }).join('')}</ul>`;
}

function caseBlockLesson(caseIndex) {
  const guide = caseGuides[caseIndex];
  const ids = [...new Set(['forever', ...guide.refs[0], 'set', 'print', ...guide.refs[1], 'if-else', ...guide.refs[2], 'display-light', 'wait'])];
  return `<div class="card explorer-card">${caseReferenceList(ids)}${guide.extension ? `<p class="muted">${esc(guide.extension)}</p>` : ''}</div>`;
}

const boardPhoto = ['openbit', 'บอร์ด OpenBIT'];
const activityPhoto = ['activity-bit', 'บอร์ด Activity:BIT'];
const usbPhoto = ['usb-c', 'USB-C ที่ต่อกับ OpenBIT', 'jpg'];

const casePhotoGroups = [
  { input: [['zx-02f', 'เซนเซอร์แสง ZX-02F']], output: [['zx-led', 'หลอดไฟโมดูล ZX-LED']] },
  { input: [], output: [], hardware: [['adx-i2c', 'อะแดปเตอร์ I²C สำหรับชุดที่ใช้สายแปลง']] },
  { input: [['zx-soil', 'เซนเซอร์ความชื้นดิน ZX-SOIL']], output: [['zx-led', 'หลอดไฟโมดูล ZX-LED']] },
  { input: [['zx-water', 'เซนเซอร์ตรวจจับน้ำ ZX-WATER']], output: [['activity-bit', 'Activity:BIT พร้อม Buzzer']] },
  { input: [['openbit', 'OpenBIT ที่มีไมโครโฟนในตัว']], output: [['openbit', 'จอ RGB บน OpenBIT สำหรับแสดงสถานะ']] },
  { input: [['zx-button', 'ปุ่มกด ZX-BUTTON']], output: [['zx-led-red', 'ZX-LED สีแดง'], ['zx-led', 'ZX-LED สีเหลือง'], ['zx-led-green', 'ZX-LED สีเขียว']] },
  { input: [['openbit', 'OpenBIT ที่มีเซนเซอร์ตรวจการเคลื่อนไหว']], output: [['activity-bit', 'Activity:BIT พร้อม Buzzer']] },
  { input: [['zx-button', 'ปุ่มกด ZX-BUTTON']], output: [['kservo-270', 'เซอร์โว KSERVO-270']] },
  { input: [['zx-sht30', 'เซนเซอร์อุณหภูมิและความชื้น ZX-SHT30']], output: [['zx-oled', 'จอ ZX-OLED']], hardware: [['adx-i2c', 'อะแดปเตอร์ ADX-I2C']] },
  { input: [], output: [] }
];

function casePhotoCards(photos) {
  const unique = photos.filter(([file], index) => photos.findIndex(([name]) => name === file) === index);
  return `<div class="mini">${unique.map(([file, label, extension = 'webp']) => `<figure class="case-photo">
    ${picture(`assets/images/equipment-${file}.${extension}`, label, file === 'usb-c' ? '1108 × 1477' : '800 × 600')}
    <figcaption>${esc(label)}</figcaption>
  </figure>`).join('')}</div>`;
}

function caseEquipment(caseIndex) {
  const lesson = CASES[caseIndex];
  const { input, output, hardware = [] } = casePhotoGroups[caseIndex];
  const parts = [...input, ...output, boardPhoto, activityPhoto, ...hardware, ['connector-wire', 'สายเชื่อมต่อ'], usbPhoto];
  return `<div class="card">
    <p><b>อินพุต</b> ${esc(lesson.sensor)} · <b>เอาต์พุต</b> ${esc(lesson.out)}</p>
    ${casePhotoCards(parts)}
  </div>`;
}
