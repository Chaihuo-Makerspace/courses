import type { Locale } from './types';

type TranslationDict = Record<string, string>;

const zh: TranslationDict = {
  // Site
  'site.name': '柴火创客学园',
  'site.description': '柴火创客学园 · 从第一次点亮 LED，到独立交付智能系统',
  'site.skipLink': '跳到主要内容',

  // Nav
  'nav.home': '首页',
  'nav.courses': '学习体系',
  'nav.contact': '合作咨询',
  'nav.about': '关于学园',
  'nav.chaihuo': '柴火创客空间',
  'nav.toggle': '打开或关闭导航菜单',
  'nav.brand': '柴火',
  'nav.homeAria': '柴火创客学园首页',
  // Footer
  'footer.tagline':
    '柴火创客学园把真实硬件、场景项目和交付经验整理成 M0–M6 学习体系，帮助学习者从动手基础走向可交付系统。',
  'nav.pioneerBase': '先锋官 · 基地',
  'nav.ecosystem': '柴火生态',
  'nav.mcv': '柴火基地车',
  'chip.tabsAria': '在先锋官计划与基地计划之间切换',
  'footer.contact': '联系我们',
  'footer.nav': '站内导航',
  'footer.social': '关注我们',
  'footer.social.wechat': '微信公众号',
  'footer.social.xiaohongshu': '小红书',
  'footer.copyright': '© {year} Chaihuo Maker Academy. All rights reserved.',
  'footer.ecosystem': '柴火生态',
  'footer.ecosystemMap': '创客生态分布图',
  'footer.pioneer': '先锋官计划',
  'footer.base': '基地计划',
  'footer.seeed': 'Seeed Studio',
  'page.pioneer.title': '先锋官计划',
  'page.pioneer.description':
    '先锋官是柴火招募的点火人：先学会柴火的课，再在自己的城市开课、推广，把创客教育的火点到更多地方。柴火提供套件、逐课时讲义和认证。',
  'page.base.title': '基地计划',
  'page.base.description':
    '基地是柴火认证的本地授课点：柴火提供教学套件、成套讲义和总部派单，基地在本地常态开课，并为先锋官提供授课场地。',

  // Home Hero
  'home.hero.title': '七门智能硬件课，\n套件、教案、讲师一次配齐',
  'home.hero.description':
    'M0 到 M6，每门课都配真实硬件、逐课时教案和验收标准。学校拿去开课，集成商拿去练交付团队。M0 零基础可进，其余六门按方向独立选学。',

  // Courses
  'courses.title': '学习体系',
  'courses.description':
    '七个模块（M0–M6）。M1–M6 分 L1 体验与决策、L2 实战与交付两档：L1 半天看懂该不该做，L2 一到三天亲手交付一套系统。每行是一个模块，每列是一档；格子内部是这一档的课名、时长和一句话内容，点任意一格看这门课的详情。M0 按硬件平台分三条路线，M3 仅海外交付。',

  // Course detail
  'course.complianceBoundary': '能力边界与合规约束',
  'course.compliance.applicable': '适用范围',
  'course.compliance.notApplicable': '不适用范围',

  // About
  'about.title': '关于学园',
  'about.hero.title': '柴火创客学园',
  'about.hero.description':
    '我们培养人掌握新技术整合能力，让团队自己能把解决方案部署落地。课程面向院校、集成商和企业。',

  // Contact
  'contact.title': '合作咨询',
  'contact.hero.title': '三类机构，四种合作形态',
  'contact.hero.description':
    '根据开课人数、目标模块与配套硬件核算预算，不设单一标价。发邮件说明机构类型与预期排期，教研团队在 3 个工作日内答复具体方案与清单。',

  // 404
  '404.title': '页面未找到',
  '404.heading': '404',
  '404.message': '页面未找到',
  '404.submessage': '您访问的页面不存在或已被移动',
  '404.backHome': '返回首页',

  // Language switcher
  'lang.switcher': '切换语言',

  // Footer
  'footer.since': 'since 2011',
  'cta.contact': '合作咨询',
  'cta.courses': '查看学习体系',
  'cta.about': '关于学园',
  'course.direction': '所属方向',
  'course.nav.aria': '本页目录',
  'course.moduleNav.aria': '课程模块导航',
  'course.nav.levels': '两档：体验与交付',
  'course.nav.outcomes': '学完能做什么',
  'course.nav.equipment': '设备',
  'course.nav.syllabus': '大纲与排课',
  'course.nav.deliverables': '交付物',
  'course.nav.teachers': '写给老师',
  'course.nav.boundary': '能力边界',
  'course.nav.projects': '项目',
  'course.projectsTitle': '学完能复现的开源项目',
  'course.projectsSubtitle':
    '这些项目用的硬件和方法与课上是同一套；上课积累的经验也会回写到这些项目里。',
  'course.prerequisite': '学员基础',
  'course.equipmentTitle': '设备与工具链',
  'course.hardwareDetails': '{n} 件设备的图文清单',
  'course.kitsDetails': '{n} 套子套件与备料池',
  'course.syllabusTitle': '大纲与排课',
  'course.syllabusSubtitle': '共 {n} 个教学模块。先看有哪几种排课形态，完整大纲在下面展开。',
  'course.syllabusDetails': '展开 {n} 个教学模块的完整大纲与各形态日程',
  'course.sampleLesson': '其中一节',
  'course.fieldTitle': '真实课堂，真实作品',
  'contact.mailCta': '发邮件联系',
};

