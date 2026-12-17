# 码速 Typing · Python / 中文打字练习

> 边打 Python 代码，边学数据科学 —— 一个纯前端、零依赖、开箱即用的打字练习应用。

🌐 **在线体验**：https://jiangjiang46.github.io/typing-practice/

![应用截图](docs/screenshot.jpg)

## ✨ 功能特性

- **正确指法教学**：坐姿、基准键位（Home Row）、手指分工图解；练习时虚拟键盘实时高亮下一个该按的键，彩色顶边 + 文字双重提示该用哪根手指
- **指法文字指引**：普通字符、大写 / 符号自动提示 `对侧小指按 Shift + 对应手指按基键`，空格 / 回车 / Tab 也有专门提示
- **中英混打**：英文逐字符校验；中文经输入法上屏后整段比对，选对字前进、选错字标红，代码里的中文注释也能顺畅打过去
- **边学边打**：每段代码 / 文本都附中文讲解，打字的同时复习数据科学知识点
- **实时统计**：WPM / 字·分、准确率、用时、错误数、进度条，打完弹出结算面板与针对性建议
- **防作弊**：禁用粘贴 / 拖放，练习靠真打
- **其他**：分类切换、换一题、深色 / 浅色模式（记忆偏好）、响应式适配

## 📚 题库（共 591 篇）

| 分类 | 篇数 | 内容举例 |
|------|------|----------|
| Python 基础 | 118 | 推导式、生成器、装饰器、collections、文件读写、异常处理 |
| NumPy | 91 | 广播、布尔索引、矩阵乘法、随机数、切片与花式索引 |
| Pandas | 124 | 读取 / 清洗 / 分组聚合 / 透视表 / 合并 / 时间重采样 |
| 数据可视化 | 69 | 折线 / 柱状 / 散点 / 热力图 / 子图 / 双 Y 轴 |
| 机器学习 | 106 | 回归 / 分类 / 聚类 / 评估指标 / 交叉验证 / 模型保存 |
| 中文故事 | 25 | 南丁格尔玫瑰图、幸存者偏差、贝叶斯与垃圾邮件 … |
| 面试常识 | 45 | 数据倾斜、数仓分层、Spark 宽窄依赖、AUC、窗口函数 … |

## 🛠 技术栈

纯 **HTML + CSS + 原生 JavaScript**，无构建、无后端、无框架。
数据与逻辑分离：界面在 `index.html`，题库在 `data/*.js`，双击 `index.html` 即可运行。

## 📂 目录结构

```
typing-practice/
├── index.html              # 程序主体（界面 / 输入引擎 / 虚拟键盘 / 统计）
├── data/                   # 题库数据（按分类拆分，便于维护）
│   ├── code-python.js
│   ├── code-numpy.js
│   ├── code-pandas.js
│   ├── code-viz-ml.js
│   ├── text-story.js
│   └── text-interview.js
├── docs/
│   └── screenshot.jpg      # README 截图
├── .gitignore
└── push.ps1 / push.bat     # 本机一键发布脚本（不入库）
```

## 🚀 本地运行

**方式一（最简单）**：双击 `index.html`，用浏览器打开即可。

**方式二（本地服务器）**：

```powershell
cd typing-practice
py -3 -m http.server 8000
# 浏览器访问 http://localhost:8000
```

## 🌐 部署与更新

本项目通过 **GitHub Pages** 托管（main 分支 / 根目录）。

更新流程：改完代码后，在仓库目录运行一键发布脚本，它会自动 `add → commit → push`，约 1 分钟后线上更新：

```powershell
powershell -ExecutionPolicy Bypass -File .\push.ps1
```

或**直接双击 `push.bat`**。

> 说明：脚本内部会临时绕过本机的 `gh-proxy` 代理直连 GitHub 并自动重试，避免推送被代理拦截。

## ✏️ 如何添加题目

打开对应分类的 `data/*.js`，在数组末尾追加一个对象（注意上一项末尾补逗号）：

```js
{cat:"python", title:"统计词频", file:"word_freq.py",
 desc:"用 Counter 一行完成词频统计，文本分析常用。",
 code:`from collections import Counter
text = "a b a c"
print(Counter(text.split()))`},
```

**三条硬规则**（违反会导致页面白屏）：

1. `code` 用反引号包裹，里面**不能再出现反引号**，也不能出现 `${`
2. `code` 里**不能有反斜杠**（不要写 `\n`、正则 `\d`、Windows 路径）
3. 缩进只用 4 个空格，不要用 Tab

保存后按 `Ctrl + Shift + R` 强制刷新即可看到新题。

## 📄 License

MIT
