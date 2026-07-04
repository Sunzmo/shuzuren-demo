import './styles.css'

const icons = {
  home: '<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/></svg>',
  spark: '<svg viewBox="0 0 24 24"><path d="m12 2 1.7 5.3L19 9l-5.3 1.7L12 16l-1.7-5.3L5 9l5.3-1.7zM19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9z"/></svg>',
  user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c.7-4.2 3.4-6 8-6s7.3 1.8 8 6"/></svg>',
  video: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="14" height="14" rx="3"/><path d="m17 10 4-2v8l-4-2z"/></svg>',
  folder: '<svg viewBox="0 0 24 24"><path d="M3 6h7l2 2h9v11H3z"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-5"/></svg>',
  arrow: '<svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  more: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>'
}

const nav = [
  ['dashboard', 'home', '工作台'], ['script', 'spark', 'AI 脚本'],
  ['human', 'user', '数字人'], ['video', 'video', '视频生成'],
  ['content', 'folder', '内容资产'], ['compliance', 'shield', '合规中心']
]

const recent = [
  ['做医美被坑了怎么维权', '医美法律', '01:02', '抖音', '已发布', 'success'],
  ['医疗纠纷举证责任在谁', '纠纷维权', '00:58', '小红书', '审核中', 'warning'],
  ['医院推诿病人违法吗', '热点解读', '01:24', '视频号', '已发布', 'success'],
  ['签了手术同意书还能维权吗', '纠纷维权', '00:52', '—', '生成中', 'pending']
]

