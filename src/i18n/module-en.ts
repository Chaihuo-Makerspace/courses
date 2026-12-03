// English — 模块文案译文。key 是 `src/data/modules.ts` 里的中文原文（逐字匹配），
// 按原文在数据里首次出现的模块分组。改中文原文时必须同步改这里的 key。
export const enDict: Record<string, string> = {
  // ── L1 / L2 / L3 层级说明（levelMeta） ──

  // ── M0 ──
  零基础智能硬件入门: 'Smart Hardware Fundamentals',
  '零基础入门课。三套硬件由浅入深：Grove 做感知，Wio Terminal 做交互，XIAO 做图像识别。':
    'Entry course for complete beginners. Three hardware platforms in increasing depth: Grove for sensing, Wio Terminal for interaction, XIAO for image recognition.',
  '用中文告诉 AI 你想做什么，AI 写代码、编译、烧录。零编程基础，也能做出自己的智能硬件作品。':
    'Describe what you want to build in plain words — AI handles the code, compilation, and flashing. No prior coding experience needed to create your own smart hardware.',
  零编程基础: 'Zero Coding Foundation',
  '学生不会写代码、合格师资少、从创意到原型容易断层——硬件启蒙常常卡在「先学会编程」这道门槛上。M0 拿掉这道门槛，让学生直接把精力放在创意与作品本身。':
    'Students often don\'t code, qualified instructors are rare, and prototypes often stall between idea and reality — hardware learning gets stuck behind the barrier of "learn to code first." M0 removes that barrier, letting students focus directly on their own ideas and projects.',
  入门: 'Beginner',
  '半天起 · 完整版 16–20 小时': 'Half Day Minimum · Full Version 16–20 Hours',
  无: 'None',
  高校通识课: 'University General Education',
  创客训练营: 'Maker Bootcamp',
  'K12 课后服务 / 四点半课堂': 'K12 After-School Program / 4:30 Classroom',
  '科技节 · 双创周': 'Tech Festival · Innovation Week',
  教师工作坊: 'Teacher Workshop',
  企业创新体验: 'Enterprise Innovation Experience',
  柴火基地车巡游: 'Chaihuo Mobile Base Vehicle Tour',
  学生不会写代码: "Students Can't Code",
  合格师资极少: 'Qualified Teachers Are Scarce',
  创意到原型断层: 'Idea-to-Prototype Gap',
  'Grove 套件': 'Grove Kit',
  'AI 辅助编程 5 大法则': '5 Principles of AI-Assisted Programming',
  '感知→逻辑→输出 心智模型': 'Sense→Logic→Output Mental Model',
  'BMAD 五角色项目工作流': 'BMAD 5-Role Project Workflow',
  'SenseCraft AI 无代码模型部署': 'SenseCraft AI No-Code Model Deployment',
  零基础学生: 'Zero-Baseline Students',
  高校通识课教师: 'University General Education Teachers',
  创客训练营学员: 'Maker Bootcamp Students',
  企业创新体验学员: 'Corporate Innovation Participants',
  第一个可运行的智能硬件原型: 'First Runnable Smart Hardware Prototype',
  '一个有结构的完整项目（如智能番茄钟）':
    'A Structured Complete Project (e.g., Smart Pomodoro Timer)',
  '边缘 AI 图像分类 demo': 'Edge AI Image Classification Demo',
  难度: 'Difficulty',
  时长: 'Duration',
  '完整版 16–20 小时': 'Full Version 16–20 Hours',
  最短形态: 'Shortest Format',
  '半天 2 小时': 'Half Day · 2 Hours',
  排课形态: 'Teaching Format',
  '3 层 6 种': '3 Layers, 6 Types',
  硬件平台: 'Hardware Platform',
  'A/B/C 三层 · Grove / Wio Terminal / XIAO': 'A/B/C Three Layers · Grove / Wio Terminal / XIAO',
  'AI 编程': 'AI Coding',
  'Codecraft 云端 + aily-blockly 本地': 'Codecraft Cloud + aily-blockly Local',
  '11 模块一体式底板 · 免焊接': '11-Module Integrated Board · No Soldering',
  '2.4″ 彩屏 + 摇杆 + 按键': '2.4″ Color Screen + Joystick + Buttons',
  '拇指盖大小 + 摄像头 + 麦克风': 'Thumbnail-Sized + Camera + Microphone',
  'Grove 40 合一备料池': 'Grove 40-in-1 Parts Pool',
  '分组共用 · 做项目时自由取用': 'Group Shared · Freely Access During Projects',
  '感知 → 逻辑 → 输出': 'Sense → Logic → Output',
  '拿到任何一个智能产品，能立刻拆解出「它感知什么、怎么判断、输出什么」，并画出自己的系统草图。':
    'Pick up any smart product and immediately deconstruct "what it senses, how it judges, what it outputs", and draw your own system sketch.',
  把想法说清楚: 'Articulate Your Ideas',
  '把「我想做个提醒喝水的东西」变成 AI 能精确理解的结构化需求：输入 / 逻辑 / 输出 / 边界。':
    'Turn "I want to make a water reminder" into a structured requirement AI can precisely understand: input / logic / output / boundaries.',
  '和 AI 协作': 'Collaborate with AI',
  'AI 辅助编程 5 大法则：一次只改一件事、报错原样贴回去、先跑通再优化、让 AI 解释、留住能用的版本。':
    '5 Principles of AI-Assisted Programming: Change one thing at a time, paste error messages back verbatim, get it working first then optimize, ask AI to explain, and keep the version that works.',
  'BMAD 五角色工作流': 'BMAD 5-Role Workflow',
  '用 PM / UX / 架构 / 开发 / 测试 五个角色分步驱动 AI，把「能跑」的原型做成「有结构、能维护」的项目。':
    'Use PM/UX/Architecture/Development/Testing five roles to drive AI step by step, transforming a "running" prototype into a "structured, maintainable" project.',
  调试与迭代: 'Debug & Iterate',
  '看得懂报错、找得到问题、改得动作品；知道卡住时的三步求助法——问 AI、问同桌、问老师。':
    'Understand errors, find problems, fix your work; know the 3-step help method when stuck — ask AI, ask a classmate, ask the teacher.',
  记录与讲述: 'Document & Present',
  '写创客日志、录 30 秒演示视频、用 2 分钟把「痛点 → 方案 → 演示 → 价值」讲给陌生人听。':
    'Write maker journal, record 30-second demo video, present "pain point → solution → demo → value" to a stranger in 2 minutes.',
  'BMAD 是一套通用的工程思考习惯。无论是做课题、写方案还是组织活动，都能用这套流程。掌握了拆解与协同的逻辑，即便以后更换工具，这套方法依然管用。':
    'BMAD is a general engineering habit of mind. Whether doing research, writing proposals, or organizing events, the same framework applies. Once you grasp the logic of breakdown and collaboration, the problem-solving methodology remains practical even as tools change.',
  '浏览器 · 零安装 · 5 分钟见效': 'Browser · Zero Install · Results in 5 Minutes',
  完全新手: 'Complete Beginner',
  能跑通: 'Can Make It Run',
  '桌面 · 工程化 · 作品永久属于自己': 'Desktop · Engineered · Project Permanently Yours',
  能改代码: 'Can Modify Code',
  能造工程: 'Can Build Engineering Projects',
  能带走继续做: 'Take It Home & Continue',
  '关键转折点 · 模块 8': 'Key Turning Point · Module 8',
  'Codecraft 的作品保存在云端，离线时无法打开；aily-blockly 则让学生第一次在本地保存完整的工程文件，可以随时离线修改、长期迭代。':
    'Codecraft projects are saved in the cloud and unavailable offline; aily-blockly gives students complete project files locally for the first time, allowing offline modifications and long-term iteration.',
  '另需 SenseCraft AI（无代码部署与训练视觉模型，用于模块 5 与视觉体验课，需外网），以及一套 15 章的中文开源教材（免费，结课后可长期自学）。':
    'Additionally requires SenseCraft AI (no-code visual model deployment & training, for Module 5 & Vision Taster, needs internet), 15-chapter Chinese textbook (open-source, free, for long-term self-study after course).',
  环境感知: 'Environmental Sensing',
  '11 个模块一体式底板：OLED 屏、按键、旋钮、蜂鸣器、LED、光线／温湿度／气压／声音／加速度传感器。免焊接、免面包板。第一个「感知→逻辑→输出」联动作品。':
    '11-module integrated board: OLED display, buttons, knob, buzzer, LED, light / temperature-humidity / air pressure / sound / accelerometer sensors. No soldering, no breadboard. Your first "Sense → Logic → Output" closed-loop project.',
  'Grove Beginner Kit 一体式底板': 'Grove Beginner Kit Integrated Board',
  交互设计: 'Interaction Design',
  '2.4 寸彩屏 + 三向摇杆 + 三按键 + 内置加速度计 + Grove 接口的掌上开发板。做带界面的人机交互作品：智能番茄钟、水平仪、体感小游戏。':
    'A handheld dev board with a 2.4-inch color screen, 3-axis joystick, 3 buttons, built-in accelerometer, and Grove interface. Build interactive HMI projects: smart Pomodoro timer, spirit level, motion-based mini-games.',
  'Wio Terminal 掌上开发板': 'Wio Terminal Handheld Dev Board',
  视觉智能: 'Visual Intelligence',
  '拇指盖大小主控 + OV2640 摄像头 + 数字麦克风 + SD 卡槽，配扩展板、蜂鸣器、mini 风扇。端侧 AI：图像分类、人脸／物体检测。':
    'Thumbnail-sized main controller + OV2640 camera + digital microphone + SD card slot, with expansion board, buzzer, mini fan. Edge AI: image classification, face/object detection.',
  'XIAO ESP32S3 Sense 与扩展配件': 'XIAO ESP32S3 Sense & Expansion Accessories',
  '＋ Grove 40 合一扩展套件（分组共用备料池）':
    '+ Grove 40-in-1 Expansion Kit (shared parts pool for groups)',
  '超声波测距、水位、土壤湿度、震动、舵机、继电器、MP3、RGB 灯带…… 做自己的项目时自由取用，不受「套件里只有这几个模块」的限制。':
    'Ultrasonic ranging, water level, soil moisture, vibration, servo, relay, MP3, RGB LED strip... freely access when building your own project, unrestricted by "only these modules in the kit".',
  '完整版 · 周课排': 'Full Version · Weekly Schedule',
  '10 次 × 2h': '10 Sessions × 2h',
  周课: 'Weekly',
  '完整版 · 课后排': 'Full Version · After-School Schedule',
  '16 次 × 1h': '16 Sessions × 1h',
  课后: 'After-School',
  '完整版 · 集训排': 'Full Version · Intensive Schedule',
  '4–5 天 × 4h': '4–5 Days × 4h',
  集训: 'Bootcamp',
  '4–5天': '4–5 Days',
  马拉松版: 'Marathon Edition',
  '2 天 · 12–14h': '2 Days · 12–14h',
  马拉松: 'Marathon',
  '2天': '2 Days',
  编程体验课: 'Coding Taster Session',
  '半天 · 2h': 'Half Day · 2h',
  编程: 'Programming',
  视觉体验课: 'Vision Taster Session',
  视觉: 'Vision',
  完整版: 'Full Version',
  含结课项目: 'Includes final project',
  '16–20h · M0-A + B + C + 备料池': '16–20h · M0-A + B + C + Parts Pool',
  周课排: 'Weekly Schedule',
  '10 次 × 2 小时 · 20h': '10 Sessions × 2 hours · 20h',
  '社团课、周末营、每周一次的常规课程': 'Club Classes, Weekend Camps, Weekly Regular Courses',
  课后排: 'After-School Schedule',
  '16 次 × 1 小时 · 16h': '16 Sessions × 1 hour · 16h',
  '课后服务 / 四点半课堂等单节偏短的时段':
    'After-School Programs / 4:30 Classes with Shorter Sessions',
  集训排: 'Intensive Schedule',
  '4–5 天 × 4 小时 · 16–20h': '4–5 Days × 4 hours · 16–20h',
  '寒暑假冬夏令营、驻校集训周': 'Winter/Summer Camps, On-Campus Bootcamp Weeks',
  'Codecraft + aily-blockly + SenseCraft AI · 10 个模块全覆盖':
    'Codecraft + aily-blockly + SenseCraft AI · Full coverage of 10 modules',
  结课项目精简版: 'Shortened final project',
  '2 天 · 12–14h · 仅 M0-A + 备料池': '2 Days · 12–14h · M0-A + Parts Pool only',
  'Day 1 上午': 'Day 1 Morning',
  '模块 1 + 2': 'Module 1 + 2',
  '不可能挑战 → Grove 感知链路打通 → 3 个小作品':
    'Impossible Challenge → Grove Sensing Loop → 3 Mini Projects',
  'Day 1 下午': 'Day 1 Afternoon',
  '模块 6 + 4（BMAD 精简）': 'Module 6 + 4 (BMAD Lite)',
  '找一个真问题 → 组队选题 → PRD': 'Find a Real Problem → Team Topic Selection → PRD',
  'Day 2 上午': 'Day 2 Morning',
  '模块 7': 'Module 7',
  '备料池选型 → 原型冲刺 → MVP v0.1': 'Parts Pool Selection → Prototype Sprint → MVP v0.1',
  'Day 2 下午': 'Day 2 Afternoon',
  '模块 9 + 10': 'Module 9 + 10',
  '迭代 → 文档 → 30 秒视频 → 路演': 'Iterate → Document → 30s Video → Demo',
  '集训期间专注单一硬件平台，集中精力于创意实现、原型制作与文档交付。建议助教配比 1:5–6。':
    'Focus on a single hardware platform during intensive training, concentrating time on creative implementation, prototyping and documentation. Recommended teaching assistant ratio: 1:5–6.',
  体验课: 'Taster Session',
  不含结课项目: 'No final project',
  '半天 2h · 零安装 · 单一硬件': 'Half Day 2h · Zero Install · Single Hardware',
  '体验「用 AI 辅助创作」：2 小时内独立完成智能番茄钟原型，完整走通 BMAD 流程。':
    'Experience AI-assisted creation: build a working smart pomodoro timer prototype independently in 2 hours, walking through the full BMAD workflow.',
  '体验「边缘端侧 AI」：无需编写代码，直观完成属于自己的视觉识别模型训练与部署。':
    'Experience Edge AI: train and deploy your own visual recognition model with zero coding required.',
  '两门可合并成一个整天（4h）体验日：上午编程、下午视觉，覆盖生成式 AI + 端侧 AI 两条主线。':
    'Two sessions can combine into a full-day (4h) experience: morning coding, afternoon vision, covering both generative AI and edge AI tracks.',
  '编程体验课是柴火基地车全国巡游的标配工作坊。零安装、单一硬件、2 小时做完一个作品、断网只是慢不会废场——这四条正是「车到人到、当天开课」最需要的性质。柴火基地车上的分工：快闪一站 → 编程体验课；驻校两天 → 马拉松版；有网络且做 AI 主题 → 视觉体验课。':
    'The Coding Taster is the standard workshop for the Chaihuo Mobile Base Vehicle national tour. Zero install, single hardware, 2-hour closed loop, offline only slows down but won\'t cancel — these four properties are exactly what "arrive and teach same day" requires. Division of work on the Chaihuo Mobile Base Vehicle: pop-up stop → Coding Taster; two-day campus stay → Marathon; with internet and AI theme → Vision Taster.',
  '选课后排（16×1h）前请注意：16 × 1h = 16 小时，比周课排的 20 小时少 4 小时；每节固定开销（开机、发设备、连线、收纳）约 10 分钟，节数越多损耗越大——实际动手时间约 13h vs 18h。取舍是真实的：FP 迭代从两轮压到一轮，发布会 1 小时偏紧，建议争取双节连堂。':
    "Before choosing After-School Schedule (16×1h): 16 × 1h = 16 hours, 4 hours less than Weekly Schedule's 20h; each session has ~10min fixed overhead (boot up, distribute devices, connect, pack up), more sessions = more loss — actual hands-on time ~13h vs 18h. Trade-offs are real: FP iteration compressed from two rounds to one, demo day 1 hour is tight, recommend fighting for double-period sessions.",
  '16 次建议每周 2 次，不要每周 1 次。每周 1 次战线拉到 16 周（约一整学期），学生对自己的 Final Project 会「掉线」。每周 2 次 ≈ 8 周，节奏与周课排接近。':
    'For 16 sessions, we recommend twice a week, not once. Once a week stretches the timeline to 16 weeks (roughly a full semester), and students will lose momentum on their Final Project. Twice a week ≈ 8 weeks, matching the pace of the weekly format.',
  '视觉体验课对网络有明确要求。SenseCraft AI 依赖云端训练，现场网络须支持全班并发上传。编程体验课断网仍可本地运行，视觉体验课断网则会导致实训中断。落地前柴火会实测网络链路，并准备应急热点与预置模型兜底。':
    'The vision taster class has clear network prerequisites. SenseCraft AI relies on cloud training, requiring reliable internet access that supports concurrent uploads from all participants. While programming tasters can operate locally offline, an internet loss during vision classes halts hands-on training. Chaihuo will test network links beforehand and prepare backup cellular hotspots and pre-trained models.',
  不可能挑战: 'Impossible Challenge',
  '5 分钟让屏幕显示自己的名字 · AI 编程心智建立':
    '5 Minutes to Display Your Name on Screen · Building the AI Programming Mindset',
  'Grove 进阶': 'Grove Advanced',
  '感知→逻辑→输出完整链路 · AI 辅助编程 5 大法则':
    'Sense→Logic→Output Loop · 5 Laws of AI-Assisted Programming',
  'Wio Terminal 带屏交互': 'Wio Terminal Screen Interaction',
  '界面、状态、按键': 'Interface, Status, Buttons',
  '从「能跑」到「有结构」· 智能番茄钟':
    'From "It Works" to "It\'s Structured" · Smart Pomodoro Timer',
  'XIAO + 摄像头': 'XIAO + Camera',
  '什么是端侧 AI（TinyML）· 图像分类实战':
    'What is Edge AI (TinyML) · Image Classification in Practice',
  找一个真问题: 'Find a Real Problem',
  'Final Project 选题锁定 + PRD + 系统草图': 'Final Project Topic Lockdown + PRD + System Sketch',
  '原型 v1': 'Prototype v1',
  'MVP 拆解：最多 3 个功能，全流程必须跑通':
    'MVP Breakdown: Max 3 features, must form a closed loop',
  关键转折点: 'Key Turning Point',
  '从浏览器到桌面，第一次「拥有」自己的工程':
    'From Browser to Desktop — First Time "Owning" Your Own Project',
  从玩具到产品: 'From Toy to Product',
  '自定义传感器／库 · 外观 · 用户试用 + 互相挑刺':
    'Custom Sensors/Libraries · Appearance · User Testing + Peer Review',
  发布会: 'Demo Day',
  '打磨 → 录视频 → 路演 → 结营': 'Polish → Record Video → Demo → Closing',
  自选: 'Self-Selected',
  '关于体验课的深入环节：完整版课程中的模块 5 为基础导引，而独立视觉体验课提供 2 小时专项实训，学员能走完数据采集、模型训练与边界测试的整个流程。':
    'On extended taster coverage: Module 5 in the full course serves as an orientation, whereas the dedicated vision taster provides a 2-hour intensive session covering data collection, model training, and boundary testing from start to finish.',
  '以下为完整版交付；马拉松版交付作品、文档、视频与源码；两门体验课分别交付番茄钟项目与自训 AI 模型。':
    'The following is Full Version delivery; Marathon Edition delivers project, documentation, video, and source code; two Taster Sessions deliver Pomodoro project and self-trained AI model respectively.',
  'Final Project 作品': 'Final Project Work',
  '学生自己想解决的问题，不是老师布置的题目。硬件回收，作品照片／视频保留。':
    'Problems students want to solve themselves, not teacher-assigned topics. Hardware recycled, project photos/videos preserved.',
  完整源码: 'Complete Source Code',
  'Codecraft 云端作品 3+ 个，aily-blockly 本地工程 1 个，可上传 GitHub。':
    '3+ Codecraft cloud projects, 1 aily-blockly local project, uploadable to GitHub.',
  项目文档: 'Project Documentation',
  '问题／方案／用户、系统草图、硬件清单、实现过程、AI 协作记录。':
    'Problem/Solution/User, System Sketch, Hardware List, Implementation Process, AI Collaboration Record.',
  '30 秒演示视频': '30-Second Demo Video',
  '横屏，可直接用于比赛、素养档案。':
    'Landscape orientation, ready for competitions and portfolio documentation.',
  创客日志: 'Maker Journal',
  '贯穿全程的过程记录——它就是参赛与发布的现成素材，无需事后补做。':
    'End-to-end process documentation — ready-made material for competitions and presentations, no post-hoc make-up work needed.',
  '自训 AI 模型': 'Self-Trained AI Model',
  '自己采数据、云端训练、部署在 XIAO 上跑的图像分类模型。':
    'Collect your own data, train in the cloud, deploy an image classification model running on XIAO.',
  'Codecraft 平台席位': 'Codecraft Platform Seat',
  '人手一席，有效期内持续可用——结课后回家打开浏览器就能接着做。':
    'One seat per person, continuously available during validity period — after course completion, open browser at home and continue working.',
  结课证书: 'Course Completion Certificate',
  '柴火创客学园 M0 结业认证（体验课为参与证明）。':
    'Chaihuo Maker Academy M0 Completion Certificate (Participation Certificate for Taster Sessions).',
  我们希望你把它改成我们认不出来的样子: 'We hope you reshape it until it is unrecognizable to us',
  我们认不出来的样子: 'unrecognizable to us',
  '这份课程不是一个封闭的产品，是一个底座。柴火是一家创客空间，开源是我们的底色——M0 交付的从来不只是「一次上课」，而是一整套可以被拆开、改写、重新组装的东西：10 模块骨架、教师教案与 PPT、学生手册、Codecraft 云端项目、开源教材、40 合一备料池。':
    'This course is not a closed product, it\'s a foundation. Chaihuo is a makerspace, open-source is our nature — M0 delivers not just "one class session", but a complete set that can be taken apart, rewritten, reassembled: 10-module skeleton, teacher lesson plans & PPTs, student handbook, Codecraft cloud projects, open-source textbook, 40-in-1 parts pool.',
  '切入点 01': 'Extension 01',
  换主题: 'Switch Theme',
  '模块 6「找一个真问题」的问题域是开放的：你的学科、贵校的科技节、这座城市正在发生的一件真事。问题越靠近学生的生活，效果越好——而这件事你比我们懂。':
    'Module 6 "Find a Real Problem" has an open problem domain: your subject, your school\'s tech festival, something real happening in this city. The closer the problem is to students\' lives, the better — and you know this better than we do.',
  '切入点 02': 'Extension 02',
  接资源: 'Connect Resources',
  '你已有的社团项目、竞赛课题、校本课程，可以接在模块 7 之后，成为 Final Project 的方向池。M0 负责把技术门槛拆掉，门后面是什么，由你来定。':
    "Your existing club projects, competition topics, school-based curriculum can connect after Module 7, becoming the Final Project direction pool. M0 removes the technical barrier — what's behind the door is up to you.",
  '切入点 03': 'Extension 03',
  融入工程经验: 'Integrate Teaching Experience',
  结合现场工况: 'Adapt to your site conditions',
  接入自有仪表: 'Connect your own instruments',
  '你教了很多年书攒下的那些：讲法、比喻、能让学生眼睛亮起来的那一下——那正是我们没有、也给不了的部分。':
    "What you've accumulated over years of teaching: methods, metaphors, that moment that makes students' eyes light up — that's exactly what we don't have and can't provide.",

  // ── M1 ──
  设备互联与智能管控: 'Device Connectivity & Smart Control',
  '多子系统割裂，数据互不相通': 'Fragmented subsystems with siloed data',
  'XIAO RS485 扩展板': 'XIAO RS485 Expansion Board',
  方案顾问与商务销售: 'Solution consultants and business sales',
  实训讲师与教研团队: 'Hands-on instructors and curriculum development teams',
  职业院校与应用型本科师生: 'Faculty and students at vocational colleges and applied universities',
  企业运维与智能化改造工程师: 'Enterprise operations and smart-retrofit engineers',
  '1 天（体验课 · L1）': '1 day (Taster Session · L1)',
  核心协议: 'Core Protocols',
  'XY-MD02 温湿度变送器': 'XY-MD02 Temperature & Humidity Transmitter',
  课前准备与环境预检: 'Pre-class Preparation and Environment Pre-check',
  方案复盘与交付总结: 'Solution Review and Delivery Summary',
  '1 天 · 6–8h': '1 day · 6–8h',
  体验: 'Taster',
  '1天': '1 day',
  '2–3 天 · 14–20h': '2–3 days · 14–20h',
  实战: 'Workshop',
  '2–3天': '2–3 days',
  '3–5 天 · 24–35h': '3–5 days · 24–35h',
  交付: 'Bootcamp',
  '3–5天': '3–5 days',
  '模块 01 + 02 + 03': 'Modules 01 + 02 + 03',
  '模块 04 + 05 + 13(精简)': 'Modules 04 + 05 + 13 (abbreviated)',
  实战课: 'Hands-On Course',
  '模块 01–05': 'Modules 01–05',
  'Day 3（可选）': 'Day 3 (optional)',
  交付课: 'Delivery Course',
  '模块 11': 'Module 11',
  '模块 12 + 13': 'Modules 12 + 13',
  '以下为完整版（交付课）交付；实战课交付前 4 项；体验课交付第 1、2 项的精简版。':
    'The following are full-version (bootcamp) deliverables; the workshop delivers the first 4 items; the taster session delivers abbreviated versions of items 1 and 2.',
  '多模态 AI 交互': 'Multimodal AI Interaction',
  '对着终端说话就能查库存、录出入库、控设备；也可以整套跑在本地，断网可用。':
    'Speak to a terminal to check stock, log goods in and out and control devices. The whole stack can also run locally and keep working offline.',
  '仓储管理、展厅导览、智能前台等场景中，现场人员要查业务数据，需停下手头操作，在手机或电脑键盘上手动检索，效率受限。传统交互终端缺乏视觉上下文，无法主动感知人员靠近或异常动作。智能终端多为封闭生态，难以与存量 WMS、ERP、CRM 系统对接；部分工业与政企场景禁止音频与业务数据上传公网。':
    'In warehouse management, showroom tours, and smart reception desks, retrieving business data requires pausing manual work to search on phones or keyboards, limiting efficiency. Conventional terminals lack visual context and cannot proactively detect approaching visitors or abnormal actions. Many smart terminals belong to closed ecosystems, making integration with existing WMS, ERP, and CRM systems difficult; certain industrial and government scenarios prohibit uploading audio and business data to public clouds.',
  进阶: 'Advanced',
  '智慧仓储与车间管理：免手动查库存、语音录入出入库、异常物料视觉提醒':
    'Smart warehousing and workshop management: hands-free inventory lookup, voice-based stock-in/out logging, visual alerts for anomalous materials',
  '展厅与公共导览：主动人员识别、多语种语音讲解、展位联动控制':
    'Exhibition halls and public guidance: proactive visitor detection, multilingual voice narration, booth linkage control',
  '智能前台与会议空间：访客接待、空间设备语音控制、日程自动化查询':
    'Smart reception and meeting spaces: visitor reception, voice control of room devices, automated schedule queries',
  '辅助看护与空间服务：特定行为感知告警、语音求助与远程联动':
    'Assisted care and spatial services: specific-behavior detection alerts, voice help requests, and remote linkage',
  '现场查询交互繁琐，需停下手工操作':
    'Cumbersome on-site query interaction, requiring manual operation to stop',
  固定终端缺乏空间感知与视觉上下文: 'Fixed terminals lack spatial awareness and visual context',
  '隐私与离网诉求，数据禁止出域':
    'Privacy and off-grid requirements, data prohibited from leaving the domain',
  'MCP 协议（Model Context Protocol）': 'MCP Protocol (Model Context Protocol)',
  '模块 13': 'Module 13',
  现场目标感知与结构化业务语音问答: 'On-Site Target Perception & Structured Business Voice Q&A',
  '智慧仓储、展厅导览、智能前台等场景的多模态交互':
    'Multimodal Interaction for Smart Warehousing, Exhibition Guidance, Smart Reception, and Other Scenarios',
  '不替代高并发、长链路的专用人工客服系统':
    'Does not replace high-concurrency, long-chain dedicated human customer service systems',
  '不包含对客户未开放 API 的封闭旧系统的反向破解开发':
    'Excludes reverse-engineering legacy systems that lack public or documented APIs',
  '不适用于高噪声工业现场的远场盲收（需配置定向收音）':
    'Not applicable to far-field blind capture in high-noise industrial sites (directional audio capture required)',
  自组网与韧性通信: 'Mesh Networking & Resilient Communication',
  '在没有公网的地方，用 LoRa Mesh 发消息、报位置、回传传感数据。套件仅面向海外频段。':
    'Where there is no public network, use LoRa Mesh to send messages, report positions and return sensor data. The kit covers overseas frequency bands only.',
  '基于 LoRa Mesh 自组网协议，构建无公网依赖、多跳中继的离网应急通信与传感数据回传网络。':
    'Based on the LoRa Mesh protocol, build an off-grid emergency communication and sensor backhaul network with no public network dependency and multi-hop relaying.',
  '无公网依赖、多跳中继': 'no public network dependency and multi-hop relaying',
  '野外勘探、隧道施工、应急搜救等场景缺乏蜂窝基站覆盖，传统对讲机视距受限，无法回传坐标与传感数据。单点中继台依赖市电与高位节点，一旦受损整网中断；卫星电话终端昂贵且存在遮挡盲区，临时专网架设周期长、成本高。':
    'In exploration, tunneling, and emergency rescue, cellular signals are often absent; conventional walkie-talkies suffer line-of-sight blockage and cannot transmit coordinates or sensor data. Fixed repeaters require mains power and tall masts—damage to a single node brings down the entire network. Satellite terminals are costly and subject to blind spots, while rolling out ad-hoc networks requires long setup times and high costs.',
  '野外勘探与户外赛事：队员位置实时追踪、分组文字通信、SOS 告警广播':
    'Field exploration and outdoor events: real-time team member tracking, group text communication, SOS alert broadcast',
  '应急搜救与抢险救灾：受灾失联区域多跳中继搭建、前线搜救态势标绘':
    'Emergency search-and-rescue and disaster relief: multi-hop relay deployment in cut-off disaster zones, frontline rescue situation mapping',
  '地下管廊、隧道与矿道施工：分段中继穿透阻隔、有害气体与温湿度离网监测':
    'Underground utility tunnels, tunnels, and mine construction: segmented relay penetration through barriers, off-grid monitoring of hazardous gases and temperature/humidity',
  '林区与无网园区监控：太阳能中继节点长期值守、关键设施运行状态回传':
    'Forest areas and off-grid campus monitoring: solar-powered relay nodes for long-term unattended operation, key-facility operational status backhaul',
  偏远与地下盲区失联: 'Loss of connectivity in remote and underground blind spots',
  单点中继故障导致整网中断: 'Single-point relay failure causes entire-network outage',
  '应急通信架设成本高、周期长': 'High cost and long deployment cycle for emergency communication',
  'Meshtastic Mesh 协议': 'Meshtastic Mesh Protocol',
  'Meshtastic 应急通信套件 (Hazard Response Mission Pack, E2410180)':
    'Meshtastic Emergency Communication Kit (Hazard Response Mission Pack, E2410180)',
  'Wio 追踪器开发板 L1 Pro (114993649)': 'Wio Tracker Dev Board L1 Pro (114993649)',
  'SenseCAP Meshtastic & LoRa 太阳能节点 P1-Pro (114993633)':
    'SenseCAP Meshtastic & LoRa Solar Node P1-Pro (114993633)',
  'Grove BME280 环境传感器 (101020193)': 'Grove BME280 Environmental Sensor (101020193)',
  '构建 LoRa Mesh 去中心化自组网': 'Build decentralized LoRa Mesh self-organizing networks',
  配置信道加密与多跳中继路由: 'Configure channel encryption and multi-hop relay routing',
  '实现离线文字通信与 GPS 坐标回传':
    'Implement offline text communication and GPS coordinate backhaul',
  '搭建 LoRa-MQTT 网关桥接公网': 'Build a LoRa-MQTT gateway to bridge to the public network',
  '编排 Node-RED 态势监控与告警流': 'Orchestrate Node-RED situational monitoring and alert flows',
  '定制 Meshtastic 端侧固件与传感器集成':
    'Customize Meshtastic on-device firmware and sensor integration',
  应急通信与搜救团队技术人员: 'Emergency communication and search-and-rescue team technicians',
  野外勘探与户外赛事组织者: 'Field exploration and outdoor event organizers',
  '隧道/管廊/矿道施工通信工程师': 'Tunnel/utility-tunnel/mine construction communication engineers',
  物联网与嵌入式开发工程师: 'IoT and embedded development engineers',
  'LoRa Mesh 应急通信网络规划与拓扑图':
    'LoRa Mesh emergency communication network plan and topology diagram',
  设备快速配网与信道加密操作手册:
    'Device quick network setup and channel encryption operation manual',
  'LoRa-MQTT 网关固件配置与 Node-RED 监控流程文件':
    'LoRa-MQTT gateway firmware configuration and Node-RED monitoring flow files',
  基础组网与离线通信: 'Basic Networking and Offline Communication',
  '3 个以上节点组网，无公网互发消息、共享位置':
    'Network three or more nodes and exchange messages and positions without a public network',
  '理解 LoRa 物理特性与 Meshtastic 路由拓扑原理':
    'Understand LoRa physical characteristics and Meshtastic routing topology principles',
  '状态监控与 MQTT 桥接': 'Status Monitoring and MQTT Bridging',
  '把 Mesh 数据桥接到 MQTT，在看板上看节点位置与电量':
    'Bridge mesh data to MQTT and watch node position and battery level on a dashboard',
  '掌握 LoRa Mesh 与局域网或公网的 MQTT 桥接方法':
    'Master bridging LoRa Mesh to local intranets or public networks via MQTT',
  'Meshtastic 应急通信套件': 'Meshtastic Emergency Communication Kit',
  '自组网标准实训包 · 4 台 T1000-E 卡片终端':
    'Self-Organizing Network Standard Training Kit · 4 T1000-E Card Terminals',
  '带屏手持开发终端 · 位置追踪与固件定制':
    'Handheld Dev Terminal with Screen · Location Tracking & Firmware Customization',
  '太阳能中继基站 · 野外免维护 · IPX6':
    'Solar-Powered Relay Base Station · Field Maintenance-Free · IPX6',
  'LoRa-MQTT 网关节点 · 桥接 Mesh 与局域网': 'LoRa-MQTT Gateway Node · Bridging Mesh & LAN',
  '环境传感器 · 温湿度与气压采集':
    'Environmental Sensor · Temperature/Humidity & Barometric Pressure Collection',
  '本课程围绕「离网组网终端 + 太阳能自治节点」展开，均基于 Mission Pack 生态。':
    'This course revolves around "off-grid mesh terminals + solar autonomous nodes", all built on the Mission Pack ecosystem.',
  '自组网标准实训包，含 4 台 T1000-E 卡片终端及配件':
    'Standard self-organizing network training kit, includes 4 T1000-E card terminals and accessories',
  '去中心化离线文字与位置通信标准实训包。包含 4 台 SenseCAP T1000-E 卡片式追踪终端，支持蓝牙配对与 Meshtastic App 配置，适用于 L1 基础组网与离线通信体验。终端内置 GPS 与 LoRa 射频，开机自动入网，支持点对点与群组广播。':
    'Standard training kit for decentralized offline text and location communication. Includes 4 SenseCAP T1000-E card-style tracking terminals, supports Bluetooth pairing and Meshtastic App configuration, suitable for L1 basic networking and offline communication experience. Terminals have built-in GPS and LoRa radio, auto-join the network on power-up, and support point-to-point and group broadcast.',
  'Meshtastic 应急通信套件 Hazard Response Mission Pack':
    'Meshtastic Emergency Communication Kit Hazard Response Mission Pack',
  '带屏手持开发终端，支持位置追踪与固件定制':
    'Handheld dev terminal with screen, supports location tracking and firmware customization',
  'Wio 追踪器开发板 L1 Pro': 'Wio Tracker Dev Board L1 Pro',
  '野外免维护中继基站，太阳能自供电':
    'Field maintenance-free relay base station, solar self-powered',
  '户外太阳能自供电中继节点，IPX6 防护等级。扩展网络覆盖与跳数，适用于野外长期值守与高位中继部署。支持 Meshtastic 协议自动中继转发，无需市电供电。':
    'Outdoor solar self-powered relay node, IPX6 rated. Extends network coverage and hop count, suitable for long-term unattended field operation and high-elevation relay deployment. Supports automatic Meshtastic protocol relay forwarding, no mains power required.',
  'SenseCAP Meshtastic & LoRa 太阳能节点 P1-Pro': 'SenseCAP Meshtastic & LoRa Solar Node P1-Pro',
  'LoRa-MQTT 网关节点，桥接 Mesh 与局域网': 'LoRa-MQTT gateway node, bridging Mesh and LAN',
  '出厂预刷 Meshtastic 固件的网关节点。将 LoRa Mesh 报文桥接至局域网 MQTT Broker 与监控大屏，支持 Wi-Fi 连接与数据上行转发、下行命令广播。适用于 L2 公网融合与态势监控。':
    'Gateway node pre-flashed with Meshtastic firmware at the factory. Bridges LoRa Mesh messages to the LAN MQTT Broker and monitoring dashboard, supports Wi-Fi connection, upstream data forwarding, and downstream command broadcast. Suitable for L2 public-network integration and situational monitoring.',
  高精度温湿度与气压测量传感器:
    'High-precision temperature, humidity, and barometric pressure sensor',
  'Grove BME280 环境传感器': 'Grove BME280 Environmental Sensor',
  '另配 Grove 4P 连接线（20cm，连接 BME280 至 Wio Tracker L1 Pro）、屏幕、整体电源设计、路由器等通用配件。':
    'Additionally configured with Grove 4P cable (20cm, connecting BME280 to Wio Tracker L1 Pro), screen, integrated power design, router, and other common accessories.',
  'Meshtastic App + 固件配置': 'Meshtastic App + Firmware Configuration',
  '信道加密 + 节点角色 · 蓝牙 / App 驱动':
    'Channel encryption & node roles · Bluetooth / App driven',
  终端蓝牙配对: 'Terminal Bluetooth Pairing',
  '信道与 PSK 配置': 'Channel & PSK Configuration',
  多节点组网与离线通信: 'Multi-Node Networking & Offline Communication',
  '可视化流程编排 · Mesh 数据解析与告警': 'Visual Flow Orchestration · Mesh Data Parsing & Alerts',
  'LoRa-MQTT 网关搭建': 'LoRa-MQTT Gateway Setup',
  遥测报文解析: 'Telemetry Message Parsing',
  '态势看板与 SOS 告警': 'Situational Dashboard & SOS Alerts',
  'PlatformIO + Meshtastic 源码': 'PlatformIO + Meshtastic Source Code',
  'C++ 嵌入式编译 · 端侧固件定制': 'C++ Embedded Compilation · On-Device Firmware Customization',
  源码克隆与板型配置: 'Source Code Clone & Board Configuration',
  '传感器集成与 UI 定制': 'Sensor Integration & UI Customization',
  编译烧录与实机验证: 'Compilation, Flashing & On-Device Verification',
  '关键转折点 · 从离网自治到公网融合与端侧定制':
    'Key Turning Point · From Off-Grid Autonomy to Public-Network Fusion & On-Device Customization',
  'Meshtastic 配置解决「设备能组网、消息能送达」的离网通信；Node-RED 负责将 Mesh 数据接入公网与监控大屏，完成态势呈现；PlatformIO 固件定制则让终端具备自定义传感能力，支持按需开发专属设备。':
    'Meshtastic configuration resolves off-grid communication ensuring devices interconnect and messages deliver; Node-RED connects Mesh data to public networks and dashboards for situational awareness; PlatformIO firmware customization adds custom sensing capabilities, supporting on-demand device development.',
  '另需 EMQX / Mosquitto MQTT Broker（承载 Mesh 报文桥接）、Meshtastic Map（离线地图态势看板）。':
    'Additionally requires EMQX / Mosquitto MQTT Broker (for Mesh packet bridging) and Meshtastic Map (offline GIS situational dashboard).',
  '硬件台架清点、频段一致性校验（433 / 868 / 915 MHz）、固件预检升级、现场测线规划与小组信道 / PSK 分配':
    'Hardware bench check, frequency verification (433 / 868 / 915 MHz), firmware update, survey line planning, and group channel / PSK allocation',
  'LoRa 物理层与 Mesh 协议原理': 'LoRa Physical Layer & Mesh Protocol Principles',
  '频率、带宽、扩频因子与编码率参数解析，洪泛路由（Managed Flooding）、多跳计数与防环路机制':
    'Parameter analysis: frequency, bandwidth, spreading factor, and coding rate; Managed Flooding, hop counters, and loop prevention',
  终端与中继节点初始化: 'Terminal & Relay Node Initialization',
  'T1000-E 卡片终端蓝牙配对与 App 基础设置，Solar Node P1-Pro 部署规范与天线极化方向':
    'T1000-E card terminal Bluetooth pairing and App basic setup, Solar Node P1-Pro deployment specifications and antenna polarization direction',
  信道规划与安全加密: 'Channel Planning & Security Encryption',
  '主信道与分组子信道设置，256 位 AES 预共享密钥（PSK）配置，实现分组安全隔离':
    'Main channel and group sub-channel setup, 256-bit AES pre-shared key (PSK) configuration, achieving group security isolation',
  离线通信与定位回传实测: 'Offline Communication & Location Backhaul Field Test',
  '室内穿墙与视距点对点文本收发测试，离线地图瓦片加载、GPS 定位上报与轨迹标绘实操':
    'Indoor wall-penetration and line-of-sight point-to-point text send/receive testing, offline map tile loading, GPS location reporting and trajectory mapping hands-on',
  'ESP32S3 LoRa-MQTT 网关搭建': 'ESP32S3 LoRa-MQTT Gateway Setup',
  'XIAO ESP32S3 + Wio-SX1262 网关组装，Wi-Fi 连接与 MQTT Broker 接入配置，数据上行转发与下行命令广播':
    'XIAO ESP32S3 + Wio-SX1262 gateway assembly, Wi-Fi connection and MQTT Broker access configuration, data upstream forwarding and downstream command broadcast',
  'Mesh 遥测数据解析与 Node-RED 联动': 'Mesh Telemetry Data Parsing & Node-RED Linkage',
  '解析 Meshtastic MQTT 遥测报文（默认 Protobuf，JSON 输出需另行配置），配置节点电量与心跳状态监视流，实现 SOS 告警联动（Webhook / 邮件 / 即时通信）':
    'Parse Meshtastic MQTT telemetry packets (Protobuf by default, JSON requires extra config), build node battery/heartbeat monitors, and trigger SOS alerts (Webhook / Email / Instant Messaging)',
  网络拓扑与地图可视化大屏: 'Network Topology & Map Visualization Dashboard',
  '部署 Meshtastic Map 或自建地图服务，实时呈现节点分布、信号强度（RSSI / SNR）与中继链路跳数':
    'Deploy Meshtastic Map or self-hosted map server, visualizing node positions, signal quality (RSSI / SNR), and relay hop counts in real time',
  外接环境传感器硬件调试: 'External Environmental Sensor Hardware Debugging',
  '通过 Grove 接口连接 BME280 温湿度与气压传感器，完成 I2C 总线地址扫描与传感器供电管理':
    'Connect BME280 temperature, humidity, and barometric pressure sensor via Grove interface; scan I2C bus addresses and manage sensor power',
  'PlatformIO 开发环境与源码工程': 'PlatformIO Development Environment & Source Code Project',
  '搭建 VS Code + PlatformIO 编译环境，克隆 meshtastic/firmware 官方源码，配置 platformio.ini 目标板型 seeed_wio_tracker_L1':
    'Set up VS Code + PlatformIO build environment, clone meshtastic/firmware official source code, configure platformio.ini target board type seeed_wio_tracker_L1',
  端侧固件功能定制: 'On-Device Firmware Feature Customization',
  '修改屏幕 UI 交互逻辑（首页增加实时环境数据与未读消息计数），配置 Telemetry 遥测数据打包与周期发送策略':
    'Modify screen UI interaction logic (add real-time environmental data and unread message count to home page), configure Telemetry data packaging and periodic sending strategy',
  'C/C++ / Meshtastic 源码': 'C/C++ / Meshtastic Source Code',
  '编译生成自定义固件并通过 USB / 串口烧录至 Wio Tracker L1 Pro，验证传感器数据在 Mesh 网络内的多跳广播与解析':
    'Compile custom firmware, flash to Wio Tracker L1 Pro via USB / serial, and verify multi-hop sensor broadcasts and parsing across the Mesh network',
  '复杂遮挡环境下信号衰减、中继跳数与丢包率数据复盘，应急通信网络部署拓扑与频段合规规范归档，硬件采购清单与备件建议':
    'Review signal attenuation, hop counts, and packet loss in occluded terrains; archive network topologies and RF compliance records; consolidate BOM and spare-part recommendations',
  '环境预检 → LoRa / Mesh 原理 → 终端与中继初始化':
    'Environment pre-check → LoRa / Mesh fundamentals → Terminal & repeater setup',
  '信道加密 → 离线通信与定位实测 → 总结复盘':
    'Channel Encryption → Offline Communication & Location Field Test → Summary Review',
  '不含 MQTT 桥接与固件定制。': 'Does not include MQTT bridging or firmware customization.',
  '环境预检 → 原理 → 终端初始化 → 信道加密 → 离线通信实测':
    'Environment Pre-Check → Principles → Terminal Initialization → Channel Encryption → Offline Communication Field Test',
  '模块 06–08': 'Modules 06–08',
  'MQTT 网关搭建 → Node-RED 数据解析 → 地图可视化大屏':
    'MQTT Gateway Setup → Node-RED Data Parsing → Map Visualization Dashboard',
  '实战课交付 1 套 LoRa-MQTT 网关上线、1 个态势监控看板、至少 1 套 SOS 告警联动规则。学员基础要求：具备 Node-RED 或 MQTT 基础。':
    'The workshop delivers one LoRa-MQTT gateway deployment, one situational monitoring dashboard, and at least one SOS alert linkage rule. Student prerequisite: Node-RED or MQTT fundamentals.',
  '模块 01–08': 'Modules 01–08',
  '模块 09 + 10': 'Modules 09 + 10',
  'BME280 传感器调试 → PlatformIO 环境搭建':
    'BME280 Sensor Debugging → PlatformIO Environment Setup',
  端侧固件功能定制开发: 'On-Device Firmware Feature Customization Development',
  '编译烧录与实机验证 → 方案复盘与交付归档':
    'Compilation, Flashing & On-Device Verification → Solution Review & Delivery Archiving',
  '交付课目标是具备独立开发离网传感节点的能力。学员基础要求：熟悉 C/C++ 与 PlatformIO。':
    'The bootcamp goal is the ability to independently develop off-grid sensor nodes. Student prerequisite: proficiency in C/C++ and PlatformIO.',
  '体验课 1 天上完，不用写代码，做到「设备能组网、消息能送达」为止。适合展会、技术开放日和第一次接触的客户。':
    'The taster course takes one day, needs no coding, and stops at "devices form a network and messages get through". It suits trade shows, open days and first meetings with a client.',
  '实战课的 Day 3 为可选弹性日：若学员基础较好可压缩为 2 天（Day 2 下午合并复盘）；若需更多 Node-RED 调优与看板定制时间则用满 3 天。':
    'Workshop Day 3 is an optional flexible day: if students have a strong foundation, it can be compressed to 2 days (Day 2 afternoon merged with review); if more Node-RED tuning and dashboard customization time is needed, use the full 3 days.',
  '所有 LoRa 设备必须使用同一频段（433 / 868 / 915 MHz），混用频段将导致物理层无法解调组网。本课程仅面向海外无线频段（EU868 / US915 等），不得用于国内频段应用。':
    'All LoRa devices must use identical RF bands (433 / 868 / 915 MHz); mismatched bands will fail physical-layer demodulation. This curriculum targets global ISM bands (EU868 / US915, etc.) and must not be used on mainland China radio frequencies.',
  'Solar Node 部署时需注意天线垂直极化方向与架设高度，通信距离受地形起伏与建筑物遮挡影响显著；消息时延随跳数增加而累加（典型 1–3 秒 / 跳）。':
    'When deploying Solar Nodes, ensure vertical antenna polarization and elevation; range is heavily affected by terrain and structural obstructions; packet latency increases with hop count (typically 1–3 s / hop).',
  '体验课不包含 MQTT 桥接与固件定制内容，请勿向客户承诺体验课学员能独立完成 LoRa-MQTT 网关搭建——那是实战课的交付标准。':
    'The taster session does not include MQTT bridging or firmware customization content. Do not promise clients that taster session students can independently complete LoRa-MQTT gateway setup — that is the workshop delivery standard.',
  '含现场节点布设拓扑、频段规划、信道分配表与中继跳数预算。':
    'Includes on-site node deployment topology, frequency planning, channel allocation table, and relay hop count budget.',
  '含 T1000-E 蓝牙配对流程、PSK 密钥配置规范、节点角色（Client/Repeater/Router）设置指南。':
    'Includes T1000-E Bluetooth pairing process, PSK key configuration specifications, and node role (Client/Repeater/Router) setup guide.',
  '含 ESP32S3 网关 Wi-Fi/MQTT 配置、Node-RED 遥测解析流 JSON 与告警规则配置（L2）。':
    'Includes ESP32S3 gateway Wi-Fi/MQTT configuration, Node-RED telemetry parsing flow JSON, and alert rule configuration (L2).',
  态势监控看板配置与部署文档:
    'Situational Monitoring Dashboard Configuration & Deployment Documentation',
  '含 Meshtastic Map 部署步骤、节点状态监视面板配置与地理围栏告警设置（L2）。':
    'Includes Meshtastic Map deployment steps, node status monitoring panel configuration, and geofencing alert settings (L2).',
  离网传感定制固件源码与编译工程: 'Custom off-grid sensing firmware source code and build project',
  应急通信网络部署与运维指南: 'Emergency Communication Network Deployment & Operations Guide',
  '含天线架设规范、频段合规要求、日常巡检清单与故障排查流程。':
    'Includes antenna mounting specifications, frequency compliance requirements, daily inspection checklist, and troubleshooting process.',
  在没有公网信号的地方搭起自组网:
    'Build an autonomous mesh network where there is no cellular signal',
  'M3 针对无公网、无基站覆盖环境下的信息互通需求。课程基于开源 LoRa Mesh 协议与轻量节点，带学员完整经历通信拓扑规划、离线轨迹回传与自建网关上云的全过程。全部讲义与工程源码支持讲师按需二次裁剪。':
    'M3 addresses information exchange needs in environments without public cellular or base station coverage. Based on open-source LoRa Mesh protocols and lightweight nodes, learners walk through communication topology planning, offline track backhaul, and self-hosted gateway cloud integration. All lecture notes and codebases are fully customizable.',
  '模块 05 支持在校园开阔地、地下车库或野外做拉距与穿墙测试，让学员直观观察遮挡、天线极化与跳数累加对丢包率的影响。':
    'Unit 05 supports range and obstacle testing across open campus grounds, underground parking lots, or rugged terrain, letting students evaluate how obstructions, antenna polarization, and multi-hop routing affect packet delivery.',
  '在模块 09 之后，可接入校内或行业专属的环境监测探头，演练无蜂窝网络下的低功耗多跳数据回传。':
    'Following Unit 09, environmental or agricultural sensor probes can be wired to nodes, practicing ultra-low-power multi-hop telemetry where cellular connectivity is completely absent.',
  '结合当地无线电管理频段要求、空口占空比限制及多节点信道拥堵规划，传授符合现场标准的通信网络设计规范。':
    'Combining local radio spectrum requirements, duty cycle limits, and multi-node channel congestion planning, impart communication network design standards that meet on-site requirements.',
  '仅面向海外无线频段（EU868/US915 等），不得用于国内频段应用。':
    'Only for overseas wireless frequency bands (EU868/US915, etc.), must not be used for domestic frequency band applications.',
  无公网环境下的短文本即时通讯与群组广播:
    'Short-Text Instant Messaging & Group Broadcast in Public-Network-Free Environments',
  'GPS 定位轨迹回传与离线地图态势标绘':
    'GPS Location Trajectory Backhaul & Offline Map Situational Mapping',
  '轻量传感器遥测数据（温湿度、气压等）的多跳回传':
    'Multi-hop backhaul of lightweight sensor telemetry data (temperature/humidity, barometric pressure, etc.)',
  去中心化多跳中继网络规划与部署: 'Decentralized multi-hop relay network planning and deployment',
  'LoRa Mesh 与公网 MQTT 的桥接与数据可视化（L2）':
    'LoRa Mesh & Public-Network MQTT Bridging & Data Visualization (L2)',
  '严禁用于国内无线频段应用，当前套件频段为 433 / 868 / 915 MHz（Meshtastic 社区频段），仅面向海外市场交付':
    'Strictly prohibited on mainland China frequencies; kit operates at 433 / 868 / 915 MHz (Meshtastic community bands) and is designated for international markets only',
  '受 LoRa 物理带宽限制（几百 bps ～ 数 kbps），不支持语音通话、实时视频与大文件传输':
    'Limited by LoRa physical bandwidth (hundreds of bps to a few kbps); does not support voice calls, live video, or large file transfers',
  '不作为蜂窝 4G / 5G 宽带通信的完全替代方案':
    'Not a complete replacement for high-bandwidth cellular 4G / 5G communications',
  '不承诺极端复杂电磁干扰环境下的 100% 报文投递率':
    'Does not promise 100% message delivery rate in extremely complex electromagnetic interference environments',
  '消息传输时延随中继跳数增加而累加（通常 1–3 秒 / 跳），不适用于低时延实时控制场景':
    'Transmission latency accumulates with each relay hop (typically 1–3 s / hop); unsuitable for low-latency real-time control scenarios',
  '网络容量受空口占空比与跳数影响，节点数过多时需合理规划信道参数与上报频率':
    'Network capacity is affected by air interface duty cycle and hop count; when there are too many nodes, channel parameters and reporting frequency must be properly planned',
  '边缘视觉 AI': 'Edge Vision AI',
  '让摄像头在事件发生时就告警：目标检测、区域入侵、联动声光。不做人脸识别。':
    'Have cameras raise an alert the moment something happens: object detection, zone intrusion, linked sound-and-light alarms. No face recognition.',
  '传统监控大多只能事后调录像回溯，风险发生的当下给不出结构化告警；普通移动侦测又受光线变化、雨雪晃动干扰严重，误报率高。视觉 AI 定制开发周期长，往往需要专门算法工程师与专用服务机架，方案商很难在单点嵌入式设备与多路集中服务器之间权衡性能与成本。':
    'Traditional surveillance relies on post-incident playback and cannot generate structured alerts when events occur; conventional motion detection suffers frequent false alarms from lighting changes and weather. Custom visual AI development has long cycles, requiring dedicated algorithm engineers and specialized rack servers, making it hard for solution providers to balance performance and hardware costs between edge endpoints and centralized servers.',
  '物业与园区安防：周界防范、人员越界告警、夜间异常驻留检测':
    'Property and campus security: perimeter defense, zone-crossing alerts, nighttime abnormal loitering detection',
  '工业制造与安全生产：未佩戴安全帽/反光衣检测、危险区域人员闯入、输送带状态监控':
    'Industrial manufacturing and safety: hard-hat/reflective-vest non-compliance detection, restricted-zone intrusion, conveyor belt status monitoring',
  '智慧商业与客流分析：区域人流计数、驻留时长统计、热区分布':
    'Smart Commerce & Foot Traffic Analytics: Zone Headcount, Dwell Time Statistics, Heat Zone Distribution',
  '农业与室外监控：PoE 供电户外点位监测、特定目标识别与越界告警':
    'Agriculture & Outdoor Monitoring: PoE-Powered Outdoor Point Monitoring, Specific-Target Recognition & Boundary-Crossing Alerts',
  '临时布控与移动工位：单点 reCamera 快速部署、端侧推理即插即用':
    'Temporary Deployment & Mobile Workstations: Single-Point reCamera Quick Deployment, On-Device Inference Plug-and-Play',
  '缺乏实时事件感知，仅能事后回溯': 'Lack of real-time event awareness, only post-event playback',
  '移动侦测误报率高，规则单一': 'High false-alarm rate in motion detection, simplistic rules',
  '视觉 AI 落地与工程门槛高': 'High barriers to vision AI deployment and engineering',
  '边缘算力适配困难，单点与多路选型难':
    'Difficult edge-compute adaptation, challenging single-point vs. multi-channel selection',
  '让视觉模型走出实验室，去应对真实光照与误报':
    'Take vision models beyond lab benchmarks to handle real lighting and false alarms',
  'M4 围绕边缘摄像头部署、端侧 NPU 推理、多路视频流汇聚以及工程现场的误报调优展开，带学员走通交付全流程。课程提供由浅入深的实操台架，讲师可依据实训时长在轻量端侧方案与多路集中分析架构间灵活选型。':
    'M4 focuses on edge camera deployment, edge NPU inference, multi-stream video aggregation, and on-site false alarm tuning, guiding learners through the entire delivery workflow. With hands-on lab testbeds progressing from basic to advanced, instructors can flexibly configure lightweight single-node setups or centralized multi-stream architectures based on course length.',
  '模块 04 与 08 支持学员自选周界防范区域，例如实训室后门、特定危险工位或设备隔离带，根据物理环境标定报警边界。':
    'Units 04 and 08 enable learners to define customized detection zones, such as lab entryways, hazardous machinery perimeter, or safety corridors, calibrating zones to physical constraints.',
  接相机: 'Connect Cameras',
  '支持引入实训室或园区现有的标准 RTSP 监控摄像头，完成多路汇聚分析，验证异构视频源接入能力。':
    'Existing institutional ONVIF/RTSP surveillance cameras can be integrated into the multi-stream NVR, validating the system against real-world heterogeneous video sources.',
  '把现场常见的光照突变、树枝晃动、反光干扰等真实工况引入实训，带着学员调试置信度阈值与遮罩区域，掌握排除误报的工程方法。':
    'Introduce real-world conditions such as sudden lighting changes, swaying branches, and glare into lab training, guiding students to tune confidence thresholds and masking zones to master false-alarm mitigation.',
  环境感知与数据采集: 'Environmental Sensing & Data Acquisition',
  '面向连栋温室大棚、设施园艺、河道水质监测、城市内涝点与工业仓储等广域分散场景，偏远点位布线取电成本高，野外山地与河流断面上百米至数公里铺设线缆工程量巨大。现场多厂商传感器各自定义私有协议，二次开发与协议适配周期长；霜冻、水质恶化、土壤干旱等异常依赖人工定期巡检，故障发现晚且耗费人力；采集到的环境数据停留在云端大屏或手机 App，无法与既有灌溉、风机等执行机构联动，也无法对接第三方业务系统。':
    'In wide-area scenarios such as multi-span greenhouses, horticultural facilities, river water quality monitoring, urban waterlogging points, and industrial warehouses, power and wired network deployment is cost-prohibitive across hundreds of meters to kilometers of rugged terrain. On-site sensors from multiple vendors often use proprietary protocols, causing long integration cycles. Abnormalities like frost, water degradation, or soil drought rely on manual inspections, resulting in delayed detection. Furthermore, collected environmental data stays isolated on cloud dashboards or mobile apps, unable to trigger on-site actuators (such as irrigation valves or ventilation fans) or integrate into third-party business systems.',
  '智慧农业与设施园艺：土壤温湿度/EC监测、温室CO2浓度调控、精准水肥灌溉联动':
    'Smart agriculture and protected horticulture: soil temperature/humidity/EC monitoring, greenhouse CO2 concentration regulation, precision fertigation linkage',
  '水质与生态环境监测：河道断面与养殖水体pH值监测、户外微型气象站':
    'Water quality and ecological monitoring: river cross-section and aquaculture water pH monitoring, outdoor micro weather stations',
  '智慧市政与城市内涝：立交桥与低洼积水监测、管网温湿度与压力状态监测':
    'Smart municipal and urban flooding: overpass and low-lying waterlogging monitoring, pipeline network temperature/humidity and pressure status monitoring',
  '工业仓储与厂房监控：恒温恒湿库房监测、工业除尘与废气排放环境参数监控':
    'Industrial warehousing and plant monitoring: constant-temperature/humidity warehouse monitoring, industrial dust-removal and exhaust-emission environmental parameter monitoring',
  '野外无人值守监测：林区防火气象站、大面积农场多点位土壤墒情远程采集':
    'Field Unattended Monitoring: Forest Fire-Prevention Weather Station, Large-Area Farm Multi-Point Soil Moisture Remote Collection',
  偏远点位取电与布线成本高: 'High power-supply and wiring costs at remote sites',
  传感器协议多且不兼容: 'Multiple and incompatible sensor protocols',
  异常响应滞后与人工巡检耗时: 'Delayed anomaly response and time-consuming manual inspection',
  缺乏标准化自动化与第三方对接能力:
    'Lack of standardized automation and third-party integration capability',
  把分散在田间和管网的传感器稳稳接进看板:
    'Bring distributed field and utility sensors reliably into your dashboard',
  'M5 针对农业、水务与市政管网等无公网布线条件的严苛场景，带着学员做工业变送器接线、4G / LoRaWAN 双路线选型评估以及云端私有化数据看板的搭建。课程提供完整的寄存器映射表与标准化接线图，讲师可以结合实训现场的具体工况灵活组织教学。':
    'M5 addresses harsh environments without public network cabling, such as agriculture, water utilities, and municipal pipelines, guiding learners through industrial transmitter wiring, 4G / LoRaWAN dual-route evaluation, and cloud private dashboard deployment. With complete register mapping tables and standardized wiring diagrams, instructors can flexibly adapt labs to on-site conditions.',
  '模块 09 的多级告警规则完全开放。讲师可结合大棚霜冻预警、仓库温湿度恒定或水质监测等课题，设定符合真实环境标准的阈值。':
    'Alert trigger policies in Unit 09 are fully adaptable. Instructors can align threshold exercises with greenhouse freeze alerts, warehouse climate control, or aquaculture water quality targets.',
  接传感器: 'Connect Sensors',
  '在模块 06 之后，学员可尝试接入自有工业 RS485 传感器，演练通过寄存器手册完成新设备点位适配与数据解析。':
    'Following Unit 06, students can wire external RS485 sensors, referencing register manuals to practice address mapping and raw telemetry parsing on new hardware.',
  '讲师把野外防雷防水、供电功耗平衡以及长期通信心跳保障等施工经验带进课堂，能让学员掌握野外环境下保障设备稳定运行的工程技能。':
    'Instructors bring practical experience in lightning protection, waterproofing, power consumption budgeting, and long-term keepalive heartbeats into the classroom, equipping learners with the engineering skills needed for outdoor reliability.',
  机器人控制与具身智能: 'Robotic Control & Embodied Intelligence',
  '面向农产品外观分拣、轻量自动化产线辅助上下料、展厅展位迎宾演示与辅助作业工位等场景，传统机械臂教学多从运动学推导与电机控制讲起，应用侧人员上手周期长。大语言模型多局限于文本生成，缺乏接入物理执行机构的标准路径；从零搭建分拣与搬运演示需联调视觉识别、运动规划与抓取时序，多系统集成难度大；新手操作带动力机械臂，存在碰撞、误入工作空间等物理安全风险。':
    'For scenarios such as agricultural sorting, light-assembly loading/unloading, booth interactive demonstrations, and auxiliary workstations, traditional robotic arm instruction starts with mathematical kinematics and low-level motor drivers, resulting in long learning curves for application engineers. Large language models remain largely restricted to text generation without standardized pathways to physical actuators; building sorting and pick-and-place demos from scratch requires co-debugging visual recognition, motion planning, and gripping sequences across disparate systems; novices operating motorized robotic arms also face physical collision hazards and workspace intrusion risks.',
  '农产品与工业件外观分拣：合格品、瑕疵品与疑似品分类抓取':
    'Agricultural and industrial part appearance sorting: classified grasping of qualified, defective, and suspected items',
  '轻量自动化产线辅助：物料移载、工件推送、按序码放':
    'Lightweight automated production-line assistance: material transfer, workpiece pushing, sequential stacking',
  '辅助作业与自动化工位：定时定点巡检摆拍、轻量协作抓取':
    'Auxiliary operations and automated workstations: scheduled fixed-point inspection imaging, lightweight collaborative grasping',
  底层控制与算法门槛高: 'High barriers to low-level control and algorithms',
  自然语言到物理执行断层: 'Gap between natural language and physical execution',
  视觉与执行协同调试复杂: 'Complex coordinated debugging of vision and execution',
  现场运行安全风险: 'On-site operational safety risks',

  // ── 2026-12 定稿课程补译（M1/M2/M4/M5） ──
  // M1
  '10.3 吋单色电子纸触控屏，通过 ESPHome 与 HA 通信，显示温湿度、灯状态并提供触控按钮。刷新慢、适合状态与数值，不做视频与高频曲线。':
    '10.3-inch monochrome e-paper touch screen. Talks to HA over ESPHome, shows temperature, humidity and lamp state, and offers touch buttons. Slow refresh suits status and numbers, not video or high-frequency curves.',
  '10.3 吋墨水屏，墙上的状态与控制终端':
    '10.3-inch e-ink screen, the status and control terminal on the wall',
  '10.3 吋电子纸触控看板 · 墙上的状态与控制终端':
    '10.3-inch e-paper touch dashboard · the status and control terminal on the wall',
  '12V 三色信号灯，红 / 绿 / 蓝常亮与闪烁。出厂地址也是 01，课上必须改为 02，否则两台设备地址冲突会表现为「两个都不正常」。':
    '12V tri-color signal lamp, red / green / blue steady and flashing. Its factory address is also 01; in class it must be changed to 02, otherwise the address clash between the two devices shows up as both misbehaving.',
  '1–2 天': '1–2 days',
  '1–2 天 · 8–14h': '1–2 days · 8–14h',
  '1–2 天 · 两台现场 485 设备进本地 HA + 读数上墙 + 阈值联动':
    '1–2 days · two field RS485 devices into local HA + readings on the wall + threshold linkage',
  '1–2天': '1–2 days',
  '2 档：体验 / 实战': '2 tiers: experience / hands-on',
  '4 问 + 改判': '4 questions + re-judgement',
  '8GB / 64GB 的 RK3576 边缘计算机，作为局域网本地中枢承载 Home Assistant、Modbus 采集、实体与自动化。数据不出内网，断网仍可看可控。':
    'An 8GB / 64GB RK3576 edge computer acting as the LAN-local hub for Home Assistant, Modbus polling, entities and automations. Data never leaves the intranet; viewing and control survive an outage.',
  'AI / CLI：搜方案 + 出 BOM': 'AI / CLI: search solutions + produce BOM',
  'AI 工具链复核 + AI 护栏': 'AI toolchain review + AI guardrails',
  'BOM 验证表': 'BOM verification sheet',
  'DN-100R3 RS485 三色信号灯': 'DN-100R3 RS485 tri-color signal lamp',
  'DN-100R3 三色信号灯': 'DN-100R3 tri-color signal lamp',
  'Day 2（可选）· 方案 Lab': 'Day 2 (optional) · solution Lab',
  'E1003 上墙终端 → 485/Modbus 怎么变成实体 → Agent 搜方案出 BOM':
    'E1003 wall terminal → how 485/Modbus becomes entities → Agent searches solutions and produces BOM',
  'E1003 上屏与阈值自动化': 'E1003 on-screen display and threshold automation',
  'E1003 是电子纸看板，只做状态、数值与按钮，不做视频与高频曲线':
    'E1003 is an e-paper dashboard: status, numbers and buttons only, no video or high-frequency curves',
  'E1003 面板：ESPHome 烧录与双向控制': 'E1003 panel: ESPHome flashing and two-way control',
  'E1003：HA 的墙上终端': "E1003: HA's terminal on the wall",
  'HA 前端 / App': 'HA frontend / App',
  'HA 是什么：本地中枢 / 实体 / 自动化': 'What HA is: local hub / entities / automations',
  'HA 自动化': 'HA automations',
  'HA 进阶：网络、容器、备份与集成': 'HA advanced: networking, containers, backup and integrations',
  'L1 体验与决策': 'L1 Experience & Decision',
  'L1 带走认知与判断依据，L2 带走一套别人能复核的交付记录；每一步都要求人先验证 AI 的产出。':
    'L1 takes away understanding and grounds for judgement; L2 takes away a set of delivery records others can re-check; every step requires a human to verify AI output first.',
  'L1 用半天建立判断：这套系统能不能解决我的问题、要配什么、边界在哪。L2 用 1–2 天把判断变成可交付的部署——两台现场 485 设备进本地 HA、读数上墙、阈值联动跑通，并留下四件套。':
    'L1 uses half a day to build judgement: can this system solve my problem, what must be configured, where are the boundaries. L2 uses 1–2 days to turn that judgement into a deliverable deployment — two field RS485 devices into local HA, readings on the wall, threshold linkage running, plus the four-piece record set.',
  'L1 约 3 小时 / L2 1–2 天': 'L1 ~3 hours / L2 1–2 days',
  'L2 实战与交付': 'L2 Hands-on & Delivery',
  'Lab（可选）：网关与边缘工作台': 'Lab (optional): gateway and edge workbench',
  'M1 不是让学员重复配置智能家居，而是走完「AI 出方案 → 人核对 → 真机部署 → 留下证据」全过程。两台现场 RS485 设备（一读一写）构成最小可交付链路，讲师可按现场工况替换场景，但验证环节不能省。':
    'M1 is not about re-configuring smart home gear; it walks the loop AI produces a solution → human checks → real-device deployment → evidence left behind. Two field RS485 devices (one read, one write) form the minimum deliverable chain; instructors may swap scenarios to site conditions, but the verification step cannot be skipped.',
  'Modbus RTU 实操：温湿度进 HA': 'Modbus RTU hands-on: temperature/humidity into HA',
  'XIAO + RS485 接现场设备': 'XIAO + RS485 to field devices',
  'XIAO ESP32C6 + RS485 扩展板': 'XIAO ESP32C6 + RS485 breakout',
  'XIAO ESP32C6 开发板': 'XIAO ESP32C6 dev board',
  'XIAO ESP32C6 现场总线桥': 'XIAO ESP32C6 fieldbus bridge',
  'XIAO RS485 扩展板（113991354）': 'XIAO RS485 breakout (113991354)',
  'XIAO 烧 ESPHome，经 RS485 扩展板读 XY-MD02 寄存器，把温湿度变成实体并留寄存器记录':
    'Flash ESPHome on the XIAO, read XY-MD02 registers through the RS485 breakout, turn temperature/humidity into entities and keep register records',
  'reComputer RK3576-0864 边缘主机': 'reComputer RK3576-0864 edge host',
  'reTerminal E1003 电子纸触控看板': 'reTerminal E1003 e-paper touch dashboard',
  '「485 是路，Modbus 是规则」：从 XIAO + RS485 扩展板到温度实体的完整链路':
    '485 is the road, Modbus is the rule: the full chain from XIAO + RS485 breakout to a temperature entity',
  '一写：红绿蓝常亮与闪烁 · 12V': 'One write: red/green/blue steady and flashing · 12V',
  '一读：环境温湿度，出厂地址 01': 'One read: ambient temperature/humidity, factory address 01',
  '三色灯：第二个 485 设备': 'Tri-color lamp: the second 485 device',
  '不依赖云平台：主线全本地，公网只用于装依赖与远程维护':
    'No cloud-platform dependence: the main line is fully local; the public internet is only for installing dependencies and remote maintenance',
  '不包含现场电气施工（RS485 布线、12V 供电按现场规范由持证方完成）与长周期驻场运维':
    'No on-site electrical work (RS485 cabling and 12V supply per site codes by licensed parties) and no long-term resident O&M',
  不含结课交付物: 'No capstone deliverable',
  '不承诺固件与 HA 版本的长期兼容，版本以现场预演为准':
    'No promise of long-term firmware / HA version compatibility; versions follow the on-site rehearsal',
  '不承诺毫秒级实时控制回路；学员不碰强电，不接 AC 220V 及以上回路':
    'No millisecond real-time control loops; students never touch mains power or AC 220V-and-above circuits',
  '不替代消防、电梯、门禁强制联动等安全关键系统，不做安全级控制':
    'Does not replace safety-critical systems such as fire, elevator or access-control interlocks; no safety-grade control',
  '两台现场 RS485 设备进本地 HA，读数上墙、阈值联动':
    'Two field RS485 devices into local HA, readings on the wall, threshold linkage',
  '两档同一套硬件与同一套方案，差别在「看一遍」还是「自己部署一遍并留下可复核的记录」。':
    'Same hardware and same solution for both tiers; the difference is watching once versus deploying yourself and leaving re-checkable records.',
  '为 XIAO 扩展工业 RS485 接口': 'Adds an industrial RS485 interface to the XIAO',
  '交付四件套：需求工作单、BOM 验证表、设备接入验证记录、复盘。学员基础要求：能看懂网页后台与命令行，不要求会写代码。':
    'Four-piece delivery: requirements worksheet, BOM verification sheet, device-onboarding verification record, retrospective. Student baseline: able to read a web admin and a command line; coding not required.',
  '产出 HA 认知卡、每人登录与 HA↔E1003 双向控制证据、AI 方案与 BOM 要点、项目 4 问初判。':
    'Outputs: HA cognition card, per-person login plus HA↔E1003 two-way control evidence, AI solution & BOM key points, and a first pass at the 4 project questions.',
  '亲手在 HA 与 E1003 上各控制一次，看到双向同步':
    'Control once from HA and once from E1003 yourself, and see two-way sync',
  '人验证 AI 的产出': 'Humans verify AI output',
  '体验课 · L1': 'Experience course · L1',
  '作为现场 RS485 总线桥而不是网关：XIAO 上跑 ESPHome，经 RS485 扩展板接温湿度表与三色灯，再通过 Wi-Fi 把数据交给 Home Assistant。':
    'A field RS485 bus bridge, not a gateway: ESPHome on the XIAO connects the temperature/humidity meter and tri-color lamp through the RS485 breakout, then hands data to Home Assistant over Wi-Fi.',
  '先判一档 → HA 是什么 → 每人登录并控制一次':
    'Judge a tier first → what HA is → everyone logs in and controls once',
  '先让 AI 出方案，再用真机验证每一步':
    'Let AI produce the solution first, then verify every step on real hardware',
  入门到进阶: 'Beginner to intermediate',
  '全流程不依赖云平台：HA 与 E1003 都在局域网内，断网仍可看可控。':
    'The whole flow avoids cloud platforms: HA and E1003 sit inside the LAN; viewing and control survive an outage.',
  '关键转折点 · 从照着方案部署，到回现场适配':
    'Key turning point · from deploying by the book to adapting back on site',
  '写清给谁做、解决什么、边界在哪、怎么验收；对照开场的判断留一份改判记录':
    'Write clearly who it is for, what it solves, where the boundaries are and how to accept; keep a re-judgement record against the opening judgement',
  '写项目 4 问，对照开场判断做改判记录':
    'Write the 4 project questions and make a re-judgement record against the opening judgement',
  '判断 + HA + 双向控制': 'Judgement + HA + two-way control',
  '另配 1 个 12V/1A 电源与「二进四出」接线端子：传感器与灯共用这一个电源、分两路供电；RS485 扩展板不外供 12V，其 GND 须与电源负极共地。另配 Cat6 网线与场地路由器；RS485 继电器与 DDSU666 电表为 L2 可选件。':
    'Also supplied: one 12V/1A PSU and a two-in-four-out terminal block — sensor and lamp share this single supply on two branches; the RS485 breakout does not output 12V and its GND must share ground with the supply negative. Plus Cat6 cable and a site router; RS485 relay and DDSU666 meter are L2 options.',
  '只做辅助监控与低风险控制，不替代安全 PLC 与法定安全系统。':
    'Auxiliary monitoring and low-risk control only; never a replacement for safety PLCs or statutory safety systems.',
  '台架支持在设备接入环节之后，接入合作企业或校内现有的 RS485 与 Modbus 仪表，让学员面对真实设备完成地址规划、点位映射与调试。':
    'After the onboarding stage the rig accepts existing RS485 / Modbus instruments from partner companies or the school, letting students do address planning, point mapping and debugging on real devices.',
  '含结课交付物（四件套）': 'Includes capstone deliverable (four-piece set)',
  '哪些结论 AI 给对了、哪些必须人改、失败定位到哪一步，以及迁移到自己项目的下一步动作。':
    'Which conclusions AI got right, which humans must change, where a failure was located, and the next action for migrating to your own project.',
  '商业楼宇、老旧设施、酒店公寓与工厂辅助车间里，空调、照明、安防常年各跑各的，运维人员要在不同平台间来回切换，数据互不相通。现场的温湿度、信号灯、继电器多是 RS485 老设备，协议封闭，想多接一台、多加一条联动规则都得找原厂，改造成本高、周期长。':
    'In commercial buildings, ageing facilities, hotel apartments and factory auxiliary workshops, HVAC, lighting and security run separately year after year; O&M staff switch between platforms and data never connects. On-site temperature/humidity meters, signal lamps and relays are mostly legacy RS485 devices with closed protocols — adding one device or one linkage rule means going back to the OEM, so retrofits are costly and slow.',
  商业楼宇与办公园区的设备增量改造:
    'Incremental device retrofit in commercial buildings and office parks',
  '在 HA 里配阈值判定与联动：越限即改变三色灯状态，并把结果推到 E1003 看板':
    'Configure threshold judgement and linkage in HA: crossing a limit changes the tri-color lamp state and pushes the result to the E1003 dashboard',
  '在 HA 里配阈值联动，让三色灯随现场状态变化':
    'Configure threshold linkage in HA so the tri-color lamp follows site state',
  '在局域网内做面板与中枢的双向控制：E1003 触控 → HA 实体 → 现场设备':
    'Two-way control between panel and hub inside the LAN: E1003 touch → HA entity → field device',
  '地址规划固定传感器 01、灯 02；灯出厂也是 01，不改址必然冲突。扩展板 GND 须与 12V 负极共地，学员不碰强电。讲师课前必须完成真机预演，未预演前 L2 内容按设计稿口径介绍。':
    'Address planning is fixed: sensor 01, lamp 02; the lamp ships at 01 too, so without re-addressing a clash is inevitable. The breakout GND must share ground with the 12V negative; students never touch mains. Instructors must complete a real-hardware rehearsal before class; until then L2 content is presented as design-stage.',
  '场景、工况、约束与验收标准的完整描述，以及 AI 追问后补齐的信息，作为后续选型与部署的依据。':
    'Full description of scenario, operating conditions, constraints and acceptance criteria, plus information completed after AI follow-ups, as the basis for later selection and deployment.',
  '复盘（现场卡点与下次改进）': 'Retrospective (site blockers and next improvements)',
  '多协议工业网关：Docker / MQTT / 点位规模 → 边缘命令工作台：API 验收与白名单':
    'Multi-protocol industrial gateway: Docker / MQTT / point scale → edge command workbench: API acceptance and allow-list',
  '多协议网关控制台与边缘命令工作台：看点位规模、MQTT 回执与 API 验收口径':
    'Multi-protocol gateway console and edge command workbench: point scale, MQTT acknowledgements and API acceptance criteria',
  多门店统一看板与远程巡检: 'Unified dashboard across stores and remote inspection',
  守住电气与预演底线: 'Hold the electrical and rehearsal bottom line',
  '完成地址规划、寄存器读写与带回差的自动化':
    'Complete address planning, register read/write and automation with hysteresis',
  '官方方案跑通只是起点。真正交付时，地址要按现场重排、供电要共地、点位要按客户回路命名，还要留下可复核的接入验证记录——这些都是 AI 替代不了、必须人到现场做的部分。':
    'Getting the official solution running is only the start. Real delivery means re-planning addresses to the site, sharing supply ground, naming points after customer circuits, and leaving re-checkable onboarding records — all parts AI cannot replace and a human must do on site.',
  '实战课 · L2': 'Hands-on course · L2',
  '局域网与容器部署、备份恢复策略、集成方式的选择，为现场交付打底':
    'LAN and container deployment, backup/restore strategy, integration choices — groundwork for on-site delivery',
  '工业级温湿度变送器，RS485 / Modbus RTU，出厂地址 01。课堂上作为「读」的那台设备，与三色灯共用一路 12V 电源、同一条总线。':
    'Industrial temperature/humidity transmitter, RS485 / Modbus RTU, factory address 01. In class it is the read device, sharing one 12V supply and one bus with the tri-color lamp.',
  工厂辅助车间的温湿度监视与灯语告警:
    'Temperature/humidity monitoring and lamp-language alarms in factory auxiliary workshops',
  '开场：先判一档，再看 HA 已经在控制':
    'Opening: judge a tier first, then see HA already in control',
  '找方案 + 出 BOM · 人核对官方页': 'Find solutions + produce BOM · humans check official pages',
  '把 XIAO 的串口转成 A/B 差分 RS485，支持 Modbus RTU 读写。是消费级主控连接工业总线的桥接硬件，接线时 GND 必须与 12V 负极共地。':
    'Converts the XIAO serial port to A/B differential RS485 with Modbus RTU read/write. Bridge hardware linking a consumer-grade controller to an industrial bus; when wiring, GND must share ground with the 12V negative.',
  '把地址规划、寄存器映射、接入验证记录整理成可交接的交付件':
    'Organise address planning, register mapping and onboarding verification records into handover-ready deliverables',
  '把现场 RS485 设备接进本地 HA，读数上墙、状态可视':
    'Bring field RS485 devices into local HA, readings on the wall, state visible',
  '把现场 RS485 设备（温湿度变送器、三色信号灯，可选继电器与电表）接入本地 HA，统一读数与状态':
    'Onboard field RS485 devices (temperature/humidity transmitter, tri-color signal lamp, optional relay and meter) into local HA with unified readings and state',
  '把现场温湿度表和信号灯接进本地平台，读数上墙、阈值联动，数据不出内网。':
    'Connect the site temperature/humidity meter and signal lamp to a local platform: readings on the wall, threshold linkage, data never leaves the intranet.',
  '按温湿度阈值驱动三色灯，加回差避免临界点抖动，至少跑通一条完整联动':
    'Drive the tri-color lamp by temperature/humidity thresholds, add hysteresis to avoid chatter at the limit, and run at least one complete linkage',
  '按验收清单独立复核一遍，演示四件套并说明这套方案的能力边界':
    "Re-check independently against the acceptance checklist, demo the four-piece set and state the solution's capability boundaries",
  描述现场需求: 'Describe site requirements',
  搜官方可部署方案: 'Search officially deployable solutions',
  '改地址避冲突、写线圈控红绿蓝、两台设备同一条总线共用 12V，留地址规划记录':
    'Re-address to avoid clashes, write coils to control red/green/blue, two devices sharing one bus and one 12V supply, keeping an address-planning record',
  '改造依赖公网云平台，断网即失能':
    'Retrofits depend on public cloud platforms; an outage disables them',
  '方案交付顾问的角色定位、本地中枢架构、四件套交付要求与不可逾越的安全边界':
    "The solution-delivery consultant's role, local hub architecture, four-piece delivery requirements and non-negotiable safety boundaries",
  方案认知与亲手接入: 'Solution awareness and hands-on onboarding',
  本地中枢: 'Local hub',
  '本地中枢 · 跑 Home Assistant，数据不出内网':
    'Local hub · runs Home Assistant, data never leaves the intranet',
  '本地中枢主机，运行 Home Assistant': 'Local hub host running Home Assistant',
  '本地优先：数据不出内网，断网仍可看、可控。':
    'Local-first: data never leaves the intranet; viewing and control survive an outage.',
  '本地部署 · 总线接入 · 看板与自动化':
    'Local deployment · bus onboarding · dashboard and automation',
  '本课程的教学核心设备，围绕「本地中枢 + 现场总线接入 + 触控看板」构建。':
    'The core teaching device of this course, built around local hub + field bus onboarding + touch dashboard.',
  '模块 0–6': 'Modules 0–6',
  '模块 8–10': 'Modules 8–10',
  '每人在电脑和手机上登录，HA 与 E1003 各控制一次，留下双向同步的证据':
    'Everyone logs in on computer and phone, controls once from HA and once from E1003, leaving evidence of two-way sync',
  '温湿度读取的原始帧与解析值、三色灯写控制的回执、E1003 面板与中枢的双向控制证据。':
    'Raw frames and parsed values of temperature/humidity reads, acknowledgements of tri-color lamp write control, and two-way control evidence between E1003 panel and hub.',
  '烧录电子纸面板固件，显示状态与数值、放按钮，验证面板与中枢的双向控制':
    'Flash the e-paper panel firmware, show state and values, place buttons, and verify two-way control between panel and hub',
  '独立复核 + 复盘演示': 'Independent re-check + retrospective demo',
  '独立把温湿度变送器与三色灯接进同一条 485 总线':
    'Independently put the temperature/humidity transmitter and tri-color lamp on the same 485 bus',
  '环节 0–2 · 约 80 min': 'Steps 0–2 · about 80 min',
  '环节 3–5 · 约 70 min': 'Steps 3–5 · about 70 min',
  '环节 6 · 约 25 min': 'Step 6 · about 25 min',
  '现场 485 总线桥 · 跑 ESPHome，Wi-Fi 接 HA；已焊接排针版，勿与 C5（100010048）混淆':
    'Field 485 bus bridge · runs ESPHome, joins HA over Wi-Fi; pre-soldered header version — do not confuse with C5 (100010048)',
  '现场执行，一写：HA 直控红绿蓝':
    'On-site execution, one write: HA directly controls red/green/blue',
  '现场环境读数，一读：Modbus RTU 输入':
    'On-site environmental readings, one read: Modbus RTU input',
  '现场老设备协议封闭，多见一个数都要找原厂':
    'Legacy on-site devices have closed protocols; even reading one more value means going to the OEM',
  '现场设备怎么变成 HA 实体': 'How field devices become HA entities',
  '生成 BOM 并逐条核对': 'Generate a BOM and check it line by line',
  '用 AI 搜出一个官方方案并生成 BOM，再回官方页核对':
    'Use AI to find an official solution and generate a BOM, then check back on the official page',
  '用 Agent 搜官方 ePaper 方案、生成 BOM，再回官方页逐条核对型号、接口与供电':
    'Use Agent to search official ePaper solutions and generate a BOM, then check model, interface and power line by line on the official page',
  '用 ESPHome 把 XIAO 配成现场总线桥，按地址规划接多台设备':
    'Use ESPHome to configure the XIAO as a field bus bridge and connect multiple devices per the address plan',
  '用 RK3576 + Home Assistant 把现场 RS485 设备接进本地中枢，E1003 电子纸做触控看板，数据不出内网，断网仍可看可控。':
    'Use RK3576 + Home Assistant to bring field RS485 devices into a local hub, with E1003 e-paper as touch dashboard; data never leaves the intranet and viewing/control survive an outage.',
  '用 Solution CLI / Agent 生成方案与 BOM，再回官方页面逐条核对':
    'Use Solution CLI / Agent to generate solutions and BOMs, then check line by line on official pages',
  '用 Solution CLI 生成方案与 BOM，再回官方页面逐条验真':
    'Use Solution CLI to generate solutions and BOMs, then verify line by line on official pages',
  留下别人能照着复核的设备接入验证记录:
    'Leave a device-onboarding verification record others can re-check against',
  '留下可复核的接入验证记录，交给下一个人接手':
    'Leave a re-checkable onboarding verification record for the next person to take over',
  '登录 HA + 双向控制': 'Log in to HA + two-way control',
  '盲选 go / 先验证 / 暂不上；现场看 HA 点灯、E1003 同步刷新，先建立「这套东西已经在跑」的直觉':
    'Blind pick go / verify first / hold off; on site watch HA light the lamp and E1003 refresh in sync, first building the intuition that this thing is already running',
  '看懂 HA 网页里的设备、实体、自动化三层结构，理解「数据留在内网」对客户意味着什么':
    'Understand the three layers — devices, entities, automations — in the HA web UI, and what data stays on the intranet means for customers',
  '看懂一套已经在跑的本地系统，亲手控制一次':
    'Understand a local system already running, and control it once yourself',
  '看板 + 实体链路 + AI 搜方案': 'Dashboard + entity chain + AI solution search',
  '看面板布局、实体映射与电子纸刷新机制，明确它不是独立系统，而是 HA 的一块屏':
    'Look at panel layout, entity mapping and e-paper refresh mechanics, making clear it is not a standalone system but one screen of HA',
  '约 3 小时': 'About 3 hours',
  '约 3 小时 · 7 个环节 · 看懂一套已经跑通的系统，判断该不该做':
    'About 3 hours · 7 steps · understand a system already running and judge whether to do it',
  '约 3 小时 · 半天': 'About 3 hours · half a day',
  '约 3 小时（体验课 · L1）': 'About 3 hours (experience course · L1)',
  约3h: 'About 3h',
  '老旧设施的 RS485 设备利旧升级': 'Reuse-and-upgrade of RS485 devices in ageing facilities',
  '联动规则支持自由替换。讲师可把实训场景延伸到机房温控、冷链仓储或车间环境监管，让学员按自己的业务阈值改判定条件，再现场看灯与看板是否跟着变。':
    'Linkage rules can be freely swapped. Instructors can extend the lab scene to server-room temperature control, cold-chain warehousing or workshop environmental supervision, letting students change judgement conditions to their own business thresholds and then watch on site whether lamp and dashboard follow.',
  '自动化与控制：阈值 / 回差': 'Automation and control: threshold / hysteresis',
  '角色、架构与安全边界': 'Roles, architecture and safety boundaries',
  '角色架构与安全边界 → HA 进阶（网络/容器/备份）→ Modbus RTU 读温湿度 → 三色灯改址写线圈 → E1003 面板 → 阈值与回差自动化 → AI 复核与复盘':
    'Roles, architecture and safety boundaries → HA advanced (network/container/backup) → Modbus RTU temperature/humidity read → tri-color lamp re-address and coil write → E1003 panel → threshold and hysteresis automation → AI review and retrospective',
  '让 AI 出需求与 BOM，人逐条验真；明确哪些结论必须回官方文档核对，不能直接采信':
    'Let AI produce requirements and BOM; humans verify line by line; make clear which conclusions must be checked against official docs and cannot be taken on trust',
  设备接入验证记录: 'Device-onboarding verification record',
  '设备接入验证记录（地址规划 + 寄存器映射 + 实测读数）':
    'Device-onboarding verification record (address planning + register mapping + measured readings)',
  '说清本地中枢、实体与自动化的关系，知道数据为什么不走云':
    'Explain the relationship among local hub, entities and automations, and why data avoids the cloud',
  '跑 ESPHome，把 RS485 设备接进 Wi-Fi': 'Run ESPHome to bring RS485 devices onto Wi-Fi',
  '转 A/B 差分 · Modbus RTU 读写': 'Converts to A/B differential · Modbus RTU read/write',
  '逐条记录「AI 说法 → 官方页面写法 → 结论 → 证据链接」，含物理兼容性判定与成本量级。':
    'Record line by line: AI claim → official-page wording → conclusion → evidence link, including physical compatibility judgement and cost order of magnitude.',
  '部署 HA 并配置集成': 'Deploy HA and configure integrations',
  部署交付与双设备联动: 'Deployment delivery and two-device linkage',
  '酒店、公寓与公共空间的环境状态上墙':
    'Put environmental state on the wall in hotels, apartments and public spaces',
  需求工作单: 'Requirements worksheet',
  '项目 4 问 + 改判 + 收束': '4 project questions + re-judgement + wrap-up',
  项目复盘: 'Project retrospective',
  // M2
  '100 TOPS 级端侧算力，用于理解三种部署中最贵的一种。课程不要求学员部署离线语音管线，只要求能说清什么场景才值得上这一档。':
    '100-TOPS-class edge compute, used to understand the most expensive of the three deployments. The course does not ask students to deploy an offline voice pipeline, only to explain which scenarios justify this tier.',
  '1–2 天 · 用 AI 走完需求 → 方案 → BOM → 部署 → 验证':
    '1–2 days · run requirements → solution → BOM → deployment → verification with AI',
  '8GB / 64GB 的 RK3576 边缘计算机，跑 Docker 化的业务系统与 MCP 桥接服务，让库存与工单数据留在局域网内。L2 学员实操，L1 只做演示。':
    'An 8GB / 64GB RK3576 edge computer running containerized business systems and an MCP bridging service so inventory and work-order data stay inside the LAN. L2 students hands-on; L1 demo only.',
  'AI 现场选型：每组写需求卡': 'Live AI sizing: each group writes a requirements card',
  'AI 能很快给出一套方案和 BOM，但型号是否停产、接口是否够用、成本量级是否离谱，只有回官方方案页与产品页逐条核对才知道。这一步人不能省。':
    'AI can produce a solution and BOM quickly, but whether a part is discontinued, whether interfaces suffice, whether the cost order of magnitude is absurd — only checking line by line against the official solution and product pages tells you. Humans cannot skip this step.',
  'AI 需求卡与 AI 产出核对记录': 'AI requirements card and check record of AI output',
  'AI 需求卡与产出核对记录': 'AI requirements card and output check record',
  'BOM 选型与兼容性核对 → 部署与 MCP 桥接 → 项目收尾与复盘':
    'BOM selection and compatibility check → deployment and MCP bridging → project close-out and review',
  'BOM 选型与防呆': 'BOM selection and fool-proofing',
  'Day 2（可选）· 4–6h': 'Day 2 (optional) · 4–6h',
  'L1 不要求技术背景；L2 需具备基本系统与网络基础，会看网页后台与命令行即可':
    'L1 requires no technical background; L2 needs basic system and network literacy — reading a web admin and a command line is enough',
  'L1 带走 AI 需求卡与选型 4 问初判；L2 走完需求 → 方案 → BOM → 部署 → 验证，交付一份可复核的复盘。':
    'L1 takes away an AI requirements card and a first pass at the 4 sizing questions; L2 runs requirements → solution → BOM → deployment → verification and delivers a reviewable retrospective.',
  'L1 的重点是「看懂并敢判断」：知道有现成方案、知道 AI 能出方案、知道怎么验。L2 的重点是「能交付」：把自己的项目从需求一路做到验证，并留下别人能复核的记录。':
    'L1 focuses on understand and dare to judge: know ready-made solutions exist, know AI can produce one, know how to verify. L2 focuses on can deliver: take your own project from requirements all the way to verification, leaving records others can re-check.',
  'L1：仓储、零售、展厅、园区、养老与工业场景的项目负责人与采购决策人':
    'L1: project owners and purchasing decision-makers in warehousing, retail, showrooms, parks, eldercare and industrial settings',
  'L2：解决方案商、系统集成商的售前 / 实施 / 交付工程师':
    'L2: pre-sales / implementation / delivery engineers at solution providers and system integrators',
  'M2 不教配置 Watcher、不部署 WMS、不桥接 MCP 细节，而是带学员走一遍「看现成方案 → 向 AI 提需求 → 亲手验证 → 迁移到自己项目」。讲师的价值在于把 AI 答案里对不上现场的部分指出来。':
    "M2 does not teach Watcher configuration, WMS deployment or MCP bridging details; it walks students through look at ready-made solutions → put requirements to AI → verify by hand → migrate to your own project. The instructor's value lies in pointing out where AI answers do not match the site.",
  'SenseCAP Watcher 多模态终端': 'SenseCAP Watcher multimodal terminal',
  'SenseCraft Solution 方案门户': 'SenseCraft Solution portal',
  'Watcher + 方案门户': 'Watcher + solution portal',
  'Watcher ↔ 云端版、RK3576 ↔ 数据存本地、Jetson ↔ 完全离线，三种部署一一对应':
    'Watcher ↔ cloud edition, RK3576 ↔ data-stays-local, Jetson ↔ fully offline: three deployments mapped one-to-one',
  'Watcher 语音查库存 → 多模态 AI 能做什么 → 三种部署对比':
    'Watcher voice stock query → what multimodal AI can do → comparing three deployments',
  'reComputer J4012（仅作「完全离线档」认知，不实操）':
    'reComputer J4012 (awareness of the fully-offline tier only, no hands-on)',
  'solution-cli 安装、Agent 宿主挂载、人用界面与 AI 用 CLI 的分工、断网降级':
    'solution-cli install, Agent host mounting, division between the human UI and the AI CLI, offline degradation',
  '「完全离线档」的算力参照，只讲不练':
    'Compute reference for the fully-offline tier: explained, not practised',
  不承诺对模糊主观多轮逻辑的准确推理:
    'No promise of accurate reasoning over vague, subjective multi-turn logic',
  '不教 Watcher 设备配置、不部署 WMS、不做模型训练与量化':
    'No Watcher device configuration teaching, no WMS deployment, no model training or quantization',
  '不演示人脸身份识别、不做生物特征追踪；人脸相关能力只作为「数据存本地」档位的方案介绍':
    'No face-identification demos and no biometric tracking; face-related capability is introduced only as a solution option in the data-stays-local tier',
  '业务系统容器部署、MCP 桥接、verify 退出码与排障上限':
    'Container deployment of business systems, MCP bridging, verify exit codes and troubleshooting limits',
  '业务系统封闭，难以与存量 WMS / ERP 对接':
    'Closed business systems, hard to integrate with existing WMS / ERP',
  '两档共用同一套方案与同一批硬件；差别在 L2 要自己把项目跑通并留下验证记录。':
    'Both tiers share one solution and one hardware set; the difference is that L2 must run your own project through and leave verification records.',
  '云端、数据存本地、完全离线三种部署，差别不只是价格，还有数据合规、网络条件与运维能力。用现场案例把这四条讲透。':
    'Cloud, data-stays-local and fully-offline deployments differ not only in price but in data compliance, network conditions and O&M capability. Site cases make all four dimensions clear.',
  '交付：AI 需求卡、方案与 BOM 核对表、部署验证记录、复盘。不教 Watcher 配置，不部署 WMS，不做模型训练。':
    'Delivery: AI requirements card, solution & BOM check sheet, deployment verification record, retrospective. No Watcher configuration teaching, no WMS deployment, no model training.',
  '产出 AI 需求卡与核对记录、一次 Watcher 语音与视觉体验、每人一份选型 4 问初判。':
    'Outputs: AI requirements card with check record, one Watcher voice-and-vision experience, and a per-person first pass at the 4 sizing questions.',
  '亲手体验 + 4 问初判': 'Hands-on experience + first pass at 4 questions',
  '亲手体验 · 用真实方案验证 AI 的答案': 'Hands-on · verify AI answers against real solutions',
  '亲手体验：语音查询 + 视觉触发': 'Hands-on: voice query + visual trigger',
  '亲手提一次需求，拿到 AI 出的方案与设备清单':
    'Put a requirement to AI yourself once and get its solution and device list',
  '仅「完全离线档」认知 · L1 讲档位、不实操':
    'Fully-offline tier awareness only · L1 explains the tier, no hands-on',
  '关键转折点 · 从「听懂 AI 说什么」到「能验证 AI 给的方案」':
    'Key turning point · from understanding what AI says to being able to verify the solution it gives',
  写清场景与约束: 'Write the scenario and constraints clearly',
  '判断云端 / 数据存本地 / 完全离线三种部署该怎么选':
    'Judge how to choose among cloud / data-stays-local / fully-offline deployments',
  变成可落地的方案: 'into a deployable solution',
  '另配 Wi-Fi 6 路由器、场地显示器与网线；L2 需要每组一台 RK3576-0864。':
    'Also a Wi-Fi 6 router, site monitor and Ethernet cables; L2 needs one RK3576-0864 per group.',
  '含主线设备、必需配件与可选配件，标注型号、接口、供电与兼容性结论，以及成本量级。':
    'Covers main-line devices, required and optional accessories, with model, interface, power and compatibility conclusions plus cost order of magnitude.',
  '含环境准备、业务系统容器部署、MCP 桥接配置、verify 结果与排障过程。':
    'Includes environment prep, container deployment of business systems, MCP bridge configuration, verify results and troubleshooting.',
  含结课交付物: 'Includes capstone deliverable',
  '哪些结论 AI 给对了、哪些必须人改，以及下次遇到同类现场时的追问清单。':
    'Which conclusions AI got right, which humans must change, and a follow-up question list for the next similar site.',
  回方案门户逐条核对: 'Check line by line back on the solution portal',
  '场景、工况、约束、验收的完整描述，以及四类黄金追问：集中还是分散、有无市电、是否利旧、隐私顾虑':
    'Full description of scenario, operating conditions, constraints and acceptance, plus four golden follow-ups: centralised or distributed, mains available or not, reuse or not, privacy concerns',
  '多模态 AI 能做什么': 'What multimodal AI can do',
  '完全离线档需要 100 TOPS 级边缘算力，课程只讲档位与边界，不承诺学员能独立部署':
    'The fully-offline tier needs 100-TOPS-class edge compute; the course only explains the tier and its boundaries, not a promise that students can deploy it alone',
  '完成部署与验证，并留下可复核的记录':
    'Complete deployment and verification, leaving re-checkable records',
  对照三种部署判断选型: 'Judge selection against the three deployments',
  '小组用自己的项目走完需求到验证，现场跑通并提交复盘':
    'Groups run their own project from requirements to verification, get it working on site and submit a retrospective',
  '工业隔离区语音交互：纯局域网内的语音查询与设备状态播报':
    'Voice interaction in industrial isolation zones: voice queries and device-state announcements purely inside the LAN',
  '工具链安装与环境 → 需求工程与黄金追问 → 方案探索与工况诊断':
    'Toolchain install and environment → requirements engineering and golden follow-ups → solution exploration and condition diagnosis',
  工具链认知与环境: 'Toolchain awareness and environment',
  '开场演示：Watcher 语音查库存': 'Opening demo: Watcher voice stock query',
  '必需 / 可选配件、物理兼容性评级、成本量级，把「看起来能接」变成「确认能接」':
    'Required / optional accessories, physical compatibility ratings, cost order of magnitude — turning looks-connectable into confirmed-connectable',
  总结答疑与带走: 'Wrap-up Q&A and takeaways',
  '把仓储换成展厅导览、设备巡检或会议室调度，需求卡的写法不变，AI 出的方案会完全不同——这本身就是最好的选型练习。':
    "Swap warehousing for showroom guiding, equipment inspection or meeting-room scheduling: the requirements card is written the same way but AI's solution comes out completely different — that itself is the best selection exercise.",
  '把场景、工况、约束、验收写成一页需求；AI 给出的方案与设备清单逐条回官方页核对，留下差异记录。':
    "Write scenario, conditions, constraints and acceptance into a one-page requirement; check AI's solution and device list line by line against official pages, keeping a difference record.",
  '把工况、约束与验收标准写成 AI 能用的需求':
    'Write operating conditions, constraints and acceptance criteria into requirements AI can use',
  '把现场需求描述清楚，让 AI 出方案、设备清单与成本量级':
    'Describe site requirements clearly so AI produces a solution, device list and cost order of magnitude',
  '按行业搜方案、看端侧价值、回官方落地页与 GitHub 核验工况可行性':
    'Search solutions by industry, see edge-side value, and verify condition feasibility on official landing pages and GitHub',
  换一个现场: 'Switch to another site',
  '提需求 + 档位谱系': 'Raise requirements + the tier spectrum',
  '提需求 → 方案 → 设备 → BOM → 成本量级':
    'Raise requirements → solution → devices → BOM → cost order of magnitude',
  '故意给一条过时或含糊的需求，看 AI 如何自信地给出错误 BOM，再带学员回产品页逐条推翻。这比讲十遍「要验证」有效。':
    'Deliberately give an outdated or vague requirement, watch AI confidently produce a wrong BOM, then take students back to product pages to overturn it line by line. More effective than saying verify ten times.',
  '数据放哪是选型决策：云端版、数据存本地（RK3576）、完全离线（Jetson）三种部署对应不同硬件与合规要求；课程讲清怎么选，不教部署 WMS 与桥接细节。':
    'Where data lives is a sizing decision: cloud edition, data-stays-local (RK3576) and fully-offline (Jetson) map to different hardware and compliance requirements; the course explains how to choose, not WMS deployment or bridging details.',
  '断网时只保证方案检索与预置案例讲解，部署与云端模型调用不可用':
    'During an outage only solution search and preset case walkthroughs are guaranteed; deployment and cloud model calls are unavailable',
  '方案 + BOM + 成本量级（人已逐条核对）':
    'Solution + BOM + cost order of magnitude (human-checked line by line)',
  '方案与 BOM 选型表': 'Solution and BOM selection sheet',
  方案探索与诊断: 'Solution exploration and diagnosis',
  方案门户: 'Solution portal',
  '方案门户主案例：AI 语音仓库管理三种部署对比（云端 / 数据存本地 / 完全离线）':
    'Solution-portal main case: AI voice warehouse management, three deployments compared (cloud / data-stays-local / fully-offline)',
  '模块 0–2': 'Modules 0–2',
  '模块 3–5': 'Modules 3–5',
  '每组写一张需求卡，讲师逐组投屏让 AI 输出方案、设备与成本量级':
    'Each group writes one requirements card; the instructor screens each group in turn while AI outputs solution, devices and cost order of magnitude',
  '每组写需求卡让 AI 出方案 → 对应到 Watcher / RK3576 / Jetson 三种部署':
    'Each group writes a requirements card for AI to produce a solution → mapped to the three deployments Watcher / RK3576 / Jetson',
  '每组用预装应用跑一次语音查询与一次视觉触发，再完成选型 4 问初判':
    'Each group runs one voice query and one visual trigger with pre-installed apps, then completes a first pass at the 4 sizing questions',
  '演示 + 认知 + 看方案': 'Demo + awareness + see solutions',
  '独立完成 BOM 选型与兼容性核对': 'Complete BOM selection and compatibility check independently',
  '环节 1–3 · 约 55 min': 'Steps 1–3 · about 55 min',
  '环节 4–5 · 约 45 min': 'Steps 4–5 · about 45 min',
  '环节 6–7 · 约 70 min': 'Steps 6–7 · about 70 min',
  '现场说一句话查库存、录出入库，先让人看到「说话就能办业务」':
    'On site, check stock and log inbound/outbound with one sentence, so people first see that speaking gets business done',
  现成方案浏览: 'Browse ready-made solutions',
  '用 AI 完成一套可交付的方案': 'Use AI to complete a deliverable solution',
  '用 AI 把语音与多模态需求变成可落地的方案':
    'Use AI to turn voice and multimodal requirements into deployable solutions',
  '用 AI 把语音与多模态需求变成可落地的方案：先看现成案例，再让 AI 出方案与设备清单，人逐条验证后亲手体验一次。':
    'Use AI to turn voice and multimodal requirements into deployable solutions: first look at ready-made cases, then let AI produce a solution and device list, verify line by line, and experience it once yourself.',
  '用 AI 把需求变成方案': 'Use AI to turn requirements into solutions',
  '看懂能做什么，判断该不该做': 'Understand what can be done and judge whether to do it',
  '看懂语音查询如何经工具调用接到业务系统，判断可行性与边界':
    'Understand how voice queries reach business systems via tool calls, and judge feasibility and boundaries',
  '看懂语音查询怎么接到业务系统，知道哪一步必须人来做':
    'Understand how voice queries connect to business systems, and know which step a human must do',
  '看现成方案 + 提一次需求 + 亲手体验终端':
    'See ready-made solutions + raise one requirement + experience the terminal yourself',
  '端侧多模态终端 · 语音与视觉体验入口':
    'Edge multimodal terminal · entry point for voice and vision experience',
  '端侧多模态终端，语音查询与视觉触发的体验载体':
    'Edge multimodal terminal, the experience carrier for voice queries and visual triggers',
  端到端部署验证记录与复盘: 'End-to-end deployment verification record and retrospective',
  '约 3 小时 · 7 个环节 · 看方案、提需求、亲手体验一次':
    'About 3 hours · 7 steps · see solutions, raise requirements, experience once yourself',
  '给自己的项目做一次 go / no-go 初判': 'Make a first go / no-go judgement for your own project',
  职业院校与应用型本科相关专业师生:
    'Teachers and students of related majors at vocational colleges and applied undergraduate programmes',
  视觉事件触发与自动化任务联动: 'Visual event triggers linked with automation tasks',
  视觉触发一次: 'One visual trigger',
  '让 AI 出错': 'Let AI make mistakes',
  '让 AI 搜方案并出清单': 'Let AI search solutions and produce a list',
  讲清三种部署的分界: 'Explain clearly the boundaries among the three deployments',
  '设备与平台：档位谱系': 'Devices and platforms: the tier spectrum',
  语音查询一次: 'One voice query',
  '语音查询与视觉触发 → 我的项目选型 4 问 → 总结答疑':
    'Voice query and visual trigger → 4 sizing questions for my project → wrap-up Q&A',
  '语音识别、视觉感知、Agent 工具调用与业务系统集成；配四个行业案例卡片':
    'Speech recognition, visual perception, Agent tool calls and business-system integration; with four industry case cards',
  '语音识别准确率受现场底噪、口音与行业词库影响，不承诺特定场景的识别准确率':
    'Speech-recognition accuracy depends on site background noise, accents and industry vocabulary; no promised accuracy in specific scenes',
  '说清语音与多模态 AI 能做什么、不能做什么':
    'State what voice and multimodal AI can and cannot do',
  '说清语音与多模态 AI 能解决什么问题、边界在哪':
    'State what problems voice and multimodal AI solve, and where the boundaries lie',
  '读懂并验证 AI 给出的方案与 BOM，不直接采信':
    "Read and verify AI's solution and BOM; do not take them on trust",
  '课堂主体是「看方案 + 提需求 + 验产出」，不是 Watcher 配置课，也不是 WMS 部署课。':
    'The class body is see solutions + raise requirements + verify outputs — not a Watcher configuration course nor a WMS deployment course.',
  '课堂认准三个载体：看方案的门户、AI 选型的工具链、亲手体验的终端。':
    'The class fixes on three carriers: the portal for seeing solutions, the toolchain for AI sizing, and the terminal for hands-on experience.',
  '边缘业务主机 · 跑 Docker 化业务系统与 MCP 桥接':
    'Edge business host · runs Dockerised business systems and MCP bridging',
  '边缘业务主机，运行业务系统与 MCP 桥接':
    'Edge business host running business systems and MCP bridging',
  '选型 4 问：我的项目能不能做、还缺什么':
    '4 sizing questions: can my project be done, and what is still missing',
  部署与验证: 'Deployment and verification',
  部署与验证记录: 'Deployment and verification record',
  '集摄像头、麦克风、扬声器与屏幕于一体，课前预装好应用。学员用它体验「说一句话就办成一件事」，不需要自己配置设备。':
    'Camera, microphone, speaker and screen in one unit, with apps pre-installed before class. Students use it to experience getting one thing done with one spoken sentence, without configuring devices themselves.',
  '需求 → 方案 → BOM → 部署 → 验证，五步走完':
    'The full loop of requirements → solution → BOM → deployment → verification',
  需求工程: 'Requirements engineering',
  '项目分享、扫码带走学员手册、预告 L2 的交付安排':
    "Project sharing, scan to take the student handbook, preview of L2's delivery loop",
  '项目收尾 + 复盘': 'Project close-out + retrospective',
  // M4
  '2–3 天': '2–3 days',
  '2–3 天 · 单路部署 + 参数热改 + 多路汇聚':
    '2–3 days · single-channel deployment + hot parameter changes + multi-channel aggregation',
  '8GB 版本，PoE 供电同时出 RTSP 流，适合接入边缘主机做多路汇聚。生产部署里最常见的一档。':
    'The 8GB version: PoE-powered while emitting an RTSP stream, suited to feeding an edge host for multi-channel aggregation. The most common tier in production deployments.',
  'BOM 选型与兼容性防呆 → 单路部署、verify 与排障':
    'BOM selection with compatibility fool-proofing → single-channel deployment, verify and troubleshooting',
  'Day 3（可选）· 4–6h': 'Day 3 (optional) · 4–6h',
  'Docker / TensorRT（多路汇聚）': 'Docker / TensorRT (multi-channel aggregation)',
  'Jetson Orin NX 16GB，多路视频汇聚、高帧率与大模型推理的选择。课堂上做档位认知与防呆演示，不做 NVR 录像。':
    'Jetson Orin NX 16GB, the choice for multi-channel video aggregation, high frame rates and large-model inference. In class it serves tier awareness and fool-proofing demos, not NVR recording.',
  'L1 一台相机就能上；L2 要多路才需要 PoE 交换机与边缘主机。':
    'L1 runs with a single camera; only L2 multi-channel needs a PoE switch and an edge host.',
  'L1 只需一台相机 + 笔记本；L2 需要 PoE 交换机与边缘主机才能跑多路。':
    'L1 needs only one camera + a laptop; L2 needs a PoE switch and an edge host to run multiple channels.',
  'L1 的目标是「看懂并敢判断」：知道约 40 个现成方案可切换、知道 AI 能出方案、亲手装过一次。L2 的目标是「能交付」：单路部署、参数热改、多路汇聚，并把每一步验证记录下来。':
    'L1 aims at understand and dare to judge: know that ~40 ready-made solutions can be switched between, know AI can produce a solution, and have installed one yourself. L2 aims at can deliver: single-channel deployment, hot parameter changes, multi-channel aggregation, with every verification step recorded.',
  'L1 约 3 小时 / L2 2–3 天': 'L1 ~3 hours / L2 2–3 days',
  'L1：园区 / 门店 / 工厂 / 仓库 / 养老机构的项目负责人与采购决策人':
    'L1: project owners and purchasing decision-makers in parks / stores / factories / warehouses / eldercare facilities',
  'RK3576 NPU、8GB 内存、约 6 TOPS，低功耗、预算友好。几路视频汇聚与推理够用，由 solution-cli 完成部署。':
    'RK3576 NPU, 8GB RAM, ~6 TOPS: low power and budget-friendly. Enough for a few channels of video aggregation and inference; deployment done by solution-cli.',
  'RTSP 推流': 'RTSP streaming',
  'USB-C 5V2A 供电、支持 PoE、带三脚架螺纹与磁吸。Console 应用画廊里装一个应用就能出结果，是 L1 学员亲手实操的那一台。':
    'USB-C 5V2A powered, PoE-capable, with tripod thread and magnetic mount. Install one app from the Console gallery and get results — the unit L1 students handle themselves.',
  'reCamera 2002 Basic 视觉 AI 一体机': 'reCamera 2002 Basic vision AI all-in-one',
  'reCamera 2002 HQ PoE 相机': 'reCamera 2002 HQ PoE camera',
  'reCamera 2002 系列': 'reCamera 2002 series',
  'reCamera Console 应用画廊': 'reCamera Console app gallery',
  'reCamera → RTSP / 画廊应用 → 边缘主机': 'reCamera → RTSP / gallery apps → edge host',
  'reComputer Super J4012 边缘主机': 'reComputer Super J4012 edge host',
  'reComputer Super J4012（114110314，多路可选）':
    'reComputer Super J4012 (114110314, optional for multi-channel)',
  'solution-cli 安装、Agent 宿主挂载、人用 App 与 AI 用 CLI 的分工、断网降级':
    'solution-cli install, Agent host mounting, division between the human App and the AI CLI, offline degradation',
  '一台相机 + 一台主机就能跑通一条视觉链路；不同档位对应不同的路数与算力。':
    'One camera + one host runs a whole vision chain; different tiers map to different channel counts and compute.',
  '不做 NVR 录像与长期存储方案': 'No NVR recording or long-term storage design',
  不包含人脸身份识别与生物特征追踪: 'No face identification or biometric tracking',
  '不承诺特定场景下的识别准确率，受光照、距离、遮挡与场景复杂度影响':
    'No promised recognition accuracy in specific scenes; it depends on lighting, distance, occlusion and scene complexity',
  不用于毫秒级生命安全制动控制: 'Not for millisecond life-safety braking control',
  '五步装一个应用 → 我的项目选型 4 问 → 总结答疑':
    'Install an app in five steps → 4 sizing questions for my project → wrap-up Q&A',
  '五步装应用 · 推流进边缘主机': 'Five-step app install · stream into the edge host',
  '交付：方案 + BOM + 部署计划、现场验证记录（部署成功或明确定位失败）、复盘。不做人脸识别，不做模型训练与量化。':
    'Delivery: solution + BOM + deployment plan, on-site verification record (success or clearly located failure), retrospective. No face recognition, no model training or quantization.',
  '产出 AI 需求卡与核对记录、亲手装好的一个应用、每人一份选型 4 问初判。':
    'Outputs: AI requirements card with check record, one app installed by hand, and a per-person first pass at the 4 sizing questions.',
  '亲手体验：五步装一个应用': 'Hands-on: install an app in five steps',
  '亲手在 reCamera 上走通五步，装好一个应用':
    'Walk the five steps on a reCamera yourself and finish installing one app',
  '亲手装应用 + 4 问初判': 'Install an app by hand + first pass at 4 questions',
  '关键转折点 · 从「装一个应用」到「交付一条链路」':
    'Key turning point · from installing one app to delivering a whole chain',
  '判断单点位一体机、轻量边缘主机、高算力主机该怎么选':
    'Judge how to choose among single-point all-in-ones, lightweight edge hosts and high-compute hosts',
  '单点位 AI 一体机 · 学员亲手装应用':
    'Single-point AI all-in-one · students install apps themselves',
  '单点位 AI 一体机，镜头与算力在同一台设备里':
    'Single-point AI all-in-one: lens and compute in the same device',
  '单点位的目标检测、分类、计数与文字识别':
    'Single-point object detection, classification, counting and text recognition',
  '单路部署流程、verify_required、退出码与排障上限':
    'Single-channel deployment flow, verify_required, exit codes and troubleshooting limits',
  '参数分层、可热改项与必须重启的项，人机分工的护栏':
    'Parameter layers, hot-changeable items versus restart-required items, and human-machine guardrails',
  '参数热改与护栏 → 多路 RTSP 汇聚 → 项目收尾与复盘':
    'Hot parameter changes and guardrails → multi-channel RTSP aggregation → project close-out and review',
  参数热改与管理: 'Hot parameter changes and management',
  '另配 PoE 交换机、千兆路由器、便携显示器与 Cat6 跳线；场景模拟物料包（工件、安全帽标贴、文字卡、二维码）用于搭建检测场景。':
    'Also PoE switch, gigabit router, portable monitor and Cat6 patch cables; a scene-simulation kit (workpieces, helmet stickers, text cards, QR codes) builds detection scenes.',
  '可选 · 展示产品线算力上限': 'Optional · shows the compute ceiling of the product line',
  '含 Console 装应用步骤、推流参数、verify 结果与排障过程；多路时记录码率与算力占用。':
    'Includes Console app-install steps, streaming parameters, verify results and troubleshooting; for multi-channel, record bitrate and compute usage.',
  '含相机档位、主机档位、必需配件与可选配件，标注兼容性评级（VERIFIED / REQUIRES_ADAPTER / INCOMPATIBLE）与成本量级。':
    'Covers camera tiers, host tiers, required and optional accessories, with compatibility ratings (VERIFIED / REQUIRES_ADAPTER / INCOMPATIBLE) and cost order of magnitude.',
  '固定机位 · 模拟现场高低位视角': 'Fixed mount · simulates high and low site viewpoints',
  '在 reCamera 上亲手装好一个应用并看到效果':
    'Install one app on a reCamera yourself and see the effect',
  '场景、工况、约束、验收的完整描述与黄金追问：室内外、光照、距离、要不要利旧':
    'Full description of scenario, operating conditions, constraints and acceptance, plus golden follow-ups: indoor/outdoor, lighting, distance, reuse of existing gear',
  '多机位主力 · PoE 单线供电推流': 'Multi-camera workhorse · PoE single-cable power and streaming',
  '多机位主力，PoE 单线供电推流': 'Multi-camera workhorse, PoE single-cable power and streaming',
  '多路 RTSP 接入边缘主机、码率与算力取舍，最后提交自己项目的收尾复盘':
    'Multi-channel RTSP into the edge host, bitrate versus compute trade-offs, then submit a closed-loop retrospective of your own project',
  多路汇聚与项目复盘: 'Multi-channel aggregation and project retrospective',
  '多路相机的 RTSP 汇聚与边缘推理': 'RTSP aggregation of multiple cameras and edge inference',
  '完成单路部署与参数热改，并能复现':
    'Complete single-channel deployment and hot parameter changes, reproducibly',
  '工具链与环境 → 需求工程与黄金追问 → 方案探索与工况诊断':
    'Toolchain and environment → requirements engineering and golden follow-ups → solution exploration and condition diagnosis',
  应对真实光照与误报: 'Cope with real lighting and false alarms',
  '开场演示：镜头前先看效果': 'Opening demo: see the effect in front of the lens first',
  '必需 / 可选配件、兼容性评级（VERIFIED / REQUIRES_ADAPTER / INCOMPATIBLE）、成本量级':
    'Required / optional accessories, compatibility ratings (VERIFIED / REQUIRES_ADAPTER / INCOMPATIBLE), cost order of magnitude',
  '把场景、工况、约束、验收写成一页需求；AI 给出的方案与设备清单逐条回方案门户核对，留下差异记录。':
    "Write scenario, conditions, constraints and acceptance into a one-page requirement; check AI's solution and device list line by line against the solution portal, keeping a difference record.",
  '把多路相机汇聚到边缘主机，走通 RTSP 接入':
    'Aggregate multiple cameras onto the edge host and get RTSP ingestion working',
  '把现场需求写成 AI 能用的需求卡，拿到方案与设备清单':
    'Write site requirements into a requirements card AI can use, and get a solution and device list',
  '提需求 + 档位': 'Raise requirements + tiers',
  '提需求 → 方案 → BOM → 部署 → 热改':
    'Raise requirements → solution → BOM → deployment → hot changes',
  '方案门户约 40 个行业案例 + 选型配置器，先建立「不用从零开发」的认知':
    'Around 40 industry cases plus a sizing configurator on the solution portal, first building the awareness that you need not develop from zero',
  核心链路: 'Core chain',
  '检测 / 分类 / 文字识别 / 计数，配行业例子与误报边界':
    'Detection / classification / text recognition / counting, with industry examples and false-alarm boundaries',
  '模块 3–4': 'Modules 3–4',
  '模块 5–6': 'Modules 5–6',
  '模型训练、量化部署、源码级改造不在课程内，由 AI 辅助或专业团队承接':
    'Model training, quantised deployment and source-level modification are out of course scope, handled with AI assistance or by specialist teams',
  '每组一张需求卡，讲师逐组投屏让 AI 输出方案、设备与成本量级':
    'One requirements card per group; the instructor screens each group in turn while AI outputs solution, devices and cost order of magnitude',
  '每组写需求卡让 AI 出方案 → 一体机 / 轻量主机 / 高算力主机怎么选':
    'Each group writes a requirements card for AI to produce a solution → how to choose among all-in-one / lightweight host / high-compute host',
  '每组走通登录 → 应用页 → 安装 → 启用 → 调试，再完成选型 4 问初判':
    'Each group walks login → app page → install → enable → tune, then completes a first pass at the 4 sizing questions',
  '现场打开一个已装好的应用，让人先看到「它真的认得出来」':
    'Open an installed app on site so people first see that it really recognises things',
  '用 AI 完成方案检索、BOM 选型与部署验证':
    'Use AI for solution search, BOM selection and deployment verification',
  '用 AI 调方案、选设备、做部署': 'Use AI to tune solutions, pick devices and deploy',
  '用 AI 调方案、选设备、做部署：单点位用 reCamera 一体机即装即用，多路汇聚上边缘主机，每一步产出都由人验证。':
    'Use AI to tune solutions, pick devices and deploy: single points use the reCamera all-in-one install-and-go, multi-channel aggregation goes to an edge host, and every output is human-verified.',
  画廊装应用并启用: 'Install and enable apps from the gallery',
  '登录 Console': 'Log in to Console',
  '看懂视觉 AI，判断该不该做': 'Understand vision AI and judge whether to do it',
  '看现成方案 + 提一次需求 + 亲手装一个应用':
    'See ready-made solutions + raise one requirement + install an app yourself',
  '约 3 小时 · 7 个环节 · 看方案、提需求、亲手装一个应用':
    'About 3 hours · 7 steps · see solutions, raise requirements, install an app yourself',
  '给出兼容性核对结论，并留下验证记录':
    'Give compatibility-check conclusions and leave verification records',
  '装应用很快，但交付要考虑机位、供电、码率、网络与多路汇聚。哪一步 AI 说得对、哪一步必须到现场看，是这门课真正要教会的东西。':
    'Installing an app is quick, but delivery must consider camera placement, power, bitrate, network and multi-channel aggregation. Which steps AI gets right and which must be checked on site is what this course really teaches.',
  '视觉 AI 能做什么': 'What vision AI can do',
  '视觉分析用于辅助决策与事件告警，不用于毫秒级生命安全控制；课堂与交付均不包含人脸身份识别。':
    'Visual analysis supports decision-making and event alarms, not millisecond life-safety control; neither class nor delivery includes face identification.',
  '设备与平台：旧 / 新、单路 / 多路':
    'Devices and platforms: old / new, single-channel / multi-channel',
  '设备管理 API': 'Device management API',
  '说清检测 / 分类 / 识别 / 计数各能解决什么问题':
    'State what detection / classification / recognition / counting each solve',
  '说清视觉 AI 能做什么、不能做什么，边界在哪':
    'State what vision AI can and cannot do, and where the boundaries lie',
  '读懂 AI 的答案：一体机 / 轻量主机 / 高算力主机的档位与成本量级':
    "Read AI's answer: tiers and cost order of magnitude of all-in-ones / lightweight hosts / high-compute hosts",
  '读懂并验证 AI 给出的方案、BOM 与成本量级':
    "Read and verify AI's solution, BOM and cost order of magnitude",
  '调试效果、按需推流': 'Tune the effect, stream on demand',
  '轻量边缘主机 · 几路以内汇聚与推理':
    'Lightweight edge host · aggregation and inference within a few channels',
  '轻量边缘主机，几路以内一台搞定': 'Lightweight edge host: one unit handles a few channels',
  '迷你三脚架（114993412）': 'Mini tripod (114993412)',
  部署交付与多路汇聚: 'Deployment delivery and multi-channel aggregation',
  部署验证记录与复盘: 'Deployment verification record and retrospective',
  '镜头前看效果 → 视觉 AI 能做什么 → 约 40 个案例与选型配置器':
    'See the effect in front of the lens → what vision AI can do → around 40 cases and a sizing configurator',
  '门店客流、园区安全、仓储物流、养老看护等场景的事件告警':
    'Event alarms for store footfall, park security, warehousing logistics, elder care and similar scenes',
  '需求 → 方案 → BOM → 部署 → 参数热改 → 验证':
    'Requirements → solution → BOM → deployment → hot parameter changes → verification',
  '项目分享、扫码带走学员手册、预告 L2 的部署与验证':
    "Project sharing, scan to take the student handbook, preview of L2's deployment and verification",
  '高算力主机 · 多路高帧率可选': 'High-compute host · multi-channel high frame rate optional',
  '高算力主机，多路高帧率与大模型可选':
    'High-compute host, with multi-channel high frame rate and large models optional',
  // M5
  'Home Assistant（L2 看板）': 'Home Assistant (L2 dashboard)',
  'L1 · I2C 接 Wio，营内不配 Beginner Kit 整板':
    'L1 · I2C to Wio; no full Beginner Kit board in camp',
  'L1 一块屏就能上；L2 才需要节点、网关与看板三段。':
    'L1 runs with one screen; only L2 needs the three stages of node, gateway and dashboard.',
  'L1 体验档 · 彩色屏 + Wi-Fi，气象站上屏':
    'L1 experience tier · color screen + Wi-Fi, weather station on screen',
  'L1 体验档：最快看到「测什么 → 数据上屏」':
    'L1 experience tier: the fastest way to see what to measure and data on screen',
  'L1 带走 AI 需求卡与选型 4 问初判；L2 交付节点分配表、部署验证记录与告警配置，并提交复盘。':
    'L1 takes away an AI requirements card and a first pass at the 4 sizing questions; L2 delivers a node allocation sheet, deployment verification records and alarm configuration, plus a review.',
  'L1 的目标是「看懂并敢判断」：知道测什么、怎么传、数据去哪，亲手让读数上屏。L2 的目标是「能交付」：把节点接进网关、把数据接出看板、把告警配到能用。':
    'L1 aims at understand and dare to judge: know what to measure, how it travels, where data goes, and put readings on screen yourself. L2 aims at can deliver: join nodes to the gateway, bring data out to a dashboard, configure alarms until usable.',
  'L1 约 3 小时 / L2 约 2 天': 'L1 ~3 hours / L2 ~2 days',
  'L1 走 Wi-Fi 上屏，不需要网关；L2 才进入 LoRaWAN 的节点、网关与平台。':
    'L1 goes on-screen over Wi-Fi, no gateway needed; only L2 enters LoRaWAN nodes, gateways and platforms.',
  'L1：农业园区 / 温室 / 果园 / 仓储 / 市政水务 / 园区运营的项目负责人与采购决策人':
    'L1: project owners and purchasing decision-makers in agricultural parks / greenhouses / orchards / warehousing / municipal water / park operations',
  'L2 · 土壤水分 / EC / 温度三合一': 'L2 · soil moisture / EC / temperature 3-in-1',
  'L2 · 本地 HA 看板与阈值告警': 'L2 · local HA dashboard and threshold alarms',
  'L2 · 空气温湿度与 CO₂ 节点': 'L2 · air temperature/humidity and CO₂ node',
  'L2 · 节点汇聚与上行': 'L2 · node aggregation and uplink',
  'L2 主线：土壤水分 / EC / 温度': 'L2 main line: soil moisture / EC / temperature',
  'L2 主线：空气温湿度与 CO₂': 'L2 main line: air temperature/humidity and CO₂',
  'L2：把节点数据汇聚上行': 'L2: aggregate node data and send it uplink',
  'L2：本地 HA 看板与告警': 'L2: local HA dashboard and alarms',
  'LoRaWAN 传感网': 'LoRaWAN sensor network',
  'LoRaWAN 无线节点，测空气温湿度与 CO₂，电池供电、免布线。课堂上作为「室内环境」那一类点位的主力节点。':
    'A LoRaWAN wireless node measuring air temperature/humidity and CO₂, battery-powered and wiring-free. In class it is the workhorse node for the indoor-environment class of points.',
  'LoRaWAN 网关是区域中心：节点把数据发给它，它再上行到平台。课堂上看清「节点 → 网关 → 平台 → 看板」这条链。':
    'The LoRaWAN gateway is the regional centre: nodes send data to it and it uplinks to the platform. In class, see the whole chain node → gateway → platform → dashboard clearly.',
  'LoRaWAN 节点入网、网关回传与云端解码':
    'LoRaWAN node joining, gateway backhaul and cloud decoding',
  'LoRaWAN 链路 + 看板': 'LoRaWAN link + dashboard',
  'LoRaWAN 频段（AS923 / EU868 / US915）是采购决策，不可配置互换':
    'LoRaWAN bands (AS923 / EU868 / US915) are a purchasing decision, not swappable by configuration',
  'Open API 深度集成、模型训练与源码级改造不在课程内':
    'Deep Open API integration, model training and source-level modification are outside the course',
  'RS485 / 4G / LoRaWAN / Wi-Fi 四条链路对比，各自适合什么点位、数据去哪':
    'Comparing the four links RS485 / 4G / LoRaWAN / Wi-Fi: which points each suits and where data goes',
  'SenseCAP M2 LoRaWAN 网关': 'SenseCAP M2 LoRaWAN gateway',
  'SenseCAP M2 LoRaWAN 网关（L2）': 'SenseCAP M2 LoRaWAN gateway (L2)',
  'SenseCAP M2 网关': 'SenseCAP M2 gateway',
  'SenseCAP S2103 / S2105（L2 主线）': 'SenseCAP S2103 / S2105 (L2 main line)',
  'SenseCAP S2103 CO₂ 温湿度节点（L2）': 'SenseCAP S2103 CO₂ temperature/humidity node (L2)',
  'SenseCAP S2103 环境节点': 'SenseCAP S2103 environment node',
  'SenseCAP S2105 土壤三合一节点（L2）': 'SenseCAP S2105 soil 3-in-1 node (L2)',
  'SenseCAP S2105 土壤节点': 'SenseCAP S2105 soil node',
  'Wio Terminal + 独立 Grove 模块': 'Wio Terminal + discrete Grove modules',
  'Wio Terminal + 独立 Grove 温湿度 / 气压模块（L1）':
    'Wio Terminal + discrete Grove temperature/humidity / pressure modules (L1)',
  'Wio Terminal 与 Grove 传感器模块': 'Wio Terminal and Grove sensor modules',
  'Wio Terminal 套件是体验与评估载体，工业部署需 S210x 节点加网关链路':
    'The Wio Terminal kit is an experience and evaluation vehicle; industrial deployment needs S210x nodes plus a gateway link',
  'Wio Terminal 自带 2.4 吋彩屏与 Wi-Fi，接上独立的温湿度、气压模块就能在本机显示读数。营内不配 Grove Beginner Kit 整板，只按官方图讲一句。':
    'Wio Terminal has a built-in 2.4-inch color screen and Wi-Fi; plug in discrete temperature/humidity and pressure modules and readings show on-device. Camp does not issue the full Grove Beginner Kit board — one sentence against the official diagram only.',
  'Wio Terminal（L1 体验档）': 'Wio Terminal (L1 experience tier)',
  'reComputer RK3576-0864（L2 · HA 看板）': 'reComputer RK3576-0864 (L2 · HA dashboard)',
  'solution-cli 安装与环境；逐一认识 S2103 / S2105 / M2 网关，建立设备角色表':
    'solution-cli install and environment; meet S2103 / S2105 / M2 gateway one by one and build a device role sheet',
  '上报间隔与阈值热改；阈值 / 趋势突变 / 设备离线 / 电量低四级告警与通知渠道':
    'Hot changes to reporting interval and thresholds; four alarm levels — threshold / trend jump / device offline / low battery — and notification channels',
  '不做传感器校准实验室级标定，读数按出厂量程使用':
    'No laboratory-grade sensor calibration; readings used within factory ranges',
  '不包含声音 / 噪声检测': 'No sound / noise detection',
  '不包含烟感 / 烟雾报警与消防合规相关设计':
    'No smoke sensing / smoke alarm or fire-code compliance design',
  不包含视频录像与视觉识别: 'No video recording or visual recognition',
  '不承诺在无信号、极端温湿度或强电磁环境下的稳定通信':
    'No promise of stable communication with no signal, extreme temperature/humidity or strong electromagnetic environments',
  '与 M1 共用同一台底座，跑 Home Assistant 做本地看板与阈值告警。数据留在内网，适合不希望上公网的客户。':
    'Shares the same base unit with M1, running Home Assistant for a local dashboard and threshold alarms. Data stays on the intranet — suited to customers who do not want the public internet.',
  '交付：节点分配表、方案与 BOM、部署验证记录、告警配置、复盘。不含声音 / 噪声、烟感、视频录像。':
    'Delivery: node allocation sheet, solution & BOM, deployment verification record, alarm configuration, retrospective. No sound / noise, smoke sensing or video recording.',
  '产出 AI 需求卡与核对记录、亲手搭出的模拟气象站、每人一份选型 4 问初判。':
    'Outputs: AI requirements card with check record, a simulated weather station built by hand, and a per-person first pass at the 4 sizing questions.',
  '亲手体验：搭一个模拟气象站': 'Hands-on: build a simulated weather station',
  '亲手搭 + 4 问初判': 'Build by hand + first pass at 4 questions',
  '亲手搭一个模拟气象站，让温度、湿度、气压上屏':
    'Build a simulated weather station by hand and put temperature, humidity and pressure on screen',
  '亲手让模拟气象站显示温度、湿度、气压':
    'Make the simulated weather station show temperature, humidity and pressure yourself',
  '体验档一块屏就能看到读数；工业档要节点、网关与看板三段才成一条链路。':
    'The experience tier shows readings on one screen; the industrial tier needs node, gateway and dashboard — three stages — to form a chain.',
  '关键转折点 · 从「看到读数」到「能长期跑」':
    'Key turning point · from seeing readings to running long-term',
  '写清监测参数、点位、上报周期、供电联网条件与验收标准；AI 给的方案逐条回方案门户核对。':
    'Write monitoring parameters, points, reporting interval, power/network conditions and acceptance criteria clearly; check the AI solution line by line against the solution portal.',
  写清监测参数与点位: 'Write monitoring parameters and points clearly',
  '农业 / 仓储 / 市政 / 工业四类场景，传感器分类与「测什么 → 管什么」；T1000-E 现场演示':
    'Four scene families — agriculture / warehousing / municipal / industrial — sensor taxonomy and what to measure versus what to manage; live T1000-E demo',
  '农业园区、温室、仓储、市政水务、园区运营等场景':
    'Agricultural parks, greenhouses, warehousing, municipal water, park operations and similar scenes',
  '判断 RS485 / 4G / LoRaWAN / Wi-Fi 四条链路各自适合什么点位':
    'Judge which points each of the four links — RS485 / 4G / LoRaWAN / Wi-Fi — suits',
  参数热改与多级告警: 'Hot parameter changes and multi-level alarms',
  '取独立模块 → 断电接线 → 同伴互查 → 上电上屏 → 制造变化看读数':
    'Take discrete modules → wire with power off → peer check → power on and display → create a change and watch readings',
  '另配 USB-C 数据线与 Grove 连接线；T1000-E 按课堂共用 1–2 台做工业节点演示。':
    'Also USB-C data cables and Grove cables; 1–2 shared T1000-E units per class demo industrial nodes.',
  '含节点型号、网关、频段、防护等级与配件，标注量程精度与成本量级。':
    'Covers node models, gateway, band, IP rating and accessories, with range/accuracy and cost order of magnitude.',
  告警配置与复盘: 'Alarm configuration and retrospective',
  回方案门户核对频段与量程: 'Check band and range back on the solution portal',
  '土壤三合一节点，探针插入土层测水分、EC 与温度，IP 防护适合户外长期部署。对应「农业园区」那一类点位。':
    'A soil 3-in-1 node: probe inserted into the soil measures moisture, EC and temperature; IP protection suits long-term outdoor deployment. Matches the agricultural-park class of points.',
  '在温室、河道、库房布 LoRaWAN 传感网：节点、网关、看板、告警串成一条线。':
    'Lay a LoRaWAN sensor network across greenhouses, river channels and stores: node, gateway, dashboard and alarms strung into one line.',
  '在温室、河道、库房布一张 LoRaWAN 传感网：节点 → 网关 → 看板 → 告警，端到端交付。':
    'Lay a LoRaWAN sensor network across greenhouses, river channels and stores: node → gateway → dashboard → alarms, delivered end to end.',
  '完成节点入网、网关回传与数据解码': 'Complete node joining, gateway backhaul and data decoding',
  '工具链与设备清点 → 需求工程 → 方案探索 → BOM 选型与频段核对':
    'Toolchain and device inventory → requirements engineering → solution exploration → BOM selection and band check',
  工具链认知与设备清点: 'Toolchain awareness and device inventory',
  '开场演示：气象站已经在报数': 'Opening demo: the weather station is already reporting',
  '把 LoRaWAN 节点接进网关，数据上看板并配阈值告警':
    'Join LoRaWAN nodes to the gateway, put data on a dashboard and configure threshold alarms',
  把数据接出来做看板与多级告警: 'Pull the data out for dashboards and multi-level alarms',
  '把自己的点位从需求做到验证，提交节点分配表与复盘':
    'Take your own points from requirements to verification, submitting a node allocation sheet and retrospective',
  接出数据做阈值告警: 'Pull data out for threshold alarms',
  '接线、上电、上屏、制造变化 → 我的项目选型 4 问 → 总结答疑':
    'Wire, power on, display, create a change → 4 sizing questions for my project → wrap-up Q&A',
  '提需求 + 四条链路': 'Raise requirements + four links',
  '提需求 → 方案 → BOM → 频段与防护核对':
    'Raise requirements → solution → BOM → band and protection check',
  '搜农业环境监测 / 气象 / 定位 / 震动四类方案，看户外、偏远、断网工况下的可行性':
    'Search four solution families — agricultural environmental monitoring / weather / positioning / vibration — and check feasibility under outdoor, remote and offline conditions',
  '数据接出到看板、阈值与离线告警': 'Data extraction to dashboards, threshold and offline alarms',
  '方案门户走读四个方案：气象站、农业环境监测、室内外定位、震动检测':
    'Walk four solutions on the portal: weather station, agricultural environmental monitoring, indoor/outdoor positioning, vibration detection',
  '本地 ChirpStack / 自建看板属进阶延伸，不是必做交付':
    'Local ChirpStack / self-built dashboards are advanced extensions, not required deliverables',
  '模块 0–3': 'Modules 0–3',
  '模块 4–6': 'Modules 4–6',
  '每个节点的位置、测量项、上报间隔、入网状态与解码结果，以及 verify 与排障过程。':
    "Each node's location, measurement items, reporting interval, join state and decoding results, plus the verify and troubleshooting process.",
  '每人完成选型 4 问初判，项目分享，扫码带走学员手册，预告 L2':
    'Everyone completes a first pass at the 4 sizing questions, shares projects, scans to take the student handbook, and gets a preview of L2',
  '每组一张需求卡，按「AI 说法 → 官方页面写法 → 结论 → 证据 URL」逐条验真':
    'One requirements card per group, verifying line by line as AI claim → official-page wording → conclusion → evidence URL',
  '每组写需求卡让 AI 出方案 → RS485 / 4G / LoRaWAN / Wi-Fi 怎么选':
    'Each group writes a requirements card for AI to produce a solution → how to choose among RS485 / 4G / LoRaWAN / Wi-Fi',
  '气象站报数 → 四类场景与传感器 → 四个现成方案':
    'Weather station reporting → four scene families and sensors → four ready-made solutions',
  '独立 Grove 温湿度 / 气压模块': 'Discrete Grove temperature/humidity / barometric modules',
  环境感知能做什么: 'What environmental sensing can do',
  '环境数据用于监测与告警辅助，不用于生命安全控制；涉及烟感、消防的场景不属于本课程范围。':
    'Environmental data supports monitoring and alarm assistance, not life-safety control; smoke-sensing and fire-protection scenes are out of course scope.',
  '现场打开搭好的模拟气象站，Wio 屏与 HA 面板实时刷新，先看到「数据真的在动」':
    'Open the built simulated weather station on site, with the Wio screen and HA panel refreshing live, so people first see that the data really moves',
  '监测场景、点位、工况、约束、验收；四问：测什么参数、多久报一次、供电联网条件、数据给谁看':
    'Monitoring scenario, points, conditions, constraints, acceptance; four questions: which parameters, how often to report, power/network conditions, who sees the data',
  '看懂环境监测，判断该不该做': 'Understand environmental monitoring and judge whether to do it',
  '看现成方案 + 提一次需求 + 亲手搭一个气象站':
    'See ready-made solutions + raise one requirement + build a weather station yourself',
  稳稳接进看板: 'Bring them steadily onto the dashboard',
  '空气温湿度、CO₂、土壤水分 / EC / 温度等环境参数采集':
    'Collection of environmental parameters such as air temperature/humidity, CO₂, soil moisture / EC / temperature',
  '约 2 天': 'About 2 days',
  '约 2 天 · 12–16h': 'About 2 days · 12–16h',
  '约 2 天 · 节点 → 网关 → 看板 → 告警的端到端交付':
    'About 2 days · end-to-end delivery of node → gateway → dashboard → alarms',
  '约 3 小时 · 7 个环节 · 看方案、提需求、亲手搭一个气象站':
    'About 3 hours · 7 steps · see solutions, raise requirements, build a weather station yourself',
  约2天: 'About 2 days',
  给出频段与防护等级的选型结论: 'Give selection conclusions on band and IP rating',
  网关回传与解码: 'Gateway backhaul and decoding',
  '节点 OTAA 入网': 'Node OTAA join',
  '节点 OTAA 入网 → 网关回传 → 云端解码出数 → 再把数据接出来':
    'Node OTAA join → gateway backhaul → cloud decoding into readings → then pull the data out',
  '节点 → LoRaWAN 网关 → 平台 / HA 看板': 'Node → LoRaWAN gateway → platform / HA dashboard',
  '节点 → 网关 → 看板 → 告警的端到端交付':
    'End-to-end delivery of node → gateway → dashboard → alarms',
  '节点与网关选型、频段匹配、防护等级、成本量级；S2100 只作官网图认知':
    'Node and gateway selection, band matching, IP rating, cost order of magnitude; S2100 appears only as an official-site image for awareness',
  '节点入网 → 网关 → 解码 → 看板 / 告警': 'Node join → gateway → decoding → dashboard / alarms',
  '节点入网与解码出数 → 数据接出与看板 → 多级告警 → 项目收尾与复盘':
    'Node join and decoding into readings → data extraction and dashboard → multi-level alarms → project close-out and review',
  '节点分配表、部署验证记录与复盘':
    'Node allocation sheet, deployment verification record and retrospective',
  节点分配表与部署验证记录: 'Node allocation sheet and deployment verification record',
  '设备与链路：四条路怎么选': 'Devices and links: how to choose among four paths',
  '说清传感器测什么、数据怎么到看板':
    'State clearly what sensors measure and how data reaches the dashboard',
  '说清要监测什么参数、多久报一次、数据给谁看':
    'State which parameters to monitor, how often to report, and who sees the data',
  '读数上屏只是第一步。频段对不对、防护等级够不够、电池能撑多久、断网了数据还在不在——这些才是环境监测项目真正会翻车的地方。':
    'Getting readings on screen is only step one. Whether the band is right, the IP rating sufficient, the battery lasts, and data survives an outage — these are where environmental-monitoring projects really fail.',
  '部署一张 LoRaWAN 传感器网络': 'Deploy a LoRaWAN sensor network',
  '部署与验证：节点入网到看板': 'Deployment and verification: from node join to dashboard',
  '采样周期通常 1–60 分钟，属低频物联，不适合毫秒级实时反馈控制':
    'Sampling interval is usually 1–60 minutes: low-frequency IoT, not suited to millisecond closed-loop control',
  '阈值 / 趋势突变 / 离线 / 低电量四类告警的配置，以及哪些结论 AI 给对了、哪些必须人改。':
    'Configuring four alarm types — threshold / trend jump / offline / low battery — plus which conclusions AI got right and which humans must change.',
  项目迁移与复盘: 'Project migration and retrospective',

  // ── levelMeta（两档标签） ──
  'L1 · 体验与决策': 'L1 · Experience & Decision',
  '半天看懂方案，判断该不该做、要配什么':
    'Half a day to understand the solution and judge whether to do it and what to kit',
  'L2 · 实战与交付': 'L2 · Hands-on & Delivery',
  亲手部署一套能交付给客户的系统: 'Deploy a system yourself that can be handed to a customer',
  // ── 2026-12 M6 定稿补译 ──
  '在桌面机械臂上，从网页直控、主从遥操到手拖示教，最后让 AI 替你看、替你护着去抓取。':
    'On a desktop robot arm, go from web cockpit control and leader–follower teleoperation to hand-guided teaching, then let AI watch and guard while it grasps for you.',
  '不教机器人学：先判该用哪一档机械臂，再亲手用三种方式让它动起来，最后让 AI 替你看、替你护着去抓取。':
    'Not a robotics class: first decide which arm tier you need, then make it move yourself in three ways, and finally let AI watch and guard while it grasps for you.',
  '让 AI 替你看、替你护着去抓取': 'let AI watch and guard while it grasps for you',
  'L1 约 110 分钟 / L2 核心 195 分钟 + 选做 40 分钟':
    'L1 ~110 min / L2 core 195 min + optional 40 min',
  'L1 不要求技术背景，但必须全程遵守安全红线；L2 须课前按环境准备指南装好 Python、uv、rebot-companion 与 TRAE，现场每个通电站点有人守断电开关':
    'L1 needs no technical background but requires following the safety red lines throughout; for L2, install Python, uv, rebot-companion and TRAE before class per the environment prep guide, and every powered station must have someone guarding its cutoff switch on site.',
  '展厅展位与教学演示：语音/视觉交互迎宾、命名点位巡游演示':
    'Exhibition booths and teaching demos: voice/visual interactive greeting and named-pose patrol demos',
  '实训与教研：主从示教采集、模仿学习推理的动手入口':
    'Labs and teaching research: a hands-on entry to leader–follower demonstration collection and imitation-learning inference',
  'SenseCraft Solution 方案（rebot_agent_arm）':
    'SenseCraft Solution reference design (rebot_agent_arm)',
  'armd 网页驾驶舱': 'armd web cockpit',
  'SenseCraft Robotics（主从遥操与云端训练）':
    'SenseCraft Robotics (leader–follower teleoperation and cloud training)',
  '3D 沙盒 reBot Cyclops': '3D sandbox reBot Cyclops',
  'rebot-mcp 工具链（TRAE 客户端）': 'rebot-mcp toolchain (TRAE client)',
  'reBot Arm B601-DM（6 关节 + 力控夹爪，进阶档）':
    'reBot Arm B601-DM (6 joints + force-controlled gripper, advanced tier)',
  'reCamera 2002 8GB + B4 CAN 底板 + 天线（装在夹爪上）':
    'reCamera 2002 8GB + B4 CAN baseboard + antenna (mounted on the gripper)',
  'SO-ARM101 主从臂套装（入门档）': 'SO-ARM101 leader–follower arm kit (entry tier)',
  '24V 成品电源、6 寸 G 字夹 ×2 与独立开关排插':
    '24V off-the-shelf power supply, two 6-inch G-clamps and a switched power strip',
  '第 2 个 USB 相机（双视角采数）与 3D 打印相机支架':
    'A second USB camera (dual-view data collection) and a 3D-printed camera mount',
  '说清入门档与进阶档各能做什么、不能做什么':
    'Explain what the entry and advanced tiers can and cannot do',
  '用三种方式让机械臂动起来：网页直控、主从遥操、手拖示教':
    'Make the arm move in three ways: web cockpit control, leader–follower teleoperation and hand-guided teaching',
  '把 reCamera 装到夹爪上，开启端侧检测并读懂检测框与 ArUco 位姿':
    'Mount the reCamera on the gripper, enable on-device detection and read detection boxes and ArUco poses',
  '经 MCP 让 AI 控臂，同时知道哪些动作必须人盯着':
    'Let AI drive the arm through MCP while knowing which actions a human must watch',
  '判断自己的工位该买哪一档，以及安全底线在哪':
    'Decide which tier your own station should buy and where the safety bottom line lies',
  'L1：想知道机械臂能替自己干什么、该买哪一档的创客、教师、方案商与企业决策者':
    'L1: makers, teachers, solution providers and business decision-makers who want to know what an arm can do for them and which tier to buy',
  'L2：要把机械臂落到具体工位的方案商、工程师与进阶创客':
    'L2: solution providers, engineers and advanced makers who need to land an arm on a concrete station',
  准备开这门课的导师: 'Mentors preparing to teach this course',
  安全红线卡与三种控制方式对比表:
    'Safety red-line card and a comparison table of the three control modes',
  '沙盒通关记录与项目 1 页设想': 'Sandbox clear records and a one-page project concept',
  需求工作单与工位接入验证记录: 'Requirements worksheet and station onboarding verification record',
  采数自检表与复盘一页: 'Data-collection self-check sheet and a one-page retrospective',
  让一台机械臂替你干活: 'Let one robot arm work for you',
  '先判该用哪一档，再亲手让它动起来':
    'First decide which tier to use, then make it move with your own hands',
  '约 110 分钟': '~110 min',
  '三种控制方式各上手一次：驾驶舱直控、主从遥操、重力补偿手拖':
    'Try each of the three control modes once: cockpit direct control, leader–follower teleoperation, gravity-compensated hand guiding',
  '填出两档怎么选，并按上手体验改判开场选的档位':
    'Fill in the two-tier choice sheet and revise the tier picked at the opening based on hands-on experience',
  '复述安全红线：断电开关在哪、首跑限速 0.3、哪台臂没有急停':
    'Recite the safety red lines: where the cutoff switch is, the 0.3 first-run speed limit, and which arm has no emergency stop',
  把机械臂落到具体工位: 'Land the robot arm on a concrete station',
  '端侧视觉、示教采数与 AI 控臂，落到具体工位':
    'On-device vision, demonstration data collection and AI arm control, landed on a concrete station',
  '核心 195 分钟 + 选做 40 分钟': 'Core 195 min + optional 40 min',
  '开启端侧检测，读懂检测框与 ArUco 位姿':
    'Enable on-device detection and read detection boxes and ArUco poses',
  '采 15–20 条示教，发起云端训练并加载预训模型推理':
    'Collect 15–20 demonstrations, launch cloud training and load a pretrained model for inference',
  '让 AI 体检部署、设禁入区读回，再完成一次识别与抓放':
    'Let AI health-check the deployment, set a keep-out zone and read it back, then complete one detect and pick-and-place',
  '约 90 分钟（体验课 · L1 压缩版）': '~90 min (Experience course · L1 compressed)',
  核心工具链: 'Core toolchain',
  'armd / SenseCraft Robotics / rebot-mcp / 3D 沙盒':
    'armd / SenseCraft Robotics / rebot-mcp / 3D sandbox',
  '进阶档 · 6 关节 + 力控夹爪；套件不含电源与固定夹':
    'Advanced tier · 6 joints + force-controlled gripper; the kit includes neither power supply nor fixing clamps',
  'reCamera 2002 8GB + B4 CAN 底板 + 天线': 'reCamera 2002 8GB + B4 CAN baseboard + antenna',
  '装在夹爪上 · 板上跑 armd 与视觉检测；标准版 2002 无无线，下单确认整机带无线与 B4、天线':
    'Mounted on the gripper · runs armd and vision detection on board; the standard 2002 has no wireless, so confirm at order time that the unit ships with wireless, B4 and antenna',
  'SO-ARM101 主从臂套装': 'SO-ARM101 leader–follower arm kit',
  '入门档 · 5 关节 + 夹爪，主从遥操与示教采集；套装只带 1 个 USB 相机':
    'Entry tier · 5 joints + gripper, leader–follower teleoperation and demonstration collection; the kit ships with only one USB camera',
  '24V 成品电源 + 独立开关排插': '24V off-the-shelf power supply + switched power strip',
  软件急停不能替代物理断电: 'A software emergency stop cannot replace a physical power cut',
  '6 寸 G 字夹 ×2': '6-inch G-clamps ×2',
  把底座夹牢在桌面: 'Clamp the base firmly to the tabletop',
  '第 2 个 USB 相机（32×32 mm）': 'Second USB camera (32×32 mm)',
  '双视角采数必备 · 官方训练指南要求双相机':
    'Required for dual-view data collection · the official training guide requires two cameras',
  '3D 打印相机支架（官方 v5）': '3D-printed camera mount (official v5)',
  '眼在手上 · 套件装配第 1 步就是打印它': 'Eye-in-hand · printing it is step 1 of the kit assembly',
  '教具 + 5 cm ArUco 标记': 'Teaching props + 5 cm ArUco markers',
  抓取对象与标定基准: 'Grasping targets and calibration reference',
  '两档机械臂硬件 + 一块装在夹爪上的相机，构成「看得见、抓得着」的最小可交付组合。这里的入门档 / 进阶档指硬件，与上面的 L1 / L2 课程档位是两回事。':
    'Two arm hardware tiers plus one camera mounted on the gripper form the smallest loop that can see and grasp. Entry / advanced here refer to hardware, which is different from the L1 / L2 course tiers above.',
  '进阶档：手拖示教、网页直控、经 MCP 让 AI 控臂':
    'Advanced tier: hand-guided teaching, web cockpit control, AI arm control via MCP',
  '6 关节 + 力控平行夹爪，支持重力补偿手拖与命名点位。碰撞守卫默认关闭、阈值未在真机标定；租约看门狗 2.5 s，软件急停依赖网络与进程，课上必须有人守在断电开关旁。':
    '6 joints + force-controlled parallel gripper, supporting gravity-compensated hand guiding and named poses. The collision guard is off by default and its threshold is not calibrated on the real machine; the lease watchdog is 2.5 s and the software emergency stop depends on network and processes, so someone must guard the cutoff switch during class.',
  'reBot Arm B601-DM 机械臂': 'reBot Arm B601-DM robot arm',
  '入门档：主从遥操与示教采集':
    'Entry tier: leader–follower teleoperation and demonstration collection',
  '5 关节 + 1 夹爪的总线舵机方案，主臂动、从臂跟。无重力补偿、无机械零位校验、无物理急停——安全条款按这一档写。':
    'A bus-servo design with 5 joints + 1 gripper: the leader moves and the follower follows. No gravity compensation, no mechanical zero calibration, no physical emergency stop — the safety clauses are written for this tier.',
  'SO-ARM101 主从机械臂': 'SO-ARM101 leader–follower robot arms',
  'reCamera 2002 装在夹爪上': 'reCamera 2002 mounted on the gripper',
  '眼在手上：检测从「看见」变成「抓走」':
    'Eye-in-hand: detection goes from seeing to grasping away',
  '同一块 reCamera，在 M4 里看场景，在 M6 里装到夹爪上，板上跑 armd 与视觉检测。YOLO 权重不随安装包来，设备无模型时只剩 ArUco 可用。':
    'The same reCamera watches scenes in M4 and mounts on the gripper in M6, running armd and vision detection on board. YOLO weights do not ship with the installer; without a model on the device only ArUco remains available.',
  'reCamera 2002 视觉相机': 'reCamera 2002 vision camera',
  '另配 24V 成品电源（官方建议 24V 14.6A）、6 寸 G 字夹 ×2、独立开关排插、第 2 个 USB 相机、纸杯 / 积木 / 料盒与 A4 打印的 5 cm ArUco 标记。B601-DM 与 reCamera 是两件独立商品，不按「一套机器人」下单。':
    'Also prepare a 24V off-the-shelf supply (official recommendation 24V 14.6A), two 6-inch G-clamps, a switched power strip, a second USB camera, paper cups / blocks / bins and A4-printed 5 cm ArUco markers. B601-DM and reCamera are two separate products; do not order them as one robot kit.',
  '驾驶舱 + 遥操': 'Cockpit + teleoperation',
  '网页直控 · 主从遥操 · 手拖示教':
    'Web direct control · leader–follower teleoperation · hand-guided teaching',
  连上驾驶舱认点位: 'Connect to the cockpit and learn the poses',
  主从遥操走一遍: 'Run through leader–follower teleoperation once',
  '重力补偿手拖存 3 个命名点位': 'Hand-guide with gravity compensation and save 3 named poses',
  '视觉 + MCP 控臂': 'Vision + MCP arm control',
  '端侧检测 · AI 调工具控臂': 'On-device detection · AI calls tools to drive the arm',
  '相机装到夹爪上（眼在手上）': 'Mount the camera on the gripper (eye-in-hand)',
  '开启检测读懂框与 ArUco 位姿': 'Enable detection and read boxes and ArUco poses',
  '经 MCP 让 AI 体检、设禁入区再抓放':
    'Via MCP let AI health-check, set a keep-out zone, then pick and place',
  '关键转折点 · 从「它能动」到「它敢让它动」':
    'Key turning point · from it can move to daring to let it move',
  '机械臂动起来很容易，难的是知道什么动作可以让 AI 发起、什么必须人按下去。碰撞守卫默认关闭、没有物理急停的那一档，边界写不清就会出事。':
    'Making the arm move is easy; the hard part is knowing which actions AI may initiate and which a human must press. On the tier whose collision guard is off by default and which has no physical emergency stop, unclear boundaries lead to accidents.',
  '安装与部署都在课前完成，课堂不留安装时间；断网时沙盒与大模型演示走录屏兜底。':
    'Installation and deployment are completed before class; no class time is reserved for installation. When offline, sandbox and LLM demos fall back to screen recordings.',
  '安全红线 + 先判一档': 'Safety red lines + pick a tier first',
  '断电开关、首跑限速 0.3、哪台臂没有急停；看 1 分钟语音抓取案例，写下今天想让它干什么':
    'Cutoff switch, 0.3 first-run speed limit, which arm has no emergency stop; watch a 1-minute voice-grasping case and write down what you want it to do today',
  '机械臂在干什么：案例 + 沙盒 + AI 出方案':
    'What the arm is doing: cases + sandbox + AI drafts a plan',
  '沙盒通关 level1_coffee 与 level6_so101，记 5 轴 / 6 轴一句差别；看讲师向 AI 提纸杯分拣工位，对照方案与护栏':
    'Clear sandbox levels level1_coffee and level6_so101 and note the one-line difference between 5 and 6 axes; watch the instructor ask AI for a paper-cup sorting station and compare the plan and guardrails',
  '3D 沙盒 + solution-cli': '3D sandbox + solution-cli',
  网页驾驶舱直控: 'Web cockpit direct control',
  '关节滑块 → 笛卡尔 XYZ / RPY → 虚拟摇杆；沙盒模式跑通 PASS 后走「部署到真机」向导四步，首跑 ≤ 0.30×':
    'Joint sliders → Cartesian XYZ / RPY → virtual joystick; after a PASS in sandbox mode, walk the four-step deploy-to-real-robot wizard, first run ≤ 0.30×',
  主从臂遥操: 'Leader–follower teleoperation',
  '端口绑定、标定确认，手操主臂让从臂抓放积木 ≥ 1 次':
    'Port binding and calibration check, then move the leader by hand so the follower picks and places blocks at least once',
  '重力补偿手拖 + 点位巡游': 'Gravity-compensated hand guiding + pose patrol',
  '拖到 3 个位置存为命名点位，在 Poses 抽屉以 speed_scale ≤ 0.3 逐个巡游':
    'Drag to 3 positions and save them as named poses, then patrol them one by one from the Poses drawer at speed_scale ≤ 0.3',
  '收束：两档怎么选 + 改判': 'Wrap-up: how to choose between the two tiers + revise the call',
  '填三种控制方式对比表与两档选型表，回到开场改判并写原因':
    'Fill in the three-control-mode comparison table and the two-tier selection sheet, then revisit the opening choice and write down why it changed',
  'L2 · 视觉抓取': 'L2 · vision grasping',
  '开启端侧检测叠加，读懂检测框与 ArUco 位姿；点框抓取与 CONFIG 分拣待真机走查后再定是否进判据':
    'Enable the on-device detection overlay and read detection boxes and ArUco poses; box-pick grasping and CONFIG sorting enter the criteria only after the real-robot walkthrough',
  'L2 · 主从臂采集与训练': 'L2 · leader–follower collection and training',
  '标定 + 采 15–20 条示教 + 发起云端训练 + 加载预训模型推理；双视角采数按自检表核对':
    'Calibration + collecting 15–20 demonstrations + launching cloud training + loading a pretrained model for inference; check dual-view collection against the self-check sheet',
  'SO-ARM101 + 双相机': 'SO-ARM101 + dual cameras',
  'L2 · 用 AI 体检部署、配护栏、再控臂':
    'L2 · let AI health-check the deployment, set guardrails, then drive the arm',
  '手机关扭矩放手让 AI 体检（get_state / describe_safety），设 1 个禁入区并读回，再自然语言完成一次识别与抓放，判读返回值':
    'Turn torque off from the phone and let go so AI can health-check (get_state / describe_safety), set one keep-out zone and read it back, then complete one detect and pick-and-place in natural language, reading the return values',
  'L2 · 复盘与互评': 'L2 · retrospective and peer review',
  '每组 2 分钟讲最大的 1 个坑，回答「AI 做的，你怎么验证」':
    'Each group spends 2 minutes on its biggest pitfall and answers: AI did it — how do you verify?',
  'L2 · 从仿真到真机（选做）': 'L2 · from simulation to the real robot (optional)',
  '沙盒 / MuJoCo 备策略 + 预检 + 真机迁移；不计入必做判据':
    'Prepare a policy in the sandbox / MuJoCo + pre-checks + transfer to the real robot; not counted in the mandatory criteria',
  'rebot-sim（讲师机）': 'rebot-sim (instructor machine)',
  '点框抓取、轨迹回放、手眼标定官方只在仿真验证，真机走查通过前不进必做判据；YOLO 权重不随安装包来，无模型时只剩 ArUco。站上不写价格与开课时间。':
    'Box-pick grasping, trajectory replay and hand-eye calibration are officially validated only in simulation; they enter the mandatory criteria only after the real-robot walkthrough passes. YOLO weights do not ship with the installer; without a model only ArUco remains. The site publishes no prices or start dates.',
  '约 110 分钟（压缩版 90 分钟）': '~110 min (compressed 90 min)',
  约110min: '~110min',
  约195min: '~195min',
  '约 110 分钟 · 6 个环节（0–5）· 讲师开口 ≤ 20 min':
    '~110 min · 6 segments (0–5) · instructor talk ≤ 20 min',
  '环节 0–1 · 约 30 min': 'Segments 0–1 · ~30 min',
  '安全红线 + 沙盒与 AI 出方案': 'Safety red lines + sandbox and AI plan',
  '断电开关与先判一档 → 案例 + 沙盒两关 + 讲师向 AI 提需求':
    'Cutoff switch and pick a tier first → case + two sandbox levels + instructor asks AI for a plan',
  '环节 2–4 · 70 min 轮换': 'Segments 2–4 · 70 min rotation',
  三站点各上手一次: 'Hands-on once at each of the three stations',
  '驾驶舱直控 → 主从遥操 → 重力补偿手拖 + 命名点位巡游':
    'Cockpit direct control → leader–follower teleoperation → gravity-compensated hand guiding + named-pose patrol',
  '环节 5 · 约 10 min': 'Segment 5 · ~10 min',
  '两档怎么选 + 改判': 'How to choose between the two tiers + revise the call',
  '对比表与选型表填完，回到开场改判并写原因':
    'Finish the comparison and selection sheets, then revisit the opening choice and write down why',
  '产出安全红线卡、三种控制方式对比表、沙盒通关记录与项目 1 页设想。':
    'Produces the safety red-line card, the three-control-mode comparison table, sandbox clear records and a one-page project concept.',
  '核心 195 分钟 + 选做 40 分钟 · 6 组 · 讲师开口 ≤ 30 min':
    'Core 195 min + optional 40 min · 6 groups · instructor talk ≤ 30 min',
  '模块 1 · 50 min': 'Module 1 · 50 min',
  视觉抓取: 'Vision grasping',
  '开启端侧检测叠加，读懂检测框与 ArUco 位姿':
    'Enable the on-device detection overlay and read detection boxes and ArUco poses',
  '模块 2 · 65 min': 'Module 2 · 65 min',
  采集与训练: 'Collection and training',
  '双视角采 15–20 条示教 → 发起云端训练 → 加载预训模型推理':
    'Collect 15–20 demonstrations from two views → launch cloud training → load a pretrained model for inference',
  '模块 3 · 45 min': 'Module 3 · 45 min',
  'AI 控臂': 'AI arm control',
  'AI 体检部署 → 设禁入区并读回 → 自然语言识别与抓放，判读返回值':
    'AI health-checks the deployment → sets a keep-out zone and reads it back → detect and pick-and-place in natural language, reading the return values',
  '模块 4 · 15 min + 4A 选做 40 min': 'Module 4 · 15 min + 4A optional 40 min',
  '复盘 / 仿真到真机': 'Retrospective / simulation to real robot',
  '三种指导方式的边界与「AI 做的，你怎么验证」；4A 不计入必做':
    'The boundaries of the three guidance modes and AI did it — how do you verify?; 4A is not mandatory',
  '交付：需求工作单、工位接入验证记录、采数自检表、复盘一页。每 2–4 人一组，L2 按 6 组规划。':
    'Deliverables: requirements worksheet, station onboarding verification record, data-collection self-check sheet and a one-page retrospective. Groups of 2–4 people; L2 is planned for 6 groups.',
  'L1 一场不超过 12 人；只配 1 套 B601-DM 时直控与手拖同机串行轮换。安装与部署课前完成，课堂不留安装时间。':
    'L1 caps at 12 people per session; with only one B601-DM kit, direct control and hand guiding rotate serially on the same arm. Installation and deployment finish before class; no class time is reserved for installation.',
  'L1 带走安全红线卡、三种控制方式对比表与项目 1 页设想；L2 交付需求工作单、工位接入验证记录、采数自检表与复盘。':
    'L1 takes home the safety red-line card, the three-control-mode comparison table and a one-page project concept; L2 delivers the requirements worksheet, station onboarding verification record, data-collection self-check sheet and retrospective.',
  '断电开关位置、夹持范围、人的站位；网页直控 / 主从遥操 / 手拖示教各自适合什么场景。':
    'Cutoff switch location, gripper reach and where people stand; which scenarios suit web direct control, leader–follower teleoperation and hand-guided teaching respectively.',
  '工位尺寸、抓取对象、节拍要求与验收标准；夹持方式、命名点位与接入验证结果。':
    'Station dimensions, grasping targets, cycle-time requirements and acceptance criteria; gripping method, named poses and onboarding verification results.',
  采数自检表: 'Data-collection self-check sheet',
  '双视角位置、光照、轨迹完整性与失败样本记录，供后续训练或复盘使用。':
    'Dual-view positions, lighting, trajectory completeness and failure-sample records, for later training or retrospective use.',
  复盘一页: 'One-page retrospective',
  '哪些动作 AI 可以发起、哪些必须人按下去，以及这次工位接入踩到的坑。':
    'Which actions AI may initiate, which a human must press, and the pitfalls hit during this station onboarding.',
  '把安全边界与验证判据，落实到机械臂的每次抓取':
    'Bring safety boundaries and verification criteria down to every grasp of the arm',
  落实到机械臂的每次抓取: 'down to every grasp of the arm',
  'M6 学员不写代码：课程用 SenseCraft Solution 的现成方案 rebot_agent_arm，从三种控制方式上手，到端侧检测、示教采数与经 MCP 让 AI 控臂。讲师开口上限 L1 20 min、L2 30 min，配套安全告知书、课前预演检查与录屏兜底。':
    'M6 learners write no code: the course uses the ready-made SenseCraft Solution design rebot_agent_arm, from hands-on with the three control modes to on-device detection, demonstration collection and AI arm control via MCP. Instructor talk caps at 20 min for L1 and 30 min for L2, backed by a safety notice, a pre-class rehearsal checklist and screen-recording fallbacks.',
  '把沙盒与课堂的纸杯分拣工位换成自己的对象：纸杯、积木、料盒尺寸统一，抓取参数才不漂移；引导学员按材质与姿态改判档位。':
    'Swap the sandbox and classroom paper-cup sorting station for your own objects: keep paper cups, blocks and bins uniform in size so grasping parameters do not drift; guide learners to revise their tier choice by material and pose.',
  守住真机资格: 'Hold the real-robot qualification',
  '上真机前先在自己电脑的沙盒模式跑通 PASS，再走「部署到真机」向导四步；首跑限速 0.3，每个通电站点有人守断电开关。':
    'Before touching the real robot, get a PASS in sandbox mode on your own computer, then walk the four-step deploy-to-real-robot wizard; first run limited to 0.3, and every powered station has someone guarding its cutoff switch.',
  把验证留在课上: 'Keep verification in class',
  'L2 模块 3 让学员判读 describe_safety 与 detect 的返回值，回答「AI 做的，你怎么验证」；课后还原禁入区与点位。':
    'In L2 module 3 learners read the return values of describe_safety and detect and answer: AI did it — how do you verify? Restore keep-out zones and poses after class.',
  '安全条款按能力最弱的入门档写：无重力补偿、无机械零位校验、无物理急停，因此每个通电站点旁必须有人守着断电开关。':
    'Safety clauses are written for the weakest tier, the entry one: no gravity compensation, no mechanical zero calibration, no physical emergency stop — so every powered station must have someone guarding its cutoff switch.',
  '两条臂都靠断电来停：屏幕急停是软件急停，依赖网络与进程；断电时不在停车位的臂可能失力下坠。':
    'Both arms stop by cutting power: the on-screen emergency stop is software, dependent on network and processes; an arm away from its park pose may lose force and drop when power is cut.',
  '首跑任何新动作限速 speed_scale ≤ 0.3；先沙盒模式跑通 PASS，再走部署到真机向导四步。':
    "Any new motion's first run is limited to speed_scale ≤ 0.3; first get a PASS in sandbox mode, then walk the four-step deploy-to-real-robot wizard.",
  '桌面级机械臂的遥操、示教采集与网页直控':
    'Teleoperation, demonstration collection and web direct control of desktop-class arms',
  夹爪上的端侧视觉检测与抓取触发: 'On-device vision detection on the gripper and grasp triggering',
  '经 MCP 让 AI 发起受限动作': 'Letting AI initiate restricted actions via MCP',
  '创客、教师、方案商的选型判断与工位预演':
    'Tier-selection judgment and station rehearsal for makers, teachers and solution providers',
  '点框抓取、轨迹回放、手眼标定官方只在仿真验证，课堂不承诺真机跑通':
    'Box-pick grasping, trajectory replay and hand-eye calibration are officially validated only in simulation; class does not promise they run on the real robot',
  '碰撞守卫默认关闭且阈值未在真机标定，不承诺碰撞保护':
    'The collision guard is off by default and its threshold is not calibrated on the real machine; no collision protection is promised',
  'YOLO 权重不随安装包来；设备无模型时只剩 ArUco 可用':
    'YOLO weights do not ship with the installer; without a model on the device only ArUco remains available',
  '云端训练不承诺现场收敛；大模型与沙盒都要联网，断网走录屏':
    'Cloud training does not promise on-site convergence; the LLM and the sandbox both need network, and offline sessions fall back to recordings',
  '相机热点与外网不可兼得；同一网络内任何人都能控臂（API 无鉴权），须用课堂专用 SSID':
    'The camera hotspot and external internet cannot coexist; anyone on the same network can drive the arm (the API has no authentication), so a class-dedicated SSID is required',
  '不替代工业机器人所需的安全围栏、光栅与急停回路':
    'Does not replace the safety fencing, light curtains and emergency-stop circuits required for industrial robots',
  不承诺在有人进入工作半径时的自动停机:
    'No promise of automatic stopping when someone enters the working radius',
  '本地 LeRobot 录制与策略路径不作兜底；兜底只有预训模型与录屏':
    'Local LeRobot recording and policy paths are not a fallback; the only fallbacks are pretrained models and screen recordings',
  'M0 不按 L1/L2 分级，而是三条硬件平台路线：A 感知（Grove × Codecraft）/ B 交互（Wio Terminal × BMAD）/ C 视觉（XIAO ESP32S3 Sense），各约 1 天。':
    'M0 is not split into L1/L2 tiers but into three hardware-platform routes: A sensing (Grove × Codecraft) / B interaction (Wio Terminal × BMAD) / C vision (XIAO ESP32S3 Sense), about one day each.',
  // ── M0 上课现场：真实课堂证据链 ──
  '从基地车全国巡游，到先锋官与基地在地开课。这里不看“活动办过没有”，只看学生做出了什么、怎样修改，以及课程能否在本地继续开下去。':
    'From the Mobile Base Vehicle’s national tour to classes run locally by Pioneers and partner bases. The question is not whether an event took place, but what learners made, how they improved it, and whether the course can continue locally.',
  '从公益工作坊到本地开课，课程在真实场景中迭代':
    'From public-interest workshops to regular local classes, the course evolves in real-world settings',
  '工作坊覆盖教育、社区、科普与产业场景，含国际 Fab 合作；Codecraft 氛围编程聚焦零基础自然语言控制硬件。':
    'The workshops span education, community, science popularisation and industry, including international Fab collaborations. Codecraft vibe coding helps complete beginners control hardware with natural language.',
  '108 场': '108',
  公益工作坊: 'Public-interest workshops',
  '89 场': '89',
  'Codecraft 氛围编程': 'Codecraft vibe-coding workshops',
  参与人次: 'Participant attendances',
  '教育 54 场': 'Education · 54',
  '社区 28 场': 'Community · 28',
  '科普 20 场': 'Science popularisation · 20',
  '产业/其他 6 场': 'Industry / other · 6',
  '相关背景：柴火基地车完整旅程': 'Background: full Mobile Base Vehicle journey',
  '贵阳 WEBB LAB 课堂上，学员双手操作 Wio Terminal，屏幕显示自己完成的作品。':
    'In a WEBB LAB class in Guiyang, a learner operates a Wio Terminal displaying their own project.',
  '先锋官在地开课 · 职业院校': 'Pioneer-led local class · Vocational education',
  '59 名中职学生，不写一行代码，让硬件按自己的想法运行':
    '59 vocational students make hardware follow their ideas without writing a line of code',
  '2026.09.23 · 贵阳市女子职业学校 · WEBB LAB 陆志荣':
    '23 Sep 2026 · Guiyang Women’s Vocational School · Lu Zhirong, WEBB LAB',
  '学生描述需求、观察运行、反馈修改。有人做小游戏与屏幕动画，有人体验图像识别，有人读取传感器数据。':
    'Learners describe requirements, observe the result and request changes. Some create games and screen animations, others try image recognition or read sensor data.',
  '59 名学员': '59 learners',
  本地先锋官授课: 'Taught by a local Pioneer',
  了解先锋官计划: 'Explore the Pioneer programme',
  'CRADLE-X 课堂上，一名学生手持 Wio Terminal 测试自己的作品。':
    'At CRADLE-X, a learner holds a Wio Terminal while testing their project.',
  '基地常态化开课 · K12': 'Regular classes at a partner base · K12',
  '50 名六年级学生，完成自己的第一件交互作品':
    '50 Grade 6 learners complete their first interactive hardware project',
  '2026.09.11 · 华阳中学附属学校 · CRADLE-X':
    '11 Sep 2026 · The School Affiliated to Huayang Middle School · CRADLE-X',
  '从连接设备、描述需求，到按键计数、切换画面，再尝试加入自己的玩法。':
    'From connecting the device and describing requirements to button counting and screen switching, then adding their own ideas.',
  '50 名学员': '50 learners',
  '图像 + 按键 + 文字': 'Images + buttons + text',
  了解基地计划: 'Explore the partner base programme',
  '深圳大学工业设计系训练营的真实课堂，以及学生完成的番茄钟和互动硬件原型。':
    'A real Industrial Design bootcamp at Shenzhen University and learner-built Pomodoro timers and interactive hardware prototypes.',
  '完整项目训练 · 高校': 'Complete project training · Higher education',
  '从零基础到完整项目，不只是“跑通一次”':
    'From complete beginner to a complete project — not just a one-off demo',
  '2026.03–04 · 深圳大学工业设计系 · 两轮训练营':
    'Mar–Apr 2026 · Industrial Design, Shenzhen University · Two bootcamps',
  '设计系学生从想法出发，做出智能番茄钟、老人智能提醒装置、创意互动感应灯等交互原型，并完成演示。':
    'Design students turn ideas into interactive prototypes, including a smart Pomodoro timer, a reminder device for older adults and a creative interactive sensor light, then present their work.',
  '10 人小班 → 30 人大班': '10-learner pilot → 30-learner class',
  '原型 + 演示': 'Prototype + presentation',
  查看深大试点先导课: 'View the Shenzhen University pilot introduction',
};
