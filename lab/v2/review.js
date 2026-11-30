// Invalidate the teacher's sign-off after changing any report evidence or comment.
function reviewBasis(){
  const { child, ans, brainco, snapshot, edits, teacherStations } = MEM_STATE;
  function sorted(value){
    if(Array.isArray(value)) return value.map(sorted);
    if(value && typeof value === 'object'){
      return Object.fromEntries(Object.keys(value).sort()
        .filter(key => value[key] != null && value[key] !== '')
        .map(key => [key, sorted(value[key])]));
    }
    return value;
  }
  const content = JSON.stringify(sorted({child,ans,brainco:child.enableBrainCo?brainco:null,
    snapshot:snapshot || {},edits:edits || {},teacherStations:teacherStations || {}}));
  let hash = 2166136261;
  for(let i=0; i<content.length; i++) hash = Math.imul(hash ^ content.charCodeAt(i), 16777619);
  return (hash >>> 0).toString(16).padStart(8,'0');
}

function reviewFooter(){
  if(stateBeforeDemo) return '';
  const review = MEM_STATE.teacherReview;
  const signed = review?.basis === reviewBasis();
  const date = signed ? new Date(review.date) : null;
  const valid = signed && review.name && Number.isFinite(date.valueOf());
  return `<section class="review-block" aria-label="教师复核">
    <h3>${sectionIcon('report')} 教师复核</h3>
    <p>${valid ? `已复核 · ${esc(review.name)} · ${esc(date.toLocaleDateString('zh-CN'))}` :
        review ? '记录已更新，待老师重新核对。' : '待老师核对现场记录和家庭建议。'}</p>
    ${valid ? '' : `<div class="review-fields no-print">
      <label for="reviewer">复核老师</label>
      <input id="reviewer" class="input" maxlength="40" placeholder="老师姓名或署名" value="${esc(review?.name || '')}">
      <button class="pill-btn" onclick="signReview()">确认已复核</button>
    </div>`}
  </section>`;
}

function signReview(){
  const reviewer = document.getElementById('reviewer');
  const name = reviewer.value.trim();
  if(!name){reviewer.focus(); toast('请填写复核老师的署名'); return;}
  if(MEM_STATE.editing) toggleEdit();
  MEM_STATE.teacherReview = {name,date:new Date().toISOString(),basis:reviewBasis()};
  render();
  toast('教师复核已记录');
}
