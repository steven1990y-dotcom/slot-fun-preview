const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const P={home:'4003:955',chain:'4212:33611',game:'4012:2117',ready:'4015:4099',race:'4012:2913',rules:'4012:3466',invite:'4016:5736',rank:'4169:29529',profile:'4149:26532',settings:'4149:27179',wallet:'4149:27247',tokens:'4015:3940',edit:'4012:3773',referral:'4012:3636',levels:'4066:19511',frames:'4140:24934',frameSelect:'4149:25262',frameOff:'4149:25364',levelup:'4066:19851',send:'4149:28796',address:'4169:28958',addressValid:'4169:29082',addressError:'4169:29121',amount:'4169:29159',confirm:'4169:29194',buy:'4212:33448',buyAsset:'4212:33473',export:'4149:28246',auto:'4149:27515',autoActive:'4149:27594',share:'4149:28001',inviteReward:'4149:28031',claim:'4149:28144',claimed:'4149:28229',daily:'4262:35834',player:'4262:35673',terms:'4212:34233',welcome:'4212:34427',install:'4149:27718',region:'4194:31810',bonus:'4212:34490',bonusSelect:'4261:34791',bonusActive:'4261:34888',bonusBuy:'4261:35052',how:'4104:20218',faq:'4212:32759',tos:'4212:32595',privacy:'4212:32956',support:'4212:33027',inviteEmpty:'4262:36131',profileEmpty:'4262:36324',playerEmpty:'4262:36480',framesEmpty:'4262:36549',tokensEmpty:'4262:36642'};
const state={logged:false,name:'Seamon',token:'SOL',page:'home',modal:null,bet:.02,bonus:null,favorite:false,music:true,race:'charge',rounds:30,auto:false,amount:'',address:'',claimed:false,filter:'Games',favorites:new Set(),recent:[],game:null,betNetwork:'Solana',betToken:'SOL',period:'Daily',equippedFrame:1,lang:'en'};
let screens,geometry,games,scale=1,toastTimer,focusedBeforeModal;
const text=e=>e.textContent.replace(/\s+/g,' ').trim();const exact=(r,t)=>$$('p,button,a',r).filter(e=>text(e)===t||text(e)===uiCopy(t));const node=(r,id)=>r.querySelector(`[data-node-id="${id}"]`);
function toast(t){clearTimeout(toastTimer);$('#toast').textContent=uiCopy(t);$('#toast').classList.add('show');toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2800)}
function bounds(el){let nodes=getComputedStyle(el).display==='contents'?$$('*',el).filter(x=>getComputedStyle(x).display!=='contents'): [el];let rs=nodes.map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height);if(!rs.length)return null;return {x:Math.min(...rs.map(r=>r.x)),y:Math.min(...rs.map(r=>r.y)),w:Math.max(...rs.map(r=>r.right))-Math.min(...rs.map(r=>r.x)),h:Math.max(...rs.map(r=>r.bottom))-Math.min(...rs.map(r=>r.y))};}
function hot(r,x,y,w,h,fn,label){let b=document.createElement('button');b.className='hit';b.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;b.setAttribute('aria-label',label||'Open');b.onclick=e=>{e.stopPropagation();fn(e)};r.append(b);return b;}
function bind(r,t,fn){for(let e of exact(r,t)){let target=e;for(let p=e.parentElement;p&&p!==r;p=p.parentElement){let z=bounds(p);if(z&&z.h/scale<=80&&z.w/scale<=360&&$$('p',p).length<=1)target=p;else break;}let b=bounds(target),base=r.getBoundingClientRect();if(b)hot(r,(b.x-base.x)/scale-3,(b.y-base.y)/scale-5,Math.max(28,b.w/scale+6),Math.max(32,b.h/scale+10),fn,t);}}
function field(r,placeholder,value,{x,y,w,h=44,type='text',change}={}){let i=document.createElement('input');i.className='field-live';i.placeholder=placeholder;i.value=value||'';i.type=type;i.setAttribute('aria-label',placeholder);i.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;if(type==='number')i.inputMode='decimal';i.oninput=()=>change?.(i.value,i);r.append(i);return i;}
function sourceBounds(id,n){let g=geometry[id]?.[n];return g?{x:+g.x,y:+g.y,w:+g.width,h:+g.height}:null;}
function hideFrameNav(r){for(const p of exact(r,'GAMES')){let parent=p.parentElement;while(parent&&parent!==r){if(['INVITE','Rankings','REWARDS'].every(t=>exact(parent,t).length)){parent.remove();break;}parent=parent.parentElement;}}}
function frame(key,host,modal=false){const id=['frameSelect','frameOff'].includes(key)?P.frames:(P[key]||key),data=screens[id];if(!data)throw new Error('Missing screen '+key);host.innerHTML='';let wrap=document.createElement('div');wrap.className='frame-viewport';wrap.innerHTML=data.html;let r=wrap.firstElementChild;r.classList.add('scene');r.style.height=data.height+'px';r.style.width='375px';r.dataset.screen=key;let start=44;
if(modal){let candidates=$$('div',r).filter(e=>e.style.backgroundColor==='rgb(18, 19, 22)'&&parseFloat(e.style.width)===375&&parseFloat(e.style.height)>48).map(e=>parseFloat(e.style.top)).filter(Number.isFinite);start=candidates.length?Math.min(...candidates):44;if(['levelup','daily'].includes(key))start=210;}
r.style.transform=`translateY(-${start}px)`;r.style.zoom=scale;wrap.style.height=((data.height-start-34)*scale)+'px';host.append(wrap);hideFrameNav(r);r.dataset.crop=start;host.dataset.key=key;
// Remove synthetic device chrome and keep native browser safe areas.
for(const e of $$('[data-name*="Statusbar"],[data-name*="Home Indicator"],[data-name*="Status Bar"]',r))e.remove();
for(const e of $$('div',r)){if(parseFloat(e.style.height)===34&&(e.style.bottom==='0px'||parseFloat(e.style.top)>=data.height-34))e.remove();}
wireCommon(r,key);return r;}
function render(key='home',replace=false){if(key==='catalog')key='home';closeModal();state.page=key;document.body.classList.toggle('game-open',key==='game');$('#page').innerHTML='';$('#page').style.paddingBottom='';$('#nav').hidden=['game','levels','frames','frameSelect','frameOff','framesEmpty','how','faq','tos','privacy','support'].includes(key);let r=frame(key,$('#page'));wirePage(r,key);renderNav();localizeUI($('#app'));window.scrollTo(0,0);if(!replace)history.pushState({page:key},'',`#${key}`);}
function openModal(key){if(key==='levelup'){openLevelUp();return;}if(!state.modal)focusedBeforeModal=document.activeElement;state.modal=key;$('#scrim').hidden=false;$('#modal').hidden=false;document.body.style.overflow='hidden';let r=frame(key,$('#modal'),true);wireModal(r,key);addClose();localizeUI($('#modal'));$('#modal').scrollTop=0;requestAnimationFrame(()=>$('#modal .close-live')?.focus({preventScroll:true}));}
function addClose(){let b=document.createElement('button');b.className='close-live';b.setAttribute('aria-label','Close dialog');b.onclick=closeModal;$('#modal').append(b);$('#modal').onscroll=()=>b.style.transform=`translateY(${$('#modal').scrollTop}px)`;}
function closeModal(){if(!$('#modal'))return;$('#modal').hidden=true;$('#scrim').hidden=true;$('#modal').innerHTML='';state.modal=null;$('#modal').classList.remove('celebration-host');document.body.style.overflow='';focusedBeforeModal?.focus?.({preventScroll:true});}
function nativeSheet(title,body,after){state.modal='custom';$('#scrim').hidden=false;$('#modal').hidden=false;document.body.style.overflow='hidden';$('#modal').innerHTML=`<h2 class="sheet-heading">${title}</h2>${body}`;addClose();after?.($('#modal'));localizeUI($('#modal'));}
function demoNote(){let p=document.createElement('p');p.className='sheet-note';p.textContent='Interactive demo · No real funds or transactions';$('#modal').append(p);}
const navItems = [
  ['home', 'GAMES', 'af69088c-c7d9-49f1-ab2c-5ec3e2862d7e'],
  ['invite', 'INVITE', 'eb043a08-32dd-4718-af47-bb105eff52b6'],
  ['rank', 'Rankings', 'rankings-nav'],
  ['profile', 'REWARDS', 'c8456b67-5314-4fa9-a4eb-dfc4a7f430ed']
];

