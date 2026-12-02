// 曾宝权的个人作品集 · 技能与经历（由备料表整理，2026-12-01）
// order = keycap layout, 6 per row

export enum SkillNames {
  COURSE = "course",
  LESSON = "lesson",
  EVENT = "event",
  INTERACTIVE = "interactive",
  USERS = "users",
  DATA = "data",
  POSTER = "poster",
  PPT = "ppt",
  EXCEL = "excel",
  WRITING = "writing",
  PARENTS = "parents",
  OBSERVE = "observe",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.COURSE]: {
    id: 1,
    name: "course",
    label: "课程内容开发",
    shortDescription: "把教学目标拆成孩子愿意学的课程内容",
    color: "#0288d1",
    icon: "https://cdn.simpleicons.org/bookstack",
    keyboardColor: "#0288d1",
  },
  [SkillNames.LESSON]: {
    id: 2,
    name: "lesson",
    label: "教案编写",
    shortDescription: "目标、环节、教具，一课一案写清楚",
    color: "#4285f4",
    icon: "https://cdn.simpleicons.org/googledocs",
    keyboardColor: "#4285f4",
  },
  [SkillNames.EVENT]: {
    id: 3,
    name: "event",
    label: "活动策划与落地",
    shortDescription: "从人员安排到现场执行，全流程跟到底",
    color: "#4262ff",
    icon: "https://cdn.simpleicons.org/miro",
    keyboardColor: "#4262ff",
  },
  [SkillNames.INTERACTIVE]: {
    id: 4,
    name: "interactive",
    label: "互动环节设计",
    shortDescription: "设计的互动游戏让学员参与度达到 95%+",
    color: "#0f9d58",
    icon: "https://cdn.simpleicons.org/googleclassroom",
    keyboardColor: "#0f9d58",
  },
  [SkillNames.USERS]: {
    id: 5,
    name: "users",
    label: "学员/用户运营",
    shortDescription: "跟进每个学员的状态，学情不断线",
    color: "#07c160",
    icon: "https://cdn.simpleicons.org/wechat",
    keyboardColor: "#07c160",
  },
  [SkillNames.DATA]: {
    id: 6,
    name: "data",
    label: "学情数据跟踪",
    shortDescription: "用表格记录进步，问题早发现早跟进",
    color: "#18bfff",
    icon: "https://cdn.simpleicons.org/airtable",
    keyboardColor: "#18bfff",
  },
  [SkillNames.POSTER]: {
    id: 7,
    name: "poster",
    label: "海报设计（可画）",
    shortDescription: "用可画做招新海报和宣传物料",
    color: "#00c4cc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg",
    keyboardColor: "#00c4cc",
  },
  [SkillNames.PPT]: {
    id: 8,
    name: "ppt",
    label: "PPT 制作",
    shortDescription: "课件和汇报 PPT，清楚又好看",
    color: "#f4b400",
    icon: "https://cdn.simpleicons.org/googleslides",
    keyboardColor: "#f4b400",
  },
  [SkillNames.EXCEL]: {
    id: 9,
    name: "excel",
    label: "Excel 数据整理",
    shortDescription: "名单、排班、数据统计，一表搞定",
    color: "#34a853",
    icon: "https://cdn.simpleicons.org/googlesheets",
    keyboardColor: "#34a853",
  },
  [SkillNames.WRITING]: {
    id: 10,
    name: "writing",
    label: "文案整理",
    shortDescription: "通知、总结、案例汇编，写得明白",
    color: "#ffffff",
    icon: "https://cdn.simpleicons.org/notion/FFFFFF",
    keyboardColor: "#9e9e9e",
  },
  [SkillNames.PARENTS]: {
    id: 11,
    name: "parents",
    label: "家长沟通",
    shortDescription: "把孩子的情况讲清楚，让家长放心",
    color: "#25d366",
    icon: "https://cdn.simpleicons.org/whatsapp",
    keyboardColor: "#25d366",
  },
  [SkillNames.OBSERVE]: {
    id: 12,
    name: "observe",
    label: "幼儿观察与评估",
    shortDescription: "观察记录 45 名幼儿，协助个性化评估",
    color: "#f06a6a",
    icon: "https://cdn.simpleicons.org/asana",
    keyboardColor: "#f06a6a",
  },
};