const en: TranslationDict = {
  'site.name': 'Chaihuo Maker Academy',
  'site.description':
    'Chaihuo Maker Academy · From lighting your first LED to delivering intelligent systems independently',
  'site.skipLink': 'Skip to main content',

  'nav.home': 'Home',
  'nav.courses': 'Courses',
  'nav.contact': 'Partnership',
  'nav.about': 'About',
  'nav.chaihuo': 'Chaihuo Makerspace',
  'nav.toggle': 'Toggle navigation menu',
  'nav.brand': 'Chaihuo',
  'nav.homeAria': 'Chaihuo Maker Academy Home',
  'nav.pioneerBase': 'Pioneer · Base',
  'nav.ecosystem': 'Chaihuo Ecosystem',
  'nav.mcv': 'Chaihuo Mobile Base Vehicle',
  'chip.tabsAria': 'Switch between the Pioneer and Base programs',

  'footer.tagline':
    'Chaihuo Maker Academy organizes real hardware, practical projects, and delivery experience into the M0–M6 learning system, helping learners progress from hands-on fundamentals to deliverable systems.',
  'footer.contact': 'Contact Us',
  'footer.nav': 'Site Navigation',
  'footer.social': 'Follow Us',
  'footer.social.wechat': 'WeChat',
  'footer.social.xiaohongshu': 'Xiaohongshu',
  'footer.copyright': '© {year} Chaihuo Maker Academy. All rights reserved.',
  'footer.ecosystem': 'Chaihuo Ecosystem',
  'footer.ecosystemMap': 'Maker Ecosystem Map',
  'footer.pioneer': 'Pioneer Program',
  'footer.base': 'Base Program',
  'footer.seeed': 'Seeed Studio',
  'page.pioneer.title': 'Pioneer Program',
  'page.pioneer.description':
    'Pioneers are the Igniters Chaihuo recruits: learn the courses first, then teach and promote them in your own city, carrying the maker-education flame to more places. Chaihuo provides kits, lesson-by-lesson notes and certification.',
  'page.base.title': 'Base Program',
  'page.base.description':
    'Bases are Chaihuo-certified local teaching sites: Chaihuo provides teaching kits, full lesson packs and work dispatched from headquarters; the Base runs regular classes locally and gives Pioneers a place to teach.',

  'home.hero.title':
    'Seven smart-hardware courses,\neach with its kit, lesson plans and instructors',
  'home.hero.description':
    'From M0 to M6, every course comes with real hardware, lesson-by-lesson teaching plans and acceptance criteria. Schools use them to run classes; integrators use them to train delivery teams. M0 needs no prior experience, and the other six can be taken independently by track.',

  'courses.title': 'Learning System',
  'courses.description':
    'Seven modules (M0–M6). M1–M6 run in two tiers: L1 experience & judgement and L2 hands-on delivery — L1 spends half a day deciding whether to do it, L2 spends one to three days delivering a working system yourself. Each row is a module and each column a tier; a cell gives the course title, length and a one-line summary at that tier. Select any cell to open the course. M0 splits into three hardware-platform routes; M3 is delivered only outside mainland China.',

  'course.complianceBoundary': 'Scope Boundaries & Compliance',
  'course.compliance.applicable': 'In Scope',
  'course.compliance.notApplicable': 'Out of Scope',

  'about.title': 'About the Academy',
  'about.hero.title': 'Chaihuo Maker Academy',
  'about.hero.description':
    'We train people to integrate new technologies so teams can deploy solutions on their own. Courses for schools, integrators, and enterprises.',

  'contact.title': 'Partnership',
  'contact.hero.title': 'Three kinds of organisation, four ways to work together',
  'contact.hero.description':
    'Pricing depends on class format, module choice, and kit requirements, so there is no single list price. Email us what kind of organisation you are and which modules you plan to run; our team will reply with a detailed proposal within 3 working days.',

  '404.title': 'Page Not Found',
  '404.heading': '404',
  '404.message': 'Page Not Found',
  '404.submessage': 'The page you are looking for does not exist or has been moved',
  '404.backHome': 'Back to Home',

  'lang.switcher': 'Switch Language',

  // Footer
  'footer.since': 'since 2011',
  'cta.contact': 'Partnership Inquiry',
  'cta.courses': 'View Courses',
  'cta.about': 'About the Academy',
  'course.direction': 'Track',
  'course.nav.aria': 'On this page',
  'course.moduleNav.aria': 'Course modules',
  'course.nav.levels': 'Levels',
  'course.nav.outcomes': 'Outcomes',
  'course.nav.equipment': 'Hardware',
  'course.nav.syllabus': 'Syllabus',
  'course.nav.deliverables': 'Deliverables',
  'course.nav.teachers': 'For teachers',
  'course.nav.boundary': 'Boundaries',
  'course.nav.projects': 'Projects',
  'course.projectsTitle': 'Open-source projects you can reproduce',
  'course.projectsSubtitle':
    'These projects use the same hardware and methods as the course, and what we learn in class is fed back into them.',
  'course.prerequisite': 'Prerequisites',
  'course.equipmentTitle': 'Hardware and toolchain',
  'course.hardwareDetails': 'Illustrated list of {n} devices',
  'course.kitsDetails': 'The {n} sub-kits and the parts pool',
  'course.syllabusTitle': 'Syllabus and formats',
  'course.syllabusSubtitle':
    '{n} teaching units in total. The delivery formats come first; the full syllabus expands below.',
  'course.syllabusDetails': 'Show the full syllabus of {n} units and the schedule for each format',
  'course.sampleLesson': 'One of the lessons',
  'course.fieldTitle': 'Real classrooms, real projects',
  'contact.mailCta': 'Email us',
};

