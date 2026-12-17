window.PY_LESSONS = window.PY_LESSONS || [];
window.PY_LESSONS.push(
{cat:"viz", title:"折线图基础", file:"plot_line.py", desc:"plt.plot 画出折线与数据点，标题与 show 完成最简图表。", code:`import matplotlib.pyplot as plt
x = [1, 2, 3, 4]
y = [4, 5, 6, 7]
plt.plot(x, y)
plt.title("Line Chart")
plt.show()`},
{cat:"viz", title:"折线颜色线型", file:"plot_style.py", desc:"用 color、linestyle、linewidth 参数定制折线外观。", code:`import matplotlib.pyplot as plt
x = [1, 2, 3, 4]
plt.plot(x, [1, 4, 2, 5], color="red", linestyle="--", linewidth=2)
plt.plot(x, [3, 2, 5, 3], color="blue", linestyle=":")
plt.show()`},
{cat:"viz", title:"散点图基础", file:"scatter_basic.py", desc:"plt.scatter 绘制散点，用于观察两个变量的相关关系。", code:`import matplotlib.pyplot as plt
x = [1, 2, 3, 4, 5]
y = [2, 4, 3, 5, 7]
plt.scatter(x, y)
plt.xlabel("x")
plt.ylabel("y")
plt.show()`},
{cat:"viz", title:"散点气泡大小", file:"scatter_size.py", desc:"通过 s 参数控制散点面积大小，做出气泡图效果。", code:`import matplotlib.pyplot as plt
x = [1, 2, 3, 4]
y = [3, 5, 4, 7]
sizes = [100, 400, 200, 600]
plt.scatter(x, y, s=sizes, alpha=0.6)
plt.show()`},
{cat:"viz", title:"散点颜色映射", file:"scatter_cmap.py", desc:"用 c 与 cmap 参数让数值映射成颜色并显示色条。", code:`import matplotlib.pyplot as plt
x = [1, 2, 3, 4, 5]
y = [2, 3, 5, 4, 6]
v = [10, 20, 30, 40, 50]
sc = plt.scatter(x, y, c=v, cmap="viridis")
plt.colorbar(sc)
plt.show()`},
{cat:"viz", title:"柱状图基础", file:"bar_basic.py", desc:"plt.bar 绘制垂直柱状图，比较各类别的数值大小。", code:`import matplotlib.pyplot as plt
labels = ["A", "B", "C"]
values = [5, 7, 3]
plt.bar(labels, values)
plt.ylabel("count")
plt.show()`},
{cat:"viz", title:"分组柱状图", file:"bar_group.py", desc:"借助位置偏移并排绘制两组柱子，完成分组对比。", code:`import matplotlib.pyplot as plt
labels = ["A", "B", "C"]
v1 = [3, 5, 4]
v2 = [4, 3, 6]
idx = [0, 1, 2]
plt.bar([i - 0.2 for i in idx], v1, width=0.4, label="g1")
plt.bar([i + 0.2 for i in idx], v2, width=0.4, label="g2")
plt.xticks(idx, labels)
plt.legend()
plt.show()`},
{cat:"viz", title:"堆叠柱状图", file:"bar_stack.py", desc:"使用 bottom 参数把第二组柱子叠放到第一组之上。", code:`import matplotlib.pyplot as plt
labels = ["A", "B", "C"]
v1 = [3, 4, 2]
v2 = [2, 1, 3]
plt.bar(labels, v1, label="v1")
plt.bar(labels, v2, bottom=v1, label="v2")
plt.legend()
plt.show()`},
{cat:"viz", title:"水平条形图", file:"barh_basic.py", desc:"plt.barh 绘制水平条形图，较长类别名更易阅读。", code:`import matplotlib.pyplot as plt
labels = ["apple", "banana", "cherry"]
values = [8, 5, 6]
plt.barh(labels, values)
plt.xlabel("count")
plt.show()`},
{cat:"viz", title:"条形图排序", file:"barh_sorted.py", desc:"先按数值大小排序再画条形图，图表层次更清晰。", code:`import matplotlib.pyplot as plt
labels = ["a", "b", "c"]
values = [5, 9, 7]
pairs = sorted(zip(values, labels))
labels2 = [p[1] for p in pairs]
values2 = [p[0] for p in pairs]
plt.barh(labels2, values2)
plt.show()`},
{cat:"viz", title:"直方图基础", file:"hist_basic.py", desc:"plt.hist 统计数值分布，bins 控制分箱的数量。", code:`import matplotlib.pyplot as plt
import numpy as np
data = np.random.randn(500)
plt.hist(data, bins=20)
plt.xlabel("value")
plt.show()`},
{cat:"viz", title:"多组直方图", file:"hist_multi.py", desc:"用 alpha 透明度叠加两组直方图对比分布差异。", code:`import matplotlib.pyplot as plt
import numpy as np
a = np.random.randn(300)
b = np.random.randn(300) + 1
plt.hist(a, bins=15, alpha=0.5, label="a")
plt.hist(b, bins=15, alpha=0.5, label="b")
plt.legend()
plt.show()`},
{cat:"viz", title:"箱线图基础", file:"boxplot_basic.py", desc:"plt.boxplot 展示四分位数、中位数与异常值分布。", code:`import matplotlib.pyplot as plt
import numpy as np
data = [np.random.randn(50), np.random.randn(50) + 1]
plt.boxplot(data)
plt.show()`},
{cat:"viz", title:"多组箱线图", file:"boxplot_multi.py", desc:"一次传入多组数据，横向比较各组的分布差异。", code:`import matplotlib.pyplot as plt
import numpy as np
g1 = np.random.normal(0, 1, 60)
g2 = np.random.normal(2, 1, 60)
g3 = np.random.normal(4, 1, 60)
plt.boxplot([g1, g2, g3], labels=["g1", "g2", "g3"])
plt.show()`},
{cat:"viz", title:"小提琴图", file:"violin_basic.py", desc:"violinplot 结合密度曲线展示数据整体分布形状。", code:`import matplotlib.pyplot as plt
import numpy as np
data = [np.random.randn(80), np.random.randn(80) + 1]
plt.violinplot(data, showmeans=True)
plt.show()`},
{cat:"viz", title:"饼图基础", file:"pie_basic.py", desc:"plt.pie 展示各部分占比，autopct 显示百分比。", code:`import matplotlib.pyplot as plt
sizes = [30, 20, 50]
labels = ["A", "B", "C"]
plt.pie(sizes, labels=labels, autopct="%1.1f%%")
plt.show()`},
{cat:"viz", title:"环形饼图", file:"pie_donut.py", desc:"用 wedgeprops 设置环形宽度，把饼图做成甜甜圈。", code:`import matplotlib.pyplot as plt
sizes = [4, 5, 3]
plt.pie(sizes, colors=["red", "green", "blue"], wedgeprops={"width": 0.4})
plt.show()`},
{cat:"viz", title:"堆叠面积图", file:"stackplot_basic.py", desc:"stackplot 累积显示多个序列随横轴变量的变化。", code:`import matplotlib.pyplot as plt
x = [1, 2, 3, 4]
a = [1, 2, 3, 4]
b = [2, 1, 2, 3]
plt.stackplot(x, a, b, labels=["a", "b"])
plt.legend()
plt.show()`},
{cat:"viz", title:"填充区域图", file:"fill_between.py", desc:"fill_between 在两条曲线之间填充颜色表现区间。", code:`import matplotlib.pyplot as plt
x = [1, 2, 3, 4]
y1 = [1, 3, 2, 4]
y2 = [2, 4, 3, 5]
plt.plot(x, y1)
plt.plot(x, y2)
plt.fill_between(x, y1, y2, color="gray", alpha=0.3)
plt.show()`},
{cat:"viz", title:"子图基础", file:"subplots_basic.py", desc:"用 subplots 创建左右两张子图并分别绘制内容。", code:`import matplotlib.pyplot as plt
fig, axes = plt.subplots(1, 2)
axes[0].plot([1, 2, 3], [1, 4, 2])
axes[1].bar(["a", "b"], [3, 5])
plt.tight_layout()
plt.show()`},
{cat:"viz", title:"上下两行子图", file:"subplots_2x1.py", desc:"subplots 传入行列数即可得到上下排列的子图。", code:`import matplotlib.pyplot as plt
fig, axes = plt.subplots(2, 1, figsize=(4, 6))
axes[0].plot([1, 2, 3], [2, 3, 1])
axes[1].scatter([1, 2, 3], [3, 1, 2])
plt.show()`},
{cat:"viz", title:"网格布局子图", file:"subplots_grid.py", desc:"axes 用行列下标访问，构建网格化多图布局。", code:`import matplotlib.pyplot as plt
fig, axes = plt.subplots(2, 2, figsize=(6, 6))
axes[0, 0].plot([1, 2, 3])
axes[0, 1].bar(["a", "b"], [2, 3])
axes[1, 0].hist([1, 1, 2, 3, 3, 3])
axes[1, 1].scatter([1, 2, 3], [3, 2, 1])
plt.show()`},
{cat:"viz", title:"双Y轴", file:"twinx_basic.py", desc:"twinx 生成共享横轴的第二纵轴，画不同量纲曲线。", code:`import matplotlib.pyplot as plt
x = [1, 2, 3, 4]
fig, ax1 = plt.subplots()
ax1.plot(x, [10, 20, 30, 40], color="blue")
ax2 = ax1.twinx()
ax2.plot(x, [1, 2, 1, 3], color="red")
plt.show()`},
{cat:"viz", title:"图例设置", file:"legend_basic.py", desc:"给每条曲线起名字，再用 legend 显示图例说明。", code:`import matplotlib.pyplot as plt
plt.plot([1, 2, 3], label="first")
plt.plot([3, 2, 1], label="second")
plt.legend(title="series")
plt.show()`},
{cat:"viz", title:"标签与标题", file:"labels_title.py", desc:"为图表添加标题与坐标轴标签，说明数据含义。", code:`import matplotlib.pyplot as plt
plt.plot([1, 2, 3], [3, 5, 4])
plt.title("Sales Trend")
plt.xlabel("month")
plt.ylabel("amount")
plt.show()`},
{cat:"viz", title:"坐标轴范围", file:"xlim_ylim.py", desc:"用 xlim 与 ylim 限定坐标轴显示的数值范围。", code:`import matplotlib.pyplot as plt
plt.plot([1, 2, 3, 4], [2, 8, 5, 9])
plt.xlim(0, 5)
plt.ylim(0, 10)
plt.show()`},
{cat:"viz", title:"网格线", file:"grid_basic.py", desc:"开启 grid 网格线，方便读取数据点的位置坐标。", code:`import matplotlib.pyplot as plt
plt.plot([1, 2, 3, 4], [4, 2, 6, 5])
plt.grid(True, linestyle="--", alpha=0.6)
plt.show()`},
{cat:"viz", title:"标注点", file:"annotate_point.py", desc:"用 annotate 加箭头把注释指向图表中的特定点。", code:`import matplotlib.pyplot as plt
x = [1, 2, 3, 4]
y = [2, 5, 3, 6]
plt.plot(x, y, marker="o")
plt.annotate("peak", xy=(2, 5), xytext=(3, 5.5), arrowprops={"arrowstyle": "->"})
plt.show()`},
{cat:"viz", title:"文本标注", file:"text_label.py", desc:"用 text 在指定坐标位置写入文本补充图表说明。", code:`import matplotlib.pyplot as plt
plt.plot([1, 2, 3], [1, 3, 2])
plt.text(1, 3, "top point")
plt.text(2.5, 1, "note")
plt.show()`},
{cat:"viz", title:"颜色条", file:"colorbar_basic.py", desc:"为映射了数值的图形添加 colorbar 说明颜色含义。", code:`import matplotlib.pyplot as plt
import numpy as np
data = np.arange(100).reshape(10, 10)
img = plt.imshow(data)
plt.colorbar(img)
plt.show()`},
{cat:"viz", title:"色图选择", file:"cmap_choice.py", desc:"换用不同 colormap 改变热力图整体配色方案。", code:`import matplotlib.pyplot as plt
import numpy as np
data = np.random.rand(8, 8)
plt.imshow(data, cmap="coolwarm")
plt.title("cmap coolwarm")
plt.show()`},
{cat:"viz", title:"保存图片", file:"savefig_basic.py", desc:"savefig 把图像保存成 png 文件，dpi 控制清晰度。", code:`import matplotlib.pyplot as plt
plt.plot([1, 2, 3], [2, 4, 3])
plt.savefig("figure.png", dpi=150)
plt.show()`},
{cat:"viz", title:"设置画布尺寸", file:"figure_size.py", desc:"figsize 与 dpi 控制画布大小和输出图像分辨率。", code:`import matplotlib.pyplot as plt
plt.figure(figsize=(8, 4), dpi=100)
plt.plot([1, 2, 3, 4], [3, 1, 4, 2])
plt.show()`},
{cat:"viz", title:"多图叠加", file:"plot_overlay.py", desc:"多次调用 plot 可把多条折线叠加在同一坐标系。", code:`import matplotlib.pyplot as plt
x = [1, 2, 3, 4]
plt.plot(x, [1, 2, 3, 4], label="up")
plt.plot(x, [4, 3, 2, 1], label="down")
plt.legend()
plt.show()`},
{cat:"viz", title:"刻度设置", file:"ticks_basic.py", desc:"用 xticks 指定刻度位置并替换成自定义文字。", code:`import matplotlib.pyplot as plt
plt.plot([1, 2, 3], [2, 3, 5])
plt.xticks([1, 2, 3], ["one", "two", "three"])
plt.show()`},
{cat:"viz", title:"对数坐标", file:"log_scale.py", desc:"对数坐标可以清晰展示跨数量级的数据变化趋势。", code:`import matplotlib.pyplot as plt
x = [1, 10, 100, 1000]
y = [1, 100, 10000, 1000000]
plt.plot(x, y)
plt.yscale("log")
plt.show()`},
{cat:"viz", title:"日期坐标", file:"date_axis.py", desc:"用日期序列作横轴并旋转刻度标签避免文字重叠。", code:`import matplotlib.pyplot as plt
from datetime import date
days = [date(2024, 1, 1), date(2024, 1, 2), date(2024, 1, 3)]
values = [3, 5, 4]
plt.plot(days, values, marker="o")
plt.xticks(rotation=45)
plt.show()`},
{cat:"viz", title:"误差棒", file:"errorbar_basic.py", desc:"errorbar 在每个数据点上下画出误差范围区间。", code:`import matplotlib.pyplot as plt
x = [1, 2, 3, 4]
y = [2, 4, 3, 5]
err = [0.2, 0.4, 0.3, 0.5]
plt.errorbar(x, y, yerr=err, fmt="o-", capsize=4)
plt.show()`},
{cat:"viz", title:"水平参考线", file:"axhline_ref.py", desc:"axhline 与 axvline 画出水平、垂直的基准参考线。", code:`import matplotlib.pyplot as plt
plt.plot([1, 2, 3, 4], [2, 5, 3, 6])
plt.axhline(y=4, color="red", linestyle="--")
plt.axvline(x=2, color="green", linestyle=":")
plt.show()`},
{cat:"viz", title:"柱状数值标注", file:"bar_annotate.py", desc:"遍历柱子并用 text 在柱顶写出对应的具体数值。", code:`import matplotlib.pyplot as plt
labels = ["A", "B", "C"]
values = [4, 7, 5]
bars = plt.bar(labels, values)
for b in bars:
    plt.text(b.get_x() + b.get_width() / 2, b.get_height(), str(b.get_height()), ha="center")
plt.show()`},
{cat:"viz", title:"饼图强调扇区", file:"pie_explode.py", desc:"explode 让某一块饼图分离出来，突出重点占比。", code:`import matplotlib.pyplot as plt
sizes = [40, 35, 25]
plt.pie(sizes, labels=["A", "B", "C"], explode=[0.1, 0, 0], shadow=True)
plt.show()`},
{cat:"viz", title:"散点趋势线", file:"scatter_trend.py", desc:"用 polyfit 拟合一条直线并叠加到散点图上。", code:`import matplotlib.pyplot as plt
import numpy as np
x = np.array([1, 2, 3, 4, 5])
y = np.array([2, 4, 5, 4, 6])
k, b = np.polyfit(x, y, 1)
plt.scatter(x, y)
plt.plot(x, k * x + b, color="red")
plt.show()`},
{cat:"viz", title:"阶梯折线", file:"step_plot.py", desc:"step 画出阶梯状折线，适合离散状态的变化过程。", code:`import matplotlib.pyplot as plt
x = [1, 2, 3, 4]
y = [3, 5, 4, 6]
plt.step(x, y, where="mid")
plt.show()`},
{cat:"viz", title:"标记点样式", file:"marker_style.py", desc:"marker 参数为折线加上方块、三角等形状标记。", code:`import matplotlib.pyplot as plt
plt.plot([1, 2, 3, 4], [2, 3, 5, 4], marker="s", markersize=8)
plt.plot([1, 2, 3, 4], [1, 2, 2, 3], marker="^", markersize=8)
plt.show()`},
{cat:"viz", title:"透明度设置", file:"alpha_plot.py", desc:"alpha 控制图像透明度，缓解密集数据点重叠问题。", code:`import matplotlib.pyplot as plt
import numpy as np
x = np.random.rand(60)
y = np.random.rand(60)
plt.scatter(x, y, alpha=0.3, color="teal")
plt.show()`},
{cat:"viz", title:"图例位置", file:"legend_loc.py", desc:"loc 参数把图例放到图表的指定角落避免遮挡。", code:`import matplotlib.pyplot as plt
plt.plot([1, 2, 3], label="a")
plt.plot([3, 2, 1], label="b")
plt.legend(loc="lower right")
plt.show()`},
{cat:"viz", title:"标题字号", file:"title_size.py", desc:"fontsize 与 fontweight 调整标题的视觉层级强弱。", code:`import matplotlib.pyplot as plt
plt.plot([1, 2, 3], [2, 1, 3])
plt.title("Big Title", fontsize=16, fontweight="bold")
plt.show()`},
{cat:"viz", title:"次刻度", file:"minor_ticks.py", desc:"用 minorticks_on 打开次刻度让坐标读取更精细。", code:`import matplotlib.pyplot as plt
plt.plot([1, 2, 3, 4], [2, 4, 3, 5])
plt.minorticks_on()
plt.grid(which="both", alpha=0.4)
plt.show()`},
{cat:"viz", title:"轴标签旋转", file:"tick_rotate.py", desc:"旋转刻度标签角度，避免长文本相互重叠挤压。", code:`import matplotlib.pyplot as plt
labels = ["category one", "category two", "category three"]
values = [4, 6, 5]
plt.bar(labels, values)
plt.xticks(rotation=30)
plt.show()`},
{cat:"viz", title:"共享轴子图", file:"share_axes.py", desc:"sharex 与 sharey 让多张子图共用同一坐标尺度。", code:`import matplotlib.pyplot as plt
fig, axes = plt.subplots(2, 1, sharex=True)
axes[0].plot([1, 2, 3], [1, 2, 3])
axes[1].plot([1, 2, 3], [3, 2, 1])
plt.show()`},
{cat:"viz", title:"极坐标图", file:"polar_basic.py", desc:"设置 projection 为 polar 即可绘制极坐标图形。", code:`import matplotlib.pyplot as plt
import numpy as np
theta = np.linspace(0, 6.28, 100)
r = np.abs(np.sin(theta))
plt.subplot(111, projection="polar")
plt.plot(theta, r)
plt.show()`},
{cat:"viz", title:"六边形分箱", file:"hexbin_basic.py", desc:"hexbin 用六边形分箱展示高密度散点的分布。", code:`import matplotlib.pyplot as plt
import numpy as np
x = np.random.randn(500)
y = np.random.randn(500)
plt.hexbin(x, y, gridsize=20, cmap="Blues")
plt.colorbar()
plt.show()`},
{cat:"viz", title:"图像热力图", file:"imshow_heat.py", desc:"imshow 把二维数组渲染成热力图查看数值分布。", code:`import matplotlib.pyplot as plt
import numpy as np
grid = np.random.rand(6, 6)
plt.imshow(grid, cmap="viridis")
plt.colorbar()
plt.show()`},
{cat:"viz", title:"seaborn 热力图", file:"sns_heatmap.py", desc:"sns.heatmap 绘制带数值标注的相关矩阵热力图。", code:`import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt
df = pd.DataFrame({"a": [1, 2, 3, 4], "b": [2, 3, 5, 4], "c": [4, 3, 2, 1]})
sns.heatmap(df.corr(), annot=True, cmap="coolwarm")
plt.show()`},
{cat:"viz", title:"seaborn 计数图", file:"sns_countplot.py", desc:"countplot 直接统计类别出现次数并画成柱状图。", code:`import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt
df = pd.DataFrame({"kind": ["a", "b", "a", "c", "b", "a"]})
sns.countplot(data=df, x="kind")
plt.show()`},
{cat:"viz", title:"seaborn 散点对", file:"sns_pairplot.py", desc:"pairplot 一次画出所有数值特征的两两散点矩阵。", code:`import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt
df = pd.DataFrame({"a": [1, 2, 3, 4], "b": [3, 1, 4, 2], "c": [2, 2, 3, 5]})
sns.pairplot(df)
plt.show()`},
{cat:"viz", title:"seaborn 箱线图", file:"sns_boxplot.py", desc:"sns.boxplot 按类别分组画箱线图对比分布范围。", code:`import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt
df = pd.DataFrame({"group": ["a", "a", "b", "b", "b"], "value": [3, 5, 6, 4, 7]})
sns.boxplot(data=df, x="group", y="value")
plt.show()`},
{cat:"viz", title:"seaborn 折线图", file:"sns_lineplot.py", desc:"lineplot 自动聚合同横坐标的重复数据并画线。", code:`import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt
df = pd.DataFrame({"day": [1, 2, 3, 1, 2, 3], "val": [2, 4, 3, 3, 5, 6]})
sns.lineplot(data=df, x="day", y="val")
plt.show()`},
{cat:"viz", title:"seaborn 直方图", file:"sns_histplot.py", desc:"histplot 画直方图并可叠加核密度估计曲线。", code:`import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt
df = pd.DataFrame({"v": [1, 2, 2, 3, 3, 3, 4, 5, 5, 6]})
sns.histplot(data=df, x="v", bins=5, kde=True)
plt.show()`},
{cat:"viz", title:"seaborn 条形图", file:"sns_barplot.py", desc:"barplot 按类别求均值并画出误差范围的条形图。", code:`import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt
df = pd.DataFrame({"g": ["a", "a", "b", "b"], "v": [2, 4, 5, 7]})
sns.barplot(data=df, x="g", y="v")
plt.show()`},
{cat:"viz", title:"seaborn 核密度", file:"sns_kde.py", desc:"kdeplot 画出数据分布的平滑密度曲线并填充颜色。", code:`import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt
df = pd.DataFrame({"v": [1, 2, 2, 3, 4, 4, 5, 6, 7]})
sns.kdeplot(data=df, x="v", fill=True)
plt.show()`},
{cat:"viz", title:"seaborn 回归图", file:"sns_regplot.py", desc:"regplot 在散点上叠加线性拟合线与置信带。", code:`import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt
df = pd.DataFrame({"x": [1, 2, 3, 4, 5], "y": [2, 4, 5, 4, 6]})
sns.regplot(data=df, x="x", y="y")
plt.show()`},
{cat:"viz", title:"散点密度色阶", file:"scatter_density.py", desc:"按数值大小给散点配色，直观看出高低分布情况。", code:`import matplotlib.pyplot as plt
import numpy as np
x = np.random.rand(80)
y = np.random.rand(80)
c = x + y
plt.scatter(x, y, c=c, cmap="plasma")
plt.colorbar()
plt.show()`},
{cat:"viz", title:"误差棒柱状图", file:"bar_error.py", desc:"柱状图搭配 yerr 展示每组均值的波动范围。", code:`import matplotlib.pyplot as plt
labels = ["A", "B", "C"]
means = [5, 7, 6]
stds = [0.5, 0.8, 0.3]
plt.bar(labels, means, yerr=stds, capsize=5)
plt.show()`},
{cat:"viz", title:"双柱对比标注", file:"bar_compare.py", desc:"两组柱子并排对比并用图例说明各自代表的含义。", code:`import matplotlib.pyplot as plt
idx = [0, 1, 2]
labels = ["Q1", "Q2", "Q3"]
last = [10, 12, 15]
now = [12, 15, 18]
plt.bar([i - 0.2 for i in idx], last, width=0.4, label="last")
plt.bar([i + 0.2 for i in idx], now, width=0.4, label="now")
plt.xticks(idx, labels)
plt.legend()
plt.show()`},
{cat:"ml", title:"数据集切分入门", file:"split_basic.py", desc:"train_test_split 把数据随机分为训练集与测试集。", code:`from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
print(X_train.shape, X_test.shape)`},
{cat:"ml", title:"分层抽样切分", file:"split_stratify.py", desc:"stratify 保证训练集与测试集的类别比例一致。", code:`from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)
print(y_train.shape, y_test.shape)`},
{cat:"ml", title:"线性回归拟合", file:"linreg_fit.py", desc:"LinearRegression 用最小二乘法拟合特征与目标关系。", code:`import numpy as np
from sklearn.linear_model import LinearRegression
X = np.array([[1], [2], [3], [4], [5]])
y = np.array([2, 4, 5, 4, 5])
model = LinearRegression().fit(X, y)
print(model.coef_, model.intercept_)`},
{cat:"ml", title:"线性回归预测", file:"linreg_predict.py", desc:"拟合完成后调用 predict 对新样本输出预测值。", code:`import numpy as np
from sklearn.linear_model import LinearRegression
X = np.array([[1], [2], [3], [4]])
y = np.array([3, 5, 7, 9])
model = LinearRegression().fit(X, y)
print(model.predict([[5], [6]]))`},
{cat:"ml", title:"回归系数解读", file:"linreg_coef.py", desc:"查看 coef 与 intercept 理解每个特征的影响大小。", code:`import numpy as np
from sklearn.linear_model import LinearRegression
X = np.array([[1, 2], [2, 1], [3, 4], [4, 3]])
y = np.array([5, 6, 9, 10])
model = LinearRegression().fit(X, y)
print(model.coef_, model.intercept_)`},
{cat:"ml", title:"岭回归入门", file:"ridge_basic.py", desc:"Ridge 在损失中加入 L2 正则抑制系数变得过大。", code:`import numpy as np
from sklearn.linear_model import Ridge
X = np.array([[1], [2], [3], [4]])
y = np.array([2, 4, 6, 9])
model = Ridge(alpha=1.0).fit(X, y)
print(model.coef_)`},
{cat:"ml", title:"岭回归调参", file:"ridge_alpha.py", desc:"对比不同 alpha 值观察正则强度对系数的影响。", code:`import numpy as np
from sklearn.linear_model import Ridge
X = np.array([[1], [2], [3], [4]])
y = np.array([2, 4, 6, 9])
for a in [0.1, 1.0, 10.0]:
    print(a, Ridge(alpha=a).fit(X, y).coef_)`},
{cat:"ml", title:"套索回归入门", file:"lasso_basic.py", desc:"Lasso 使用 L1 正则把部分特征系数直接压到零。", code:`import numpy as np
from sklearn.linear_model import Lasso
X = np.array([[1, 0], [2, 1], [3, 0], [4, 1]])
y = np.array([2, 5, 6, 9])
model = Lasso(alpha=0.1).fit(X, y)
print(model.coef_)`},
{cat:"ml", title:"套索特征稀疏", file:"lasso_sparse.py", desc:"增大 alpha 让更多系数归零，实现自动特征筛选。", code:`import numpy as np
from sklearn.linear_model import Lasso
X = np.array([[1, 0, 3], [2, 1, 2], [3, 0, 1], [4, 1, 4]])
y = np.array([2, 5, 6, 9])
model = Lasso(alpha=0.5).fit(X, y)
print(model.coef_)`},
{cat:"ml", title:"逻辑回归分类", file:"logreg_basic.py", desc:"LogisticRegression 输出类别并用 score 评估准确率。", code:`from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
X, y = load_iris(return_X_y=True)
model = LogisticRegression(max_iter=200).fit(X, y)
print(model.score(X, y))`},
{cat:"ml", title:"逻辑回归概率", file:"logreg_proba.py", desc:"predict_proba 输出每个类别对应的预测概率值。", code:`from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
X, y = load_iris(return_X_y=True)
model = LogisticRegression(max_iter=200).fit(X, y)
print(model.predict_proba(X[:2]).round(3))`},
{cat:"ml", title:"多分类逻辑回归", file:"logreg_multi.py", desc:"多分类任务下逻辑回归会按多项式策略自动求解。", code:`from sklearn.datasets import load_digits
from sklearn.linear_model import LogisticRegression
X, y = load_digits(return_X_y=True)
model = LogisticRegression(max_iter=300).fit(X, y)
print(model.predict(X[:5]))`},
{cat:"ml", title:"KNN 分类入门", file:"knn_classify.py", desc:"KNeighborsClassifier 用最近邻居投票完成分类。", code:`from sklearn.datasets import load_iris
from sklearn.neighbors import KNeighborsClassifier
X, y = load_iris(return_X_y=True)
model = KNeighborsClassifier(n_neighbors=3).fit(X, y)
print(model.predict(X[:3]))`},
{cat:"ml", title:"K 值选择", file:"knn_kvalue.py", desc:"遍历不同邻居数比较 KNN 分类准确率找到较优值。", code:`from sklearn.datasets import load_iris
from sklearn.neighbors import KNeighborsClassifier
X, y = load_iris(return_X_y=True)
for k in [1, 3, 5, 7]:
    print(k, KNeighborsClassifier(n_neighbors=k).fit(X, y).score(X, y))`},
{cat:"ml", title:"决策树分类", file:"tree_basic.py", desc:"DecisionTreeClassifier 自动学习特征的分裂规则。", code:`from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier
X, y = load_iris(return_X_y=True)
model = DecisionTreeClassifier(random_state=0).fit(X, y)
print(model.score(X, y))`},
{cat:"ml", title:"决策树剪枝", file:"tree_depth.py", desc:"限制 max_depth 控制树深度，缓解过拟合问题。", code:`from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier
X, y = load_iris(return_X_y=True)
model = DecisionTreeClassifier(max_depth=2, random_state=0).fit(X, y)
print(model.get_depth())`},
{cat:"ml", title:"随机森林分类", file:"forest_basic.py", desc:"RandomForest 集成多棵决策树投票，结果更稳定。", code:`from sklearn.datasets import load_iris
from sklearn.ensemble import RandomForestClassifier
X, y = load_iris(return_X_y=True)
model = RandomForestClassifier(n_estimators=100, random_state=0).fit(X, y)
print(model.predict(X[:3]))`},
{cat:"ml", title:"调整树的数量", file:"forest_tune.py", desc:"增加 n_estimators 通常能提升随机森林的稳定性。", code:`from sklearn.datasets import load_iris
from sklearn.ensemble import RandomForestClassifier
X, y = load_iris(return_X_y=True)
for n in [10, 50, 200]:
    print(n, RandomForestClassifier(n_estimators=n, random_state=0).fit(X, y).score(X, y))`},
{cat:"ml", title:"随机森林回归", file:"forest_reg.py", desc:"RandomForestRegressor 适合处理非线性回归问题。", code:`import numpy as np
from sklearn.ensemble import RandomForestRegressor
X = np.array([[1], [2], [3], [4], [5]])
y = np.array([2, 4, 9, 8, 16])
model = RandomForestRegressor(n_estimators=50, random_state=0).fit(X, y)
print(model.predict([[3.5]]))`},
{cat:"ml", title:"线性核 SVM", file:"svm_linear.py", desc:"SVC 使用线性核在高维空间中寻找最大间隔面。", code:`from sklearn.datasets import load_iris
from sklearn.svm import SVC
X, y = load_iris(return_X_y=True)
model = SVC(kernel="linear").fit(X, y)
print(model.score(X, y))`},
{cat:"ml", title:"RBF 核 SVM", file:"svm_rbf.py", desc:"rbf 核通过非线性映射处理不可线性分割的数据。", code:`from sklearn.datasets import load_iris
from sklearn.svm import SVC
X, y = load_iris(return_X_y=True)
model = SVC(kernel="rbf", C=1.0, gamma="scale").fit(X, y)
print(model.score(X, y))`},
{cat:"ml", title:"高斯朴素贝叶斯", file:"nb_gaussian.py", desc:"GaussianNB 假设特征服从正态分布做快速分类。", code:`from sklearn.datasets import load_iris
from sklearn.naive_bayes import GaussianNB
X, y = load_iris(return_X_y=True)
model = GaussianNB().fit(X, y)
print(model.score(X, y))`},
{cat:"ml", title:"多项式朴素贝叶斯", file:"nb_multinomial.py", desc:"MultinomialNB 常用于文本词频这类计数特征分类。", code:`from sklearn.datasets import load_digits
from sklearn.naive_bayes import MultinomialNB
X, y = load_digits(return_X_y=True)
model = MultinomialNB().fit(X, y)
print(model.score(X, y))`},
{cat:"ml", title:"KMeans 聚类", file:"kmeans_basic.py", desc:"KMeans 按样本到中心的距离把数据划分成 k 个簇。", code:`from sklearn.datasets import make_blobs
from sklearn.cluster import KMeans
X, _ = make_blobs(n_samples=100, centers=3, random_state=0)
model = KMeans(n_clusters=3, n_init=10, random_state=0).fit(X)
print(model.labels_[:10])`},
{cat:"ml", title:"肘部法选 K", file:"kmeans_elbow.py", desc:"计算不同簇数对应的惯性值，用肘部法挑选 k。", code:`from sklearn.datasets import make_blobs
from sklearn.cluster import KMeans
X, _ = make_blobs(n_samples=150, centers=3, random_state=0)
for k in [1, 2, 3, 4, 5]:
    model = KMeans(n_clusters=k, n_init=10, random_state=0).fit(X)
    print(k, round(model.inertia_, 2))`},
{cat:"ml", title:"轮廓系数评估", file:"kmeans_silhouette.py", desc:"silhouette_score 衡量聚类结果的紧密性与分离度。", code:`from sklearn.datasets import make_blobs
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
X, _ = make_blobs(n_samples=150, centers=3, random_state=0)
labels = KMeans(n_clusters=3, n_init=10, random_state=0).fit_predict(X)
print(round(silhouette_score(X, labels), 3))`},
{cat:"ml", title:"密度聚类入门", file:"dbscan_basic.py", desc:"DBSCAN 依据样本密度聚成簇并把稀疏点标为噪声。", code:`from sklearn.datasets import make_blobs
from sklearn.cluster import DBSCAN
X, _ = make_blobs(n_samples=120, centers=2, cluster_std=0.4, random_state=0)
labels = DBSCAN(eps=0.4, min_samples=5).fit_predict(X)
print(sorted(set(labels)))`},
{cat:"ml", title:"邻域半径影响", file:"dbscan_eps.py", desc:"调整 eps 改变邻域范围，进而影响聚类簇的数量。", code:`from sklearn.datasets import make_blobs
from sklearn.cluster import DBSCAN
X, _ = make_blobs(n_samples=120, centers=2, cluster_std=0.5, random_state=0)
for eps in [0.2, 0.5, 0.8]:
    labels = DBSCAN(eps=eps, min_samples=5).fit_predict(X)
    print(eps, len(set(labels)))`},
{cat:"ml", title:"PCA 降维", file:"pca_basic.py", desc:"PCA 把高维数据投影到少数几个主成分方向上。", code:`from sklearn.datasets import load_iris
from sklearn.decomposition import PCA
X, y = load_iris(return_X_y=True)
X_new = PCA(n_components=2).fit_transform(X)
print(X_new.shape)`},
{cat:"ml", title:"解释方差比", file:"pca_variance.py", desc:"explained_variance_ratio_ 说明各主成分的贡献度。", code:`from sklearn.datasets import load_iris
from sklearn.decomposition import PCA
X, _ = load_iris(return_X_y=True)
pca = PCA(n_components=2).fit(X)
print(pca.explained_variance_ratio_.round(3))`},
{cat:"ml", title:"降维可视化", file:"pca_2d.py", desc:"把数据降到两维后用散点图按类别观察分布情况。", code:`import matplotlib.pyplot as plt
from sklearn.datasets import load_iris
from sklearn.decomposition import PCA
X, y = load_iris(return_X_y=True)
X2 = PCA(n_components=2).fit_transform(X)
plt.scatter(X2[:, 0], X2[:, 1], c=y)
plt.show()`},
{cat:"ml", title:"标准化缩放", file:"scaler_standard.py", desc:"StandardScaler 把每个特征缩放成均值零方差一。", code:`from sklearn.datasets import load_iris
from sklearn.preprocessing import StandardScaler
X, _ = load_iris(return_X_y=True)
X_new = StandardScaler().fit_transform(X)
print(X_new.mean(axis=0).round(2))`},
{cat:"ml", title:"归一化缩放", file:"scaler_minmax.py", desc:"MinMaxScaler 把特征线性映射到零到一的区间内。", code:`from sklearn.datasets import load_iris
from sklearn.preprocessing import MinMaxScaler
X, _ = load_iris(return_X_y=True)
X_new = MinMaxScaler().fit_transform(X)
print(X_new.min(), X_new.max())`},
{cat:"ml", title:"稳健缩放", file:"scaler_robust.py", desc:"RobustScaler 用中位数和四分位距抵抗异常值干扰。", code:`from sklearn.datasets import load_iris
from sklearn.preprocessing import RobustScaler
X, _ = load_iris(return_X_y=True)
X_new = RobustScaler().fit_transform(X)
print(X_new.shape)`},
{cat:"ml", title:"标签编码", file:"label_encode.py", desc:"LabelEncoder 把字符串类别标签映射成整数编号。", code:`from sklearn.preprocessing import LabelEncoder
labels = ["cat", "dog", "cat", "bird"]
enc = LabelEncoder()
print(enc.fit_transform(labels))`},
{cat:"ml", title:"有序特征编码", file:"ordinal_encode.py", desc:"OrdinalEncoder 对二维类别特征列做整数编码。", code:`from sklearn.preprocessing import OrdinalEncoder
rows = [["low"], ["high"], ["mid"], ["low"]]
enc = OrdinalEncoder()
print(enc.fit_transform(rows))`},
{cat:"ml", title:"独热编码", file:"onehot_encode.py", desc:"OneHotEncoder 把类别特征展开成零一形式的列。", code:`from sklearn.preprocessing import OneHotEncoder
rows = [["red"], ["blue"], ["red"], ["green"]]
enc = OneHotEncoder(sparse_output=False)
print(enc.fit_transform(rows))`},
{cat:"ml", title:"均值填充缺失", file:"impute_mean.py", desc:"SimpleImputer 用所在列的均值填补缺失数值。", code:`import numpy as np
from sklearn.impute import SimpleImputer
X = np.array([[1, 2], [np.nan, 3], [4, np.nan]])
print(SimpleImputer(strategy="mean").fit_transform(X))`},
{cat:"ml", title:"中位数填充", file:"impute_median.py", desc:"中位数对异常值不敏感，适合偏态分布的数值列。", code:`import numpy as np
from sklearn.impute import SimpleImputer
X = np.array([[1, 100], [np.nan, 110], [3, np.nan]])
print(SimpleImputer(strategy="median").fit_transform(X))`},
{cat:"ml", title:"众数填充类别", file:"impute_mode.py", desc:"strategy 设为 most_frequent 可填补类别缺失值。", code:`import numpy as np
from sklearn.impute import SimpleImputer
X = np.array([["a"], [np.nan], ["a"], ["b"]], dtype=object)
print(SimpleImputer(strategy="most_frequent").fit_transform(X))`},
{cat:"ml", title:"构建处理管道", file:"pipeline_basic.py", desc:"Pipeline 把特征缩放与模型串成一条完整流程。", code:`from sklearn.datasets import load_iris
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
X, y = load_iris(return_X_y=True)
pipe = Pipeline([("sc", StandardScaler()), ("clf", LogisticRegression(max_iter=200))])
print(pipe.fit(X, y).score(X, y))`},
{cat:"ml", title:"管道联合调参", file:"pipeline_grid.py", desc:"网格搜索中使用步骤名加双下划线指定超参数。", code:`from sklearn.datasets import load_iris
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
from sklearn.model_selection import GridSearchCV
X, y = load_iris(return_X_y=True)
pipe = Pipeline([("sc", StandardScaler()), ("svc", SVC())])
grid = GridSearchCV(pipe, {"svc__C": [0.1, 1, 10]})
print(grid.fit(X, y).best_params_)`},
{cat:"ml", title:"网格搜索入门", file:"gridsearch_basic.py", desc:"GridSearchCV 遍历参数组合并用交叉验证选最优。", code:`from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier
from sklearn.model_selection import GridSearchCV
X, y = load_iris(return_X_y=True)
grid = GridSearchCV(DecisionTreeClassifier(random_state=0), {"max_depth": [2, 3, 4]})
grid.fit(X, y)
print(grid.best_params_, round(grid.best_score_, 3))`},
{cat:"ml", title:"随机搜索调参", file:"randsearch_basic.py", desc:"RandomizedSearchCV 随机采样参数，更节省计算量。", code:`from sklearn.datasets import load_iris
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import RandomizedSearchCV
X, y = load_iris(return_X_y=True)
grid = RandomizedSearchCV(RandomForestClassifier(random_state=0), {"n_estimators": [10, 50, 100]}, n_iter=2, random_state=0)
print(grid.fit(X, y).best_params_)`},
{cat:"ml", title:"交叉验证评分", file:"cv_score.py", desc:"cross_val_score 返回多折验证得到的得分数组。", code:`from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
X, y = load_iris(return_X_y=True)
scores = cross_val_score(LogisticRegression(max_iter=200), X, y, cv=5)
print(scores.round(3))`},
{cat:"ml", title:"K 折切分", file:"kfold_basic.py", desc:"KFold 手动生成每一折的训练集与验证集下标。", code:`from sklearn.datasets import load_iris
from sklearn.model_selection import KFold
X, y = load_iris(return_X_y=True)
kf = KFold(n_splits=3, shuffle=True, random_state=0)
for train_idx, test_idx in kf.split(X):
    print(len(train_idx), len(test_idx))`},
{cat:"ml", title:"分层 K 折", file:"stratified_kfold.py", desc:"StratifiedKFold 保证每一折中类别比例保持一致。", code:`from sklearn.datasets import load_iris
from sklearn.model_selection import StratifiedKFold
X, y = load_iris(return_X_y=True)
skf = StratifiedKFold(n_splits=3, shuffle=True, random_state=0)
for tr, te in skf.split(X, y):
    print(len(tr), len(te))`},
{cat:"ml", title:"混淆矩阵", file:"confusion_mat.py", desc:"confusion_matrix 汇总预测标签与真实标签的对应。", code:`from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix
X, y = load_iris(return_X_y=True)
model = LogisticRegression(max_iter=200).fit(X, y)
print(confusion_matrix(y, model.predict(X)))`},
{cat:"ml", title:"准确率计算", file:"acc_score.py", desc:"accuracy_score 统计预测正确的样本占总数的比例。", code:`from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score
X, y = load_iris(return_X_y=True)
model = LogisticRegression(max_iter=200).fit(X, y)
print(round(accuracy_score(y, model.predict(X)), 3))`},
{cat:"ml", title:"精确率召回率", file:"precision_recall.py", desc:"precision_score 与 recall_score 关注正例命中情况。", code:`import numpy as np
from sklearn.metrics import precision_score, recall_score
y_true = np.array([1, 0, 1, 1, 0, 1])
y_pred = np.array([1, 0, 1, 0, 0, 1])
print(precision_score(y_true, y_pred), recall_score(y_true, y_pred))`},
{cat:"ml", title:"F1 综合分数", file:"f1_score.py", desc:"F1 是精确率与召回率的调和平均，兼顾两者。", code:`import numpy as np
from sklearn.metrics import f1_score
y_true = np.array([1, 0, 1, 1, 0, 1])
y_pred = np.array([1, 0, 1, 0, 0, 1])
print(round(f1_score(y_true, y_pred), 3))`},
{cat:"ml", title:"分类报告", file:"class_report.py", desc:"classification_report 一次输出各类别的完整评估指标。", code:`from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report
X, y = load_iris(return_X_y=True)
model = LogisticRegression(max_iter=200).fit(X, y)
print(classification_report(y, model.predict(X), zero_division=0))`},
{cat:"ml", title:"均方误差评估", file:"mse_score.py", desc:"mean_squared_error 衡量回归预测偏差的平方均值。", code:`import numpy as np
from sklearn.metrics import mean_squared_error
y_true = np.array([3.0, 5.0, 2.5, 7.0])
y_pred = np.array([2.5, 5.0, 4.0, 8.0])
print(mean_squared_error(y_true, y_pred))`},
{cat:"ml", title:"平均绝对误差", file:"mae_score.py", desc:"mean_absolute_error 给出预测误差的平均绝对值。", code:`import numpy as np
from sklearn.metrics import mean_absolute_error
y_true = np.array([3.0, 5.0, 2.5, 7.0])
y_pred = np.array([2.5, 5.0, 4.0, 8.0])
print(mean_absolute_error(y_true, y_pred))`},
{cat:"ml", title:"R2 决定系数", file:"r2_score_demo.py", desc:"r2_score 越接近一说明回归模型的拟合效果越好。", code:`import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score
X = np.array([[1], [2], [3], [4], [5]])
y = np.array([2, 4, 5, 4, 6])
model = LinearRegression().fit(X, y)
print(round(r2_score(y, model.predict(X)), 3))`},
{cat:"ml", title:"ROC 曲线数据", file:"roc_curve_demo.py", desc:"roc_curve 返回假正率与真正率，可用于绘制曲线。", code:`import numpy as np
from sklearn.metrics import roc_curve
y_true = np.array([0, 0, 1, 1, 1, 0, 1])
y_score = np.array([0.1, 0.4, 0.6, 0.7, 0.9, 0.3, 0.8])
fpr, tpr, thresholds = roc_curve(y_true, y_score)
print(fpr.round(2), tpr.round(2))`},
{cat:"ml", title:"AUC 评分", file:"roc_auc_demo.py", desc:"roc_auc_score 用一个数值概括分类器的排序能力。", code:`import numpy as np
from sklearn.metrics import roc_auc_score
y_true = np.array([0, 0, 1, 1, 1, 0, 1])
y_score = np.array([0.1, 0.4, 0.6, 0.7, 0.9, 0.3, 0.8])
print(round(roc_auc_score(y_true, y_score), 3))`},
{cat:"ml", title:"特征重要性", file:"feature_imp.py", desc:"树模型暴露 feature_importances_ 表示特征贡献度。", code:`from sklearn.datasets import load_iris
from sklearn.ensemble import RandomForestClassifier
X, y = load_iris(return_X_y=True)
model = RandomForestClassifier(n_estimators=50, random_state=0).fit(X, y)
print(model.feature_importances_.round(3))`},
{cat:"ml", title:"重要性排序", file:"feature_top.py", desc:"把特征重要性从大到小排序，找出最关键的特征。", code:`from sklearn.datasets import load_iris
from sklearn.ensemble import RandomForestClassifier
X, y = load_iris(return_X_y=True)
model = RandomForestClassifier(n_estimators=50, random_state=0).fit(X, y)
pairs = sorted(zip(model.feature_importances_, range(4)), reverse=True)
print(pairs)`},
{cat:"ml", title:"卡方特征选择", file:"select_kbest.py", desc:"SelectKBest 按统计检验得分保留最有效的特征。", code:`from sklearn.datasets import load_iris
from sklearn.feature_selection import SelectKBest, f_classif
X, y = load_iris(return_X_y=True)
X_new = SelectKBest(score_func=f_classif, k=2).fit_transform(X, y)
print(X_new.shape)`},
{cat:"ml", title:"方差阈值筛选", file:"var_threshold.py", desc:"VarianceThreshold 剔除方差过小几乎恒定的特征列。", code:`import numpy as np
from sklearn.feature_selection import VarianceThreshold
X = np.array([[0, 1, 5], [0, 2, 6], [0, 3, 7], [0, 4, 9]])
print(VarianceThreshold(threshold=0.5).fit_transform(X))`},
{cat:"ml", title:"递归特征消除", file:"rfe_select.py", desc:"RFE 反复训练模型并逐步剔除表现最弱的特征。", code:`from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.feature_selection import RFE
X, y = load_iris(return_X_y=True)
model = RFE(LogisticRegression(max_iter=200), n_features_to_select=2)
print(model.fit(X, y).ranking_)`},
{cat:"ml", title:"保存训练模型", file:"joblib_dump.py", desc:"joblib.dump 把训练好的模型序列化保存到磁盘。", code:`import joblib
from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
X, y = load_iris(return_X_y=True)
model = LogisticRegression(max_iter=200).fit(X, y)
joblib.dump(model, "model.joblib")
print("saved")`},
{cat:"ml", title:"加载模型预测", file:"joblib_load.py", desc:"joblib.load 恢复已保存的模型后可直接做预测。", code:`import joblib
from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
X, y = load_iris(return_X_y=True)
model = LogisticRegression(max_iter=200).fit(X, y)
joblib.dump(model, "tmp_model.joblib")
loaded = joblib.load("tmp_model.joblib")
print(loaded.predict(X[:2]))`},
{cat:"ml", title:"多项式特征", file:"poly_features.py", desc:"PolynomialFeatures 生成平方项与交叉项增强表达力。", code:`import numpy as np
from sklearn.preprocessing import PolynomialFeatures
X = np.array([[2, 3], [4, 1]])
print(PolynomialFeatures(degree=2).fit_transform(X))`},
{cat:"ml", title:"多项式回归管道", file:"poly_pipeline.py", desc:"把多项式特征与线性回归串联即可完成曲线拟合。", code:`import numpy as np
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import LinearRegression
X = np.array([[1], [2], [3], [4], [5]])
y = np.array([1, 4, 9, 16, 25])
pipe = Pipeline([("poly", PolynomialFeatures(degree=2)), ("lr", LinearRegression())])
print(pipe.fit(X, y).predict([[6]]))`},
{cat:"ml", title:"拟合并预测", file:"fit_predict.py", desc:"fit_predict 在无监督模型中一步得到每个样本簇标签。", code:`from sklearn.datasets import make_blobs
from sklearn.cluster import KMeans
X, _ = make_blobs(n_samples=60, centers=2, random_state=1)
labels = KMeans(n_clusters=2, n_init=10, random_state=0).fit_predict(X)
print(labels[:12])`},
{cat:"ml", title:"模型评分对比", file:"model_score.py", desc:"用同一切分对比两个模型的测试集评分高低。", code:`from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
X, y = load_iris(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, random_state=0)
print(LogisticRegression(max_iter=200).fit(X_tr, y_tr).score(X_te, y_te))
print(DecisionTreeClassifier(random_state=0).fit(X_tr, y_tr).score(X_te, y_te))`},
{cat:"ml", title:"KNN 回归", file:"knn_reg.py", desc:"KNeighborsRegressor 用邻居目标值的均值做出预测。", code:`import numpy as np
from sklearn.neighbors import KNeighborsRegressor
X = np.array([[1], [2], [3], [4], [5]])
y = np.array([1, 3, 2, 5, 4])
model = KNeighborsRegressor(n_neighbors=3).fit(X, y)
print(model.predict([[2.5]]))`},
{cat:"ml", title:"梯度提升分类", file:"gb_classify.py", desc:"GradientBoostingClassifier 逐步拟合残差提升效果。", code:`from sklearn.datasets import load_iris
from sklearn.ensemble import GradientBoostingClassifier
X, y = load_iris(return_X_y=True)
model = GradientBoostingClassifier(random_state=0).fit(X, y)
print(model.score(X, y))`},
{cat:"ml", title:"梯度提升回归", file:"gb_regress.py", desc:"梯度提升回归用多棵弱树逐步逼近真实的连续目标。", code:`import numpy as np
from sklearn.ensemble import GradientBoostingRegressor
X = np.array([[1], [2], [3], [4], [5], [6]])
y = np.array([1, 4, 9, 16, 25, 36])
model = GradientBoostingRegressor(random_state=0).fit(X, y)
print(model.predict([[3.5]]))`},
{cat:"ml", title:"学习曲线", file:"learning_curve_demo.py", desc:"learning_curve 展示训练样本增加时得分的变化趋势。", code:`import numpy as np
from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier
from sklearn.model_selection import learning_curve
X, y = load_iris(return_X_y=True)
sizes, tr, te = learning_curve(DecisionTreeClassifier(random_state=0), X, y, cv=3)
print(sizes, tr.mean(axis=1).round(2))`},
{cat:"ml", title:"验证曲线", file:"validation_curve.py", desc:"validation_curve 观察单个超参数对训练与验证的影响。", code:`import numpy as np
from sklearn.datasets import load_iris
from sklearn.svm import SVC
from sklearn.model_selection import validation_curve
X, y = load_iris(return_X_y=True)
params, tr, te = validation_curve(SVC(), X, y, param_name="C", param_range=[0.1, 1, 10], cv=3)
print(te.mean(axis=1).round(3))`},
{cat:"ml", title:"SMOTE 过采样", file:"smote_basic.py", desc:"SMOTE 在少数类样本之间插值生成合成的新样本。", code:`from collections import Counter
from sklearn.datasets import make_classification
from imblearn.over_sampling import SMOTE
X, y = make_classification(n_samples=200, weights=[0.9], random_state=0)
X_res, y_res = SMOTE(random_state=0).fit_resample(X, y)
print(Counter(y), Counter(y_res))`},
{cat:"ml", title:"类别权重平衡", file:"class_weight.py", desc:"class_weight 设为 balanced 可补偿类别分布不均衡。", code:`from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
X, y = make_classification(n_samples=200, weights=[0.9], random_state=0)
model = LogisticRegression(class_weight="balanced", max_iter=300).fit(X, y)
print(round(model.score(X, y), 3))`},
{cat:"ml", title:"混淆矩阵可视化", file:"confusion_plot.py", desc:"ConfusionMatrixDisplay 把混淆矩阵画成热力图展示。", code:`import matplotlib.pyplot as plt
from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import ConfusionMatrixDisplay
X, y = load_iris(return_X_y=True)
model = LogisticRegression(max_iter=200).fit(X, y)
ConfusionMatrixDisplay.from_estimator(model, X, y)
plt.show()`},
{cat:"ml", title:"导出决策规则", file:"tree_rules.py", desc:"export_text 把决策树转换成可读的规则文本结构。", code:`from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier, export_text
X, y = load_iris(return_X_y=True)
model = DecisionTreeClassifier(max_depth=2, random_state=0).fit(X, y)
print(export_text(model))`},
{cat:"ml", title:"树的不纯度", file:"tree_impurity.py", desc:"单棵树的重要性反映每次分裂带来的纯度提升量。", code:`from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier
X, y = load_iris(return_X_y=True)
model = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X, y)
print(model.feature_importances_.round(3))`},
{cat:"ml", title:"交叉验证选 K", file:"cv_knn_tune.py", desc:"用交叉验证得分的均值挑选 KNN 的最优邻居数。", code:`from sklearn.datasets import load_iris
from sklearn.neighbors import KNeighborsClassifier
from sklearn.model_selection import cross_val_score
X, y = load_iris(return_X_y=True)
for k in [1, 3, 5, 9]:
    print(k, cross_val_score(KNeighborsClassifier(n_neighbors=k), X, y, cv=5).mean().round(3))`},
{cat:"ml", title:"缩放前后对比", file:"scale_compare.py", desc:"标准化后 KNN 的距离计算才具有真正的可比性。", code:`from sklearn.datasets import load_iris
from sklearn.neighbors import KNeighborsClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import cross_val_score
X, y = load_iris(return_X_y=True)
print(cross_val_score(KNeighborsClassifier(), X, y, cv=3).mean().round(3))
print(cross_val_score(KNeighborsClassifier(), StandardScaler().fit_transform(X), y, cv=3).mean().round(3))`},
{cat:"ml", title:"训练测试评估", file:"eval_both.py", desc:"分别查看训练集与测试集得分以判断是否过拟合。", code:`from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
X, y = load_iris(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, random_state=1)
model = DecisionTreeClassifier(random_state=0).fit(X_tr, y_tr)
print(model.score(X_tr, y_tr), model.score(X_te, y_te))`},
{cat:"ml", title:"KNN 分类边界", file:"knn_boundary.py", desc:"在网格上预测类别即可画出 KNN 的分类边界区域。", code:`import numpy as np, matplotlib.pyplot as plt
from sklearn.datasets import make_classification
from sklearn.neighbors import KNeighborsClassifier
X, y = make_classification(n_samples=100, n_features=2, n_redundant=0, random_state=0)
model = KNeighborsClassifier(n_neighbors=3).fit(X, y)
xx, yy = np.meshgrid(np.linspace(-4, 4, 50), np.linspace(-4, 4, 50))
Z = model.predict(np.c_[xx.ravel(), yy.ravel()]).reshape(xx.shape)
plt.contourf(xx, yy, Z, alpha=0.3)
plt.scatter(X[:, 0], X[:, 1], c=y)
plt.show()`},
{cat:"ml", title:"回归残差检查", file:"residual_check.py", desc:"残差应随机分布在零附近，否则说明模型不合适。", code:`import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression
X = np.array([[1], [2], [3], [4], [5], [6]])
y = np.array([2, 4, 5, 4, 6, 8])
model = LinearRegression().fit(X, y)
resid = y - model.predict(X)
plt.scatter(model.predict(X), resid)
plt.axhline(0, color="red")
plt.show()`},
{cat:"ml", title:"逻辑回归边界", file:"logreg_boundary.py", desc:"画出一维特征的预测概率曲线观察分类阈值位置。", code:`import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
X, y = make_classification(n_samples=100, n_features=1, n_redundant=0, random_state=0)
model = LogisticRegression().fit(X, y)
grid = np.linspace(X.min(), X.max(), 100).reshape(-1, 1)
plt.plot(grid, model.predict_proba(grid)[:, 1])
plt.axhline(0.5, color="red")
plt.show()`},
{cat:"ml", title:"多输出回归", file:"multi_output.py", desc:"同一个模型可以同时预测多个连续的目标变量。", code:`import numpy as np
from sklearn.linear_model import LinearRegression
X = np.array([[1], [2], [3], [4]])
Y = np.array([[2, 1], [4, 2], [6, 3], [8, 4]])
model = LinearRegression().fit(X, Y)
print(model.predict([[5]]))`},
{cat:"ml", title:"类别比例检查", file:"stratify_check.py", desc:"切分后检查测试集各类别数量是否符合原始比例。", code:`import numpy as np
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
X, y = load_iris(return_X_y=True)
_, _, _, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)
print(np.bincount(y_test))`},
{cat:"ml", title:"编码加训练", file:"onehot_pipeline.py", desc:"先把类别特征独热编码，再交给模型完成训练。", code:`import numpy as np
from sklearn.preprocessing import OneHotEncoder
from sklearn.linear_model import LogisticRegression
rows = np.array([["a"], ["b"], ["a"], ["c"], ["b"], ["c"]])
X = OneHotEncoder(sparse_output=False).fit_transform(rows)
y = np.array([0, 1, 0, 1, 1, 0])
print(LogisticRegression().fit(X, y).score(X, y))`},
{cat:"ml", title:"数值预处理管道", file:"num_pipeline.py", desc:"标准化与回归串联后，预测时自动复用同一套缩放。", code:`import numpy as np
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import Ridge
X = np.array([[10, 2], [20, 4], [30, 6], [40, 8]])
y = np.array([3, 6, 9, 12])
pipe = Pipeline([("sc", StandardScaler()), ("ridge", Ridge(alpha=0.1))])
print(pipe.fit(X, y).predict([[50, 10]]))`},
{cat:"ml", title:"回归交叉验证", file:"cv_regression.py", desc:"回归任务同样可以用交叉验证稳定评估模型表现。", code:`import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import cross_val_score
rng = np.random.RandomState(0)
X = rng.rand(40, 3)
y = X @ np.array([1.0, 2.0, 3.0]) + 0.1
print(cross_val_score(LinearRegression(), X, y, cv=4).round(3))`},
{cat:"ml", title:"生成分类数据", file:"make_class_data.py", desc:"make_classification 造出难度可控的模拟二分类数据。", code:`from sklearn.datasets import make_classification
X, y = make_classification(n_samples=100, n_features=4, n_classes=2, random_state=42)
print(X.shape, y.shape)`},
{cat:"ml", title:"生成聚类数据", file:"make_blobs_demo.py", desc:"make_blobs 生成指定中心数目与散布程度的聚类样本。", code:`from sklearn.datasets import make_blobs
X, y = make_blobs(n_samples=100, centers=3, cluster_std=1.0, random_state=0)
print(X.shape, sorted(set(y)))`},
{cat:"ml", title:"多模型对比", file:"compare_models.py", desc:"在同一数据集上并排比较多个分类器的平均得分。", code:`from sklearn.datasets import load_iris
from sklearn.model_selection import cross_val_score
from sklearn.linear_model import LogisticRegression
from sklearn.neighbors import KNeighborsClassifier
X, y = load_iris(return_X_y=True)
for m in [LogisticRegression(max_iter=200), KNeighborsClassifier()]:
    print(type(m).__name__, cross_val_score(m, X, y, cv=5).mean().round(3))`},
{cat:"ml", title:"投票集成", file:"voting_clf.py", desc:"VotingClassifier 让多个模型投票决定最终预测类别。", code:`from sklearn.datasets import load_iris
from sklearn.ensemble import VotingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
X, y = load_iris(return_X_y=True)
clf = VotingClassifier([("lr", LogisticRegression(max_iter=200)), ("dt", DecisionTreeClassifier(random_state=0))])
print(clf.fit(X, y).score(X, y))`},
{cat:"ml", title:"装袋法集成", file:"bagging_demo.py", desc:"Bagging 对样本重采样训练多个基模型再汇总结果。", code:`from sklearn.datasets import load_iris
from sklearn.ensemble import BaggingClassifier
from sklearn.tree import DecisionTreeClassifier
X, y = load_iris(return_X_y=True)
clf = BaggingClassifier(DecisionTreeClassifier(), n_estimators=20, random_state=0)
print(clf.fit(X, y).score(X, y))`},
{cat:"ml", title:"AdaBoost 提升", file:"adaboost_demo.py", desc:"AdaBoost 增大错分样本权重，逐轮改进弱分类器。", code:`from sklearn.datasets import load_iris
from sklearn.ensemble import AdaBoostClassifier
from sklearn.tree import DecisionTreeClassifier
X, y = load_iris(return_X_y=True)
clf = AdaBoostClassifier(DecisionTreeClassifier(max_depth=1), n_estimators=30, random_state=0)
print(clf.fit(X, y).score(X, y))`},
{cat:"ml", title:"距离度量选择", file:"knn_metric.py", desc:"metric 参数可切换欧氏距离与曼哈顿距离等度量。", code:`from sklearn.datasets import load_iris
from sklearn.neighbors import KNeighborsClassifier
from sklearn.model_selection import cross_val_score
X, y = load_iris(return_X_y=True)
for m in ["euclidean", "manhattan"]:
    print(m, cross_val_score(KNeighborsClassifier(metric=m), X, y, cv=3).mean().round(3))`},
{cat:"ml", title:"正则强度 C", file:"logreg_c.py", desc:"C 越小正则越强，可用来抑制逻辑回归的过拟合。", code:`from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
X, y = load_iris(return_X_y=True)
for c in [0.01, 1.0, 100.0]:
    print(c, cross_val_score(LogisticRegression(C=c, max_iter=300), X, y, cv=3).mean().round(3))`},
{cat:"ml", title:"保存完整管道", file:"pipeline_dump.py", desc:"把预处理与模型一起保存，预测时流程保持一致。", code:`import joblib
from sklearn.datasets import load_iris
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
X, y = load_iris(return_X_y=True)
pipe = Pipeline([("sc", StandardScaler()), ("clf", LogisticRegression(max_iter=200))])
pipe.fit(X, y)
joblib.dump(pipe, "pipe.joblib")
print(joblib.load("pipe.joblib").predict(X[:2]))`},
{cat:"ml", title:"指标汇总打印", file:"metrics_summary.py", desc:"把多个评估指标放在一起输出，便于综合判断模型。", code:`import numpy as np
from sklearn.metrics import accuracy_score, precision_score, recall_score
y_true = np.array([1, 0, 1, 1, 0, 0, 1])
y_pred = np.array([1, 0, 1, 0, 0, 1, 1])
print(accuracy_score(y_true, y_pred))
print(precision_score(y_true, y_pred), recall_score(y_true, y_pred))`},
{cat:"ml", title:"交叉验证波动", file:"cv_std.py", desc:"查看交叉验证得分的均值与标准差判断模型稳定性。", code:`import numpy as np
from sklearn.datasets import load_iris
from sklearn.svm import SVC
from sklearn.model_selection import cross_val_score
X, y = load_iris(return_X_y=True)
scores = cross_val_score(SVC(), X, y, cv=5)
print(round(scores.mean(), 3), round(np.std(scores), 3))`}
);
