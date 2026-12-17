window.PY_LESSONS = window.PY_LESSONS || [];
window.PY_LESSONS.push(
{cat:"pandas", title:"创建 DataFrame", file:"pd_create.py", desc:"用字典构造二维表，键是列名，列表里是每一列的数据。", code:`import pandas as pd
df = pd.DataFrame({"name": ["A", "B"], "age": [20, 30]})
print(df.head())`},
{cat:"pandas", title:"创建 Series", file:"pd_series.py", desc:"Series 是一维带标签数组，由数据列表和索引一起构成。", code:`import pandas as pd
s = pd.Series([10, 20, 30], index=["a", "b", "c"])
print(s)
print(s["b"])`},
{cat:"pandas", title:"从字典建 Series", file:"pd_series_dict.py", desc:"用字典创建带标签的 Series，字典的键会自动成为索引。", code:`import pandas as pd
s = pd.Series({"数学": 88, "英语": 92})
print(s)
print(s.mean())`},
{cat:"pandas", title:"查看前几行 head", file:"pd_head.py", desc:"head 返回前若干行，默认五行，用于快速预览数据结构。", code:`import pandas as pd
df = pd.DataFrame({"x": range(10), "y": range(10, 20)})
print(df.head(3))`},
{cat:"pandas", title:"查看末尾 tail", file:"pd_tail.py", desc:"tail 返回末尾若干行，常用来查看数据最后几条记录。", code:`import pandas as pd
df = pd.DataFrame({"x": range(6), "y": range(6)})
print(df.tail(2))`},
{cat:"pandas", title:"形状与列名", file:"pd_shape.py", desc:"shape 返回数据的行列数量，columns 列出全部列名，先了解表结构。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]})
print(df.shape)
print(df.columns.tolist())`},
{cat:"pandas", title:"列的数据类型", file:"pd_dtypes.py", desc:"dtypes 查看每一列的数据类型，判断是否需要做类型转换。", code:`import pandas as pd
df = pd.DataFrame({"id": [1, 2], "name": ["A", "B"], "ok": [True, False]})
print(df.dtypes)`},
{cat:"pandas", title:"info 概览", file:"pd_info.py", desc:"info 汇总行数、列名、非空数量与类型，快速给数据做体检。", code:`import pandas as pd
df = pd.DataFrame({"id": [1, 2, 3], "score": [88.5, 91.0, 77.5]})
df.info()`},
{cat:"pandas", title:"describe 统计描述", file:"pd_describe.py", desc:"describe 输出计数、均值、标准差和四分位数等一系列描述统计。", code:`import pandas as pd
df = pd.DataFrame({"score": [88, 91, 77, 65, 95]})
print(df.describe())
print(df["score"].mean())`},
{cat:"pandas", title:"位置索引 iloc", file:"pd_iloc.py", desc:"iloc 按整数位置取行列，区间左闭右开，适合按下标访问。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]})
print(df.iloc[0, 1])
print(df.iloc[0:2])`},
{cat:"pandas", title:"标签索引 loc", file:"pd_loc.py", desc:"loc 按标签取值，行标签切片包含右端点，这点与 iloc 不同。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, 2, 3]}, index=["x", "y", "z"])
print(df.loc["y", "a"])
print(df.loc["x":"y"])`},
{cat:"pandas", title:"布尔条件过滤", file:"pd_bool_filter.py", desc:"用条件比较生成布尔掩码，再筛出满足条件的那些行。", code:`import pandas as pd
df = pd.DataFrame({"name": ["A", "B", "C"], "age": [18, 25, 32]})
adult = df[df["age"] >= 20]
print(adult)`},
{cat:"pandas", title:"多条件过滤", file:"pd_multi_filter.py", desc:"多个条件要用括号包起来，再用与或符号组合，注意优先级。", code:`import pandas as pd
df = pd.DataFrame({"age": [18, 25, 32], "city": ["北京", "上海", "北京"]})
sub = df[(df["age"] > 20) & (df["city"] == "北京")]
print(sub)`},
{cat:"pandas", title:"isin 筛选成员", file:"pd_isin.py", desc:"isin 判断列值是否属于给定集合，一次匹配多个候选取值。", code:`import pandas as pd
df = pd.DataFrame({"city": ["北京", "上海", "广州", "深圳"]})
sub = df[df["city"].isin(["北京", "深圳"])]
print(sub)`},
{cat:"pandas", title:"between 区间筛选", file:"pd_between.py", desc:"between 筛选落在闭区间内的数值，等于左右两侧都比较。", code:`import pandas as pd
df = pd.DataFrame({"score": [55, 68, 82, 91]})
mid = df[df["score"].between(60, 90)]
print(mid)`},
{cat:"pandas", title:"按列排序", file:"pd_sort_values.py", desc:"sort_values 按列排序，ascending 控制升降序，默认是按数值从小到大升序排列。", code:`import pandas as pd
df = pd.DataFrame({"name": ["A", "B", "C"], "score": [78, 95, 60]})
print(df.sort_values("score", ascending=False))`},
{cat:"pandas", title:"多列排序", file:"pd_sort_multi.py", desc:"传入列名列表实现多级排序，可以分别指定每列的升降序。", code:`import pandas as pd
df = pd.DataFrame({"city": ["北京", "上海", "北京"], "score": [80, 90, 70]})
print(df.sort_values(["city", "score"], ascending=[True, False]))`},
{cat:"pandas", title:"sort_index 索引排序", file:"pd_sort_index.py", desc:"sort_index 按索引标签排序，分组或乱序之后常用它重新整理。", code:`import pandas as pd
s = pd.Series([3, 1, 2], index=["c", "a", "b"])
print(s.sort_index())`},
{cat:"pandas", title:"rank 计算排名", file:"pd_rank.py", desc:"rank 计算排名，可以设置升降序，相同数值默认取平均名次。", code:`import pandas as pd
s = pd.Series([90, 75, 90, 60])
print(s.rank(ascending=False))`},
{cat:"pandas", title:"新增列", file:"pd_new_col.py", desc:"直接给新列名赋值即可新增列，右侧可以是表达式或标量。", code:`import pandas as pd
df = pd.DataFrame({"price": [10, 20], "qty": [3, 5]})
df["amount"] = df["price"] * df["qty"]
print(df)`},
{cat:"pandas", title:"列之间运算", file:"pd_col_math.py", desc:"列与列可直接做算术运算，也能用 axis=1 做行内横向聚合。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]})
df["sum"] = df["a"] + df["b"]
df["mean"] = df[["a", "b"]].mean(axis=1)
print(df)`},
{cat:"pandas", title:"rename 重命名", file:"pd_rename.py", desc:"rename 修改列名或索引名，会返回新对象，记得接收结果。", code:`import pandas as pd
df = pd.DataFrame({"a": [1], "b": [2]})
df = df.rename(columns={"a": "编号", "b": "数量"})
print(df.columns.tolist())`},
{cat:"pandas", title:"drop 删除列", file:"pd_drop_col.py", desc:"drop 配合 columns 参数删除指定的一列或多列，写法比 axis 更清晰。", code:`import pandas as pd
df = pd.DataFrame({"a": [1], "b": [2], "c": [3]})
df = df.drop(columns=["b"])
print(df)`},
{cat:"pandas", title:"drop 删除行", file:"pd_drop_row.py", desc:"drop 配合 index 参数按标签删除行，可以一次性删掉多行记录。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, 2, 3]}, index=["x", "y", "z"])
df = df.drop(index=["y"])
print(df)`},
{cat:"pandas", title:"insert 插入列", file:"pd_insert.py", desc:"insert 在指定位置插入新列，三个参数分别是位置、列名和数据。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, 2], "c": [3, 4]})
df.insert(1, "b", [9, 8])
print(df)`},
{cat:"pandas", title:"apply 逐行计算", file:"pd_apply.py", desc:"apply 沿行或列应用自定义函数，axis 设为 1 时表示逐行计算新值。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, 2], "b": [3, 4]})
df["total"] = df.apply(lambda r: r["a"] + r["b"], axis=1)
print(df)`},
{cat:"pandas", title:"map 映射替换", file:"pd_map.py", desc:"Series 的 map 按字典映射替换取值，没有匹配的键会变成空值。", code:`import pandas as pd
df = pd.DataFrame({"level": ["高", "低", "中"]})
m = {"高": 3, "中": 2, "低": 1}
df["score"] = df["level"].map(m)
print(df)`},
{cat:"pandas", title:"元素级 map 运算", file:"pd_element_map.py", desc:"对整张表的每个元素逐个应用函数，适合做统一的小数位处理。", code:`import pandas as pd
df = pd.DataFrame({"a": [1.234, 2.345], "b": [3.456, 4.567]})
print(df.map(lambda v: round(v, 2)))`},
{cat:"pandas", title:"分组单列聚合", file:"pd_groupby.py", desc:"groupby 按列分组再调用聚合函数，得到每个分组的汇总值。", code:`import pandas as pd
df = pd.DataFrame({"city": ["北京", "北京", "上海"], "sales": [10, 20, 30]})
print(df.groupby("city")["sales"].sum())`},
{cat:"pandas", title:"分组多列聚合", file:"pd_groupby_multi.py", desc:"传入多个列名形成多级分组，结果的索引会变成多层索引。", code:`import pandas as pd
df = pd.DataFrame({"city": ["北京", "北京", "上海"], "year": [2023, 2023, 2023], "sales": [10, 20, 30]})
g = df.groupby(["city", "year"])["sales"].sum()
print(g)`},
{cat:"pandas", title:"agg 多函数聚合", file:"pd_agg.py", desc:"agg 一次传入多个聚合函数，同时输出多种统计指标结果。", code:`import pandas as pd
df = pd.DataFrame({"city": ["北京", "北京", "上海"], "sales": [10, 20, 30]})
print(df.groupby("city")["sales"].agg(["sum", "mean", "count"]))`},
{cat:"pandas", title:"transform 组内变换", file:"pd_transform.py", desc:"transform 返回与原始行数对齐的结果，便于把组内均值写回。", code:`import pandas as pd
df = pd.DataFrame({"city": ["北京", "北京", "上海"], "sales": [10, 20, 30]})
df["组均值"] = df.groupby("city")["sales"].transform("mean")
print(df)`},
{cat:"pandas", title:"value_counts 频次", file:"pd_value_counts.py", desc:"value_counts 统计每个取值出现的次数，默认按次数降序排列。", code:`import pandas as pd
s = pd.Series(["苹果", "香蕉", "苹果", "橙子", "苹果"])
print(s.value_counts())`},
{cat:"pandas", title:"去重与不同值计数", file:"pd_unique.py", desc:"unique 返回去重后的取值数组，nunique 返回不同值的个数统计。", code:`import pandas as pd
s = pd.Series(["a", "b", "a", "c"])
print(s.unique())
print(s.nunique())`},
{cat:"pandas", title:"isnull 缺失检查", file:"pd_isnull.py", desc:"isnull 判断每个元素是否缺失，返回与数据同形状的布尔表。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, None, 3]})
df["是否缺失"] = df["a"].isnull()
print(df)`},
{cat:"pandas", title:"dropna 删除缺失", file:"pd_dropna.py", desc:"dropna 删除含有缺失值的行，只要有任意一个空值就会被移除。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, None, 3], "b": [None, 5, 6]})
print(df.dropna())`},
{cat:"pandas", title:"fillna 填充缺失", file:"pd_fillna.py", desc:"fillna 用指定值填充缺失数据，可以填标量、字典或者前值。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, None, 3]})
df["a"] = df["a"].fillna(0)
print(df)`},
{cat:"pandas", title:"ffill 前向填充", file:"pd_ffill.py", desc:"ffill 用上方最近的非空值向下填充，适合时间序列补缺失。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, None, None, 4]})
df["a"] = df["a"].ffill()
print(df)`},
{cat:"pandas", title:"interpolate 插值", file:"pd_interpolate.py", desc:"interpolate 按线性关系插值填补缺失，结果比直接填常数更平滑。", code:`import pandas as pd
df = pd.DataFrame({"a": [1.0, None, 3.0]})
df["a"] = df["a"].interpolate()
print(df)`},
{cat:"pandas", title:"duplicated 重复判断", file:"pd_duplicated.py", desc:"duplicated 标记重复行，默认保留第一次出现，返回一列布尔值。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, 1, 2], "b": ["x", "x", "y"]})
df["重复"] = df.duplicated()
print(df)`},
{cat:"pandas", title:"整体重复行去重", file:"pd_drop_duplicates.py", desc:"drop_duplicates 删除完全重复的行，默认只保留第一次出现的记录。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, 1, 2], "b": ["x", "x", "y"]})
print(df.drop_duplicates())`},
{cat:"pandas", title:"按多列去重", file:"pd_dedup_multi.py", desc:"用 subset 指定判断重复的列，只按关键字段去重更符合业务。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, 1, 2], "b": ["x", "y", "x"]})
print(df.drop_duplicates(subset=["a"]))`},
{cat:"pandas", title:"replace 值替换", file:"pd_replace.py", desc:"replace 按字典批量替换取值，常用于清洗分类标签的写法。", code:`import pandas as pd
df = pd.DataFrame({"level": ["A", "B", "C"]})
df["level"] = df["level"].replace({"A": "优", "B": "良", "C": "中"})
print(df)`},
{cat:"pandas", title:"cut 等距分箱", file:"pd_cut.py", desc:"cut 按自定义边界把连续值分箱，还能给每个箱起中文标签。", code:`import pandas as pd
df = pd.DataFrame({"score": [55, 68, 82, 91]})
df["等级"] = pd.cut(df["score"], bins=[0, 60, 80, 100], labels=["差", "中", "优"])
print(df)`},
{cat:"pandas", title:"qcut 等频分箱", file:"pd_qcut.py", desc:"qcut 按分位数等频分箱，让每组里的样本数量大致相同。", code:`import pandas as pd
df = pd.DataFrame({"income": [3000, 5000, 8000, 12000, 20000]})
df["档位"] = pd.qcut(df["income"], q=2, labels=["低", "高"])
print(df)`},
{cat:"pandas", title:"merge 内连接", file:"pd_merge_inner.py", desc:"merge 内连接只保留两张表键都能匹配上的行，相当于取交集。", code:`import pandas as pd
a = pd.DataFrame({"id": [1, 2], "name": ["A", "B"]})
b = pd.DataFrame({"id": [2, 3], "score": [90, 80]})
print(pd.merge(a, b, on="id", how="inner"))`},
{cat:"pandas", title:"merge 左连接", file:"pd_merge_left.py", desc:"左连接保留左表全部行，右表没有匹配的位置补上空值。", code:`import pandas as pd
a = pd.DataFrame({"id": [1, 2], "name": ["A", "B"]})
b = pd.DataFrame({"id": [2, 3], "score": [90, 80]})
print(pd.merge(a, b, on="id", how="left"))`},
{cat:"pandas", title:"concat 纵向拼接", file:"pd_concat.py", desc:"concat 沿行方向把多个表上下堆叠，ignore_index 为真时会重建连续行号。", code:`import pandas as pd
a = pd.DataFrame({"x": [1, 2]})
b = pd.DataFrame({"x": [3, 4]})
print(pd.concat([a, b], ignore_index=True))`},
{cat:"pandas", title:"join 索引连接", file:"pd_join.py", desc:"join 按索引对齐合并两张表，适合索引一致的数据横向拼接。", code:`import pandas as pd
a = pd.DataFrame({"x": [1, 2]}, index=["r1", "r2"])
b = pd.DataFrame({"y": [10, 20]}, index=["r1", "r2"])
print(a.join(b))`},
{cat:"pandas", title:"pivot_table 透视表", file:"pd_pivot.py", desc:"pivot_table 按行列两个维度交叉汇总，是透视分析的常用工具。", code:`import pandas as pd
df = pd.DataFrame({"city": ["北京", "北京", "上海"], "year": [2023, 2024, 2023], "sales": [10, 20, 30]})
pt = pd.pivot_table(df, index="city", columns="year", values="sales", aggfunc="sum")
print(pt)`},
{cat:"pandas", title:"melt 逆透视", file:"pd_melt.py", desc:"melt 把宽表转成长表，id_vars 指定需要原样保留的标识列，方便逐行分析。", code:`import pandas as pd
df = pd.DataFrame({"name": ["A", "B"], "语文": [88, 90], "数学": [92, 85]})
print(pd.melt(df, id_vars="name", var_name="科目", value_name="分数"))`},
{cat:"pandas", title:"crosstab 交叉表", file:"pd_crosstab.py", desc:"crosstab 统计两个分类变量的交叉频次，直接得到列联表。", code:`import pandas as pd
df = pd.DataFrame({"city": ["北京", "北京", "上海"], "level": ["高", "低", "高"]})
print(pd.crosstab(df["city"], df["level"]))`},
{cat:"pandas", title:"corr 相关系数", file:"pd_corr.py", desc:"corr 计算数值列之间的相关系数矩阵，判断线性相关的强弱。", code:`import pandas as pd
df = pd.DataFrame({"x": [1, 2, 3, 4], "y": [2, 4, 6, 8]})
print(df.corr())`},
{cat:"pandas", title:"cov 协方差", file:"pd_cov.py", desc:"cov 计算协方差矩阵，反映两个变量共同变化的方向和程度。", code:`import pandas as pd
df = pd.DataFrame({"x": [1, 2, 3], "y": [2, 4, 7]})
print(df.cov())`},
{cat:"pandas", title:"rolling 移动平均", file:"pd_rolling.py", desc:"rolling 构造滑动窗口再计算统计量，最常用于算移动平均线。", code:`import pandas as pd
s = pd.Series([10, 20, 30, 40, 50])
print(s.rolling(window=3).mean())`},
{cat:"pandas", title:"resample 重采样", file:"pd_resample.py", desc:"resample 按时间频率重新采样，比如把每天的数据汇成两天。", code:`import pandas as pd
idx = pd.date_range("2024-01-01", periods=6, freq="D")
s = pd.Series([1, 2, 3, 4, 5, 6], index=idx)
print(s.resample("2D").sum())`},
{cat:"pandas", title:"to_datetime 转时间", file:"pd_to_datetime.py", desc:"to_datetime 把字符串转成时间类型，之后就能用 dt 访问器提取各种字段。", code:`import pandas as pd
s = pd.Series(["2024-01-02", "2024-02-15"])
print(pd.to_datetime(s).dt.month)`},
{cat:"pandas", title:"dt 提取年月日", file:"pd_dt.py", desc:"dt 访问器可以提取年、月、日等时间成分并生成新的列。", code:`import pandas as pd
df = pd.DataFrame({"date": ["2024-03-05", "2024-04-10"], "value": [1, 2]})
df["date"] = pd.to_datetime(df["date"])
df["year"] = df["date"].dt.year
df["month"] = df["date"].dt.month
print(df)`},
{cat:"pandas", title:"str.contains 包含", file:"pd_str_contains.py", desc:"str.contains 判断文本中是否包含指定子串，返回一列布尔结果。", code:`import pandas as pd
df = pd.DataFrame({"name": ["张伟", "李娜", "王张"]})
sub = df[df["name"].str.contains("张")]
print(sub)`},
{cat:"pandas", title:"str.split 拆分", file:"pd_str_split.py", desc:"str.split 按分隔符拆分字符串，expand 为真时直接展开成多列数据。", code:`import pandas as pd
df = pd.DataFrame({"code": ["A-01", "B-02"]})
df[["类别", "编号"]] = df["code"].str.split("-", expand=True)
print(df)`},
{cat:"pandas", title:"str.len 文本长度", file:"pd_str_len.py", desc:"str.len 计算字符串的字符长度，可用于筛出过短的异常文本。", code:`import pandas as pd
df = pd.DataFrame({"name": ["张三", "李四光"]})
df["长度"] = df["name"].str.len()
print(df)`},
{cat:"pandas", title:"set_index 设置索引", file:"pd_set_index.py", desc:"set_index 把某一列设为行索引，便于按标签快速取出数据。", code:`import pandas as pd
df = pd.DataFrame({"name": ["A", "B"], "score": [88, 92]})
df = df.set_index("name")
print(df.loc["B"])`},
{cat:"pandas", title:"reset_index 重置", file:"pd_reset_index.py", desc:"reset_index 把索引还原成普通的数据列，drop 控制是否丢弃旧的索引。", code:`import pandas as pd
df = pd.DataFrame({"score": [88, 92]}, index=["A", "B"])
df = df.reset_index()
print(df.columns.tolist())`},
{cat:"pandas", title:"nlargest 取最大行", file:"pd_nlargest.py", desc:"nlargest 直接取某列最大的若干行，比先排序再截断更简洁。", code:`import pandas as pd
df = pd.DataFrame({"name": ["A", "B", "C"], "score": [70, 95, 88]})
print(df.nlargest(2, "score"))`},
{cat:"pandas", title:"nsmallest 取最小行", file:"pd_nsmallest.py", desc:"nsmallest 取某列最小的若干行，常用来找最差的几条记录。", code:`import pandas as pd
df = pd.DataFrame({"name": ["A", "B", "C"], "score": [70, 95, 88]})
print(df.nsmallest(2, "score"))`},
{cat:"pandas", title:"sample 随机抽样", file:"pd_sample.py", desc:"sample 可以随机抽取若干行做样本，random_state 让每次结果可复现。", code:`import pandas as pd
df = pd.DataFrame({"x": range(5), "y": range(5, 10)})
print(df.sample(n=2, random_state=1))`},
{cat:"pandas", title:"to_csv 导出", file:"pd_to_csv.py", desc:"to_csv 把表格导出成 CSV 文件，把 index 设为假就不会写出行号列。", code:`import pandas as pd
df = pd.DataFrame({"name": ["A", "B"], "score": [88, 92]})
df.to_csv("out.csv", index=False)
print("已导出 out.csv")`},
{cat:"pandas", title:"astype 转换列类型", file:"pd_astype.py", desc:"astype 转换列的数据类型，字符串先转整数才能正确求和。", code:`import pandas as pd
df = pd.DataFrame({"num": ["1", "2", "3"]})
df["num"] = df["num"].astype(int)
print(df["num"].sum())`},
{cat:"pandas", title:"clip 数值截断", file:"pd_clip.py", desc:"clip 把超出上下界的值压到边界内，用来处理极端异常值。", code:`import pandas as pd
s = pd.Series([-5, 20, 150])
print(s.clip(lower=0, upper=100))`},
{cat:"pandas", title:"idxmax 与 idxmin", file:"pd_idxmax.py", desc:"idxmax 返回最大值对应的索引标签，idxmin 返回最小值的标签。", code:`import pandas as pd
s = pd.Series([70, 95, 88], index=["A", "B", "C"])
print(s.idxmax())
print(s.idxmin())`},
{cat:"pandas", title:"cumsum 累计求和", file:"pd_cumsum.py", desc:"cumsum 计算累计和，每一行输出从开头到当前位置的总和。", code:`import pandas as pd
s = pd.Series([10, 20, 30])
print(s.cumsum())`},
{cat:"pandas", title:"diff 差分", file:"pd_diff.py", desc:"diff 计算相邻行的差值，默认与上一行相减，得到变化量。", code:`import pandas as pd
s = pd.Series([100, 120, 90, 130])
print(s.diff())`},
{cat:"pandas", title:"shift 位移", file:"pd_shift.py", desc:"shift 把数据沿索引方向整体位移，常用于计算同比和环比。", code:`import pandas as pd
s = pd.Series([1, 2, 3, 4])
print(s.shift(1))`},
{cat:"pandas", title:"query 表达式查询", file:"pd_query.py", desc:"query 用字符串表达式筛选数据，写法比布尔索引更简洁易读。", code:`import pandas as pd
df = pd.DataFrame({"city": ["北京", "上海"], "sales": [10, 20]})
print(df.query("sales > 15"))`},
{cat:"pandas", title:"assign 链式新增", file:"pd_assign.py", desc:"assign 在链式调用中新增列并返回新表，不会改动原始数据。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, 2], "b": [3, 4]})
df = df.assign(total=df["a"] + df["b"])
print(df)`},
{cat:"pandas", title:"分组占比计算", file:"pd_group_ratio.py", desc:"先分组求和再除以总和，得到每个分组占整体的比例大小。", code:`import pandas as pd
df = pd.DataFrame({"city": ["北京", "北京", "上海"], "sales": [10, 30, 20]})
g = df.groupby("city")["sales"].sum()
print(g / g.sum())`},
{cat:"pandas", title:"read_csv 读取文件", file:"pd_read_csv.py", desc:"read_csv 把 CSV 文件读成 DataFrame，是数据分析流程中导入数据的第一个环节。", code:`import pandas as pd
df = pd.DataFrame({"name": ["A"], "score": [88]})
df.to_csv("data.csv", index=False)
print(pd.read_csv("data.csv"))`},
{cat:"pandas", title:"选择多列", file:"pd_select_cols.py", desc:"用列名列表一次选择多列，返回只包含这些列的新子集。", code:`import pandas as pd
df = pd.DataFrame({"a": [1], "b": [2], "c": [3]})
print(df[["a", "c"]])`},
{cat:"pandas", title:"loc 行列切片", file:"pd_loc_slice.py", desc:"loc 同时指定行标签和列标签的区间，一次取出需要的子表。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]}, index=["x", "y", "z"])
print(df.loc["x":"y", "a":"b"])`},
{cat:"pandas", title:"iloc 切片取行", file:"pd_iloc_slice.py", desc:"iloc 用整数切片取行，再配合列位置取出想要的那一列。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]})
print(df.iloc[:2, 0])`},
{cat:"pandas", title:"过滤后再选列", file:"pd_filter_cols.py", desc:"loc 结合布尔掩码和列名列表，先筛行再选列一步就能完成。", code:`import pandas as pd
df = pd.DataFrame({"name": ["A", "B"], "age": [18, 30], "score": [80, 95]})
print(df.loc[df["age"] > 20, ["name", "score"]])`},
{cat:"pandas", title:"分组取前几行", file:"pd_group_head.py", desc:"先排序再按组取 head，就能拿到每组销售额最高的记录。", code:`import pandas as pd
df = pd.DataFrame({"city": ["北京", "北京", "上海"], "sales": [10, 20, 30]})
print(df.sort_values("sales", ascending=False).groupby("city").head(1))`},
{cat:"pandas", title:"空值占比统计", file:"pd_null_ratio.py", desc:"isnull 之后求均值，得到每列缺失比例，快速评估数据质量。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, None, 3], "b": [None, None, 6]})
print(df.isnull().mean())`},
{cat:"pandas", title:"统一大小写", file:"pd_str_case.py", desc:"str.upper 与 str.lower 用来统一英文文本大小写，方便后续做文本比对。", code:`import pandas as pd
df = pd.DataFrame({"code": ["ab", "Cd"]})
df["upper"] = df["code"].str.upper()
df["lower"] = df["code"].str.lower()
print(df)`},
{cat:"pandas", title:"字符串替换", file:"pd_str_replace.py", desc:"str.replace 删除或替换文本中的字符，常用来清理多余空格。", code:`import pandas as pd
df = pd.DataFrame({"name": ["张 三", "李 四"]})
df["name"] = df["name"].str.replace(" ", "")
print(df)`},
{cat:"pandas", title:"日期差值计算", file:"pd_dt_diff.py", desc:"两列时间相减得到时间差，再用 dt.days 取出相隔的天数。", code:`import pandas as pd
df = pd.DataFrame({"start": ["2024-01-01"], "end": ["2024-01-11"]})
df["start"] = pd.to_datetime(df["start"])
df["end"] = pd.to_datetime(df["end"])
df["days"] = (df["end"] - df["start"]).dt.days
print(df)`},
{cat:"pandas", title:"按周汇总", file:"pd_resample_week.py", desc:"resample 用周频率汇总，可以把每天的数据压缩成每周数据。", code:`import pandas as pd
idx = pd.date_range("2024-01-01", periods=14, freq="D")
s = pd.Series(range(14), index=idx)
print(s.resample("W").sum())`},
{cat:"pandas", title:"自定义聚合函数", file:"pd_agg_custom.py", desc:"agg 也能接收自定义函数，这里计算最大值减最小值的极差。", code:`import pandas as pd
df = pd.DataFrame({"city": ["北京", "北京", "上海"], "sales": [10, 20, 30]})
def spread(x):
    return x.max() - x.min()
print(df.groupby("city")["sales"].agg(spread))`},
{cat:"pandas", title:"分位数计算", file:"pd_quantile.py", desc:"quantile 一次输出多个分位点的值，帮助了解数据的分布形态。", code:`import pandas as pd
s = pd.Series([1, 2, 3, 4, 5])
print(s.quantile([0.25, 0.5, 0.75]))`},
{cat:"pandas", title:"cummax 累计最大", file:"pd_cummax.py", desc:"cummax 记录到当前位置为止的最大值，形成一条历史新高序列。", code:`import pandas as pd
s = pd.Series([3, 1, 5, 2])
print(s.cummax())`},
{cat:"pandas", title:"按列求和", file:"pd_sum_axis.py", desc:"sum 默认对每一列求和，把 axis 设为 1 时改为按行横向相加。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, 2], "b": [3, 4]})
print(df.sum())
print(df.sum(axis=1))`},
{cat:"pandas", title:"行列转置", file:"pd_transpose.py", desc:"用 T 属性实现行列转置，行和列的角色互换，宽表更好读。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, 2], "b": [3, 4]}, index=["x", "y"])
print(df.T)`},
{cat:"pandas", title:"按列分别填充", file:"pd_fillna_dict.py", desc:"fillna 传入字典，可以为不同的列分别指定不同的填充值。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, None], "b": [None, 4]})
df = df.fillna({"a": 0, "b": 9})
print(df)`},
{cat:"pandas", title:"分组计数", file:"pd_groupby_size.py", desc:"groupby 之后接 size，可以统计每个分组内部实际包含的行数。", code:`import pandas as pd
df = pd.DataFrame({"city": ["北京", "北京", "上海"]})
print(df.groupby("city").size())`},
{cat:"pandas", title:"排序后重置索引", file:"pd_sort_reset.py", desc:"排序之后用 reset_index 重建连续的行号，drop 为真时丢弃旧的索引。", code:`import pandas as pd
df = pd.DataFrame({"score": [88, 95, 70]})
df = df.sort_values("score", ascending=False).reset_index(drop=True)
print(df)`},
{cat:"pandas", title:"where 条件保留", file:"pd_where.py", desc:"where 保留满足条件的值，其余不满足的位置替换为指定内容。", code:`import pandas as pd
s = pd.Series([55, 70, 90])
print(s.where(s >= 60, 0))`},
{cat:"pandas", title:"mask 反向替换", file:"pd_mask.py", desc:"mask 与 where 正好相反，条件成立的位置会被替换成新的取值。", code:`import pandas as pd
s = pd.Series(["优", "良", "差"])
print(s.mask(s == "差", "待提高"))`},
{cat:"pandas", title:"合并重名后缀", file:"pd_merge_suffix.py", desc:"两表存在同名列时用 suffixes 加后缀，区分数据的具体来源。", code:`import pandas as pd
a = pd.DataFrame({"id": [1, 2], "score": [80, 90]})
b = pd.DataFrame({"id": [1, 2], "score": [70, 95]})
print(pd.merge(a, b, on="id", suffixes=["_期中", "_期末"]))`},
{cat:"pandas", title:"concat 横向拼接", file:"pd_concat_axis.py", desc:"把 axis 设为 1 时 concat 按列方向拼接，索引对齐后并排合并成宽表。", code:`import pandas as pd
a = pd.DataFrame({"x": [1, 2]})
b = pd.DataFrame({"y": [3, 4]})
print(pd.concat([a, b], axis=1))`},
{cat:"pandas", title:"透视表多聚合", file:"pd_pivot_agg.py", desc:"pivot_table 的 aggfunc 传入列表，就能一次同时得到求和与均值结果。", code:`import pandas as pd
df = pd.DataFrame({"city": ["北京", "北京", "上海"], "sales": [10, 20, 30]})
pt = pd.pivot_table(df, index="city", values="sales", aggfunc=["sum", "mean"])
print(pt)`},
{cat:"pandas", title:"交叉表占比", file:"pd_crosstab_norm.py", desc:"normalize 参数能把交叉表变成比例，取 index 表示按行做归一化。", code:`import pandas as pd
df = pd.DataFrame({"city": ["北京", "北京", "上海"], "level": ["高", "低", "高"]})
print(pd.crosstab(df["city"], df["level"], normalize="index"))`},
{cat:"pandas", title:"排序取最新记录", file:"pd_latest.py", desc:"按时间列排序后取末尾一行，就能得到最新的一条完整记录。", code:`import pandas as pd
df = pd.DataFrame({"date": pd.to_datetime(["2024-01-01", "2024-03-01"]), "v": [1, 2]})
print(df.sort_values("date").tail(1))`},
{cat:"pandas", title:"字符串提取数字", file:"pd_str_extract.py", desc:"str.extract 用正则分组抽取数字片段，再把它转换成整数类型。", code:`import pandas as pd
df = pd.DataFrame({"text": ["价 12 元", "价 30 元"]})
df["price"] = df["text"].str.extract("([0-9]+)")[0].astype(int)
print(df)`},
{cat:"pandas", title:"分箱后统计", file:"pd_cut_group.py", desc:"cut 分箱后按箱标签分组计数，得到每个区间的样本数量分布。", code:`import pandas as pd
df = pd.DataFrame({"score": [55, 68, 82, 91]})
df["等级"] = pd.cut(df["score"], bins=3)
print(df.groupby("等级")["score"].count())`},
{cat:"pandas", title:"原值与均线对比", file:"pd_rolling2.py", desc:"把原值和三日滑动均值并列成表，方便观察序列的平滑趋势。", code:`import pandas as pd
s = pd.Series([10, 20, 30, 40, 50])
df = pd.DataFrame({"原值": s, "均线3": s.rolling(3).mean()})
print(df)`},
{cat:"pandas", title:"分组填充均值", file:"pd_group_fill.py", desc:"用组内均值填充缺失值，比整体均值更能保留分组自身的特征。", code:`import pandas as pd
df = pd.DataFrame({"city": ["北京", "北京", "上海"], "sales": [10, None, 30]})
df["sales"] = df["sales"].fillna(df.groupby("city")["sales"].transform("mean"))
print(df)`},
{cat:"pandas", title:"索引重命名", file:"pd_index_rename.py", desc:"给 index.name 赋值即可给行索引命名，打印出来的表更易读。", code:`import pandas as pd
df = pd.DataFrame({"score": [88]}, index=["A"])
df.index.name = "姓名"
print(df)`},
{cat:"pandas", title:"列名批量修改", file:"pd_cols_map.py", desc:"遍历 columns 批量改写列名，适合统一大小写或者加前缀。", code:`import pandas as pd
df = pd.DataFrame({"a": [1], "b": [2]})
df.columns = [c.upper() for c in df.columns]
print(df.columns.tolist())`},
{cat:"pandas", title:"按指定列删空行", file:"pd_dropna_subset.py", desc:"dropna 的 subset 参数只检查指定列，按关键字段决定是否删空行。", code:`import pandas as pd
df = pd.DataFrame({"a": [1, None, 3], "b": [4, 5, None]})
print(df.dropna(subset=["a"]))`},
{cat:"pandas", title:"数值转类别型", file:"pd_astype_cat.py", desc:"astype 把整数列转成 category 类型，可以省内存并加快分组统计。", code:`import pandas as pd
df = pd.DataFrame({"code": [1, 2, 1]})
df["code"] = df["code"].astype("category")
print(df["code"].dtype)`},
{cat:"pandas", title:"分组累计求和", file:"pd_group_cumsum.py", desc:"groupby 之后用 cumsum 计算组内的累计和，结果会保留原始行数不变。", code:`import pandas as pd
df = pd.DataFrame({"city": ["北京", "北京", "上海"], "sales": [10, 20, 30]})
df["累计"] = df.groupby("city")["sales"].cumsum()
print(df)`},
{cat:"pandas", title:"组内排名", file:"pd_group_rank.py", desc:"分组之后用 rank 得到组内名次，比较个体在组中的相对位置。", code:`import pandas as pd
df = pd.DataFrame({"city": ["北京", "北京", "上海"], "sales": [10, 20, 30]})
df["排名"] = df.groupby("city")["sales"].rank(ascending=False)
print(df)`},
{cat:"pandas", title:"频次映射回原表", file:"pd_map_ratio.py", desc:"先用 value_counts 并加上 normalize 得到每行频率，再用 map 映射回原表数据。", code:`import pandas as pd
s = pd.Series(["a", "b", "a", "a"])
ratio = s.value_counts(normalize=True)
print(s.map(ratio))`},
{cat:"pandas", title:"重采样后多聚合", file:"pd_resample_agg.py", desc:"resample 之后接 agg，一次输出每个时间窗口的多种统计指标。", code:`import pandas as pd
idx = pd.date_range("2024-01-01", periods=8, freq="D")
df = pd.DataFrame({"v": range(8)}, index=idx)
print(df.resample("4D").agg(["sum", "mean"]))`},
{cat:"pandas", title:"成绩综合统计", file:"pd_summary.py", desc:"综合运用均值、排序和取最大行，完成一次小规模的成绩分析。", code:`import pandas as pd
df = pd.DataFrame({"name": ["A", "B", "C"], "score": [78, 95, 60]})
print("平均分:", round(df["score"].mean(), 2))
print("最高分行:")
print(df.nlargest(1, "score"))`}
);