function renderNav() {
  const parentPages = { chain: 'home', inviteEmpty: 'invite', profileEmpty: 'profile' };
  const active = parentPages[state.page] || state.page;
  $('#nav').innerHTML = navItems.map(([key, label, icon]) => {
    const mark = `<i class="nav-icon" aria-hidden="true" style="--nav-image:url(assets/figma/${icon}.svg)"></i>`;
    return `<button data-page="${key}" ${active === key ? 'class="active" aria-current="page"' : ''}>${mark}<span>${label}</span></button>`;
  }).join('');
  for (const button of $$('#nav button')) button.onclick = () => ensureLogin(button.dataset.page);
}
const chineseLabels = {
  'GAMES':'游戏', 'Games':'游戏', 'Favorites':'收藏', 'Recent':'最近', 'INVITE':'邀请',
  'Rankings':'排行榜', 'REWARDS':'收益', 'Log In':'登录', 'Log In & Play':'登录并试玩',
  'Explore First':'先试玩', 'Ready to Play?':'准备开始？', 'Your game is ready. Log in to start playing.':'游戏已就绪，登录后即可开始。',
  'WIN':'赢得', 'Live Wins -All':'实时中奖 · 全部', 'Live Wins':'实时中奖', '-All':'- 全部',
  'On-Chain Data':'链上数据', 'Fully Transparent':'完全透明',
  'Total Wagered:':'总投注额：', 'View smart contract >':'查看智能合约 >',
  'Game':'游戏', 'Player':'玩家', 'Bonus':'奖金', 'Rank':'排名', 'Total Bet':'总投注额', 'Rewards':'奖励',
  'Daily':'日榜', 'Weekly':'周榜', 'All-Time':'总榜', 'YOU':'我', 'You':'我',
  'Token Collection':'平台币收集', 'Today’s Rewards':'今日奖励', 'My Net Loss':'我的净损失',
  'Total Net Loss':'总净损失', 'Total Distributed':'累计发放', 'Estimated Rewards':'预计奖励',
  'How it works':'工作方式', 'FAQ':'常见问题', 'Supports':'帮助', 'ToS':'服务条款', 'Powered by':'技术支持',
  'Invite Friends. Earn SOL!':'邀请好友，赚取 SOL！',
  "Every time your invited friends play, you'll earn 1% of their bet amount, plus 0.5% of your Level-2 friends' bet amount.":'受邀好友每次投注，你可获得其投注额的 1%，以及二级好友投注额的 0.5%。',
  'Build your crew, climb together, and reach the top of the wealth pyramid!':'邀请好友加入，一起解锁更多收益！',
  'Set My Inviter →':'填写邀请码 →', 'Invite Rewards':'邀请奖励', 'Invite Friends':'邀请好友',
  'Total Invite Rewards Earned':'累计邀请奖励', 'My Friends (6)':'我的好友（6）',
  'Level 1 Referrals':'一级邀请', 'Level 2 Referrals':'二级邀请', 'Contribution':'贡献', 'Copy Link':'复制链接',
  'Profile':'个人中心', 'My Rewards':'我的奖励', 'Claim Rewards':'领取奖励', 'Earnings History':'收益记录',
  'Daily Rewards':'每日奖励', 'Level-up Rewards':'升级奖励', 'Level-up Rewards →':'升级奖励 →',
  'Wallet balance (SOL)':'钱包余额（SOL）', 'Manage →':'管理 →', 'Mystery Token':'神秘代币',
  'Mystery Token Balance':'神秘代币余额', 'Includes 2,300 holding rewards':'含 2,300 持有奖励',
  'Account Settings':'账号设置', 'Edit Avatar & Nickname':'修改头像与昵称', 'Customize Avatar Frame':'更换头像框', 'Log Out':'退出登录',
  'Edit Profile':'编辑资料', 'Choose Avatar':'选择头像', 'Nickname':'昵称', 'Enter Game':'确认',
  'Equipped':'已装备', 'Equip Frame':'装备头像框', 'Remove Frame':'卸下头像框', 'Select a frame':'请选择头像框',
  'My Wallet':'我的钱包', 'Available Balance':'可用余额', 'Send':'发送', 'Receive':'接收',
  'Buy Crypto':'购买代币', 'Export Private Key':'导出私钥', 'Search':'搜索', 'Search tokens':'搜索代币',
  'Available':'可用', 'Enter a wallet address':'输入钱包地址', 'Paste from clipboard':'从剪贴板粘贴',
  'Clear':'清除', 'Next':'下一步', 'Skip':'跳过', 'Start Playing':'开始试玩', 'Confirm & Send':'确认发送',
  'Buy Now':'立即购买', 'Confirm Claim':'确认领取', 'Got It':'知道了',
  'Street Race':'飙车赛', 'Street Race ·':'飙车赛 ·', 'Prize Pool':'本轮奖池', 'Leaderboard':'排行榜',
  'Rules':'活动规则', 'Player / Bet Amount':'玩家 / 投注额', 'Final Reward':'最终到账',
  'Ranked by betting volume during this round':'按本轮比赛期间的投注额排名',
  'Race ended · Final demo standings':'比赛已结束 · 最终榜单演示',
  'RESULTS':'结算', 'FINISH':'结束',
  'BALANCE':'余额', 'BET':'投注', 'Hold for Auto':'长按自动', 'BUY':'购买', 'BONUS':'奖励',
  'Buy Bonus':'购买奖励', 'ACTIVATE':'激活', 'ACTIVATED':'已激活', 'CANCEL':'取消',
  'Auto Bet':'自动投注', 'Start Auto Bet':'开始自动投注', 'Stop Auto Bet':'停止自动投注',
  'Number of rounds':'轮数', 'Bet amount (SOL)':'投注额（SOL）', 'Bet per round':'每轮投注', 'Total cost':'预计总额',
  'Terms of Service':'服务条款', 'Privacy Policy':'隐私政策', 'Accept & Enter':'同意并进入',
  'You must accept the Terms of Service to enter SLOT.FUN.':'请同意服务条款后进入 SLOT.FUN。',
  'The terms require most disputes to be resolved through individual arbitration. You can opt out by following the process described in the Terms of Service.':'大多数争议须通过个人仲裁解决。你可以按服务条款所述流程选择退出仲裁。',
  'By continuing, you acknowledge that you have read the Privacy Policy and agree to the Terms of Service.':'继续即表示你已阅读隐私政策并同意服务条款。',
  'Interactive demo · No real funds or transactions':'交互演示 · 使用模拟资金',
  'Prototype Controls':'原型演示', 'Street Race States':'飙车赛状态',
  'Charging':'蓄能中', 'Start Race':'开赛', 'Racing':'比赛中', 'Final 30 seconds':'最后 30 秒',
  'Nitro Boost':'氮气加速', 'Finish Line':'冲线', 'Results':'结算', 'Empty States':'空状态'
};
const englishLabels = {
  '即时结算':'Instant Settlement', '每笔奖励由智能合约自动发放，链上可查。':'Smart contracts issue each reward automatically, with a public on-chain record.',
  '工作方式 >':'How it works >', '235 人在玩':'235 playing',
  '铜锣湾happy哥 · 3 min ago':'Happy · 3 min ago', '铜锣湾happy哥':'Happy'
};
const originalText = new WeakMap();
const originalAttributes = new WeakMap();
const normalizeCopy = value => value.trim().replace(/\s+/g, ' ');

function uiCopy(text) {
  const labels = state.lang === 'zh' ? chineseLabels : englishLabels;
  return Object.hasOwn(labels, text) ? labels[text] : text;
}

function localizeUI(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let unit = walker.nextNode(); unit; unit = walker.nextNode()) {
    const raw = originalText.get(unit) ?? unit.data;
    const key = normalizeCopy(raw);
    if (!Object.hasOwn(chineseLabels,key) && !Object.hasOwn(englishLabels,key)) continue;
    originalText.set(unit, raw);
    unit.data = raw.replace(raw.trim(), uiCopy(key));
  }
  for (const element of $$('[placeholder], [aria-label]', root)) {
    if (element.classList.contains('language-toggle')) continue;
    const saved = originalAttributes.get(element) || {};
    for (const attribute of ['placeholder', 'aria-label']) {
      const raw = saved[attribute] ?? element.getAttribute(attribute);
      if (raw === null) continue;
      saved[attribute] = raw;
      element.setAttribute(attribute, uiCopy(raw));
    }
    originalAttributes.set(element, saved);
  }
  for (const label of $$('.language-indicator', root)) label.textContent = state.lang === 'zh' ? '中' : 'EN';
  for (const button of $$('.language-toggle', root)) {
    button.setAttribute('aria-label', state.lang === 'zh' ? '中 · Switch to English' : 'EN · 切换到简体中文');
  }
  refreshLocalizedLayout(root);
}

