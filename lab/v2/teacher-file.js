// Records move between devices only when a family or teacher selects a local file.
const teacherFile = (() => {
  const format = 'houde-growth-record';
  const maxFileSize = 4 * 1024 * 1024;
  let importSequence = 0;

  function requireValue(test) {
    if (!test) throw new Error('记录格式无效');
  }
  function fields(value, validators) {
    requireValue(value !== null && typeof value === 'object' && !Array.isArray(value));
    const clean = {};
    for (const [key, validate] of Object.entries(validators)) {
      if (Object.prototype.hasOwnProperty.call(value, key)) clean[key] = validate(value[key]);
    }
    return clean;
  }
  function text(value) {
    requireValue(typeof value === 'string');
    return value;
  }
  function oneOf(options) {
    return value => { requireValue(options.includes(value)); return value; };
  }
  function wholeNumber(max) {
    return value => {
      requireValue(value === null || (Number.isSafeInteger(value) && value >= 0 && value <= max));
      return value;
    };
  }
  function photo(value) {
    if (value === '') return '';
    // The profile form scales photos and writes a JPEG data URL.
    requireValue(typeof value === 'string' && /^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]*={0,2}$/.test(value));
    return value;
  }
  function childProfile(value) {
    const family = Object.fromEntries(FAMILY_HEALTH_ITEMS.map(item => [item.key, oneOf(['', ...item.options])]));
    const concern = oneOf(ANXIETY_LIST.map(item => item.id));
    const child = fields(value, {
      name:text, age:text, sex:text, school:text, phone:text, avatarId:oneOf(AVATARS.map(item => item.id)),
      photoData:photo, enableBrainCo:oneOf([true, false]), anxietyNote:text, healthNote:text,
      anxieties:items => { requireValue(Array.isArray(items)); return [...new Set(items.map(concern))]; },
      familyHealth:items => fields(items, family)
    });
    requireValue(child.name?.trim());
    return child;
  }
  function answers(value) {
    const schema = {};
    for (const key of Object.keys(FOCUS_ANSWERS)) schema[key] = wholeNumber(key === 'f_vis' ? 7 : 3);
    for (const item of [...WPPSI_QS, ...LIT_QS, ...SENS_QS, ...SOC_QS]) schema[item.id] = wholeNumber(item.opts.length - 1);
    for (const key of ['rope','ball']) schema[key] = wholeNumber(Number.MAX_SAFE_INTEGER);
    // Older records can contain different wording for these observations.
    for (const key of ['balance','vision','posture','weight','sleep']) schema[key] = text;
    for (const item of [...FITNESS_ITEMS, ...TEACHER_HEALTH_ITEMS]) schema[item.key] = oneOf(['', ...item.options]);
    schema.obs_sep = oneOf([null,96,78,55]);
    schema.obs_emo = oneOf([null,95,76,54]);
    for (const [key, , choices] of FAMILY_ROUTINES) schema[key] = oneOf([null, ...choices.map(option => option[1])]);
    return fields(value, schema);
  }
  function deviceRecord(value) {
    const reading = value => { requireValue(typeof value === 'string' && value.length <= 32); return value; };
    const device = fields(value, {
      source:oneOf([null,'manual','demo']), durationReading:reading, stabilityReading:reading,
      focusIndex:value => { requireValue(value === null || (Number.isFinite(value) && value >= 0 && value <= 100)); return value; }
    });
    const hasReading = Number.isFinite(device.focusIndex) || Boolean(device.durationReading?.trim() || device.stabilityReading?.trim());
    requireValue(hasReading === (device.source === 'manual' || device.source === 'demo'));
    return device;
  }
  function reviewRecord(value) {
    if (value === null) return null;
    const review = fields(value, {name:text, date:text, basis:text});
    requireValue(review.name?.trim() && /^\d{4}-\d\d-\d\d(?:T.*Z)?$/.test(review.date) &&
      Number.isFinite(Date.parse(review.date)) && /^[0-9a-f]{8}$/i.test(review.basis));
    return review;
  }
  function normalize(value) {
    const levels = oneOf(['', ...SNAPSHOT_LEVELS.map(level => level.key)]);
    const station = value => fields(value, {teacher:text, note:text});
    const record = fields(value, {
      child:childProfile, ans:answers, brainco:deviceRecord,
      snapshot:value => fields(value, Object.fromEntries(SNAPSHOT_TASKS.map(task => [task.key, levels]))),
      edits:value => fields(value, {good:text, risk:text, fam:text, m12:text, m34:text, m56:text}),
      teacherStations:value => fields(value, {attention:station, cognition:station, movement:station, social:station}),
      teacherReview:reviewRecord
    });
    requireValue(record.child);
    return record;
  }

  function controls() {
    if (stateBeforeDemo) return '';
    return `<details class="teacher-files"><summary>保存或导入孩子的记录文件</summary>
      <p class="panel-s">离开前可把当前记录保存为 JSON 文件。换设备时，请手动将文件交给接收的老师，再从设备导入。文件含孩子资料，仅在本机读取。</p>
      <div class="seg"><button type="button" onclick="teacherFile.save()">保存记录文件</button>
        <button type="button" onclick="this.nextElementSibling.click()">导入记录文件</button>
        <input type="file" hidden accept=".json,application/json" onchange="teacherFile.load(this)"></div></details>`;
  }
  function save() {
    if (stateBeforeDemo) return;
    if (!MEM_STATE.child.name.trim()) { toast('请先填写孩子的姓名或小名'); return; }
    try {
      const record = normalize(MEM_STATE);
      const blob = new Blob([JSON.stringify({format, version:1, record})], {type:'application/json'});
      requireValue(blob.size <= maxFileSize);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = '成长记录-' + record.child.name.replace(/[\\/:*?"<>|\x00-\x1F]/g, '_').slice(0,60) + '.json';
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    } catch { toast('未能保存记录文件，请检查填写内容后重试'); }
  }
  async function load(input) {
    const file = input.files?.[0];
    if (!file || stateBeforeDemo) return;
    const sequence = ++importSequence;
    const startingState = MEM_STATE;
    const startingView = MEM_STATE.view;
    input.value = '';
    try {
      requireValue(file.size > 0 && file.size <= maxFileSize);
      const data = JSON.parse(await file.text());
      requireValue(data?.format === format && data.version === 1);
      const record = normalize(data.record);
      if (sequence !== importSequence || stateBeforeDemo || MEM_STATE !== startingState || MEM_STATE.view !== startingView) return;
      const currentName = MEM_STATE.child.name.trim();
      if (currentName && !window.confirm(`导入“${record.child.name}”的文件，并替换当前“${currentName}”的整份记录？`)) return;
      const clean = {ans:{}, snapshot:{}, edits:{}, brainco:{source:null, focusIndex:null}, teacherStations:{}, teacherReview:null, ...record};
      MEM_STATE = {...clean, ...calculateScores(clean.ans), view:'teacher', step:0, editing:false};
      go('teacher');
      toast('已从本机文件导入记录');
    } catch { toast('文件无效或不兼容，当前记录已保留'); }
  }
  return {controls, save, load};
})();

function teacherFileControls() { return teacherFile.controls(); }
