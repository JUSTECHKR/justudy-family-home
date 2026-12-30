const byId=id=>document.getElementById(id);
const details=byId('detail-dialog'),device=byId('device-dialog');
const closeDialog=d=>{if(d.open)d.close()};
for(const [id,d] of [['dialog-close',details],['device-close',device],['device-ok',device]])byId(id).addEventListener('click',()=>closeDialog(d));
for(const id of ['device-nav'])byId(id).addEventListener('click',()=>device.showModal());
for(const d of [details,device])d.addEventListener('click',e=>{if(e.target===d)closeDialog(d)});
const create=(tag,className,text)=>{const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el};
function showService(service){
  byId('dialog-brand').textContent=service.brand;
  byId('dialog-title').textContent=service.name;
  byId('dialog-desc').textContent=service.detail;
  byId('dialog-features').replaceChildren(...service.features.map(x=>create('li','',x)));
  byId('dialog-state').textContent=service.id==='justalk'?'기존 저스톡은 사설망에서 이용할 수 있어요. 외부 접속은 준비 중이에요.':'가족 계정 연결을 준비하고 있어요.';
  const actions=byId('dialog-actions');actions.replaceChildren();
  const c=create('button','secondary-button','닫기');c.addEventListener('click',()=>details.close());actions.append(c);details.showModal();
}
async function load(){
  const grid=byId('service-grid');
  try{
    const data={"services":[{"id":"justalk","name":"저스톡","brand":"JusTalk","number":"01","mark":"JT","color":"talk","description":"가족과 편하게 대화하고 필요한 내용을 함께 나누세요.","detail":"메시지, 가족 모임, 사진과 파일을 한곳에서 나눌 수 있습니다.","features":["가족 대화","사진과 파일 보내기","저스틴에게 질문하기"],"state":"기존 서버 확인","access":"existing"},{"id":"justin","name":"저스틴","brand":"JUSTIN","number":"02","mark":"J","color":"justin","description":"궁금한 일, 문서, 일정과 생활 업무를 도와주는 AI입니다.","detail":"요청에 맞춰 사용할 수 있는 로컬 AI 및 승인된 API 서비스를 배분합니다.","features":["질문과 자료 정리","문서·일정 지원","필요한 AI 서비스 연결"],"state":"인증·중계 연결 대기","access":"pending"}]};
    grid.replaceChildren(...data.services.filter(s=>['justalk','justin'].includes(s.id)).map(s=>{
      const button=create('button','service-card');button.type='button';button.setAttribute('aria-label',s.name+' 서비스 안내');const icon=create('span','symbol '+s.color);
      icon.innerHTML='<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+icons[s.id]+'</svg>';
      button.append(icon,create('span','state',s.id==='justalk'?'사설망 전용':'준비 중'),create('strong','',s.name),create('span','summary',summaries[s.id]),create('span','go','↗'));button.addEventListener('click',()=>showService(s));return button;
    }));
  }catch{grid.replaceChildren(create('p','notice','서비스 목록을 불러오지 못했습니다. 페이지를 새로 고쳐 주세요.'));}
}
const icons={
 justalk:'<path d="M21 11.5a9 8.5 0 0 1-12.5 7.8L3 21l1.6-5A9 8.5 0 1 1 21 11.5Z"/><path d="M8 12h.1m3.9 0h.1m3.9 0h.1"/>',
 justin:'<path d="m10 4 2.3 7L19 13l-6.7 2L10 22l-2.3-7L1 13l6.7-2zM19 2v6m-3-3h6"/>',
};
const summaries={justalk:'가족과 대화하고 사진 나누기',justin:'AI 질문과 자료 정리'};
byId('talk-now').onclick=()=>byId('services').scrollIntoView();
const guide=byId('guide');
byId('help').onclick=byId('device-cta').onclick=()=>guide.showModal();
byId('guide-close').onclick=()=>guide.close();
byId('guide-device').onclick=()=>{guide.close();device.showModal()};
function dateLabel(){
  byId('today').textContent=new Intl.DateTimeFormat('ko-KR',{month:'long',day:'numeric',weekday:'long'}).format(new Date());
}
dateLabel();
document.addEventListener('visibilitychange',dateLabel);
load();