function refreshLocalizedLayout(root) {
  for (const scene of $$('.scene', root)) {
    const rules = $('[data-name="Rules / Scroll area"]', scene);
    const documentBody = $('[data-name^="Document content"]', scene);
    if (rules) {
      rules.classList.add('rules-reflow');
      const height = rules.offsetTop + rules.offsetHeight;
      scene.style.height = height + 'px';
      scene.parentElement.style.height = ((height - Number(scene.dataset.crop)) * scale) + 'px';
    } else if (documentBody && ['faq','tos','privacy','support'].includes(scene.dataset.screen)) {
      scene.classList.add('document-reflow');
      const outer = documentBody.parentElement;
      const height = Math.ceil(outer.getBoundingClientRect().height / scale);
      scene.parentElement.style.height = (height * scale) + 'px';
    }
  }
  for (const description of $$('.info-description', root)) {
    const line = description.firstElementChild;
    const overflow = Math.max(0, line.offsetWidth - description.clientWidth);
    line.style.setProperty('--overflow', overflow + 'px');
    line.classList.toggle('scrolling-copy', overflow > 2);
  }
}

function toggleLanguage() {
  state.lang = state.lang === 'en' ? 'zh' : 'en';
  document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
  try { localStorage.setItem('slot-language', state.lang); } catch {}
  localizeUI($('#app'));
  if (state.modal) localizeUI($('#modal'));
}

