/* Four field stations share the child's existing answers and report. */
const TEACHER_STATIONS = [
  {
    key:'attention', name:'专注与脑电站', icon:'attention', time:'3–4 分钟', ratio:'1 位老师带 1 位孩子',
    materials:'平板、安静的座位；选配头环和设备读数屏。',
    instruction:'一对一完成 6 项专注互动。选配头环时，先让孩子坐稳、看向屏幕中心校准 30 秒，再抄录设备上显示的数值。',
    tip:'答错时可以说“我们看下一题”。孩子不愿佩戴就摘下头环，继续玩互动游戏。',
    modules:[{step:0,label:'记录专注互动'},{step:5,label:'录入头环读数'}]
  },
  {
    key:'cognition', name:'认知与五感站', icon:'learning', time:'4 分钟', ratio:'1 位老师带 1 位孩子',
    materials:'平板、纸条、儿童安全剪刀和适龄夹取材料。',
    instruction:'用一致的语速读题，或点“读题”播放。依次完成 6 项认知、5 项识字数感和 4 项五感手眼任务，观察剪直线、用夹子取物等动作。',
    tip:'保持中性表情，避免用手势暗示答案。害羞的孩子可以用手指选择。',
    modules:[{step:1,label:'记录认知任务'},{step:2,label:'记录识字与五感'}]
  },
  {
    key:'movement', name:'体适能与健康观察站', icon:'fitness', time:'4 分钟', ratio:'1 位老师带 2 位孩子',
    materials:'计时器、跳绳、球、防滑场地及低平衡木或地面标记。',
    instruction:'先示范并热身约 20 秒，再做 1 分钟跳绳和 30 秒拍球。现场记录孩子完成的次数和动作，在适合孩子的活动中补记平衡、协调等表现。',
    tip:'移开地面障碍。用眼、坐姿及饮食等可向家长核对，私下记录看见的情况；孩子说不舒服时先停下。',
    modules:[{step:3,label:'记录身体活动'}]
  },
  {
    key:'social', name:'社交自然观察站', icon:'social', time:'4 分钟', ratio:'1 位老师带 2 位孩子',
    materials:'一盒可共用的积木或彩笔。',
    instruction:'邀请两个孩子共拼积木或合用彩笔。完成 3 项情景问答，记录孩子怎样与家长分别，以及不顺利时怎样调节情绪。',
    tip:'遇到轻微争抢，可以先留约 10 秒听听孩子如何协商；有受伤风险时及时介入。',
    modules:[{step:4,label:'记录社交观察'}]
  }
];

let teacherMode = false;

function teacherStationCoverage(){
  const {scoreCoverage} = calculateScores(MEM_STATE.ans);
  const a = MEM_STATE.ans;
  const observations = [...FITNESS_ITEMS, ...TEACHER_HEALTH_ITEMS];
  const movementCount = [a.rope, a.ball].filter(n => Number.isFinite(n) && n >= 0).length
    + [a.balance, ...observations.map(item => a[item.key])].filter(v => typeof v === 'string' && v.trim()).length;
  return {
    attention: scoreCoverage.brain,
    cognition: {
      count: scoreCoverage.cognitive.count + scoreCoverage.literacy.count + scoreCoverage.sensory.count,
      total: scoreCoverage.cognitive.total + scoreCoverage.literacy.total + scoreCoverage.sensory.total
    },
    movement:{count:movementCount,total:3 + observations.length},
    social:scoreCoverage.social
  };
}

function stationDeviceStatus(){
  if(!MEM_STATE.child.enableBrainCo) return '本次未选配头环';
  const source = braincoSource(MEM_STATE.brainco);
  if(source === 'manual') return '已抄录头环现场读数';
  if(source === 'demo') return '仅有模拟示例，未录入现场读数';
  return '头环现场读数待记录';
}

function teacherHasChild(){
  if(MEM_STATE.child.name.trim()) return true;
  const field = document.getElementById('teacher-child-name');
  if(field){
    field.focus();
    field.reportValidity();
  }
  return false;
}

function beginTeacherRecord(form){
  const field = form.elements.childName;
  const name = field.value.trim();
  if(!name){ field.value=''; field.reportValidity(); return; }
  MEM_STATE.child.name = name;
  render();
  document.getElementById('teacher-stations-heading').focus();
}

function nextTeacherChild(){
  if(!window.confirm(`要结束“${MEM_STATE.child.name}”的记录并换下一位孩子吗？如需保留当前记录，请先取消并下载记录文件。`)) return;
  stateBeforeDemo = null;
  MEM_STATE = createAssessmentState();
  go('teacher');
  document.getElementById('teacher-child-name').focus();
}

function openTeacherStation(step){
  if(!teacherHasChild()) return;
  teacherMode = true;
  MEM_STATE.step = step;
  go('studio');
}

function teacherModuleNav(step){
  const station = TEACHER_STATIONS.find(s => s.modules.some(m => m.step === step));
  return `<nav class="station-module-nav" aria-label="本站任务">
    <strong>${sectionIcon(station.icon)} ${station.name}</strong>
    ${station.modules.filter(m => m.step !== 5 || MEM_STATE.child.enableBrainCo).map(m => `<button class="pill-btn" type="button" aria-pressed="${m.step === step}" onclick="openTeacherStation(${m.step})">${m.label}</button>`).join('')}
  </nav>`;
}

function saveStationField(station, key, value){
  if(!MEM_STATE.child.name.trim()) return;
  const records = MEM_STATE.teacherStations || (MEM_STATE.teacherStations = {});
  const row = records[station] || (records[station] = {});
  row[key] = value;
}