const ja: TranslationDict = {
  'site.name': '柴火創客学園',
  'site.description': '柴火創客学園 · 初めてのLED点灯から、インテリジェントシステムの独立納品まで',
  'site.skipLink': 'メインコンテンツへスキップ',

  'nav.home': 'ホーム',
  'nav.courses': '学習体系',
  'nav.contact': 'パートナーシップ',
  'nav.about': '学園概要',
  'nav.chaihuo': '柴火創客空間',
  'nav.toggle': 'ナビゲーションメニューを切り替え',
  'nav.brand': '柴火',
  'nav.homeAria': '柴火創客学園ホーム',
  'nav.pioneerBase': 'パイオニア · 拠点',
  'nav.ecosystem': '柴火エコシステム',
  'nav.mcv': '柴火基地車',
  'chip.tabsAria': 'パイオニア計画と拠点計画を切り替え',

  'footer.tagline':
    '柴火創客学園は、実際のハードウェア、現場プロジェクト、納品経験をM0〜M6の学習体系に整理し、学習者が実践的な基礎から納品可能なシステムへと進めるよう支援します。',
  'footer.contact': 'お問い合わせ',
  'footer.nav': 'サイトナビゲーション',
  'footer.social': 'フォローする',
  'footer.social.wechat': 'WeChat',
  'footer.social.xiaohongshu': '小紅書',
  'footer.copyright': '© {year} Chaihuo Maker Academy. All rights reserved.',
  'footer.ecosystem': '柴火エコシステム',
  'footer.ecosystemMap': 'メーカーエコシステムマップ',
  'footer.pioneer': 'パイオニア計画',
  'footer.base': '拠点計画',
  'footer.seeed': 'Seeed Studio',
  'page.pioneer.title': 'パイオニア計画',
  'page.pioneer.description':
    'パイオニアは柴火が募る火付け役です。まず柴火の講座を学び、自分の街で開講・普及して、メイカー教育の火をより多くの場所へ届けます。柴火はキット、授業ごとの講義ノート、認定を提供します。',
  'page.base.title': '拠点計画',
  'page.base.description':
    '拠点は柴火が認定する地域の授業拠点です。柴火は教育キット、講義資料一式、本部からの案件紹介を提供し、拠点は地域で継続的に開講するとともに、パイオニアに授業の場を提供します。',

  'home.hero.title': 'スマートハードウェア7講座。\nキット・教案・講師をまとめて提供',
  'home.hero.description':
    'M0からM6まで、どの講座にも実機ハードウェア、授業ごとの教案、検収基準が付きます。学校は授業の開講に、インテグレーターは納品チームの育成に使えます。M0は未経験から受講でき、残り6講座は分野ごとに単独で選べます。',

  'courses.title': '学習体系',
  'courses.description':
    '7つのモジュール（M0〜M6）。M1〜M6 は L1 体験と判断・L2 実戦と納品の2段階：L1 は半日で「やるべきか」を判断し、L2 は1〜3日で自分の手でシステムを1式納品。行がモジュール、列が段階で、各セルにはその段階の講座名、所要時間、ひとことの内容を記載。セルを選ぶと講座の詳細を開く。M0 はハードウェアプラットフォーム別の3ルート、M3 は海外のみ交付。',

  'course.complianceBoundary': '能力範囲とコンプライアンス',
  'course.compliance.applicable': '適用範囲',
  'course.compliance.notApplicable': '不適用範囲',

  'about.title': '学園について',
  'about.hero.title': '柴火創客学園',
  'about.hero.description':
    '新技術を統合する力を育て、チーム自身がソリューションを現場に導入・運用できるようにします。学校、インテグレーター、企業向けの講座です。',

  'contact.title': 'パートナーシップ',
  'contact.hero.title': '3種類の機関、4つの協業形態',
  'contact.hero.description':
    '料金はクラス形態と規模に応じてお見積もりするため、定価は設けていません。機関の種類と希望するモジュールをメールでお知らせいただければ、3営業日以内にご提案をお送りします。',

  '404.title': 'ページが見つかりません',
  '404.heading': '404',
  '404.message': 'ページが見つかりません',
  '404.submessage': 'お探しのページは存在しないか、移動されました',
  '404.backHome': 'ホームに戻る',

  'lang.switcher': '言語切替',

  // Footer
  'footer.since': 'since 2011',
  'cta.contact': '協業のご相談',
  'cta.courses': '学習体系を見る',
  'cta.about': '学園について',
  'course.direction': '方向',
  'course.nav.aria': 'このページの内容',
  'course.moduleNav.aria': 'コースモジュールナビ',
  'course.nav.levels': '2段階：体験と納品',
  'course.nav.outcomes': '到達点',
  'course.nav.equipment': '機器',
  'course.nav.syllabus': 'シラバス',
  'course.nav.deliverables': '成果物',
  'course.nav.teachers': '教員の方へ',
  'course.nav.boundary': '適用範囲',
  'course.nav.projects': 'プロジェクト',
  'course.projectsTitle': '修了後に再現できるオープンソースプロジェクト',
  'course.projectsSubtitle':
    'これらのプロジェクトは講座と同じハードウェアと手法を使っており、授業で得た知見もプロジェクトへ反映しています。',
  'course.prerequisite': '受講の前提',
  'course.equipmentTitle': '機器とツールチェーン',
  'course.hardwareDetails': '機器{n}点の写真付きリスト',
  'course.kitsDetails': 'サブキット{n}種と部品プール',
  'course.syllabusTitle': 'シラバスと開講形態',
  'course.syllabusSubtitle':
    '教育ユニットは全{n}個。まず開講形態を示し、シラバス全体は下で展開できます。',
  'course.syllabusDetails': '全{n}ユニットのシラバスと形態別の日程を表示',
  'course.sampleLesson': '授業の一例',
  'course.fieldTitle': '実際の教室、実際の作品',
  'contact.mailCta': 'メールで相談する',
};

