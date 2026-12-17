window.PY_LESSONS = window.PY_LESSONS || [];
window.PY_LESSONS.push(
{cat:"python", title:"列表推导式过滤偶数", file:"lc_filter.py", desc:"用一行推导式完成遍历加条件过滤，比 for 循环简洁高效。", code:`nums = [1, 2, 3, 4, 5, 6]
evens = [n for n in nums if n % 2 == 0]
print(evens)`},
{cat:"python", title:"字典推导式生成税后价格", file:"dict_comp_tax.py", desc:"在原价字典上做一次映射运算，揭示字典推导式的键值变换写法。", code:`prices = {"apple": 5, "pear": 3}
taxed = {k: round(v * 1.1, 2) for k, v in prices.items()}
print(taxed)`},
{cat:"python", title:"元组解包读取坐标", file:"tuple_unpack.py", desc:"把元组一次性拆成多个变量，避免用下标逐个取值，代码更易读。", code:`point = (3, 7)
x, y = point
total = x + y
print(x, y, total)`},
{cat:"python", title:"集合去重统计标签", file:"set_unique.py", desc:"利用集合元素唯一的特性快速去掉重复项并查看去重后的数量。", code:`tags = ["a", "b", "a", "c", "b"]
unique = set(tags)
print(len(unique))
print(sorted(unique))`},
{cat:"python", title:"切片反转与截取", file:"slice_reverse.py", desc:"切片的负步长可以反转序列，起止下标则用于取出前若干项。", code:`data = [10, 20, 30, 40]
reversed_data = data[::-1]
print(reversed_data)
head = data[:2]
print(head)`},
{cat:"python", title:"切片步长抽取偶数位", file:"slice_step.py", desc:"用冒号加步长的方式隔项取样，是序列切片的常用参数组合。", code:`values = list(range(10))
every_two = values[::2]
middle = values[2:6]
print(every_two)
print(middle)`},
{cat:"python", title:"字符串大小写转换", file:"str_case.py", desc:"演示字符串内置的大小写转换方法，返回新的字符串对象。", code:`text = "Data Science"
print(text.lower())
print(text.upper())
print(text.title())`},
{cat:"python", title:"字符串分割与拼接", file:"str_split_join.py", desc:"按分隔符把字符串拆成列表，再用连接方法重新拼成文本。", code:`line = "a,b,c,d"
parts = line.split(",")
joined = "-".join(parts)
print(parts)
print(joined)`},
{cat:"python", title:"函数默认参数求幂", file:"func_default.py", desc:"为函数参数设置默认值，调用时省略该参数就使用默认值计算。", code:`def power(base, exp=2):
    return base ** exp

print(power(3))
print(power(2, 5))`},
{cat:"python", title:"lambda 作为排序键", file:"lambda_sortkey.py", desc:"把匿名函数传给排序键，按元组的第二个元素确定先后顺序。", code:`pairs = [("b", 2), ("a", 3), ("c", 1)]
ordered = sorted(pairs, key=lambda p: p[1])
print(ordered)`},
{cat:"python", title:"map 批量计算平方", file:"map_square.py", desc:"用 map 把函数作用到每个元素上，再转成列表得到结果。", code:`nums = [1, 2, 3, 4]
squares = list(map(lambda n: n * n, nums))
print(squares)`},
{cat:"python", title:"filter 筛选正数", file:"filter_positive.py", desc:"filter 保留让函数返回真的元素，从而过滤掉零和负数。", code:`nums = [-3, 0, 4, 7, -1]
positives = list(filter(lambda n: n > 0, nums))
print(positives)`},
{cat:"python", title:"enumerate 同时取下标", file:"enum_index.py", desc:"遍历时同时拿到序号和元素，省去手动维护计数变量。", code:`names = ["ann", "bob", "cara"]
for i, name in enumerate(names):
    print(i, name)`},
{cat:"python", title:"zip 并行遍历两组数据", file:"zip_pairs.py", desc:"zip 把两个等长序列配对，循环中一次解包两个对应的值。", code:`names = ["ann", "bob"]
scores = [88, 92]
for name, score in zip(names, scores):
    print(name, score)
pairs = list(zip(names, scores))
print(pairs)`},
{cat:"python", title:"异常捕获避免除零崩溃", file:"try_divide.py", desc:"用 try 与 except 捕获除零异常，让函数返回安全默认值。", code:`def safe_div(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None

print(safe_div(6, 0))
print(safe_div(6, 3))`},
{cat:"python", title:"finally 保证收尾执行", file:"try_finally.py", desc:"无论是否发生异常，finally 中的代码都会被执行一次。", code:`data = []
try:
    data.append(1)
    print(data)
finally:
    print("done")`},
{cat:"python", title:"读取文本文件全部内容", file:"file_read.py", desc:"用 with 打开文件保证自动关闭，再一次性读出全部文本。", code:`with open("notes.txt", "r", encoding="utf-8") as f:
    text = f.read()
print(len(text))
print(text.strip())`},
{cat:"python", title:"逐行写入文本文件", file:"file_write.py", desc:"把列表中的每一行依次写进文件，print 的文件参数可指定目标。", code:`lines = ["first", "second", "third"]
with open("out.txt", "w", encoding="utf-8") as f:
    for line in lines:
        print(line, file=f)
print("saved")`},
{cat:"python", title:"定义点类与初始化方法", file:"class_point.py", desc:"通过初始化方法给对象绑定属性，再用实例访问这些属性。", code:`class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

p = Point(2, 5)
print(p.x, p.y)`},
{cat:"python", title:"类方法计算正方形面积", file:"class_area.py", desc:"把边长存为实例属性，用方法封装面积公式并输出结果。", code:`class Square:
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side * self.side

print(Square(4).area())`},
{cat:"python", title:"数据类定义一条记录", file:"dc_record.py", desc:"用装饰器自动生成初始化方法，减少样板代码并便于打印。", code:`from dataclasses import dataclass

@dataclass
class Record:
    name: str
    value: int

r = Record("a", 1)
print(r)`},
{cat:"python", title:"装饰器包裹函数加提示", file:"deco_timer.py", desc:"在装饰器中包裹原函数，调用前额外打印一行提示信息。", code:`def trace(func):
    def wrapper(n):
        print("calling")
        return func(n)
    return wrapper
@trace
def double(n):
    return n * 2
print(double(4))`},
{cat:"python", title:"生成器逐个产出数字", file:"gen_count.py", desc:"yield 让函数变成生成器，每取一次才继续往后执行。", code:`def count_up(n):
    i = 1
    while i <= n:
        yield i
        i += 1

for value in count_up(3):
    print(value)`},
{cat:"python", title:"生成器表达式求和", file:"gen_expr.py", desc:"把小括号推导式当作惰性序列，交给求和函数一次消费。", code:`nums = [1, 2, 3, 4]
gen = (n * n for n in nums)
print(sum(gen))
total = sum(n * n for n in nums)
print(total)`},
{cat:"python", title:"Counter 统计词频", file:"counter_words.py", desc:"用计数器一次得到各元素出现次数，并取出出现最多的项。", code:`from collections import Counter

words = ["a", "b", "a", "c", "a"]
counts = Counter(words)
print(counts["a"])
print(counts.most_common(1))`},
{cat:"python", title:"默认字典按键分组", file:"default_dict.py", desc:"缺失键自动创建列表，避免分组时反复判断键是否存在。", code:`from collections import defaultdict

pairs = [("a", 1), ("b", 2), ("a", 3)]
groups = defaultdict(list)
for key, value in pairs:
    groups[key].append(value)
print(dict(groups))`},
{cat:"python", title:"deque 实现队列出入", file:"deque_queue.py", desc:"双端队列在两端插入删除都很快，适合做先进先出队列。", code:`from collections import deque

queue = deque([1, 2, 3])
queue.append(4)
queue.popleft()
print(list(queue))`},
{cat:"python", title:"生成全部两两组合", file:"itertools_comb.py", desc:"组合函数按顺序给出任意两个元素配对，结果不含重复排列。", code:`from itertools import combinations

letters = ["a", "b", "c"]
pairs = list(combinations(letters, 2))
print(pairs)`},
{cat:"python", title:"itertools 计算累计和", file:"itertools_acc.py", desc:"累计和函数依次输出前缀和，省去手写循环累加的过程。", code:`from itertools import accumulate

nums = [1, 2, 3, 4]
running = list(accumulate(nums))
print(running)`},
{cat:"python", title:"json 序列化字典", file:"json_dump.py", desc:"把字典转成 JSON 字符串，关闭转义可保留中文原样输出。", code:`import json

data = {"name": "ann", "score": 90}
text = json.dumps(data, ensure_ascii=False)
print(text)`},
{cat:"python", title:"json 反序列化取字段", file:"json_load.py", desc:"把 JSON 字符串解析回字典，再按键取出数值做运算。", code:`import json

text = '{"a": 1, "b": 2}'
obj = json.loads(text)
print(obj["a"] + obj["b"])`},
{cat:"python", title:"csv 读取为二维列表", file:"csv_read.py", desc:"用 csv 读取器按行解析表格文件，得到由行组成的列表。", code:`import csv

with open("data.csv", newline="") as f:
    reader = csv.reader(f)
    rows = list(reader)
print(rows[:2])`},
{cat:"python", title:"csv 写入多行数据", file:"csv_write.py", desc:"用 csv 写入器把二维列表批量写进文件，自动处理分隔。", code:`import csv

rows = [["name", "score"], ["ann", 90], ["bob", 85]]
with open("out.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerows(rows)
print("ok")`},
{cat:"python", title:"正则查找全部匹配", file:"re_find.py", desc:"查找字符串中所有出现的固定片段，返回匹配结果列表。", code:`import re

text = "abc ab aab cab"
hits = re.findall("ab", text)
print(hits)
print(len(hits))`},
{cat:"python", title:"正则替换分隔符", file:"re_sub.py", desc:"用替换函数把旧的连接符换成新的，得到规整的文本。", code:`import re

text = "a-b-c"
result = re.sub("-", "_", text)
print(result)`},
{cat:"python", title:"获取今天的日期", file:"dt_today.py", desc:"调用日期类的今天方法，再按标准格式输出年月日信息。", code:`from datetime import date

today = date.today()
print(today.isoformat())
print(today.year, today.month)`},
{cat:"python", title:"日期时间格式化输出", file:"dt_format.py", desc:"用格式化占位符把日期对象转成想要的字符串样式。", code:`from datetime import datetime

now = datetime(2024, 5, 1, 12, 30)
print(now.strftime("%Y-%m-%d"))
print(now.strftime("%H:%M"))`},
{cat:"python", title:"计算两个日期天数差", file:"dt_delta.py", desc:"日期相减得到时间间隔对象，读取天数即两个日期的差。", code:`from datetime import date

start = date(2024, 1, 1)
end = date(2024, 1, 31)
delta = end - start
print(delta.days)`},
{cat:"python", title:"函数添加类型注解", file:"type_hint.py", desc:"给参数和返回值标注类型，提升可读性并便于静态检查。", code:`def average(nums: list) -> float:
    return sum(nums) / len(nums)

scores = [80, 90, 100]
print(average(scores))`},
{cat:"python", title:"用 math 模块求平方根", file:"math_sqrt.py", desc:"导入数学模块后调用开方函数，批量计算列表元素的根。", code:`import math

values = [4, 9, 16]
roots = [math.sqrt(v) for v in values]
print(roots)
print(math.pi)`},
{cat:"python", title:"递归实现阶乘", file:"rec_fact.py", desc:"函数内部调用自身并把规模缩小，直到到达终止条件。", code:`def fact(n):
    if n <= 1:
        return 1
    return n * fact(n - 1)

print(fact(5))`},
{cat:"python", title:"递归求列表元素之和", file:"rec_sum.py", desc:"每次取首元素加上剩余列表的和，空列表作为终止条件。", code:`def total(nums):
    if not nums:
        return 0
    return nums[0] + total(nums[1:])

print(total([1, 2, 3, 4]))`},
{cat:"python", title:"按字典字段排序记录", file:"sort_key.py", desc:"指定键函数后排序会按该字段比较，避免手写比较逻辑。", code:`rows = [{"name": "ann", "age": 30}, {"name": "bob", "age": 25}]
rows.sort(key=lambda r: r["age"])
print(rows[0]["name"])`},
{cat:"python", title:"二分查找有序列表", file:"bin_search.py", desc:"在有序序列上不断折半缩小范围，用对数级步数定位目标。", code:`def find(nums, target):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return mid
        low, high = (mid + 1, high) if nums[mid] < target else (low, mid - 1)
    return -1
print(find([1, 3, 5, 7, 9], 7))`},
{cat:"python", title:"去重同时保留原顺序", file:"dedup_order.py", desc:"借助集合记录已出现的元素，按原顺序筛出首次出现项。", code:`def dedup(items):
    seen = set()
    result = []
    for item in items:
        if item not in seen:
            seen.add(item)
            result.append(item)
    return result
print(dedup([3, 1, 3, 2, 1]))`},
{cat:"python", title:"计算列表的平均值", file:"stat_mean.py", desc:"先求和再除以长度，得到平均数并四舍五入保留小数位。", code:`nums = [4, 8, 15, 16, 23, 42]
total = sum(nums)
count = len(nums)
mean = total / count
print(round(mean, 2))`},
{cat:"python", title:"求最大值最小值与极差", file:"stat_range.py", desc:"用内置最大值最小值函数，再做差得到数据的取值范围。", code:`scores = [72, 88, 95, 61]
highest = max(scores)
lowest = min(scores)
spread = highest - lowest
print(highest, lowest, spread)`},
{cat:"python", title:"参数类型与范围校验", file:"validate_age.py", desc:"先检查类型再检查取值范围，不合法时主动抛出异常。", code:`def check_age(age):
    if not isinstance(age, int):
        raise TypeError("age must be int")
    if age < 0 or age > 150:
        raise ValueError("age out of range")
    return True
print(check_age(30))`},
{cat:"python", title:"列表推导式扁平化", file:"flatten_list.py", desc:"双层推导式先遍历子列表再遍历元素，一步压平嵌套。", code:`nested = [[1, 2], [3, 4], [5]]
flat = [x for row in nested for x in row]
print(flat)
print(len(flat))`},
{cat:"python", title:"按键累加分组统计", file:"group_sum.py", desc:"以键为索引累加数值，把多行明细汇总成每组的合计。", code:`from collections import defaultdict

rows = [("a", 3), ("b", 5), ("a", 7)]
totals = defaultdict(int)
for key, value in rows:
    totals[key] += value
print(dict(totals))`},
{cat:"python", title:"f-string 格式化小数", file:"fmt_fstring.py", desc:"在占位符中指定小数位数，输出对齐整洁的展示文本。", code:`name = "ann"
score = 91.5
line = f"{name} scored {score:.1f}"
print(line)`},
{cat:"python", title:"列表追加与插入元素", file:"list_append.py", desc:"在尾部追加元素并用插入方法在开头放入新值查看效果。", code:`nums = []
for i in range(5):
    nums.append(i * i)
print(nums)
nums.insert(0, 100)
print(nums[:3])`},
{cat:"python", title:"双星号合并字典", file:"dict_merge.py", desc:"用解包语法把两个字典的键值合并，同键以后者为准。", code:`a = {"x": 1, "y": 2}
b = {"y": 3, "z": 4}
merged = {**a, **b}
print(merged)`},
{cat:"python", title:"遍历字典键值对", file:"dict_items.py", desc:"通过条目视图同时取出键和值，再对数值列求和。", code:`scores = {"ann": 90, "bob": 85}
for name, score in scores.items():
    print(name, score)
total = sum(scores.values())
print(total)`},
{cat:"python", title:"元组解包与索引读取", file:"tuple_index.py", desc:"元组创建后不可修改，可用解包或下标读取其中的值。", code:`pair = ("ann", 30)
name, age = pair
print(name, age)
print(len(pair))
print(pair[1])`},
{cat:"python", title:"集合交并差运算", file:"set_ops.py", desc:"用运算符求交集并集与差集，快速比较两组元素关系。", code:`a = {1, 2, 3, 4}
b = {3, 4, 5}
print(a & b)
print(a | b)
print(a - b)`},
{cat:"python", title:"字符串替换与计数", file:"str_replace.py", desc:"替换指定的子串并统计某字符出现次数，均返回新值。", code:`text = "hello world"
updated = text.replace("world", "python")
print(updated)
print(text.count("o"))`},
{cat:"python", title:"按后缀筛选文件名", file:"str_suffix.py", desc:"用后缀判断方法过滤列表，挑出指定类型的文件名字符串。", code:`files = ["a.csv", "b.txt", "c.csv"]
csv_files = [f for f in files if f.endswith(".csv")]
print(csv_files)`},
{cat:"python", title:"去除空白并转整数", file:"str_strip.py", desc:"先用去空白方法清理输入，再转成整数参与算术运算。", code:`raw = "  42  "
value = int(raw.strip())
print(value + 1)
print(raw.lstrip())`},
{cat:"python", title:"列表原地排序", file:"list_sort.py", desc:"排序方法直接修改原列表，还可指定是否需要降序排列。", code:`nums = [5, 2, 9, 1]
nums.sort()
print(nums)
nums.sort(reverse=True)
print(nums)`},
{cat:"python", title:"列表反转与弹出末尾", file:"list_reverse.py", desc:"反转会改变原列表顺序，弹出则取出并删除最后一个元素。", code:`items = [1, 2, 3, 4]
items.reverse()
print(items)
first = items.pop()
print(first, items)`},
{cat:"python", title:"函数一次返回多个值", file:"func_multi.py", desc:"把多个结果打包成元组返回，调用处解包成多个变量。", code:`def stats(nums):
    return min(nums), max(nums), sum(nums)

low, high, total = stats([4, 8, 2])
print(low, high, total)`},
{cat:"python", title:"可变参数的求和函数", file:"func_args.py", desc:"星号参数把任意数量的实参收集成元组，交给求和函数。", code:`def total(*nums):
    return sum(nums)

print(total(1, 2, 3))
print(total(4, 5))`},
{cat:"python", title:"关键字参数拼接文本", file:"func_kwargs.py", desc:"双星号把命名参数收成字典，再遍历拼成键值文本。", code:`def build(**options):
    return ", ".join(f"{k}={v}" for k, v in options.items())

print(build(size=3, color="red"))`},
{cat:"python", title:"按多字段排序元组", file:"lambda_multi.py", desc:"键函数返回元组，用取负数值和名字实现稳定的多级排序。", code:`rows = [("ann", 90), ("bob", 90), ("cara", 85)]
rows.sort(key=lambda r: (-r[1], r[0]))
print(rows)`},
{cat:"python", title:"map 同时处理两个列表", file:"map_two.py", desc:"传入两个序列时，映射函数会按位置成对取参数计算。", code:`a = [1, 2, 3]
b = [10, 20, 30]
sums = list(map(lambda x, y: x + y, a, b))
print(sums)`},
{cat:"python", title:"用 zip 构造字典", file:"zip_dict.py", desc:"把键列表和值列表配对，可直接交给字典构造出映射。", code:`names = ["ann", "bob"]
scores = [88, 92]
result = dict(zip(names, scores))
print(result)
print(list(result.keys()))`},
{cat:"python", title:"枚举指定起始编号", file:"enum_start.py", desc:"起始参数让序号从指定值开始，输出常常需要从一开始。", code:`items = ["a", "b", "c"]
for i, item in enumerate(items, start=1):
    print(i, item)`},
{cat:"python", title:"循环内逐个处理异常", file:"try_value.py", desc:"在循环中捕获类型转换异常，跳过脏数据后继续求和。", code:`texts = ["12", "abc", "7"]
total = 0
for text in texts:
    try:
        total += int(text)
    except ValueError:
        print("skip", text)
print(total)`},
{cat:"python", title:"余额不足时抛出异常", file:"raise_error.py", desc:"在业务判断中主动抛出异常，由调用方捕获并打印提示。", code:`def withdraw(balance, amount):
    if amount > balance:
        raise ValueError("insufficient funds")
    return balance - amount
try:
    print(withdraw(100, 150))
except ValueError as err:
    print(err)`},
{cat:"python", title:"统计文件有效行数", file:"file_lines.py", desc:"逐行读取文件并跳过空白行，统计真正有内容的行数。", code:`count = 0
with open("notes.txt", "r", encoding="utf-8") as f:
    for line in f:
        if line.strip():
            count += 1
print(count)`},
{cat:"python", title:"追加模式写入日志", file:"file_append.py", desc:"以追加模式打开文件不会覆盖旧内容，适合记录运行日志。", code:`with open("log.txt", "a", encoding="utf-8") as f:
    print("run started", file=f)
with open("log.txt", "r", encoding="utf-8") as f:
    print(f.read().strip())`},
{cat:"python", title:"类属性与实例属性", file:"class_attr.py", desc:"类属性被所有实例共享，实例属性则在初始化时各自绑定。", code:`class Model:
    version = "1.0"

    def __init__(self, name):
        self.name = name

m = Model("linear")
print(Model.version, m.name)`},
{cat:"python", title:"静态方法做数值归一化", file:"class_static.py", desc:"静态方法不需要实例参数，适合放与对象状态无关的工具函数。", code:`class Utils:
    @staticmethod
    def normalize(value):
        return round(value / 100, 2)

print(Utils.normalize(85))`},
{cat:"python", title:"数据类可变默认值", file:"dc_default.py", desc:"列表类型默认值要用工厂函数生成，避免实例之间共享同一对象。", code:`from dataclasses import dataclass, field
@dataclass
class Sample:
    name: str
    weights: list = field(default_factory=list)

s = Sample("a")
s.weights.append(0.5)
print(s)`},
{cat:"python", title:"装饰器把结果转大写", file:"deco_upper.py", desc:"装饰器包裹原函数并对返回值再做处理，逻辑与业务解耦。", code:`def uppercase(func):
    def wrapper(text):
        return func(text).upper()
    return wrapper
@uppercase
def greet(name):
    return "hello " + name
print(greet("ann"))`},
{cat:"python", title:"生成器分块处理数据", file:"gen_chunks.py", desc:"按固定大小切片并逐个产出，避免一次性加载全部数据。", code:`def chunks(items, size):
    for i in range(0, len(items), size):
        yield items[i:i + size]

data = list(range(7))
for part in chunks(data, 3):
    print(part)`},
{cat:"python", title:"Counter 取前两名", file:"counter_top.py", desc:"最常见方法按次数倒序返回若干项，可直接解包使用。", code:`from collections import Counter

votes = ["py", "r", "py", "sql", "py", "r"]
counts = Counter(votes)
for name, times in counts.most_common(2):
    print(name, times)`},
{cat:"python", title:"deque 两端插入弹出", file:"deque_ends.py", desc:"在双端队列左右两侧插值，再分别从两端取出元素。", code:`from collections import deque

dq = deque([1, 2, 3])
dq.appendleft(0)
dq.append(4)
print(list(dq))
print(dq.pop(), dq.popleft())`},
{cat:"python", title:"itertools 相邻分组", file:"itertools_group.py", desc:"分组函数把连续相同的元素聚在一起，输出键和分组长度。", code:`from itertools import groupby

data = [1, 1, 2, 3, 3]
for key, group in groupby(data):
    print(key, len(list(group)))`},
{cat:"python", title:"字典列表的 JSON 转换", file:"json_rows.py", desc:"把由字典组成的列表序列化为文本，再解析回来统计条数。", code:`import json

rows = [{"id": 1}, {"id": 2}]
text = json.dumps(rows)
print(text)
back = json.loads(text)
print(len(back))`},
{cat:"python", title:"csv 按表头读成字典", file:"csv_dict.py", desc:"字典读取器用首行当键，让每行数据都能按键取值。", code:`import csv

with open("data.csv", newline="") as f:
    rows = list(csv.DictReader(f))
print(rows[0])`},
{cat:"python", title:"正则匹配开头筛选", file:"re_match.py", desc:"匹配函数从字符串开头比较模式，可用于筛选特定前缀。", code:`import re

lines = ["ab12", "cd34", "ab56"]
hits = [s for s in lines if re.match("ab", s)]
print(hits)`},
{cat:"python", title:"解析日期时间字符串", file:"dt_parse.py", desc:"按格式把文本解析成日期对象，再取出其中的字段值。", code:`from datetime import datetime

text = "2024-03-15 08:30"
dt = datetime.strptime(text, "%Y-%m-%d %H:%M")
print(dt.year, dt.hour)`},
{cat:"python", title:"带注解的带默认值函数", file:"type_default.py", desc:"参数注解配合默认值，让函数签名自带说明与兜底行为。", code:`def scale(value: float, factor: float = 2.0) -> float:
    return value * factor

print(scale(3.5))
print(scale(1.0, 10.0))`},
{cat:"python", title:"导入模块并起别名", file:"import_alias.py", desc:"给导入的统计模块起短别名，调用时书写更简洁。", code:`import statistics as st

nums = [2, 4, 4, 6, 8]
print(st.mean(nums))
print(st.median(nums))`},
{cat:"python", title:"递归生成斐波那契数列", file:"rec_fib.py", desc:"用两个更小规模的结果相加，递归地得到数列的各项。", code:`def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print([fib(i) for i in range(8)])`},
{cat:"python", title:"排序后取最大的几项", file:"sort_top.py", desc:"降序排序后切片取出前三名，也演示取最小值的方法。", code:`nums = [3, 1, 4, 1, 5]
top = sorted(nums, reverse=True)[:3]
print(top)
print(sorted(nums)[0])`},
{cat:"python", title:"bisect 定位插入位置", file:"bisect_pos.py", desc:"二分定位函数返回目标应插入的下标，可据此读取元素。", code:`import bisect

nums = [1, 3, 5, 7, 9]
pos = bisect.bisect_left(nums, 5)
print(pos)
print(nums[pos])`},
{cat:"python", title:"统计指定值出现次数", file:"count_item.py", desc:"用计数方法得到某值出现次数，再用推导式统计满足条件的个数。", code:`data = [1, 2, 2, 3, 2]
value = 2
print(data.count(value))
print(len([x for x in data if x > 1]))`},
{cat:"python", title:"手写函数求中位数", file:"stat_median.py", desc:"排序后按长度奇偶分情况取中间值，偶数时取两数平均。", code:`def median(nums):
    ordered = sorted(nums)
    mid = len(ordered) // 2
    if len(ordered) % 2 == 0:
        return (ordered[mid - 1] + ordered[mid]) / 2
    return ordered[mid]
print(median([3, 1, 7]))
print(median([1, 2, 3, 4]))`},
{cat:"python", title:"校验数值是否在区间内", file:"validate_range.py", desc:"用连续比较写法判断区间，再过滤出合法的分数列表。", code:`def in_range(value, low=0, high=100):
    return low <= value <= high

scores = [88, 101, -5, 60]
valid = [s for s in scores if in_range(s)]
print(valid)`},
{cat:"python", title:"递归压平多层嵌套列表", file:"flatten_rec.py", desc:"判断元素是否为列表，是就递归展开，否则收集到结果。", code:`def flat(items):
    result = []
    for item in items:
        if isinstance(item, list):
            result.extend(flat(item))
        else:
            result.append(item)
    return result
print(flat([1, [2, [3, 4]], 5]))`},
{cat:"python", title:"按长度给单词分组", file:"group_len.py", desc:"用默认字典按长度建桶，把单词依次放进对应的列表。", code:`words = ["ann", "bob", "alice", "eve", "cara"]
by_len = {}
for w in words:
    by_len.setdefault(len(w), []).append(w)
print(by_len)`},
{cat:"python", title:"用格式化输出百分比", file:"fmt_percent.py", desc:"百分比格式符自动乘以百并加号，适合展示完成比例。", code:`done = 7
total = 20
rate = done / total
print(f"{rate:.1%}")
print(f"{done}/{total}")`},
{cat:"python", title:"找出最大值所在下标", file:"list_argmax.py", desc:"把下标序列交给最大值函数并按值比较，得到位置。", code:`scores = [72, 95, 88]
best = max(range(len(scores)), key=scores.__getitem__)
print(best, scores[best])`},
{cat:"python", title:"字典按值倒序输出", file:"dict_sort_val.py", desc:"把条目转成列表后用值作键排序，得到分数排行榜。", code:`scores = {"ann": 90, "bob": 75, "cara": 88}
ordered = sorted(scores.items(), key=lambda kv: kv[1], reverse=True)
for name, score in ordered:
    print(name, score)`},
{cat:"python", title:"遍历元组列表求总分", file:"tuple_loop.py", desc:"循环中直接解包每个元组，累加分数同时打印姓名。", code:`rows = [("ann", 90), ("bob", 85)]
total = 0
for name, score in rows:
    total += score
    print(name, score)
print(total)`},
{cat:"python", title:"集合交集与不相交判断", file:"set_intersect.py", desc:"交集运算取出共同成员，不相交方法判断两组是否无重合。", code:`a = {"ann", "bob", "cara"}
b = {"bob", "cara", "dan"}
common = a & b
print(sorted(common))
print(a.isdisjoint({"zoe"}))`},
{cat:"python", title:"字符串切片与倒序", file:"str_slice.py", desc:"用下标区间取出子串，负下标和负步长可反向截取。", code:`text = "data science"
print(text[0:4])
print(text[-7:])
print(text[::-1])`},
{cat:"python", title:"推导式中的条件表达式", file:"lc_cond.py", desc:"把三元表达式放进推导式，按奇偶给每个数字打标签。", code:`nums = list(range(10))
labels = ["even" if n % 2 == 0 else "odd" for n in nums]
print(labels)`},
{cat:"python", title:"字典推导式反转键值", file:"dict_comp_rev.py", desc:"交换键和值构造新字典，再用原来的值反查名字。", code:`scores = {"ann": 90, "bob": 85}
by_value = {v: k for k, v in scores.items()}
print(by_value[90])
print(len(by_value))`},
{cat:"python", title:"高阶函数接收函数参数", file:"func_higher.py", desc:"把函数作为参数传入，对列表元素批量套用该函数。", code:`def apply(func, nums):
    return [func(n) for n in nums]

print(apply(lambda n: n + 1, [1, 2]))
print(apply(abs, [-3, 4]))`},
{cat:"python", title:"生成器产出奇数并求和", file:"gen_odds.py", desc:"生成器只产出满足条件的数字，求和函数负责消费。", code:`def odds(limit):
    for n in range(limit):
        if n % 2 == 1:
            yield n

print(sum(odds(10)))`},
{cat:"python", title:"Counter 统计字符频率", file:"counter_chars.py", desc:"把字符串交给计数器，得到每个字符出现的次数映射。", code:`from collections import Counter

text = "abracadabra"
counts = Counter(text)
print(dict(counts))
print(counts["a"])`},
{cat:"python", title:"itertools 生成排列", file:"itertools_perm.py", desc:"排列函数考虑顺序，输出两两有序组合并查看总数。", code:`from itertools import permutations

items = ["a", "b", "c"]
pairs = list(permutations(items, 2))
print(len(pairs))
print(pairs[0])`},
{cat:"python", title:"嵌套字典的 JSON 往返", file:"json_nested.py", desc:"序列化嵌套结构后再解析回来，按键逐层取出内层列表。", code:`import json

data = {"user": {"name": "ann", "tags": ["a", "b"]}}
text = json.dumps(data)
back = json.loads(text)
print(back["user"]["tags"])`},
{cat:"python", title:"正则搜索并定位片段", file:"re_search.py", desc:"搜索函数返回首个匹配对象，可读取内容和起始位置。", code:`import re

text = "score: 95 points"
match = re.search("95", text)
print(match.start())
print(match.group())`},
{cat:"python", title:"获取日期的星期与周数", file:"dt_weekday.py", desc:"日期对象能给出星期序号和所在周次，便于做周报统计。", code:`from datetime import date

day = date(2024, 5, 1)
print(day.weekday())
print(day.isocalendar()[1])`},
{cat:"python", title:"用 typing 标注列表类型", file:"type_list.py", desc:"从类型模块导入列表类型，标注参数与返回值中的元素类型。", code:`from typing import List

def squares(nums: List[int]) -> List[int]:
    return [n * n for n in nums]

print(squares([1, 2, 3]))`}
);