export type Experience = {
  id: number;
  // multiple periods = returning stint, avoids a duplicate card
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "Jun 2026", end: "Aug 2026" }],
    title: "课程助理",
    company: "哈获思教育科技有限公司",
    description: [
      "为 4 个幼少儿启蒙训练营开发课程教案并持续优化内容。",
      "独立完成线下公开课全流程落地：场地布置、教具准备与现场秩序维护。",
      "整理新讲师入职培训资料，协助建立标准化授课流程与课堂问题应对方案。",
    ],
    skills: [
      SkillNames.COURSE,
      SkillNames.LESSON,
      SkillNames.EVENT,
      SkillNames.PPT,
    ],
  },
  {
    id: 2,
    periods: [{ start: "Mar 2026", end: "Jun 2026" }],
    title: "助教",
    company: "新东方教育科技集团",
    description: [
      "负责 4 个少儿班级的教学辅助：课前筹备、作业批改与学情跟踪。",
      "设计课堂互动游戏与趣味教学环节，班级学员参与度提升至 95% 以上。",
      "汇总优秀授课案例，整理成标准化教学流程供团队复用。",
    ],
    skills: [
      SkillNames.USERS,
      SkillNames.DATA,
      SkillNames.INTERACTIVE,
      SkillNames.LESSON,
    ],
  },
  {
    id: 3,
    periods: [{ start: "Nov 2025", end: "Jan 2026" }],
    title: "见习副班",
    company: "北理莫斯科大学附属幼儿园",
    description: [
      "协助设计大班趣味教学活动并落地任务式课堂。",
      "负责 45 名幼儿的日常活动引导与行为观察记录。",
      "协助完成幼儿个性化发展评估与指导。",
    ],
    skills: [SkillNames.INTERACTIVE, SkillNames.OBSERVE, SkillNames.COURSE],
  },
  {
    id: 4,
    periods: [{ start: "2024", end: "Present" }],
    title: "成员",
    company: "招生协会",
    description: [
      "与设计部负责人共同完成招新海报与宣传物料设计（可画 Canva）。",
      "参与年度招新的人员安排与流程组织、社团招新的人手调配。",
      "参与校园开放日的组织与现场安排。",
    ],
    skills: [SkillNames.POSTER, SkillNames.EVENT, SkillNames.WRITING],
  },
  {
    id: 5,
    periods: [{ start: "Mar 2025", end: "Jun 2026" }],
    title: "组长 / 成员",
    company: "龙图爱幼读书会（龙岗图书馆 · 公益绘本表演）",
    description: [
      "参与 5 场公益绘本表演，将绘本故事改编为人物演绎形式，在龙岗图书馆面向每场 20–30 名儿童现场呈现。",
      "2 次担任 6 人小组组长，牵头组织分工、绘本改编策划与活动流程安排。",
      "结合儿童理解特点调整绘本情节与台词，增强故事的互动性与现场感染力。",
    ],
    skills: [SkillNames.EVENT, SkillNames.INTERACTIVE, SkillNames.WRITING],
  },
  {
    id: 6,
    periods: [{ start: "Mar 2025", end: "Jun 2025" }],
    title: "流程策划协助",
    company: "深圳信息职业技术大学校运会",
    description: [
      "参与全校校运会流程策划，负责现场协调与物料准备两个环节。",
      "与学长及团队成员协作，保障活动按流程顺利进行。",
    ],
    skills: [SkillNames.EVENT],
  },
  {
    id: 7,
    periods: [{ start: "Mar 2025", end: "Jun 2026" }],
    title: "活动宣传",
    company: "学院官方微信公众号",
    description: [
      "负责 3 次学院活动的宣传推广，在学院微信公众号发布活动推文。",
      "将活动通知转发至各班级微信群，做好活动预热与信息触达。",
    ],
    skills: [SkillNames.WRITING, SkillNames.USERS],
  },
];

export const themeDisclaimers = {
  light: [
    "警告：浅色模式亮度惊人，请戴好墨镜！",
    "前方高亮！切换到浅色模式，你的眼睛准备好了吗？",
    "灯光全开，比你的未来还要亮。",
    "已切换浅色模式，亮度拉满。",
    "浅色模式开启中……请注意护眼。",
  ],
  dark: [
    "欢迎回到深色模式，眼睛表示很欣慰。",
    "浅色模式有什么好留恋的，深色才是归宿。",
    "深色模式已开启，氛围感拉满。",
    "回到阴影里，是不是舒服多了？",
    "深色模式，懂的人都懂。",
  ],
};
