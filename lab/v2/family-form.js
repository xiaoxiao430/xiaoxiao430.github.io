// Parent-reported observations are entered before the teacher station activities.
const FAMILY_ROUTINES = [
  ['hab_sleep', '平时怎么开始洗漱、穿衣？', [['会自己开始',94],['提醒一句就开始',76],['常需要大人一步步带着做',54]]],
  ['hab_tidy', '玩具或绘本最后怎样归位？', [['会主动整理',94],['提醒后能收拾大部分',75],['通常和大人一起整理',52]]],
  ['fam_accompany', '一天有多少时间放下屏幕、一起玩？', [['约 20 分钟或更多',94],['约 10–15 分钟',76],['最近比较少',56]]],
  ['fam_rule', '家里几位大人对日常规则的做法怎样？', [['大多一致',94],['有时各有做法',74],['希望一起商量做法',54]]]
];

const HOME_HEALTH_DETAILS = [
  ['vision','在家阅读或画画时，用眼情况怎样？',['能舒适地看书或画画','近距离活动后偶尔揉眼','常眯眼或把书凑近']],
  ['posture','阅读或画画时的坐姿',['会自主调整坐姿','提醒后会调整坐姿','常把身体靠在桌面上']],
  ['weight','日常饮食多样性',['经常吃到多种食物','愿意尝试少量新食物','近期主要吃几种熟悉食物']],
  ['sleep','平时晚上入睡时间',['21:00前','21:00-21:30','21:30-22:00','22:00以后','每天时间不同']]
];

function familyRoutinesForm(){
  const selects = FAMILY_ROUTINES.map(([key, label, choices]) => `
    <div class="field"><label class="label" for="home-${key}">${label}</label>
    <select class="input" id="home-${key}" onchange="MEM_STATE.ans.${key}=this.value===''?null:Number(this.value)">
      <option value="">暂不填写</option>
      ${choices.map(([text,value]) => `<option value="${value}"${MEM_STATE.ans[key]===value?' selected':''}>${text}</option>`).join('')}
    </select></div>`).join('');
  return `<section class="panel" aria-labelledby="routines-title">
    <h2 class="panel-h" id="routines-title">${sectionIcon('family')} 家里的四个日常</h2>
    <p class="panel-s">家长可以在测评前选填。一起玩耍的时间和家里大人的做法只作沟通参考。</p>
    ${selects}
    <details><summary>补充用眼、坐姿、饮食和入睡时间</summary>
      ${HOME_HEALTH_DETAILS.map(([key,label,options]) => `<div class="field">
        <label class="label" for="home-${key}">${label}</label><select class="input" id="home-${key}" onchange="MEM_STATE.ans.${key}=this.value">
        <option value="">暂不填写</option>${options.map(value => `<option${MEM_STATE.ans[key]===value?' selected':''}>${value}</option>`).join('')}
        </select></div>`).join('')}
    </details></section>`;
}