const pageTemplates = {
  dashboard: () => `
    <section class="feature-grid reveal">
      <article class="feature-card coral" data-go="script"><div class="feature-copy"><h2>创建数字人视频</h2><p>专业法律文案，一键生成口播视频</p><button>${icons.arrow}</button></div><div class="feature-person person-man"><div class="head">张</div><div class="body"></div><i class="play">▶</i></div></article>
      <article class="feature-card lavender" data-go="human"><div class="feature-copy"><h2>定制律师数字人</h2><p>打造你的专属专业数字分身</p><button>${icons.arrow}</button></div><div class="feature-person person-woman"><div class="head">林</div><div class="body"></div><i class="scan"></i></div></article>
      <article class="feature-card indigo" data-go="video"><div class="feature-copy"><h2>PPT / PDF 转视频</h2><p>轻松制作法规解读与专业微课</p><button>${icons.arrow}</button></div><div class="slides-art"><i></i><i></i><i></i><div class="chart">↗</div></div></article>
    </section>
    <section class="tool-strip reveal delay-1">
      ${[['spark','AI 法律创作','NEW','script'],['video','爆款跟创','NEW','script'],['folder','智能成片','','video'],['user','案例说话','','human'],['plus','批量生成视频','','video'],['shield','合规文案仿写','','compliance']].map(x=>`<button data-go="${x[3]}">${icons[x[0]]}<b>${x[1]}</b>${x[2]?`<em>${x[2]}</em>`:''}</button>`).join('')}
    </section>
    <section class="human-library reveal delay-2">
      <div class="section-title"><div><h2>律师数字人库</h2><p>覆盖医疗、医美、药械等专业法律场景</p></div><button class="text-btn" data-go="human">全部数字人 ${icons.arrow}</button></div>
      <div class="filter-tabs"><button class="active">推荐</button><button>女性</button><button>男性</button><button>青年</button><button>资深</button></div>
      <div class="human-row">
        ${[['周律师','医疗纠纷','warm'],['林律师','医美合规','office'],['叶律师','医疗争议','peach'],['陈律师','药械法规','books'],['苏律师','患者权益','outdoor'],['顾律师','机构合规','city']].map((x,i)=>`<article class="human-tile" data-go="human"><div class="human-photo ${x[2]}"><div class="mini-person mp${i}"><span>${x[0][0]}</span></div><i class="live-dot"></i><button>▶</button></div><h3>${x[0]}</h3><p>${x[1]} · 专业口播</p></article>`).join('')}
      </div>
    </section>
    <section class="light-stats reveal delay-3"><div><strong>24</strong><span>本月生成视频</span></div><div><strong>128.6万</strong><span>累计内容曝光</span></div><div><strong>36</strong><span>有效咨询线索</span></div><div><strong>18.5小时</strong><span>节省专业时间</span></div></section>`,
  script: () => createPage('AI 脚本创作', '输入一个主题，生成有传播力且合规的专业口播脚本。', `
    <div class="editor-grid"><article class="panel form-card"><label>内容方向</label><div class="chips large"><button class="chip active">医疗纠纷</button><button class="chip">医美风险</button><button class="chip">法规解读</button><button class="chip">热点评论</button></div><label>选题或关键词</label><textarea class="large-input" id="topic">做医美失败了，消费者应该怎么维权？</textarea><div class="field-row"><div><label>内容时长</label><select><option>60 秒</option><option>90 秒</option><option>3 分钟</option></select></div><div><label>叙事风格</label><select><option>以案说法</option><option>风险提示</option><option>专业解读</option></select></div></div><button class="primary wide" id="generateScript">${icons.spark} 生成口播脚本</button></article><article class="panel result-card"><div class="empty-state" id="scriptResult"><div class="orb">${icons.spark}</div><h3>你的脚本将在这里生成</h3><p>AI 会同步校验法律引用与平台合规风险</p></div></article></div>`),
  human: () => createPage('数字人形象', '选择与专业内容匹配的数字分身和声音。', `<div class="avatar-grid">${['专业律师 · 沉稳','专业律师 · 亲和','本人形象克隆'].map((n,i)=>`<article class="avatar-card ${i===0?'selected':''}"><div class="portrait p${i}"><span>${i===0?'张':i===1?'林':'+'}</span></div><h3>${n}</h3><p>${i<2?'1080P 高清数字人':'上传 3 分钟素材即可创建'}</p><button class="secondary">${i===0?'当前使用':'选择形象'}</button></article>`).join('')}</div>`),
  video: () => createPage('视频生成', '合成数字人、声音、字幕与品牌视觉。', `<div class="editor-grid"><article class="video-canvas"><div class="video-glow"></div><span class="video-tag">9:16 · 1080P</span><div class="lawyer"><span>张</span></div><h3>做医美失败，只能自认倒霉吗？</h3><div class="caption">保存好病历、付款凭证与沟通记录</div></article><article class="panel form-card"><label>当前脚本</label><div class="script-preview">做医美失败了，只能自认倒霉吗？当然不是。今天用一分钟告诉你，医疗美容纠纷应该如何正确维权……</div><label>生成配置</label><div class="config-list"><p><span>数字人</span><b>张律师 · 专业版</b></p><p><span>声音</span><b>沉稳男声</b></p><p><span>字幕</span><b>高亮关键词</b></p><p><span>背景</span><b>现代律所</b></p></div><button class="primary wide" id="renderVideo">${icons.video} 开始合成视频</button><div class="render-progress" id="renderProgress"><i></i><span>准备就绪</span></div></article></div>`),
  content: () => createPage('内容资产', '管理脚本、视频和多平台发布状态。', `<article class="panel recent"><div class="toolbar"><div class="search">⌕ <input placeholder="搜索内容标题" /></div><div class="chips"><button class="chip active">全部</button><button class="chip">已发布</button><button class="chip">审核中</button></div><button class="primary small">${icons.plus} 新建内容</button></div>${tableMarkup([...recent,...recent.slice(0,2)])}</article>`),
  compliance: () => createPage('合规中心', '发布前自动识别法律表述与平台规范风险。', `<div class="editor-grid"><article class="panel form-card"><label>待检测脚本</label><textarea class="compliance-text">根据《医疗美容服务管理办法》，医美机构必须取得医疗机构执业许可证。若机构或操作人员无法提供相应资质，可能涉嫌违规执业。建议消费者保存术前术后照片、沟通记录、付款凭证与完整病历。</textarea><button class="primary wide" id="runCheck">${icons.shield} 开始智能检测</button></article><article class="panel score-card" id="checkResult"><div class="score-ring"><strong>—</strong><span>合规评分</span></div><h3>等待检测</h3><p>预计 10 秒完成法规引用、绝对化表述和效果承诺检查</p></article></div>`)
}

function createPage(title, subtitle, content) { return `<section class="sub-hero reveal"><span class="eyebrow"><i></i> FAZHIBO STUDIO</span><h1>${title}</h1><p>${subtitle}</p></section><section class="reveal delay-1">${content}</section>` }
function tableMarkup(rows) { return `<div class="table-wrap"><table><thead><tr><th>内容标题</th><th>类型</th><th>时长</th><th>发布平台</th><th>状态</th><th></th></tr></thead><tbody>${rows.map(r=>`<tr><td><div class="title-cell"><span>${icons.video}</span><b>${r[0]}</b></div></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><span class="status ${r[5]}"><i></i>${r[4]}</span></td><td><button class="icon-btn">${icons.more}</button></td></tr>`).join('')}</tbody></table></div>` }