function ensureLogin(page){if(state.logged||page==='home')render(page);else {state.afterLogin=page;openModal('ready');}}
function wireCommon(r,key){
  for (const label of exact(r, 'BC.com')) label.textContent = 'BC.GAME';
if(state.avatar&&['edit','profile','profileEmpty'].includes(key)){let a=$('img[src*="0eaf723b"],img[src*="f030db21"]',r);if(a)a.src=state.avatar;}bind(r,'SLOT',()=>render('home'));for (const label of exact(r, 'EN')) label.classList.add('language-indicator');
bind(r, 'EN', toggleLanguage);
for (const button of $$('[aria-label="EN"]', r)) button.classList.add('language-toggle');
bind(r,'LONG IN',()=>{if(state.logged){openModal('wallet');return;}state.afterLogin='home';openModal('terms')});for (const label of exact(r, '0x12...3456')) {
  const box = bounds(label);
  const base = r.getBoundingClientRect();
  if (box && (box.y - base.y) / scale < 104) {
    hot(r, 213, 56, 103, 36, () => state.logged ? openModal('wallet') : openModal('ready'), 'Open wallet');
  }
}bind(r,'23.5632',()=>openModal('wallet'));
if (exact(r,'SLOT').length && exact(r,'EN').length) {
  if (key !== 'game') hot(r,16,50,90,48,()=>render('home'),'Home');
  const base = r.getBoundingClientRect();
  const tokenIcon = $$('img',r).map(img=>img.getBoundingClientRect()).find(rect => {
    const x = (rect.left - base.left) / scale, y = (rect.top - base.top) / scale;
    return x >= 165 && x <= 250 && y >= 8 && y <= 75
      && Math.abs(rect.width / scale - 24) < 1 && Math.abs(rect.height / scale - 24) < 1;
  });
  if (tokenIcon) {
    const x = Math.round((tokenIcon.left - base.left) / scale) - 6;
    const y = Math.round((tokenIcon.top - base.top) / scale) - 6;
    hot(r,x,y,36,36,openBetPicker,'Network & Bet Token').classList.add('bet-picker-trigger');
    syncBetSelection(r);
  }
}
for (const label of exact(r, 'LONG IN')) {
  label.textContent = state.logged ? '0x12…3456' : 'Log In';
  label.classList.add('wallet-header-label');
  if (state.logged) label.classList.add('wallet-header-address');
}
for (const button of $$('[aria-label="LONG IN"]', r)) {
  button.setAttribute('aria-label', state.logged ? 'Open wallet' : 'Log In');
}
}
function wirePage(r,key){
  if (key === 'home') setupHomeMotion(r);
  if (key === 'invite') {
    for (const crown of $$('[data-name*="皇冠元素"]', r)) crown.classList.add('crown-float');
  }
  if (key === 'profile') addGlint(r, 167, 176, 34, 17, 1);
  if(['home','chain'].includes(key)){bind(r,'Games',()=>updateGameFilter(r,'Games'));bind(r,'Favorites',()=>updateGameFilter(r,'Favorites'));bind(r,'Recent',()=>updateGameFilter(r,'Recent'));bind(r,'On-Chain Data',()=>render('chain'));bind(r,'Live Wins -All',()=>{if(key==='chain')render('home');else nativeSheet('Live Wins','<div class="demo-grid"><button>All wins</button><button>Big wins</button><button>Mega wins</button></div>',h=>$$('.demo-grid button',h).forEach(b=>b.onclick=()=>{closeModal();toast(b.textContent+' selected')}))});bind(r,'How it works',()=>render('how'));bind(r,'FAQ',()=>render('faq'));bind(r,'Supports',()=>render('support'));bind(r,'ToS',()=>render('tos'));if(key==='chain'){bind(r,'Fully Transparent',()=>render('chain'));bind(r,'View smart contract >',()=>render('chain'));}bind(r,'Verify on Solana →',()=>toast('Demo data · Contract connection not enabled'));bind(r,'Token Collection',()=>state.logged?openModal('daily'):openModal('ready'));if(key==='chain')for(const t of ['Steven','0x12...3456'])bind(r,t,()=>openModal('player'));updateGameFilter(r,state.filter);}
if(key==='invite'||key==='inviteEmpty'){bind(r,'Copy Link',copyInvite);bind(r,'Invite Friends',()=>openModal('share'));bind(r,'Set My Inviter →',()=>openModal('referral'));bind(r,'Invite Rewards',()=>openModal('inviteReward'));bind(r,'Steven',()=>openModal('player'));}
if (key === 'rank') {
  const periods = [['Daily','4169:29538'], ['Weekly','4169:29541'], ['All-Time','4169:29544']];
  function updatePeriod() {
    for (const [period, background] of periods) {
      const selected = state.period === period;
      node(r, background)?.classList.toggle('period-selected', selected);
      for (const label of exact(r, period)) {
        label.style.color = selected ? '#fff' : '#8a93a0';
        label.style.fontWeight = '500';
      }
      $('button[aria-label="' + period + '"]', r)?.setAttribute('aria-pressed', selected);
    }
  }
  for (const [period] of periods) bind(r, period, () => {
    state.period = period;
    updatePeriod();
  });
  updatePeriod();
  addGlint(r, 31, 242, 80, 80, 2.3);
  addGlint(r, 137, 222, 100, 100, .7);
  addGlint(r, 263, 242, 80, 80, 3.9);
  for (const name of ['Steven','Happy66..','Seamon','Pretty..']) bind(r, name, () => openModal('player'));
  const ownRank = node(r, '4169:29752');
  if (ownRank) {
    const card = makeOwnRankCard(ownRank, 642);
    card.classList.add('page-own-rank');
    r.parentElement.after(card);
    $('#page').style.paddingBottom = 'calc(76px + var(--rank-height) + env(safe-area-inset-bottom))';
  }
}
if(key==='profile'||key==='profileEmpty'){
  const portrait = node(r, '4149:26889');
  if (portrait && state.profileFrame) {
    const ornament = document.createElement('img');
    ornament.className = 'profile-frame-ornament';
    ornament.src = state.profileFrame;
    ornament.alt = '';
    r.append(ornament);
  }
  bind(r,'Manage →',()=>openModal('wallet'));bind(r,'Wallet balance (SOL)',()=>openModal('wallet'));bind(r,'Claim Rewards',()=>state.claimed?toast('Demo rewards already claimed'):openModal('claim'));bind(r,'Level-up Rewards →',()=>render('levels'));bind(r,'Daily Rewards',()=>openModal('daily'));hot(r,329,113,38,38,()=>openModal('settings'),'Account settings');hot(r,16,162,180,66,()=>openModal('edit'),'Edit profile');for(let e of exact(r,'Seamon'))e.textContent=state.name;if(state.claimed)for(let e of exact(r,'30,539'))e.textContent='0';}
if (key === 'levels') {
  hot(r,315,108,44,44,()=>render('profile'),'Back to profile');
  bind(r,'Locked',()=>toast('Keep playing to unlock this level'));
  hot(r,268,130,80,100,()=>openModal('levelup'),'Preview level-up');
}
if (['frames','frameSelect','frameOff'].includes(key)) setupAvatarFrames(r, key);
if (key === 'framesEmpty') hot(r,321,114,44,44,()=>render('profile'),'Back to profile');
if (key === 'how') {
  const intro = node(r,'4104:20280')?.firstChild;
  if (intro?.data?.startsWith('o play')) intro.data = 'T' + intro.data;
}
if(['how','faq','tos','privacy','support'].includes(key)){let back=document.createElement('button');back.className='return-btn';back.textContent='‹ Back';back.onclick=()=>render('home');$('#page').prepend(back);bind(r,'Support@slot.fun',()=>toast('Demo support entry · No message sent'));}
if(key==='game')setupGame(r);
}
function updateGameFilter(r,filter){state.filter=filter;$('#game-row-live',r)?.remove();for(const id of ['4004:1449','4004:1452','4004:1457','4004:1462']){let n=node(r,id);if(n)n.style.display='none';}if(state.page==='chain')return;let row=document.createElement('div');row.id='game-row-live';row.style.cssText='position:absolute;left:16px;top:318px;width:359px;height:172px;overflow:auto hidden;display:flex;gap:8px;scrollbar-width:none;scroll-snap-type:x mandatory';let items=filter==='Favorites'?games.filter(g=>state.favorites.has(g.id)):filter==='Recent'?state.recent.map(id=>games.find(g=>g.id===id)).filter(Boolean):games;row.innerHTML=items.length?items.map(g=>`<button class="catalog-card" data-game="${g.id}" style="flex:0 0 108px;scroll-snap-align:start"><img src="${g.image}" alt="${g.name.replace(/"/g,'&quot;')}" style="height:164px"><span class="sr-label">${g.name}</span></button>`).join(''):`<div class="empty" style="width:343px">${filter==='Favorites'?'Save a game using the star button.':'Your recently played games appear here.'}</div>`;r.append(row);$$('[data-game]',row).forEach((card,index) => {
   card.style.setProperty('--card-sweep-delay', (index * 1.1) + 's');
   card.onclick=()=>chooseGame(+card.dataset.game);
});localizeUI(row);for (const [name, id] of [['Games','4004:1346'],['Favorites','4004:1354'],['Recent','4004:1357']]) {
  const selected = name === filter;
  node(r, id)?.classList.toggle('period-selected', selected);
  for (const e of exact(r, name)) {
    e.style.color = selected ? '#fff' : '#8a93a0';
    e.style.fontWeight = '500';
  }
}}
function chooseGame(id){state.game=games.find(g=>g.id===id)||games.find(g=>g.name==='Chop Chop');if(!state.logged){state.afterLogin='game';openModal('ready')}else enterGame();}
function enterGame(){if(!state.game)state.game=games.find(g=>g.name==='Chop Chop');state.recent=[state.game.id,...state.recent.filter(x=>x!==state.game.id)].slice(0,12);render('game');}
async function copyInvite() {
  const url = new URL('#invite?ref=SLOT-DEMO', location.href).href;
  try {
    await navigator.clipboard.writeText(url);
    toast('Invite link copied');
  } catch {
    nativeSheet('Invite Link', '<div class="native-section"><input readonly style="width:100%;padding:12px"><p>Select and copy this demo invitation link.</p></div>',
      sheet => { $('input', sheet).value = url; });
  }
}
function celebrate(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;for(let i=0;i<44;i++){let e=document.createElement('i');e.className='confetti';e.style.cssText=`left:${40+Math.random()*20}%;background:${['#f8b951','#fff','#26c98c','#a678ee'][i%4]};--dx:${(Math.random()-.5)*350}px;--dy:${Math.random()*300-80}px;animation-delay:${Math.random()*.2}s`;document.body.append(e);setTimeout(()=>e.remove(),2200)}}
function login(){state.logged=true;closeModal();toast('Demo account connected');if(state.afterLogin==='game')enterGame();else render(state.afterLogin||'home');}
function wireModal(r,key){
 if(key==='ready'){bind(r,'Log In & Play',()=>openModal('terms'));bind(r,'Explore First',()=>{closeModal();if(state.afterLogin==='game')enterGame();});}
 if(key==='terms'){bind(r,'Accept & Enter',login);bind(r,'Terms of Service',()=>{closeModal();render('tos')});}
 if(key==='settings'){bind(r,'Edit Avatar & Nickname',()=>openModal('edit'));bind(r,'Customize Avatar Frame',()=>{closeModal();render('frames')});bind(r,'Log Out',()=>{state.logged=false;render('home');toast('Logged out of demo account')});}
 if(key==='wallet'){bind(r,'Send',()=>openModal('send'));bind(r,'Receive',receive);bind(r,'Buy Crypto',()=>openModal('buy'));bind(r,'Export Private Key',()=>openModal('export'));bind(r,'SOL',()=>openModal('tokens'));bind(r,'0x123456...9705395',()=>toast('Demo address · No deposit address is generated'));hot(r,320,545,30,34,()=>toast('Demo address · No deposit address is generated'),'Copy demo address');demoNote();}
 if(key==='export'){bind(r,'Export Private Key',()=>toast('Demo wallet has no private key'));demoNote();}
 if(key==='tokens'||key==='send'){for(const token of ['SOL','ETH','BNB','USDG'])bind(r,token,()=>{state.token=token;key==='send'?openModal('address'):(closeModal(),toast(token+' selected'));});for(const tab of ['Available','Solana','Ethereum','BNB Chain'])bind(r,tab,()=>{toast(tab+' token list');});let title=key==='tokens'?'Search':'Search tokens',e=exact(r,title)[0];if(e){let b=e.getBoundingClientRect(),a=r.getBoundingClientRect();field(r,'Search tokens','',{x:(b.x-a.x)/scale-8,y:(b.y-a.y)/scale-8,w:310,h:36,change:q=>{for(let token of ['SOL','ETH','BNB','USDG'])for(let el of exact(r,token))el.style.opacity=token.toLowerCase().includes(q.toLowerCase())?'1':'.2';}});}}
 if(['address','addressValid','addressError'].includes(key)){let y=550;let inp=field(r,'Enter a wallet address',state.address,{x:16,y,w:343,h:60,change:v=>state.address=v});bind(r,'Paste from clipboard',async()=>{try{inp.value=await navigator.clipboard.readText();state.address=inp.value}catch{toast('Paste an address into the field')}});bind(r,'Clear',()=>{state.address='';openModal('address')});bind(r,'Next',()=>{if(!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(state.address)&&!/^0x[a-fA-F0-9]{40}$/.test(state.address)){inp.classList.add('error');toast('Enter a valid wallet address');return;}openModal('amount')});demoNote();}
 if(key==='amount'){let inp=field(r,'0',state.amount,{x:28,y:617,w:260,h:42,type:'number',change:v=>state.amount=v});bind(r,'MAX',()=>{state.amount='12.35';inp.value=state.amount});bind(r,'Next',()=>{if(!(Number(state.amount)>0&&Number(state.amount)<=12.3568)){toast('Enter an amount between 0 and 12.3568');return;}openModal('confirm')});demoNote();}
 if(key==='confirm'){for(let e of exact(r,'3.26 SOL'))e.textContent=Number(state.amount).toFixed(4)+' '+state.token;for(let e of exact(r,'≈ $328.5'))e.textContent='≈ $'+(Number(state.amount)*100).toFixed(2)+' (demo)';bind(r,'Confirm & Send',()=>{nativeSheet('Transfer preview complete','<div class="native-section"><p>Your demo transfer has been confirmed. No funds were sent and no blockchain transaction was created.</p><button class="primary">Back to Wallet</button></div>',h=>$('button.primary',h).onclick=()=>openModal('wallet'));});demoNote();}
 if(key==='buy'||key==='buyAsset'){bind(r,'SOL · Solana',()=>key==='buy'?openModal('buyAsset'):(state.token='SOL',openModal('buy')));for(let t of ['BNB · BNB Chain','ETH · Ethereum'])bind(r,t,()=>{state.token=t.split(' ')[0];openModal('buy')});bind(r,'Buy Now',()=>toast('Demo purchase preview · No payment submitted'));{let t=exact(r,'200')[0],b=t?.getBoundingClientRect(),a=r.getBoundingClientRect();if(b)field(r,'You Pay','200',{x:(b.x-a.x)/scale-4,y:(b.y-a.y)/scale-8,w:145,h:36,type:'number',change:v=>{for(let e of exact(r,'≈ 3.2560 SOL'))e.textContent='≈ '+(Number(v)/61.42).toFixed(4)+' '+state.token;}});}demoNote();}
 if (key === 'edit') {
   node(r, '4015:3838')?.remove();
   node(r, '4015:3840')?.remove();
   const nickname = field(r, 'Nickname', state.name, { x:16, y:638, w:343, h:48 });
   nickname.classList.add('nickname-field');
   nickname.maxLength = 20;
   const save = () => {
     const name = nickname.value.trim();
     if (!name) { nickname.focus(); return; }
     state.name = name;
     closeModal();
     if (['profile', 'profileEmpty'].includes(state.page)) render(state.page, true);
     toast('Profile updated');
   };
   nickname.onkeydown = event => { if (event.key === 'Enter') save(); };
   bind(r, 'Enter Game', save);
   hot(r,147,530,80,86,() => nativeSheet('Choose Avatar','<div class="demo-grid" id="avatarChoices"></div>',h => {
     const choices = [
       'assets/figma/0eaf723b-26be-4aa0-9d1d-10c7648e4c04.png',
       'assets/figma/f030db21-58d4-471c-aedf-2fb88e458465.png',
       'assets/race-my-avatar.png'
     ];
     $('#avatarChoices',h).innerHTML = choices.map(image => `<button><img src="${image}" alt="Avatar" style="width:60px;height:60px;object-fit:cover;border-radius:50%;margin:auto"></button>`).join('');
     for (const button of $$('#avatarChoices button',h)) button.onclick = () => {
       state.avatar = $('img',button).src;
       const draft = nickname.value;
       openModal('edit');
       $('.nickname-field', $('#modal')).value = draft;
     };
   }), 'Choose avatar');
 }
 if(key==='referral'){field(r,'Referral code','',{x:16,y:605,w:343,h:56,change:v=>state.referral=v});bind(r,'Enter Game',()=>{if(!state.referral||state.referral.length<4){toast('Enter a referral code');return;}closeModal();toast('Demo inviter linked')});bind(r,'Get one on X →',()=>openModal('share'));}
 if(key==='inviteReward'){bind(r,'Claim Rewards',()=>openModal('claim'));bind(r,'Share',()=>openModal('share'));for(const tab of ['Solana','Ethereum','BNB Chain'])bind(r,tab,()=>toast(tab+' rewards selected'));}
 if(key==='claim'){bind(r,'Confirm Claim',()=>{state.claimed=true;openModal('claimed');celebrate()});demoNote();}
 if(key==='share'||key==='claimed'){bind(r,'Share on X',()=>{copyInvite();toast('Demo sharing link copied · Nothing posted')});demoNote();}
 if(key==='daily'){bind(r,'Got It',closeModal);demoNote();celebrate();}
 if(key==='player'){hot(r,16,584,343,140,()=>chooseGame(games[0].id),'Play this game');}
 if (key==='race' || key==='rules') {
   for (const amount of exact(r,'800,000')) amount.textContent = racePool;
   const poolUnit = node(r,key==='race'?'4012:3291':'4012:3568');
   if (poolUnit) { poolUnit.textContent = 'USD'; poolUnit.style.left = '143px'; }
   if (key==='race') {
     for (const unit of exact(r,'USDG')) unit.textContent = 'USDT';
     const payouts = {'3,280.6':'1,276.94','2,280.6':'766.16','1,280.6':'255.39','980.6':'127.69','880.6':'127.69','680.6':'0.00','280.6':'0.00'};
     for (const [original, value] of Object.entries(payouts)) {
       for (const amount of exact(r,original)) amount.textContent = value;
     }
     const ownRow = node(r,'4012:3398');
     if (ownRow) {
       for (const amount of exact(ownRow,'0')) amount.textContent = '127.69';
       for (const rank of exact(ownRow,'50+')) rank.textContent = '4';
     }
   }
 }
 if(key==='race'){pinOwnRank(r);bind(r,'Rules',()=>openModal('rules'));if(state.race==='settled'){for(let e of exact(r,'Rewards'))e.textContent='Final Reward';for(let e of exact(r,'Ranked by betting volume during this round'))e.textContent='Race ended · Final demo standings';}}
 if(key==='rules'){bind(r,'Leaderboard',()=>openModal('race'));}
 if(key==='auto'){field(r,'Bet amount',String(state.bet),{x:28,y:506,w:200,h:36,type:'number',change:v=>state.bet=Number(v)});field(r,'Number of rounds',String(state.rounds),{x:28,y:590,w:295,h:36,type:'number',change:v=>state.rounds=Math.max(1,Math.min(100,Number(v)))});bind(r,'Start Auto Bet',()=>{state.auto=true;closeModal();toast('Auto Bet enabled in demo UI · Game controls remain independent')});demoNote();}
 if(key==='autoActive'){bind(r,'Stop Auto Bet',()=>{state.auto=false;closeModal();toast('Demo Auto Bet stopped')});demoNote();}
 if(key.startsWith('bonus'))wireBonus(r,key);
}
function setupAvatarFrames(scene, key) {
  const cards = [
    ['4140:25225','4140:25226'],['4140:25231','4140:25232'],['4140:25242','4140:25243'],
    ['4140:25227','4140:25228'],['4140:25238','4140:25239'],['4140:25244','4140:25245'],
    ['4140:25229','4140:25230'],['4140:25240','4140:25241']
  ].map(([box, image]) => ({
    box: node(scene, box),
    bounds: sourceBounds(P.frames, box),
    image: $('img', node(scene, image)).getAttribute('src')
  }));
  const preview = $('img', node(scene, '4149:25260'));
  const avatar = $('img', node(scene, '4140:25216'));
  if (state.avatar) avatar.src = state.avatar;
  const frameBadge = document.createElement('span');
  frameBadge.className = 'frame-equipped-label';
  frameBadge.textContent = 'Equipped';
  node(scene, '4149:25259')?.remove();
  scene.append(frameBadge);

  let selected = key === 'frameSelect' ? 3 : state.equippedFrame;
  const footer = document.createElement('button');
  footer.className = 'frame-action';
  node(scene, '4140:25251')?.remove();
  const footerDock = document.createElement('div');
  footerDock.className = 'frame-action-dock';
  footerDock.append(footer);
  scene.parentElement.after(footerDock);
  $('#page').style.paddingBottom = 'calc(60px * var(--s) + env(safe-area-inset-bottom))';
  const buttons = cards.map(({bounds}, index) =>
    hot(scene, bounds.x, bounds.y, bounds.w, bounds.h, () => {
      selected = index;
      update();
      if (!reduceMotion.matches) preview.animate([
        { opacity:.68, scale:.96 }, { opacity:1, scale:1 }
      ], { duration:220, easing:'ease-out' });
    }, 'Avatar frame ' + (index+1))
  );
  hot(scene,321,114,44,44,()=>render('profile'),'Back to profile');

  function update() {
    cards.forEach(({box}, index) => {
      box.style.borderColor = index === selected ? '#f8b951' : '#1c1e23';
      buttons[index].setAttribute('aria-pressed', index === selected);
    });
    preview.style.visibility = selected === null ? 'hidden' : 'visible';
    if (selected !== null) preview.src = cards[selected].image;
    const equipped = cards[state.equippedFrame]?.bounds;
    frameBadge.hidden = !equipped;
    if (equipped) {
      frameBadge.style.left = equipped.x + equipped.w - 62 + 'px';
      frameBadge.style.top = equipped.y + 6 + 'px';
    }
    const isEquipped = selected === state.equippedFrame;
    footer.textContent = selected === null ? 'Select a frame' : isEquipped ? 'Remove Frame' : 'Equip Frame';
    localizeUI(footer);
    footer.classList.toggle('is-remove', isEquipped && selected !== null);
    footer.disabled = selected === null;
  }

  footer.onclick = () => {
    if (selected === null) return;
    if (selected === state.equippedFrame) {
      selected = null;
      state.equippedFrame = null;
      toast('Avatar frame removed');
    } else {
      state.equippedFrame = selected;
      toast('Avatar frame equipped');
    }
    state.profileFrame = state.equippedFrame === null ? null : cards[state.equippedFrame].image;
    update();
  };
  update();
}