const es: TranslationDict = {
  'site.name': 'Academia Chaihuo Maker',
  'site.description':
    'Academia Chaihuo Maker · Desde encender tu primer LED hasta entregar sistemas inteligentes de forma independiente',
  'site.skipLink': 'Saltar al contenido principal',

  'nav.home': 'Inicio',
  'nav.courses': 'Cursos',
  'nav.contact': 'Colaboración',
  'nav.about': 'Acerca de',
  'nav.chaihuo': 'Chaihuo Makerspace',
  'nav.toggle': 'Alternar menú de navegación',
  'nav.brand': 'Chaihuo',
  'nav.homeAria': 'Inicio de Academia Chaihuo Maker',
  'nav.pioneerBase': 'Pioneros · Bases',
  'nav.ecosystem': 'Ecosistema Chaihuo',
  'nav.mcv': 'Vehículo Base Móvil Chaihuo',
  'chip.tabsAria': 'Alternar entre el programa de Pioneros y el de Bases',

  'footer.tagline':
    'La Academia Chaihuo Maker organiza hardware real, proyectos de campo y experiencia de entrega en el sistema de aprendizaje M0–M6, ayudando al alumnado a progresar desde los fundamentos prácticos hasta sistemas entregables.',
  'footer.contact': 'Contáctanos',
  'footer.nav': 'Navegación del Sitio',
  'footer.social': 'Síguenos',
  'footer.social.wechat': 'WeChat',
  'footer.social.xiaohongshu': 'Xiaohongshu',
  'footer.copyright': '© {year} Chaihuo Maker Academy. Todos los derechos reservados.',
  'footer.ecosystem': 'Ecosistema Chaihuo',
  'footer.ecosystemMap': 'Mapa del Ecosistema Maker',
  'footer.pioneer': 'Programa de Pioneros',
  'footer.base': 'Programa de Bases',
  'footer.seeed': 'Seeed Studio',
  'page.pioneer.title': 'Programa de Pioneros',
  'page.pioneer.description':
    'Los Pioneros son quienes llevan la llama de Chaihuo a su ciudad: primero aprenden los cursos y después los imparten y promueven allí, acercando la educación maker a más lugares. Chaihuo aporta los kits, los temarios sesión por sesión y la certificación.',
  'page.base.title': 'Programa de Bases',
  'page.base.description':
    'Las Bases son puntos de enseñanza locales certificados por Chaihuo: Chaihuo aporta kits didácticos, guías de clase completas y encargos derivados desde la sede; la Base imparte clases regulares en su zona y ofrece a los Pioneros un lugar donde enseñar.',

  'home.hero.title':
    'Siete cursos de hardware inteligente,\ncon kit, planes de clase e instructores',
  'home.hero.description':
    'De M0 a M6, cada curso incluye hardware real, planes de clase sesión por sesión y criterios de aceptación. Los centros educativos los usan para impartir clases; los integradores, para formar a sus equipos de entrega. M0 no requiere experiencia previa y los otros seis se pueden cursar por separado según el itinerario.',

  'courses.title': 'Sistema de Aprendizaje',
  'courses.description':
    'Siete módulos (M0–M6). M1–M6 se ofrecen en dos niveles: L1 experiencia y juicio, y L2 práctica y entrega: L1 dedica media jornada a decidir si conviene hacerlo; L2 dedica de uno a tres días a entregar un sistema funcionando con sus propias manos. Cada fila es un módulo y cada columna un nivel; la celda indica el título del curso, su duración y un resumen de una línea en ese nivel. Seleccione cualquier celda para abrir el curso. M0 se divide en tres rutas por plataforma de hardware; M3 se imparte solo fuera de China continental.',

  'course.complianceBoundary': 'Límites de Alcance y Cumplimiento',
  'course.compliance.applicable': 'Alcance',
  'course.compliance.notApplicable': 'Fuera de Alcance',

  'about.title': 'Acerca de la Academia',
  'about.hero.title': 'Academia Chaihuo Maker',
  'about.hero.description':
    'Formamos en integración de nuevas tecnologías para que cada equipo pueda desplegar sus propias soluciones. Cursos para centros educativos, integradores y empresas.',

  'contact.title': 'Colaboración',
  'contact.hero.title': 'Tres tipos de organización, cuatro formas de colaborar',
  'contact.hero.description':
    'El presupuesto se calcula según el número de alumnos, los módulos elegidos y el hardware requerido, sin una tarifa fija única. Escríbanos indicando qué tipo de organización es y sus fechas estimadas; nuestro equipo responderá con una propuesta y lista detallada en 3 días hábiles.',

  '404.title': 'Página No Encontrada',
  '404.heading': '404',
  '404.message': 'Página No Encontrada',
  '404.submessage': 'La página que buscas no existe o ha sido movida',
  '404.backHome': 'Volver al Inicio',

  'lang.switcher': 'Cambiar Idioma',

  // Footer
  'footer.since': 'since 2011',
  'cta.contact': 'Consultar colaboración',
  'cta.courses': 'Ver sistema curricular',
  'cta.about': 'Sobre la academia',
  'course.direction': 'Itinerario',
  'course.nav.aria': 'En esta página',
  'course.moduleNav.aria': 'Navegación de módulos',
  'course.nav.levels': 'Niveles',
  'course.nav.outcomes': 'Resultados',
  'course.nav.equipment': 'Hardware',
  'course.nav.syllabus': 'Temario',
  'course.nav.deliverables': 'Entregables',
  'course.nav.teachers': 'Para docentes',
  'course.nav.boundary': 'Límites',
  'course.nav.projects': 'Proyectos',
  'course.projectsTitle': 'Proyectos de código abierto que podrá reproducir',
  'course.projectsSubtitle':
    'Estos proyectos usan el mismo hardware y los mismos métodos que el curso, y lo aprendido en clase se incorpora de vuelta a ellos.',
  'course.prerequisite': 'Requisitos previos',
  'course.equipmentTitle': 'Hardware y cadena de herramientas',
  'course.hardwareDetails': 'Lista ilustrada de {n} dispositivos',
  'course.kitsDetails': 'Los {n} subkits y el fondo de componentes',
  'course.syllabusTitle': 'Temario y formatos',
  'course.syllabusSubtitle':
    '{n} unidades didácticas en total. Primero, los formatos de impartición; el temario completo se despliega abajo.',
  'course.syllabusDetails':
    'Ver el temario completo de {n} unidades y el calendario de cada formato',
  'course.sampleLesson': 'Una de las clases',
  'course.fieldTitle': 'Aulas reales, proyectos reales',
  'contact.mailCta': 'Escríbanos',
};

