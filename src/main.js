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
  ['dashboard', 'home', '首页'], ['assets', 'folder', '我的资产'],
  ['script', 'spark', 'AI 创作'], ['human', 'user', '数字人库'],
  ['voices', 'video', '声音库'], ['templates', 'folder', '模板库'],
  ['inspiration', 'spark', '创作灵感'], ['knowledge', 'shield', '知识库'],
  ['sensitive', 'shield', '敏感词库']
]

const recent = [
  ['做医美被坑了怎么维权', '医美法律', '01:02', '抖音', '已发布', 'success'],
  ['医疗纠纷举证责任在谁', '纠纷维权', '00:58', '小红书', '审核中', 'warning'],
  ['医院推诿病人违法吗', '热点解读', '01:24', '视频号', '已发布', 'success'],
  ['签了手术同意书还能维权吗', '纠纷维权', '00:52', '—', '生成中', 'pending']
]

const directionPresets = {
  '医疗纠纷': { topics: ['手术出现并发症，医院需要承担责任吗？','病历记录有遗漏，患者应该如何举证？','医疗事故鉴定和医疗损害鉴定有什么区别？'], style: '以案说法' },
  '医美风险': { topics: ['做医美失败了，消费者应该怎么维权？','医美机构没有资质，合同还有效吗？','医美项目宣传效果与实际不符怎么办？'], style: '风险提示' },
  '法规解读': { topics: ['新规对互联网诊疗平台提出了哪些要求？','医疗机构广告合规要注意哪些红线？','患者隐私和病历信息应该如何保护？'], style: '专业解读' },
  '热点评论': { topics: ['AI 问诊给出错误建议，责任应该由谁承担？','网络主播猝死事件涉及哪些劳动法律问题？','医院拒绝复制病历的新闻该如何看待？'], style: '热点评论' },
  '企业法务': { topics: ['医疗机构签署合作协议时要避开哪些风险？','员工离职带走客户资料，企业应该怎么办？','合同中的自动续约条款是否有效？'], style: '风险提示' },
  '婚姻家事': { topics: ['婚前购买的房产，婚后还属于个人财产吗？','一方隐瞒大额债务，另一方需要偿还吗？','离婚时如何争取孩子的抚养权？'], style: '以案说法' }
}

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
      <div class="section-title"><div><h2>天外数字人库</h2><p>覆盖医疗、企业、婚姻、劳动等专业法律场景</p></div><button class="text-btn" data-go="human">全部数字人 ${icons.arrow}</button></div>
      <div class="filter-tabs"><button class="active">推荐</button><button>女性</button><button>男性</button><button>青年</button><button>资深</button></div>
      <div class="human-row">
        ${[['周律师','医疗纠纷','warm'],['林律师','医美合规','office'],['叶律师','医疗争议','peach'],['陈律师','药械法规','books'],['苏律师','患者权益','outdoor'],['顾律师','机构合规','city']].map((x,i)=>`<article class="human-tile" data-go="human"><div class="human-photo ${x[2]}"><div class="mini-person mp${i}"><span>${x[0][0]}</span></div><i class="live-dot"></i><button>▶</button></div><h3>${x[0]}</h3><p>${x[1]} · 专业口播</p></article>`).join('')}
      </div>
    </section>
    <section class="light-stats reveal delay-3"><div><strong>24</strong><span>本月生成视频</span></div><div><strong>128.6万</strong><span>累计内容曝光</span></div><div><strong>36</strong><span>有效咨询线索</span></div><div><strong>18.5小时</strong><span>节省专业时间</span></div></section>`,
  assets: () => createPage('我的资产', '统一管理视频、数字人、声音、文案与素材。', `<div class="asset-head"><div class="big-tabs"><button class="active">资产</button><button>创作</button><button>收藏</button></div><div class="asset-tabs"><button class="active">视频</button><button>数字人</button><button>声音</button><button>文案</button><button>素材</button></div></div><section class="folder-block"><h3>文件夹</h3><button class="new-folder">${icons.plus}<span>新建文件夹</span></button></section><section class="asset-list"><div class="section-title"><h2>视频</h2><div class="search">⌕ <input placeholder="搜索我的作品" /></div></div><div class="filter-tabs"><button class="active">作品</button><button>草稿</button><button>全部</button></div><div class="asset-video-grid">${recent.map((r,i)=>`<article><div class="asset-cover ac${i}"><span>0${i+1}:${i%2?'24':'02'}</span><button>▶</button></div><h3>${r[0]}</h3><p>${r[1]} · ${r[4]}</p></article>`).join('')}</div></section>`),
  script: () => createPage('AI 创作', '从想法到数字人成片，一站式完成法律内容创作。', `
    <div class="editor-grid"><article class="panel form-card"><label>内容方向</label><div class="chips large direction-chips">${Object.keys(directionPresets).map((name,i)=>`<button class="chip ${i===0?'active':''}" data-direction="${name}">${name}</button>`).join('')}</div><label>选题或关键词</label><textarea class="large-input" id="topic">${directionPresets['医疗纠纷'].topics[0]}</textarea><div class="topic-suggestions" id="topicSuggestions">${directionPresets['医疗纠纷'].topics.map(t=>`<button>${t}</button>`).join('')}</div><div class="field-row"><div><label>内容时长</label><select id="contentDuration"><option>60 秒</option><option>90 秒</option><option>3 分钟</option></select></div><div><label>叙事风格</label><select id="narrativeStyle"><option>以案说法</option><option>风险提示</option><option>专业解读</option><option>热点评论</option></select></div></div><button class="primary wide" id="generateScript">${icons.spark} 生成口播脚本</button></article><article class="panel result-card"><div class="empty-state" id="scriptResult"><div class="orb">${icons.spark}</div><h3>你的脚本将在这里生成</h3><p>AI 会根据内容方向、选题和叙事风格生成不同结构</p></div></article></div>`),
  human: () => `<section class="human-library-page reveal"><div class="human-page-top"><div class="human-main-tabs"><button class="active">公共数字人</button><button>我的数字人 <em>0</em></button></div><div class="human-top-actions"><label class="human-search">${icons.spark}<input placeholder="请输入数字人名称"></label><button class="dark-btn create-human">${icons.plus} 创建数字人</button></div></div><div class="human-filter-panel"><div class="filter-line"><span>性别</span><button class="active">不限</button><button>女性</button><button>男性</button></div><div class="filter-line"><span>年龄</span><button class="active">不限</button><button>青年</button><button>中年</button><button>资深</button></div><div class="filter-line"><span>职业</span><button class="active">不限</button><button>律师</button><button>法律顾问</button><button>主持人</button><button>讲师</button></div></div><div class="human-results-head"><div><h2>推荐数字人</h2><span>共 6 位专业形象</span></div><button>默认排序⌄</button></div><div class="human-row library-full">${[['周律师','医疗纠纷 · 温和专业'],['陈律师','企业法务 · 沉稳权威'],['林律师','婚姻家事 · 亲和讲解'],['叶律师','劳动争议 · 专业可信'],['苏律师','患者权益 · 知性自然'],['顾律师','合同审查 · 商务精英']].map((x,i)=>`<article class="human-tile" data-name="${x[0]}"><div class="human-photo"><i class="live-dot"></i><span class="quality-tag">2K</span><button aria-label="预览 ${x[0]}">▶</button><div class="human-hover"><b>预览口播</b><small>点击试听数字人效果</small></div></div><div class="human-meta"><div><h3>${x[0]}</h3><p>${x[1]}</p></div><button class="favorite">♡</button></div></article>`).join('')}</div></section>`,
  voices: () => createPage('声音库', '克隆你的声音，或从专业声音库中选择合适音色。', `<div class="voice-actions"><article><i>♬</i><div><h3>声音克隆</h3><p>录制 10 秒音频，克隆真人音色</p></div></article><article><i>◈</i><div><h3>声音设计</h3><p>用文字描述，创造全新音色</p></div></article><article><i>✦</i><div><h3>文字转语音</h3><p>输入法律文案，快速试听</p></div></article></div><div class="library-tabs"><div class="big-tabs"><button class="active">公共声音</button><button>我的声音</button></div><div class="search">⌕ <input placeholder="搜索声音" /></div></div><div class="filter-tabs"><button class="active">推荐</button><button>最热</button><button>最新</button><button>我的收藏</button></div><div class="voice-grid">${['沉稳专业男声','新闻主持女声','知性讲解女声','权威法务男声','亲和咨询女声','严谨科普男声','温暖陪伴女声','青年活力男声','纪录片旁白'].map((v,i)=>`<article><button class="voice-play">▶</button><div><h3>${v}</h3><p>${i%2?'女性':'男性'} · 中文 · ${i%3?'专业':'情感'}</p></div><button class="use-voice">使用</button></article>`).join('')}</div>`),
  templates: () => createPage('AI 模板', '套用成熟内容结构，快速生成高质量法律口播视频。', `<div class="big-tabs template-title"><button class="active">AI 模板</button><button>模板库</button></div><div class="filter-tabs"><button class="active">推荐</button><button>医疗普法</button><button>企业合规</button><button>婚姻家事</button><button>热点解读</button></div><div class="template-grid">${[['医美维权三步法','医疗纠纷'],['一分钟讲清劳动仲裁','劳动争议'],['企业合同避坑指南','企业法务'],['热点事件法律点评','热点解读'],['婚前财产如何保护','婚姻家事'],['患者如何封存病历','医疗纠纷'],['股权协议注意事项','企业法务'],['律师问答口播','通用普法']].map((x,i)=>`<article><div class="template-cover tc${i%4}"><span>00:${10+i}</span><div class="template-avatar">${['周','林','陈','叶'][i%4]}</div><button>▶</button></div><h3>${x[0]}</h3><p>${x[1]} · ${200+i*37} 次使用</p></article>`).join('')}</div>`),
  inspiration: () => createPage('创作灵感', '追踪法律热点、挖掘内容角度，一键生成专业文案。', `<div class="trend-search"><select><option>搜热点</option><option>搜案例</option></select><input placeholder="输入热点、案件或平台链接"/><button>⌕</button></div><div class="trend-head"><div><h2>找热点</h2><p>每小时更新全网法治话题与互动增量</p></div><button class="primary">AI 文案创作</button></div><div class="big-tabs"><button class="active">实时热点榜</button><button>法律热榜</button><button>医疗热榜</button></div><table class="trend-table"><thead><tr><th>排名</th><th>热点名称</th><th>热度趋势</th><th>相关视频</th><th>操作</th></tr></thead><tbody>${[['1','网络主播劳动关系认定','1,239.8w','50'],['2','医美消费纠纷如何维权','1,227.6w','41'],['3','患者病历封存新规解读','1,208.8w','32'],['4','AI 问诊造成损害谁担责','1,205.6w','45'],['5','竞业限制补偿标准调整','1,113.1w','28']].map(r=>`<tr><td><b class="rank">${r[0]}</b></td><td>${r[1]}</td><td>${r[2]} ↑</td><td>${r[3]}</td><td><button class="trend-action">查看</button><button class="trend-action">创作文案</button></td></tr>`).join('')}</tbody></table>`),
  knowledge: () => createPage('知识库', '沉淀你的法律专业资料，让每次 AI 创作都更准确。', `<div class="knowledge-card"><span>智能构建</span><div class="knowledge-title"><h2>新建知识库</h2><button class="dark-btn">${icons.plus} 用历史视频内容创建</button></div><p>填写名称、粘贴介绍或上传文档，系统会生成可复用的业务知识。</p><div class="filter-tabs"><button>医疗合规</button><button>企业法务</button><button>婚姻家事</button><button>劳动争议</button></div><label>知识库名称 <em>法律专业内容</em></label><input class="knowledge-input" placeholder="如：医疗损害责任法规库 / 企业合同审查标准"/><label>介绍材料 <em>推荐</em></label><textarea class="knowledge-text" placeholder="粘贴服务范围、法规依据、客户常见问题或品牌资料……"></textarea><label>上传文档</label><button class="dropzone">${icons.plus}<span>点击上传 PDF、Word 或文本文件</span></button><button class="primary save-knowledge">创建知识库</button></div>`),
  sensitive: () => createPage('敏感词知识库', '识别法律内容中的高风险表述，为脚本生成与发布审核提供统一规则。', `<div class="sensitive-stats"><article><span>词条总数</span><strong>128</strong><small>较上周 +12</small></article><article><span>高风险词</span><strong>24</strong><small>需强制拦截</small></article><article><span>本月命中</span><strong>356</strong><small>已完成 92% 处置</small></article><article><span>已启用规则</span><strong>116</strong><small>覆盖 6 个内容方向</small></article></div><section class="sensitive-panel"><div class="sensitive-toolbar"><div class="search sensitive-search">⌕ <input placeholder="搜索敏感词、分类或替换建议" /></div><div class="sensitive-actions"><button class="secondary import-terms">⇧ 批量导入</button><button class="primary add-sensitive">${icons.plus} 新增敏感词</button></div></div><div class="sensitive-tabs"><button class="active" data-category="全部">全部 <em>128</em></button><button data-category="绝对化表述">绝对化表述 <em>32</em></button><button data-category="效果承诺">效果承诺 <em>28</em></button><button data-category="违法定性">违法定性 <em>21</em></button><button data-category="医疗广告">医疗广告 <em>25</em></button><button data-category="平台规范">平台规范 <em>22</em></button></div><div class="sensitive-table-wrap"><table class="sensitive-table"><thead><tr><th>敏感词/表达</th><th>分类</th><th>风险等级</th><th>替换建议</th><th>命中次数</th><th>状态</th><th>操作</th></tr></thead><tbody id="sensitiveRows">${[['保证治愈','效果承诺','高','可改为“治疗效果因个体情况而异”','68'],['百分之百胜诉','效果承诺','高','可改为“将依法尽力维护当事人权益”','54'],['本身就是非法行医','违法定性','高','可改为“可能涉嫌违规执业”','47'],['绝对安全','绝对化表述','高','可改为“风险相对可控”','43'],['全网第一','绝对化表述','中','删除排名描述或提供客观依据','31'],['零风险','医疗广告','高','可改为“存在一定风险，请充分评估”','29'],['包赔','平台规范','中','说明具体责任认定条件','18'],['立刻见效','医疗广告','中','可改为“效果和时间因人而异”','16']].map((r,i)=>sensitiveRow(r,i)).join('')}</tbody></table></div></section>`),
  video: () => createPage('视频生成', '合成数字人、声音、字幕与品牌视觉。', `<div class="editor-grid"><article class="video-canvas"><div class="video-glow"></div><span class="video-tag">9:16 · 1080P</span><div class="lawyer"><span>张</span></div><h3>做医美失败，只能自认倒霉吗？</h3><div class="caption">保存好病历、付款凭证与沟通记录</div></article><article class="panel form-card"><label>当前脚本</label><div class="script-preview">做医美失败了，只能自认倒霉吗？当然不是。今天用一分钟告诉你，医疗美容纠纷应该如何正确维权……</div><label>生成配置</label><div class="config-list"><p><span>数字人</span><b>张律师 · 专业版</b></p><p><span>声音</span><b>沉稳男声</b></p><p><span>字幕</span><b>高亮关键词</b></p><p><span>背景</span><b>现代律所</b></p></div><button class="primary wide" id="renderVideo">${icons.video} 开始合成视频</button><div class="render-progress" id="renderProgress"><i></i><span>准备就绪</span></div></article></div>`),
  content: () => createPage('内容资产', '管理脚本、视频和多平台发布状态。', `<article class="panel recent"><div class="toolbar"><div class="search">⌕ <input placeholder="搜索内容标题" /></div><div class="chips"><button class="chip active">全部</button><button class="chip">已发布</button><button class="chip">审核中</button></div><button class="primary small">${icons.plus} 新建内容</button></div>${tableMarkup([...recent,...recent.slice(0,2)])}</article>`),
  compliance: () => createPage('合规中心', '发布前自动识别法律表述与平台规范风险。', `<div class="editor-grid"><article class="panel form-card"><label>待检测脚本</label><textarea class="compliance-text">根据《医疗美容服务管理办法》，医美机构必须取得医疗机构执业许可证。若机构或操作人员无法提供相应资质，可能涉嫌违规执业。建议消费者保存术前术后照片、沟通记录、付款凭证与完整病历。</textarea><button class="primary wide" id="runCheck">${icons.shield} 开始智能检测</button></article><article class="panel score-card" id="checkResult"><div class="score-ring"><strong>—</strong><span>合规评分</span></div><h3>等待检测</h3><p>预计 10 秒完成法规引用、绝对化表述和效果承诺检查</p></article></div>`)
}

function createPage(title, subtitle, content) { return `<section class="sub-hero reveal"><span class="eyebrow"><i></i> TIANWAI LEGAL AI</span><h1>${title}</h1><p>${subtitle}</p></section><section class="reveal delay-1">${content}</section>` }
function tableMarkup(rows) { return `<div class="table-wrap"><table><thead><tr><th>内容标题</th><th>类型</th><th>时长</th><th>发布平台</th><th>状态</th><th></th></tr></thead><tbody>${rows.map(r=>`<tr><td><div class="title-cell"><span>${icons.video}</span><b>${r[0]}</b></div></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><span class="status ${r[5]}"><i></i>${r[4]}</span></td><td><button class="icon-btn">${icons.more}</button></td></tr>`).join('')}</tbody></table></div>` }
function sensitiveRow(r, i=0) { return `<tr data-category="${r[1]}"><td><div class="term-name"><b>${r[0]}</b><small>${i%2?'平台规则':'天外内置规则'}</small></div></td><td><span class="term-category">${r[1]}</span></td><td><span class="risk-level ${r[2]==='高'?'high':'medium'}"><i></i>${r[2]}风险</span></td><td><span class="replacement">${r[3]}</span></td><td>${r[4]}</td><td><button class="term-switch active"><i></i></button></td><td><button class="term-edit">编辑</button><button class="term-delete">删除</button></td></tr>` }

document.querySelector('#app').innerHTML = `<aside><div class="brand"><div class="logo-mark">天</div><div><strong>天外说法</strong><span>TIANWAI LEGAL AI</span></div></div><button class="create-main" data-side-go="script">${icons.plus}<b>创建视频</b></button><nav>${nav.map(([id,ico,label])=>`<button data-page="${id}" class="${id==='dashboard'?'active':''}">${icons[ico]}<span>${label}</span></button>`).join('')}</nav><div class="side-bottom"><div class="enterprise"><b>天外团队版</b><span>多人协作 · 合规知识库</span><button>了解详情</button></div><button class="profile"><span class="avatar">张</span><div><b>张律师团队</b><small>专业版</small></div>${icons.more}</button></div></aside><main><header><button class="mobile-menu">☰</button><div class="breadcrumb"><strong id="crumb">首页</strong></div><div class="header-actions"><button class="enterprise-btn">◆ 企业服务</button><button class="help">使用指南</button><button class="login-btn">张律师</button></div></header><div id="page" class="page-container"></div></main><div class="modal-root" id="modalRoot"></div><div class="toast" id="toast"></div>`

let current = 'dashboard'
let humanDraft = { name: '我的数字人', specialty: '专业法律解读', voice: '沉稳专业男声', image: '' }

function openHumanCreator() {
  const root = document.querySelector('#modalRoot')
  root.innerHTML = `<div class="modal-mask"><section class="human-modal"><button class="modal-close">×</button><div class="wizard-head"><span>TIANWAI DIGITAL HUMAN</span><h2>创建我的数字人</h2><p>上传清晰正面形象，约 3 分钟完成专属数字分身</p><div class="wizard-steps"><i class="active">1</i><b></b><i>2</i><b></b><i>3</i></div></div><div class="wizard-body" id="wizardBody"></div></section></div>`
  root.classList.add('open')
  root.querySelector('.modal-close').onclick = closeHumanCreator
  root.querySelector('.modal-mask').onclick = e => { if (e.target.classList.contains('modal-mask')) closeHumanCreator() }
  renderHumanStep(1)
}

function closeHumanCreator() {
  const root = document.querySelector('#modalRoot')
  root.classList.remove('open')
  root.innerHTML = ''
}

function openSensitiveCreator() {
  const root=document.querySelector('#modalRoot')
  root.innerHTML=`<div class="modal-mask"><section class="human-modal sensitive-modal"><button class="modal-close">×</button><div class="wizard-head"><span>CONTENT SAFETY</span><h2>新增敏感词</h2><p>新规则将应用于 AI 脚本生成和发布前合规检查</p></div><div class="wizard-body sensitive-form"><label>敏感词或表达<input id="newTerm" placeholder="例如：保证胜诉"></label><div class="field-row"><label>所属分类<select id="newCategory"><option>绝对化表述</option><option>效果承诺</option><option>违法定性</option><option>医疗广告</option><option>平台规范</option></select></label><label>风险等级<select id="newRisk"><option>高</option><option>中</option></select></label></div><label>替换建议<textarea id="newReplacement" placeholder="输入更合规的建议表达"></textarea></label><div class="wizard-actions"><button class="secondary modal-cancel">取消</button><button class="primary save-term">保存并启用</button></div></div></section></div>`
  root.classList.add('open');root.querySelector('.modal-close').onclick=closeHumanCreator;root.querySelector('.modal-cancel').onclick=closeHumanCreator
  root.querySelector('.save-term').onclick=()=>{const term=root.querySelector('#newTerm').value.trim();if(!term){toast('请输入敏感词');return}const category=root.querySelector('#newCategory').value;const risk=root.querySelector('#newRisk').value;const replacement=root.querySelector('#newReplacement').value.trim()||'建议结合具体语境修改';document.querySelector('#sensitiveRows')?.insertAdjacentHTML('afterbegin',sensitiveRow([term,category,risk,replacement,'0'],1));closeHumanCreator();bindSensitiveEvents();toast('敏感词已新增并启用')}
}

function bindSensitiveEvents() {
  document.querySelectorAll('.term-switch').forEach(b=>b.onclick=()=>{b.classList.toggle('active');toast(b.classList.contains('active')?'规则已启用':'规则已停用')})
  document.querySelectorAll('.term-delete').forEach(b=>b.onclick=()=>{b.closest('tr').remove();toast('敏感词已删除')})
  document.querySelectorAll('.term-edit').forEach(b=>b.onclick=()=>toast('可通过新增面板修改词条规则'))
}

function setWizardStep(step) {
  document.querySelectorAll('.wizard-steps i').forEach((el, i) => el.classList.toggle('active', i < step))
}

function renderHumanStep(step) {
  const body = document.querySelector('#wizardBody')
  setWizardStep(step)
  if (step === 1) {
    body.innerHTML = `<div class="human-form-grid"><label class="photo-uploader"><input type="file" id="humanPhoto" accept="image/*"><div class="upload-preview ${humanDraft.image?'has-image':''}" style="${humanDraft.image?`background-image:url('${humanDraft.image}')`:''}">${humanDraft.image?'':icons.plus+'<b>上传正面形象照</b><span>支持 JPG / PNG，建议半身照</span>'}</div></label><div class="human-fields"><label>数字人名称<input id="humanName" value="${humanDraft.name}" maxlength="16"></label><label>专业领域<select id="humanSpecialty"><option>专业法律解读</option><option>医疗纠纷</option><option>企业法务</option><option>婚姻家事</option><option>劳动争议</option></select></label><div class="capture-tip"><b>拍摄建议</b><p>人物正对镜头、光线均匀、五官无遮挡；避免多人照片和复杂背景。</p></div></div></div><div class="wizard-actions"><button class="secondary modal-cancel">取消</button><button class="primary modal-next">下一步：配置声音</button></div>`
    body.querySelector('#humanPhoto').onchange = e => { const file=e.target.files[0]; if(!file)return; const reader=new FileReader(); reader.onload=()=>{humanDraft.image=reader.result; renderHumanStep(1)}; reader.readAsDataURL(file) }
    body.querySelector('.modal-cancel').onclick = closeHumanCreator
    body.querySelector('.modal-next').onclick = () => { humanDraft.name=body.querySelector('#humanName').value.trim()||'我的数字人'; humanDraft.specialty=body.querySelector('#humanSpecialty').value; renderHumanStep(2) }
  } else if (step === 2) {
    body.innerHTML = `<div class="voice-config"><h3>选择数字人声音</h3><p>后续可在声音库随时更换或克隆本人声音</p><div class="voice-options">${['沉稳专业男声','知性讲解女声','权威法务男声','亲和咨询女声'].map((v,i)=>`<button class="${humanDraft.voice===v?'selected':''}" data-voice="${v}"><i>▶</i><span><b>${v}</b><small>${i%2?'自然亲和':'专业可信'} · 普通话</small></span><em>试听</em></button>`).join('')}</div><label class="gesture-label">口播风格<select id="gesture"><option>自然专业</option><option>沉稳权威</option><option>亲和讲解</option><option>坚定有力</option></select></label></div><div class="wizard-actions"><button class="secondary modal-back">上一步</button><button class="primary modal-next">生成数字人</button></div>`
    body.querySelectorAll('.voice-options button').forEach(b=>b.onclick=()=>{humanDraft.voice=b.dataset.voice;body.querySelectorAll('.voice-options button').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');toast(`正在试听：${b.dataset.voice}`)})
    body.querySelector('.modal-back').onclick=()=>renderHumanStep(1)
    body.querySelector('.modal-next').onclick=()=>renderHumanStep(3)
  } else {
    body.innerHTML = `<div class="creating-human"><div class="creation-orb">${icons.user}</div><h3>正在生成 ${humanDraft.name}</h3><p>正在处理形象、口型模型与声音配置…</p><div class="creation-progress"><i></i></div><span id="creationStatus">形象检测 20%</span></div>`
    let n=20; const timer=setInterval(()=>{n+=20;body.querySelector('.creation-progress i').style.width=n+'%';body.querySelector('#creationStatus').textContent=n<100?`模型训练 ${n}%`:'生成完成';if(n>=100){clearInterval(timer);setTimeout(finishHumanCreation,350)}},350)
  }
}

function finishHumanCreation() {
  const body=document.querySelector('#wizardBody')
  setWizardStep(3)
  body.innerHTML=`<div class="human-success"><div class="success-avatar" style="${humanDraft.image?`background-image:url('${humanDraft.image}')`:''}">${humanDraft.image?'':'天'}</div><span>✓ 创建完成</span><h3>${humanDraft.name}</h3><p>${humanDraft.specialty} · ${humanDraft.voice}</p><div class="wizard-actions"><button class="secondary create-another">继续创建</button><button class="primary use-created">立即使用</button></div></div>`
  body.querySelector('.create-another').onclick=()=>{humanDraft={name:'我的数字人',specialty:'专业法律解读',voice:'沉稳专业男声',image:''};renderHumanStep(1)}
  body.querySelector('.use-created').onclick=()=>{const grid=document.querySelector('.library-full');if(grid){const card=document.createElement('article');card.className='human-tile created-tile';card.innerHTML=`<div class="human-photo created-photo" style="${humanDraft.image?`background-image:url('${humanDraft.image}')!important;background-size:cover!important;background-position:center!important`:''}"><i class="live-dot"></i><button>▶</button></div><h3>${humanDraft.name}</h3><p>${humanDraft.specialty} · 我的数字人</p>`;grid.prepend(card)}closeHumanCreator();toast('数字人已加入「我的数字人」')}
}

function render(id) {
  current = id
  document.querySelector('#page').innerHTML = pageTemplates[id]()
  document.querySelector('#crumb').textContent = nav.find(n=>n[0]===id)[2]
  document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active', b.dataset.page===id))
  document.querySelector('aside').classList.remove('open')
  bindPageEvents()
}
function toast(msg) { const el=document.querySelector('#toast'); el.textContent=msg; el.classList.add('show'); setTimeout(()=>el.classList.remove('show'),2200) }
function buildLegalScript(direction, topic, style) {
  const scripts = {
    '医疗纠纷': [`${topic} 先别急着下结论，关键要看诊疗行为、损害后果与因果关系。`,'最近一位当事人在接受治疗后出现明显不适，但院方认为属于正常风险。双方争议的核心，是诊疗过程是否符合规范。','建议第一时间复印并封存完整病历，保存检查报告、缴费凭证和沟通记录。必要时通过专业鉴定明确医疗过错及参与度。','先固定证据，再选择协商、行政投诉或诉讼路径。具体责任仍需结合病历与鉴定意见判断。'],
    '医美风险': [`${topic} 医美不是普通消费，遇到问题要同时从医疗规范和消费者权益两个角度处理。`,'消费者接受项目后发现效果与承诺明显不符，同时无法确认操作人员是否具备相应资质。','先核查机构执业许可、人员资质和项目范围，再保存术前术后照片、合同、付款凭证及宣传页面。夸大效果和资质缺失都可能构成重要维权依据。','不要急于接受私下退款条件，先把证据保存完整，再向属地卫健部门或市场监管部门反映。'],
    '法规解读': [`${topic} 这项规则真正影响的，不只是机构，也关系到每一位服务使用者。`,'新规进一步强调主体责任、信息留痕和个人信息保护，对业务流程提出了更细化的要求。','机构需要完善授权机制、操作记录和风险告知；个人则应关注授权范围、信息用途与撤回渠道。','建议对照正式文件逐项检查现有流程。本文仅作一般性解读，具体适用以现行规定和实际场景为准。'],
    '热点评论': [`${topic} 热点背后真正值得关注的，是技术、平台与专业责任之间的边界。`,'从公开信息看，事件可能同时涉及服务合同、平台审核以及专业注意义务等多个问题。','判断责任不能只看结果，还要看各方是否尽到合理提示、审核和风险控制义务，以及用户是否获得充分知情。','理性讨论应以完整事实为基础。在权威调查结果公布前，不宜对任何一方作绝对化判断。'],
    '企业法务': [`${topic} 企业真正的风险，往往不在签约当天，而在条款落地之后。`,'不少企业使用通用模板，却没有结合业务流程明确交付标准、验收节点和违约责任。','建议重点检查合同主体、付款条件、知识产权、保密义务、解除条件与争议解决条款，并保留全过程履约记录。','合同不是签完就结束，持续的履约管理和证据留存同样重要。'],
    '婚姻家事': [`${topic} 家事问题看似讲感情，真正处理时仍然要回到证据和法律规则。`,'实践中，财产来源、出资情况、共同生活安排和子女照护事实，都会影响最终判断。','建议保存付款记录、产权资料、日常照护证明及双方沟通内容。涉及重大财产时，不要仅依赖口头约定。','每个家庭情况不同，处理前应先梳理事实与诉求，再选择协商、调解或诉讼方案。']
  }
  const parts = scripts[direction] || scripts['医疗纠纷']
  return `<div class="result-head"><span class="ai-chip">${direction} · ${style}</span><b>约 60 秒</b></div><div class="generated"><span>黄金开场 · 5s</span><p>${parts[0]}</p><span>情境展开 · 15s</span><p>${parts[1]}</p><span>法律分析 · 28s</span><p>${parts[2]}</p><span>行动建议 · 12s</span><p>${parts[3]}</p></div><button class="primary wide" data-go="human">使用此脚本生成视频 ${icons.arrow}</button>`
}
function bindTopicSuggestions() {
  document.querySelectorAll('#topicSuggestions button').forEach(b=>b.onclick=()=>{document.querySelector('#topic').value=b.textContent;document.querySelectorAll('#topicSuggestions button').forEach(x=>x.classList.remove('active'));b.classList.add('active')})
}
function bindPageEvents() {
  document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>render(b.dataset.go))
  document.querySelectorAll('.chips .chip').forEach(b=>b.onclick=()=>{b.parentElement.querySelectorAll('.chip').forEach(x=>x.classList.remove('active'));b.classList.add('active')})
  document.querySelectorAll('.big-tabs, .asset-tabs, .filter-tabs').forEach(group=>group.querySelectorAll('button').forEach(b=>b.onclick=()=>{group.querySelectorAll('button').forEach(x=>x.classList.remove('active'));b.classList.add('active')}))
  document.querySelectorAll('.voice-play').forEach(b=>b.onclick=()=>{b.textContent=b.textContent==='▶'?'■':'▶';toast(b.textContent==='■'?'正在试听声音':'已停止试听')})
  document.querySelectorAll('.use-voice,.trend-action,.new-folder,.dropzone,.save-knowledge').forEach(b=>b.onclick=()=>toast('功能演示已触发'))
  document.querySelector('.create-human')?.addEventListener('click', openHumanCreator)
  document.querySelectorAll('.human-main-tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.human-main-tabs button').forEach(x=>x.classList.remove('active'));b.classList.add('active');if(b.textContent.includes('我的')&&!document.querySelector('.created-tile'))toast('暂未创建数字人，点击右侧按钮开始创建')})
  document.querySelectorAll('.filter-line').forEach(line=>line.querySelectorAll('button').forEach(b=>b.onclick=()=>{line.querySelectorAll('button').forEach(x=>x.classList.remove('active'));b.classList.add('active')}))
  document.querySelector('.human-search input')?.addEventListener('input',e=>{const q=e.target.value.trim();document.querySelectorAll('.human-library-page .human-tile').forEach(card=>card.style.display=!q||card.dataset.name?.includes(q)?'':'none')})
  document.querySelectorAll('.favorite').forEach(b=>b.onclick=e=>{e.stopPropagation();b.classList.toggle('active');b.textContent=b.classList.contains('active')?'♥':'♡'})
  document.querySelectorAll('.human-photo>button').forEach(b=>b.onclick=()=>{b.textContent=b.textContent==='▶'?'■':'▶';toast(b.textContent==='■'?'正在预览数字人口播':'已停止预览')})
  document.querySelector('.add-sensitive')?.addEventListener('click',openSensitiveCreator)
  document.querySelector('.import-terms')?.addEventListener('click',()=>toast('请选择 CSV 或 Excel 文件批量导入'))
  document.querySelectorAll('.sensitive-tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.sensitive-tabs button').forEach(x=>x.classList.remove('active'));b.classList.add('active');const category=b.dataset.category;document.querySelectorAll('#sensitiveRows tr').forEach(row=>row.style.display=category==='全部'||row.dataset.category===category?'':'none')})
  document.querySelector('.sensitive-search input')?.addEventListener('input',e=>{const q=e.target.value.trim();document.querySelectorAll('#sensitiveRows tr').forEach(row=>row.style.display=!q||row.textContent.includes(q)?'':'none')})
  bindSensitiveEvents()
  document.querySelectorAll('.avatar-card').forEach(c=>c.onclick=()=>{document.querySelectorAll('.avatar-card').forEach(x=>x.classList.remove('selected'));c.classList.add('selected');toast('数字人形象已切换')})
  document.querySelector('#quickGenerate')?.addEventListener('click',()=>{toast('已创建新脚本任务'); setTimeout(()=>render('script'),500)})
  document.querySelectorAll('.direction-chips .chip').forEach(b=>b.onclick=()=>{document.querySelectorAll('.direction-chips .chip').forEach(x=>x.classList.remove('active'));b.classList.add('active');const preset=directionPresets[b.dataset.direction];document.querySelector('#topic').value=preset.topics[0];document.querySelector('#narrativeStyle').value=preset.style;document.querySelector('#topicSuggestions').innerHTML=preset.topics.map(t=>`<button>${t}</button>`).join('');bindTopicSuggestions()})
  bindTopicSuggestions()
  document.querySelector('#generateScript')?.addEventListener('click',e=>{const direction=document.querySelector('.direction-chips .chip.active')?.dataset.direction||'医疗纠纷';const topic=document.querySelector('#topic').value.trim()||directionPresets[direction].topics[0];const style=document.querySelector('#narrativeStyle').value;e.currentTarget.innerHTML='<span class="loader"></span> AI 正在创作';e.currentTarget.disabled=true;setTimeout(()=>{document.querySelector('#scriptResult').innerHTML=buildLegalScript(direction,topic,style);e.currentTarget.innerHTML=`${icons.spark} 重新生成口播脚本`;e.currentTarget.disabled=false;document.querySelector('#scriptResult [data-go]').onclick=()=>render('human');toast(`${direction}脚本生成完成`)},900)})
  document.querySelector('#renderVideo')?.addEventListener('click',e=>{const p=document.querySelector('#renderProgress');e.currentTarget.disabled=true;p.classList.add('active');let n=0;const t=setInterval(()=>{n+=10;p.querySelector('i').style.width=n+'%';p.querySelector('span').textContent=n<100?`正在合成 ${n}%`:'视频生成完成';if(n===100){clearInterval(t);e.currentTarget.disabled=false;toast('视频已保存到内容资产')}},180)})
  document.querySelector('#runCheck')?.addEventListener('click',()=>{const r=document.querySelector('#checkResult');r.classList.add('checking');setTimeout(()=>{r.innerHTML='<div class="score-ring good"><strong>92</strong><span>合规评分</span></div><h3>整体风险较低</h3><div class="risk-list"><p><i>✓</i><span><b>法规引用准确</b><small>引用名称与适用场景无异常</small></span></p><p><i>!</i><span><b>1 处建议优化</b><small>建议补充“具体情况以专业判断为准”</small></span></p></div>';r.classList.remove('checking');toast('合规检测完成')},1000)})
}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>render(b.dataset.page))
document.querySelector('[data-side-go]').onclick=()=>render('script')
document.querySelector('.mobile-menu').onclick=()=>document.querySelector('aside').classList.toggle('open')
render(current)