function makeOwnRankCard(own, sourceTop) {
  const card = document.createElement('div');
  card.className = 'own-rank';
  card.style.setProperty('--rank-height', 76 * scale + 'px');
  const inner = document.createElement('div');
  inner.className = 'own-rank-inner';
  inner.style.zoom = scale;
  const origin = document.createElement('div');
  origin.style.cssText = `position:absolute;inset:${-sourceTop}px 0 auto;width:375px;height:812px`;
  origin.append(own);
  inner.append(origin);
  card.append(inner);
  return card;
}

function pinOwnRank(r) {
  const own = node(r, '4012:3398');
  if (own) $('#modal').append(makeOwnRankCard(own, 698));
}

function addGlint(scene, x, y, width, height, delay) {
  const glint = document.createElement('i');
  glint.className = 'scene-glint';
  glint.style.cssText = `left:${x}px;top:${y}px;width:${width}px;height:${height}px;--delay:${delay}s`;
  scene.append(glint);
}

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

function setupHomeMotion(scene) {
  setupWinTicker(scene);
  setupInfoCarousel(scene);
  setupWinFeed(scene);
}

function setupWinTicker(scene) {
  const groups = ['4004:1291','4004:1299','4004:1306'].map(id => node(scene, id));
  if (groups.some(group => !group)) return;
  const cards = groups.map(group => ({
    image: $('img', group).getAttribute('src'),
    amount: text($$('p', group)[1]),
    player: text($$('p', group)[2])
  }));
  for (const group of groups) group.remove();
  for (const id of ['4004:1314','4004:1316']) node(scene, id)?.remove();
  const ticker = document.createElement('div');
  ticker.className = 'win-ticker';
  ticker.setAttribute('aria-label', 'Recent wins');
  const cardMarkup = (card, copy) => `<button class="ticker-card" ${copy ? 'tabindex="-1" aria-hidden="true"' : ''}>
    <img src="${card.image}" alt="">
    <span><strong>WIN <b>${card.amount}</b></strong><small>${card.player}</small></span>
  </button>`;
  ticker.innerHTML = '<div class="ticker-track">' + cards.map(card => cardMarkup(card, false)).join('')
    + (reduceMotion.matches ? '' : cards.map(card => cardMarkup(card, true)).join('')) + '</div>';
  scene.append(ticker);
  for (const button of $$('button', ticker)) button.onclick = () => openModal('player');
  if (reduceMotion.matches) return;

  let last = 0;
  let position = 0;
  let manualUntil = performance.now() + 900;
  const defer = () => { manualUntil = performance.now() + 2000; };
  for (const event of ['pointerdown', 'pointerup', 'touchend', 'wheel', 'keydown']) {
    ticker.addEventListener(event, defer, { passive: true });
  }
  function advance(now) {
    if (!ticker.isConnected) return;
    const delta = Math.min(now - last, 50);
    last = now;
    if (document.hidden || state.modal || reduceMotion.matches || now < manualUntil
      || ticker.matches(':focus-within') || (matchMedia('(hover: hover)').matches && ticker.matches(':hover'))) {
      position = ticker.scrollLeft;
    } else {
      const loopWidth = 149 * cards.length;
      position = (position + delta * .025) % loopWidth;
      ticker.scrollLeft = position;
    }
    requestAnimationFrame(advance);
  }
  requestAnimationFrame(advance);
}