const ptBR: TranslationDict = {
  'site.name': 'Academia Chaihuo Maker',
  'site.description':
    'Academia Chaihuo Maker · Do primeiro LED aceso à entrega independente de sistemas inteligentes',
  'site.skipLink': 'Pular para o conteúdo principal',

  'nav.home': 'Início',
  'nav.courses': 'Cursos',
  'nav.contact': 'Parceria',
  'nav.about': 'Sobre',
  'nav.chaihuo': 'Chaihuo Makerspace',
  'nav.toggle': 'Alternar menu de navegação',
  'nav.brand': 'Chaihuo',
  'nav.homeAria': 'Início da Academia Chaihuo Maker',
  'nav.pioneerBase': 'Pioneiros · Bases',
  'nav.ecosystem': 'Ecossistema Chaihuo',
  'nav.mcv': 'Veículo Base Móvel Chaihuo',
  'chip.tabsAria': 'Alternar entre o Programa de Pioneiros e o de Bases',

  'footer.tagline':
    'A Academia Chaihuo Maker organiza hardware real, projetos de campo e experiência de entrega no sistema de aprendizagem M0–M6, ajudando os alunos a progredir dos fundamentos práticos até sistemas entregáveis.',
  'footer.contact': 'Contate-nos',
  'footer.nav': 'Navegação do Site',
  'footer.social': 'Siga-nos',
  'footer.social.wechat': 'WeChat',
  'footer.social.xiaohongshu': 'Xiaohongshu',
  'footer.copyright': '© {year} Chaihuo Maker Academy. Todos os direitos reservados.',
  'footer.ecosystem': 'Ecossistema Chaihuo',
  'footer.ecosystemMap': 'Mapa do Ecossistema Maker',
  'footer.pioneer': 'Programa de Pioneiros',
  'footer.base': 'Programa de Bases',
  'footer.seeed': 'Seeed Studio',
  'page.pioneer.title': 'Programa de Pioneiros',
  'page.pioneer.description':
    'Os Pioneiros são quem leva a chama da Chaihuo à própria cidade: primeiro aprendem os cursos e depois os ministram e divulgam ali, levando a educação maker a mais lugares. A Chaihuo fornece os kits, as apostilas aula a aula e a certificação.',
  'page.base.title': 'Programa de Bases',
  'page.base.description':
    'As Bases são pontos de ensino locais certificados pela Chaihuo: a Chaihuo fornece kits didáticos, apostilas completas e demandas encaminhadas pela sede; a Base ministra aulas regulares na região e oferece aos Pioneiros um lugar para ensinar.',

  'home.hero.title': 'Sete cursos de hardware inteligente,\ncom kit, planos de aula e instrutores',
  'home.hero.description':
    'De M0 a M6, cada curso vem com hardware real, planos de aula sessão por sessão e critérios de aceitação. Escolas usam para abrir turmas; integradores, para treinar equipes de entrega. O M0 não exige experiência prévia e os outros seis podem ser feitos separadamente, conforme a trilha.',

  'courses.title': 'Sistema de Aprendizagem',
  'courses.description':
    'Sete módulos (M0–M6). M1–M6 têm dois níveis: L1 experiência e julgamento, e L2 prática e entrega: L1 usa meio dia para decidir se convém fazer; L2 usa de um a três dias para entregar um sistema funcionando com as próprias mãos. Cada linha é um módulo e cada coluna um nível; a célula traz o título do curso, a duração e um resumo de uma linha naquele nível. Selecione qualquer célula para abrir o curso. M0 se divide em três rotas por plataforma de hardware; M3 é entregue apenas fora da China continental.',

  'course.complianceBoundary': 'Limites de Escopo e Conformidade',
  'course.compliance.applicable': 'No Escopo',
  'course.compliance.notApplicable': 'Fora do Escopo',

  'about.title': 'Sobre a Academia',
  'about.hero.title': 'Academia Chaihuo Maker',
  'about.hero.description':
    'Capacitamos profissionais na integração de novas tecnologias para que a própria equipe implante suas soluções. Cursos para escolas, integradores e empresas.',

  'contact.title': 'Parceria',
  'contact.hero.title': 'Três tipos de organização, quatro formas de parceria',
  'contact.hero.description':
    'O orçamento varia conforme o número de alunos, os módulos escolhidos e os kits necessários, sem um valor fixo único. Envie um e-mail descrevendo sua instituição e o cronograma desejado; nossa equipe responderá com proposta e plano em até 3 dias úteis.',

  '404.title': 'Página Não Encontrada',
  '404.heading': '404',
  '404.message': 'Página Não Encontrada',
  '404.submessage': 'A página que você procura não existe ou foi movida',
  '404.backHome': 'Voltar ao Início',

  'lang.switcher': 'Mudar Idioma',

  // Footer
  'footer.since': 'since 2011',
  'cta.contact': 'Consultar parceria',
  'cta.courses': 'Ver grade curricular',
  'cta.about': 'Sobre a Academia',
  'course.direction': 'Trilha',
  'course.nav.aria': 'Nesta página',
  'course.moduleNav.aria': 'Navegação de módulos',
  'course.nav.levels': 'Níveis',
  'course.nav.outcomes': 'Resultados',
  'course.nav.equipment': 'Hardware',
  'course.nav.syllabus': 'Programa',
  'course.nav.deliverables': 'Entregáveis',
  'course.nav.teachers': 'Para professores',
  'course.nav.boundary': 'Limites',
  'course.nav.projects': 'Projetos',
  'course.projectsTitle': 'Projetos de código aberto que você poderá reproduzir',
  'course.projectsSubtitle':
    'Estes projetos usam o mesmo hardware e os mesmos métodos do curso, e o que aprendemos em aula volta para eles.',
  'course.prerequisite': 'Pré-requisitos',
  'course.equipmentTitle': 'Hardware e cadeia de ferramentas',
  'course.hardwareDetails': 'Lista ilustrada de {n} dispositivos',
  'course.kitsDetails': 'Os {n} subkits e o conjunto de peças',
  'course.syllabusTitle': 'Programa e formatos',
  'course.syllabusSubtitle':
    '{n} unidades de ensino no total. Primeiro, os formatos de oferta; o programa completo se expande abaixo.',
  'course.syllabusDetails':
    'Ver o programa completo de {n} unidades e o cronograma de cada formato',
  'course.sampleLesson': 'Uma das aulas',
  'course.fieldTitle': 'Salas reais, projetos reais',
  'contact.mailCta': 'Envie um e-mail',
};

const dictionaries: Record<Locale, TranslationDict> = {
  'zh-CN': zh,
  en,
  ja,
  es,
  'pt-BR': ptBR,
};

export function t(locale: Locale, key: string, params?: Record<string, string>): string {
  const dict = dictionaries[locale];
  let value = dict[key];
  if (value === undefined) {
    value = dictionaries['zh-CN'][key] ?? key;
  }
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      value = value.replace(`{${k}}`, v);
    }
  }
  return value;
}
