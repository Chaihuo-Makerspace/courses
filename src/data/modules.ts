export type ModuleId = 'm0' | 'm1' | 'm2' | 'm3' | 'm4' | 'm5' | 'm6';
export type LevelId = 'L1' | 'L2';

export interface ModuleCell {
  title: string;
  subtitle: string;
  durationDays?: number;
  /** 覆盖矩阵里的时长显示（如「约 3 小时」），缺省时按 durationDays 渲染。 */
  durationLabel?: string;
  outcomes: string[];
  comingSoon?: boolean;
}

/** 一条 hero 速览事实（难度 / 时长 / 排课形态…）。 */
export interface ModuleFact {
  label: string;
  value: string;
}

/** 一件课程硬件：名称 + 一句话速览 + 图文说明。 */
export interface HardwareItem {
  name: string;
  /** 一句话速览（卡片副标题）。 */
  note: string;
  /** 详细介绍（卡片正文）。 */
  description: string;
  image: string;
  imageAlt: string;
}

/** 课程所需硬件的图文介绍区块（M1–M6 使用；M0 用 kits/hardwareList）。 */
export interface HardwareIntro {
  /** 区块主标题。缺省时用通用标题「课程所需硬件」。 */
  title?: string;
  subtitle?: string;
  items: HardwareItem[];
  /** 区块底部的配件备注（屏幕 / 电源 / 路由器等通用配件）。 */
  note?: string;
}

/** 一张能力卡：标题 + 展开说明。`capabilities` 的长文形态。 */
export interface Capability {
  title: string;
  body: string;
}

/** 一项交付物：标题 + 展开说明。`deliverables` 的长文形态。 */
export interface Deliverable {
  title: string;
  body: string;
}

/** 工具链接力的一段（如 Codecraft → aily-blockly 的前半程 / 后半程）。 */
export interface ToolchainStage {
  name: string;
  meta: string;
  steps: string[];
  /** 柔黄底强调这一段（全站唯一允许的黄面）。 */
  highlight?: boolean;
}

export interface Toolchain {
  stages: ToolchainStage[];
  /** 两段之间的转折点，渲染为反转黑面窄条。 */
  hinge: { title: string; body: string };
  note?: string;
}

/** 一套子套件（M0-A / B / C）。 */
export interface Kit {
  code: string;
  title: string;
  hardware: string;
  body: string;
  image: string;
  imageAlt: string;
}

/** 备料池：套件之外可自由取用的模块。 */
export interface KitPool {
  title: string;
  body: string;
}

/** 覆盖深度：完整 / 精简 / 不含 / 比完整版更深。 */
export type Coverage = 'full' | 'part' | 'none' | 'plus';

/** 一个教学模块（10 模块骨架的一行）。 */
export interface CurriculumItem {
  no: string;
  title: string;
  detail: string;
  tool: string;
  /** 各排课形态对该模块的覆盖深度，键为 Format['id']。 */
  coverage: Record<string, Coverage>;
  /** 关键转折点，行内高亮。 */
  hinge?: boolean;
}

/** 一种排课形态（周课 / 课后 / 集训 / 马拉松 / 体验课…）。 */
export interface Format {
  id: string;
  name: string;
  meta: string;
  shortName: string;
  shortMeta: string;
}

/** 形态所属的层（完整版 / 马拉松版 / 体验课）。 */
export interface Tier {
  title: string;
  /** Final Project 的交付程度。 */
  finalProject: { label: string; included: boolean };
  summary: string;
  rows: { title: string; meta: string; body: string }[];
  footnote: string;
}

/** 「写给老师」：底座 + 可改写的口子。 */
export interface TeacherNotes {
  heading: string;
  /** heading 中需要黄色下划线强调的片段，必须是 heading 的子串。 */
  emphasis?: string;
  intro: string;
  openings: { no: string; title: string; body: string }[];
}

export interface CourseFieldLink {
  label: string;
  href: string; // 站内路径或完整外部 URL
}

export interface CourseFieldCase {
  image: string; // 仓库 public/illustrations 路径或绝对 URL
  alt: string; // 具体描述真实课堂或作品画面
  eyebrow: string; // 交付形态 + 学段
  title: string; // 以学员成果为核心，而非活动名称
  meta: string; // 时间 + 地点 + 授课主体
  description: string;
  outcomes: string[]; // 可核验的硬件、人数、成果或交付方式
  link: CourseFieldLink;
}

export interface CourseFieldEvidence {
  intro: string;
  impactTitle: string;
  impactText: string;
  impactStats: { value: string; label: string }[];
  impactBreakdown: string[]; // 108 场公益工作坊的场景分布，合计须等于总场次
  backgroundLink: CourseFieldLink; // 仅作项目背景，不作为工作坊统计的来源链接
  cases: CourseFieldCase[];
}

export interface Module {
  id: ModuleId;
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  oneLiner: string;
  /** oneLiner 中需要黄色下划线强调的片段，必须是 oneLiner 的子串。 */
  oneLinerEmphasis?: string;
  realProblem: string;
  illustration: string;
  /** 详情页首屏的硬件实物图；必须是本模块设备清单（hardwareIntro / kits）里某一项的 image，alt 从该项取。 */
  heroImage?: string;
  difficulty: string;
  duration: string;
  prerequisite?: string;
  scenarios: string[];
  painPoints: string[];
  techStack: string[];
  coreHardware: string[];
  capabilities: string[];
  audience: string[];
  deliverables: string[];
  /** 仅面向海外交付（M3：套件只有海外无线频段）。矩阵与模块列表据此打标。 */
  overseasOnly?: boolean;
  /** 可选：M0 / M3 这类不按 L1/L2 分级的模块留空，用 matrixNote 说明。 */
  cells?: Partial<Record<LevelId, ModuleCell>>;
  /** 矩阵中整行说明（当模块不套用两档时使用）。 */
  matrixNote?: string;

  // ── 以下为可选深度内容 ─────────────────────────────────────────
  // 目前只有 M0 提供。字段缺席时 /courses/[slug] 直接跳过对应区块，
  // M1–M6 无需改动。将来任一模块想要同样的深度，填上即可。

  /** hero 速览条。缺省时不渲染。 */
  facts?: ModuleFact[];
  /** 核心硬件的图文清单（hero 侧栏）。 */
  hardwareList?: { key: string; name: string; note: string }[];
  /** M1–M6 课程所需硬件的图文介绍区块。 */
  hardwareIntro?: HardwareIntro;
  /** 能力卡长文版。存在时取代 `capabilities` 的短语渲染。 */
  capabilityCards?: Capability[];
  /** 能力卡下方的补充说明块。 */
  capabilityCallout?: string;
  /** 工具链接力。 */
  toolchain?: Toolchain;
  /** 子套件 + 备料池。 */
  kits?: { items: Kit[]; pool: KitPool };
  /** 10 模块骨架 × 排课形态矩阵。与 `formats` 成对出现。 */
  curriculum?: { items: CurriculumItem[]; callout?: string };
  /** 排课形态定义 + 分层详情。 */
  formats?: {
    items: Format[];
    tiers: Tier[];
    callouts?: string[];
    warnings?: string[];
    note?: string;
  };
  /** 交付物长文版。存在时取代 `deliverables` 的短语渲染。 */
  deliverableCards?: Deliverable[];
  /** 交付物区块的前言。 */
  deliverablesIntro?: string;
  /** 写给老师。 */
  teacherNotes?: TeacherNotes;
  /** 上课现场：真实课堂、学员成果和在地交付链接组成证据链。案例图随仓库 public/illustrations，不依赖外部上传进度。 */
  fieldEvidence?: CourseFieldEvidence;
  /** 能力边界与合规约束。 */
  complianceBoundary?: {
    principles?: string[];
    applicable: string[];
    notApplicable: string[];
  };
}