function setupInfoCarousel(scene) {
  const original = node(scene, '4004:1493');
  if (!original) return;
  original.remove();
  const carousel = document.createElement('section');
  carousel.className = 'info-carousel';
  carousel.setAttribute('aria-label', 'Platform information');
  carousel.innerHTML = `<div class="info-track">
    <div class="info-slide">
      <div class="info-content">
        <strong class="info-title">Fully Transparent</strong>
        <p class="info-meta"><span>Total Wagered: <b>$68.02</b></span><span>RTP:<b>86.11%</b></span></p>
        <button class="info-link">View smart contract &gt;</button>
      </div>
    </div>
    <div class="info-slide" lang="zh-CN" inert aria-hidden="true">
      <div class="info-content">
        <strong class="info-title">即时结算</strong>
        <p class="info-description"><span>每笔奖励由智能合约自动发放，链上可查。</span></p>
        <button class="info-link">工作方式 &gt;</button>
      </div>
    </div>
  </div>
  <div class="info-pager"><button aria-label="Fully Transparent" aria-pressed="true"></button><button aria-label="即时结算" aria-pressed="false"></button></div>`;
  scene.append(carousel);
  const slides = $$('.info-slide', carousel);
  const dots = $$('.info-pager button', carousel);
  $('.info-link', slides[0]).onclick = () => render('chain');
  $('.info-link', slides[1]).onclick = () => render('how');
  const description = $('.info-description', carousel);
  const line = $('span', description);
  const measureText = () => {
    const overflow = Math.ceil(line.getBoundingClientRect().width / scale - description.clientWidth);
    line.style.setProperty('--overflow', `${Math.max(0, overflow)}px`);
    line.classList.toggle('scrolling-copy', overflow > 2);
  };
  measureText();
  document.fonts.ready.then(() => { if (carousel.isConnected) measureText(); });
  let selected = 0;
  let timer;
  const show = index => {
    selected = index;
    carousel.dataset.slide = String(index);
    slides.forEach((slide, i) => {
      slide.inert = i !== index;
      slide.setAttribute('aria-hidden', i !== index);
      dots[i].setAttribute('aria-pressed', i === index);
    });
  };
  const schedule = () => {
    clearTimeout(timer);
    if (reduceMotion.matches) return;
    timer = setTimeout(() => {
      if (!carousel.isConnected) return;
      if (!document.hidden && !state.modal && !carousel.matches(':focus-within')
        && !(matchMedia('(hover: hover)').matches && carousel.matches(':hover'))) show(1 - selected);
      schedule();
    }, selected === 1 ? 10500 : 5600);
  };
  dots.forEach((button, index) => button.onclick = () => { show(index); schedule(); });
  schedule();
}

function setupWinFeed(scene) {
  const ids = ['4004:1538','4004:1539','4004:1550','4004:1557','4012:2883','4012:2890','4012:2898','4012:2905'];
  const groups = ids.map(id => node(scene, id));
  if (groups.some(group => !group)) return;
  const feed = document.createElement('div');
  feed.className = 'live-feed';
  feed.setAttribute('aria-label', 'Live wins');
  const track = document.createElement('div');
  for (const [index, group] of groups.entries()) {
    const row = document.createElement('div');
    row.className = 'live-feed-row';
    const artwork = document.createElement('div');
    artwork.className = 'live-feed-art';
    artwork.style.top = `-${798 + index * 56}px`;
    artwork.append(group);
    const link = document.createElement('button');
    link.className = 'live-feed-hit';
    link.setAttribute('aria-label', 'View player: ' + ($$('p', group).map(text).find(label => label === 'Steven' || label.startsWith('0x')) || 'winner'));
    link.onclick = () => openModal('player');
    row.append(artwork, link);
    track.append(row);
  }
  feed.append(track);
  scene.append(feed);
  const timer = setInterval(() => {
    if (!feed.isConnected) { clearInterval(timer); return; }
    const rect = feed.getBoundingClientRect();
    if (reduceMotion.matches || document.hidden || state.modal || rect.top >= innerHeight || rect.bottom <= 0
      || feed.matches(':focus-within') || (matchMedia('(hover: hover)').matches && feed.matches(':hover'))) return;
    track.prepend(track.lastElementChild);
    track.animate([{ transform:'translateY(-56px)' }, { transform:'translateY(0)' }],
      { duration:480, easing:'cubic-bezier(.22,.72,.24,1)' });
  }, 4200);
}

function receive(){nativeSheet('Receive','<div class="native-section"><p>This is a demo wallet. A real deposit address and QR code are not available.</p><button class="primary">Back to Wallet</button></div>',h=>$('button.primary',h).onclick=()=>openModal('wallet'));}
function showDemoMenu(){nativeSheet('Prototype Controls','<div class="demo-grid"><button data-demo="home">Home</button><button data-demo="game">Chop Chop</button><button data-demo="login">Demo Log In</button><button data-demo="race">Street Race States</button><button data-demo="bonus">Buy Bonus</button><button data-demo="auto">Auto Bet</button><button data-demo="daily">Daily Rewards</button><button data-demo="levelup">Level Up</button><button data-demo="welcome">Welcome Message</button><button data-demo="install">Add to Home Screen</button><button data-demo="empty">Empty States</button><button data-demo="region">Region Message</button><button data-demo="native">Native Game Controls</button></div><p class="sheet-note">Design preview · All account and financial actions are simulated.</p>',h=>$$('[data-demo]',h).forEach(b=>b.onclick=()=>{const k=b.dataset.demo;if(k==='home')render('home');else if(k==='game'){state.game=games.find(g=>g.name==='Chop Chop');enterGame();}else if(k==='login'){state.afterLogin='home';openModal('terms');}else if(k==='race')raceControls();else if(k==='empty')emptyControls();else if(k==='native'){closeModal();if(state.page!=='game')enterGame();toggleNative();}else openModal(k);}));}
function emptyControls(){nativeSheet('Empty States','<div class="demo-grid">'+['inviteEmpty','profileEmpty','playerEmpty','framesEmpty','tokensEmpty'].map(k=>`<button data-empty="${k}">${({inviteEmpty:'Empty Invite',profileEmpty:'Empty Rewards',playerEmpty:'Empty Player History',framesEmpty:'Empty Avatar Frames',tokensEmpty:'Empty Token List'})[k]}</button>`).join('')+'</div>',h=>$$('[data-empty]',h).forEach(b=>b.onclick=()=>['playerEmpty','tokensEmpty'].includes(b.dataset.empty)?openModal(b.dataset.empty):render(b.dataset.empty)));}
function raceControls(){nativeSheet('Street Race · Motion Preview','<div class="demo-grid">'+[['charge','Charging'],['start','Start Race'],['live','Racing'],['sprint','Final 30 seconds'],['boost','Nitro Boost'],['finish','Finish Line'],['settled','Results']].map(([k,t])=>`<button data-race="${k}">${t}</button>`).join('')+'</div>',h=>$$('[data-race]',h).forEach(b=>b.onclick=()=>{if(state.page!=='game'){state.game=games.find(g=>g.name==='Chop Chop');enterGame();}else closeModal();setRace(b.dataset.race);}));}
const betNetworks = { Solana:['SOL','USDT','USDG'], Ethereum:['ETH','USDT'], 'BNB Chain':['BNB','USDT'] };
const nativeTokenIcons = {
  SOL:'assets/figma/9273e4ef-9235-46fb-8c4c-d8c4ce563657.svg',
  ETH:'assets/figma/45d632e4-745b-4023-a1cf-00b9104c8449.png', BNB:'assets/figma/f2c1aadf-04f1-4324-a453-501baba8f683.png'
};

