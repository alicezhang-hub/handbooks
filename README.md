# 学科知识手册 · Handbooks

把每门课的教材与课件，整理成**可定位、可标注、可交互**的知识册，集中放在一个仓库里，用 GitHub Pages 直接发布。

**在线访问：<https://alicezhang-hub.github.io/handbooks/>**

**[建议反馈 / 使用体验评价](https://alicezhang-hub.github.io/handbooks/feedback/)** · [在仓库直接发布](https://github.com/alicezhang-hub/handbooks/issues/new?template=feedback.md)

反馈发布后会自动归档到 [`feedback/records/`](feedback/records/)；本地执行 `git pull --ff-only` 即可查看，详见[反馈说明](feedback/README.md)。

## 已收录

| 学科 | 目录 | 内容 |
| --- | --- | --- |
| 数据结构与算法 | [`dsa/`](dsa/) | 7 章 · 59 节 · 95 个知识点 · 146 道习题 · 28 幅图示；教材第 2 版 + 课件 1–7 |
| 概率论与数理统计 | [`probability/`](probability/) | 8 章 · 39 节 · 162 个知识点 · 160 道习题 · 18 个交互实验室；含期末复习指导与 4 轮刷题；教材第五版 + 课堂课件 |
| 工程数学 | [`engineering-math/`](engineering-math/) | 3 板块（复变函数 / 矢量与场 / 数学物理方法）· 8 章 · 35 节 · 60 个知识点 · 74 道习题；郭玉翠教材 + 北邮王俊课件，含课件勘误 |
| 信号分析与处理 | [`signal/`](signal/) | 8 章 · 66 个知识单元 · 113 组练习 · 5 个交互实验；第7章含四类滤波器设计与 16 道作业详解 |
| 数字系统设计 | [`digital/`](digital/) | 9章 · 27知识单元 · 160组练习 · 5交互实验室 · 文字标注与原文定位 |
| 大学物理 B 下 | [`physics/`](physics/) | 电磁学、振动、波动、光的干涉 · 53 个知识点 · 72 道例题 |

进入知识册：[probability/book/index.html](probability/book/index.html)

数据结构与算法：[dsa/book/index.html](dsa/book/index.html)

信号：[signal/book/index.html](signal/book/index.html) · 大物：[physics/book/index.html](physics/book/index.html)

新增两册的图片、样式、脚本及选定文档页面分别封装在各自的 `book/` 内。笔记按课程独立保存在浏览器中，不上传到仓库。

## 每本知识册包含什么

- **思维导图**：可点击的 SVG，节点带教材页码
- **分点知识**：每张知识卡标注等级（核心/重点/基础/拓展）、重要度 ★1–5、主次、标签（必考/高频/难点/易错…），并附「教材 p.xx」「PPT p.xx」定位按钮
- **交互实验室**：滑块/按钮驱动的实时模拟（分布、卷积、中心极限、置信区间、极大似然、假设检验与两类错误…）
- **分节小结**：必须记住 / 易错易混 / 题型套路 / 前后联系
- **习题**：按节分组，标注来源与难度，答案解析折叠，可记录掌握进度
- **附录**：公式速查表、页码索引、高频考点与易错清单、使用说明、**期末复习指导、题目分类索引、四轮刷题（A6–A11）**

## 仓库结构

```
handbooks/
├── index.html                 学科导航首页
├── dsa/                       数据结构与算法
│   ├── index.html             跳转到 book/
│   ├── book/                  知识册（单文件）
│   └── 教材.pdf               教材（页码跳转用）
├── probability/               概率论与数理统计
│   ├── index.html             跳转到 book/
│   ├── book/                  知识册（index.html + assets/ + content/）
│   ├── PPT/                   课件 PDF（页码跳转用）
│   ├── 概率论与数理统计 第五版_9787040516609.pdf   （压缩版，供页码定位）
│   └── 概率论拓展2——序贯贝叶斯/
└── README.md
```

## 再加一门学科

1. 新建目录 `<学科英文名>/`，放入：
   - `book/`：该学科的知识册（与 `probability/book` 同结构：`index.html`、`assets/`、`content/`）；
   - `PPT/`：课件 PDF；
   - `教材.pdf`：教材 PDF（**单文件需 < 100 MB**，超了先压缩或改用 Releases 外链）。
2. 在根 `index.html` 的「学科」网格里加一张卡片，链接到 `<学科英文名>/book/index.html`，并更新统计数字。
3. 提交并推送，GitHub Pages 会自动重新发布。

> 知识册内部的跳转全部是相对路径（`../PPT/…`、`../教材.pdf`），所以只要保持「book、PPT、教材.pdf 同级」的结构，页码定位就能直接用。

## 本地预览

```bash
# 任选一种
python -m http.server 8080
# 或
node serve-book.mjs 8080
```

然后打开 `http://127.0.0.1:8080/`。直接双击 `index.html` 也能看，但 PDF 页码跳转建议用本地服务。

## 说明

- 教材、课件版权归原作者与授课教师所有，本仓库仅作个人学习整理，不用于商业用途。
- 教材 PDF 为扫描件压缩版（约 110 dpi 灰度），仅用于配合知识册的页码定位；如需高清版请使用原书。
- 知识点、习题均为学习笔记性质，若与教材表述不一致，以教材为准。