function teacherDeskReport(){
  if(teacherHasChild()) finalizeAndReport();
}

function createSampleTeacherStations(){
  return {
    cognition:{teacher:'陈老师',note:'样例观察：听完第二遍提示后，孩子自己指出了图里的不同之处。'},
    social:{teacher:'周老师',note:'样例观察：共用彩笔时，孩子把刚用完的蓝笔递给了同伴。'}
  };
}

function teacherStationCard(station, index, coverage){
  const child = MEM_STATE.child, note = MEM_STATE.teacherStations?.[station.key] || {};
  const disabled = child.name.trim() ? '' : 'disabled';
  return `<article class="station-card" id="station-${station.key}">
    <header class="station-head">
      <div>${sectionIcon(station.icon)}<span>第${['一','二','三','四'][index]}站</span></div>
      <span class="station-count">已记录 ${coverage.count} / ${coverage.total} 项</span>
    </header>
    <h3>${station.name}</h3>
    <p class="station-meta">${station.time} · ${station.ratio}</p>
    <details class="station-guide">
      <summary>现场指引与材料</summary>
      <dl>
        <div><dt>准备</dt><dd>${station.materials}</dd></div>
        <div><dt>带领活动</dt><dd>${station.instruction}</dd></div>
        <div><dt>观察提醒</dt><dd>${station.tip}</dd></div>
      </dl>
    </details>
    ${station.key==='attention' ? `<div class="station-device"><label><input type="checkbox" ${disabled} ${child.enableBrainCo?'checked':''} onchange="MEM_STATE.child.enableBrainCo=this.checked;render()"> 选配头环</label><small>${stationDeviceStatus()}</small></div>` : ''}
    <div class="station-actions">${station.modules.filter(m => m.step!==5 || child.enableBrainCo).map(m => `<button type="button" class="station-action" onclick="openTeacherStation(${m.step})">${m.label} ${IC.arrow}</button>`).join('')}</div>
    <details class="station-notes">
      <summary>记录老师与现场备注（选填）</summary>
      <label>记录老师<input class="input" maxlength="40" ${disabled} value="${esc(note.teacher || '')}" oninput="saveStationField('${station.key}','teacher',this.value)"></label>
      <label>现场备注<textarea class="input" rows="2" maxlength="500" ${disabled} placeholder="记下孩子做了什么、当时得到怎样的提示" oninput="saveStationField('${station.key}','note',this.value)">${esc(note.note || '')}</textarea></label>
    </details>
  </article>`;
}

function viewTeacherDesk(){
  const c = MEM_STATE.child, coverage = teacherStationCoverage();
  return `<main class="page teacher-desk">
    <header class="teacher-heading">
      <div><button type="button" class="desk-back" onclick="go('landing')">← 返回首页</button><h1>老师现场测评</h1>
        <p>四站轮转，每站记录孩子当下的实际表现。没做的任务可以留空。</p></div>
      ${c.name.trim() ? `<div class="desk-child"><span>当前孩子</span><strong>${esc(c.name)}</strong><button type="button" class="desk-back" onclick="nextTeacherChild()">换下一位孩子</button></div>` : ''}
    </header>
    ${c.name.trim() ? '' : `<form class="desk-start" onsubmit="event.preventDefault();beginTeacherRecord(this)">
      <label for="teacher-child-name">先填写当前孩子的姓名或小名</label>
      <div><input class="input" id="teacher-child-name" name="childName" required maxlength="80" autocomplete="off"><button class="btn btn-primary" type="submit">开始记录</button></div>
    </form>`}
    ${typeof teacherFileControls==='function' ? teacherFileControls() : ''}
    <h2 class="station-grid-heading" id="teacher-stations-heading" tabindex="-1">现场四站</h2>
    <div class="station-grid">${TEACHER_STATIONS.map((s,i) => teacherStationCard(s,i,coverage[s.key])).join('')}</div>
    <section class="desk-growth" aria-labelledby="desk-growth-title">
      <div><h2 id="desk-growth-title">${sectionIcon('plan')} 整体成长观察</h2><p>四个生活场景 · ${snapshotProgress()}</p></div>
      <button type="button" class="station-action" onclick="if(teacherHasChild()) goToSnapshotForm()">填写整体成长观察 ${IC.arrow}</button>
    </section>
    <footer class="desk-footer"><p>报告会标明已经记录和尚未观察的项目。</p>
      <button type="button" class="btn btn-primary" onclick="teacherDeskReport()">查看当前成长报告 ${IC.arrow}</button>
    </footer>
  </main>`;
}

function teacherStationReport(){
  const coverage = teacherStationCoverage(), notes = MEM_STATE.teacherStations || {};
  const any = TEACHER_STATIONS.some(s => coverage[s.key].count || notes[s.key]?.teacher || notes[s.key]?.note);
  if(!any && !teacherMode) return '';
  return `<section class="rep-sec station-report">
    <h2>${sectionIcon('profile')} 四站现场记录</h2>
    <div class="station-report-list">
      ${TEACHER_STATIONS.map(s => {
        const data = notes[s.key] || {}, status = coverage[s.key];
        return `<article><h3>${sectionIcon(s.icon)} ${s.name}</h3>
          <p>已记录 ${status.count} / ${status.total} 项${s.key==='attention'?' · '+stationDeviceStatus():''}</p>
          ${data.teacher?.trim() ? `<p>记录老师 · ${esc(data.teacher)}</p>` : ''}
          ${data.note?.trim() ? `<blockquote>${esc(data.note)}</blockquote>` : ''}
        </article>`;
      }).join('')}
    </div>
  </section>`;
}
