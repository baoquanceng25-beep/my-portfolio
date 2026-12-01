const config = {
  title: "曾宝权 | 教育运营方向",
  description: {
    long: "曾宝权，深圳信息职业技术大学学前教育专业在读。先后在幼儿园、新东方与教育科技公司实践，做过课程内容开发、公开课落地与学员运营：为 4 个启蒙训练营开发优化教案，独立完成线下公开课全流程，设计的课堂互动环节让学员参与度达到 95% 以上。希望往教育运营方向发展，做既懂教学现场、又懂用户的内容与活动。",
    short:
      "曾宝权的个人作品集：学前教育在读，专注教育运营方向，分享课程开发、活动落地与学员运营的实践与作品。",
  },
  keywords: [
    "曾宝权",
    "教育运营",
    "课程运营",
    "学前教育",
    "作品集",
    "portfolio",
    "课程开发",
    "活动策划",
    "学员运营",
    "幼儿园",
  ],
  author: "曾宝权",
  // hero line; reused as Person.description + llms.txt summary
  tagline: "学前教育在读 · 教育运营方向",
  email: "2448474169@qq.com",
  site: "https://my-portfolio-beige-three-38.vercel.app",

  // for github stars button
  githubUsername: "baoquanceng25-beep",
  githubRepo: "my-portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  portfoliosHere: "https://github.com/baoquanceng25-beep",
  social: {
    twitter: "https://x.com/olloll1234",
    linkedin: "",
    instagram: "",
    facebook: "",
    github: "https://github.com/baoquanceng25-beep",
  },
};

export { config };