function openBetPicker() {
  let network = state.betNetwork;
  let token = state.betToken;
  nativeSheet('Network & Bet Token',
    '<div class="native-section bet-picker"><h3>Network</h3><div class="bet-chain-options"></div><h3>Bet token</h3><div class="bet-token-options"></div><button class="primary bet-apply">Apply</button></div>',
    host => {
      const options = (items, selected) => items.map(item =>
        `<button aria-pressed="${item === selected}" data-value="${item}">${item}</button>`).join('');
      const draw = () => {
        const chains = $('.bet-chain-options',host);
        const tokens = $('.bet-token-options',host);
        chains.innerHTML = options(Object.keys(betNetworks), network);
        tokens.innerHTML = options(betNetworks[network], token);
        for (const button of $$('button', chains)) button.onclick = () => {
          network = button.dataset.value;
          if (!betNetworks[network].includes(token)) token = betNetworks[network][0];
          draw();
        };
        for (const button of $$('button',tokens)) button.onclick = () => { token = button.dataset.value; draw(); };
        localizeUI(host);
      };
      $('.bet-apply',host).onclick = () => {
        state.betNetwork = network;
        state.betToken = token;
        const scene = $('#page .scene');
        if (scene) syncBetSelection(scene);
        closeModal();
      };
      draw();
    });
}

function syncBetSelection(scene) {
  let indicator = $('.bet-token-indicator', scene);
  const trigger = $('.bet-picker-trigger',scene);
  if (state.betNetwork === 'Solana' && state.betToken === 'SOL') {
    indicator?.remove();
  } else {
    if (!indicator && trigger) {
      indicator = document.createElement('span');
      indicator.className = 'bet-token-indicator';
      indicator.style.left = (parseFloat(trigger.style.left) + 3) + 'px';
      indicator.style.top = (parseFloat(trigger.style.top) + 3) + 'px';
      scene.append(indicator);
    }
    if (indicator) {
      indicator.dataset.network = state.betNetwork;
      indicator.textContent = state.betToken;
    }
  }
  if (trigger) {
    trigger.title = state.betNetwork + ' · ' + state.betToken;
  }
  const currency = node(scene,'4012:2597');
  if (currency) {
    currency.title = state.betToken;
    const icon = $('img', currency);
    icon.hidden = !nativeTokenIcons[state.betToken];
    if (!icon.hidden) icon.src = nativeTokenIcons[state.betToken];
    currency.dataset.token = icon.hidden ? state.betToken : '';
  }
}

let raceTick, raceTransition, raceEndsAt = 0;
const raceDuration = 900;
const racePool = '2,688.3';
function setupGame(r){$('#nav').hidden=true;$('#page').style.paddingBottom='0';r.classList.add('game-scene');hot(r,16,50,90,48,()=>render('home'),'Back to games');
const image=node(r,'4012:2403');if(image){image.innerHTML='';image.style.overflow='visible';image.style.background='url(assets/game.png) center/cover';let iframe=document.createElement('iframe');iframe.id='crocoGame';iframe.title=(state.game?.name||'Chop Chop')+' official demo';iframe.src=state.game?.demoUrl||'https://static.crocogaming.com/158/index.html?mode=demo&language=en';iframe.allow='autoplay; fullscreen';iframe.allowFullscreen=true;iframe.style.cssText='position:absolute;top:69.5px;left:0;width:375px;height:562.5px;border:0;pointer-events:auto;background:#010101';image.append(iframe);}
// Reuse the provider viewport size and click-through SPIN alignment from the previous prototype.
for(const id of ['4012:2615','4012:2631']){let n=node(r,id);if(!n)continue;let g=sourceBounds(P.game,id),wrap=document.createElement('div');wrap.className=id==='4012:2615'?'spin-idle':'bonus-idle';wrap.style.cssText=`position:absolute;left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${g.h}px;pointer-events:none`;n.parentElement.insertBefore(wrap,n);let inner=document.createElement('div');inner.style.cssText=`position:absolute;left:-${g.x}px;top:-${g.y}px;width:375px;height:812px;pointer-events:none`;inner.append(n);wrap.append(inner);}
// Top and lower fades are visual only so they do not steal the underlying game tap.
let fade=document.createElement('div');fade.className='game-bottom-fade';fade.style.cssText='position:absolute;left:0;top:588px;width:375px;height:190px;pointer-events:none';r.insertBefore(fade,node(r,'4012:2582'));
for(const x of [26,82,138]){let e=document.createElement('i');e.className='avatar-glint';e.style.cssText=`left:${x}px;top:185px;--delay:${Math.random()*4}s`;r.append(e);hot(r,x,185,44,44,()=>openModal('player'),'Player profile');}for(const x of [194,250,306])hot(r,x,185,44,44,()=>joinSeat(r,x), 'Join seat');
hot(r,85,670,40,40,()=>{state.music=!state.music;toast(state.music?'Music enabled in demo UI':'Music muted in demo UI')},'Toggle music');hot(r,249,670,40,40,()=>{state.favorite=!state.favorites.has(state.game.id);state.favorite?state.favorites.add(state.game.id):state.favorites.delete(state.game.id);toast(state.favorite?'Game added to favorites':'Game removed from favorites');node(r,'4012:2626').style.filter=state.favorite?'brightness(1.5)':'grayscale(1)'},'Favorite game');hot(r,300,665,50,50,()=>openModal(state.bonus?'bonusActive':'bonus'),'Buy Bonus');hot(r,29,670,40,47,()=>render('levels'),'Level-up rewards');hot(r,44,726,122,48,()=>openModal('wallet'),'Wallet balance');
hot(r,178,734,32,32,()=>setBet(-.01),'Decrease bet');hot(r,286,734,32,32,()=>setBet(.01),'Increase bet');hot(r,218,727,64,42,()=>openModal(state.auto?'autoActive':'auto'),'Auto Bet settings');
for (const id of ['4012:2551','4012:2409','4012:2554','4012:2414','4012:2556','4012:2416']) node(r,id)?.remove();
const hud = document.createElement('button');
hud.className = 'new-hud';
hud.id = 'newRace';
hud.innerHTML = '<span class="new-race-info"><span class="race-label"><i class="check-flag"></i><span class="race-title">Street Race</span></span><span class="race-metric"><span id="raceMetricLabel"></span> <b id="raceMetricValue"></b></span><span id="newRaceTime">75%</span></span><span class="new-track"><i class="new-lane"></i><i class="new-energy"></i><i class="new-finish"></i><span class="new-car"><img src="assets/car-v5.svg" alt=""><i></i></span><strong class="new-go">GO!</strong></span>';
r.append(hud);
hud.onclick=()=>{if(!hud.disabled)openModal('race')};
paintRace();
syncBonus();
if(state.game?.name!=='Chop Chop'){hot(r,137,622,100,100,toggleNative,'Open native controls for '+state.game?.name);toast('Use native controls for this game via SPIN');}
let available=(innerHeight-8)/scale,cut=Math.max(0,734-available);if(cut>0){r.classList.add('compact-game');let region=document.createElement('div');region.className='compact-region';region.style.cssText=`position:absolute;left:0;top:168px;width:375px;height:${610-cut}px;overflow:hidden`;let inner=document.createElement('div');inner.style.cssText=`position:absolute;left:0;top:${-168-cut}px;width:375px;height:812px`;for(let el of [...r.children]){let rect=bounds(el);if(!rect)continue;let y=(rect.y-r.getBoundingClientRect().y)/scale;if(y>=234||el===image||el.classList.contains('game-bottom-fade'))inner.append(el);}region.append(inner);r.insertBefore(region,r.firstChild);r.parentElement.style.height=(734-cut)*scale+'px';}
}
function joinSeat(r,x){if(r.querySelector(`[data-seat="${x}"]`))return;let a=document.createElement('img');a.src=state.avatar||'assets/race-my-avatar.png';a.dataset.seat=x;a.style.cssText=`position:absolute;left:${x}px;top:185px;width:44px;height:44px;border:1px solid #f8b951;border-radius:50%;object-fit:cover;z-index:7`;r.append(a);toast('Demo seat joined');}
function setBet(delta){state.bet=Math.max(.01,+(state.bet+delta).toFixed(2));let n=node($('#page'),'4012:2595');if(n)n.textContent=state.bet.toFixed(2);}
function toggleNative(){const r=$('#page .scene');if(!r)return;const iframe=$('#crocoGame',r);if(!iframe)return;const parent=iframe.parentElement;const viewing=r.classList.toggle('native-view');parent.classList.toggle('native-viewport',viewing);toast(viewing?'Native controls visible · Tap DEMO to restore design':'Design controls restored');}
function raceTime(seconds) {
  return [Math.floor(seconds/3600), Math.floor(seconds%3600/60), seconds%60]
    .map(value => String(value).padStart(2,'0')).join(':');
}