export const modules: Module[] = [
  {
    id: 'm0',
    slug: 'm0',
    code: 'M0',
    title: '零基础智能硬件入门',
    subtitle:
      '零基础入门课。三套硬件由浅入深：Grove 做感知，Wio Terminal 做交互，XIAO 做图像识别。',
    oneLiner:
      '用中文告诉 AI 你想做什么，AI 写代码、编译、烧录。零编程基础，也能做出自己的智能硬件作品。',
    oneLinerEmphasis: '零编程基础',
    realProblem:
      '学生不会写代码、合格师资少、从创意到原型容易断层——硬件启蒙常常卡在「先学会编程」这道门槛上。M0 拿掉这道门槛，让学生直接把精力放在创意与作品本身。',
    illustration: '/illustrations/m0.png',
    heroImage: '/illustrations/m0-kit-a.png',
    difficulty: '入门',
    duration: '半天起 · 完整版 16–20 小时',
    prerequisite: '无',
    scenarios: [
      '高校通识课',
      '创客训练营',
      'K12 课后服务 / 四点半课堂',
      '科技节 · 双创周',
      '教师工作坊',
      '企业创新体验',
      '柴火基地车巡游',
    ],
    painPoints: ['学生不会写代码', '合格师资极少', '创意到原型断层'],
    techStack: ['Codecraft', 'aily-blockly', 'Grove · Wio Terminal · XIAO', 'BMAD'],
    coreHardware: ['Grove 套件', 'Wio Terminal', 'XIAO ESP32S3 Sense'],
    capabilities: [
      'AI 辅助编程 5 大法则',
      '感知→逻辑→输出 心智模型',
      'BMAD 五角色项目工作流',
      'SenseCraft AI 无代码模型部署',
    ],
    audience: ['零基础学生', '高校通识课教师', '创客训练营学员', '企业创新体验学员'],
    deliverables: [
      '第一个可运行的智能硬件原型',
      '一个有结构的完整项目（如智能番茄钟）',
      '边缘 AI 图像分类 demo',
    ],
    // M0 不按 L1/L2 分级：按硬件平台分 A/B/C 三条路线，老师可据公开仓库自行裁剪成所需形态。
    matrixNote:
      'M0 不按 L1/L2 分级，而是三条硬件平台路线：A 感知（Grove × Codecraft）/ B 交互（Wio Terminal × BMAD）/ C 视觉（XIAO ESP32S3 Sense），各约 1 天。',

    facts: [
      { label: '难度', value: '入门' },
      { label: '时长', value: '完整版 16–20 小时' },
      { label: '最短形态', value: '半天 2 小时' },
      { label: '排课形态', value: '3 层 6 种' },
      { label: '硬件平台', value: 'A/B/C 三层 · Grove / Wio Terminal / XIAO' },
      { label: 'AI 编程', value: 'Codecraft 云端 + aily-blockly 本地' },
    ],

    hardwareList: [
      { key: 'A', name: 'Grove Beginner Kit', note: '11 模块一体式底板 · 免焊接' },
      { key: 'B', name: 'Wio Terminal', note: '2.4″ 彩屏 + 摇杆 + 按键' },
      { key: 'C', name: 'XIAO ESP32S3 Sense', note: '拇指盖大小 + 摄像头 + 麦克风' },
      { key: '＋', name: 'Grove 40 合一备料池', note: '分组共用 · 做项目时自由取用' },
    ],

    capabilityCards: [
      {
        title: '感知 → 逻辑 → 输出',
        body: '拿到任何一个智能产品，能立刻拆解出「它感知什么、怎么判断、输出什么」，并画出自己的系统草图。',
      },
      {
        title: '把想法说清楚',
        body: '把「我想做个提醒喝水的东西」变成 AI 能精确理解的结构化需求：输入 / 逻辑 / 输出 / 边界。',
      },
      {
        title: '和 AI 协作',
        body: 'AI 辅助编程 5 大法则：一次只改一件事、报错原样贴回去、先跑通再优化、让 AI 解释、留住能用的版本。',
      },
      {
        title: 'BMAD 五角色工作流',
        body: '用 PM / UX / 架构 / 开发 / 测试 五个角色分步驱动 AI，把「能跑」的原型做成「有结构、能维护」的项目。',
      },
      {
        title: '调试与迭代',
        body: '看得懂报错、找得到问题、改得动作品；知道卡住时的三步求助法——问 AI、问同桌、问老师。',
      },
      {
        title: '记录与讲述',
        body: '写创客日志、录 30 秒演示视频、用 2 分钟把「痛点 → 方案 → 演示 → 价值」讲给陌生人听。',
      },
    ],
    capabilityCallout:
      'BMAD 是一套通用的工程思考习惯。无论是做课题、写方案还是组织活动，都能用这套流程。掌握了拆解与协同的逻辑，即便以后更换工具，这套方法依然管用。',

    toolchain: {
      stages: [
        {
          name: 'Codecraft',
          meta: '浏览器 · 零安装 · 5 分钟见效',
          steps: ['完全新手', '能跑通'],
          highlight: true,
        },
        {
          name: 'aily-blockly',
          meta: '桌面 · 工程化 · 作品永久属于自己',
          steps: ['能改代码', '能造工程', '能带走继续做'],
        },
      ],
      hinge: {
        title: '关键转折点 · 模块 8',
        body: 'Codecraft 的作品保存在云端，离线时无法打开；aily-blockly 则让学生第一次在本地保存完整的工程文件，可以随时离线修改、长期迭代。',
      },
      note: '另需 SenseCraft AI（无代码部署与训练视觉模型，用于模块 5 与视觉体验课，需外网），以及一套 15 章的中文开源教材（免费，结课后可长期自学）。',
    },

    kits: {
      items: [
        {
          code: 'M0-A',
          title: '环境感知',
          hardware: 'Grove Beginner Kit',
          body: '11 个模块一体式底板：OLED 屏、按键、旋钮、蜂鸣器、LED、光线／温湿度／气压／声音／加速度传感器。免焊接、免面包板。第一个「感知→逻辑→输出」联动作品。',
          image: '/illustrations/m0-kit-a.png',
          imageAlt: 'Grove Beginner Kit 一体式底板',
        },
        {
          code: 'M0-B',
          title: '交互设计',
          hardware: 'Wio Terminal',
          body: '2.4 寸彩屏 + 三向摇杆 + 三按键 + 内置加速度计 + Grove 接口的掌上开发板。做带界面的人机交互作品：智能番茄钟、水平仪、体感小游戏。',
          image: '/illustrations/m0-kit-b.png',
          imageAlt: 'Wio Terminal 掌上开发板',
        },
        {
          code: 'M0-C',
          title: '视觉智能',
          hardware: 'XIAO ESP32S3 Sense',
          body: '拇指盖大小主控 + OV2640 摄像头 + 数字麦克风 + SD 卡槽，配扩展板、蜂鸣器、mini 风扇。端侧 AI：图像分类、人脸／物体检测。',
          image: '/illustrations/m0-kit-c.png',
          imageAlt: 'XIAO ESP32S3 Sense 与扩展配件',
        },
      ],
      pool: {
        title: '＋ Grove 40 合一扩展套件（分组共用备料池）',
        body: '超声波测距、水位、土壤湿度、震动、舵机、继电器、MP3、RGB 灯带…… 做自己的项目时自由取用，不受「套件里只有这几个模块」的限制。',
      },
    },

    formats: {
      items: [
        {
          id: 'weekly',
          name: '完整版 · 周课排',
          meta: '10 次 × 2h',
          shortName: '周课',
          shortMeta: '10×2h',
        },
        {
          id: 'after-school',
          name: '完整版 · 课后排',
          meta: '16 次 × 1h',
          shortName: '课后',
          shortMeta: '16×1h',
        },
        {
          id: 'intensive',
          name: '完整版 · 集训排',
          meta: '4–5 天 × 4h',
          shortName: '集训',
          shortMeta: '4–5天',
        },
        {
          id: 'marathon',
          name: '马拉松版',
          meta: '2 天 · 12–14h',
          shortName: '马拉松',
          shortMeta: '2天',
        },
        {
          id: 'coding-taster',
          name: '编程体验课',
          meta: '半天 · 2h',
          shortName: '编程',
          shortMeta: '2h',
        },
        {
          id: 'vision-taster',
          name: '视觉体验课',
          meta: '半天 · 2h',
          shortName: '视觉',
          shortMeta: '2h',
        },
      ],
      tiers: [
        {
          title: '完整版',
          finalProject: { label: '含结课项目', included: true },
          summary: '16–20h · M0-A + B + C + 备料池',
          rows: [
            {
              title: '周课排',
              meta: '10 次 × 2 小时 · 20h',
              body: '社团课、周末营、每周一次的常规课程',
            },
            {
              title: '课后排',
              meta: '16 次 × 1 小时 · 16h',
              body: '课后服务 / 四点半课堂等单节偏短的时段',
            },
            {
              title: '集训排',
              meta: '4–5 天 × 4 小时 · 16–20h',
              body: '寒暑假冬夏令营、驻校集训周',
            },
          ],
          footnote: 'Codecraft + aily-blockly + SenseCraft AI · 10 个模块全覆盖',
        },
        {
          title: '马拉松版',
          finalProject: { label: '结课项目精简版', included: true },
          summary: '2 天 · 12–14h · 仅 M0-A + 备料池',
          rows: [
            {
              title: 'Day 1 上午',
              meta: '模块 1 + 2',
              body: '不可能挑战 → Grove 感知链路打通 → 3 个小作品',
            },
            {
              title: 'Day 1 下午',
              meta: '模块 6 + 4（BMAD 精简）',
              body: '找一个真问题 → 组队选题 → PRD',
            },
            { title: 'Day 2 上午', meta: '模块 7', body: '备料池选型 → 原型冲刺 → MVP v0.1' },
            { title: 'Day 2 下午', meta: '模块 9 + 10', body: '迭代 → 文档 → 30 秒视频 → 路演' },
          ],
          footnote:
            '集训期间专注单一硬件平台，集中精力于创意实现、原型制作与文档交付。建议助教配比 1:5–6。',
        },
        {
          title: '体验课',
          finalProject: { label: '不含结课项目', included: false },
          summary: '半天 2h · 零安装 · 单一硬件',
          rows: [
            {
              title: '编程体验课',
              meta: 'Wio Terminal × Codecraft',
              body: '体验「用 AI 辅助创作」：2 小时内独立完成智能番茄钟原型，完整走通 BMAD 流程。',
            },
            {
              title: '视觉体验课',
              meta: 'XIAO × SenseCraft AI',
              body: '体验「边缘端侧 AI」：无需编写代码，直观完成属于自己的视觉识别模型训练与部署。',
            },
          ],
          footnote:
            '两门可合并成一个整天（4h）体验日：上午编程、下午视觉，覆盖生成式 AI + 端侧 AI 两条主线。',
        },
      ],
      callouts: [
        '编程体验课是柴火基地车全国巡游的标配工作坊。零安装、单一硬件、2 小时做完一个作品、断网只是慢不会废场——这四条正是「车到人到、当天开课」最需要的性质。柴火基地车上的分工：快闪一站 → 编程体验课；驻校两天 → 马拉松版；有网络且做 AI 主题 → 视觉体验课。',
      ],
      warnings: [
        '选课后排（16×1h）前请注意：16 × 1h = 16 小时，比周课排的 20 小时少 4 小时；每节固定开销（开机、发设备、连线、收纳）约 10 分钟，节数越多损耗越大——实际动手时间约 13h vs 18h。取舍是真实的：FP 迭代从两轮压到一轮，发布会 1 小时偏紧，建议争取双节连堂。',
        '16 次建议每周 2 次，不要每周 1 次。每周 1 次战线拉到 16 周（约一整学期），学生对自己的 Final Project 会「掉线」。每周 2 次 ≈ 8 周，节奏与周课排接近。',
        '视觉体验课对网络有明确要求。SenseCraft AI 依赖云端训练，现场网络须支持全班并发上传。编程体验课断网仍可本地运行，视觉体验课断网则会导致实训中断。落地前柴火会实测网络链路，并准备应急热点与预置模型兜底。',
      ],
    },

    curriculum: {
      items: [
        {
          no: '01',
          title: '不可能挑战',
          detail: '5 分钟让屏幕显示自己的名字 · AI 编程心智建立',
          tool: 'Codecraft',
          coverage: {
            weekly: 'full',
            'after-school': 'full',
            intensive: 'full',
            marathon: 'full',
            'coding-taster': 'part',
            'vision-taster': 'none',
          },
        },
        {
          no: '02',
          title: 'Grove 进阶',
          detail: '感知→逻辑→输出完整链路 · AI 辅助编程 5 大法则',
          tool: 'Codecraft',
          coverage: {
            weekly: 'full',
            'after-school': 'full',
            intensive: 'full',
            marathon: 'full',
            'coding-taster': 'none',
            'vision-taster': 'none',
          },
        },
        {
          no: '03',
          title: 'Wio Terminal 带屏交互',
          detail: '界面、状态、按键',
          tool: 'Codecraft',
          coverage: {
            weekly: 'full',
            'after-school': 'full',
            intensive: 'full',
            marathon: 'none',
            'coding-taster': 'full',
            'vision-taster': 'none',
          },
        },
        {
          no: '04',
          title: 'BMAD 五角色工作流',
          detail: '从「能跑」到「有结构」· 智能番茄钟',
          tool: 'Codecraft + BMAD',
          coverage: {
            weekly: 'full',
            'after-school': 'full',
            intensive: 'full',
            marathon: 'part',
            'coding-taster': 'full',
            'vision-taster': 'none',
          },
        },
        {
          no: '05',
          title: 'XIAO + 摄像头',
          detail: '什么是端侧 AI（TinyML）· 图像分类实战',
          tool: 'SenseCraft AI',
          coverage: {
            weekly: 'full',
            'after-school': 'full',
            intensive: 'full',
            marathon: 'none',
            'coding-taster': 'none',
            'vision-taster': 'plus',
          },
        },
        {
          no: '06',
          title: '找一个真问题',
          detail: 'Final Project 选题锁定 + PRD + 系统草图',
          tool: '—',
          coverage: {
            weekly: 'full',
            'after-school': 'full',
            intensive: 'full',
            marathon: 'full',
            'coding-taster': 'none',
            'vision-taster': 'none',
          },
        },
        {
          no: '07',
          title: '原型 v1',
          detail: 'MVP 拆解：最多 3 个功能，全流程必须跑通',
          tool: 'Codecraft',
          coverage: {
            weekly: 'full',
            'after-school': 'full',
            intensive: 'full',
            marathon: 'full',
            'coding-taster': 'none',
            'vision-taster': 'none',
          },
        },
        {
          no: '08',
          title: '关键转折点',
          detail: '从浏览器到桌面，第一次「拥有」自己的工程',
          tool: 'aily-blockly',
          hinge: true,
          coverage: {
            weekly: 'full',
            'after-school': 'part',
            intensive: 'full',
            marathon: 'none',
            'coding-taster': 'none',
            'vision-taster': 'none',
          },
        },
        {
          no: '09',
          title: '从玩具到产品',
          detail: '自定义传感器／库 · 外观 · 用户试用 + 互相挑刺',
          tool: 'aily-blockly',
          coverage: {
            weekly: 'full',
            'after-school': 'part',
            intensive: 'full',
            marathon: 'part',
            'coding-taster': 'none',
            'vision-taster': 'none',
          },
        },
        {
          no: '10',
          title: '发布会',
          detail: '打磨 → 录视频 → 路演 → 结营',
          tool: '自选',
          coverage: {
            weekly: 'full',
            'after-school': 'full',
            intensive: 'full',
            marathon: 'full',
            'coding-taster': 'part',
            'vision-taster': 'part',
          },
        },
      ],
      callout:
        '关于体验课的深入环节：完整版课程中的模块 5 为基础导引，而独立视觉体验课提供 2 小时专项实训，学员能走完数据采集、模型训练与边界测试的整个流程。',
    },

    deliverablesIntro:
      '以下为完整版交付；马拉松版交付作品、文档、视频与源码；两门体验课分别交付番茄钟项目与自训 AI 模型。',
    deliverableCards: [
      {
        title: 'Final Project 作品',
        body: '学生自己想解决的问题，不是老师布置的题目。硬件回收，作品照片／视频保留。',
      },
      {
        title: '完整源码',
        body: 'Codecraft 云端作品 3+ 个，aily-blockly 本地工程 1 个，可上传 GitHub。',
      },
      {
        title: '项目文档',
        body: '问题／方案／用户、系统草图、硬件清单、实现过程、AI 协作记录。',
      },
      { title: '30 秒演示视频', body: '横屏，可直接用于比赛、素养档案。' },
      {
        title: '创客日志',
        body: '贯穿全程的过程记录——它就是参赛与发布的现成素材，无需事后补做。',
      },
      {
        title: '自训 AI 模型',
        body: '自己采数据、云端训练、部署在 XIAO 上跑的图像分类模型。',
      },
      {
        title: 'Codecraft 平台席位',
        body: '人手一席，有效期内持续可用——结课后回家打开浏览器就能接着做。',
      },
      { title: '结课证书', body: '柴火创客学园 M0 结业认证（体验课为参与证明）。' },
    ],

    // 案例事实：先锋官活动提交表（WEBB LAB、CRADLE-X）与《AI时代科创课程的实践与思考》（深大）。
    // 工作坊规模与场景分布采用用户 2026-12-03 提供的统计图；MCV 链接仅作项目背景。
    fieldEvidence: {
      intro:
        '从基地车全国巡游，到先锋官与基地在地开课。这里不看“活动办过没有”，只看学生做出了什么、怎样修改，以及课程能否在本地继续开下去。',
      impactTitle: '从公益工作坊到本地开课，课程在真实场景中迭代',
      impactText:
        '工作坊覆盖教育、社区、科普与产业场景，含国际 Fab 合作；Codecraft 氛围编程聚焦零基础自然语言控制硬件。',
      impactStats: [
        { value: '108 场', label: '公益工作坊' },
        { value: '89 场', label: 'Codecraft 氛围编程' },
        { value: '2,116', label: '参与人次' },
      ],
      impactBreakdown: ['教育 54 场', '社区 28 场', '科普 20 场', '产业/其他 6 场'],
      backgroundLink: { label: '相关背景：柴火基地车完整旅程', href: 'https://mcv.chaihuo.org' },
      cases: [
        {
          image: '/illustrations/m0-case-webb-lab.jpg',
          alt: '贵阳 WEBB LAB 课堂上，学员双手操作 Wio Terminal，屏幕显示自己完成的作品。',
          eyebrow: '先锋官在地开课 · 职业院校',
          title: '59 名中职学生，不写一行代码，让硬件按自己的想法运行',
          meta: '2026.09.23 · 贵阳市女子职业学校 · WEBB LAB 陆志荣',
          description:
            '学生描述需求、观察运行、反馈修改。有人做小游戏与屏幕动画，有人体验图像识别，有人读取传感器数据。',
          outcomes: ['Grove / Wio Terminal / XIAO', '59 名学员', '本地先锋官授课'],
          link: { label: '了解先锋官计划', href: '/pioneer' },
        },
        {
          image: '/illustrations/m0-case-cradle-x.jpg',
          alt: 'CRADLE-X 课堂上，一名学生手持 Wio Terminal 测试自己的作品。',
          eyebrow: '基地常态化开课 · K12',
          title: '50 名六年级学生，完成自己的第一件交互作品',
          meta: '2026.09.11 · 华阳中学附属学校 · CRADLE-X',
          description: '从连接设备、描述需求，到按键计数、切换画面，再尝试加入自己的玩法。',
          outcomes: ['Wio Terminal', '50 名学员', '图像 + 按键 + 文字'],
          link: { label: '了解基地计划', href: '/base' },
        },
        {
          image: '/illustrations/m0-case-szu.jpg',
          alt: '深圳大学工业设计系训练营的真实课堂，以及学生完成的番茄钟和互动硬件原型。',
          eyebrow: '完整项目训练 · 高校',
          title: '从零基础到完整项目，不只是“跑通一次”',
          meta: '2026.03–04 · 深圳大学工业设计系 · 两轮训练营',
          description:
            '设计系学生从想法出发，做出智能番茄钟、老人智能提醒装置、创意互动感应灯等交互原型，并完成演示。',
          outcomes: ['10 人小班 → 30 人大班', '零编程基础', '原型 + 演示'],
          link: {
            label: '查看深大试点先导课',
            href: 'https://docs.google.com/presentation/d/1xUgMwToGPJl51eXItfxX7kskIHICg-GJ3q0o184Seck/edit?usp=sharing',
          },
        },
      ],
    },
    teacherNotes: {
      heading: '我们希望你把它改成我们认不出来的样子',
      emphasis: '我们认不出来的样子',
      intro:
        '这份课程不是一个封闭的产品，是一个底座。柴火是一家创客空间，开源是我们的底色——M0 交付的从来不只是「一次上课」，而是一整套可以被拆开、改写、重新组装的东西：10 模块骨架、教师教案与 PPT、学生手册、Codecraft 云端项目、开源教材、40 合一备料池。',
      openings: [
        {
          no: '切入点 01',
          title: '换主题',
          body: '模块 6「找一个真问题」的问题域是开放的：你的学科、贵校的科技节、这座城市正在发生的一件真事。问题越靠近学生的生活，效果越好——而这件事你比我们懂。',
        },
        {
          no: '切入点 02',
          title: '接资源',
          body: '你已有的社团项目、竞赛课题、校本课程，可以接在模块 7 之后，成为 Final Project 的方向池。M0 负责把技术门槛拆掉，门后面是什么，由你来定。',
        },
        {
          no: '切入点 03',
          title: '融入工程经验',
          body: '你教了很多年书攒下的那些：讲法、比喻、能让学生眼睛亮起来的那一下——那正是我们没有、也给不了的部分。',
        },
      ],
    },
  },
  {
    id: 'm1',
    slug: 'm1',
    code: 'M1',
    title: '设备互联与智能管控',
    subtitle: '把现场温湿度表和信号灯接进本地平台，读数上墙、阈值联动，数据不出内网。',
    oneLiner:
      '用 RK3576 + Home Assistant 把现场 RS485 设备接进本地中枢，E1003 电子纸做触控看板，数据不出内网，断网仍可看可控。',
    oneLinerEmphasis: '本地中枢',
    realProblem:
      '商业楼宇、老旧设施、酒店公寓与工厂辅助车间里，空调、照明、安防常年各跑各的，运维人员要在不同平台间来回切换，数据互不相通。现场的温湿度、信号灯、继电器多是 RS485 老设备，协议封闭，想多接一台、多加一条联动规则都得找原厂，改造成本高、周期长。',
    illustration: '/illustrations/m1.svg',
    heroImage: '/illustrations/m1-indicator-d1s.png',
    difficulty: '入门',
    duration: 'L1 约 3 小时 / L2 1–2 天',
    prerequisite: '无',
    scenarios: [
      '商业楼宇与办公园区的设备增量改造',
      '老旧设施的 RS485 设备利旧升级',
      '酒店、公寓与公共空间的环境状态上墙',
      '工厂辅助车间的温湿度监视与灯语告警',
      '多门店统一看板与远程巡检',
    ],
    painPoints: [
      '多子系统割裂，数据互不相通',
      '现场老设备协议封闭，多见一个数都要找原厂',
      '改造依赖公网云平台，断网即失能',
    ],
    techStack: ['Home Assistant OS', 'ESPHome', 'Modbus RTU', 'RS485', 'Wi-Fi', 'MQTT'],
    coreHardware: [
      'reComputer RK3576-0864 边缘主机',
      'reTerminal E1003 电子纸触控看板',
      'XIAO ESP32C6 + RS485 扩展板',
      'XY-MD02 温湿度变送器',
      'DN-100R3 RS485 三色信号灯',
    ],
    capabilities: [
      '把现场 RS485 设备接进本地 HA，读数上墙、状态可视',
      '在 HA 里配阈值联动，让三色灯随现场状态变化',
      '用 ESPHome 把 XIAO 配成现场总线桥，按地址规划接多台设备',
      '用 Solution CLI 生成方案与 BOM，再回官方页面逐条验真',
      '留下可复核的接入验证记录，交给下一个人接手',
    ],
    audience: [
      '方案顾问与商务销售',
      '实训讲师与教研团队',
      '职业院校与应用型本科师生',
      '企业运维与智能化改造工程师',
    ],
    deliverables: [
      '需求工作单',
      'BOM 验证表',
      '设备接入验证记录（地址规划 + 寄存器映射 + 实测读数）',
      '复盘（现场卡点与下次改进）',
    ],
    cells: {
      L1: {
        title: '方案认知与亲手接入',
        subtitle: '看懂一套已经在跑的本地系统，亲手控制一次',
        durationLabel: '约 3 小时',
        outcomes: [
          '说清本地中枢、实体与自动化的关系，知道数据为什么不走云',
          '亲手在 HA 与 E1003 上各控制一次，看到双向同步',
          '用 AI 搜出一个官方方案并生成 BOM，再回官方页核对',
        ],
      },
      L2: {
        title: '部署交付与双设备联动',
        subtitle: '两台现场 RS485 设备进本地 HA，读数上墙、阈值联动',
        durationLabel: '1–2 天',
        outcomes: [
          '独立把温湿度变送器与三色灯接进同一条 485 总线',
          '完成地址规划、寄存器读写与带回差的自动化',
          '留下别人能照着复核的设备接入验证记录',
        ],
      },
    },
    facts: [
      { label: '难度', value: '入门到进阶' },
      { label: '时长', value: 'L1 约 3 小时 / L2 1–2 天' },
      { label: '最短形态', value: '约 3 小时（体验课 · L1）' },
      { label: '排课形态', value: '2 档：体验 / 实战' },
      {
        label: '核心协议',
        value: 'RS485 / Modbus RTU / Wi-Fi / ESPHome / Home Assistant',
      },
    ],
    hardwareList: [
      {
        key: 'EDGE',
        name: 'reComputer RK3576-0864（100094701）',
        note: '本地中枢 · 跑 Home Assistant，数据不出内网',
      },
      {
        key: 'HMI',
        name: 'reTerminal E1003（100090602）',
        note: '10.3 吋电子纸触控看板 · 墙上的状态与控制终端',
      },
      {
        key: 'MCU',
        name: 'XIAO ESP32C6（102010636）',
        note: '现场 485 总线桥 · 跑 ESPHome，Wi-Fi 接 HA；已焊接排针版，勿与 C5（100010048）混淆',
      },
      {
        key: 'SHIELD',
        name: 'XIAO RS485 扩展板（113991354）',
        note: '转 A/B 差分 · Modbus RTU 读写',
      },
      { key: 'SENSOR', name: 'XY-MD02 温湿度变送器', note: '一读：环境温湿度，出厂地址 01' },
      { key: 'LAMP', name: 'DN-100R3 三色信号灯', note: '一写：红绿蓝常亮与闪烁 · 12V' },
    ],
    hardwareIntro: {
      subtitle: '本课程的教学核心设备，围绕「本地中枢 + 现场总线接入 + 触控看板」构建。',
      items: [
        {
          name: 'reComputer RK3576-0864 边缘主机',
          note: '本地中枢主机，运行 Home Assistant',
          description:
            '8GB / 64GB 的 RK3576 边缘计算机，作为局域网本地中枢承载 Home Assistant、Modbus 采集、实体与自动化。数据不出内网，断网仍可看可控。',
          image: '/illustrations/m4-recomputer-rk3576.png',
          imageAlt: 'reComputer RK3576-0864 边缘主机',
        },
        {
          name: 'reTerminal E1003 电子纸触控看板',
          note: '10.3 吋墨水屏，墙上的状态与控制终端',
          description:
            '10.3 吋单色电子纸触控屏，通过 ESPHome 与 HA 通信，显示温湿度、灯状态并提供触控按钮。刷新慢、适合状态与数值，不做视频与高频曲线。',
          image: '/illustrations/m1-reterminal-e1003.png',
          imageAlt: 'reTerminal E1003 电子纸触控看板',
        },
        {
          name: 'XIAO ESP32C6 现场总线桥',
          note: '跑 ESPHome，把 RS485 设备接进 Wi-Fi',
          description:
            '作为现场 RS485 总线桥而不是网关：XIAO 上跑 ESPHome，经 RS485 扩展板接温湿度表与三色灯，再通过 Wi-Fi 把数据交给 Home Assistant。',
          image: '/illustrations/m1-xiao-esp32c6.png',
          imageAlt: 'XIAO ESP32C6 开发板',
        },
        {
          name: 'XIAO RS485 扩展板',
          note: '为 XIAO 扩展工业 RS485 接口',
          description:
            '把 XIAO 的串口转成 A/B 差分 RS485，支持 Modbus RTU 读写。是消费级主控连接工业总线的桥接硬件，接线时 GND 必须与 12V 负极共地。',
          image: '/illustrations/m1-rs485-breakout.png',
          imageAlt: 'XIAO RS485 扩展板',
        },
        {
          name: 'XY-MD02 温湿度变送器',
          note: '现场环境读数，一读：Modbus RTU 输入',
          description:
            '工业级温湿度变送器，RS485 / Modbus RTU，出厂地址 01。课堂上作为「读」的那台设备，与三色灯共用一路 12V 电源、同一条总线。',
          image: '/illustrations/m1-xy-md02.png',
          imageAlt: 'XY-MD02 温湿度变送器',
        },
        {
          name: 'DN-100R3 RS485 三色信号灯',
          note: '现场执行，一写：HA 直控红绿蓝',
          description:
            '12V 三色信号灯，红 / 绿 / 蓝常亮与闪烁。出厂地址也是 01，课上必须改为 02，否则两台设备地址冲突会表现为「两个都不正常」。',
          image: '/illustrations/m1-dn-100r3.png',
          imageAlt: 'DN-100R3 RS485 三色信号灯',
        },
      ],
      note: '另配 1 个 12V/1A 电源与「二进四出」接线端子：传感器与灯共用这一个电源、分两路供电；RS485 扩展板不外供 12V，其 GND 须与电源负极共地。另配 Cat6 网线与场地路由器；RS485 继电器与 DDSU666 电表为 L2 可选件。',
    },
    toolchain: {
      stages: [
        {
          name: 'Solution CLI / Agent',
          meta: '找方案 + 出 BOM · 人核对官方页',
          steps: ['描述现场需求', '搜官方可部署方案', '生成 BOM 并逐条核对'],
          highlight: true,
        },
        {
          name: 'Home Assistant + ESPHome',
          meta: '本地部署 · 总线接入 · 看板与自动化',
          steps: ['部署 HA 并配置集成', 'XIAO + RS485 接现场设备', 'E1003 上屏与阈值自动化'],
        },
      ],
      hinge: {
        title: '关键转折点 · 从照着方案部署，到回现场适配',
        body: '官方方案跑通只是起点。真正交付时，地址要按现场重排、供电要共地、点位要按客户回路命名，还要留下可复核的接入验证记录——这些都是 AI 替代不了、必须人到现场做的部分。',
      },
      note: '全流程不依赖云平台：HA 与 E1003 都在局域网内，断网仍可看可控。',
    },
    curriculum: {
      items: [
        {
          no: '01',
          title: '开场：先判一档，再看 HA 已经在控制',
          detail:
            '盲选 go / 先验证 / 暂不上；现场看 HA 点灯、E1003 同步刷新，先建立「这套东西已经在跑」的直觉',
          tool: 'HA + E1003',
          coverage: { l1: 'full', l2: 'full' },
        },
        {
          no: '02',
          title: 'HA 是什么：本地中枢 / 实体 / 自动化',
          detail:
            '看懂 HA 网页里的设备、实体、自动化三层结构，理解「数据留在内网」对客户意味着什么',
          tool: 'Home Assistant',
          coverage: { l1: 'full', l2: 'full' },
        },
        {
          no: '03',
          title: '登录 HA + 双向控制',
          detail: '每人在电脑和手机上登录，HA 与 E1003 各控制一次，留下双向同步的证据',
          tool: 'HA 前端 / App',
          coverage: { l1: 'full', l2: 'full' },
        },
        {
          no: '04',
          title: 'E1003：HA 的墙上终端',
          detail: '看面板布局、实体映射与电子纸刷新机制，明确它不是独立系统，而是 HA 的一块屏',
          tool: 'reTerminal E1003',
          coverage: { l1: 'full', l2: 'full' },
        },
        {
          no: '05',
          title: '现场设备怎么变成 HA 实体',
          detail: '「485 是路，Modbus 是规则」：从 XIAO + RS485 扩展板到温度实体的完整链路',
          tool: 'XIAO ESP32C6 + RS485',
          coverage: { l1: 'full', l2: 'full' },
        },
        {
          no: '06',
          title: 'AI / CLI：搜方案 + 出 BOM',
          detail: '用 Agent 搜官方 ePaper 方案、生成 BOM，再回官方页逐条核对型号、接口与供电',
          tool: 'Solution CLI / Agent',
          coverage: { l1: 'full', l2: 'full' },
        },
        {
          no: '07',
          title: '项目 4 问 + 改判 + 收束',
          detail: '写清给谁做、解决什么、边界在哪、怎么验收；对照开场的判断留一份改判记录',
          tool: '—',
          coverage: { l1: 'full', l2: 'part' },
        },
        {
          no: '08',
          title: '角色、架构与安全边界',
          detail: '方案交付顾问的角色定位、本地中枢架构、四件套交付要求与不可逾越的安全边界',
          tool: '—',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '09',
          title: 'HA 进阶：网络、容器、备份与集成',
          detail: '局域网与容器部署、备份恢复策略、集成方式的选择，为现场交付打底',
          tool: 'Home Assistant',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '10',
          title: 'Modbus RTU 实操：温湿度进 HA',
          detail:
            'XIAO 烧 ESPHome，经 RS485 扩展板读 XY-MD02 寄存器，把温湿度变成实体并留寄存器记录',
          tool: 'ESPHome + Modbus RTU',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '11',
          title: '三色灯：第二个 485 设备',
          detail: '改地址避冲突、写线圈控红绿蓝、两台设备同一条总线共用 12V，留地址规划记录',
          tool: 'DN-100R3 + Modbus',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '12',
          title: 'E1003 面板：ESPHome 烧录与双向控制',
          detail: '烧录电子纸面板固件，显示状态与数值、放按钮，验证面板与中枢的双向控制',
          tool: 'ESPHome + E1003',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '13',
          title: '自动化与控制：阈值 / 回差',
          detail: '按温湿度阈值驱动三色灯，加回差避免临界点抖动，至少跑通一条完整联动',
          tool: 'HA 自动化',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '14',
          title: 'AI 工具链复核 + AI 护栏',
          detail: '让 AI 出需求与 BOM，人逐条验真；明确哪些结论必须回官方文档核对，不能直接采信',
          tool: 'Solution CLI / Agent',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '15',
          title: '独立复核 + 复盘演示',
          detail: '按验收清单独立复核一遍，演示四件套并说明这套方案的能力边界',
          tool: '—',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '16',
          title: 'Lab（可选）：网关与边缘工作台',
          detail: '多协议网关控制台与边缘命令工作台：看点位规模、MQTT 回执与 API 验收口径',
          tool: 'RK3576 + Docker',
          coverage: { l1: 'none', l2: 'part' },
        },
      ],
      callout:
        'L1 用半天建立判断：这套系统能不能解决我的问题、要配什么、边界在哪。L2 用 1–2 天把判断变成可交付的部署——两台现场 485 设备进本地 HA、读数上墙、阈值联动跑通，并留下四件套。',
    },
    formats: {
      items: [
        {
          id: 'l1',
          name: '体验课 · L1',
          meta: '约 3 小时 · 半天',
          shortName: '体验',
          shortMeta: '约3h',
        },
        {
          id: 'l2',
          name: '实战课 · L2',
          meta: '1–2 天 · 8–14h',
          shortName: '实战',
          shortMeta: '1–2天',
        },
      ],
      tiers: [
        {
          title: 'L1 体验与决策',
          finalProject: { label: '不含结课交付物', included: false },
          summary: '约 3 小时 · 7 个环节 · 看懂一套已经跑通的系统，判断该不该做',
          rows: [
            {
              title: '环节 0–2 · 约 80 min',
              meta: '判断 + HA + 双向控制',
              body: '先判一档 → HA 是什么 → 每人登录并控制一次',
            },
            {
              title: '环节 3–5 · 约 70 min',
              meta: '看板 + 实体链路 + AI 搜方案',
              body: 'E1003 上墙终端 → 485/Modbus 怎么变成实体 → Agent 搜方案出 BOM',
            },
            {
              title: '环节 6 · 约 25 min',
              meta: '4 问 + 改判',
              body: '写项目 4 问，对照开场判断做改判记录',
            },
          ],
          footnote:
            '产出 HA 认知卡、每人登录与 HA↔E1003 双向控制证据、AI 方案与 BOM 要点、项目 4 问初判。',
        },
        {
          title: 'L2 实战与交付',
          finalProject: { label: '含结课交付物（四件套）', included: true },
          summary: '1–2 天 · 两台现场 485 设备进本地 HA + 读数上墙 + 阈值联动',
          rows: [
            {
              title: 'Day 1 · 6–8h',
              meta: '模块 0–6',
              body: '角色架构与安全边界 → HA 进阶（网络/容器/备份）→ Modbus RTU 读温湿度 → 三色灯改址写线圈 → E1003 面板 → 阈值与回差自动化 → AI 复核与复盘',
            },
            {
              title: 'Day 2（可选）· 方案 Lab',
              meta: '模块 8–10',
              body: '多协议工业网关：Docker / MQTT / 点位规模 → 边缘命令工作台：API 验收与白名单',
            },
          ],
          footnote:
            '交付四件套：需求工作单、BOM 验证表、设备接入验证记录、复盘。学员基础要求：能看懂网页后台与命令行，不要求会写代码。',
        },
      ],
      note: '两档同一套硬件与同一套方案，差别在「看一遍」还是「自己部署一遍并留下可复核的记录」。',
    },
    deliverablesIntro:
      'L1 带走认知与判断依据，L2 带走一套别人能复核的交付记录；每一步都要求人先验证 AI 的产出。',
    deliverableCards: [
      {
        title: '需求工作单',
        body: '场景、工况、约束与验收标准的完整描述，以及 AI 追问后补齐的信息，作为后续选型与部署的依据。',
      },
      {
        title: 'BOM 验证表',
        body: '逐条记录「AI 说法 → 官方页面写法 → 结论 → 证据链接」，含物理兼容性判定与成本量级。',
      },
      {
        title: '设备接入验证记录',
        body: '温湿度读取的原始帧与解析值、三色灯写控制的回执、E1003 面板与中枢的双向控制证据。',
      },
      {
        title: '项目复盘',
        body: '哪些结论 AI 给对了、哪些必须人改、失败定位到哪一步，以及迁移到自己项目的下一步动作。',
      },
    ],

    teacherNotes: {
      heading: '先让 AI 出方案，再用真机验证每一步',
      emphasis: '人验证 AI 的产出',
      intro:
        'M1 不是让学员重复配置智能家居，而是走完「AI 出方案 → 人核对 → 真机部署 → 留下证据」全过程。两台现场 RS485 设备（一读一写）构成最小可交付链路，讲师可按现场工况替换场景，但验证环节不能省。',
      openings: [
        {
          no: '切入点 01',
          title: '结合现场工况',
          body: '联动规则支持自由替换。讲师可把实训场景延伸到机房温控、冷链仓储或车间环境监管，让学员按自己的业务阈值改判定条件，再现场看灯与看板是否跟着变。',
        },
        {
          no: '切入点 02',
          title: '接入自有仪表',
          body: '台架支持在设备接入环节之后，接入合作企业或校内现有的 RS485 与 Modbus 仪表，让学员面对真实设备完成地址规划、点位映射与调试。',
        },
        {
          no: '切入点 03',
          title: '守住电气与预演底线',
          body: '地址规划固定传感器 01、灯 02；灯出厂也是 01，不改址必然冲突。扩展板 GND 须与 12V 负极共地，学员不碰强电。讲师课前必须完成真机预演，未预演前 L2 内容按设计稿口径介绍。',
        },
      ],
    },

    complianceBoundary: {
      principles: [
        '本地优先：数据不出内网，断网仍可看、可控。',
        '只做辅助监控与低风险控制，不替代安全 PLC 与法定安全系统。',
      ],
      applicable: [
        '把现场 RS485 设备（温湿度变送器、三色信号灯，可选继电器与电表）接入本地 HA，统一读数与状态',
        '在 HA 里配阈值判定与联动：越限即改变三色灯状态，并把结果推到 E1003 看板',
        '在局域网内做面板与中枢的双向控制：E1003 触控 → HA 实体 → 现场设备',
        '用 Solution CLI / Agent 生成方案与 BOM，再回官方页面逐条核对',
        '把地址规划、寄存器映射、接入验证记录整理成可交接的交付件',
      ],
      notApplicable: [
        '不替代消防、电梯、门禁强制联动等安全关键系统，不做安全级控制',
        '不承诺毫秒级实时控制回路；学员不碰强电，不接 AC 220V 及以上回路',
        '不依赖云平台：主线全本地，公网只用于装依赖与远程维护',
        'E1003 是电子纸看板，只做状态、数值与按钮，不做视频与高频曲线',
        '不包含现场电气施工（RS485 布线、12V 供电按现场规范由持证方完成）与长周期驻场运维',
        '不承诺固件与 HA 版本的长期兼容，版本以现场预演为准',
      ],
    },
  },
  {
    id: 'm2',
    slug: 'm2',
    code: 'M2',
    title: '多模态 AI 交互',
    subtitle: '对着终端说话就能查库存、录出入库、控设备；也可以整套跑在本地，断网可用。',
    oneLiner:
      '用 AI 把语音与多模态需求变成可落地的方案：先看现成案例，再让 AI 出方案与设备清单，人逐条验证后亲手体验一次。',
    oneLinerEmphasis: '用 AI 把需求变成方案',
    realProblem:
      '仓储管理、展厅导览、智能前台等场景中，现场人员要查业务数据，需停下手头操作，在手机或电脑键盘上手动检索，效率受限。传统交互终端缺乏视觉上下文，无法主动感知人员靠近或异常动作。智能终端多为封闭生态，难以与存量 WMS、ERP、CRM 系统对接；部分工业与政企场景禁止音频与业务数据上传公网。',
    illustration: '/illustrations/m2.svg',
    heroImage: '/illustrations/m2-sensecap-watcher.png',
    difficulty: '入门到进阶',
    duration: 'L1 约 3 小时 / L2 1–2 天',
    prerequisite: 'L1 不要求技术背景；L2 需具备基本系统与网络基础，会看网页后台与命令行即可',
    scenarios: [
      '智慧仓储与车间管理：免手动查库存、语音录入出入库、异常物料视觉提醒',
      '展厅与公共导览：主动人员识别、多语种语音讲解、展位联动控制',
      '智能前台与会议空间：访客接待、空间设备语音控制、日程自动化查询',
      '辅助看护与空间服务：特定行为感知告警、语音求助与远程联动',
      '工业隔离区语音交互：纯局域网内的语音查询与设备状态播报',
    ],
    painPoints: [
      '现场查询交互繁琐，需停下手工操作',
      '固定终端缺乏空间感知与视觉上下文',
      '业务系统封闭，难以与存量 WMS / ERP 对接',
      '隐私与离网诉求，数据禁止出域',
    ],
    techStack: [
      'SenseCraft Solution 方案门户',
      'solution-cli + AI Agent',
      'SenseCAP Watcher',
      'MCP 协议（Model Context Protocol）',
      'Docker',
      'REST API',
    ],
    coreHardware: [
      'SenseCAP Watcher（100051523）',
      'reComputer RK3576-0864（100094701）',
      'reComputer J4012（仅作「完全离线档」认知，不实操）',
    ],
    capabilities: [
      '说清语音与多模态 AI 能解决什么问题、边界在哪',
      '把现场需求描述清楚，让 AI 出方案、设备清单与成本量级',
      '读懂并验证 AI 给出的方案与 BOM，不直接采信',
      '看懂语音查询怎么接到业务系统，知道哪一步必须人来做',
      '判断云端 / 数据存本地 / 完全离线三种部署该怎么选',
    ],
    audience: [
      'L1：仓储、零售、展厅、园区、养老与工业场景的项目负责人与采购决策人',
      'L2：解决方案商、系统集成商的售前 / 实施 / 交付工程师',
      '职业院校与应用型本科相关专业师生',
    ],
    deliverables: [
      'AI 需求卡与 AI 产出核对记录',
      '选型 4 问：我的项目能不能做、还缺什么',
      '方案 + BOM + 成本量级（人已逐条核对）',
      '端到端部署验证记录与复盘',
    ],
    cells: {
      L1: {
        title: '看懂能做什么，判断该不该做',
        subtitle: '看现成方案 + 提一次需求 + 亲手体验终端',
        durationLabel: '约 3 小时',
        outcomes: [
          '说清语音与多模态 AI 能做什么、不能做什么',
          '亲手提一次需求，拿到 AI 出的方案与设备清单',
          '给自己的项目做一次 go / no-go 初判',
        ],
      },
      L2: {
        title: '用 AI 完成一套可交付的方案',
        subtitle: '需求 → 方案 → BOM → 部署 → 验证，五步走完',
        durationLabel: '1–2 天',
        outcomes: [
          '把工况、约束与验收标准写成 AI 能用的需求',
          '独立完成 BOM 选型与兼容性核对',
          '完成部署与验证，并留下可复核的记录',
        ],
      },
    },

    facts: [
      { label: '难度', value: '入门到进阶' },
      { label: '时长', value: 'L1 约 3 小时 / L2 1–2 天' },
      { label: '最短形态', value: '约 3 小时（体验课 · L1）' },
      { label: '排课形态', value: '2 档：体验 / 实战' },
      { label: '核心协议', value: 'MCP / REST API / Wi-Fi' },
    ],

    hardwareList: [
      {
        key: 'WATCHER',
        name: 'SenseCAP Watcher（100051523）',
        note: '端侧多模态终端 · 语音与视觉体验入口',
      },
      {
        key: 'GW',
        name: 'reComputer RK3576-0864（100094701）',
        note: '边缘业务主机 · 跑 Docker 化业务系统与 MCP 桥接',
      },
      {
        key: 'GPU',
        name: 'reComputer J4012（Jetson Orin NX）',
        note: '仅「完全离线档」认知 · L1 讲档位、不实操',
      },
    ],

    hardwareIntro: {
      subtitle: '课堂认准三个载体：看方案的门户、AI 选型的工具链、亲手体验的终端。',
      items: [
        {
          name: 'SenseCAP Watcher',
          note: '端侧多模态终端，语音查询与视觉触发的体验载体',
          description:
            '集摄像头、麦克风、扬声器与屏幕于一体，课前预装好应用。学员用它体验「说一句话就办成一件事」，不需要自己配置设备。',
          image: '/illustrations/m2-sensecap-watcher.png',
          imageAlt: 'SenseCAP Watcher 多模态终端',
        },
        {
          name: 'reComputer RK3576-0864',
          note: '边缘业务主机，运行业务系统与 MCP 桥接',
          description:
            '8GB / 64GB 的 RK3576 边缘计算机，跑 Docker 化的业务系统与 MCP 桥接服务，让库存与工单数据留在局域网内。L2 学员实操，L1 只做演示。',
          image: '/illustrations/m4-recomputer-rk3576.png',
          imageAlt: 'reComputer RK3576-0864 边缘主机',
        },
        {
          name: 'reComputer J4012（Jetson Orin NX）',
          note: '「完全离线档」的算力参照，只讲不练',
          description:
            '100 TOPS 级端侧算力，用于理解三种部署中最贵的一种。课程不要求学员部署离线语音管线，只要求能说清什么场景才值得上这一档。',
          image: '/illustrations/m2-recomputer-j4012.png',
          imageAlt: 'reComputer J4012 Jetson Orin NX',
        },
      ],
      note: '另配 Wi-Fi 6 路由器、场地显示器与网线；L2 需要每组一台 RK3576-0864。',
    },

    toolchain: {
      stages: [
        {
          name: 'Solution CLI + Agent',
          meta: '提需求 → 方案 → 设备 → BOM → 成本量级',
          steps: ['写清场景与约束', '让 AI 搜方案并出清单', '回方案门户逐条核对'],
          highlight: true,
        },
        {
          name: 'Watcher + 方案门户',
          meta: '亲手体验 · 用真实方案验证 AI 的答案',
          steps: ['语音查询一次', '视觉触发一次', '对照三种部署判断选型'],
        },
      ],
      hinge: {
        title: '关键转折点 · 从「听懂 AI 说什么」到「能验证 AI 给的方案」',
        body: 'AI 能很快给出一套方案和 BOM，但型号是否停产、接口是否够用、成本量级是否离谱，只有回官方方案页与产品页逐条核对才知道。这一步人不能省。',
      },
      note: '课堂主体是「看方案 + 提需求 + 验产出」，不是 Watcher 配置课，也不是 WMS 部署课。',
    },

    curriculum: {
      items: [
        {
          no: '01',
          title: '开场演示：Watcher 语音查库存',
          detail: '现场说一句话查库存、录出入库，先让人看到「说话就能办业务」',
          tool: 'SenseCAP Watcher',
          coverage: { l1: 'full', l2: 'part' },
        },
        {
          no: '02',
          title: '多模态 AI 能做什么',
          detail: '语音识别、视觉感知、Agent 工具调用与业务系统集成；配四个行业案例卡片',
          tool: '—',
          coverage: { l1: 'full', l2: 'part' },
        },
        {
          no: '03',
          title: '现成方案浏览',
          detail: '方案门户主案例：AI 语音仓库管理三种部署对比（云端 / 数据存本地 / 完全离线）',
          tool: '方案门户',
          coverage: { l1: 'full', l2: 'full' },
        },
        {
          no: '04',
          title: 'AI 现场选型：每组写需求卡',
          detail: '每组写一张需求卡，讲师逐组投屏让 AI 输出方案、设备与成本量级',
          tool: 'solution-cli + Agent',
          coverage: { l1: 'full', l2: 'full' },
        },
        {
          no: '05',
          title: '设备与平台：档位谱系',
          detail: 'Watcher ↔ 云端版、RK3576 ↔ 数据存本地、Jetson ↔ 完全离线，三种部署一一对应',
          tool: '—',
          coverage: { l1: 'full', l2: 'full' },
        },
        {
          no: '06',
          title: '亲手体验：语音查询 + 视觉触发',
          detail: '每组用预装应用跑一次语音查询与一次视觉触发，再完成选型 4 问初判',
          tool: 'SenseCAP Watcher',
          coverage: { l1: 'full', l2: 'part' },
        },
        {
          no: '07',
          title: '总结答疑与带走',
          detail: '项目分享、扫码带走学员手册、预告 L2 的交付安排',
          tool: '—',
          coverage: { l1: 'full', l2: 'none' },
        },
        {
          no: '08',
          title: '工具链认知与环境',
          detail: 'solution-cli 安装、Agent 宿主挂载、人用界面与 AI 用 CLI 的分工、断网降级',
          tool: 'solution-cli / doctor',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '09',
          title: '需求工程',
          detail:
            '场景、工况、约束、验收的完整描述，以及四类黄金追问：集中还是分散、有无市电、是否利旧、隐私顾虑',
          tool: 'DISCOVERY / CONSULT',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '10',
          title: '方案探索与诊断',
          detail: '按行业搜方案、看端侧价值、回官方落地页与 GitHub 核验工况可行性',
          tool: 'hub search --json',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '11',
          title: 'BOM 选型与防呆',
          detail: '必需 / 可选配件、物理兼容性评级、成本量级，把「看起来能接」变成「确认能接」',
          tool: 'product query / accessories',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '12',
          title: '部署与验证',
          detail: '业务系统容器部署、MCP 桥接、verify 退出码与排障上限',
          tool: 'sensecraft-engine deploy / status / logs',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '13',
          title: '项目收尾 + 复盘',
          detail: '小组用自己的项目走完需求到验证，现场跑通并提交复盘',
          tool: '—',
          coverage: { l1: 'none', l2: 'part' },
        },
      ],
      callout:
        'L1 的重点是「看懂并敢判断」：知道有现成方案、知道 AI 能出方案、知道怎么验。L2 的重点是「能交付」：把自己的项目从需求一路做到验证，并留下别人能复核的记录。',
    },

    formats: {
      items: [
        {
          id: 'l1',
          name: '体验课 · L1',
          meta: '约 3 小时 · 半天',
          shortName: '体验',
          shortMeta: '约3h',
        },
        {
          id: 'l2',
          name: '实战课 · L2',
          meta: '1–2 天 · 8–14h',
          shortName: '实战',
          shortMeta: '1–2天',
        },
      ],
      tiers: [
        {
          title: 'L1 体验与决策',
          finalProject: { label: '不含结课交付物', included: false },
          summary: '约 3 小时 · 7 个环节 · 看方案、提需求、亲手体验一次',
          rows: [
            {
              title: '环节 1–3 · 约 55 min',
              meta: '演示 + 认知 + 看方案',
              body: 'Watcher 语音查库存 → 多模态 AI 能做什么 → 三种部署对比',
            },
            {
              title: '环节 4–5 · 约 45 min',
              meta: '提需求 + 档位谱系',
              body: '每组写需求卡让 AI 出方案 → 对应到 Watcher / RK3576 / Jetson 三种部署',
            },
            {
              title: '环节 6–7 · 约 70 min',
              meta: '亲手体验 + 4 问初判',
              body: '语音查询与视觉触发 → 我的项目选型 4 问 → 总结答疑',
            },
          ],
          footnote:
            '产出 AI 需求卡与核对记录、一次 Watcher 语音与视觉体验、每人一份选型 4 问初判。',
        },
        {
          title: 'L2 实战与交付',
          finalProject: { label: '含结课交付物', included: true },
          summary: '1–2 天 · 用 AI 走完需求 → 方案 → BOM → 部署 → 验证',
          rows: [
            {
              title: 'Day 1 · 6–8h',
              meta: '模块 0–2',
              body: '工具链安装与环境 → 需求工程与黄金追问 → 方案探索与工况诊断',
            },
            {
              title: 'Day 2（可选）· 4–6h',
              meta: '模块 3–5',
              body: 'BOM 选型与兼容性核对 → 部署与 MCP 桥接 → 项目收尾与复盘',
            },
          ],
          footnote:
            '交付：AI 需求卡、方案与 BOM 核对表、部署验证记录、复盘。不教 Watcher 配置，不部署 WMS，不做模型训练。',
        },
      ],
      note: '两档共用同一套方案与同一批硬件；差别在 L2 要自己把项目跑通并留下验证记录。',
    },
    deliverablesIntro:
      'L1 带走 AI 需求卡与选型 4 问初判；L2 走完需求 → 方案 → BOM → 部署 → 验证，交付一份可复核的复盘。',
    deliverableCards: [
      {
        title: 'AI 需求卡与产出核对记录',
        body: '把场景、工况、约束、验收写成一页需求；AI 给出的方案与设备清单逐条回官方页核对，留下差异记录。',
      },
      {
        title: '方案与 BOM 选型表',
        body: '含主线设备、必需配件与可选配件，标注型号、接口、供电与兼容性结论，以及成本量级。',
      },
      {
        title: '部署与验证记录',
        body: '含环境准备、业务系统容器部署、MCP 桥接配置、verify 结果与排障过程。',
      },
      {
        title: '项目复盘',
        body: '哪些结论 AI 给对了、哪些必须人改，以及下次遇到同类现场时的追问清单。',
      },
    ],

    teacherNotes: {
      heading: '用 AI 把语音与多模态需求变成可落地的方案',
      emphasis: '变成可落地的方案',
      intro:
        'M2 不教配置 Watcher、不部署 WMS、不桥接 MCP 细节，而是带学员走一遍「看现成方案 → 向 AI 提需求 → 亲手验证 → 迁移到自己项目」。讲师的价值在于把 AI 答案里对不上现场的部分指出来。',
      openings: [
        {
          no: '切入点 01',
          title: '换一个现场',
          body: '把仓储换成展厅导览、设备巡检或会议室调度，需求卡的写法不变，AI 出的方案会完全不同——这本身就是最好的选型练习。',
        },
        {
          no: '切入点 02',
          title: '让 AI 出错',
          body: '故意给一条过时或含糊的需求，看 AI 如何自信地给出错误 BOM，再带学员回产品页逐条推翻。这比讲十遍「要验证」有效。',
        },
        {
          no: '切入点 03',
          title: '讲清三种部署的分界',
          body: '云端、数据存本地、完全离线三种部署，差别不只是价格，还有数据合规、网络条件与运维能力。用现场案例把这四条讲透。',
        },
      ],
    },

    complianceBoundary: {
      principles: [
        '数据放哪是选型决策：云端版、数据存本地（RK3576）、完全离线（Jetson）三种部署对应不同硬件与合规要求；课程讲清怎么选，不教部署 WMS 与桥接细节。',
      ],
      applicable: [
        '现场目标感知与结构化业务语音问答',
        '看懂语音查询如何经工具调用接到业务系统，判断可行性与边界',
        '视觉事件触发与自动化任务联动',
        '智慧仓储、展厅导览、智能前台等场景的多模态交互',
      ],
      notApplicable: [
        '不替代高并发、长链路的专用人工客服系统',
        '不承诺对模糊主观多轮逻辑的准确推理',
        '不包含对客户未开放 API 的封闭旧系统的反向破解开发',
        '不适用于高噪声工业现场的远场盲收（需配置定向收音）',
        '不教 Watcher 设备配置、不部署 WMS、不做模型训练与量化',
        '不演示人脸身份识别、不做生物特征追踪；人脸相关能力只作为「数据存本地」档位的方案介绍',
        '断网时只保证方案检索与预置案例讲解，部署与云端模型调用不可用',
        '完全离线档需要 100 TOPS 级边缘算力，课程只讲档位与边界，不承诺学员能独立部署',
        '语音识别准确率受现场底噪、口音与行业词库影响，不承诺特定场景的识别准确率',
      ],
    },
  },
  {
    id: 'm3',
    slug: 'm3',
    code: 'M3',
    overseasOnly: true,
    title: '自组网与韧性通信',
    subtitle: '在没有公网的地方，用 LoRa Mesh 发消息、报位置、回传传感数据。套件仅面向海外频段。',
    oneLiner:
      '基于 LoRa Mesh 自组网协议，构建无公网依赖、多跳中继的离网应急通信与传感数据回传网络。',
    oneLinerEmphasis: '无公网依赖、多跳中继',
    realProblem:
      '野外勘探、隧道施工、应急搜救等场景缺乏蜂窝基站覆盖，传统对讲机视距受限，无法回传坐标与传感数据。单点中继台依赖市电与高位节点，一旦受损整网中断；卫星电话终端昂贵且存在遮挡盲区，临时专网架设周期长、成本高。',
    illustration: '/illustrations/m3.svg',
    heroImage: '/illustrations/m3-mission-pack.png',
    difficulty: '进阶',
    duration: 'L1 1 天 / L2 2–3 天',
    prerequisite:
      'L1 适合会使用智能手机与蓝牙配对、了解基础物联网概念的学员；L2 需具备 Node-RED 或 MQTT 基础，能配置网络与 Broker；固件定制部分要求熟悉 C/C++ 与 PlatformIO',
    scenarios: [
      '野外勘探与户外赛事：队员位置实时追踪、分组文字通信、SOS 告警广播',
      '应急搜救与抢险救灾：受灾失联区域多跳中继搭建、前线搜救态势标绘',
      '地下管廊、隧道与矿道施工：分段中继穿透阻隔、有害气体与温湿度离网监测',
      '林区与无网园区监控：太阳能中继节点长期值守、关键设施运行状态回传',
    ],
    painPoints: ['偏远与地下盲区失联', '单点中继故障导致整网中断', '应急通信架设成本高、周期长'],
    techStack: [
      'LoRa',
      'Meshtastic Mesh 协议',
      'ESP32-S3',
      'Wio Tracker L1 Pro',
      'MQTT',
      'Node-RED',
      'PlatformIO',
      'C/C++',
      'BME280',
    ],
    coreHardware: [
      'Meshtastic 应急通信套件 (Hazard Response Mission Pack, E2410180)',
      'Wio 追踪器开发板 L1 Pro (114993649)',
      'SenseCAP Meshtastic & LoRa 太阳能节点 P1-Pro (114993633)',
      'XIAO ESP32S3 & Wio-SX1262 Kit (102010611)',
      'Grove BME280 环境传感器 (101020193)',
    ],
    capabilities: [
      '构建 LoRa Mesh 去中心化自组网',
      '配置信道加密与多跳中继路由',
      '实现离线文字通信与 GPS 坐标回传',
      '搭建 LoRa-MQTT 网关桥接公网',
      '编排 Node-RED 态势监控与告警流',
      '定制 Meshtastic 端侧固件与传感器集成',
    ],
    audience: [
      '应急通信与搜救团队技术人员',
      '野外勘探与户外赛事组织者',
      '隧道/管廊/矿道施工通信工程师',
      '物联网与嵌入式开发工程师',
      '职业院校与应用型本科师生',
    ],
    deliverables: [
      'LoRa Mesh 应急通信网络规划与拓扑图',
      '设备快速配网与信道加密操作手册',
      'LoRa-MQTT 网关固件配置与 Node-RED 监控流程文件',
      '离网传感定制固件源码与编译工程',
    ],
    cells: {
      L1: {
        title: '基础组网与离线通信',
        subtitle: '3 个以上节点组网，无公网互发消息、共享位置',
        durationDays: 1,
        outcomes: [
          '理解 LoRa 物理特性与 Meshtastic 路由拓扑原理',
          '配置节点角色（Client / Repeater / Router）与信道加密',
          '完成至少 3 节点现场组网，实现点对点、群组广播与位置共享',
        ],
      },
      L2: {
        title: '状态监控与 MQTT 桥接',
        subtitle: '把 Mesh 数据桥接到 MQTT，在看板上看节点位置与电量',
        durationDays: 3,
        outcomes: [
          '掌握 LoRa Mesh 与局域网或公网的 MQTT 桥接方法',
          '掌握基于 Node-RED 的遥测解析与自动化流编排',
          '完成 1 套 LoRa-MQTT 网关上线，看板实时显示节点坐标与电量',
        ],
      },
    },
    matrixNote:
      'M3 仅海外交付，不参与国内 L1/L2 两档排期；详情页里的课型只描述海外交付的三层深度。',
    facts: [
      { label: '难度', value: '进阶' },
      { label: '时长', value: 'L1 1 天 / L2 2–3 天' },
      { label: '最短形态', value: '1 天（体验课 · L1）' },
      { label: '排课形态', value: '2 档：体验 / 实战（仅海外）' },
      { label: '核心协议', value: 'LoRa / Meshtastic Mesh / MQTT' },
    ],
    hardwareList: [
      {
        key: 'MP',
        name: 'Meshtastic 应急通信套件',
        note: '自组网标准实训包 · 4 台 T1000-E 卡片终端',
      },
      { key: 'WT', name: 'Wio Tracker L1 Pro', note: '带屏手持开发终端 · 位置追踪与固件定制' },
      { key: 'SN', name: 'Solar Node P1-Pro', note: '太阳能中继基站 · 野外免维护 · IPX6' },
      {
        key: 'GW',
        name: 'XIAO ESP32S3 & Wio-SX1262',
        note: 'LoRa-MQTT 网关节点 · 桥接 Mesh 与局域网',
      },
      { key: 'SEN', name: 'Grove BME280', note: '环境传感器 · 温湿度与气压采集' },
    ],

    hardwareIntro: {
      subtitle: '本课程围绕「离网组网终端 + 太阳能自治节点」展开，均基于 Mission Pack 生态。',
      items: [
        {
          name: 'Meshtastic 应急通信套件 (Hazard Response Mission Pack, E2410180)',
          note: '自组网标准实训包，含 4 台 T1000-E 卡片终端及配件',
          description:
            '去中心化离线文字与位置通信标准实训包。包含 4 台 SenseCAP T1000-E 卡片式追踪终端，支持蓝牙配对与 Meshtastic App 配置，适用于 L1 基础组网与离线通信体验。终端内置 GPS 与 LoRa 射频，开机自动入网，支持点对点与群组广播。',
          image: '/illustrations/m3-mission-pack.png',
          imageAlt: 'Meshtastic 应急通信套件 Hazard Response Mission Pack',
        },
        {
          name: 'Wio 追踪器开发板 L1 Pro (114993649)',
          note: '带屏手持开发终端，支持位置追踪与固件定制',
          description:
            '带 1.3" OLED 屏幕的手持开发终端，内置 GPS 与 2000mAh 电池。适用于端侧固件定制开发，支持屏幕 UI 自定义与 I2C/UART 传感器扩展。基于 PlatformIO 编译 Meshtastic 源码，目标板型为 seeed_wio_tracker_L1。',
          image: '/illustrations/m3-wio-tracker-l1-pro.png',
          imageAlt: 'Wio 追踪器开发板 L1 Pro',
        },
        {
          name: 'SenseCAP Meshtastic & LoRa 太阳能节点 P1-Pro (114993633)',
          note: '野外免维护中继基站，太阳能自供电',
          description:
            '户外太阳能自供电中继节点，IPX6 防护等级。扩展网络覆盖与跳数，适用于野外长期值守与高位中继部署。支持 Meshtastic 协议自动中继转发，无需市电供电。',
          image: '/illustrations/m3-solar-node-p1-pro.png',
          imageAlt: 'SenseCAP Meshtastic & LoRa 太阳能节点 P1-Pro',
        },
        {
          name: 'XIAO ESP32S3 & Wio-SX1262 Kit (102010611)',
          note: 'LoRa-MQTT 网关节点，桥接 Mesh 与局域网',
          description:
            '出厂预刷 Meshtastic 固件的网关节点。将 LoRa Mesh 报文桥接至局域网 MQTT Broker 与监控大屏，支持 Wi-Fi 连接与数据上行转发、下行命令广播。适用于 L2 公网融合与态势监控。',
          image: '/illustrations/m3-xiao-esp32s3-sx1262.png',
          imageAlt: 'XIAO ESP32S3 & Wio-SX1262 Kit',
        },
        {
          name: 'Grove BME280 环境传感器 (101020193)',
          note: '高精度温湿度与气压测量传感器',
          description:
            '通过 Grove I2C 接口连接至 Wio Tracker L1 Pro，采集温湿度与气压数据。作为自定义遥测数据注入 Mesh 网络，适用于离网环境监测节点开发。',
          image: '/illustrations/m3-bme280.png',
          imageAlt: 'Grove BME280 环境传感器',
        },
      ],
      note: '另配 Grove 4P 连接线（20cm，连接 BME280 至 Wio Tracker L1 Pro）、屏幕、整体电源设计、路由器等通用配件。',
    },

    toolchain: {
      stages: [
        {
          name: 'Meshtastic App + 固件配置',
          meta: '信道加密 + 节点角色 · 蓝牙 / App 驱动',
          steps: ['终端蓝牙配对', '信道与 PSK 配置', '多节点组网与离线通信'],
          highlight: true,
        },
        {
          name: 'Node-RED + MQTT',
          meta: '可视化流程编排 · Mesh 数据解析与告警',
          steps: ['LoRa-MQTT 网关搭建', '遥测报文解析', '态势看板与 SOS 告警'],
        },
        {
          name: 'PlatformIO + Meshtastic 源码',
          meta: 'C++ 嵌入式编译 · 端侧固件定制',
          steps: ['源码克隆与板型配置', '传感器集成与 UI 定制', '编译烧录与实机验证'],
        },
      ],
      hinge: {
        title: '关键转折点 · 从离网自治到公网融合与端侧定制',
        body: 'Meshtastic 配置解决「设备能组网、消息能送达」的离网通信；Node-RED 负责将 Mesh 数据接入公网与监控大屏，完成态势呈现；PlatformIO 固件定制则让终端具备自定义传感能力，支持按需开发专属设备。',
      },
      note: '另需 EMQX / Mosquitto MQTT Broker（承载 Mesh 报文桥接）、Meshtastic Map（离线地图态势看板）。',
    },

    curriculum: {
      items: [
        {
          no: '01',
          title: '课前准备与环境预检',
          detail:
            '硬件台架清点、频段一致性校验（433 / 868 / 915 MHz）、固件预检升级、现场测线规划与小组信道 / PSK 分配',
          tool: '—',
          coverage: { taster: 'full', workshop: 'full', bootcamp: 'full' },
        },
        {
          no: '02',
          title: 'LoRa 物理层与 Mesh 协议原理',
          detail:
            '频率、带宽、扩频因子与编码率参数解析，洪泛路由（Managed Flooding）、多跳计数与防环路机制',
          tool: 'Meshtastic',
          coverage: { taster: 'full', workshop: 'full', bootcamp: 'full' },
        },
        {
          no: '03',
          title: '终端与中继节点初始化',
          detail:
            'T1000-E 卡片终端蓝牙配对与 App 基础设置，Solar Node P1-Pro 部署规范与天线极化方向',
          tool: 'Meshtastic App',
          coverage: { taster: 'full', workshop: 'full', bootcamp: 'full' },
        },
        {
          no: '04',
          title: '信道规划与安全加密',
          detail: '主信道与分组子信道设置，256 位 AES 预共享密钥（PSK）配置，实现分组安全隔离',
          tool: 'Meshtastic',
          coverage: { taster: 'full', workshop: 'full', bootcamp: 'full' },
        },
        {
          no: '05',
          title: '离线通信与定位回传实测',
          detail: '室内穿墙与视距点对点文本收发测试，离线地图瓦片加载、GPS 定位上报与轨迹标绘实操',
          tool: 'Meshtastic App',
          coverage: { taster: 'full', workshop: 'full', bootcamp: 'full' },
        },
        {
          no: '06',
          title: 'ESP32S3 LoRa-MQTT 网关搭建',
          detail:
            'XIAO ESP32S3 + Wio-SX1262 网关组装，Wi-Fi 连接与 MQTT Broker 接入配置，数据上行转发与下行命令广播',
          tool: 'XIAO ESP32S3 / MQTT',
          coverage: { taster: 'none', workshop: 'full', bootcamp: 'full' },
        },
        {
          no: '07',
          title: 'Mesh 遥测数据解析与 Node-RED 联动',
          detail:
            '解析 Meshtastic MQTT 遥测报文（默认 Protobuf，JSON 输出需另行配置），配置节点电量与心跳状态监视流，实现 SOS 告警联动（Webhook / 邮件 / 即时通信）',
          tool: 'Node-RED',
          coverage: { taster: 'none', workshop: 'full', bootcamp: 'full' },
        },
        {
          no: '08',
          title: '网络拓扑与地图可视化大屏',
          detail:
            '部署 Meshtastic Map 或自建地图服务，实时呈现节点分布、信号强度（RSSI / SNR）与中继链路跳数',
          tool: 'Meshtastic Map',
          coverage: { taster: 'none', workshop: 'part', bootcamp: 'full' },
        },
        {
          no: '09',
          title: '外接环境传感器硬件调试',
          detail:
            '通过 Grove 接口连接 BME280 温湿度与气压传感器，完成 I2C 总线地址扫描与传感器供电管理',
          tool: 'Grove BME280',
          coverage: { taster: 'none', workshop: 'none', bootcamp: 'full' },
        },
        {
          no: '10',
          title: 'PlatformIO 开发环境与源码工程',
          detail:
            '搭建 VS Code + PlatformIO 编译环境，克隆 meshtastic/firmware 官方源码，配置 platformio.ini 目标板型 seeed_wio_tracker_L1',
          tool: 'PlatformIO',
          coverage: { taster: 'none', workshop: 'none', bootcamp: 'full' },
        },
        {
          no: '11',
          title: '端侧固件功能定制',
          detail:
            '修改屏幕 UI 交互逻辑（首页增加实时环境数据与未读消息计数），配置 Telemetry 遥测数据打包与周期发送策略',
          tool: 'C/C++ / Meshtastic 源码',
          coverage: { taster: 'none', workshop: 'none', bootcamp: 'full' },
        },
        {
          no: '12',
          title: '编译烧录与实机验证',
          detail:
            '编译生成自定义固件并通过 USB / 串口烧录至 Wio Tracker L1 Pro，验证传感器数据在 Mesh 网络内的多跳广播与解析',
          tool: 'PlatformIO',
          coverage: { taster: 'none', workshop: 'none', bootcamp: 'full' },
        },
        {
          no: '13',
          title: '方案复盘与交付总结',
          detail:
            '复杂遮挡环境下信号衰减、中继跳数与丢包率数据复盘，应急通信网络部署拓扑与频段合规规范归档，硬件采购清单与备件建议',
          tool: '—',
          coverage: { taster: 'part', workshop: 'full', bootcamp: 'full' },
        },
      ],
      callout:
        '体验课聚焦基础组网与离线通信，不含 MQTT 桥接与固件定制；实战课覆盖完整网关搭建与态势监控；交付课在此之上加固件定制与传感集成。',
    },

    formats: {
      items: [
        {
          id: 'taster',
          name: '体验课（海外）',
          meta: '1 天 · 6–8h',
          shortName: '体验',
          shortMeta: '1天',
        },
        {
          id: 'workshop',
          name: '实战课（海外）',
          meta: '2–3 天 · 14–20h',
          shortName: '实战',
          shortMeta: '2–3天',
        },
        {
          id: 'bootcamp',
          name: '交付课（海外 · 含固件定制）',
          meta: '3–5 天 · 24–35h',
          shortName: '交付',
          shortMeta: '3–5天',
        },
      ],
      tiers: [
        {
          title: '体验课',
          finalProject: { label: '不含结课项目', included: false },
          summary: '1 天 · 6–8h · 聚焦 Meshtastic 组网与离线通信',
          rows: [
            {
              title: 'Day 1 上午',
              meta: '模块 01 + 02 + 03',
              body: '环境预检 → LoRa / Mesh 原理 → 终端与中继初始化',
            },
            {
              title: 'Day 1 下午',
              meta: '模块 04 + 05 + 13(精简)',
              body: '信道加密 → 离线通信与定位实测 → 总结复盘',
            },
          ],
          footnote: '不含 MQTT 桥接与固件定制。',
        },
        {
          title: '实战课',
          finalProject: { label: '含结课项目', included: true },
          summary: '2–3 天 · 14–20h · Mesh 组网 + MQTT 桥接 + 态势监控',
          rows: [
            {
              title: 'Day 1',
              meta: '模块 01–05',
              body: '环境预检 → 原理 → 终端初始化 → 信道加密 → 离线通信实测',
            },
            {
              title: 'Day 2',
              meta: '模块 06–08',
              body: 'MQTT 网关搭建 → Node-RED 数据解析 → 地图可视化大屏',
            },
            {
              title: 'Day 3（可选）',
              meta: '模块 13',
              body: '方案复盘与交付总结',
            },
          ],
          footnote:
            '实战课交付 1 套 LoRa-MQTT 网关上线、1 个态势监控看板、至少 1 套 SOS 告警联动规则。学员基础要求：具备 Node-RED 或 MQTT 基础。',
        },
        {
          title: '交付课',
          finalProject: { label: '含结课项目', included: true },
          summary: '3–5 天 · 24–35h · 全覆盖含固件定制与传感集成',
          rows: [
            {
              title: 'Day 1–2',
              meta: '模块 01–08',
              body: '完整内容（组网 + MQTT 桥接 + 态势监控）',
            },
            {
              title: 'Day 3',
              meta: '模块 09 + 10',
              body: 'BME280 传感器调试 → PlatformIO 环境搭建',
            },
            {
              title: 'Day 4',
              meta: '模块 11',
              body: '端侧固件功能定制开发',
            },
            {
              title: 'Day 5',
              meta: '模块 12 + 13',
              body: '编译烧录与实机验证 → 方案复盘与交付归档',
            },
          ],
          footnote:
            '交付课目标是具备独立开发离网传感节点的能力。学员基础要求：熟悉 C/C++ 与 PlatformIO。',
        },
      ],
      callouts: [
        '体验课 1 天上完，不用写代码，做到「设备能组网、消息能送达」为止。适合展会、技术开放日和第一次接触的客户。',
        '实战课的 Day 3 为可选弹性日：若学员基础较好可压缩为 2 天（Day 2 下午合并复盘）；若需更多 Node-RED 调优与看板定制时间则用满 3 天。',
      ],
      warnings: [
        '所有 LoRa 设备必须使用同一频段（433 / 868 / 915 MHz），混用频段将导致物理层无法解调组网。本课程仅面向海外无线频段（EU868 / US915 等），不得用于国内频段应用。',
        'Solar Node 部署时需注意天线垂直极化方向与架设高度，通信距离受地形起伏与建筑物遮挡影响显著；消息时延随跳数增加而累加（典型 1–3 秒 / 跳）。',
        '体验课不包含 MQTT 桥接与固件定制内容，请勿向客户承诺体验课学员能独立完成 LoRa-MQTT 网关搭建——那是实战课的交付标准。',
      ],
    },

    deliverablesIntro:
      '以下为完整版（交付课）交付；实战课交付前 4 项；体验课交付第 1、2 项的精简版。',
    deliverableCards: [
      {
        title: 'LoRa Mesh 应急通信网络规划与拓扑图',
        body: '含现场节点布设拓扑、频段规划、信道分配表与中继跳数预算。',
      },
      {
        title: '设备快速配网与信道加密操作手册',
        body: '含 T1000-E 蓝牙配对流程、PSK 密钥配置规范、节点角色（Client/Repeater/Router）设置指南。',
      },
      {
        title: 'LoRa-MQTT 网关固件配置与 Node-RED 监控流程文件',
        body: '含 ESP32S3 网关 Wi-Fi/MQTT 配置、Node-RED 遥测解析流 JSON 与告警规则配置（L2）。',
      },
      {
        title: '态势监控看板配置与部署文档',
        body: '含 Meshtastic Map 部署步骤、节点状态监视面板配置与地理围栏告警设置（L2）。',
      },
      {
        title: '离网传感定制固件源码与编译工程',
        body: '含 Meshtastic 源码修改记录、platformio.ini 配置、BME280 传感器集成代码与编译产物。',
      },
      {
        title: '应急通信网络部署与运维指南',
        body: '含天线架设规范、频段合规要求、日常巡检清单与故障排查流程。',
      },
    ],

    teacherNotes: {
      heading: '在没有公网信号的地方搭起自组网',
      emphasis: '搭起自组网',
      intro:
        'M3 针对无公网、无基站覆盖环境下的信息互通需求。课程基于开源 LoRa Mesh 协议与轻量节点，带学员完整经历通信拓扑规划、离线轨迹回传与自建网关上云的全过程。全部讲义与工程源码支持讲师按需二次裁剪。',
      openings: [
        {
          no: '切入点 01',
          title: '结合现场工况',
          body: '模块 05 支持在校园开阔地、地下车库或野外做拉距与穿墙测试，让学员直观观察遮挡、天线极化与跳数累加对丢包率的影响。',
        },
        {
          no: '切入点 02',
          title: '接入自有仪表',
          body: '在模块 09 之后，可接入校内或行业专属的环境监测探头，演练无蜂窝网络下的低功耗多跳数据回传。',
        },
        {
          no: '切入点 03',
          title: '融入工程经验',
          body: '结合当地无线电管理频段要求、空口占空比限制及多节点信道拥堵规划，传授符合现场标准的通信网络设计规范。',
        },
      ],
    },

    complianceBoundary: {
      principles: ['仅面向海外无线频段（EU868/US915 等），不得用于国内频段应用。'],
      applicable: [
        '无公网环境下的短文本即时通讯与群组广播',
        'GPS 定位轨迹回传与离线地图态势标绘',
        '轻量传感器遥测数据（温湿度、气压等）的多跳回传',
        '去中心化多跳中继网络规划与部署',
        'LoRa Mesh 与公网 MQTT 的桥接与数据可视化（L2）',
        '基于 Meshtastic 开源固件的端侧定制开发（交付课）',
      ],
      notApplicable: [
        '严禁用于国内无线频段应用，当前套件频段为 433 / 868 / 915 MHz（Meshtastic 社区频段），仅面向海外市场交付',
        '受 LoRa 物理带宽限制（几百 bps ～ 数 kbps），不支持语音通话、实时视频与大文件传输',
        '不作为蜂窝 4G / 5G 宽带通信的完全替代方案',
        '不承诺极端复杂电磁干扰环境下的 100% 报文投递率',
        '消息传输时延随中继跳数增加而累加（通常 1–3 秒 / 跳），不适用于低时延实时控制场景',
        '网络容量受空口占空比与跳数影响，节点数过多时需合理规划信道参数与上报频率',
      ],
    },
  },
  {
    id: 'm4',
    slug: 'm4',
    code: 'M4',
    title: '边缘视觉 AI',
    subtitle: '让摄像头在事件发生时就告警：目标检测、区域入侵、联动声光。不做人脸识别。',
    oneLiner:
      '用 AI 调方案、选设备、做部署：单点位用 reCamera 一体机即装即用，多路汇聚上边缘主机，每一步产出都由人验证。',
    oneLinerEmphasis: '用 AI 调方案、选设备、做部署',
    realProblem:
      '传统监控大多只能事后调录像回溯，风险发生的当下给不出结构化告警；普通移动侦测又受光线变化、雨雪晃动干扰严重，误报率高。视觉 AI 定制开发周期长，往往需要专门算法工程师与专用服务机架，方案商很难在单点嵌入式设备与多路集中服务器之间权衡性能与成本。',
    illustration: '/illustrations/m4.svg',
    heroImage: '/illustrations/m4-recamera-poe.png',
    difficulty: '入门到进阶',
    duration: 'L1 约 3 小时 / L2 2–3 天',
    prerequisite: 'L1 不要求技术背景；L2 需具备基本系统与网络基础，会看网页后台与命令行即可',
    scenarios: [
      '物业与园区安防：周界防范、人员越界告警、夜间异常驻留检测',
      '工业制造与安全生产：未佩戴安全帽/反光衣检测、危险区域人员闯入、输送带状态监控',
      '智慧商业与客流分析：区域人流计数、驻留时长统计、热区分布',
      '农业与室外监控：PoE 供电户外点位监测、特定目标识别与越界告警',
      '临时布控与移动工位：单点 reCamera 快速部署、端侧推理即插即用',
    ],
    painPoints: [
      '缺乏实时事件感知，仅能事后回溯',
      '移动侦测误报率高，规则单一',
      '视觉 AI 落地与工程门槛高',
      '边缘算力适配困难，单点与多路选型难',
    ],
    techStack: [
      'SenseCraft Solution 方案门户',
      'solution-cli + AI Agent',
      'reCamera 2002 系列',
      'reCamera Console 应用画廊',
      'RTSP 推流',
      'Docker / TensorRT（多路汇聚）',
    ],
    coreHardware: [
      'reCamera 2002 Basic（102991894 / 102991896）',
      'reCamera 2002 HQ PoE 8GB（100029708）',
      'reComputer RK3576-0864（100094701）',
      'reComputer Super J4012（114110314，多路可选）',
    ],
    capabilities: [
      '说清视觉 AI 能做什么、不能做什么，边界在哪',
      '把现场需求写成 AI 能用的需求卡，拿到方案与设备清单',
      '读懂并验证 AI 给出的方案、BOM 与成本量级',
      '在 reCamera 上亲手装好一个应用并看到效果',
      '判断单点位一体机、轻量边缘主机、高算力主机该怎么选',
    ],
    audience: [
      'L1：园区 / 门店 / 工厂 / 仓库 / 养老机构的项目负责人与采购决策人',
      'L2：解决方案商、系统集成商的售前 / 实施 / 交付工程师',
      '职业院校与应用型本科相关专业师生',
    ],
    deliverables: [
      'AI 需求卡与 AI 产出核对记录',
      '选型 4 问：我的项目能不能做、还缺什么',
      '方案 + BOM + 成本量级（人已逐条核对）',
      '部署验证记录与复盘',
    ],
    cells: {
      L1: {
        title: '看懂视觉 AI，判断该不该做',
        subtitle: '看现成方案 + 提一次需求 + 亲手装一个应用',
        durationLabel: '约 3 小时',
        outcomes: [
          '说清检测 / 分类 / 识别 / 计数各能解决什么问题',
          '亲手在 reCamera 上走通五步，装好一个应用',
          '给自己的项目做一次 go / no-go 初判',
        ],
      },
      L2: {
        title: '部署交付与多路汇聚',
        subtitle: '需求 → 方案 → BOM → 部署 → 参数热改 → 验证',
        durationLabel: '2–3 天',
        outcomes: [
          '完成单路部署与参数热改，并能复现',
          '把多路相机汇聚到边缘主机，走通 RTSP 接入',
          '给出兼容性核对结论，并留下验证记录',
        ],
      },
    },
    facts: [
      { label: '难度', value: '入门到进阶' },
      { label: '时长', value: 'L1 约 3 小时 / L2 2–3 天' },
      { label: '最短形态', value: '约 3 小时（体验课 · L1）' },
      { label: '排课形态', value: '2 档：体验 / 实战' },
      { label: '核心链路', value: 'reCamera → RTSP / 画廊应用 → 边缘主机' },
    ],
    hardwareList: [
      {
        key: 'CAM',
        name: 'reCamera 2002 Basic（102991894 / 102991896）',
        note: '单点位 AI 一体机 · 学员亲手装应用',
      },
      {
        key: 'POE',
        name: 'reCamera 2002 HQ PoE 8GB（100029708）',
        note: '多机位主力 · PoE 单线供电推流',
      },
      {
        key: 'EDGE',
        name: 'reComputer RK3576-0864（100094701）',
        note: '轻量边缘主机 · 几路以内汇聚与推理',
      },
      {
        key: 'GPU',
        name: 'reComputer Super J4012（114110314）',
        note: '高算力主机 · 多路高帧率可选',
      },
      { key: 'PRO', name: 'reCamera Pro（100092895）', note: '可选 · 展示产品线算力上限' },
      { key: 'TRIPOD', name: '迷你三脚架（114993412）', note: '固定机位 · 模拟现场高低位视角' },
    ],
    hardwareIntro: {
      subtitle: '一台相机 + 一台主机就能跑通一条视觉链路；不同档位对应不同的路数与算力。',
      items: [
        {
          name: 'reCamera 2002 Basic',
          note: '单点位 AI 一体机，镜头与算力在同一台设备里',
          description:
            'USB-C 5V2A 供电、支持 PoE、带三脚架螺纹与磁吸。Console 应用画廊里装一个应用就能出结果，是 L1 学员亲手实操的那一台。',
          image: '/illustrations/m4-recamera-2002w.png',
          imageAlt: 'reCamera 2002 Basic 视觉 AI 一体机',
        },
        {
          name: 'reCamera 2002 HQ PoE 8GB',
          note: '多机位主力，PoE 单线供电推流',
          description:
            '8GB 版本，PoE 供电同时出 RTSP 流，适合接入边缘主机做多路汇聚。生产部署里最常见的一档。',
          image: '/illustrations/m4-recamera-poe.png',
          imageAlt: 'reCamera 2002 HQ PoE 相机',
        },
        {
          name: 'reComputer RK3576-0864',
          note: '轻量边缘主机，几路以内一台搞定',
          description:
            'RK3576 NPU、8GB 内存、约 6 TOPS，低功耗、预算友好。几路视频汇聚与推理够用，由 solution-cli 完成部署。',
          image: '/illustrations/m4-recomputer-rk3576.png',
          imageAlt: 'reComputer RK3576-0864 边缘主机',
        },
        {
          name: 'reComputer Super J4012',
          note: '高算力主机，多路高帧率与大模型可选',
          description:
            'Jetson Orin NX 16GB，多路视频汇聚、高帧率与大模型推理的选择。课堂上做档位认知与防呆演示，不做 NVR 录像。',
          image: '/illustrations/m2-recomputer-j4012.png',
          imageAlt: 'reComputer Super J4012 边缘主机',
        },
      ],
      note: '另配 PoE 交换机、千兆路由器、便携显示器与 Cat6 跳线；场景模拟物料包（工件、安全帽标贴、文字卡、二维码）用于搭建检测场景。',
    },
    toolchain: {
      stages: [
        {
          name: 'Solution CLI + Agent',
          meta: '提需求 → 方案 → BOM → 部署 → 热改',
          steps: ['写清场景与约束', '让 AI 搜方案并出清单', '回方案门户逐条核对'],
          highlight: true,
        },
        {
          name: 'reCamera Console + RTSP',
          meta: '五步装应用 · 推流进边缘主机',
          steps: ['登录 Console', '画廊装应用并启用', '调试效果、按需推流'],
        },
      ],
      hinge: {
        title: '关键转折点 · 从「装一个应用」到「交付一条链路」',
        body: '装应用很快，但交付要考虑机位、供电、码率、网络与多路汇聚。哪一步 AI 说得对、哪一步必须到现场看，是这门课真正要教会的东西。',
      },
      note: 'L1 只需一台相机 + 笔记本；L2 需要 PoE 交换机与边缘主机才能跑多路。',
    },
    curriculum: {
      items: [
        {
          no: '01',
          title: '开场演示：镜头前先看效果',
          detail: '现场打开一个已装好的应用，让人先看到「它真的认得出来」',
          tool: 'reCamera',
          coverage: { l1: 'full', l2: 'part' },
        },
        {
          no: '02',
          title: '视觉 AI 能做什么',
          detail: '检测 / 分类 / 文字识别 / 计数，配行业例子与误报边界',
          tool: '—',
          coverage: { l1: 'full', l2: 'part' },
        },
        {
          no: '03',
          title: '现成方案浏览',
          detail: '方案门户约 40 个行业案例 + 选型配置器，先建立「不用从零开发」的认知',
          tool: '方案门户',
          coverage: { l1: 'full', l2: 'full' },
        },
        {
          no: '04',
          title: 'AI 现场选型：每组写需求卡',
          detail: '每组一张需求卡，讲师逐组投屏让 AI 输出方案、设备与成本量级',
          tool: 'solution-cli + Agent',
          coverage: { l1: 'full', l2: 'full' },
        },
        {
          no: '05',
          title: '设备与平台：旧 / 新、单路 / 多路',
          detail: '读懂 AI 的答案：一体机 / 轻量主机 / 高算力主机的档位与成本量级',
          tool: '—',
          coverage: { l1: 'full', l2: 'full' },
        },
        {
          no: '06',
          title: '亲手体验：五步装一个应用',
          detail: '每组走通登录 → 应用页 → 安装 → 启用 → 调试，再完成选型 4 问初判',
          tool: 'reCamera Console',
          coverage: { l1: 'full', l2: 'part' },
        },
        {
          no: '07',
          title: '总结答疑与带走',
          detail: '项目分享、扫码带走学员手册、预告 L2 的部署与验证',
          tool: '—',
          coverage: { l1: 'full', l2: 'none' },
        },
        {
          no: '08',
          title: '工具链认知与环境',
          detail: 'solution-cli 安装、Agent 宿主挂载、人用 App 与 AI 用 CLI 的分工、断网降级',
          tool: 'install / status / doctor',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '09',
          title: '需求工程',
          detail: '场景、工况、约束、验收的完整描述与黄金追问：室内外、光照、距离、要不要利旧',
          tool: 'DISCOVERY / CONSULT',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '10',
          title: '方案探索与诊断',
          detail: '按行业搜方案、看端侧价值、回官方落地页与 GitHub 核验工况可行性',
          tool: 'hub search --json',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '11',
          title: 'BOM 选型与防呆',
          detail:
            '必需 / 可选配件、兼容性评级（VERIFIED / REQUIRES_ADAPTER / INCOMPATIBLE）、成本量级',
          tool: 'product query / accessories',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '12',
          title: '部署与验证',
          detail: '单路部署流程、verify_required、退出码与排障上限',
          tool: 'sensecraft-engine deploy / status / logs',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '13',
          title: '参数热改与管理',
          detail: '参数分层、可热改项与必须重启的项，人机分工的护栏',
          tool: '设备管理 API',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '14',
          title: '多路汇聚与项目复盘',
          detail: '多路 RTSP 接入边缘主机、码率与算力取舍，最后提交自己项目的收尾复盘',
          tool: 'RTSP / Docker',
          coverage: { l1: 'none', l2: 'part' },
        },
      ],
      callout:
        'L1 的目标是「看懂并敢判断」：知道约 40 个现成方案可切换、知道 AI 能出方案、亲手装过一次。L2 的目标是「能交付」：单路部署、参数热改、多路汇聚，并把每一步验证记录下来。',
    },
    formats: {
      items: [
        {
          id: 'l1',
          name: '体验课 · L1',
          meta: '约 3 小时 · 半天',
          shortName: '体验',
          shortMeta: '约3h',
        },
        {
          id: 'l2',
          name: '实战课 · L2',
          meta: '2–3 天 · 14–20h',
          shortName: '实战',
          shortMeta: '2–3天',
        },
      ],
      tiers: [
        {
          title: 'L1 体验与决策',
          finalProject: { label: '不含结课交付物', included: false },
          summary: '约 3 小时 · 7 个环节 · 看方案、提需求、亲手装一个应用',
          rows: [
            {
              title: '环节 1–3 · 约 55 min',
              meta: '演示 + 认知 + 看方案',
              body: '镜头前看效果 → 视觉 AI 能做什么 → 约 40 个案例与选型配置器',
            },
            {
              title: '环节 4–5 · 约 45 min',
              meta: '提需求 + 档位',
              body: '每组写需求卡让 AI 出方案 → 一体机 / 轻量主机 / 高算力主机怎么选',
            },
            {
              title: '环节 6–7 · 约 70 min',
              meta: '亲手装应用 + 4 问初判',
              body: '五步装一个应用 → 我的项目选型 4 问 → 总结答疑',
            },
          ],
          footnote: '产出 AI 需求卡与核对记录、亲手装好的一个应用、每人一份选型 4 问初判。',
        },
        {
          title: 'L2 实战与交付',
          finalProject: { label: '含结课交付物', included: true },
          summary: '2–3 天 · 单路部署 + 参数热改 + 多路汇聚',
          rows: [
            {
              title: 'Day 1 · 6–8h',
              meta: '模块 0–2',
              body: '工具链与环境 → 需求工程与黄金追问 → 方案探索与工况诊断',
            },
            {
              title: 'Day 2 · 6–8h',
              meta: '模块 3–4',
              body: 'BOM 选型与兼容性防呆 → 单路部署、verify 与排障',
            },
            {
              title: 'Day 3（可选）· 4–6h',
              meta: '模块 5–6',
              body: '参数热改与护栏 → 多路 RTSP 汇聚 → 项目收尾与复盘',
            },
          ],
          footnote:
            '交付：方案 + BOM + 部署计划、现场验证记录（部署成功或明确定位失败）、复盘。不做人脸识别，不做模型训练与量化。',
        },
      ],
      note: 'L1 一台相机就能上；L2 要多路才需要 PoE 交换机与边缘主机。',
    },
    deliverablesIntro:
      'L1 带走 AI 需求卡与选型 4 问初判；L2 走完需求 → 方案 → BOM → 部署 → 验证，交付一份可复核的复盘。',
    deliverableCards: [
      {
        title: 'AI 需求卡与产出核对记录',
        body: '把场景、工况、约束、验收写成一页需求；AI 给出的方案与设备清单逐条回方案门户核对，留下差异记录。',
      },
      {
        title: '方案与 BOM 选型表',
        body: '含相机档位、主机档位、必需配件与可选配件，标注兼容性评级（VERIFIED / REQUIRES_ADAPTER / INCOMPATIBLE）与成本量级。',
      },
      {
        title: '部署与验证记录',
        body: '含 Console 装应用步骤、推流参数、verify 结果与排障过程；多路时记录码率与算力占用。',
      },
      {
        title: '项目复盘',
        body: '哪些结论 AI 给对了、哪些必须人改，以及下次遇到同类现场时的追问清单。',
      },
    ],
    teacherNotes: {
      heading: '让视觉模型走出实验室，去应对真实光照与误报',
      emphasis: '应对真实光照与误报',
      intro:
        'M4 围绕边缘摄像头部署、端侧 NPU 推理、多路视频流汇聚以及工程现场的误报调优展开，带学员走通交付全流程。课程提供由浅入深的实操台架，讲师可依据实训时长在轻量端侧方案与多路集中分析架构间灵活选型。',
      openings: [
        {
          no: '切入点 01',
          title: '结合现场工况',
          body: '模块 04 与 08 支持学员自选周界防范区域，例如实训室后门、特定危险工位或设备隔离带，根据物理环境标定报警边界。',
        },
        {
          no: '切入点 02',
          title: '接相机',
          body: '支持引入实训室或园区现有的标准 RTSP 监控摄像头，完成多路汇聚分析，验证异构视频源接入能力。',
        },
        {
          no: '切入点 03',
          title: '融入工程经验',
          body: '把现场常见的光照突变、树枝晃动、反光干扰等真实工况引入实训，带着学员调试置信度阈值与遮罩区域，掌握排除误报的工程方法。',
        },
      ],
    },

    complianceBoundary: {
      principles: [
        '视觉分析用于辅助决策与事件告警，不用于毫秒级生命安全控制；课堂与交付均不包含人脸身份识别。',
      ],
      applicable: [
        '单点位的目标检测、分类、计数与文字识别',
        '多路相机的 RTSP 汇聚与边缘推理',
        '门店客流、园区安全、仓储物流、养老看护等场景的事件告警',
        '用 AI 完成方案检索、BOM 选型与部署验证',
      ],
      notApplicable: [
        '不包含人脸身份识别与生物特征追踪',
        '不用于毫秒级生命安全制动控制',
        '模型训练、量化部署、源码级改造不在课程内，由 AI 辅助或专业团队承接',
        '不承诺特定场景下的识别准确率，受光照、距离、遮挡与场景复杂度影响',
        '不做 NVR 录像与长期存储方案',
      ],
    },
  },
  {
    id: 'm5',
    slug: 'm5',
    code: 'M5',
    title: '环境感知与数据采集',
    subtitle: '在温室、河道、库房布 LoRaWAN 传感网：节点、网关、看板、告警串成一条线。',
    oneLiner: '在温室、河道、库房布一张 LoRaWAN 传感网：节点 → 网关 → 看板 → 告警，端到端交付。',
    oneLinerEmphasis: 'LoRaWAN 传感网',
    realProblem:
      '面向连栋温室大棚、设施园艺、河道水质监测、城市内涝点与工业仓储等广域分散场景，偏远点位布线取电成本高，野外山地与河流断面上百米至数公里铺设线缆工程量巨大。现场多厂商传感器各自定义私有协议，二次开发与协议适配周期长；霜冻、水质恶化、土壤干旱等异常依赖人工定期巡检，故障发现晚且耗费人力；采集到的环境数据停留在云端大屏或手机 App，无法与既有灌溉、风机等执行机构联动，也无法对接第三方业务系统。',
    illustration: '/illustrations/m5.svg',
    heroImage: '/illustrations/m5-4g-soil-moisture.png',
    difficulty: '入门到进阶',
    duration: 'L1 约 3 小时 / L2 约 2 天',
    prerequisite: 'L1 不要求技术背景；L2 需具备基本系统与网络基础，会看网页后台与命令行即可',
    scenarios: [
      '智慧农业与设施园艺：土壤温湿度/EC监测、温室CO2浓度调控、精准水肥灌溉联动',
      '水质与生态环境监测：河道断面与养殖水体pH值监测、户外微型气象站',
      '智慧市政与城市内涝：立交桥与低洼积水监测、管网温湿度与压力状态监测',
      '工业仓储与厂房监控：恒温恒湿库房监测、工业除尘与废气排放环境参数监控',
      '野外无人值守监测：林区防火气象站、大面积农场多点位土壤墒情远程采集',
    ],
    painPoints: [
      '偏远点位取电与布线成本高',
      '传感器协议多且不兼容',
      '异常响应滞后与人工巡检耗时',
      '缺乏标准化自动化与第三方对接能力',
    ],
    techStack: [
      'SenseCraft Solution 方案门户',
      'solution-cli + AI Agent',
      'Wio Terminal（L1 体验档）',
      'SenseCAP S2103 / S2105（L2 主线）',
      'SenseCAP M2 LoRaWAN 网关',
      'LoRaWAN / MQTT',
      'Home Assistant（L2 看板）',
    ],
    coreHardware: [
      'Wio Terminal + 独立 Grove 温湿度 / 气压模块（L1）',
      'SenseCAP S2103 CO₂ 温湿度节点（L2）',
      'SenseCAP S2105 土壤三合一节点（L2）',
      'SenseCAP M2 LoRaWAN 网关（L2）',
      'reComputer RK3576-0864（L2 · HA 看板）',
    ],
    capabilities: [
      '说清要监测什么参数、多久报一次、数据给谁看',
      '判断 RS485 / 4G / LoRaWAN / Wi-Fi 四条链路各自适合什么点位',
      '把现场需求写成 AI 能用的需求卡，拿到方案与设备清单',
      '亲手搭一个模拟气象站，让温度、湿度、气压上屏',
      '把 LoRaWAN 节点接进网关，数据上看板并配阈值告警',
    ],
    audience: [
      'L1：农业园区 / 温室 / 果园 / 仓储 / 市政水务 / 园区运营的项目负责人与采购决策人',
      'L2：解决方案商、系统集成商的售前 / 实施 / 交付工程师',
      '职业院校与应用型本科相关专业师生',
    ],
    deliverables: [
      'AI 需求卡与 AI 产出核对记录',
      '选型 4 问：我的项目能不能做、还缺什么',
      '方案 + BOM + 成本量级（人已逐条核对）',
      '节点分配表、部署验证记录与复盘',
    ],
    cells: {
      L1: {
        title: '看懂环境监测，判断该不该做',
        subtitle: '看现成方案 + 提一次需求 + 亲手搭一个气象站',
        durationLabel: '约 3 小时',
        outcomes: [
          '说清传感器测什么、数据怎么到看板',
          '亲手让模拟气象站显示温度、湿度、气压',
          '给自己的项目做一次 go / no-go 初判',
        ],
      },
      L2: {
        title: '部署一张 LoRaWAN 传感器网络',
        subtitle: '节点 → 网关 → 看板 → 告警的端到端交付',
        durationLabel: '约 2 天',
        outcomes: [
          '完成节点入网、网关回传与数据解码',
          '把数据接出来做看板与多级告警',
          '给出频段与防护等级的选型结论',
        ],
      },
    },
    facts: [
      { label: '难度', value: '入门到进阶' },
      { label: '时长', value: 'L1 约 3 小时 / L2 约 2 天' },
      { label: '最短形态', value: '约 3 小时（体验课 · L1）' },
      { label: '排课形态', value: '2 档：体验 / 实战' },
      { label: '核心链路', value: '节点 → LoRaWAN 网关 → 平台 / HA 看板' },
    ],
    hardwareList: [
      {
        key: 'WIO',
        name: 'Wio Terminal（102991192）',
        note: 'L1 体验档 · 彩色屏 + Wi-Fi，气象站上屏',
      },
      {
        key: 'GROVE',
        name: '独立 Grove 温湿度 / 气压模块',
        note: 'L1 · I2C 接 Wio，营内不配 Beginner Kit 整板',
      },
      {
        key: 'S2103',
        name: 'SenseCAP S2103',
        note: 'L2 · 空气温湿度与 CO₂ 节点',
      },
      {
        key: 'S2105',
        name: 'SenseCAP S2105',
        note: 'L2 · 土壤水分 / EC / 温度三合一',
      },
      {
        key: 'GW',
        name: 'SenseCAP M2 LoRaWAN 网关',
        note: 'L2 · 节点汇聚与上行',
      },
      {
        key: 'EDGE',
        name: 'reComputer RK3576-0864',
        note: 'L2 · 本地 HA 看板与阈值告警',
      },
    ],
    hardwareIntro: {
      subtitle: '体验档一块屏就能看到读数；工业档要节点、网关与看板三段才成一条链路。',
      items: [
        {
          name: 'Wio Terminal + 独立 Grove 模块',
          note: 'L1 体验档：最快看到「测什么 → 数据上屏」',
          description:
            'Wio Terminal 自带 2.4 吋彩屏与 Wi-Fi，接上独立的温湿度、气压模块就能在本机显示读数。营内不配 Grove Beginner Kit 整板，只按官方图讲一句。',
          image: '/illustrations/m5-wio-terminal.png',
          imageAlt: 'Wio Terminal 与 Grove 传感器模块',
        },
        {
          name: 'SenseCAP S2103',
          note: 'L2 主线：空气温湿度与 CO₂',
          description:
            'LoRaWAN 无线节点，测空气温湿度与 CO₂，电池供电、免布线。课堂上作为「室内环境」那一类点位的主力节点。',
          image: '/illustrations/m5-s2103.png',
          imageAlt: 'SenseCAP S2103 环境节点',
        },
        {
          name: 'SenseCAP S2105',
          note: 'L2 主线：土壤水分 / EC / 温度',
          description:
            '土壤三合一节点，探针插入土层测水分、EC 与温度，IP 防护适合户外长期部署。对应「农业园区」那一类点位。',
          image: '/illustrations/m5-s2105.png',
          imageAlt: 'SenseCAP S2105 土壤节点',
        },
        {
          name: 'SenseCAP M2 网关',
          note: 'L2：把节点数据汇聚上行',
          description:
            'LoRaWAN 网关是区域中心：节点把数据发给它，它再上行到平台。课堂上看清「节点 → 网关 → 平台 → 看板」这条链。',
          image: '/illustrations/m5-m2-gateway.png',
          imageAlt: 'SenseCAP M2 LoRaWAN 网关',
        },
        {
          name: 'reComputer RK3576-0864',
          note: 'L2：本地 HA 看板与告警',
          description:
            '与 M1 共用同一台底座，跑 Home Assistant 做本地看板与阈值告警。数据留在内网，适合不希望上公网的客户。',
          image: '/illustrations/m4-recomputer-rk3576.png',
          imageAlt: 'reComputer RK3576-0864 边缘主机',
        },
      ],
      note: '另配 USB-C 数据线与 Grove 连接线；T1000-E 按课堂共用 1–2 台做工业节点演示。',
    },
    toolchain: {
      stages: [
        {
          name: 'Solution CLI + Agent',
          meta: '提需求 → 方案 → BOM → 频段与防护核对',
          steps: ['写清监测参数与点位', '让 AI 搜方案并出清单', '回方案门户核对频段与量程'],
          highlight: true,
        },
        {
          name: 'LoRaWAN 链路 + 看板',
          meta: '节点入网 → 网关 → 解码 → 看板 / 告警',
          steps: ['节点 OTAA 入网', '网关回传与解码', '接出数据做阈值告警'],
        },
      ],
      hinge: {
        title: '关键转折点 · 从「看到读数」到「能长期跑」',
        body: '读数上屏只是第一步。频段对不对、防护等级够不够、电池能撑多久、断网了数据还在不在——这些才是环境监测项目真正会翻车的地方。',
      },
      note: 'L1 走 Wi-Fi 上屏，不需要网关；L2 才进入 LoRaWAN 的节点、网关与平台。',
    },
    curriculum: {
      items: [
        {
          no: '01',
          title: '开场演示：气象站已经在报数',
          detail: '现场打开搭好的模拟气象站，Wio 屏与 HA 面板实时刷新，先看到「数据真的在动」',
          tool: 'Wio Terminal',
          coverage: { l1: 'full', l2: 'part' },
        },
        {
          no: '02',
          title: '环境感知能做什么',
          detail:
            '农业 / 仓储 / 市政 / 工业四类场景，传感器分类与「测什么 → 管什么」；T1000-E 现场演示',
          tool: 'T1000-E',
          coverage: { l1: 'full', l2: 'part' },
        },
        {
          no: '03',
          title: '现成方案浏览',
          detail: '方案门户走读四个方案：气象站、农业环境监测、室内外定位、震动检测',
          tool: '方案门户',
          coverage: { l1: 'full', l2: 'full' },
        },
        {
          no: '04',
          title: 'AI 现场选型：每组写需求卡',
          detail: '每组一张需求卡，按「AI 说法 → 官方页面写法 → 结论 → 证据 URL」逐条验真',
          tool: 'solution-cli + Agent',
          coverage: { l1: 'full', l2: 'full' },
        },
        {
          no: '05',
          title: '设备与链路：四条路怎么选',
          detail: 'RS485 / 4G / LoRaWAN / Wi-Fi 四条链路对比，各自适合什么点位、数据去哪',
          tool: '—',
          coverage: { l1: 'full', l2: 'full' },
        },
        {
          no: '06',
          title: '亲手体验：搭一个模拟气象站',
          detail: '取独立模块 → 断电接线 → 同伴互查 → 上电上屏 → 制造变化看读数',
          tool: 'Wio + Grove',
          coverage: { l1: 'full', l2: 'part' },
        },
        {
          no: '07',
          title: '总结答疑与带走',
          detail: '每人完成选型 4 问初判，项目分享，扫码带走学员手册，预告 L2',
          tool: '—',
          coverage: { l1: 'full', l2: 'none' },
        },
        {
          no: '08',
          title: '工具链认知与设备清点',
          detail: 'solution-cli 安装与环境；逐一认识 S2103 / S2105 / M2 网关，建立设备角色表',
          tool: 'install / status / doctor',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '09',
          title: '需求工程',
          detail:
            '监测场景、点位、工况、约束、验收；四问：测什么参数、多久报一次、供电联网条件、数据给谁看',
          tool: 'DISCOVERY / CONSULT',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '10',
          title: '方案探索与诊断',
          detail: '搜农业环境监测 / 气象 / 定位 / 震动四类方案，看户外、偏远、断网工况下的可行性',
          tool: 'hub search --json',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '11',
          title: 'BOM 选型与防呆',
          detail: '节点与网关选型、频段匹配、防护等级、成本量级；S2100 只作官网图认知',
          tool: 'product query / accessories',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '12',
          title: '部署与验证：节点入网到看板',
          detail: '节点 OTAA 入网 → 网关回传 → 云端解码出数 → 再把数据接出来',
          tool: 'sensecraft-engine deploy / status / logs',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '13',
          title: '参数热改与多级告警',
          detail: '上报间隔与阈值热改；阈值 / 趋势突变 / 设备离线 / 电量低四级告警与通知渠道',
          tool: '设备管理 API',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '14',
          title: '项目迁移与复盘',
          detail: '把自己的点位从需求做到验证，提交节点分配表与复盘',
          tool: '—',
          coverage: { l1: 'none', l2: 'part' },
        },
      ],
      callout:
        'L1 的目标是「看懂并敢判断」：知道测什么、怎么传、数据去哪，亲手让读数上屏。L2 的目标是「能交付」：把节点接进网关、把数据接出看板、把告警配到能用。',
    },
    formats: {
      items: [
        {
          id: 'l1',
          name: '体验课 · L1',
          meta: '约 3 小时 · 半天',
          shortName: '体验',
          shortMeta: '约3h',
        },
        {
          id: 'l2',
          name: '实战课 · L2',
          meta: '约 2 天 · 12–16h',
          shortName: '实战',
          shortMeta: '约2天',
        },
      ],
      tiers: [
        {
          title: 'L1 体验与决策',
          finalProject: { label: '不含结课交付物', included: false },
          summary: '约 3 小时 · 7 个环节 · 看方案、提需求、亲手搭一个气象站',
          rows: [
            {
              title: '环节 1–3 · 约 55 min',
              meta: '演示 + 认知 + 看方案',
              body: '气象站报数 → 四类场景与传感器 → 四个现成方案',
            },
            {
              title: '环节 4–5 · 约 45 min',
              meta: '提需求 + 四条链路',
              body: '每组写需求卡让 AI 出方案 → RS485 / 4G / LoRaWAN / Wi-Fi 怎么选',
            },
            {
              title: '环节 6–7 · 约 70 min',
              meta: '亲手搭 + 4 问初判',
              body: '接线、上电、上屏、制造变化 → 我的项目选型 4 问 → 总结答疑',
            },
          ],
          footnote: '产出 AI 需求卡与核对记录、亲手搭出的模拟气象站、每人一份选型 4 问初判。',
        },
        {
          title: 'L2 实战与交付',
          finalProject: { label: '含结课交付物', included: true },
          summary: '约 2 天 · 节点 → 网关 → 看板 → 告警的端到端交付',
          rows: [
            {
              title: 'Day 1 · 6–8h',
              meta: '模块 0–3',
              body: '工具链与设备清点 → 需求工程 → 方案探索 → BOM 选型与频段核对',
            },
            {
              title: 'Day 2 · 6–8h',
              meta: '模块 4–6',
              body: '节点入网与解码出数 → 数据接出与看板 → 多级告警 → 项目收尾与复盘',
            },
          ],
          footnote:
            '交付：节点分配表、方案与 BOM、部署验证记录、告警配置、复盘。不含声音 / 噪声、烟感、视频录像。',
        },
      ],
      note: 'L1 一块屏就能上；L2 才需要节点、网关与看板三段。',
    },
    deliverablesIntro:
      'L1 带走 AI 需求卡与选型 4 问初判；L2 交付节点分配表、部署验证记录与告警配置，并提交复盘。',
    deliverableCards: [
      {
        title: 'AI 需求卡与产出核对记录',
        body: '写清监测参数、点位、上报周期、供电联网条件与验收标准；AI 给的方案逐条回方案门户核对。',
      },
      {
        title: '方案与 BOM 选型表',
        body: '含节点型号、网关、频段、防护等级与配件，标注量程精度与成本量级。',
      },
      {
        title: '节点分配表与部署验证记录',
        body: '每个节点的位置、测量项、上报间隔、入网状态与解码结果，以及 verify 与排障过程。',
      },
      {
        title: '告警配置与复盘',
        body: '阈值 / 趋势突变 / 离线 / 低电量四类告警的配置，以及哪些结论 AI 给对了、哪些必须人改。',
      },
    ],
    teacherNotes: {
      heading: '把分散在田间和管网的传感器稳稳接进看板',
      emphasis: '稳稳接进看板',
      intro:
        'M5 针对农业、水务与市政管网等无公网布线条件的严苛场景，带着学员做工业变送器接线、4G / LoRaWAN 双路线选型评估以及云端私有化数据看板的搭建。课程提供完整的寄存器映射表与标准化接线图，讲师可以结合实训现场的具体工况灵活组织教学。',
      openings: [
        {
          no: '切入点 01',
          title: '结合现场工况',
          body: '模块 09 的多级告警规则完全开放。讲师可结合大棚霜冻预警、仓库温湿度恒定或水质监测等课题，设定符合真实环境标准的阈值。',
        },
        {
          no: '切入点 02',
          title: '接传感器',
          body: '在模块 06 之后，学员可尝试接入自有工业 RS485 传感器，演练通过寄存器手册完成新设备点位适配与数据解析。',
        },
        {
          no: '切入点 03',
          title: '融入工程经验',
          body: '讲师把野外防雷防水、供电功耗平衡以及长期通信心跳保障等施工经验带进课堂，能让学员掌握野外环境下保障设备稳定运行的工程技能。',
        },
      ],
    },

    complianceBoundary: {
      principles: [
        '环境数据用于监测与告警辅助，不用于生命安全控制；涉及烟感、消防的场景不属于本课程范围。',
      ],
      applicable: [
        '空气温湿度、CO₂、土壤水分 / EC / 温度等环境参数采集',
        'LoRaWAN 节点入网、网关回传与云端解码',
        '数据接出到看板、阈值与离线告警',
        '农业园区、温室、仓储、市政水务、园区运营等场景',
      ],
      notApplicable: [
        '不包含声音 / 噪声检测',
        '不包含烟感 / 烟雾报警与消防合规相关设计',
        '不包含视频录像与视觉识别',
        '不做传感器校准实验室级标定，读数按出厂量程使用',
        '本地 ChirpStack / 自建看板属进阶延伸，不是必做交付',
        '不承诺在无信号、极端温湿度或强电磁环境下的稳定通信',
        'LoRaWAN 频段（AS923 / EU868 / US915）是采购决策，不可配置互换',
        '采样周期通常 1–60 分钟，属低频物联，不适合毫秒级实时反馈控制',
        'Open API 深度集成、模型训练与源码级改造不在课程内',
        'Wio Terminal 套件是体验与评估载体，工业部署需 S210x 节点加网关链路',
      ],
    },
  },
  {
    id: 'm6',
    slug: 'm6',
    code: 'M6',
    title: '机器人控制与具身智能',
    subtitle: '在桌面机械臂上，从网页直控、主从遥操到手拖示教，最后让 AI 替你看、替你护着去抓取。',
    oneLiner:
      '不教机器人学：先判该用哪一档机械臂，再亲手用三种方式让它动起来，最后让 AI 替你看、替你护着去抓取。',
    oneLinerEmphasis: '让 AI 替你看、替你护着去抓取',
    realProblem:
      '面向农产品外观分拣、轻量自动化产线辅助上下料、展厅展位迎宾演示与辅助作业工位等场景，传统机械臂教学多从运动学推导与电机控制讲起，应用侧人员上手周期长。大语言模型多局限于文本生成，缺乏接入物理执行机构的标准路径；从零搭建分拣与搬运演示需联调视觉识别、运动规划与抓取时序，多系统集成难度大；新手操作带动力机械臂，存在碰撞、误入工作空间等物理安全风险。',
    illustration: '/illustrations/m6.png',
    heroImage: '/illustrations/m6-rebot-devarm-b601.png',
    difficulty: '入门到进阶',
    duration: 'L1 约 110 分钟 / L2 核心 195 分钟 + 选做 40 分钟',
    prerequisite:
      'L1 不要求技术背景，但必须全程遵守安全红线；L2 须课前按环境准备指南装好 Python、uv、rebot-companion 与 TRAE，现场每个通电站点有人守断电开关',
    scenarios: [
      '农产品与工业件外观分拣：合格品、瑕疵品与疑似品分类抓取',
      '轻量自动化产线辅助：物料移载、工件推送、按序码放',
      '展厅展位与教学演示：语音/视觉交互迎宾、命名点位巡游演示',
      '辅助作业与自动化工位：定时定点巡检摆拍、轻量协作抓取',
      '实训与教研：主从示教采集、模仿学习推理的动手入口',
    ],
    painPoints: [
      '底层控制与算法门槛高',
      '自然语言到物理执行断层',
      '视觉与执行协同调试复杂',
      '现场运行安全风险',
    ],
    techStack: [
      'SenseCraft Solution 方案（rebot_agent_arm）',
      'solution-cli + AI Agent',
      'armd 网页驾驶舱',
      'SenseCraft Robotics（主从遥操与云端训练）',
      '3D 沙盒 reBot Cyclops',
      'rebot-mcp 工具链（TRAE 客户端）',
    ],
    coreHardware: [
      'reBot Arm B601-DM（6 关节 + 力控夹爪，进阶档）',
      'reCamera 2002 8GB + B4 CAN 底板 + 天线（装在夹爪上）',
      'SO-ARM101 主从臂套装（入门档）',
      '24V 成品电源、6 寸 G 字夹 ×2 与独立开关排插',
      '第 2 个 USB 相机（双视角采数）与 3D 打印相机支架',
    ],
    capabilities: [
      '说清入门档与进阶档各能做什么、不能做什么',
      '用三种方式让机械臂动起来：网页直控、主从遥操、手拖示教',
      '把 reCamera 装到夹爪上，开启端侧检测并读懂检测框与 ArUco 位姿',
      '经 MCP 让 AI 控臂，同时知道哪些动作必须人盯着',
      '判断自己的工位该买哪一档，以及安全底线在哪',
    ],
    audience: [
      'L1：想知道机械臂能替自己干什么、该买哪一档的创客、教师、方案商与企业决策者',
      'L2：要把机械臂落到具体工位的方案商、工程师与进阶创客',
      '准备开这门课的导师',
    ],
    deliverables: [
      '安全红线卡与三种控制方式对比表',
      '沙盒通关记录与项目 1 页设想',
      '需求工作单与工位接入验证记录',
      '采数自检表与复盘一页',
    ],
    cells: {
      L1: {
        title: '让一台机械臂替你干活',
        subtitle: '先判该用哪一档，再亲手让它动起来',
        durationLabel: '约 110 分钟',
        outcomes: [
          '三种控制方式各上手一次：驾驶舱直控、主从遥操、重力补偿手拖',
          '填出两档怎么选，并按上手体验改判开场选的档位',
          '复述安全红线：断电开关在哪、首跑限速 0.3、哪台臂没有急停',
        ],
      },
      L2: {
        title: '把机械臂落到具体工位',
        subtitle: '端侧视觉、示教采数与 AI 控臂，落到具体工位',
        durationLabel: '核心 195 分钟 + 选做 40 分钟',
        outcomes: [
          '开启端侧检测，读懂检测框与 ArUco 位姿',
          '采 15–20 条示教，发起云端训练并加载预训模型推理',
          '让 AI 体检部署、设禁入区读回，再完成一次识别与抓放',
        ],
      },
    },
    facts: [
      { label: '难度', value: '入门到进阶' },
      { label: '时长', value: 'L1 约 110 分钟 / L2 核心 195 分钟 + 选做 40 分钟' },
      { label: '最短形态', value: '约 90 分钟（体验课 · L1 压缩版）' },
      { label: '排课形态', value: '2 档：体验 / 实战' },
      {
        label: '核心工具链',
        value: 'armd / SenseCraft Robotics / rebot-mcp / 3D 沙盒',
      },
    ],
    hardwareList: [
      {
        key: 'ARM',
        name: 'reBot Arm B601-DM',
        note: '进阶档 · 6 关节 + 力控夹爪；套件不含电源与固定夹',
      },
      {
        key: 'CAM',
        name: 'reCamera 2002 8GB + B4 CAN 底板 + 天线',
        note: '装在夹爪上 · 板上跑 armd 与视觉检测；标准版 2002 无无线，下单确认整机带无线与 B4、天线',
      },
      {
        key: 'SO',
        name: 'SO-ARM101 主从臂套装',
        note: '入门档 · 5 关节 + 夹爪，主从遥操与示教采集；套装只带 1 个 USB 相机',
      },
      {
        key: 'PWR',
        name: '24V 成品电源 + 独立开关排插',
        note: '软件急停不能替代物理断电',
      },
      { key: 'CLAMP', name: '6 寸 G 字夹 ×2', note: '把底座夹牢在桌面' },
      {
        key: 'CAM2',
        name: '第 2 个 USB 相机（32×32 mm）',
        note: '双视角采数必备 · 官方训练指南要求双相机',
      },
      {
        key: 'MOUNT',
        name: '3D 打印相机支架（官方 v5）',
        note: '眼在手上 · 套件装配第 1 步就是打印它',
      },
      { key: 'PROP', name: '教具 + 5 cm ArUco 标记', note: '抓取对象与标定基准' },
    ],
    hardwareIntro: {
      subtitle:
        '两档机械臂硬件 + 一块装在夹爪上的相机，构成「看得见、抓得着」的最小可交付组合。这里的入门档 / 进阶档指硬件，与上面的 L1 / L2 课程档位是两回事。',
      items: [
        {
          name: 'reBot Arm B601-DM',
          note: '进阶档：手拖示教、网页直控、经 MCP 让 AI 控臂',
          description:
            '6 关节 + 力控平行夹爪，支持重力补偿手拖与命名点位。碰撞守卫默认关闭、阈值未在真机标定；租约看门狗 2.5 s，软件急停依赖网络与进程，课上必须有人守在断电开关旁。',
          image: '/illustrations/m6-rebot-devarm-b601.png',
          imageAlt: 'reBot Arm B601-DM 机械臂',
        },
        {
          name: 'SO-ARM101 主从臂套装',
          note: '入门档：主从遥操与示教采集',
          description:
            '5 关节 + 1 夹爪的总线舵机方案，主臂动、从臂跟。无重力补偿、无机械零位校验、无物理急停——安全条款按这一档写。',
          image: '/illustrations/m6-so-arm101.png',
          imageAlt: 'SO-ARM101 主从机械臂',
        },
        {
          name: 'reCamera 2002 装在夹爪上',
          note: '眼在手上：检测从「看见」变成「抓走」',
          description:
            '同一块 reCamera，在 M4 里看场景，在 M6 里装到夹爪上，板上跑 armd 与视觉检测。YOLO 权重不随安装包来，设备无模型时只剩 ArUco 可用。',
          image: '/illustrations/m4-recamera-2002w.png',
          imageAlt: 'reCamera 2002 视觉相机',
        },
      ],
      note: '另配 24V 成品电源（官方建议 24V 14.6A）、6 寸 G 字夹 ×2、独立开关排插、第 2 个 USB 相机、纸杯 / 积木 / 料盒与 A4 打印的 5 cm ArUco 标记。B601-DM 与 reCamera 是两件独立商品，不按「一套机器人」下单。',
    },
    toolchain: {
      stages: [
        {
          name: '驾驶舱 + 遥操',
          meta: '网页直控 · 主从遥操 · 手拖示教',
          steps: ['连上驾驶舱认点位', '主从遥操走一遍', '重力补偿手拖存 3 个命名点位'],
          highlight: true,
        },
        {
          name: '视觉 + MCP 控臂',
          meta: '端侧检测 · AI 调工具控臂',
          steps: [
            '相机装到夹爪上（眼在手上）',
            '开启检测读懂框与 ArUco 位姿',
            '经 MCP 让 AI 体检、设禁入区再抓放',
          ],
        },
      ],
      hinge: {
        title: '关键转折点 · 从「它能动」到「它敢让它动」',
        body: '机械臂动起来很容易，难的是知道什么动作可以让 AI 发起、什么必须人按下去。碰撞守卫默认关闭、没有物理急停的那一档，边界写不清就会出事。',
      },
      note: '安装与部署都在课前完成，课堂不留安装时间；断网时沙盒与大模型演示走录屏兜底。',
    },
    curriculum: {
      items: [
        {
          no: '01',
          title: '安全红线 + 先判一档',
          detail:
            '断电开关、首跑限速 0.3、哪台臂没有急停；看 1 分钟语音抓取案例，写下今天想让它干什么',
          tool: '—',
          coverage: { l1: 'full', l2: 'part' },
        },
        {
          no: '02',
          title: '机械臂在干什么：案例 + 沙盒 + AI 出方案',
          detail:
            '沙盒通关 level1_coffee 与 level6_so101，记 5 轴 / 6 轴一句差别；看讲师向 AI 提纸杯分拣工位，对照方案与护栏',
          tool: '3D 沙盒 + solution-cli',
          coverage: { l1: 'full', l2: 'none' },
        },
        {
          no: '03',
          title: '网页驾驶舱直控',
          detail:
            '关节滑块 → 笛卡尔 XYZ / RPY → 虚拟摇杆；沙盒模式跑通 PASS 后走「部署到真机」向导四步，首跑 ≤ 0.30×',
          tool: 'B601-DM + armd',
          coverage: { l1: 'full', l2: 'part' },
        },
        {
          no: '04',
          title: '主从臂遥操',
          detail: '端口绑定、标定确认，手操主臂让从臂抓放积木 ≥ 1 次',
          tool: 'SO-ARM101 + SenseCraft Robotics',
          coverage: { l1: 'full', l2: 'part' },
        },
        {
          no: '05',
          title: '重力补偿手拖 + 点位巡游',
          detail: '拖到 3 个位置存为命名点位，在 Poses 抽屉以 speed_scale ≤ 0.3 逐个巡游',
          tool: 'B601-DM + armd',
          coverage: { l1: 'full', l2: 'part' },
        },
        {
          no: '06',
          title: '收束：两档怎么选 + 改判',
          detail: '填三种控制方式对比表与两档选型表，回到开场改判并写原因',
          tool: '—',
          coverage: { l1: 'full', l2: 'none' },
        },
        {
          no: '07',
          title: 'L2 · 视觉抓取',
          detail:
            '开启端侧检测叠加，读懂检测框与 ArUco 位姿；点框抓取与 CONFIG 分拣待真机走查后再定是否进判据',
          tool: 'reCamera + rebot-vision',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '08',
          title: 'L2 · 主从臂采集与训练',
          detail:
            '标定 + 采 15–20 条示教 + 发起云端训练 + 加载预训模型推理；双视角采数按自检表核对',
          tool: 'SO-ARM101 + 双相机',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '09',
          title: 'L2 · 用 AI 体检部署、配护栏、再控臂',
          detail:
            '手机关扭矩放手让 AI 体检（get_state / describe_safety），设 1 个禁入区并读回，再自然语言完成一次识别与抓放，判读返回值',
          tool: 'rebot-mcp + TRAE',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '10',
          title: 'L2 · 复盘与互评',
          detail: '每组 2 分钟讲最大的 1 个坑，回答「AI 做的，你怎么验证」',
          tool: '—',
          coverage: { l1: 'none', l2: 'full' },
        },
        {
          no: '11',
          title: 'L2 · 从仿真到真机（选做）',
          detail: '沙盒 / MuJoCo 备策略 + 预检 + 真机迁移；不计入必做判据',
          tool: 'rebot-sim（讲师机）',
          coverage: { l1: 'none', l2: 'part' },
        },
      ],
      callout:
        '点框抓取、轨迹回放、手眼标定官方只在仿真验证，真机走查通过前不进必做判据；YOLO 权重不随安装包来，无模型时只剩 ArUco。站上不写价格与开课时间。',
    },
    formats: {
      items: [
        {
          id: 'l1',
          name: '体验课 · L1',
          meta: '约 110 分钟（压缩版 90 分钟）',
          shortName: '体验',
          shortMeta: '约110min',
        },
        {
          id: 'l2',
          name: '实战课 · L2',
          meta: '核心 195 分钟 + 选做 40 分钟',
          shortName: '实战',
          shortMeta: '约195min',
        },
      ],
      tiers: [
        {
          title: 'L1 体验与决策',
          finalProject: { label: '不含结课交付物', included: false },
          summary: '约 110 分钟 · 6 个环节（0–5）· 讲师开口 ≤ 20 min',
          rows: [
            {
              title: '环节 0–1 · 约 30 min',
              meta: '安全红线 + 沙盒与 AI 出方案',
              body: '断电开关与先判一档 → 案例 + 沙盒两关 + 讲师向 AI 提需求',
            },
            {
              title: '环节 2–4 · 70 min 轮换',
              meta: '三站点各上手一次',
              body: '驾驶舱直控 → 主从遥操 → 重力补偿手拖 + 命名点位巡游',
            },
            {
              title: '环节 5 · 约 10 min',
              meta: '两档怎么选 + 改判',
              body: '对比表与选型表填完，回到开场改判并写原因',
            },
          ],
          footnote: '产出安全红线卡、三种控制方式对比表、沙盒通关记录与项目 1 页设想。',
        },
        {
          title: 'L2 实战与交付',
          finalProject: { label: '含结课交付物', included: true },
          summary: '核心 195 分钟 + 选做 40 分钟 · 6 组 · 讲师开口 ≤ 30 min',
          rows: [
            {
              title: '模块 1 · 50 min',
              meta: '视觉抓取',
              body: '开启端侧检测叠加，读懂检测框与 ArUco 位姿',
            },
            {
              title: '模块 2 · 65 min',
              meta: '采集与训练',
              body: '双视角采 15–20 条示教 → 发起云端训练 → 加载预训模型推理',
            },
            {
              title: '模块 3 · 45 min',
              meta: 'AI 控臂',
              body: 'AI 体检部署 → 设禁入区并读回 → 自然语言识别与抓放，判读返回值',
            },
            {
              title: '模块 4 · 15 min + 4A 选做 40 min',
              meta: '复盘 / 仿真到真机',
              body: '三种指导方式的边界与「AI 做的，你怎么验证」；4A 不计入必做',
            },
          ],
          footnote:
            '交付：需求工作单、工位接入验证记录、采数自检表、复盘一页。每 2–4 人一组，L2 按 6 组规划。',
        },
      ],
      note: 'L1 一场不超过 12 人；只配 1 套 B601-DM 时直控与手拖同机串行轮换。安装与部署课前完成，课堂不留安装时间。',
    },
    deliverablesIntro:
      'L1 带走安全红线卡、三种控制方式对比表与项目 1 页设想；L2 交付需求工作单、工位接入验证记录、采数自检表与复盘。',
    deliverableCards: [
      {
        title: '安全红线卡与三种控制方式对比表',
        body: '断电开关位置、夹持范围、人的站位；网页直控 / 主从遥操 / 手拖示教各自适合什么场景。',
      },
      {
        title: '需求工作单与工位接入验证记录',
        body: '工位尺寸、抓取对象、节拍要求与验收标准；夹持方式、命名点位与接入验证结果。',
      },
      {
        title: '采数自检表',
        body: '双视角位置、光照、轨迹完整性与失败样本记录，供后续训练或复盘使用。',
      },
      {
        title: '复盘一页',
        body: '哪些动作 AI 可以发起、哪些必须人按下去，以及这次工位接入踩到的坑。',
      },
    ],
    teacherNotes: {
      heading: '把安全边界与验证判据，落实到机械臂的每次抓取',
      emphasis: '落实到机械臂的每次抓取',
      intro:
        'M6 学员不写代码：课程用 SenseCraft Solution 的现成方案 rebot_agent_arm，从三种控制方式上手，到端侧检测、示教采数与经 MCP 让 AI 控臂。讲师开口上限 L1 20 min、L2 30 min，配套安全告知书、课前预演检查与录屏兜底。',
      openings: [
        {
          no: '切入点 01',
          title: '结合现场工况',
          body: '把沙盒与课堂的纸杯分拣工位换成自己的对象：纸杯、积木、料盒尺寸统一，抓取参数才不漂移；引导学员按材质与姿态改判档位。',
        },
        {
          no: '切入点 02',
          title: '守住真机资格',
          body: '上真机前先在自己电脑的沙盒模式跑通 PASS，再走「部署到真机」向导四步；首跑限速 0.3，每个通电站点有人守断电开关。',
        },
        {
          no: '切入点 03',
          title: '把验证留在课上',
          body: 'L2 模块 3 让学员判读 describe_safety 与 detect 的返回值，回答「AI 做的，你怎么验证」；课后还原禁入区与点位。',
        },
      ],
    },

    complianceBoundary: {
      principles: [
        '安全条款按能力最弱的入门档写：无重力补偿、无机械零位校验、无物理急停，因此每个通电站点旁必须有人守着断电开关。',
        '两条臂都靠断电来停：屏幕急停是软件急停，依赖网络与进程；断电时不在停车位的臂可能失力下坠。',
        '首跑任何新动作限速 speed_scale ≤ 0.3；先沙盒模式跑通 PASS，再走部署到真机向导四步。',
      ],
      applicable: [
        '桌面级机械臂的遥操、示教采集与网页直控',
        '夹爪上的端侧视觉检测与抓取触发',
        '经 MCP 让 AI 发起受限动作',
        '创客、教师、方案商的选型判断与工位预演',
      ],
      notApplicable: [
        '点框抓取、轨迹回放、手眼标定官方只在仿真验证，课堂不承诺真机跑通',
        '碰撞守卫默认关闭且阈值未在真机标定，不承诺碰撞保护',
        'YOLO 权重不随安装包来；设备无模型时只剩 ArUco 可用',
        '云端训练不承诺现场收敛；大模型与沙盒都要联网，断网走录屏',
        '相机热点与外网不可兼得；同一网络内任何人都能控臂（API 无鉴权），须用课堂专用 SSID',
        '不替代工业机器人所需的安全围栏、光栅与急停回路',
        '不承诺在有人进入工作半径时的自动停机',
        '本地 LeRobot 录制与策略路径不作兜底；兜底只有预训模型与录屏',
      ],
    },
  },
];

export const levels: LevelId[] = ['L1', 'L2'];

export const levelMeta: Record<LevelId, { label: string; description: string }> = {
  L1: { label: 'L1 · 体验与决策', description: '半天看懂方案，判断该不该做、要配什么' },
  L2: { label: 'L2 · 实战与交付', description: '亲手部署一套能交付给客户的系统' },
};
