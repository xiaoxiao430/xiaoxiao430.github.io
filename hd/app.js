(() => {
  'use strict';

  const storageKey = 'houde-family-observation-2026-v1';
  const levels = [
    ['own', '自己完成'], ['hint', '提醒后完成'],
    ['help', '仍需陪伴'], ['unknown', '未观察']
  ];
  const levelText = Object.fromEntries(levels);
  const groups = [
    {
      id: 'self', name: '生活自理', scene: '出门前的五分钟',
      intro: '换鞋、整理物品、说出需要，这些小事会跟着孩子一起走进教室。',
      items: [
        ['收拾自己的物品', '准备出门时，孩子能把水杯和外套放进自己的包或约定的位置吗？', '把水杯和外套放到门边，请孩子对照两张简图收拾。', '收拾两件物品时，需要几次口头提示'],
        ['说出如厕需要', '在家外或有客人的时候，孩子能告诉可信任的大人“我想上厕所”或用约定的动作表达吗？', '用玩偶轮流演小朋友和老师，练一次请求如厕或用动作示意。', '孩子用了哪些词或动作表达需要']
      ],
      station: ['图卡整理小书包', '准备书包、水杯、外套和两张物品图。请孩子“照着图收拾一下小书包”。先等一等，再按需指图一次。', '是否对照图卡找到物品、是否需要成人示范。']
    },
    {
      id: 'social', name: '情绪与同伴', scene: '在教室门口告别',
      intro: '有些孩子用挥手来告别，有些需要拥抱。请回想孩子熟悉并感到安全的场合。',
      items: [
        ['告别后投入活动', '与家人短暂告别后，孩子能在熟悉的大人旁重新投入喜欢的活动吗？', '约定一句告别语和一个动作，让熟悉的老师用孩子喜欢的活动接应。', '在什么支持下重新加入了哪项活动'],
        ['轮流或请求帮助', '玩具正被别人使用时，孩子能用语言、手势协商轮流，或向成人求助吗？', '用一盒彩笔轮流选颜色，成人先示范“你画完可以给我吗”，再交换角色。', '轮流时孩子自己使用了哪种表达']
      ],
      station: ['轮流搭一座桥', '给两名幼儿几块积木，一人放一块，也可以由老师做搭档。邀请孩子商量“接下来轮到谁”。', '记录一次等待、协商或求助的原话和当时的支持。']
    },
    {
      id: 'language', name: '语言与早期读写', scene: '把今天的事讲给我听',
      intro: '从讲自己的故事、认生活里的图文开始。方言、手势和沟通辅助工具都可以使用。',
      items: [
        ['按顺序讲一件事', '聊今天的小事时，孩子能用自己的表达方式说出先后发生的两件事吗？', '选今天真实发生的两件小事，边画边问“先发生了什么，后来呢”。', '是否表达了两个有先后的小片段'],
        ['认出熟悉图文', '在自己的名字卡、水杯标签或常见路牌中，孩子能指出一个熟悉的字、标记或图文并说说它的意思吗？', '在水杯和书袋上贴熟悉的标签，请孩子找到自己的，并说说是怎样认出来的。', '认出的是字形、图片还是位置线索']
      ],
      station: ['看图讲故事，找自己的名签', '出示两张先后有联系的生活图，让孩子摆一摆、讲一讲；再把自己的名签和另一张名签并排，请孩子寻找。', '分别记下叙述顺序、辨认线索和使用的语言。']
    },
    {
      id: 'thinking', name: '思维与数感', scene: '为家人准备一顿饭',
      intro: '摆餐桌、分玩具的时候，孩子已经在使用数量和分类。',
      items: [
        ['给物品一一配对', '准备点心时，有三只杯子或三个座位，孩子能按实际数量配齐勺子或小盘吗？', '在三只杯子旁各放一把勺子，让孩子边放边检查有没有漏掉或多出来。', '怎样发现和修正多出或缺少的物品'],
        ['按一个特征分类', '面对一小篮混合积木，孩子能按一种特征分开它们，例如按颜色或形状吗？', '用两只碗和六块积木，请孩子自己定一种分法，并示范给家人看。', '孩子选了什么特征，能否保持同一分法']
      ],
      station: ['摆杯子，分积木', '摆三只杯子，备四把勺子，请孩子一杯配一勺。随后用两种形状的六块积木，请孩子选一种方法分一分。', '分开记录配对与分类时孩子使用的办法。']
    },
    {
      id: 'focus', name: '注意与调节', scene: '把一件小事做完',
      intro: '喜欢的任务、环境的声音、当天的睡眠都会影响表现。请选最近两周常见的情况。',
      items: [
        ['听完两步小指令', '在安静环境里听到“先拿杯子，再放到桌上”之类的两步短指令后，孩子能按顺序行动吗？', '把两步小任务变成送信游戏，说完后停一停；需要时指向对应物品。', '能完成哪一步，用了哪种提示'],
        ['分心后回到任务', '拼图时外面传来响声，注意转开后，孩子能回到刚才那一步继续吗？', '用孩子喜欢的四块拼图；中途自然停下来时问“刚才拼到哪一块”，再把提示逐次减少。', '什么提示帮助孩子重新开始']
      ],
      station: ['听一听，再放好', '桌上放一个杯子和一块布。请孩子“先拿起布，再把它放到杯子旁边”。使用孩子理解的表达，必要时示范一次。', '记下完成到哪一步、环境干扰及提示方式。']
    },
    {
      id: 'movement', name: '动作与感知', scene: '身体和双手的小合作',
      intro: '运动经验、场地和辅助工具都会带来差异。请按孩子平日安全、舒适的参与方式记录。',
      items: [
        ['双手配合接球', '大人从近处把软球慢慢滚向孩子时，孩子能看着球，用双手或适合自己的动作把它接住吗？', '面对面坐下，用大号软球轻轻互滚三轮，从孩子能轻松接住的距离开始。', '在哪个距离、哪种姿势下接球更舒适'],
        ['用双手翻页或夹物', '读绘本或整理物品时，孩子能一只手稳住书或盒子，另一只手翻页或夹取大物件吗？', '共读一本硬页绘本，让孩子扶书翻页；也可用大夹子把布片放进宽口盒。', '孩子选择了哪只手、需要怎样固定材料']
      ],
      station: ['沿线走，接滚动的球', '在防滑地面贴一条短线，先邀请孩子按舒适节奏走过，再面对面滚接大软球。行动不便时可坐姿参与并注明调整。', '分别记录走线与接球的实际动作；不舒服时停止。']
    }
  ];

  const healthIssues = {
    vision: ['看东西时常凑近或眯眼', '请记录出现的距离和场景，带上既往视力资料咨询眼科或儿童保健人员。'],
    hearing: ['对声音的反应令人担心', '先在安静与嘈杂环境各记一个实例，持续担心时预约儿童保健或听力专业评估。'],
    sensory: ['对触感、气味或味道特别敏感', '记下孩子舒服与不舒服的材料，允许回避；持续影响进餐或活动时，请专业人员评估。'],
    posture: ['坐站姿势或动作令人担心', '记下是否伴随疼痛、疲劳、活动受限。持续出现可咨询儿童保健或康复专业人员。'],
    growth: ['身高或体重变化令人担心', '把有日期的体检记录带给儿保医生，由专业人员结合年龄与多次记录判断生长趋势。']
  };
  const habits = [
    ['sleep', '近两周的睡眠与作息', ['作息较稳定，起床较轻松', '常拖晚或起床费力', '还没留意'], '把睡前洗漱、讲故事、熄灯排成三步，一周后一起回看哪些日子起床轻松。'],
    ['outdoor', '近两周的户外和活动', ['多数日子有安全活动时间', '较少有机会或活动受限', '还没留意'], '这周选几个合适时段，一起散步或玩软球，按孩子可参与的方式记录一次感受。'],
    ['food', '近两周的饮食', ['饮食有多种食物来源', '选择较少，想了解营养搭配', '还没留意'], '选三天记下吃过的主食、蔬果、蛋白质及奶类或合适替代品；如担心营养摄入，可带记录咨询儿保。']
  ];
  const termNames = ['建立起点', '慢慢减少提醒', '换个地方试试', '邀请伙伴加入', '演练上学日', '用同一任务再观察'];
  const termNotes = [
    ['任选两个轻松的日子，在同一环境尝试。成人先示范，再给孩子一次自己尝试的机会。', '留下一条原话或一个动作，作下次对照。'],
    ['每周选两次，每次约五分钟。重复同一个小任务，将完整示范慢慢减为指一指或等一等。', '记下哪一种提示已经可以撤去。'],
    ['带上熟悉材料，到另一张桌子或换一位熟悉的大人。每周试一次，允许孩子决定是否继续。', '比较环境改变时，什么支持仍然有效。'],
    ['邀请一位熟悉的同伴或家人，两人轮流演示。成人先示范怎样轮流，再给孩子留出回应时间。', '记一次合作中的邀请、回应或求助。'],
    ['每周挑一个轻松早晨，把小任务放进“起床、带物品、到教室”的角色游戏。', '记录哪一步已经顺手，哪一步还需要图卡。'],
    ['找回首月材料与记录，在近似条件下再做一次；把两次都有效的帮助写给新老师。', '对照两次的行为、提示和孩子感受，约定下一件想尝试的小事。']
  ];

  const fresh = () => ({
    version: 1, step: 0, name: '', grade: '大班', focus: '', consent: false,
    answers: {}, health: {}, issues: [], teacher: false, observations: {}, notes: {},
    eeg: '未开展', eegConsent: false, eegModel: '', eegTask: '', eegMetric: '', eegValue: '',
    teacherDate: '', eegUnit: '', eegCondition: '', photo: '', keep: false, date: localDay()
  });
  let data = null;
  let sample = false;
  let photoTicket = 0;
  let draftNotice = '';
  const root = () => document.getElementById('assessment');
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const checked = value => value ? ' checked' : '';
  const selected = value => value ? ' selected' : '';
  function localDay() {
    const now = new Date();
    return [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
  }
  function loadDraft() {
    try {
      const raw = JSON.parse(localStorage.getItem(storageKey));
      if (!raw || raw.version !== 1 || raw.keep !== true || raw.consent !== true) return null;
      const draft = Object.assign(fresh(), raw, {photo:''});
      draft.step = Math.max(0, Math.min(8, Math.trunc(Number(raw.step)) || 0));
      return draft;
    } catch { return null; }
  }
  function persist() {
    if (!data || sample) return;
    try {
      if (data.keep && data.consent) {
        const draft = {...data};
        delete draft.photo;
        localStorage.setItem(storageKey, JSON.stringify(draft));
      } else localStorage.removeItem(storageKey);
    } catch { draftNotice = '此浏览器未能保存草稿，请在当前页面完成并保存报告。'; }
  }
  function showScreen() {
    const cover = document.getElementById('cover');
    if (cover) cover.hidden = true;
    root().hidden = false;
    document.body.classList.add('as-active');
  }
  function home() {
    document.body.classList.remove('as-active','as-report-open');
    sample = false;
    if (typeof window.goCover === 'function') window.goCover();
    else { root().hidden = true; document.getElementById('cover').hidden = false; }
  }
  function toTop() {
    window.scrollTo({top:0,behavior:'instant'});
    const title = root().querySelector('h1');
    if (title) { title.tabIndex = -1; title.focus({preventScroll:true}); }
  }
  function error(msg, selector) {
    const out = root().querySelector('.as-error');
    if (out) out.textContent = msg;
    const input = selector && root().querySelector(selector);
    if (input) { input.focus(); input.scrollIntoView({block:'center',behavior:'smooth'}); }
  }
  function action(id, label, css='as-secondary') {
    return '<button type="button" class="'+css+'" data-act="'+id+'">'+label+'</button>';
  }
  function selectField(title, bind, value, options, empty='请选择') {
    return '<label class="as-field"><span>'+title+'</span><select data-bind="'+bind+'">'+
      (empty === null ? '' : '<option value="">'+esc(empty)+'</option>')+
      options.map(o=>{const [v,l]=Array.isArray(o)?o:[o,o];return '<option value="'+esc(v)+'"'+selected(v===value)+'>'+esc(l)+'</option>';}).join('')+'</select></label>';
  }
  function inputField(title, bind, value, attrs='') {
    return '<label class="as-field"><span>'+title+'</span><input data-bind="'+bind+'" value="'+esc(value)+'" '+attrs+'></label>';
  }
  function choice(name, value, label, current, type='radio') {
    return '<label class="as-choice"><input type="'+type+'" name="'+name+'" data-bind="'+name+'" value="'+esc(value)+'"'+
      checked(type==='checkbox'?current.includes(value):current===value)+'><span>'+esc(label)+'</span></label>';
  }
  function topLine(title, kicker, lead) {
    return '<header class="as-intro"><div class="as-kicker">'+kicker+'</div><h1 class="as-title">'+title+'</h1><p class="as-lead">'+lead+'</p></header>';
  }
  const phaseNames = ['家庭档案',...groups.map(d=>d.name),'作息与健康','园内观察'];
  function profile(d) {
    return topLine('为孩子翻开这一页', '家庭档案', '可以使用昵称。请由监护人根据近两周真实发生的小事填写；孩子可以随时休息或停止。')+
      '<div class="as-panel"><div class="as-profile-grid"><div>'+
      inputField('孩子的称呼（选填）','name',d.name,'maxlength="20" placeholder="例如，小禾" autocomplete="off"')+
      selectField('孩子目前所在班级','grade',d.grade,['中班','大班','其他或混龄班'],null)+
      inputField('家庭记录日期','date',d.date,'type="date" max="'+localDay()+'" required')+
      selectField('开学后，我最想帮助孩子适应……','focus',d.focus,groups.map(g=>[g.id,g.name]),'暂时没有特别偏好')+'</div>'+
      '<div class="as-photo"><div id="as-photo-preview">'+avatar(d)+'</div><label class="as-file-btn">选一张孩子的照片<input type="file" accept="image/jpeg,image/png,image/webp" id="as-photo-file"></label><p>选填，仅在当前页面生成封面，关闭后清除。可使用名字印章。</p>'+
      '<button type="button" data-act="remove-photo" class="as-small-link"'+(d.photo?'':' hidden')+'>移除照片</button><span id="as-photo-status" role="status"></span></div></div></div>'+
      '<div class="as-panel as-consent"><h2>填写前的约定</h2><p>观察内容只用于生成本机的家庭手册。报告含孩子的私人信息，保存和转发由监护人决定。参与自愿，和入学录取无关。</p>'+
      '<label class="as-check"><input type="checkbox" data-bind="consent"'+checked(d.consent)+'><span>我是孩子的监护人，已了解上述用途，同意在这台设备填写。</span></label>'+
      '<label class="as-check"><input type="checkbox" data-bind="keep"'+checked(d.keep)+'><span>在此浏览器保存文字草稿，方便下次继续（选填，公用设备请留空）。</span></label></div>';
  }
  function avatar(d) {
    return d.photo && /^data:image\/jpeg;base64,/.test(d.photo)
      ? '<img class="as-avatar as-photo-img" src="'+d.photo.replace(/[^A-Za-z0-9+:;,/=]/g,'')+'" alt="监护人选择的孩子照片">'
      : '<span class="as-avatar as-stamp" aria-label="孩子的名字印章">'+esc(Array.from(d.name.trim()||'我')[0])+'</span>';
  }
  function familyPage(d,g) {
    return topLine(g.scene,'家庭观察　'+g.name,g.intro)+g.items.map((item,i)=>{
      const key=g.id+i;
      return '<fieldset class="as-panel"><legend>'+esc(item[0])+'</legend><p class="as-question">'+esc(item[1])+'</p><div class="as-options">'+
        levels.map(([v,l])=>choice('answer-'+key,v,l,d.answers[key])).join('')+'</div></fieldset>';
    }).join('')+'<p class="as-footnote">暂时没机会观察，就选“未观察”。当天的情绪、疲劳或一次失误都可以留待以后再看。</p>';
  }
  function healthPage(d) {
    return topLine('把日常节奏也记下来', '作息与健康 · 选填', '这些记录帮助家人决定接下来留意什么。如已有医疗机构的体检记录，可抄录最近一次数据。')+
      '<div class="as-panel"><h2>一家人的日常</h2>'+habits.map(([k,n,opts])=>selectField(n,'health-'+k,d.health[k],opts,'跳过此项')).join('')+'</div>'+
      '<fieldset class="as-panel"><legend>我想进一步了解的现象</legend><p>按实际情况多选。五感体验可在日常玩耍、用餐中观察，避免以强光、强声或刺激物试探反应。</p><div class="as-options as-health-opts">'+
      Object.entries(healthIssues).map(([k,[l]])=>choice('issues',k,l,d.issues,'checkbox')).join('')+'</div></fieldset>'+
      '<details class="as-panel as-record"'+(d.health.height||d.health.weight||d.health.exam?' open':'')+'><summary>抄录最近一次体检（选填）</summary><p>只填写报告上有日期的原始值，网页不推算近视度数、脊柱状态或肥胖等级。</p><div class="as-row">'+
      inputField('体检日期','health-exam',d.health.exam,'type="date" max="'+localDay()+'"')+
      inputField('身高（厘米）','health-height',d.health.height,'type="number" min="1" max="250" step="0.1" inputmode="decimal" placeholder="如 112.5"')+
      inputField('体重（千克）','health-weight',d.health.weight,'type="number" min="1" max="200" step="0.1" inputmode="decimal" placeholder="如 19.5"')+
      '</div></details>';
  }
  function teacherPage(d) {
    return topLine('把现场的一幕留下来','园内记录 · 可整页跳过','由带班老师在监护人同意后配合记录，或由家长按现场纸本转录。没有现场资料，直接生成家庭手册即可。')+
      '<div class="as-panel"><label class="as-check"><input type="checkbox" data-bind="teacher"'+checked(d.teacher)+'><span>添加本次园内游戏的观察记录</span></label><div id="as-stations"'+(d.teacher?'':' hidden')+'><p>每站邀请一次，先等待、再按需提示。使用孩子熟悉的表达和辅助工具。不要为了填满项目反复测试。</p>'+
      inputField('园内观察日期（选填，请按现场记录抄录）','teacherDate',d.teacherDate,'type="date" max="'+localDay()+'"')+
      groups.map(g=>'<details class="as-station" data-dim="'+g.id+'"><summary>'+esc(g.station[0])+'<small>'+esc(g.name)+'</small></summary><p>'+esc(g.station[1])+'</p><p class="as-hint">看什么 · '+esc(g.station[2])+'</p>'+
        selectField('这项任务的现场表现','obs-'+g.id,d.observations[g.id],levels.filter(x=>x[0]!=='unknown'),'未观察或儿童选择停止')+
        '<label class="as-field"><span>老师看到的动作或听到的原话（选填）</span><textarea data-bind="note-'+g.id+'" maxlength="120" placeholder="例如，听到提示后自己找到水杯。">'+esc(d.notes[g.id])+'</textarea></label></details>').join('')+
      '</div></div><div class="as-panel"><div class="as-kicker">备选专项</div><h2>强脑科技 · 头戴式专注任务</h2><p>经园方核实型号、适用年龄与有效性，由受训人员按设备说明操作。头带记录特定任务下的信号；睡眠、动作和佩戴都会影响读数。孩子可以拒绝或中止。本页只转录设备报告，不连接头环。使用厂商应用前，请另行了解其数据处理方式。</p>'+
      selectField('本次设备体验','eeg',d.eeg,['未开展','孩子拒绝或中止','信号无效','取得有效记录'],null)+
      '<div id="as-eeg-fields"'+(d.eeg==='取得有效记录'||d.eeg==='信号无效'?'':' hidden')+'><label class="as-check"><input type="checkbox" data-bind="eegConsent"'+checked(d.eegConsent)+'><span>监护人已单独同意该项体验，孩子自愿参加。</span></label><div id="as-eeg-value"'+(d.eeg==='取得有效记录'?'':' hidden')+'><div class="as-row">'+
      inputField('设备型号','eegModel',d.eegModel,'maxlength="45" placeholder="按设备或原报告抄录"')+
      inputField('任务名称','eegTask',d.eegTask,'maxlength="45" placeholder="按本次任务抄录"')+
      inputField('原指标名称','eegMetric',d.eegMetric,'maxlength="45" placeholder="按设备显示抄录"')+
      inputField('设备原值','eegValue',d.eegValue,'type="number" step="any" inputmode="decimal" placeholder="按设备显示抄录"')+
      inputField('原单位或量程','eegUnit',d.eegUnit,'maxlength="30" placeholder="照录原单位；无单位时注明"')+'</div></div>'+
      inputField('任务条件或无效原因','eegCondition',d.eegCondition,'maxlength="100" placeholder="例如，中途活动导致信号不稳"')+
      '</div></div>';
  }

  function previousPage(d) {
    const b = d.previous || {};
    const options = groups.flatMap(g=>g.items.map((item,i)=>[g.id+i,g.name+' · '+item[0]]));
    return '<details class="as-panel as-record"'+(b.item?' open':'')+'><summary>我带来了上次的手册，想对照一次</summary><p>可从纸本抄录一次家庭记录。请尽量用相同物品、指令和场地，比较同一件小事。</p>'+
      '<div class="as-row">'+inputField('上次记录日期','prior-date',b.date,'type="date" max="'+localDay()+'"')+
      selectField('上次观察的小事','prior-item',b.item,options,'跳过复访对照')+
      selectField('上次家庭观察结果','prior-level',b.level,levels,'请选择')+'</div>'+
      inputField('当时如何提示或提供帮助（选填）','prior-context',b.context,'maxlength="100" placeholder="例如，爸爸指一指图卡"')+
      '</details>';
  }
  function formPage() {
    const d = data;
    const step = d.step;
    document.body.classList.remove('as-report-open');
    const page = step===0 ? profile(d) : step<=6 ? familyPage(d,groups[step-1]) : step===7 ? healthPage(d) : teacherPage(d)+previousPage(d);
    const dim = groups[step-1]?.id || '';
    const segments = phaseNames.map((_,i)=>'<i aria-hidden="true" class="'+(i<step?'completed':i===step?'current':'')+'"></i>').join('');
    root().innerHTML = '<div class="as-shell as-form-shell" data-dim="'+dim+'"><div class="as-topline">' +action('home','返回封面','as-small-link')+
      '<span>填写进度　<b>'+(step+1)+' / '+phaseNames.length+'</b></span></div><div class="as-progress" role="progressbar" aria-label="填写进度" aria-valuemin="1" aria-valuemax="9" aria-valuenow="'+(step+1)+'" aria-valuetext="'+esc(phaseNames[step])+'">'+segments+'</div>'+
      page+'<p class="as-error" role="alert" aria-live="polite"></p><div class="as-nav">'+
      (step>0?action('previous','上一步'):action('home','稍后再填'))+
      action('next',step===8?'生成家庭手册':step===0?'开始家庭观察':'继续','as-primary')+'</div>'+
      '<div class="as-draft"><span>'+esc(draftNotice||(d.keep&&d.consent?'本机已启用文字草稿。':'仅在当前页面暂存。'))+'</span>'+action('clear','清除本次记录','as-small-link')+'</div></div>';
    toTop();
  }
  function validStep() {
    const d = data;
    if (d.step===0 && !d.consent) { error('请先阅读约定，并由监护人勾选同意后继续。','[data-bind="consent"]'); return false; }
    if (d.step>=1 && d.step<=6) {
      const g = groups[d.step-1];
      for (let i=0;i<g.items.length;i++) {
        const key = g.id+i;
        if (!levelText[d.answers[key]]) { error('请记录“'+g.items[i][0]+'”的情况。没有机会了解时，可选“未观察”。','[data-bind="answer-'+key+'"]'); return false; }
      }
    }
    if (d.step===7 && (d.health.height||d.health.weight) && !d.health.exam) { error('请补充原报告上的体检日期，或清空身高体重后继续。','[data-bind="health-exam"]'); return false; }
    const invalid = Array.from(root().querySelectorAll('input:invalid')).find(input=>!input.closest('[hidden]'));
    if (invalid) { error('请核对该项记录的日期、数字或单位。'); invalid.focus(); invalid.reportValidity(); return false; }
    if (d.step===8) {
      if (['取得有效记录','信号无效'].includes(d.eeg) && !d.eegConsent) { error('记录设备体验需由监护人单独同意并确认孩子自愿。也可以选择“未开展”。','[data-bind="eegConsent"]'); return false; }
      if (d.eeg==='取得有效记录') {
        const required = ['eegModel','eegTask','eegMetric','eegValue','eegUnit','eegCondition'];
        const missing = required.find(k=>!String(d[k]).trim());
        if (missing) { error('请按原报告补齐设备、任务、指标、值、单位及任务条件，资料不全时请选“未开展”。','[data-bind="'+missing+'"]'); return false; }
      }
      if (d.previous && (d.previous.date || d.previous.item || d.previous.level || d.previous.context)) {
        const key=['date','item','level'].find(k=>!d.previous[k]);
        if (key) { error('请填写上次日期、同一小事与当时结果，或清空对照栏后继续。','[data-bind="prior-'+key+'"]'); return false; }
        if (d.previous.date>=d.date) { error('上次观察日期需早于这次记录日期。','[data-bind="prior-date"]'); return false; }
      }
    }
    return true;
  }
  function makeSample() {
    const d = fresh();
    Object.assign(d, {name:'小禾', grade:'大班', focus:'focus', date:'2026-11-30', teacher:true, teacherDate:'2026-11-30'});
    const vals=[['own','own'],['hint','own'],['own','hint'],['own','own'],['hint','help'],['own','unknown']];
    groups.forEach((g,n)=>g.items.forEach((_,i)=>{d.answers[g.id+i]=vals[n][i];}));
    d.observations.focus='hint'; d.notes.focus='先拿起了布。老师指向杯子后，小禾把布放到了杯子旁边。';
    d.observations.social='own'; d.notes.social='搭桥时对同伴说：“这块给你，下一块我来。”';
    d.health.sleep=habits[0][2][0]; d.health.outdoor=habits[1][2][1]; d.health.food=habits[2][2][0];
    return d;
  }
  function getRows(d) {
    const rows = [];
    for (const g of groups) {
      g.items.forEach((item,i)=>rows.push({id:g.id+i,g,item,level:d.answers[g.id+i]||'unknown',source:'家庭',title:item[0],action:item[2],look:item[3]}));
      const observed = d.teacher && d.observations[g.id];
      if (observed && observed!=='unknown') {
        rows.push({id:g.id+'-school',g,item:null,level:observed,source:'园内',title:g.station[0],action:g.station[1],look:g.station[2].replace(/[。；]$/,'')});
      }
    }
    return rows;
  }
  function chooseRows(d,rows) {
    const rank = {help:2,hint:1,own:0,unknown:-1};
    const known = rows.filter(r=>r.level!=='unknown');
    const support = known.filter(r=>rank[r.level]>0).sort((a,b)=>
      Number(b.g.id===d.focus)-Number(a.g.id===d.focus) || rank[b.level]-rank[a.level] || Number(b.source==='家庭')-Number(a.source==='家庭'));
    if (support.length) {
      const first=support[0];
      const second=support.find(r=>r.g.id!==first.g.id) || support.find(r=>r.source===first.source && r.id!==first.id);
      return {mode:'support',picks:second?[first,second]:[first]};
    }
    const weakCoverage = rows.filter(r=>r.source==='家庭'&&r.level==='unknown');
    const list = weakCoverage.length ? weakCoverage : known;
    const first = list.find(r=>r.g.id===d.focus)||list[0];
    return {mode:weakCoverage.length?'observe':'extend',picks:first?[first]:[]};
  }
  function badge(level) {
    return '<span class="as-tag as-'+esc(level)+'">'+esc(levelText[level]||levelText.unknown)+'</span>';
  }
  function focusText(d) { const g=groups.find(g=>g.id===d.focus); return g?g.name:'按本次观察选择'; }
  function pic(asset) {
    const src = window.houdeAssets?.[asset] || (asset==='story'?'assets/story.webp':'assets/motion.webp');
    return '<img src="'+esc(src)+'" alt="'+(asset==='story'?'共读情境示意图':'户外动作情境示意图')+'">';
  }
  function overview(d) {
    return '<section class="as-section"><h2>六个维度的观察图</h2><p class="as-explain">每张色卡上方的两项来自近两周的家庭观察，下方记录园内的一次游戏。读一读孩子当时用了哪些帮助。</p><div class="as-matrix">'+
      groups.map(g=>{
        const station=d.teacher && d.observations[g.id] || 'unknown';
        return '<article class="as-dimension" data-dim="'+g.id+'"><h3>'+esc(g.name)+'</h3>'+
          g.items.map((item,i)=>'<div class="as-mark"><span>'+esc(item[0])+'</span>'+badge(d.answers[g.id+i]||'unknown')+'</div>').join('')+
          '<div class="as-school-mark"><span>园内 · '+esc(g.station[0])+'</span>'+badge(station)+'</div></article>';
      }).join('')+'</div></section>';
  }
  function healthReport(d) {
    const lines=habits.filter(([k])=>d.health[k]).map(([k,title,opts,tip])=>'<li><strong>'+esc(title)+'</strong>　'+esc(d.health[k])+
      (d.health[k]===opts[1]?'。'+esc(tip):d.health[k]===opts[2]?'。可在下周先记一个典型日。':'。继续留意哪些家庭安排有帮助。')+'</li>');
    d.issues.forEach(k=>{if(healthIssues[k]) lines.push('<li><strong>'+esc(healthIssues[k][0])+'</strong>　'+esc(healthIssues[k][1])+'</li>');});
    if (d.health.height||d.health.weight) lines.push('<li><strong>体检原记录</strong>　'+esc(d.health.exam)+'　'+(d.health.height?'身高 '+esc(d.health.height)+' 厘米　':'')+(d.health.weight?'体重 '+esc(d.health.weight)+' 千克':'')+'。来源为监护人抄录的体检资料。</li>');
    return '<h3>作息、感官与生长记录</h3>'+(lines.length?'<ul class="as-facts">'+lines.join('')+'</ul>':'<p>本次未补充健康与作息资料。以后可带有日期的体检单与老师或儿保人员讨论。</p>');
  }
  function equipmentReport(d) {
    let line='本次'+esc(d.eeg)+'。';
    if (d.eeg==='取得有效记录') line='已由监护人确认单独同意。设备 '+esc(d.eegModel)+'，任务“'+esc(d.eegTask)+'”，原指标“'+esc(d.eegMetric)+'”为 '+esc(d.eegValue)+'（'+esc(d.eegUnit)+'）。任务条件：'+esc(d.eegCondition)+'。仅解释这次任务中的设备输出。';
    if (d.eeg==='信号无效') line+='本次不展示指标。'+(d.eegCondition?'记录原因：'+esc(d.eegCondition)+'。':'');
    if (d.eeg==='孩子拒绝或中止') line+='尊重孩子意愿，另日可用喜欢的日常任务观察。';
    return '<p class="as-eeg-note"><strong>强脑科技备选观察</strong>　'+line+' 设备记录与日常行为分开呈现。</p>';
  }
  function reportHTML(d,isSample) {
    const rows=getRows(d);
    const {mode,picks}=chooseRows(d,rows);
    const strong=rows.find(r=>r.level==='own' && r.g.id===d.focus)||rows.find(r=>r.level==='own');
    const first=picks[0];
    const skills=rows.filter(r=>r.source==='家庭'&&r.level!=='unknown').length;
    const stations=rows.filter(r=>r.source==='园内').length;
    const name=d.name.trim()||'小朋友';
    const basis=mode==='support'?'从需要提示的小事开始':mode==='observe'?'先创造一次观察机会':'换一个场景，看看会怎样';
    const sub=strong?'在本次'+strong.source+'观察里，'+esc(name)+'自己完成了“'+esc(strong.title)+'”。':skills||stations?'这次记录里，成人的陪伴或提示帮助孩子参与。':(d.teacher&&Object.values(d.notes).some(n=>n.trim())?'老师留下了文字观察，见家园记录页。还可以再记录一次家庭小事。':'目前勾选的家庭和园内项目均未观察，可以先选一个熟悉的小情境。');
    const practice = picks.map(r=>'<article class="as-practice" data-dim="'+r.g.id+'"><div class="as-kicker">'+esc(r.g.name)+' · '+r.source+'</div><h3>'+esc(r.title)+'</h3><p class="as-basis">记录为“'+esc(levelText[r.level])+'”</p><p>'+esc(r.action)+'</p><p class="as-look"><strong>留意</strong>　'+esc(r.look)+'。</p></article>').join('');
    const teacherNotes = d.teacher ? groups.filter(g=>d.notes[g.id]?.trim()).map(g=>'<li><strong>'+esc(g.station[0])+'</strong>　'+esc(d.notes[g.id])+'</li>') : [];
    const prior=d.previous;
    let compare='';
    if (prior?.date&&prior?.item&&prior?.level) {
      const current=rows.find(r=>r.id===prior.item);
      if(current) compare='<aside class="as-compare"><h3>与上次同一件事对照</h3><p>'+esc(current.title)+'　'+esc(prior.date)+'：'+esc(levelText[prior.level])+'；'+esc(d.date)+'：'+esc(levelText[current.level])+'。</p>'+(prior.context?'<p>上次当时的帮助：'+esc(prior.context)+'</p>':'')+'<p>请同时比较环境、材料和提示方式，讨论孩子这次用到了什么办法。</p></aside>';
    }
    const photoDesc = isSample?'虚构儿童 · 形象示意':d.photo?'家庭自选照片':'专属名字印章';
    const portrait = isSample ? '<img class="as-avatar as-sample-face" src="'+esc(window.houdeAssets?.portrait||'assets/portrait.webp')+'" alt="虚构样本儿童的形象示意">' : avatar(d);
    return '<div class="as-shell as-report-shell"><div class="as-topline as-noprint">'+action('home','返回封面','as-small-link')+'<span>'+(isSample?'虚构案例示例':'本机生成的家庭手册')+'</span></div><div class="as-report">'+
      '<div class="as-sheet"><div class="as-paper-brand"><img src="'+esc(window.houdeAssets?.logo||'assets/logo.png')+'" alt=""><span>赣州经开区厚德外国语学校</span></div><header class="as-hero"><div><div class="as-kicker">'+(isSample?'虚构案例 · 手册样本':'厚德外国语学校 · 家庭手册')+'</div><h1 class="as-title">'+esc(name)+'的<br>入学准备手册</h1><p>'+esc(d.grade)+'　/　家庭记录日 '+esc(d.date)+'</p><p class="as-hero-small">家庭已观察 '+skills+' / 12 项　·　园内已分项记录 '+stations+' / 6 站</p></div><div class="as-cover-portrait">'+portrait+'<span>'+photoDesc+'</span></div></header>'+
      '<div class="as-summary"><h2>孩子已经能做到什么？</h2><p>'+sub+' '+(first?'接下来可以一起试试“'+esc(first.title)+'”。':'')+'</p><span>家长关注方向　'+esc(focusText(d))+'</span></div>'+overview(d)+'</div>'+
      '<div class="as-sheet"><section class="as-section"><div class="as-report-image">'+pic('story')+'<span>亲子共读情境示意图</span></div><div class="as-kicker">这个星期，在家这样做</div><h2>'+basis+'</h2><p class="as-explain">从下面选一件，每次约五分钟。孩子投入时可以延续，疲惫时就停下来。</p><div class="as-practices">'+practice+'</div></section>'+
      '<section class="as-section as-notes"><h2>家园记录页</h2><h3>老师在现场看到</h3>'+(d.teacher?'<p class="as-provenance">园内现场观察 · '+esc(d.teacherDate||'日期未注明')+'</p>':'')+(teacherNotes.length?'<ul class="as-facts">'+teacherNotes.join('')+'</ul>':'<p>'+(stations?'老师已勾选现场观察，未补充原话。':'此次未附老师的现场原话或动作记录。')+'</p>')+
      healthReport(d)+equipmentReport(d)+'</section></div>'+
      '<div class="as-sheet"><section class="as-section"><div class="as-report-image">'+pic('motion')+'<span>户外游戏情境示意图</span></div><div class="as-kicker">开学前的家庭行动单</div><h2>半年里，怎样跟进？</h2><p class="as-explain">从今天起算，在家庭日历里安排；距离开学较近时，可和老师一起选取当前最需要的阶段。</p><div class="as-plan-grid">'+termNames.map((t,i)=>{
        const r=picks[i===2||i===3 ? Math.min(1,picks.length-1):0];
        return '<article class="as-plan"><span>第 '+(i+1)+' 个月</span><h3>'+t+'</h3><p><strong>本月小事　</strong>'+esc(r?.title||'熟悉的日常活动')+'</p><p>'+esc(termNotes[i][0])+'</p><p class="as-look">'+esc(i===0||i===5?'本次留意：'+(r?.look||'出现的动作与支持')+'。':termNotes[i][1])+'</p></article>';
      }).join('')+'</div></section>'+compare+
      '<section class="as-section as-end"><h2>带着一个问题，再见一次</h2><p>这周我看见孩子做了什么？　____________________</p><p>当时哪种帮助最有用？　　　____________________</p><p>约六个月后带上这份手册，在相似条件下重复同一件事。重新填写时，可在“园内记录”页对照首测结果。想了解校园生活，也可自愿通过本班老师转达纸本意向。</p>'+
      '<p class="as-footnote">本手册由本地规则按所填记录匹配，仅供教育观察与家庭讨论。没有年龄常模或智商分数；持续影响生活的视听、动作、情绪或其他担忧，请咨询相应专业人员。</p></section></div></div>'+
      '<div class="as-report-controls as-noprint">'+action('print','打印 / 存为 PDF','as-primary')+(isSample?action('begin','填写我家的手册'):action('edit','返回修改记录'))+action('contact','写一份给带班老师的意向')+'</div><div id="as-contact" class="as-noprint"></div>'+
      (!isSample?'<div class="as-draft as-noprint"><span>'+esc(d.keep?'此设备已启用文字草稿。':'本次内容仅在当前页面。')+'</span>'+action('clear','清除本次记录','as-small-link')+'</div>':'')+'</div>';
  }
  function showReport(isSample=false) {
    sample=isSample;
    showScreen(); document.body.classList.add('as-report-open');
    root().innerHTML=reportHTML(isSample?makeSample():data,isSample); toTop();
  }
  function showContact() {
    const el=document.getElementById('as-contact');
    el.innerHTML='<div class="as-panel"><h2>请带班老师帮忙转达</h2><p>选择想了解的服务，可复制下方文字发给本班老师，也可抄在纸本交回。是否转交、是否留下联系方式，由家长决定。</p>'+
      '<label class="as-field"><span>我想了解</span><select id="as-intent"><option>报告解读</option><option>六个月复访</option><option>认识小学老师 / 校园开放日</option></select></label>'+
      '<label class="as-field"><span>给带班老师的话</span><textarea id="as-message" maxlength="450"></textarea></label>'+action('copy','复制文字')+'<p id="as-copy-status" class="as-footnote" role="status">网页只生成文字。请自行发给老师并等待校方确认时间。</p></div>';
    updateMessage(); el.scrollIntoView({block:'nearest',behavior:'smooth'});
  }
  function updateMessage() {
    const el=document.getElementById('as-message');
    const intent=document.getElementById('as-intent');
    if(el&&intent) el.value='老师您好，我想了解“'+intent.value+'”。如园校有合适的安排，请通过我们原有的家园联系渠道告知我，谢谢。';
  }
  async function copyMessage() {
    const el=document.getElementById('as-message');
    if(!el) return;
    let ok=false;
    if(navigator.clipboard?.writeText) { try {await navigator.clipboard.writeText(el.value); ok=true;} catch {} }
    if(!ok) { el.focus(); el.select(); try {ok=document.execCommand('copy');} catch {} }
    document.getElementById('as-copy-status').textContent=ok?'已复制。请打开与带班老师的聊天窗口，自行粘贴发送。':'文字已选中，请使用手机的“复制”，或直接抄写到纸本。';
  }

  function noticePhoto(msg) {
    const feedback=document.getElementById('as-photo-status');
    if(feedback) feedback.textContent=msg;
  }
  function displayPhoto() {
    const area=document.getElementById('as-photo-preview');
    if(area) area.innerHTML=avatar(data);
    const remover=root().querySelector('[data-act="remove-photo"]');
    if(remover) remover.hidden=!data.photo;
  }
  async function readPhoto(file) {
    const ticket=++photoTicket;
    if(!file) return;
    if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>12*1024*1024) {
      noticePhoto('请选择 12 MB 以内的 JPG、PNG 或 WebP 图片。');
      return;
    }
    const url=URL.createObjectURL(file);
    try {
      const img=new Image();
      await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=url;});
      if(ticket!==photoTicket||!data) return;
      const scale=Math.min(1,640/Math.max(img.width,img.height));
      const canvas=document.createElement('canvas');
      canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
      const ctx=canvas.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
      data.photo=canvas.toDataURL('image/jpeg',.84);
      displayPhoto();noticePhoto('已放入本次封面，仅保留在当前页面。');
    } catch { noticePhoto('此图片暂时无法读取，可换一张或使用名字印章。'); }
    finally {URL.revokeObjectURL(url);}
  }
  function reflect(input) {
    const key=input.dataset.bind;
    if(!data||!key||sample) return;
    const val=input.type==='checkbox'?input.checked:input.value;
    if(key.startsWith('answer-')) data.answers[key.slice(7)]=val;
    else if(key.startsWith('health-')) data.health[key.slice(7)]=val;
    else if(key.startsWith('obs-')) data.observations[key.slice(4)]=val;
    else if(key.startsWith('note-')) data.notes[key.slice(5)]=val;
    else if(key.startsWith('prior-')) {data.previous ||= {};data.previous[key.slice(6)]=val;}
    else if(key==='issues') data.issues=[...root().querySelectorAll('[data-bind="issues"]:checked')].map(el=>el.value);
    else data[key]=val;
    if(key==='name'&&!data.photo) displayPhoto();
    if(key==='teacher') document.getElementById('as-stations').hidden=!val;
    if(key==='eeg') {
      const hasSignal=val==='取得有效记录';
      document.getElementById('as-eeg-fields').hidden=!hasSignal&&val!=='信号无效';
      document.getElementById('as-eeg-value').hidden=!hasSignal;
      if(!hasSignal) {
        for(const k of ['eegModel','eegTask','eegMetric','eegValue','eegUnit']) {data[k]='';root().querySelector('[data-bind="'+k+'"]').value='';}
      }
      if(val==='未开展'||val==='孩子拒绝或中止') {
        data.eegConsent=false;data.eegCondition='';
        root().querySelector('[data-bind="eegConsent"]').checked=false;
        root().querySelector('[data-bind="eegCondition"]').value='';
      }
    }
    persist();
    const draftText=root().querySelector('.as-draft span');
    if(draftText) draftText.textContent=draftNotice||(data.keep&&data.consent?'本机已启用文字草稿。':'仅在当前页面暂存。');
    const out=root().querySelector('.as-error'); if(out) out.textContent='';
  }
  function init() {
    const el=root(); if(!el||el.dataset.wired) return;
    el.dataset.wired='1';
    el.addEventListener('input',ev=>{if(ev.target.matches('input[type=text],input:not([type]),input[type=date],input[type=number],textarea')) reflect(ev.target);});
    el.addEventListener('change',ev=>{
      if(ev.target.id==='as-photo-file') readPhoto(ev.target.files[0]);
      else if(ev.target.id==='as-intent') updateMessage();
      else if(ev.target.dataset.bind) reflect(ev.target);
    });
    el.addEventListener('click',ev=>{
      const button=ev.target.closest('button[data-act]');if(!button)return;
      const act=button.dataset.act;
      if(act==='home'){home();return;}
      if(act==='begin'){window.startAssessment();return;}
      if(act==='print'){window.print();return;}
      if(act==='contact'){showContact();return;}
      if(act==='copy'){copyMessage();return;}
      if(sample||!data) return;
      if(act==='clear'){
        if(!window.confirm('清除这次填写的内容、照片，以及本机文字草稿？请先打印或保存需要的报告。'))return;
        photoTicket++;try{localStorage.removeItem(storageKey);}catch{} data=null;draftNotice='';root().replaceChildren();home();return;
      }
      if(act==='remove-photo'){
        photoTicket++;data.photo='';const file=document.getElementById('as-photo-file');if(file)file.value='';
        displayPhoto();noticePhoto('已恢复名字印章。');return;
      }
      if(act==='edit'){data.step=0;persist();formPage();return;}
      if(act==='previous'){data.step=Math.max(0,data.step-1);persist();formPage();return;}
      if(act==='next'&&validStep()){
        if(data.step===8){
          if(!data.teacher){data.observations={};data.notes={};data.teacherDate='';}
          persist();showReport();
        } else {data.step++;persist();formPage();}
      }
    });
  }
  window.startAssessment=function() {
    init();sample=false;
    data ||= loadDraft()||fresh();
    showScreen();formPage();
  };
  window.openSampleReport=function() {init();showReport(true);};
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