function paintRace() {
  const hud = $('#newRace');
  if (!hud) return;
  const phase = state.race;
  const charging = phase === 'charge' || phase === 'ready';
  const settled = phase === 'settled';
  hud.className = 'new-hud ' + (phase === 'ready' ? 'charge ready' : phase);
  hud.disabled = charging || phase === 'start';
  const label = charging ? 'Total Wagered' : settled ? 'Reward' : 'Prize Pool';
  $('#raceMetricLabel').textContent = label;
  $('#raceMetricValue').textContent = charging ? (phase === 'ready' ? '50 / 50 USD' : '37.5 / 50 USD')
    : settled ? '127.69 USDT' : racePool + ' USD';
  const seconds = Math.max(0, Math.ceil((raceEndsAt - Date.now()) / 1000));
  $('#newRaceTime').textContent = phase === 'charge' ? '75%' : phase === 'ready' ? '100%'
    : phase === 'start' ? 'GO!' : settled ? 'RESULTS' : raceTime(seconds);
  localizeUI(hud);
}

function setRace(phase) {
  clearTimeout(raceTransition);
  clearInterval(raceTick);
  if (phase === 'charge' || phase === 'settled') {
    raceEndsAt = 0;
  } else if (phase === 'start') {
    state.race = 'ready';
    paintRace();
    raceTransition = setTimeout(() => {
      state.race = 'start';
      paintRace();
      raceTransition = setTimeout(() => setRace('live'), 2300);
    }, 850);
    return;
  } else {
    const seconds = phase === 'sprint' ? 30 : phase === 'finish' ? 5 : raceDuration;
    if (phase !== 'boost' || !raceEndsAt) raceEndsAt = Date.now() + seconds * 1000;
  }
  state.race = phase;
  paintRace();
  if (phase === 'settled') toast('Race complete · Open the final standings');
  if (!raceEndsAt) return;
  let boostAt = Date.now() + 12000;
  let boostUntil = phase === 'boost' ? Date.now() + 1450 : 0;
  raceTick = setInterval(() => {
    const now = Date.now();
    const seconds = Math.ceil((raceEndsAt - now) / 1000);
    if (seconds <= 0) { setRace('settled'); return; }
    if (seconds <= 3) state.race = 'finish';
    else if (seconds <= 30) state.race = 'sprint';
    else if (boostUntil && now >= boostUntil) { boostUntil = 0; state.race = 'live'; }
    else if (now >= boostAt && !state.modal && !document.hidden) {
      boostAt = now + 12000;
      boostUntil = now + 1450;
      state.race = 'boost';
    }
    paintRace();
  }, 250);
}
function openLevelUp() {
  if (!state.modal) focusedBeforeModal = document.activeElement;
  state.modal = 'levelup';
  const modal = $('#modal');
  modal.hidden = false;
  $('#scrim').hidden = false;
  document.body.style.overflow = 'hidden';
  modal.classList.add('celebration-host');
  const scene = frame('levelup', modal, true);
  node(scene,'4066:19852')?.remove();
  node(scene,'4066:19853')?.remove();
  scene.style.background = 'transparent';
  scene.style.transform = 'translateY(-205px)';
  scene.parentElement.style.height = (365 * scale) + 'px';
  addClose();
  localizeUI(modal);
  celebrate();
}

function wireBonus(r,key){let acts=exact(r,'ACTIVATE');acts.forEach((e,i)=>{let b=bounds(e),a=r.getBoundingClientRect();hot(r,(b.x-a.x)/scale-6,(b.y-a.y)/scale-6,b.w/scale+12,32,()=>{if(key==='bonusSelect'&&i===acts.length-1){state.bonus=state.selectedBonus||'boost';closeModal();syncBonus();toast('Demo bonus activated');}else{state.selectedBonus=i?'execution':'boost';openModal('bonusSelect')}},'Activate bonus');});bind(r,'BUY',()=>{if(key==='bonusBuy'){state.bonus='royal';closeModal();syncBonus();toast('Demo bonus purchased · No funds deducted')}else openModal('bonusBuy')});bind(r,'CANCEL',()=>{state.bonus=null;closeModal();syncBonus();toast('Bonus stopped')});const geo=geometry[P[key]]||{};for(const [id,g]of Object.entries(geo)){if(g.width==='24'&&g.height==='24'&&+g.y>700)hot(r,+g.x,+g.y,24,24,()=>{state.bet=Math.max(.01,+(state.bet+(+g.x>180?.01:-.01)).toFixed(2));for(let e of exact(r,'0.02'))e.textContent=state.bet.toFixed(2)},+g.x>180?'Increase bet':'Decrease bet');}demoNote();}
function syncBonus(){let r=$('#page .scene');if(!r||state.page!=='game')return;$('#active-bonus',r)?.remove();if(!state.bonus)return;let div=document.createElement('div');div.id='active-bonus';div.style.cssText='position:absolute;left:300px;top:663px;width:52px;height:52px;z-index:12';div.innerHTML=`<img src="assets/${state.bonus==='execution'?'bonus-execute.png':state.bonus==='royal'?'bonus-hunt.png':'bonus-boost.png'}" style="width:52px;height:52px;object-fit:contain" alt="Active bonus"><button aria-label="Stop bonus" style="position:absolute;right:-6px;top:-6px;background:#ff554c;border:2px solid #fff;width:22px;height:22px;border-radius:50%;font:18px sans-serif;display:grid;place-items:center;padding:0">×</button>`;($('.compact-region > div',r)||r).append(div);$('button',div).onclick=()=>{state.bonus=null;syncBonus();toast('Bonus stopped · BUY BONUS is available')};}
function pageFromAddress() {
  const route = location.hash.slice(1).split('?')[0];
  return Object.hasOwn(P, route) ? route : 'home';
}
window.addEventListener('popstate', () => render(pageFromAddress(), true));document.addEventListener('pointerdown', () => delete document.documentElement.dataset.keyboard, true);
document.addEventListener('keydown',e=>{if(e.key==='Tab')document.documentElement.dataset.keyboard='';if(e.key==='Escape')closeModal();if(e.key==='Tab'&&state.modal){const a=$$('button,input,[tabindex="0"]',$('#modal')).filter(x=>!x.disabled),first=a[0],last=a.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}}});
async function init(){
  try { if (localStorage.getItem('slot-language') === 'zh') state.lang = 'zh'; } catch {}
  document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
  const payloads = await Promise.all(['screens.json','geometry.json','games.json','locale-zh.json'].map(async path => {
    const response = await fetch(path);
    if (!response.ok) throw new Error('Unable to load ' + path);
    return response.json();
  }));
  [screens,geometry,games] = payloads;
  Object.assign(chineseLabels,payloads[3]);scale=Math.min(innerWidth,430)/375;document.documentElement.style.setProperty('--s', scale);$('#scrim').onclick=closeModal;$('#demoMenu').onclick=showDemoMenu;state.game=games.find(g=>g.name==='Chop Chop');render(pageFromAddress(),true);document.fonts.ready.then(() => { refreshLocalizedLayout($('#app')); refreshLocalizedLayout($('#modal')); });window.addEventListener('resize',()=>{let s=Math.min(innerWidth,430)/375;if(Math.abs(s-scale)<.001)return;scale=s;document.documentElement.style.setProperty('--s', scale);let m=state.modal;render(state.page,true);if(m&&m!=='custom')openModal(m);});}
init().catch(e=>{$('#page').innerHTML='<div class="native-section"><h2>Unable to load preview</h2><p>Please refresh and try again.</p></div>';console.error(e)});