document.querySelector('#app').innerHTML = `<aside><div class="brand"><div class="logo-mark">法</div><div><strong>法智播</strong><span>FAZHIBO AI</span></div></div><button class="create-main" data-side-go="script">${icons.plus}<b>创建视频</b></button><nav>${nav.map(([id,ico,label])=>`<button data-page="${id}" class="${id==='dashboard'?'active':''}">${icons[ico]}<span>${label}</span></button>`).join('')}</nav><div class="side-bottom"><div class="enterprise"><b>团队专业版</b><span>多人协作 · 合规资产库</span><button>了解详情</button></div><button class="profile"><span class="avatar">张</span><div><b>张律师团队</b><small>专业版</small></div>${icons.more}</button></div></aside><main><header><button class="mobile-menu">☰</button><div class="breadcrumb"><strong id="crumb">工作台</strong></div><div class="header-actions"><button class="enterprise-btn">◆ 企业服务</button><button class="help">使用指南</button><button class="login-btn">张律师</button></div></header><div id="page" class="page-container"></div></main><div class="toast" id="toast"></div>`

let current = 'dashboard'
function render(id) {
  current = id
  document.querySelector('#page').innerHTML = pageTemplates[id]()
  document.querySelector('#crumb').textContent = nav.find(n=>n[0]===id)[2]
  document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active', b.dataset.page===id))
  document.querySelector('aside').classList.remove('open')
  bindPageEvents()
}
function toast(msg) { const el=document.querySelector('#toast'); el.textContent=msg; el.classList.add('show'); setTimeout(()=>el.classList.remove('show'),2200) }
function bindPageEvents() {
  document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>render(b.dataset.go))
  document.querySelectorAll('.chips .chip').forEach(b=>b.onclick=()=>{b.parentElement.querySelectorAll('.chip').forEach(x=>x.classList.remove('active'));b.classList.add('active')})
  document.querySelectorAll('.avatar-card').forEach(c=>c.onclick=()=>{document.querySelectorAll('.avatar-card').forEach(x=>x.classList.remove('selected'));c.classList.add('selected');toast('数字人形象已切换')})
  document.querySelector('#quickGenerate')?.addEventListener('click',()=>{toast('已创建新脚本任务'); setTimeout(()=>render('script'),500)})
  document.querySelector('#generateScript')?.addEventListener('click',e=>{e.currentTarget.innerHTML='<span class="loader"></span> AI 正在创作'; setTimeout(()=>{document.querySelector('#scriptResult').innerHTML='<div class="result-head"><span class="ai-chip">AI 已生成</span><b>约 61 秒</b></div><div class="generated"><span>黄金开场 · 3s</span><p>做医美失败了，只能自认倒霉吗？当然不是。</p><span>案例展开 · 18s</span><p>最近一位当事人在某机构接受双眼皮手术，术后出现明显不对称。机构以“仍在恢复期”为由，迟迟没有给出处理方案。</p><span>法律分析 · 27s</span><p>医疗美容属于医疗行为。消费者可以先核实机构与操作人员资质，并保存病历、术前术后照片、付款凭证和完整沟通记录。</p><span>行动建议 · 13s</span><p>若协商无果，可以向属地卫健部门反映，必要时通过专业鉴定和诉讼维护权益。</p></div><button class="primary wide" data-go="human">使用此脚本生成视频 ${icons.arrow}</button>';bindPageEvents();toast('脚本生成完成')},1200)})
  document.querySelector('#renderVideo')?.addEventListener('click',e=>{const p=document.querySelector('#renderProgress');e.currentTarget.disabled=true;p.classList.add('active');let n=0;const t=setInterval(()=>{n+=10;p.querySelector('i').style.width=n+'%';p.querySelector('span').textContent=n<100?`正在合成 ${n}%`:'视频生成完成';if(n===100){clearInterval(t);e.currentTarget.disabled=false;toast('视频已保存到内容资产')}},180)})
  document.querySelector('#runCheck')?.addEventListener('click',()=>{const r=document.querySelector('#checkResult');r.classList.add('checking');setTimeout(()=>{r.innerHTML='<div class="score-ring good"><strong>92</strong><span>合规评分</span></div><h3>整体风险较低</h3><div class="risk-list"><p><i>✓</i><span><b>法规引用准确</b><small>引用名称与适用场景无异常</small></span></p><p><i>!</i><span><b>1 处建议优化</b><small>建议补充“具体情况以专业判断为准”</small></span></p></div>';r.classList.remove('checking');toast('合规检测完成')},1000)})
}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>render(b.dataset.page))
document.querySelector('[data-side-go]').onclick=()=>render('script')
document.querySelector('.mobile-menu').onclick=()=>document.querySelector('aside').classList.toggle('open')
render(current)
