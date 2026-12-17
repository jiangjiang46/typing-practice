window.PY_LESSONS = window.PY_LESSONS || [];
window.PY_LESSONS.push(
{cat:"numpy", title:"数组变形 reshape", file:"np_reshape.py", desc:"reshape 在不改变数据的前提下调整数组形状，负一表示自动推断该维长度。", code:`import numpy as np
a = np.arange(12)
print(a.reshape(3, 4))
print(a.reshape(2, -1))
print(a.reshape(-1, 2))`},
{cat:"numpy", title:"arange 生成序列", file:"np_arange.py", desc:"arange 用起点、终点和步长生成等差数组，终点默认不包含在结果里。", code:`import numpy as np
a = np.arange(5)
b = np.arange(1, 10, 2)
c = np.arange(0, 1, 0.25)
print(a)
print(b)
print(c)`},
{cat:"numpy", title:"linspace 等距采样", file:"np_linspace.py", desc:"linspace 按样本个数在区间内均匀取点，endpoint 参数可决定是否包含终点。", code:`import numpy as np
x = np.linspace(0, 1, 5)
y = np.linspace(0, 10, 6, endpoint=False)
print(x)
print(y)
print(np.linspace(1, 2, 3))`},
{cat:"numpy", title:"zeros 与 ones 创建", file:"np_zeros_ones.py", desc:"zeros 和 ones 快速生成全零或全一数组，可传入元组指定任意维度和类型。", code:`import numpy as np
z = np.zeros(4)
o = np.ones((2, 3))
zi = np.zeros((2, 2), dtype=int)
print(z)
print(o)
print(zi)`},
{cat:"numpy", title:"eye 单位矩阵", file:"np_eye.py", desc:"eye 生成单位矩阵，对角线为一半处为零，k 参数可以把对角线整体上下平移。", code:`import numpy as np
e = np.eye(3)
e2 = np.eye(3, k=1)
print(e)
print(e2)
print(e.trace())`},
{cat:"numpy", title:"full 填充数组", file:"np_full.py", desc:"full 用指定常量填满整个数组，形状可以是整数或元组，常用来造初始矩阵。", code:`import numpy as np
f = np.full((2, 3), 7)
f2 = np.full(4, 2.5)
print(f)
print(f2)
print(f.shape, f2.dtype)`},
{cat:"numpy", title:"ravel 展平数组", file:"np_ravel.py", desc:"ravel 把多维数组按行优先拉平成一维，返回的通常是共享内存的视图。", code:`import numpy as np
a = np.arange(6).reshape(2, 3)
r = a.ravel()
print(r)
r[0] = 99
print(a)`},
{cat:"numpy", title:"flatten 深拷贝展平", file:"np_flatten.py", desc:"flatten 同样能把数组拉平，但它返回副本，修改结果不会影响原数组数据。", code:`import numpy as np
a = np.arange(6).reshape(2, 3)
f = a.flatten()
f[0] = 99
print(f)
print(a)`},
{cat:"numpy", title:"dtype 数据类型", file:"np_dtype.py", desc:"dtype 表示数组元素的数据类型，整型浮点型布尔型可混在一段代码里观察差异。", code:`import numpy as np
a = np.array([1, 2, 3])
b = np.array([1.5, 2.5])
c = np.array([True, False])
print(a.dtype, b.dtype, c.dtype)
print(np.array([1, 2]).dtype)`},
{cat:"numpy", title:"astype 类型转换", file:"np_astype.py", desc:"astype 按指定类型复制出新数组，浮点转整型会直接截断小数部分而非四舍五入。", code:`import numpy as np
a = np.array([1.7, 2.2, 3.9])
print(a.astype(int))
print(a.astype(np.int64))
print(np.array([1, 0, 1]).astype(bool))
print(np.arange(3).astype(float))`},
{cat:"numpy", title:"一维切片", file:"np_slice_1d.py", desc:"一维切片用起点终点和步长三个参数取值，左闭右开且支持负数下标从尾部取。", code:`import numpy as np
a = np.arange(10)
print(a[2:5])
print(a[:3])
print(a[-3:])
print(a[::2])`},
{cat:"numpy", title:"二维切片", file:"np_slice_2d.py", desc:"二维切片用逗号分隔行与列的范围，缺省某一维表示该维全部数据都保留。", code:`import numpy as np
a = np.arange(12).reshape(3, 4)
print(a[0])
print(a[:, 1])
print(a[1:3, 2:4])
print(a[::2, ::2])`},
{cat:"numpy", title:"步长与反向切片", file:"np_slice_step.py", desc:"切片第三个参数控制步长，负数步长可以让数组元素逆序排列输出。", code:`import numpy as np
a = np.arange(10)
print(a[2:8:2])
print(a[::-1])
print(a[8:2:-2])
print(a[-1])`},
{cat:"numpy", title:"花式索引", file:"np_fancy_index.py", desc:"用整数列表或数组做下标就是花式索引，可以一次取出任意顺序的多个元素。", code:`import numpy as np
a = np.arange(10)
idx = [1, 3, 5]
print(a[idx])
b = np.arange(12).reshape(3, 4)
print(b[[0, 2]])
print(b[[0, 1], [1, 2]])`},
{cat:"numpy", title:"布尔索引筛选", file:"np_bool_index.py", desc:"把条件表达式作为下标即可完成布尔索引，只保留条件为真的那些元素值。", code:`import numpy as np
a = np.array([3, -1, 7, -5, 9])
mask = a > 0
print(mask)
print(a[mask])
print(a[a % 2 == 1])`},
{cat:"numpy", title:"where 条件选择", file:"np_where.py", desc:"where 三元形式按条件在两组值之间选择，元素级替换不会改变原数组内容。", code:`import numpy as np
a = np.array([1, -2, 3, -4])
print(np.where(a > 0, a, 0))
print(np.where(a > 0, 1, -1))
print(np.where(a > 0))`},
{cat:"numpy", title:"where 嵌套多条件", file:"np_nested_where.py", desc:"嵌套多个 where 可实现分段映射，把连续数值离散化成若干类别标签。", code:`import numpy as np
a = np.arange(10)
b = np.where(a < 3, 0, np.where(a < 7, 1, 2))
print(b)
print(np.where(a % 2 == 0, a, a * 10))`},
{cat:"numpy", title:"广播机制入门", file:"np_broadcast.py", desc:"广播让形状不同的数组自动对齐维度参与运算，标量和行向量都能直接相加。", code:`import numpy as np
a = np.arange(6).reshape(2, 3)
b = np.array([10, 20, 30])
print(a + b)
print(a * 2)
print(a + np.array([[1], [2]]))`},
{cat:"numpy", title:"广播求欧氏距离", file:"np_distance.py", desc:"利用广播同时减去多个点和目标点，再求平方和开方即得一组欧式距离。", code:`import numpy as np
p = np.array([[0, 0], [3, 4]])
q = np.array([1, 2])
d = np.sqrt(((p - q) ** 2).sum(axis=1))
print(d)
print(np.round(d, 3))`},
{cat:"numpy", title:"数组元素相加", file:"np_add.py", desc:"add 是逐元素相加函数，与加号运算符等价，也可和标量直接做广播加法。", code:`import numpy as np
a = np.array([1, 2, 3])
b = np.array([10, 20, 30])
print(np.add(a, b))
print(np.add(a, 1))
print(a + b)`},
{cat:"numpy", title:"exp 与 log", file:"np_exp_log.py", desc:"exp 与 log 互为逆运算，常用来做指数变换和把长尾数据压缩到较小范围。", code:`import numpy as np
a = np.array([1, 2, 3])
print(np.exp(a))
print(np.log(a))
print(np.round(np.exp(np.log(a)), 6))`},
{cat:"numpy", title:"sqrt 与平方", file:"np_sqrt.py", desc:"sqrt 开平方与 square 求平方成对出现，配合使用可验算结果是否还原原值。", code:`import numpy as np
a = np.array([1, 4, 9, 16])
print(np.sqrt(a))
print(np.square(a))
print(np.sqrt(a) ** 2)`},
{cat:"numpy", title:"三角函数计算", file:"np_trig.py", desc:"sin 和 cos 按弧度计算三角函数值，degrees 能把弧度换算成角度输出。", code:`import numpy as np
x = np.array([0, np.pi / 2, np.pi])
print(np.sin(x))
print(np.cos(x))
print(np.degrees(x))`},
{cat:"numpy", title:"sum 求和", file:"np_sum.py", desc:"sum 对全部元素累加，也可以传入 dtype 指定累加过程中使用的数据类型。", code:`import numpy as np
a = np.arange(1, 11)
print(np.sum(a))
print(a.sum())
print(np.sum(a, dtype=float))`},
{cat:"numpy", title:"mean 与 median", file:"np_mean.py", desc:"平均值易被极端值拉偏，中位数更稳健，二者对比能看出数据分布形态。", code:`import numpy as np
a = np.array([1, 3, 5, 7, 100])
print(np.mean(a))
print(np.median(a))
print(np.average(a))`},
{cat:"numpy", title:"std 与 var", file:"np_std_var.py", desc:"var 是方差而 std 是其平方根，两者衡量数据围绕均值的离散程度大小。", code:`import numpy as np
a = np.array([2, 4, 4, 4, 5, 5, 7, 9])
print(np.var(a))
print(np.std(a))
print(np.round(np.std(a), 4))`},
{cat:"numpy", title:"max 与 min", file:"np_max_min.py", desc:"max 和 min 返回极值，ptp 直接给出极差也就是最大值与最小值之差。", code:`import numpy as np
a = np.array([[3, 8], [5, 1]])
print(np.max(a), np.min(a))
print(a.max(), a.min())
print(np.ptp(a))`},
{cat:"numpy", title:"axis 参数求和", file:"np_axis_sum.py", desc:"axis 等于零按列压缩行求和，axis 等于一则按行压缩列求和，留空则全求和。", code:`import numpy as np
a = np.arange(6).reshape(2, 3)
print(a)
print(a.sum(axis=0))
print(a.sum(axis=1))
print(a.sum())`},
{cat:"numpy", title:"axis 求均值", file:"np_axis_mean.py", desc:"mean 等聚合函数都支持 axis 参数，keepdims 为真时保留维度便于广播。", code:`import numpy as np
a = np.arange(1, 7).reshape(2, 3)
print(a.mean(axis=0))
print(a.mean(axis=1))
print(a.mean(axis=1, keepdims=True))`},
{cat:"numpy", title:"argmax 与 argmin", file:"np_argmax.py", desc:"argmax 和 argmin 返回极值下标，配合 axis 可定位每行每列的最值。", code:`import numpy as np
a = np.array([3, 9, 2, 7])
print(np.argmax(a))
print(np.argmin(a))
b = a.reshape(2, 2)
print(np.argmax(b, axis=1))`},
{cat:"numpy", title:"cumsum 累加", file:"np_cumsum.py", desc:"cumsum 返回逐元素累加序列，cumprod 则是累乘，axis 可指定累加方向。", code:`import numpy as np
a = np.array([1, 2, 3, 4])
print(np.cumsum(a))
print(np.cumprod(a))
b = np.arange(6).reshape(2, 3)
print(b.cumsum(axis=1))`},
{cat:"numpy", title:"concatenate 拼接", file:"np_concat.py", desc:"concatenate 沿指定轴把多个数组首尾相连，其余各维长度必须完全一致。", code:`import numpy as np
a = np.array([[1, 2], [3, 4]])
b = np.array([[5, 6]])
print(np.concatenate([a, b], axis=0))
c = np.array([[7], [8]])
print(np.concatenate([a, c], axis=1))`},
{cat:"numpy", title:"vstack 垂直堆叠", file:"np_vstack.py", desc:"vstack 把一维数组当作行依次向下堆成二维矩阵，是拼装特征矩阵的常用手段。", code:`import numpy as np
a = np.array([1, 2, 3])
b = np.array([4, 5, 6])
c = np.array([7, 8, 9])
print(np.vstack([a, b, c]))
print(np.vstack([a, b]).shape)`},
{cat:"numpy", title:"hstack 水平堆叠", file:"np_hstack.py", desc:"hstack 沿第二轴横向拼接数组，一维数组直接首尾相接而二维则按列扩展。", code:`import numpy as np
a = np.array([1, 2])
b = np.array([3, 4])
print(np.hstack([a, b]))
m = np.array([[1], [2]])
print(np.hstack([m, m]))`},
{cat:"numpy", title:"split 拆分数组", file:"np_split.py", desc:"split 把数组按份数或切分点拆成多段，axis 决定沿行还是沿列切开。", code:`import numpy as np
a = np.arange(12)
parts = np.split(a, 3)
print(parts)
print(np.split(a, [3, 7]))
b = np.arange(6).reshape(2, 3)
print(np.split(b, 3, axis=1))`},
{cat:"numpy", title:"转置 T 属性", file:"np_transpose.py", desc:"T 属性与 transpose 方法都能交换轴顺序，二维数组行列互换后形状也随之变化。", code:`import numpy as np
a = np.arange(6).reshape(2, 3)
print(a.T)
print(a.T.shape)
print(a.transpose())
print(np.transpose(a).shape)`},
{cat:"numpy", title:"dot 矩阵乘法", file:"np_dot.py", desc:"dot 按线性代数规则做矩阵乘法，左行右列对应元素相乘再求和得到结果。", code:`import numpy as np
a = np.array([[1, 2], [3, 4]])
b = np.array([[5, 6], [7, 8]])
print(np.dot(a, b))
print(a.dot(b))
print(a.dot(b).shape)`},
{cat:"numpy", title:"@ 运算符乘法", file:"np_matmul.py", desc:"at 符号是矩阵乘法的运算符写法，形状必须满足前列数等于后行数才能相乘。", code:`import numpy as np
a = np.arange(6).reshape(2, 3)
b = np.arange(6).reshape(3, 2)
print(a @ b)
print((a @ b).shape)
print(b @ a)`},
{cat:"numpy", title:"dot 与星号区别", file:"np_dot_star.py", desc:"星号是逐元素相乘而 dot 是矩阵乘法，方阵上两者结果往往完全不同要注意区分。", code:`import numpy as np
a = np.array([[1, 2], [3, 4]])
print(a * a)
print(a @ a)
print(np.dot(a, a))`},
{cat:"numpy", title:"seed 固定随机数", file:"np_seed.py", desc:"seed 设定随机种子后同一序列可复现，验证实验效果时能保证结果稳定一致。", code:`import numpy as np
np.random.seed(0)
a = np.random.rand(3)
np.random.seed(0)
b = np.random.rand(3)
print(a)
print(b)
print(np.allclose(a, b))`},
{cat:"numpy", title:"rand 均匀随机数", file:"np_rand.py", desc:"rand 生成零到一之间均匀分布的随机小数，参数直接给各维长度即可。", code:`import numpy as np
np.random.seed(42)
a = np.random.rand(2, 3)
print(np.round(a, 3))
print(a.shape)
print(np.round(np.random.rand(4), 2))`},
{cat:"numpy", title:"randn 标准正态", file:"np_randn.py", desc:"randn 生成标准正态随机数，均值为零标准差为一，样本量大时统计量接近理论值。", code:`import numpy as np
np.random.seed(1)
a = np.random.randn(1000)
print(np.round(a.mean(), 3))
print(np.round(a.std(), 3))
print(a.shape)`},
{cat:"numpy", title:"randint 随机整数", file:"np_randint.py", desc:"randint 生成区间内随机整数，下界可取上界不取，size 参数决定输出形状。", code:`import numpy as np
np.random.seed(7)
a = np.random.randint(0, 10, size=6)
print(a)
print(np.random.randint(1, 7, size=(2, 3)))`},
{cat:"numpy", title:"choice 随机抽样", file:"np_choice.py", desc:"choice 按给定概率或均匀分布从数组抽样，把 replace 设为假可实现不放回抽样。", code:`import numpy as np
np.random.seed(3)
names = np.array([10, 20, 30, 40])
print(np.random.choice(names, 2))
print(np.random.choice(names, 4, replace=False))
print(np.random.choice(names, 3, p=[0.1, 0.2, 0.3, 0.4]))`},
{cat:"numpy", title:"normal 正态分布", file:"np_normal.py", desc:"normal 可自定义均值和标准差生成正态样本，常用于模拟真实业务数据。", code:`import numpy as np
np.random.seed(5)
a = np.random.normal(10, 2, 5)
print(np.round(a, 3))
print(np.round(np.random.normal(size=3), 3))`},
{cat:"numpy", title:"shuffle 原地打乱", file:"np_shuffle.py", desc:"shuffle 在原数组上直接打乱元素顺序，没有返回值，洗牌后原变量已被修改。", code:`import numpy as np
np.random.seed(11)
a = np.arange(6)
np.random.shuffle(a)
print(a)
print(sorted(a.tolist()) == list(range(6)))`},
{cat:"numpy", title:"permutation 重排", file:"np_permutation.py", desc:"permutation 返回打乱顺序的新数组而不改动原数据，也可用来生成随机排列。", code:`import numpy as np
np.random.seed(2)
a = np.arange(5)
b = np.random.permutation(a)
print(a)
print(b)
print(np.random.permutation(4))`},
{cat:"numpy", title:"linspace 生成坐标", file:"np_coord.py", desc:"linspace 生成等距横坐标再逐点计算函数值，是画曲线前必备的坐标构造步骤。", code:`import numpy as np
x = np.linspace(0, 2 * np.pi, 5)
y = np.sin(x)
print(np.round(x, 3))
print(np.round(y, 3))
print(x.size, y.size)`},
{cat:"numpy", title:"unique 去重", file:"np_unique.py", desc:"unique 返回排序后的唯一元素，同时可统计每个值出现次数得到频次表。", code:`import numpy as np
a = np.array([3, 1, 3, 2, 1, 5])
print(np.unique(a))
vals, counts = np.unique(a, return_counts=True)
print(vals, counts)`},
{cat:"numpy", title:"sort 排序", file:"np_sort.py", desc:"sort 返回升序排列的副本而不修改原数组，逆序时可用反向切片再翻转一次。", code:`import numpy as np
a = np.array([3, 1, 4, 1, 5])
print(np.sort(a))
print(np.sort(a)[::-1])
print(a)`},
{cat:"numpy", title:"argsort 排序索引", file:"np_argsort.py", desc:"argsort 给出排序后元素在原数组中的位置索引，用它可以反向还原排序结果。", code:`import numpy as np
a = np.array([30, 10, 20])
idx = np.argsort(a)
print(idx)
print(a[idx])
print(np.sort(a))`},
{cat:"numpy", title:"sort 沿轴排序", file:"np_sort_axis.py", desc:"排序函数同样接受 axis 参数，可以只对每一行或每一列内部元素单独排序。", code:`import numpy as np
a = np.array([[3, 1, 2], [6, 5, 4]])
print(np.sort(a, axis=1))
print(np.sort(a, axis=0))
print(a.argsort(axis=1))`},
{cat:"numpy", title:"clip 截断数值", file:"np_clip.py", desc:"clip 把超出上下界的值压到边界上，常用于限制异常值对后续计算的影响。", code:`import numpy as np
a = np.array([-3, 0, 5, 12])
print(np.clip(a, 0, 10))
print(np.clip(a, 1, 4))
print(a.clip(min=2))`},
{cat:"numpy", title:"round 四舍五入", file:"np_round.py", desc:"round 按小数位数取整，floor 向下取整而 ceil 向上取整，三者对比含义清晰。", code:`import numpy as np
a = np.array([1.234, 2.567, -3.499])
print(np.round(a))
print(np.round(a, 1))
print(np.round(a, 2))
print(np.floor(a), np.ceil(a))`},
{cat:"numpy", title:"abs 与 sign", file:"np_abs.py", desc:"abs 取绝对值，sign 返回正负一或零表示符号，negative 则取相反数。", code:`import numpy as np
a = np.array([-1, 2, -3.5])
print(np.abs(a))
print(np.sign(a))
print(np.negative(a))`},
{cat:"numpy", title:"isnan 与 isinf", file:"np_isnan.py", desc:"isnan 判断缺失值，isinf 判断无穷大，isfinite 可同时排除两者。", code:`import numpy as np
a = np.array([1, np.nan, np.inf])
print(np.isnan(a))
print(np.isinf(a))
print(np.isfinite(a))`},
{cat:"numpy", title:"处理 nan 缺失值", file:"np_nan_handle.py", desc:"普通求和遇到 nan 会全部变成 nan，先定位再赋值填充是常见的数据清洗套路。", code:`import numpy as np
a = np.array([1.0, np.nan, 3.0])
print(a.sum())
print(np.nansum(a))
mask = np.isnan(a)
a[mask] = 0
print(a)`},
{cat:"numpy", title:"nanmean 忽略缺失", file:"np_nanmean.py", desc:"带 nan 前缀的聚合函数会跳过缺失值，适合真实数据集中存在空值的场景。", code:`import numpy as np
a = np.array([1.0, np.nan, 3.0, np.nan])
print(np.nanmean(a))
print(np.nanmax(a))
print(np.nanstd(a))`},
{cat:"numpy", title:"视图与副本", file:"np_view.py", desc:"切片得到的是视图与原数组共享内存，改动一处另一处数值也会随之变化。", code:`import numpy as np
a = np.arange(5)
b = a[1:4]
b[0] = 100
print(a)
print(b.base is a)`},
{cat:"numpy", title:"copy 深拷贝", file:"np_copy.py", desc:"copy 复制出独立内存的新数组，修改副本时原数组数据完全不受影响。", code:`import numpy as np
a = np.arange(4)
b = a.copy()
b[0] = 99
print(a)
print(b)
print(a is b)`},
{cat:"numpy", title:"savetxt 保存数据", file:"np_savetxt.py", desc:"savetxt 把数组存成文本文件，delimiter 指定分隔符，fmt 控制格式。", code:`import numpy as np
a = np.arange(6).reshape(2, 3)
np.savetxt("out.csv", a, delimiter=",", fmt="%d")
b = np.loadtxt("out.csv", delimiter=",")
print(b)
print(b.shape)`},
{cat:"numpy", title:"loadtxt 读取数据", file:"np_loadtxt.py", desc:"loadtxt 从文本流读取数值矩阵，空白字符与逗号分隔都能自动解析成二维数组。", code:`import numpy as np
import io
text = io.StringIO("1 2 3" + chr(10) + "4 5 6")
a = np.loadtxt(text)
print(a)
print(a.shape)`},
{cat:"numpy", title:"一维转二维", file:"np_to_2d.py", desc:"newaxis 在指定位置插入长度为 1 的新轴，可把一维向量变成立式列向量。", code:`import numpy as np
a = np.arange(6)
b = a[:, np.newaxis]
print(b.shape)
print(b)
print(b.ravel().shape)`},
{cat:"numpy", title:"标准差标准化", file:"np_zscore.py", desc:"减去均值再除以标准差即得零均值单位方差的标准化数据，手写两行即可实现。", code:`import numpy as np
a = np.array([2.0, 4.0, 6.0, 8.0])
z = (a - a.mean()) / a.std()
print(np.round(z, 4))
print(np.round(z.mean(), 6))
print(np.round(z.std(), 6))`},
{cat:"numpy", title:"最小最大归一化", file:"np_minmax.py", desc:"用最小值最大值做线性变换可把数据压缩到零一区间，注意分母不能为零。", code:`import numpy as np
a = np.array([10, 20, 30, 40])
n = (a - a.min()) / (a.max() - a.min())
print(n)
print(n.min(), n.max())`},
{cat:"numpy", title:"corrcoef 相关系数", file:"np_corrcoef.py", desc:"corrcoef 计算皮尔逊相关系数矩阵，对角线恒为一，非对角元素反映线性相关强弱。", code:`import numpy as np
x = np.array([1, 2, 3, 4, 5])
y = np.array([2, 4, 5, 4, 5])
r = np.corrcoef(x, y)
print(np.round(r, 4))
print(np.round(np.corrcoef(x, x)[0, 1], 4))`},
{cat:"numpy", title:"polyfit 多项式拟合", file:"np_polyfit.py", desc:"polyfit 用最小二乘法拟合多项式系数，次数越高越贴合但也越容易过拟合。", code:`import numpy as np
x = np.array([0, 1, 2, 3, 4])
y = np.array([1, 3, 5, 7, 9])
p = np.polyfit(x, y, 1)
print(np.round(p, 4))
print(np.round(np.polyval(p, 5), 4))`},
{cat:"numpy", title:"polyval 拟合预测", file:"np_polyval.py", desc:"polyval 把拟合得到的系数代入多项式求值，可对训练点外的位置做预测。", code:`import numpy as np
x = np.array([0, 1, 2, 3])
y = np.array([0, 1, 4, 9])
p = np.polyfit(x, y, 2)
print(np.round(p, 3))
print(np.round(np.polyval(p, x), 3))`},
{cat:"numpy", title:"interp 线性插值", file:"np_interp.py", desc:"interp 在已知样本点之间线性插值补全空缺，超出区间则取边界值作为结果。", code:`import numpy as np
x = np.array([0, 1, 2])
y = np.array([0, 10, 20])
print(np.interp(0.5, x, y))
print(np.interp([0.25, 1.5], x, y))`},
{cat:"numpy", title:"手写欧氏距离", file:"np_euclid.py", desc:"差平方求和再开方就是两点间欧氏距离，linalg 的 norm 给出同样计算捷径。", code:`import numpy as np
a = np.array([1, 2, 3])
b = np.array([4, 6, 3])
d = np.sqrt(np.sum((a - b) ** 2))
print(d)
print(np.linalg.norm(a - b))`},
{cat:"numpy", title:"转置后矩阵乘法", file:"np_trans_dot.py", desc:"用矩阵与其转置相乘可得到对称的格拉姆矩阵，常用来计算特征相似度。", code:`import numpy as np
a = np.arange(6).reshape(2, 3)
b = np.arange(6).reshape(3, 2)
print((a @ b).shape)
print((a.T @ a).shape)
print(a.T @ a)`},
{cat:"numpy", title:"取行与取列", file:"np_row_col.py", desc:"二维数组用单个下标取整行，冒号占位取整列，双下标则精确定位到某个元素。", code:`import numpy as np
a = np.arange(12).reshape(3, 4)
print(a[1])
print(a[:, 2])
print(a[1, 2])
print(a[-1, -1])`},
{cat:"numpy", title:"reshape 自动推断", file:"np_reshape_minus1.py", desc:"一维转多维时把某一维写成负一，numpy 会依据元素总数自动算出该维长度。", code:`import numpy as np
a = np.arange(24)
print(a.reshape(4, -1).shape)
print(a.reshape(-1, 3).shape)
print(a.reshape(2, 3, -1).shape)`},
{cat:"numpy", title:"shape 与 size", file:"np_attrs.py", desc:"shape 是各维长度元组，size 是元素总个数，ndim 表示数组的维数层数。", code:`import numpy as np
a = np.arange(12).reshape(3, 4)
print(a.shape)
print(a.size)
print(a.ndim)
print(a.dtype)`},
{cat:"numpy", title:"字节数 itemsize", file:"np_itemsize.py", desc:"itemsize 是单个元素占用字节数，nbytes 是整个数组的字节总量。", code:`import numpy as np
a = np.zeros((2, 3), dtype=np.float64)
print(a.itemsize)
print(a.nbytes)
print(a.size * a.itemsize)`},
{cat:"numpy", title:"内存共享检测", file:"np_shares_memory.py", desc:"shares_memory 判断两数组是否指向同一块数据，reshape 结果与源共享。", code:`import numpy as np
a = np.arange(6)
b = a.reshape(2, 3)
b[0, 0] = 99
print(a)
print(np.shares_memory(a, b))`},
{cat:"numpy", title:"列向量广播", file:"np_col_broadcast.py", desc:"列向量与行向量相加会扩展成乘法表式的二维结果，是理解广播的核心例子。", code:`import numpy as np
col = np.array([[1], [2], [3]])
row = np.array([10, 20, 30])
print(col + row)
print((col + row).shape)`},
{cat:"numpy", title:"log10 计算", file:"np_log10.py", desc:"log10 和 log2 分别取不同底的对数，log1p 对小数值计算更稳定避免精度损失。", code:`import numpy as np
a = np.array([1, 10, 100, 1000])
print(np.log10(a))
print(np.log2(a))
print(np.log1p(np.array([0.0, 1.0])))`},
{cat:"numpy", title:"power 幂运算", file:"np_power.py", desc:"power 支持任意次幂，指数取零点五等价于开方，也可用双星号运算符替代。", code:`import numpy as np
a = np.array([1, 2, 3, 4])
print(np.power(a, 2))
print(np.power(a, 0.5))
print(a ** 3)
print(np.round(np.sqrt(a), 3))`},
{cat:"numpy", title:"数组比较运算", file:"np_compare.py", desc:"比较运算符逐元素返回布尔数组，array_equal 则一次性判断两个数组是否完全相同。", code:`import numpy as np
a = np.array([1, 5, 3])
b = np.array([2, 5, 1])
print(a > b)
print(a == b)
print(np.array_equal(a, [1, 5, 3]))`},
{cat:"numpy", title:"any 与 all", file:"np_any_all.py", desc:"any 判断是否存在真值，all 要求全部为真，配合条件表达式可做整体校验。", code:`import numpy as np
a = np.array([1, 0, 3])
print(a.any())
print(a.all())
print(np.any(a > 2), np.all(a > 0))`},
{cat:"numpy", title:"nonzero 非零索引", file:"np_nonzero.py", desc:"nonzero 返回非零元素的位置元组，可直接用来提取满足条件的元素值。", code:`import numpy as np
a = np.array([0, 3, 0, 5])
print(np.nonzero(a))
print(a[np.nonzero(a)])
idx = np.where(a > 0)
print(idx[0])`},
{cat:"numpy", title:"矩阵对角线", file:"np_diag.py", desc:"diag 从矩阵中抽取对角线，传入一维数组则反向构造对角矩阵，trace 求迹。", code:`import numpy as np
a = np.arange(9).reshape(3, 3)
print(np.diag(a))
print(np.trace(a))
print(np.diag(np.diag(a)))`},
{cat:"numpy", title:"column_stack 拼列", file:"np_column_stack.py", desc:"column_stack 把多个一维数组按列拼成二维矩阵，等价于堆叠后再转置。", code:`import numpy as np
a = np.array([1, 2, 3])
b = np.array([4, 5, 6])
m = np.column_stack([a, b])
print(m)
print(m.shape)
print(np.stack([a, b], axis=1).shape)`},
{cat:"numpy", title:"随机矩阵统计", file:"np_random_stat.py", desc:"按列求均值与标准差是做特征统计的常见操作，axis 参数决定统计方向。", code:`import numpy as np
np.random.seed(2024)
m = np.random.randn(4, 3)
print(np.round(m.mean(axis=0), 3))
print(np.round(m.std(axis=0), 3))
print(np.round(m.sum(axis=1), 3))`}
);
