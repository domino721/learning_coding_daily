var e={"py-values-02@v1":{steps:[{line:1,vars:{nickname:`''`}},{line:2,vars:{nickname:`''`,name:`'Guest'`}},{line:3,vars:{nickname:`''`,name:`'Guest'`,count:`0`}},{line:4,vars:{nickname:`''`,name:`'Guest'`,count:`0`,shown:`0`}},{line:5,vars:{nickname:`''`,name:`'Guest'`,count:`0`,shown:`0`},out:`Guest 0
`}]},"py-values-03@v2":{code:`total = 0.1 + 0.2
print(round(total, 2) == 0.3)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{total:`0.30000000000000004`}},{line:2,vars:{total:`0.30000000000000004`},out:`True
`}]},"py-str-03@v1":{code:`raw = " kim, lee,,park "
print(" ".join(raw.split(",")).split())`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:1,vars:{raw:`' kim, lee,,park '`}},{line:2,vars:{raw:`' kim, lee,,park '`},out:`['kim', 'lee', 'park']
`}]},"py-str-04@v1":{code:`amount = 1234567.891
rate = 0.0456
print("{:,.0f} won ({:.1%})".format(amount, rate))`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{amount:`1234567.891`}},{line:2,vars:{amount:`1234567.891`,rate:`0.0456`}},{line:3,vars:{amount:`1234567.891`,rate:`0.0456`},out:`1,234,568 won (4.6%)
`}]},"py-list-01@v1":{steps:[{line:1,vars:{a:`['pen']`}},{line:2,vars:{a:`['pen', ['notebook', 'ruler']]`}},{line:3,vars:{a:`['pen', ['notebook', 'ruler']]`,b:`['pen']`}},{line:4,vars:{a:`['pen', ['notebook', 'ruler']]`,b:`['pen', 'notebook', 'ruler']`}},{line:5,vars:{a:`['pen', ['notebook', 'ruler']]`,b:`['pen', 'notebook', 'ruler']`},out:`2 3
`}]},"py-list-03@v1":{code:`base = [1, 2, 3]
alias = base
copied = base[:]
alias.append(4)
copied.append(5)
print(copied == [1, 2, 3, 5])`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{base:`[1, 2, 3]`}},{line:2,vars:{base:`[1, 2, 3]`,alias:`[1, 2, 3]`}},{line:3,vars:{base:`[1, 2, 3]`,alias:`[1, 2, 3]`,copied:`[1, 2, 3]`}},{line:4,vars:{base:`[1, 2, 3, 4]`,alias:`[1, 2, 3, 4]`,copied:`[1, 2, 3]`}},{line:5,vars:{base:`[1, 2, 3, 4]`,alias:`[1, 2, 3, 4]`,copied:`[1, 2, 3, 5]`}},{line:6,vars:{base:`[1, 2, 3, 4]`,alias:`[1, 2, 3, 4]`,copied:`[1, 2, 3, 5]`},out:`True
`}]},"py-control-04@v1":{code:`scores = [72, 55, 90]
cutoff = 60
labels = ["Retake" if s < cutoff else "Pass" for s in scores]
print(labels)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{scores:`[72, 55, 90]`}},{line:2,vars:{scores:`[72, 55, 90]`,cutoff:`60`}},{line:3,vars:{scores:`[72, 55, 90]`,cutoff:`60`}},{line:3,vars:{scores:`[72, 55, 90]`,cutoff:`60`}},{line:3,vars:{scores:`[72, 55, 90]`,cutoff:`60`}},{line:3,vars:{scores:`[72, 55, 90]`,cutoff:`60`,labels:`['Pass', 'Retake', 'Pass']`}},{line:4,vars:{scores:`[72, 55, 90]`,cutoff:`60`,labels:`['Pass', 'Retake', 'Pass']`},out:`['Pass', 'Retake', 'Pass']
`}]},"py-tuple-02@v1":{steps:[{line:1,vars:{a:`'M'`,b:`'T'`,c:`'W'`}},{line:2,vars:{a:`'T'`,b:`'W'`,c:`'M'`}},{line:3,vars:{a:`'T'`,b:`'W'`,c:`'M'`},out:`T W M
`}]},"py-tuple-03@v1":{code:`scores = [90, 72, 85, 64, 78]
first, *middle, last = sorted(scores)
print(len(middle) == 3)`,note:`Ran with correct option 3 filled into the blank.`,steps:[{line:1,vars:{scores:`[90, 72, 85, 64, 78]`}},{line:2,vars:{scores:`[90, 72, 85, 64, 78]`,first:`64`,middle:`[72, 78, 85]`,last:`90`}},{line:3,vars:{scores:`[90, 72, 85, 64, 78]`,first:`64`,middle:`[72, 78, 85]`,last:`90`},out:`True
`}]},"py-tuple-04@v1":{code:`# Create a new point with a different x and keep the original intact.
point = (3, 4)
new_x = 10
moved = (new_x,) + point[1:]
print(moved, point)`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:2,vars:{point:`(3, 4)`}},{line:3,vars:{point:`(3, 4)`,new_x:`10`}},{line:4,vars:{point:`(3, 4)`,new_x:`10`,moved:`(10, 4)`}},{line:5,vars:{point:`(3, 4)`,new_x:`10`,moved:`(10, 4)`},out:`(10, 4) (3, 4)
`}]},"py-dict-03@v1":{code:`logs = ["login", "view", "login", "buy", "view", "login"]
counts = {}
for event in logs:
    counts.update({event: counts.get(event, 0) + 1})
print(counts)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{logs:`['login', 'view', 'login', 'buy', 'view', 'login']`}},{line:2,vars:{logs:`['login', 'view', 'login', 'buy', 'view', 'login']`,counts:`{}`}},{line:3,vars:{logs:`['login', 'view', 'login', 'buy', 'view', 'login']`,counts:`{}`,event:`'login'`}},{line:4,vars:{logs:`['login', 'view', 'login', 'buy', 'view', 'login']`,counts:`{'login': 1}`,event:`'login'`}},{line:3,vars:{logs:`['login', 'view', 'login', 'buy', 'view', 'login']`,counts:`{'login': 1}`,event:`'view'`}},{line:4,vars:{logs:`['login', 'view', 'login', 'buy', 'view', 'login']`,counts:`{'login': 1, 'view': 1}`,event:`'view'`}},{line:3,vars:{logs:`['login', 'view', 'login', 'buy', 'view', 'login']`,counts:`{'login': 1, 'view': 1}`,event:`'login'`}},{line:4,vars:{logs:`['login', 'view', 'login', 'buy', 'view', 'login']`,counts:`{'login': 2, 'view': 1}`,event:`'login'`}},{line:3,vars:{logs:`['login', 'view', 'login', 'buy', 'view', 'login']`,counts:`{'login': 2, 'view': 1}`,event:`'buy'`}},{line:4,vars:{logs:`['login', 'view', 'login', 'buy', 'view', 'login']`,counts:`{'login': 2, 'view': 1, 'buy': 1}`,event:`'buy'`}},{line:3,vars:{logs:`['login', 'view', 'login', 'buy', 'view', 'login']`,counts:`{'login': 2, 'view': 1, 'buy': 1}`,event:`'view'`}},{line:4,vars:{logs:`['login', 'view', 'login', 'buy', 'view', 'login']`,counts:`{'login': 2, 'view': 2, 'buy': 1}`,event:`'view'`}},{line:3,vars:{logs:`['login', 'view', 'login', 'buy', 'view', 'login']`,counts:`{'login': 2, 'view': 2, 'buy': 1}`,event:`'login'`}},{line:4,vars:{logs:`['login', 'view', 'login', 'buy', 'view', 'login']`,counts:`{'login': 3, 'view': 2, 'buy': 1}`,event:`'login'`}},{line:3,vars:{logs:`['login', 'view', 'login', 'buy', 'view', 'login']`,counts:`{'login': 3, 'view': 2, 'buy': 1}`,event:`'login'`}},{line:5,vars:{logs:`['login', 'view', 'login', 'buy', 'view', 'login']`,counts:`{'login': 3, 'view': 2, 'buy': 1}`,event:`'login'`},out:`{'login': 3, 'view': 2, 'buy': 1}
`}]},"py-set-03@v1":{code:`yesterday = {"kim", "lee", "park"}
today = {"lee", "choi", "park"}
print(today & yesterday == {"park", "lee"})`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{yesterday:`{'park', 'lee', 'kim'}`}},{line:2,vars:{yesterday:`{'park', 'lee', 'kim'}`,today:`{'park', 'lee', 'choi'}`}},{line:3,vars:{yesterday:`{'park', 'lee', 'kim'}`,today:`{'park', 'lee', 'choi'}`},out:`True
`}]},"py-set-04@v1":{code:`# Skip completed orders and keep the rest in arrival order.
incoming = [108, 101, 105, 101, 103]
done = {101}
remaining = [n for n in incoming if not n in done]
print(remaining)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:2,vars:{incoming:`[108, 101, 105, 101, 103]`}},{line:3,vars:{incoming:`[108, 101, 105, 101, 103]`,done:`{101}`}},{line:4,vars:{incoming:`[108, 101, 105, 101, 103]`,done:`{101}`}},{line:4,vars:{incoming:`[108, 101, 105, 101, 103]`,done:`{101}`}},{line:4,vars:{incoming:`[108, 101, 105, 101, 103]`,done:`{101}`}},{line:4,vars:{incoming:`[108, 101, 105, 101, 103]`,done:`{101}`}},{line:4,vars:{incoming:`[108, 101, 105, 101, 103]`,done:`{101}`}},{line:4,vars:{incoming:`[108, 101, 105, 101, 103]`,done:`{101}`,remaining:`[108, 105, 103]`}},{line:5,vars:{incoming:`[108, 101, 105, 101, 103]`,done:`{101}`,remaining:`[108, 105, 103]`},out:`[108, 105, 103]
`}]},"py-func-03@v1":{code:`def add_item(item, cart=[]):
    cart.append(item)
    return cart

first = add_item("pen")
second = add_item("notebook")
print(add_item("ruler") == ["pen", "notebook", "ruler"])`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{add_item:`<function add_item>`}},{line:2,scope:`add_item`,vars:{item:`'pen'`,cart:`['pen']`}},{line:3,scope:`add_item`,vars:{item:`'pen'`,cart:`['pen']`},returned:`['pen']`},{line:5,vars:{add_item:`<function add_item>`,first:`['pen']`}},{line:2,scope:`add_item`,vars:{item:`'notebook'`,cart:`['pen', 'notebook']`}},{line:3,scope:`add_item`,vars:{item:`'notebook'`,cart:`['pen', 'notebook']`},returned:`['pen', 'notebook']`},{line:6,vars:{add_item:`<function add_item>`,first:`['pen', 'notebook']`,second:`['pen', 'notebook']`}},{line:2,scope:`add_item`,vars:{item:`'ruler'`,cart:`['pen', 'notebook', 'ruler']`}},{line:3,scope:`add_item`,vars:{item:`'ruler'`,cart:`['pen', 'notebook', 'ruler']`},returned:`['pen', 'notebook', 'ruler']`},{line:7,vars:{add_item:`<function add_item>`,first:`['pen', 'notebook', 'ruler']`,second:`['pen', 'notebook', 'ruler']`},out:`True
`}]},"py-star-03@v1":{code:`def connect(host, port=5432, **options):
    return host, port, options

config = {"host": "db.local", "timeout": 5}
h, p, opts = connect(**config)
print(h == "db.local")`,note:`Ran with correct option 3 filled into the blank.`,steps:[{line:1,vars:{connect:`<function connect>`}},{line:4,vars:{connect:`<function connect>`,config:`{'host': 'db.local', 'timeout': 5}`}},{line:2,scope:`connect`,vars:{host:`'db.local'`,port:`5432`,options:`{'timeout': 5}`},returned:`('db.local', 5432, {'timeout': 5})`},{line:5,vars:{connect:`<function connect>`,config:`{'host': 'db.local', 'timeout': 5}`,h:`'db.local'`,p:`5432`,opts:`{'timeout': 5}`}},{line:6,vars:{connect:`<function connect>`,config:`{'host': 'db.local', 'timeout': 5}`,h:`'db.local'`,p:`5432`,opts:`{'timeout': 5}`},out:`True
`}]},"py-star-05@v1":{code:`default = {"theme": "light", "size": 12, "lang": "ko"}
user = {"size": 14, "theme": "dark"}
merged = default | user
print(merged)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{default:`{'theme': 'light', 'size': 12, 'lang': 'ko'}`}},{line:2,vars:{default:`{'theme': 'light', 'size': 12, 'lang': 'ko'}`,user:`{'size': 14, 'theme': 'dark'}`}},{line:3,vars:{default:`{'theme': 'light', 'size': 12, 'lang': 'ko'}`,user:`{'size': 14, 'theme': 'dark'}`,merged:`{'theme': 'dark', 'size': 14, 'lang': 'ko'}`}},{line:4,vars:{default:`{'theme': 'light', 'size': 12, 'lang': 'ko'}`,user:`{'size': 14, 'theme': 'dark'}`,merged:`{'theme': 'dark', 'size': 14, 'lang': 'ko'}`},out:`{'theme': 'dark', 'size': 14, 'lang': 'ko'}
`}]},"py-star-06@v1":{code:`# Print the IDs on one line with hyphens between them.
ids = [3, 15, 42]
sep = "-"
first, *rest = ids
print(sep.join(str(n) for n in ids))`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:2,vars:{ids:`[3, 15, 42]`}},{line:3,vars:{ids:`[3, 15, 42]`,sep:`'-'`}},{line:4,vars:{ids:`[3, 15, 42]`,sep:`'-'`,first:`3`,rest:`[15, 42]`}},{line:5,vars:{ids:`[3, 15, 42]`,sep:`'-'`,first:`3`,rest:`[15, 42]`},out:`3-15-42
`}]},"py-decorator-03@v1":{code:`def log_call(func):
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper

@log_call
def pay(amount, fee=0):
    return amount + fee

print(pay(1000, fee=300), pay(amount=500))`,note:`Ran with correct option 3 filled into the blank.`,steps:[{line:1,vars:{log_call:`<function log_call>`}},{line:6,vars:{log_call:`<function log_call>`}},{line:7,vars:{log_call:`<function log_call>`}},{line:2,scope:`log_call`,vars:{func:`<function pay>`,wrapper:`<function log_call.<locals>.wrapper>`}},{line:4,scope:`log_call`,vars:{func:`<function pay>`,wrapper:`<function log_call.<locals>.wrapper>`},returned:`<function log_call.<locals>.wrapper>`},{line:6,vars:{log_call:`<function log_call>`}},{line:7,vars:{log_call:`<function log_call>`,pay:`<function log_call.<locals>.wrapper>`}},{line:8,scope:`pay`,vars:{amount:`1000`,fee:`300`},returned:`1300`},{line:3,scope:`wrapper`,vars:{args:`(1000,)`,kwargs:`{'fee': 300}`,func:`<function pay>`},returned:`1300`},{line:8,scope:`pay`,vars:{amount:`500`,fee:`0`},returned:`500`},{line:3,scope:`wrapper`,vars:{args:`()`,kwargs:`{'amount': 500}`,func:`<function pay>`},returned:`500`},{line:10,vars:{log_call:`<function log_call>`,pay:`<function log_call.<locals>.wrapper>`},out:`1300 500
`}]},"py-decorator-04@v1":{code:`def bold(func):
    def wrapper():
        return "<b>" + func() + "</b>"
    return wrapper

def italic(func):
    def wrapper():
        return "<i>" + func() + "</i>"
    return wrapper
@bold
@italic
def title():
    return "Report"
print(title())`,note:`Ran the lines in the correct order.`,steps:[{line:1,vars:{bold:`<function bold>`}},{line:6,vars:{bold:`<function bold>`,italic:`<function italic>`}},{line:10,vars:{bold:`<function bold>`,italic:`<function italic>`}},{line:11,vars:{bold:`<function bold>`,italic:`<function italic>`}},{line:12,vars:{bold:`<function bold>`,italic:`<function italic>`}},{line:7,scope:`italic`,vars:{func:`<function title>`,wrapper:`<function italic.<locals>.wrapper>`}},{line:9,scope:`italic`,vars:{func:`<function title>`,wrapper:`<function italic.<locals>.wrapper>`},returned:`<function italic.<locals>.wrapper>`},{line:11,vars:{bold:`<function bold>`,italic:`<function italic>`}},{line:2,scope:`bold`,vars:{func:`<function italic.<locals>.wrapper>`,wrapper:`<function bold.<locals>.wrapper>`}},{line:4,scope:`bold`,vars:{func:`<function italic.<locals>.wrapper>`,wrapper:`<function bold.<locals>.wrapper>`},returned:`<function bold.<locals>.wrapper>`},{line:10,vars:{bold:`<function bold>`,italic:`<function italic>`}},{line:12,vars:{bold:`<function bold>`,italic:`<function italic>`,title:`<function bold.<locals>.wrapper>`}},{line:13,scope:`title`,vars:{},returned:`'Report'`},{line:8,scope:`wrapper`,vars:{func:`<function title>`},returned:`'<i>Report</i>'`},{line:3,scope:`wrapper`,vars:{func:`<function italic.<locals>.wrapper>`},returned:`'<b><i>Report</i></b>'`},{line:14,vars:{bold:`<function bold>`,italic:`<function italic>`,title:`<function bold.<locals>.wrapper>`},out:`<b><i>Report</i></b>
`}]},"py-class-03@v1":{code:`class Cart:
    items = []

    def add(self, item):
        self.items.append(item)

a = Cart()
b = Cart()
a.add("pen")
print(len(Cart.items) == 1)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{Cart:`<class 'Cart'>`}},{line:7,vars:{Cart:`<class 'Cart'>`,a:`Cart()`}},{line:8,vars:{Cart:`<class 'Cart'>`,a:`Cart()`,b:`Cart()`}},{line:5,scope:`add`,vars:{self:`Cart()`,item:`'pen'`},returned:`None`},{line:9,vars:{Cart:`<class 'Cart'>`,a:`Cart()`,b:`Cart()`}},{line:10,vars:{Cart:`<class 'Cart'>`,a:`Cart()`,b:`Cart()`},out:`True
`}]},"py-class-04@v1":{steps:[{line:1,vars:{Report:`<class 'Report'>`}},{line:8,vars:{Report:`<class 'Report'>`,SalesReport:`<class 'SalesReport'>`}},{line:3,scope:`title`,vars:{self:`Report()`},returned:`'Report'`},{line:6,scope:`render`,vars:{self:`Report()`},returned:`'[Report]'`},{line:3,scope:`title`,vars:{self:`SalesReport()`},returned:`'Report'`},{line:10,scope:`title`,vars:{self:`SalesReport()`},returned:`'Sales Report'`},{line:6,scope:`render`,vars:{self:`SalesReport()`},returned:`'[Sales Report]'`},{line:12,vars:{Report:`<class 'Report'>`,SalesReport:`<class 'SalesReport'>`},out:`[Report] [Sales Report]
`}]},"py-class-deco-03@v1":{code:`from dataclasses import dataclass, field

@dataclass
class Cart:
    owner: str
    items: list = field(default_factory=list)

a = Cart("kim")
b = Cart("lee")
a.items.append("pen")
print(a.items, b.items)`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:1,vars:{}},{line:3,vars:{}},{line:4,vars:{}},{line:3,vars:{}},{line:4,vars:{Cart:`<class 'Cart'>`}},{line:8,vars:{Cart:`<class 'Cart'>`,a:`Cart(owner='kim', items=[])`}},{line:9,vars:{Cart:`<class 'Cart'>`,a:`Cart(owner='kim', items=[])`,b:`Cart(owner='lee', items=[])`}},{line:10,vars:{Cart:`<class 'Cart'>`,a:`Cart(owner='kim', items=['pen'])`,b:`Cart(owner='lee', items=[])`}},{line:11,vars:{Cart:`<class 'Cart'>`,a:`Cart(owner='kim', items=['pen'])`,b:`Cart(owner='lee', items=[])`},out:`['pen'] []
`}]},"py-class-deco-04@v1":{code:`class Money:
    rate = 1300

    def __init__(self, won):
        self.won = won

    @classmethod
    def from_usd(cls, usd):
        return cls(usd * cls.rate)

    @staticmethod
    def fmt(won):
        return f"{won:,} won"

m = Money.from_usd(2)
print(m.won == 2600)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{Money:`<class 'Money'>`}},{line:5,scope:`__init__`,vars:{self:`Money(won=2600)`,won:`2600`},returned:`None`},{line:9,scope:`from_usd`,vars:{cls:`<class 'Money'>`,usd:`2`},returned:`Money(won=2600)`},{line:15,vars:{Money:`<class 'Money'>`,m:`Money(won=2600)`}},{line:16,vars:{Money:`<class 'Money'>`,m:`Money(won=2600)`},out:`True
`}]},"py-error-02@v1":{steps:[{line:1,vars:{log:`[]`}},{line:2,vars:{log:`[]`,b:`2`}},{line:3,vars:{log:`[]`,b:`2`}},{line:4,vars:{log:`[]`,b:`2`,x:`5.0`}},{line:8,vars:{log:`['success']`,b:`2`,x:`5.0`}},{line:10,vars:{log:`['success', 'cleanup']`,b:`2`,x:`5.0`}},{line:2,vars:{log:`['success', 'cleanup']`,b:`0`,x:`5.0`}},{line:3,vars:{log:`['success', 'cleanup']`,b:`0`,x:`5.0`}},{line:4,vars:{log:`['success', 'cleanup']`,b:`0`,x:`5.0`},raised:`ZeroDivisionError: division by zero`},{line:5,vars:{log:`['success', 'cleanup']`,b:`0`,x:`5.0`}},{line:6,vars:{log:`['success', 'cleanup', 'error']`,b:`0`,x:`5.0`}},{line:10,vars:{log:`['success', 'cleanup', 'error', 'cleanup']`,b:`0`,x:`5.0`}},{line:2,vars:{log:`['success', 'cleanup', 'error', 'cleanup']`,b:`0`,x:`5.0`}},{line:11,vars:{log:`['success', 'cleanup', 'error', 'cleanup']`,b:`0`,x:`5.0`},out:`['success', 'cleanup', 'error', 'cleanup']
`}]},"py-error-03@v1":{steps:[{line:1,vars:{parse:`<function parse>`}},{line:2,scope:`parse`,vars:{text:`'12'`}},{line:3,scope:`parse`,vars:{text:`'12'`},returned:`12`},{line:2,scope:`parse`,vars:{text:`'abc'`}},{line:3,scope:`parse`,vars:{text:`'abc'`},raised:`ValueError: invalid literal for int() with base 10: 'abc'`},{line:4,scope:`parse`,vars:{text:`'abc'`}},{line:5,scope:`parse`,vars:{text:`'abc'`},returned:`'other error'`},{line:2,scope:`parse`,vars:{text:`None`}},{line:3,scope:`parse`,vars:{text:`None`},raised:`TypeError: int() argument must be a string, a bytes-like object or a real number, not 'NoneType'`},{line:4,scope:`parse`,vars:{text:`None`}},{line:5,scope:`parse`,vars:{text:`None`},returned:`'other error'`},{line:9,vars:{parse:`<function parse>`},out:`12 other error other error
`}]},"py-error-04@v1":{code:`def to_int(value):
    try:
        return int(value)
    except (ValueError, TypeError):
        return 0

print([to_int(v) for v in ["7", "x", None]])`,note:`Ran with correct option 3 filled into the blank.`,steps:[{line:1,vars:{to_int:`<function to_int>`}},{line:2,scope:`to_int`,vars:{value:`'7'`}},{line:3,scope:`to_int`,vars:{value:`'7'`},returned:`7`},{line:7,vars:{to_int:`<function to_int>`}},{line:2,scope:`to_int`,vars:{value:`'x'`}},{line:3,scope:`to_int`,vars:{value:`'x'`},raised:`ValueError: invalid literal for int() with base 10: 'x'`},{line:4,scope:`to_int`,vars:{value:`'x'`}},{line:5,scope:`to_int`,vars:{value:`'x'`},returned:`0`},{line:7,vars:{to_int:`<function to_int>`}},{line:2,scope:`to_int`,vars:{value:`None`}},{line:3,scope:`to_int`,vars:{value:`None`},raised:`TypeError: int() argument must be a string, a bytes-like object or a real number, not 'NoneType'`},{line:4,scope:`to_int`,vars:{value:`None`}},{line:5,scope:`to_int`,vars:{value:`None`},returned:`0`},{line:7,vars:{to_int:`<function to_int>`}},{line:7,vars:{to_int:`<function to_int>`},out:`[7, 0, 0]
`}]},"py-iter-04@v1":{code:`from collections import Counter, defaultdict

orders = [("kim", "pen"), ("lee", "cup"), ("kim", "book")]
by_customer = defaultdict(list)
for name, item in orders:
    by_customer[name].append(item)
print(Counter(n for n, _ in orders).most_common(1) == [("kim", 2)])`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{}},{line:3,vars:{orders:`[('kim', 'pen'), ('lee', 'cup'), ('kim', 'book')]`}},{line:4,vars:{orders:`[('kim', 'pen'), ('lee', 'cup'), ('kim', 'book')]`,by_customer:`defaultdict(<class 'list'>, {})`}},{line:5,vars:{orders:`[('kim', 'pen'), ('lee', 'cup'), ('kim', 'book')]`,by_customer:`defaultdict(<class 'list'>, {})`,name:`'kim'`,item:`'pen'`}},{line:6,vars:{orders:`[('kim', 'pen'), ('lee', 'cup'), ('kim', 'book')]`,by_customer:`defaultdict(<class 'list'>, {'kim': ['pen']})`,name:`'kim'`,item:`'pen'`}},{line:5,vars:{orders:`[('kim', 'pen'), ('lee', 'cup'), ('kim', 'book')]`,by_customer:`defaultdict(<class 'list'>, {'kim': ['pen']})`,name:`'lee'`,item:`'cup'`}},{line:6,vars:{orders:`[('kim', 'pen'), ('lee', 'cup'), ('kim', 'book')]`,by_customer:`defaultdict(<class 'list'>, {'kim': ['pen'], 'lee': ['cup']…`,name:`'lee'`,item:`'cup'`}},{line:5,vars:{orders:`[('kim', 'pen'), ('lee', 'cup'), ('kim', 'book')]`,by_customer:`defaultdict(<class 'list'>, {'kim': ['pen'], 'lee': ['cup']…`,name:`'kim'`,item:`'book'`}},{line:6,vars:{orders:`[('kim', 'pen'), ('lee', 'cup'), ('kim', 'book')]`,by_customer:`defaultdict(<class 'list'>, {'kim': ['pen', 'book'], 'lee':…`,name:`'kim'`,item:`'book'`}},{line:5,vars:{orders:`[('kim', 'pen'), ('lee', 'cup'), ('kim', 'book')]`,by_customer:`defaultdict(<class 'list'>, {'kim': ['pen', 'book'], 'lee':…`,name:`'kim'`,item:`'book'`}},{line:7,vars:{orders:`[('kim', 'pen'), ('lee', 'cup'), ('kim', 'book')]`,by_customer:`defaultdict(<class 'list'>, {'kim': ['pen', 'book'], 'lee':…`,name:`'kim'`,item:`'book'`},out:`True
`}]},"py-list-06@v1":{code:`# Each value is the size of a batch awaiting shipment.
queue = [28, 16, 35, 24, 19]
queue.sort()
snapshot = queue[:]
queue.append(8)
report = queue + snapshot
print(len(report), snapshot[0], queue[-1])`,note:`Ran the lines in the correct order.`,steps:[{line:2,vars:{queue:`[28, 16, 35, 24, 19]`}},{line:3,vars:{queue:`[16, 19, 24, 28, 35]`}},{line:4,vars:{queue:`[16, 19, 24, 28, 35]`,snapshot:`[16, 19, 24, 28, 35]`}},{line:5,vars:{queue:`[16, 19, 24, 28, 35, 8]`,snapshot:`[16, 19, 24, 28, 35]`}},{line:6,vars:{queue:`[16, 19, 24, 28, 35, 8]`,snapshot:`[16, 19, 24, 28, 35]`,report:`[16, 19, 24, 28, 35, 8, 16, 19, 24, 28, 35]`}},{line:7,vars:{queue:`[16, 19, 24, 28, 35, 8]`,snapshot:`[16, 19, 24, 28, 35]`,report:`[16, 19, 24, 28, 35, 8, 16, 19, 24, 28, 35]`},out:`11 16 8
`}]},"py-tuple-05@v2":{steps:[{line:1,vars:{record:`('pickup', 'done')`}},{line:2,vars:{record:`('pickup', 'done')`,first:`'pickup'`,middle:`[]`,last:`'done'`}},{line:3,vars:{record:`('pickup', 'done')`,first:`'pickup'`,middle:`['check']`,last:`'done'`}},{line:4,vars:{record:`('pickup', 'done')`,first:`'pickup'`,middle:`['check']`,last:`'done'`},out:`['check'] 2
`}]},"py-tuple-06@v1":{code:`source = (
    "load",
    18, 24, 27,
    "check",
)
begin, *loads, end = source
loads.append(6)
packed = (begin, *loads, end)
print(packed)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{source:`('load', 18, 24, 27, 'check')`}},{line:6,vars:{source:`('load', 18, 24, 27, 'check')`,begin:`'load'`,loads:`[18, 24, 27]`,end:`'check'`}},{line:7,vars:{source:`('load', 18, 24, 27, 'check')`,begin:`'load'`,loads:`[18, 24, 27, 6]`,end:`'check'`}},{line:8,vars:{source:`('load', 18, 24, 27, 'check')`,begin:`'load'`,loads:`[18, 24, 27, 6]`,end:`'check'`,packed:`('load', 18, 24, 27, 6, 'check')`}},{line:9,vars:{source:`('load', 18, 24, 27, 'check')`,begin:`'load'`,loads:`[18, 24, 27, 6]`,end:`'check'`,packed:`('load', 18, 24, 27, 6, 'check')`},out:`('load', 18, 24, 27, 6, 'check')
`}]},"py-dict-06@v1":{code:`q = {
    "seal": 7,
    "tray": 2,
    "tag": 6,
    "box": 3,
    "bag": 5,
}
q["new"] = q["tray"]
q["tray"] = q["seal"] + 1
q["seal"] = q["new"] + 2
q["new"] = q["new"] + 1
print(q["seal"], q["tray"], q["new"])`,note:`Ran the lines in the correct order.`,steps:[{line:2,vars:{}},{line:3,vars:{}},{line:4,vars:{}},{line:5,vars:{}},{line:6,vars:{}},{line:1,vars:{q:`{'seal': 7, 'tray': 2, 'tag': 6, 'box': 3, 'bag': 5}`}},{line:8,vars:{q:`{'seal': 7, 'tray': 2, 'tag': 6, 'box': 3, 'bag': 5, 'new':…`}},{line:9,vars:{q:`{'seal': 7, 'tray': 8, 'tag': 6, 'box': 3, 'bag': 5, 'new':…`}},{line:10,vars:{q:`{'seal': 4, 'tray': 8, 'tag': 6, 'box': 3, 'bag': 5, 'new':…`}},{line:11,vars:{q:`{'seal': 4, 'tray': 8, 'tag': 6, 'box': 3, 'bag': 5, 'new':…`}},{line:12,vars:{q:`{'seal': 4, 'tray': 8, 'tag': 6, 'box': 3, 'bag': 5, 'new':…`},out:`4 8 3
`}]},"py-set-06@v1":{code:`requested = {"bin", "rack", "pallet", "seal", "tray"}
allowed = {"rack", "seal", "cart"}
blocked = {"seal", "pallet"}
result = (requested & allowed) - blocked
print(sorted(result))`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{requested:`{'pallet', 'tray', 'bin', 'rack', 'seal'}`}},{line:2,vars:{requested:`{'pallet', 'tray', 'bin', 'rack', 'seal'}`,allowed:`{'cart', 'rack', 'seal'}`}},{line:3,vars:{requested:`{'pallet', 'tray', 'bin', 'rack', 'seal'}`,allowed:`{'cart', 'rack', 'seal'}`,blocked:`{'pallet', 'seal'}`}},{line:4,vars:{requested:`{'pallet', 'tray', 'bin', 'rack', 'seal'}`,allowed:`{'cart', 'rack', 'seal'}`,blocked:`{'pallet', 'seal'}`,result:`{'rack'}`}},{line:5,vars:{requested:`{'pallet', 'tray', 'bin', 'rack', 'seal'}`,allowed:`{'cart', 'rack', 'seal'}`,blocked:`{'pallet', 'seal'}`,result:`{'rack'}`},out:`['rack']
`}]},"py-values-06@v2":{code:`pending = 0
quota = 6
print(pending and quota / pending or "waiting")`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{pending:`0`}},{line:2,vars:{pending:`0`,quota:`6`}},{line:3,vars:{pending:`0`,quota:`6`},out:`waiting
`}]},"py-str-07@v2":{code:`marks = "dockR||dockT|"
parts = marks.split("|")
first = parts[0]
last = parts[-1]
print(":".join(parts))`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:1,vars:{marks:`'dockR||dockT|'`}},{line:2,vars:{marks:`'dockR||dockT|'`,parts:`['dockR', '', 'dockT', '']`}},{line:3,vars:{marks:`'dockR||dockT|'`,parts:`['dockR', '', 'dockT', '']`,first:`'dockR'`}},{line:4,vars:{marks:`'dockR||dockT|'`,parts:`['dockR', '', 'dockT', '']`,first:`'dockR'`,last:`''`}},{line:5,vars:{marks:`'dockR||dockT|'`,parts:`['dockR', '', 'dockT', '']`,first:`'dockR'`,last:`''`},out:`dockR::dockT:
`}]},"py-control-07@v1":{code:`quantities = [
    2,
    -1,
    5,
    0,
    4,
]
picked = []
for quantity in quantities:
    if quantity < 0:
        continue
    picked.append(quantity)
picked = picked[:3]
print(picked)`,note:`Ran the lines in the correct order.`,steps:[{line:1,vars:{quantities:`[2, -1, 5, 0, 4]`}},{line:8,vars:{quantities:`[2, -1, 5, 0, 4]`,picked:`[]`}},{line:9,vars:{quantities:`[2, -1, 5, 0, 4]`,picked:`[]`,quantity:`2`}},{line:10,vars:{quantities:`[2, -1, 5, 0, 4]`,picked:`[]`,quantity:`2`}},{line:12,vars:{quantities:`[2, -1, 5, 0, 4]`,picked:`[2]`,quantity:`2`}},{line:9,vars:{quantities:`[2, -1, 5, 0, 4]`,picked:`[2]`,quantity:`-1`}},{line:10,vars:{quantities:`[2, -1, 5, 0, 4]`,picked:`[2]`,quantity:`-1`}},{line:11,vars:{quantities:`[2, -1, 5, 0, 4]`,picked:`[2]`,quantity:`-1`}},{line:9,vars:{quantities:`[2, -1, 5, 0, 4]`,picked:`[2]`,quantity:`5`}},{line:10,vars:{quantities:`[2, -1, 5, 0, 4]`,picked:`[2]`,quantity:`5`}},{line:12,vars:{quantities:`[2, -1, 5, 0, 4]`,picked:`[2, 5]`,quantity:`5`}},{line:9,vars:{quantities:`[2, -1, 5, 0, 4]`,picked:`[2, 5]`,quantity:`0`}},{line:10,vars:{quantities:`[2, -1, 5, 0, 4]`,picked:`[2, 5]`,quantity:`0`}},{line:12,vars:{quantities:`[2, -1, 5, 0, 4]`,picked:`[2, 5, 0]`,quantity:`0`}},{line:9,vars:{quantities:`[2, -1, 5, 0, 4]`,picked:`[2, 5, 0]`,quantity:`4`}},{line:10,vars:{quantities:`[2, -1, 5, 0, 4]`,picked:`[2, 5, 0]`,quantity:`4`}},{line:12,vars:{quantities:`[2, -1, 5, 0, 4]`,picked:`[2, 5, 0, 4]`,quantity:`4`}},{line:9,vars:{quantities:`[2, -1, 5, 0, 4]`,picked:`[2, 5, 0, 4]`,quantity:`4`}},{line:13,vars:{quantities:`[2, -1, 5, 0, 4]`,picked:`[2, 5, 0]`,quantity:`4`}},{line:14,vars:{quantities:`[2, -1, 5, 0, 4]`,picked:`[2, 5, 0]`,quantity:`4`},out:`[2, 5, 0]
`}]},"py-decorator-06@v1":{steps:[{line:1,vars:{events:`[]`}},{line:2,vars:{events:`[]`,watch:`<function watch>`}},{line:8,vars:{events:`[]`,watch:`<function watch>`}},{line:9,vars:{events:`[]`,watch:`<function watch>`}},{line:3,scope:`watch`,vars:{func:`<function dispatch>`}},{line:4,scope:`watch`,vars:{func:`<function dispatch>`,wrapped:`<function watch.<locals>.wrapped>`}},{line:7,scope:`watch`,vars:{func:`<function dispatch>`,wrapped:`<function watch.<locals>.wrapped>`},returned:`<function watch.<locals>.wrapped>`},{line:8,vars:{events:`['wrap']`,watch:`<function watch>`}},{line:9,vars:{events:`['wrap']`,watch:`<function watch>`,dispatch:`<function watch.<locals>.wrapped>`}},{line:5,scope:`wrapped`,vars:{func:`<function dispatch>`}},{line:10,scope:`dispatch`,vars:{}},{line:11,scope:`dispatch`,vars:{},returned:`'done'`},{line:6,scope:`wrapped`,vars:{func:`<function dispatch>`},returned:`'done'`},{line:12,vars:{events:`['wrap', 'call', 'body']`,watch:`<function watch>`,dispatch:`<function watch.<locals>.wrapped>`,first:`'done'`}},{line:5,scope:`wrapped`,vars:{func:`<function dispatch>`}},{line:10,scope:`dispatch`,vars:{}},{line:11,scope:`dispatch`,vars:{},returned:`'done'`},{line:6,scope:`wrapped`,vars:{func:`<function dispatch>`},returned:`'done'`},{line:13,vars:{events:`['wrap', 'call', 'body', 'call', 'body']`,watch:`<function watch>`,dispatch:`<function watch.<locals>.wrapped>`,first:`'done'`,second:`'done'`}},{line:14,vars:{events:`['wrap', 'call', 'body', 'call', 'body']`,watch:`<function watch>`,dispatch:`<function watch.<locals>.wrapped>`,first:`'done'`,second:`'done'`},out:`['wrap', 'call', 'body', 'call', 'body']
`}]},"py-decorator-07@v1":{steps:[{line:1,vars:{announced:`<function announced>`}},{line:5,vars:{announced:`<function announced>`}},{line:6,vars:{announced:`<function announced>`}},{line:2,scope:`announced`,vars:{func:`<function pack>`,invoke:`<function announced.<locals>.invoke>`}},{line:7,scope:`pack`,vars:{},returned:`'inspect'`},{line:3,scope:`invoke`,vars:{func:`<function pack>`},returned:`'inspect'`},{line:4,scope:`announced`,vars:{func:`<function pack>`,invoke:`<function announced.<locals>.invoke>`},returned:`'inspect'`},{line:5,vars:{announced:`<function announced>`}},{line:6,vars:{announced:`<function announced>`,pack:`'inspect'`}},{line:8,vars:{announced:`<function announced>`,pack:`'inspect'`},raised:`TypeError: 'str' object is not callable`}],error:`TypeError: 'str' object is not callable`},"py-class-06@v1":{steps:[{line:1,vars:{Queue:`<class 'Queue'>`}},{line:3,vars:{Queue:`<class 'Queue'>`,a:`Queue()`,b:`Queue()`}},{line:4,vars:{Queue:`<class 'Queue'>`,a:`Queue()`,b:`Queue()`}},{line:5,vars:{Queue:`<class 'Queue'>`,a:`Queue(jobs=['pack'])`,b:`Queue()`}},{line:6,vars:{Queue:`<class 'Queue'>`,a:`Queue(jobs=['pack'])`,b:`Queue()`}},{line:7,vars:{Queue:`<class 'Queue'>`,a:`Queue(jobs=['pack'])`,b:`Queue()`},out:`['pack'] ['receive', 'ship'] ['receive', 'ship']
`}]},"py-iter-06@v1":{steps:[{line:1,vars:{events:`[]`}},{line:2,vars:{events:`[]`,send:`<function send>`}},{line:6,vars:{events:`[]`,send:`<function send>`,job:`<generator object send>`}},{line:3,scope:`send`,vars:{stage:`'receive'`}},{line:4,scope:`send`,vars:{stage:`'receive'`},returned:`'receive'`},{line:7,vars:{events:`[]`,send:`<function send>`,job:`<generator object send>`,first:`'receive'`}},{line:5,scope:`send`,vars:{stage:`'receive'`}},{line:3,scope:`send`,vars:{stage:`'pack'`}},{line:4,scope:`send`,vars:{stage:`'pack'`},returned:`'pack'`},{line:8,vars:{events:`['receive']`,send:`<function send>`,job:`<generator object send>`,first:`'receive'`,second:`'pack'`}},{line:9,vars:{events:`['receive']`,send:`<function send>`,job:`<generator object send>`,first:`'receive'`,second:`'pack'`},out:`receive pack ['receive']
`}]},"py-iter-07@v1":{code:`from itertools import groupby
from collections import Counter
states = [
    "loading",
    "loading",
    "idle",
    "loading",
    "idle",
]
print([(k, len(list(g))) for k, g in groupby(states)])`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{}},{line:2,vars:{}},{line:3,vars:{states:`['loading', 'loading', 'idle', 'loading', 'idle']`}},{line:10,vars:{states:`['loading', 'loading', 'idle', 'loading', 'idle']`}},{line:10,vars:{states:`['loading', 'loading', 'idle', 'loading', 'idle']`}},{line:10,vars:{states:`['loading', 'loading', 'idle', 'loading', 'idle']`}},{line:10,vars:{states:`['loading', 'loading', 'idle', 'loading', 'idle']`}},{line:10,vars:{states:`['loading', 'loading', 'idle', 'loading', 'idle']`},out:`[('loading', 2), ('idle', 1), ('loading', 1), ('idle', 1)]
`}]},"py-func-07@v1":{code:`fee = 4
def charge(units, extra=fee):
    return units * 2 + extra
fee = 9
loads = [2, 4, 5, 3, 6]
amounts = []
for qty in loads:
    amounts.append(charge(qty))
print(amounts)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{fee:`4`}},{line:2,vars:{fee:`4`,charge:`<function charge>`}},{line:4,vars:{fee:`9`,charge:`<function charge>`}},{line:5,vars:{fee:`9`,charge:`<function charge>`,loads:`[2, 4, 5, 3, 6]`}},{line:6,vars:{fee:`9`,charge:`<function charge>`,loads:`[2, 4, 5, 3, 6]`,amounts:`[]`}},{line:7,vars:{fee:`9`,charge:`<function charge>`,loads:`[2, 4, 5, 3, 6]`,amounts:`[]`,qty:`2`}},{line:3,scope:`charge`,vars:{units:`2`,extra:`4`},returned:`8`},{line:8,vars:{fee:`9`,charge:`<function charge>`,loads:`[2, 4, 5, 3, 6]`,amounts:`[8]`,qty:`2`}},{line:7,vars:{fee:`9`,charge:`<function charge>`,loads:`[2, 4, 5, 3, 6]`,amounts:`[8]`,qty:`4`}},{line:3,scope:`charge`,vars:{units:`4`,extra:`4`},returned:`12`},{line:8,vars:{fee:`9`,charge:`<function charge>`,loads:`[2, 4, 5, 3, 6]`,amounts:`[8, 12]`,qty:`4`}},{line:7,vars:{fee:`9`,charge:`<function charge>`,loads:`[2, 4, 5, 3, 6]`,amounts:`[8, 12]`,qty:`5`}},{line:3,scope:`charge`,vars:{units:`5`,extra:`4`},returned:`14`},{line:8,vars:{fee:`9`,charge:`<function charge>`,loads:`[2, 4, 5, 3, 6]`,amounts:`[8, 12, 14]`,qty:`5`}},{line:7,vars:{fee:`9`,charge:`<function charge>`,loads:`[2, 4, 5, 3, 6]`,amounts:`[8, 12, 14]`,qty:`3`}},{line:3,scope:`charge`,vars:{units:`3`,extra:`4`},returned:`10`},{line:8,vars:{fee:`9`,charge:`<function charge>`,loads:`[2, 4, 5, 3, 6]`,amounts:`[8, 12, 14, 10]`,qty:`3`}},{line:7,vars:{fee:`9`,charge:`<function charge>`,loads:`[2, 4, 5, 3, 6]`,amounts:`[8, 12, 14, 10]`,qty:`6`}},{line:3,scope:`charge`,vars:{units:`6`,extra:`4`},returned:`16`},{line:8,vars:{fee:`9`,charge:`<function charge>`,loads:`[2, 4, 5, 3, 6]`,amounts:`[8, 12, 14, 10, 16]`,qty:`6`}},{line:7,vars:{fee:`9`,charge:`<function charge>`,loads:`[2, 4, 5, 3, 6]`,amounts:`[8, 12, 14, 10, 16]`,qty:`6`}},{line:9,vars:{fee:`9`,charge:`<function charge>`,loads:`[2, 4, 5, 3, 6]`,amounts:`[8, 12, 14, 10, 16]`,qty:`6`},out:`[8, 12, 14, 10, 16]
`}]},"py-class-deco-07@v1":{code:`from dataclasses import dataclass
@dataclass
class Stage:
    code: str

records = [Stage("queued"), Stage("ready"),
           Stage("packed"), Stage("sealed"), Stage("sent")]
seen = [records[0], records[1]]
records[0].code = "held"
records[1].code = "held"
print(seen[0] == seen[1])`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:1,vars:{}},{line:2,vars:{}},{line:3,vars:{}},{line:2,vars:{}},{line:3,vars:{Stage:`<class 'Stage'>`}},{line:6,vars:{Stage:`<class 'Stage'>`}},{line:7,vars:{Stage:`<class 'Stage'>`}},{line:6,vars:{Stage:`<class 'Stage'>`,records:`[Stage(code='queued'), Stage(code='ready'), Stage(code='pac…`}},{line:8,vars:{Stage:`<class 'Stage'>`,records:`[Stage(code='queued'), Stage(code='ready'), Stage(code='pac…`,seen:`[Stage(code='queued'), Stage(code='ready')]`}},{line:9,vars:{Stage:`<class 'Stage'>`,records:`[Stage(code='held'), Stage(code='ready'), Stage(code='packe…`,seen:`[Stage(code='held'), Stage(code='ready')]`}},{line:10,vars:{Stage:`<class 'Stage'>`,records:`[Stage(code='held'), Stage(code='held'), Stage(code='packed…`,seen:`[Stage(code='held'), Stage(code='held')]`}},{line:11,vars:{Stage:`<class 'Stage'>`,records:`[Stage(code='held'), Stage(code='held'), Stage(code='packed…`,seen:`[Stage(code='held'), Stage(code='held')]`},out:`True
`}]},"py-list-07@v1":{code:`loads = [5, 2, 4, 1, 3]
slots = [loads] * 2
slots[0] = sorted(slots[0])
slots[1].append(6)
print(slots[0] == [1, 2, 3, 4, 5])`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{loads:`[5, 2, 4, 1, 3]`}},{line:2,vars:{loads:`[5, 2, 4, 1, 3]`,slots:`[[5, 2, 4, 1, 3], [5, 2, 4, 1, 3]]`}},{line:3,vars:{loads:`[5, 2, 4, 1, 3]`,slots:`[[1, 2, 3, 4, 5], [5, 2, 4, 1, 3]]`}},{line:4,vars:{loads:`[5, 2, 4, 1, 3, 6]`,slots:`[[1, 2, 3, 4, 5], [5, 2, 4, 1, 3, 6]]`}},{line:5,vars:{loads:`[5, 2, 4, 1, 3, 6]`,slots:`[[1, 2, 3, 4, 5], [5, 2, 4, 1, 3, 6]]`},out:`True
`}]},"py-set-07@v1":{code:`a = {"dock", "yard", "gate", "ramp", "shed"}
b = {"yard", "ramp", "bay", "crate"}
done = {"gate", "bay"}
result = (a ^ b) - done
print(sorted(result))`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{a:`{'yard', 'ramp', 'dock', 'gate', 'shed'}`}},{line:2,vars:{a:`{'yard', 'ramp', 'dock', 'gate', 'shed'}`,b:`{'yard', 'bay', 'crate', 'ramp'}`}},{line:3,vars:{a:`{'yard', 'ramp', 'dock', 'gate', 'shed'}`,b:`{'yard', 'bay', 'crate', 'ramp'}`,done:`{'gate', 'bay'}`}},{line:4,vars:{a:`{'yard', 'ramp', 'dock', 'gate', 'shed'}`,b:`{'yard', 'bay', 'crate', 'ramp'}`,done:`{'gate', 'bay'}`,result:`{'dock', 'crate', 'shed'}`}},{line:5,vars:{a:`{'yard', 'ramp', 'dock', 'gate', 'shed'}`,b:`{'yard', 'bay', 'crate', 'ramp'}`,done:`{'gate', 'bay'}`,result:`{'dock', 'crate', 'shed'}`},out:`['crate', 'dock', 'shed']
`}]},"py-star-07@v1":{code:`rows = [("dock", 2), ("yard", 5), ("gate", 3),
        ("ramp", 4), ("shed", 1)]
rows.append(("seal", 6))
names, counts = zip(*rows)
total = sum(counts)
print(names, total)`,note:`Ran the lines in the correct order.`,steps:[{line:1,vars:{rows:`[('dock', 2), ('yard', 5), ('gate', 3), ('ramp', 4), ('shed…`}},{line:3,vars:{rows:`[('dock', 2), ('yard', 5), ('gate', 3), ('ramp', 4), ('shed…`}},{line:4,vars:{rows:`[('dock', 2), ('yard', 5), ('gate', 3), ('ramp', 4), ('shed…`,names:`('dock', 'yard', 'gate', 'ramp', 'shed', 'seal')`,counts:`(2, 5, 3, 4, 1, 6)`}},{line:5,vars:{rows:`[('dock', 2), ('yard', 5), ('gate', 3), ('ramp', 4), ('shed…`,names:`('dock', 'yard', 'gate', 'ramp', 'shed', 'seal')`,counts:`(2, 5, 3, 4, 1, 6)`,total:`21`}},{line:6,vars:{rows:`[('dock', 2), ('yard', 5), ('gate', 3), ('ramp', 4), ('shed…`,names:`('dock', 'yard', 'gate', 'ramp', 'shed', 'seal')`,counts:`(2, 5, 3, 4, 1, 6)`,total:`21`},out:`('dock', 'yard', 'gate', 'ramp', 'shed', 'seal') 21
`}]},"py-error-07@v1":{code:`cells = ["0", "7", "bad", None, "4"]
def parse(cell):
    try:
        return int(cell)
    except (ValueError, TypeError):
        return None
values = []
for cell in cells:
    value = parse(cell)
    if value is not None:
        values.append(value)
print(len(values), sum(values))`,note:`Ran the lines in the correct order.`,steps:[{line:1,vars:{cells:`['0', '7', 'bad', None, '4']`}},{line:2,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`}},{line:7,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`,values:`[]`}},{line:8,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`,values:`[]`,cell:`'0'`}},{line:3,scope:`parse`,vars:{cell:`'0'`}},{line:4,scope:`parse`,vars:{cell:`'0'`},returned:`0`},{line:9,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`,values:`[]`,cell:`'0'`,value:`0`}},{line:10,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`,values:`[]`,cell:`'0'`,value:`0`}},{line:11,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`,values:`[0]`,cell:`'0'`,value:`0`}},{line:8,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`,values:`[0]`,cell:`'7'`,value:`0`}},{line:3,scope:`parse`,vars:{cell:`'7'`}},{line:4,scope:`parse`,vars:{cell:`'7'`},returned:`7`},{line:9,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`,values:`[0]`,cell:`'7'`,value:`7`}},{line:10,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`,values:`[0]`,cell:`'7'`,value:`7`}},{line:11,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`,values:`[0, 7]`,cell:`'7'`,value:`7`}},{line:8,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`,values:`[0, 7]`,cell:`'bad'`,value:`7`}},{line:3,scope:`parse`,vars:{cell:`'bad'`}},{line:4,scope:`parse`,vars:{cell:`'bad'`},raised:`ValueError: invalid literal for int() with base 10: 'bad'`},{line:5,scope:`parse`,vars:{cell:`'bad'`}},{line:6,scope:`parse`,vars:{cell:`'bad'`},returned:`None`},{line:9,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`,values:`[0, 7]`,cell:`'bad'`,value:`None`}},{line:10,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`,values:`[0, 7]`,cell:`'bad'`,value:`None`}},{line:8,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`,values:`[0, 7]`,cell:`None`,value:`None`}},{line:3,scope:`parse`,vars:{cell:`None`}},{line:4,scope:`parse`,vars:{cell:`None`},raised:`TypeError: int() argument must be a string, a bytes-like object or a real number, not 'NoneType'`},{line:5,scope:`parse`,vars:{cell:`None`}},{line:6,scope:`parse`,vars:{cell:`None`},returned:`None`},{line:9,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`,values:`[0, 7]`,cell:`None`,value:`None`}},{line:10,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`,values:`[0, 7]`,cell:`None`,value:`None`}},{line:8,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`,values:`[0, 7]`,cell:`'4'`,value:`None`}},{line:3,scope:`parse`,vars:{cell:`'4'`}},{line:4,scope:`parse`,vars:{cell:`'4'`},returned:`4`},{line:9,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`,values:`[0, 7]`,cell:`'4'`,value:`4`}},{line:10,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`,values:`[0, 7]`,cell:`'4'`,value:`4`}},{line:11,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`,values:`[0, 7, 4]`,cell:`'4'`,value:`4`}},{line:8,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`,values:`[0, 7, 4]`,cell:`'4'`,value:`4`}},{line:12,vars:{cells:`['0', '7', 'bad', None, '4']`,parse:`<function parse>`,values:`[0, 7, 4]`,cell:`'4'`,value:`4`},out:`3 11
`}]},"py-tuple-08@v1":{code:`loads = [
    ("dockU", 2),
    ("dockV", 5),
    ("dockW", 1),
    ("dockX", 4),
    ("dockY", 3),
]
*queued, first, second = loads
queued.append(("dockZ", 6))
report = ([r[0] for r in queued], first[0], second[0])
print(report)`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:1,vars:{loads:`[('dockU', 2), ('dockV', 5), ('dockW', 1), ('dockX', 4), ('…`}},{line:8,vars:{loads:`[('dockU', 2), ('dockV', 5), ('dockW', 1), ('dockX', 4), ('…`,queued:`[('dockU', 2), ('dockV', 5), ('dockW', 1)]`,first:`('dockX', 4)`,second:`('dockY', 3)`}},{line:9,vars:{loads:`[('dockU', 2), ('dockV', 5), ('dockW', 1), ('dockX', 4), ('…`,queued:`[('dockU', 2), ('dockV', 5), ('dockW', 1), ('dockZ', 6)]`,first:`('dockX', 4)`,second:`('dockY', 3)`}},{line:10,vars:{loads:`[('dockU', 2), ('dockV', 5), ('dockW', 1), ('dockX', 4), ('…`,queued:`[('dockU', 2), ('dockV', 5), ('dockW', 1), ('dockZ', 6)]`,first:`('dockX', 4)`,second:`('dockY', 3)`}},{line:10,vars:{loads:`[('dockU', 2), ('dockV', 5), ('dockW', 1), ('dockX', 4), ('…`,queued:`[('dockU', 2), ('dockV', 5), ('dockW', 1), ('dockZ', 6)]`,first:`('dockX', 4)`,second:`('dockY', 3)`}},{line:10,vars:{loads:`[('dockU', 2), ('dockV', 5), ('dockW', 1), ('dockX', 4), ('…`,queued:`[('dockU', 2), ('dockV', 5), ('dockW', 1), ('dockZ', 6)]`,first:`('dockX', 4)`,second:`('dockY', 3)`}},{line:10,vars:{loads:`[('dockU', 2), ('dockV', 5), ('dockW', 1), ('dockX', 4), ('…`,queued:`[('dockU', 2), ('dockV', 5), ('dockW', 1), ('dockZ', 6)]`,first:`('dockX', 4)`,second:`('dockY', 3)`}},{line:10,vars:{loads:`[('dockU', 2), ('dockV', 5), ('dockW', 1), ('dockX', 4), ('…`,queued:`[('dockU', 2), ('dockV', 5), ('dockW', 1), ('dockZ', 6)]`,first:`('dockX', 4)`,second:`('dockY', 3)`,report:`(['dockU', 'dockV', 'dockW', 'dockZ'], 'dockX', 'dockY')`}},{line:11,vars:{loads:`[('dockU', 2), ('dockV', 5), ('dockW', 1), ('dockX', 4), ('…`,queued:`[('dockU', 2), ('dockV', 5), ('dockW', 1), ('dockZ', 6)]`,first:`('dockX', 4)`,second:`('dockY', 3)`,report:`(['dockU', 'dockV', 'dockW', 'dockZ'], 'dockX', 'dockY')`},out:`(['dockU', 'dockV', 'dockW', 'dockZ'], 'dockX', 'dockY')
`}]},"py-class-08@v1":{code:`class Bin:
    shared = []
    def __init__(self):
        self.items = []
north, south = Bin(), Bin()
events = [
    ("N", "sealA"),
    ("S", "tagB"),
    ("N", "sealC"),
    ("S", "tagD"),
    ("N", "sealE"),
]
for place, item in events:
    if place == "N":
        north.items.append(item)
    else:
        south.items.append(item)
print(north.items, south.items, Bin.shared)`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:1,vars:{Bin:`<class 'Bin'>`}},{line:4,scope:`__init__`,vars:{self:`Bin(items=[])`},returned:`None`},{line:4,scope:`__init__`,vars:{self:`Bin(items=[])`},returned:`None`},{line:5,vars:{Bin:`<class 'Bin'>`,north:`Bin(items=[])`,south:`Bin(items=[])`}},{line:6,vars:{Bin:`<class 'Bin'>`,north:`Bin(items=[])`,south:`Bin(items=[])`,events:`[('N', 'sealA'), ('S', 'tagB'), ('N', 'sealC'), ('S', 'tagD…`}},{line:13,vars:{Bin:`<class 'Bin'>`,north:`Bin(items=[])`,south:`Bin(items=[])`,events:`[('N', 'sealA'), ('S', 'tagB'), ('N', 'sealC'), ('S', 'tagD…`,place:`'N'`,item:`'sealA'`}},{line:14,vars:{Bin:`<class 'Bin'>`,north:`Bin(items=[])`,south:`Bin(items=[])`,events:`[('N', 'sealA'), ('S', 'tagB'), ('N', 'sealC'), ('S', 'tagD…`,place:`'N'`,item:`'sealA'`}},{line:15,vars:{Bin:`<class 'Bin'>`,north:`Bin(items=['sealA'])`,south:`Bin(items=[])`,events:`[('N', 'sealA'), ('S', 'tagB'), ('N', 'sealC'), ('S', 'tagD…`,place:`'N'`,item:`'sealA'`}},{line:13,vars:{Bin:`<class 'Bin'>`,north:`Bin(items=['sealA'])`,south:`Bin(items=[])`,events:`[('N', 'sealA'), ('S', 'tagB'), ('N', 'sealC'), ('S', 'tagD…`,place:`'S'`,item:`'tagB'`}},{line:14,vars:{Bin:`<class 'Bin'>`,north:`Bin(items=['sealA'])`,south:`Bin(items=[])`,events:`[('N', 'sealA'), ('S', 'tagB'), ('N', 'sealC'), ('S', 'tagD…`,place:`'S'`,item:`'tagB'`}},{line:17,vars:{Bin:`<class 'Bin'>`,north:`Bin(items=['sealA'])`,south:`Bin(items=['tagB'])`,events:`[('N', 'sealA'), ('S', 'tagB'), ('N', 'sealC'), ('S', 'tagD…`,place:`'S'`,item:`'tagB'`}},{line:13,vars:{Bin:`<class 'Bin'>`,north:`Bin(items=['sealA'])`,south:`Bin(items=['tagB'])`,events:`[('N', 'sealA'), ('S', 'tagB'), ('N', 'sealC'), ('S', 'tagD…`,place:`'N'`,item:`'sealC'`}},{line:14,vars:{Bin:`<class 'Bin'>`,north:`Bin(items=['sealA'])`,south:`Bin(items=['tagB'])`,events:`[('N', 'sealA'), ('S', 'tagB'), ('N', 'sealC'), ('S', 'tagD…`,place:`'N'`,item:`'sealC'`}},{line:15,vars:{Bin:`<class 'Bin'>`,north:`Bin(items=['sealA', 'sealC'])`,south:`Bin(items=['tagB'])`,events:`[('N', 'sealA'), ('S', 'tagB'), ('N', 'sealC'), ('S', 'tagD…`,place:`'N'`,item:`'sealC'`}},{line:13,vars:{Bin:`<class 'Bin'>`,north:`Bin(items=['sealA', 'sealC'])`,south:`Bin(items=['tagB'])`,events:`[('N', 'sealA'), ('S', 'tagB'), ('N', 'sealC'), ('S', 'tagD…`,place:`'S'`,item:`'tagD'`}},{line:14,vars:{Bin:`<class 'Bin'>`,north:`Bin(items=['sealA', 'sealC'])`,south:`Bin(items=['tagB'])`,events:`[('N', 'sealA'), ('S', 'tagB'), ('N', 'sealC'), ('S', 'tagD…`,place:`'S'`,item:`'tagD'`}},{line:17,vars:{Bin:`<class 'Bin'>`,north:`Bin(items=['sealA', 'sealC'])`,south:`Bin(items=['tagB', 'tagD'])`,events:`[('N', 'sealA'), ('S', 'tagB'), ('N', 'sealC'), ('S', 'tagD…`,place:`'S'`,item:`'tagD'`}},{line:13,vars:{Bin:`<class 'Bin'>`,north:`Bin(items=['sealA', 'sealC'])`,south:`Bin(items=['tagB', 'tagD'])`,events:`[('N', 'sealA'), ('S', 'tagB'), ('N', 'sealC'), ('S', 'tagD…`,place:`'N'`,item:`'sealE'`}},{line:14,vars:{Bin:`<class 'Bin'>`,north:`Bin(items=['sealA', 'sealC'])`,south:`Bin(items=['tagB', 'tagD'])`,events:`[('N', 'sealA'), ('S', 'tagB'), ('N', 'sealC'), ('S', 'tagD…`,place:`'N'`,item:`'sealE'`}},{line:15,vars:{Bin:`<class 'Bin'>`,north:`Bin(items=['sealA', 'sealC', 'sealE'])`,south:`Bin(items=['tagB', 'tagD'])`,events:`[('N', 'sealA'), ('S', 'tagB'), ('N', 'sealC'), ('S', 'tagD…`,place:`'N'`,item:`'sealE'`}},{line:13,vars:{Bin:`<class 'Bin'>`,north:`Bin(items=['sealA', 'sealC', 'sealE'])`,south:`Bin(items=['tagB', 'tagD'])`,events:`[('N', 'sealA'), ('S', 'tagB'), ('N', 'sealC'), ('S', 'tagD…`,place:`'N'`,item:`'sealE'`}},{line:18,vars:{Bin:`<class 'Bin'>`,north:`Bin(items=['sealA', 'sealC', 'sealE'])`,south:`Bin(items=['tagB', 'tagD'])`,events:`[('N', 'sealA'), ('S', 'tagB'), ('N', 'sealC'), ('S', 'tagD…`,place:`'N'`,item:`'sealE'`},out:`['sealA', 'sealC', 'sealE'] ['tagB', 'tagD'] []
`}]},"py-iter-08@v1":{code:`cells = [
    "2",
    "6",
    "1",
    "5",
    "4",
]
values = list(map(int, cells))
print(sum(values), list(values))`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:1,vars:{cells:`['2', '6', '1', '5', '4']`}},{line:8,vars:{cells:`['2', '6', '1', '5', '4']`,values:`[2, 6, 1, 5, 4]`}},{line:9,vars:{cells:`['2', '6', '1', '5', '4']`,values:`[2, 6, 1, 5, 4]`},out:`18 [2, 6, 1, 5, 4]
`}]},"py-decorator-08@v1":{code:`def offset(func):
    def wrapped(qty):
        return func(qty) + 2
    return wrapped
def times(func):
    def wrapped(qty):
        return func(qty) * 3
    return wrapped
def raw(qty):
    return qty
quantities = [
    2,
    4,
    1,
    3,
    5,
]
print([offset(times(raw))(q) for q in quantities])`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{offset:`<function offset>`}},{line:5,vars:{offset:`<function offset>`,times:`<function times>`}},{line:9,vars:{offset:`<function offset>`,times:`<function times>`,raw:`<function raw>`}},{line:11,vars:{offset:`<function offset>`,times:`<function times>`,raw:`<function raw>`,quantities:`[2, 4, 1, 3, 5]`}},{line:6,scope:`times`,vars:{func:`<function raw>`,wrapped:`<function times.<locals>.wrapped>`}},{line:8,scope:`times`,vars:{func:`<function raw>`,wrapped:`<function times.<locals>.wrapped>`},returned:`<function times.<locals>.wrapped>`},{line:2,scope:`offset`,vars:{func:`<function times.<locals>.wrapped>`,wrapped:`<function offset.<locals>.wrapped>`}},{line:4,scope:`offset`,vars:{func:`<function times.<locals>.wrapped>`,wrapped:`<function offset.<locals>.wrapped>`},returned:`<function offset.<locals>.wrapped>`},{line:10,scope:`raw`,vars:{qty:`2`},returned:`2`},{line:7,scope:`wrapped`,vars:{qty:`2`,func:`<function raw>`},returned:`6`},{line:3,scope:`wrapped`,vars:{qty:`2`,func:`<function times.<locals>.wrapped>`},returned:`8`},{line:18,vars:{offset:`<function offset>`,times:`<function times>`,raw:`<function raw>`,quantities:`[2, 4, 1, 3, 5]`}},{line:6,scope:`times`,vars:{func:`<function raw>`,wrapped:`<function times.<locals>.wrapped>`}},{line:8,scope:`times`,vars:{func:`<function raw>`,wrapped:`<function times.<locals>.wrapped>`},returned:`<function times.<locals>.wrapped>`},{line:2,scope:`offset`,vars:{func:`<function times.<locals>.wrapped>`,wrapped:`<function offset.<locals>.wrapped>`}},{line:4,scope:`offset`,vars:{func:`<function times.<locals>.wrapped>`,wrapped:`<function offset.<locals>.wrapped>`},returned:`<function offset.<locals>.wrapped>`},{line:10,scope:`raw`,vars:{qty:`4`},returned:`4`},{line:7,scope:`wrapped`,vars:{qty:`4`,func:`<function raw>`},returned:`12`},{line:3,scope:`wrapped`,vars:{qty:`4`,func:`<function times.<locals>.wrapped>`},returned:`14`},{line:18,vars:{offset:`<function offset>`,times:`<function times>`,raw:`<function raw>`,quantities:`[2, 4, 1, 3, 5]`}},{line:6,scope:`times`,vars:{func:`<function raw>`,wrapped:`<function times.<locals>.wrapped>`}},{line:8,scope:`times`,vars:{func:`<function raw>`,wrapped:`<function times.<locals>.wrapped>`},returned:`<function times.<locals>.wrapped>`},{line:2,scope:`offset`,vars:{func:`<function times.<locals>.wrapped>`,wrapped:`<function offset.<locals>.wrapped>`}},{line:4,scope:`offset`,vars:{func:`<function times.<locals>.wrapped>`,wrapped:`<function offset.<locals>.wrapped>`},returned:`<function offset.<locals>.wrapped>`},{line:10,scope:`raw`,vars:{qty:`1`},returned:`1`},{line:7,scope:`wrapped`,vars:{qty:`1`,func:`<function raw>`},returned:`3`},{line:3,scope:`wrapped`,vars:{qty:`1`,func:`<function times.<locals>.wrapped>`},returned:`5`},{line:18,vars:{offset:`<function offset>`,times:`<function times>`,raw:`<function raw>`,quantities:`[2, 4, 1, 3, 5]`}},{line:6,scope:`times`,vars:{func:`<function raw>`,wrapped:`<function times.<locals>.wrapped>`}},{line:8,scope:`times`,vars:{func:`<function raw>`,wrapped:`<function times.<locals>.wrapped>`},returned:`<function times.<locals>.wrapped>`},{line:2,scope:`offset`,vars:{func:`<function times.<locals>.wrapped>`,wrapped:`<function offset.<locals>.wrapped>`}},{line:4,scope:`offset`,vars:{func:`<function times.<locals>.wrapped>`,wrapped:`<function offset.<locals>.wrapped>`},returned:`<function offset.<locals>.wrapped>`},{line:10,scope:`raw`,vars:{qty:`3`},returned:`3`},{line:7,scope:`wrapped`,vars:{qty:`3`,func:`<function raw>`},returned:`9`},{line:3,scope:`wrapped`,vars:{qty:`3`,func:`<function times.<locals>.wrapped>`},returned:`11`},{line:18,vars:{offset:`<function offset>`,times:`<function times>`,raw:`<function raw>`,quantities:`[2, 4, 1, 3, 5]`}},{line:6,scope:`times`,vars:{func:`<function raw>`,wrapped:`<function times.<locals>.wrapped>`}},{line:8,scope:`times`,vars:{func:`<function raw>`,wrapped:`<function times.<locals>.wrapped>`},returned:`<function times.<locals>.wrapped>`},{line:2,scope:`offset`,vars:{func:`<function times.<locals>.wrapped>`,wrapped:`<function offset.<locals>.wrapped>`}},{line:4,scope:`offset`,vars:{func:`<function times.<locals>.wrapped>`,wrapped:`<function offset.<locals>.wrapped>`},returned:`<function offset.<locals>.wrapped>`},{line:10,scope:`raw`,vars:{qty:`5`},returned:`5`},{line:7,scope:`wrapped`,vars:{qty:`5`,func:`<function raw>`},returned:`15`},{line:3,scope:`wrapped`,vars:{qty:`5`,func:`<function times.<locals>.wrapped>`},returned:`17`},{line:18,vars:{offset:`<function offset>`,times:`<function times>`,raw:`<function raw>`,quantities:`[2, 4, 1, 3, 5]`}},{line:18,vars:{offset:`<function offset>`,times:`<function times>`,raw:`<function raw>`,quantities:`[2, 4, 1, 3, 5]`},out:`[8, 14, 5, 11, 17]
`}]},"py-values-09@v1":{code:`# One item is free in each full group of four.
# Charge full price for any leftover items.
qty = 11
price = 1500
pay = (qty - qty // 4) * price
print(pay)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:3,vars:{qty:`11`}},{line:4,vars:{qty:`11`,price:`1500`}},{line:5,vars:{qty:`11`,price:`1500`,pay:`13500`}},{line:6,vars:{qty:`11`,price:`1500`,pay:`13500`},out:`13500
`}]},"py-list-09@v1":{code:`cart = ["apple"]
saved = []
saved.append(cart + [])
cart.append("pear")
saved.append(cart)
print(saved)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{cart:`['apple']`}},{line:2,vars:{cart:`['apple']`,saved:`[]`}},{line:3,vars:{cart:`['apple']`,saved:`[['apple']]`}},{line:4,vars:{cart:`['apple', 'pear']`,saved:`[['apple']]`}},{line:5,vars:{cart:`['apple', 'pear']`,saved:`[['apple'], ['apple', 'pear']]`}},{line:6,vars:{cart:`['apple', 'pear']`,saved:`[['apple'], ['apple', 'pear']]`},out:`[['apple'], ['apple', 'pear']]
`}]},"py-control-09@v1":{code:`# Set alarms every three hours from midnight through 9 a.m.
alarms = [n * 3 for n in range(4)]
print(alarms)`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:2,vars:{}},{line:2,vars:{}},{line:2,vars:{}},{line:2,vars:{}},{line:2,vars:{alarms:`[0, 3, 6, 9]`}},{line:3,vars:{alarms:`[0, 3, 6, 9]`},out:`[0, 3, 6, 9]
`}]},"py-dict-08@v1":{steps:[{line:1,vars:{stock:`{'milk': 2, 'bread': 1, 'strawberry jam': 3}`}},{line:2,vars:{stock:`{'milk': 2, 'bread': 1, 'strawberry jam': 3}`,names:`[]`}},{line:3,vars:{stock:`{'milk': 2, 'bread': 1, 'strawberry jam': 3}`,names:`[]`,k:`'milk'`}},{line:4,vars:{stock:`{'milk': 2, 'bread': 1, 'strawberry jam': 3}`,names:`['milk']`,k:`'milk'`}},{line:3,vars:{stock:`{'milk': 2, 'bread': 1, 'strawberry jam': 3}`,names:`['milk']`,k:`'bread'`}},{line:4,vars:{stock:`{'milk': 2, 'bread': 1, 'strawberry jam': 3}`,names:`['milk', 'bread']`,k:`'bread'`}},{line:3,vars:{stock:`{'milk': 2, 'bread': 1, 'strawberry jam': 3}`,names:`['milk', 'bread']`,k:`'strawberry jam'`}},{line:4,vars:{stock:`{'milk': 2, 'bread': 1, 'strawberry jam': 3}`,names:`['milk', 'bread', 'strawberry jam']`,k:`'strawberry jam'`}},{line:3,vars:{stock:`{'milk': 2, 'bread': 1, 'strawberry jam': 3}`,names:`['milk', 'bread', 'strawberry jam']`,k:`'strawberry jam'`}},{line:5,vars:{stock:`{'milk': 2, 'bread': 1, 'strawberry jam': 3}`,names:`['milk', 'bread', 'strawberry jam']`,k:`'strawberry jam'`},out:`['milk', 'bread', 'strawberry jam']
`}]},"py-dict-09@v1":{steps:[{line:2,vars:{orders:`[('Mia', 'pen'), ('Jay', 'ruler'), ('Mia', 'glue')]`}},{line:7,vars:{orders:`[('Mia', 'pen'), ('Jay', 'ruler'), ('Mia', 'glue')]`,by:`{}`}},{line:8,vars:{orders:`[('Mia', 'pen'), ('Jay', 'ruler'), ('Mia', 'glue')]`,by:`{}`,who:`'Mia'`,item:`'pen'`}},{line:9,vars:{orders:`[('Mia', 'pen'), ('Jay', 'ruler'), ('Mia', 'glue')]`,by:`{}`,who:`'Mia'`,item:`'pen'`}},{line:11,vars:{orders:`[('Mia', 'pen'), ('Jay', 'ruler'), ('Mia', 'glue')]`,by:`{}`,who:`'Mia'`,item:`'pen'`},raised:`KeyError: 'Mia'`}],error:`KeyError: 'Mia'`},"py-set-08@v1":{steps:[{line:2,vars:{shops:`['North', 'South', 'North']`}},{line:3,vars:{shops:`['North', 'South', 'North']`,seen:`{}`}},{line:4,vars:{shops:`['North', 'South', 'North']`,seen:`{}`,s:`'North'`}},{line:5,vars:{shops:`['North', 'South', 'North']`,seen:`{}`,s:`'North'`},raised:`AttributeError: 'dict' object has no attribute 'add'`}],error:`AttributeError: 'dict' object has no attribute 'add'`},"py-set-09@v1":{code:`ids = [7, 3, 7, 5, 3]
seen = set()
out = []
for x in ids:
    if x in seen:
        continue
    seen.add(x)
    out.append(x)
print(out)`,note:`Ran the lines in the correct order.`,steps:[{line:1,vars:{ids:`[7, 3, 7, 5, 3]`}},{line:2,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`set()`}},{line:3,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`set()`,out:`[]`}},{line:4,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`set()`,out:`[]`,x:`7`}},{line:5,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`set()`,out:`[]`,x:`7`}},{line:7,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`{7}`,out:`[]`,x:`7`}},{line:8,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`{7}`,out:`[7]`,x:`7`}},{line:4,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`{7}`,out:`[7]`,x:`3`}},{line:5,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`{7}`,out:`[7]`,x:`3`}},{line:7,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`{3, 7}`,out:`[7]`,x:`3`}},{line:8,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`{3, 7}`,out:`[7, 3]`,x:`3`}},{line:4,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`{3, 7}`,out:`[7, 3]`,x:`7`}},{line:5,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`{3, 7}`,out:`[7, 3]`,x:`7`}},{line:6,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`{3, 7}`,out:`[7, 3]`,x:`7`}},{line:4,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`{3, 7}`,out:`[7, 3]`,x:`5`}},{line:5,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`{3, 7}`,out:`[7, 3]`,x:`5`}},{line:7,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`{3, 5, 7}`,out:`[7, 3]`,x:`5`}},{line:8,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`{3, 5, 7}`,out:`[7, 3, 5]`,x:`5`}},{line:4,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`{3, 5, 7}`,out:`[7, 3, 5]`,x:`3`}},{line:5,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`{3, 5, 7}`,out:`[7, 3, 5]`,x:`3`}},{line:6,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`{3, 5, 7}`,out:`[7, 3, 5]`,x:`3`}},{line:4,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`{3, 5, 7}`,out:`[7, 3, 5]`,x:`3`}},{line:9,vars:{ids:`[7, 3, 7, 5, 3]`,seen:`{3, 5, 7}`,out:`[7, 3, 5]`,x:`3`},out:`[7, 3, 5]
`}]},"py-func-08@v1":{steps:[{line:1,vars:{add_memo:`<function add_memo>`}},{line:2,scope:`add_memo`,vars:{text:`'ship'`,memos:`None`}},{line:3,scope:`add_memo`,vars:{text:`'ship'`,memos:`[]`}},{line:4,scope:`add_memo`,vars:{text:`'ship'`,memos:`['ship']`}},{line:5,scope:`add_memo`,vars:{text:`'ship'`,memos:`['ship']`},returned:`['ship']`},{line:7,vars:{add_memo:`<function add_memo>`,a:`['ship']`}},{line:2,scope:`add_memo`,vars:{text:`'pack'`,memos:`['ship']`}},{line:4,scope:`add_memo`,vars:{text:`'pack'`,memos:`['ship', 'pack']`}},{line:5,scope:`add_memo`,vars:{text:`'pack'`,memos:`['ship', 'pack']`},returned:`['ship', 'pack']`},{line:8,vars:{add_memo:`<function add_memo>`,a:`['ship', 'pack']`}},{line:2,scope:`add_memo`,vars:{text:`'return'`,memos:`None`}},{line:3,scope:`add_memo`,vars:{text:`'return'`,memos:`[]`}},{line:4,scope:`add_memo`,vars:{text:`'return'`,memos:`['return']`}},{line:5,scope:`add_memo`,vars:{text:`'return'`,memos:`['return']`},returned:`['return']`},{line:9,vars:{add_memo:`<function add_memo>`,a:`['ship', 'pack']`,c:`['return']`}},{line:10,vars:{add_memo:`<function add_memo>`,a:`['ship', 'pack']`,c:`['return']`},out:`['ship', 'pack'] ['return']
`}]},"py-func-09@v1":{steps:[{line:2,vars:{banner:`<function banner>`}},{line:3,scope:`banner`,vars:{text:`'Notice'`,mark:`'#'`,times:`1`,edge:`'#'`}},{line:4,scope:`banner`,vars:{text:`'Notice'`,mark:`'#'`,times:`1`,edge:`'#'`},returned:`'#Notice#'`},{line:6,vars:{banner:`<function banner>`,note:`'#Notice#'`}},{line:3,scope:`banner`,vars:{text:`'Deadline'`,mark:`3`,times:`1`,edge:`3`}},{line:4,scope:`banner`,vars:{text:`'Deadline'`,mark:`3`,times:`1`,edge:`3`},raised:`TypeError: unsupported operand type(s) for +: 'int' and 'str'`},{line:7,vars:{banner:`<function banner>`,note:`'#Notice#'`},raised:`TypeError: unsupported operand type(s) for +: 'int' and 'str'`}],error:`TypeError: unsupported operand type(s) for +: 'int' and 'str'`},"py-star-08@v1":{steps:[{line:1,vars:{order:`<function order>`}},{line:2,scope:`order`,vars:{menu:`'latte'`,size:`'L'`,extra:`{'shot': 2}`},returned:`('L', {'shot': 2})`},{line:4,vars:{order:`<function order>`},out:`('L', {'shot': 2})
`}]},"py-star-09@v1":{code:`def log(level, *words):
    print(level + ":", *words)

parts = ["Low", "stock"]
log("Warning", "Low", "stock")`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:1,vars:{log:`<function log>`}},{line:4,vars:{log:`<function log>`,parts:`['Low', 'stock']`}},{line:2,scope:`log`,vars:{level:`'Warning'`,words:`('Low', 'stock')`},out:`Warning: Low stock
`,returned:`None`},{line:5,vars:{log:`<function log>`,parts:`['Low', 'stock']`}}]},"py-class-deco-09@v1":{steps:[{line:1,vars:{Item:`<class 'Item'>`}},{line:8,scope:`from_text`,vars:{cls:`<class 'Item'>`,text:`'pen:3'`,name:`'pen'`,qty:`'3'`}},{line:9,scope:`from_text`,vars:{cls:`<class 'Item'>`,text:`'pen:3'`,name:`'pen'`,qty:`'3'`},returned:`('pen', 3)`},{line:11,vars:{Item:`<class 'Item'>`,pen:`('pen', 3)`}},{line:8,scope:`from_text`,vars:{cls:`<class 'Item'>`,text:`'glue:2'`,name:`'glue'`,qty:`'2'`}},{line:9,scope:`from_text`,vars:{cls:`<class 'Item'>`,text:`'glue:2'`,name:`'glue'`,qty:`'2'`},returned:`('glue', 2)`},{line:12,vars:{Item:`<class 'Item'>`,pen:`('pen', 3)`,glue:`('glue', 2)`}},{line:13,vars:{Item:`<class 'Item'>`,pen:`('pen', 3)`,glue:`('glue', 2)`},raised:`AttributeError: 'tuple' object has no attribute 'qty'`}],error:`AttributeError: 'tuple' object has no attribute 'qty'`},"py-error-08@v1":{steps:[{line:1,vars:{status:`'order'`}},{line:2,vars:{status:`'order'`}},{line:3,vars:{status:`'order-received'`}},{line:4,vars:{status:`'order-received'`},raised:`ValueError: invalid literal for int() with base 10: '3x'`},{line:6,vars:{status:`'order-received'`}},{line:7,vars:{status:`'order-received-pending'`}},{line:8,vars:{status:`'order-received-pending'`},out:`order-received-pending
`}]},"py-error-09@v1":{steps:[{line:2,vars:{orders:`[('pen', '3'), ('glue', 'two'), ('ruler', '0')]`}},{line:4,vars:{orders:`[('pen', '3'), ('glue', 'two'), ('ruler', '0')]`,qty:`{}`}},{line:5,vars:{orders:`[('pen', '3'), ('glue', 'two'), ('ruler', '0')]`,qty:`{}`,ok_names:`[]`}},{line:6,vars:{orders:`[('pen', '3'), ('glue', 'two'), ('ruler', '0')]`,qty:`{}`,ok_names:`[]`,name:`'pen'`,text:`'3'`}},{line:7,vars:{orders:`[('pen', '3'), ('glue', 'two'), ('ruler', '0')]`,qty:`{}`,ok_names:`[]`,name:`'pen'`,text:`'3'`}},{line:8,vars:{orders:`[('pen', '3'), ('glue', 'two'), ('ruler', '0')]`,qty:`{'pen': 3}`,ok_names:`[]`,name:`'pen'`,text:`'3'`}},{line:12,vars:{orders:`[('pen', '3'), ('glue', 'two'), ('ruler', '0')]`,qty:`{'pen': 3}`,ok_names:`['pen']`,name:`'pen'`,text:`'3'`}},{line:6,vars:{orders:`[('pen', '3'), ('glue', 'two'), ('ruler', '0')]`,qty:`{'pen': 3}`,ok_names:`['pen']`,name:`'glue'`,text:`'two'`}},{line:7,vars:{orders:`[('pen', '3'), ('glue', 'two'), ('ruler', '0')]`,qty:`{'pen': 3}`,ok_names:`['pen']`,name:`'glue'`,text:`'two'`}},{line:8,vars:{orders:`[('pen', '3'), ('glue', 'two'), ('ruler', '0')]`,qty:`{'pen': 3}`,ok_names:`['pen']`,name:`'glue'`,text:`'two'`},raised:`ValueError: invalid literal for int() with base 10: 'two'`},{line:9,vars:{orders:`[('pen', '3'), ('glue', 'two'), ('ruler', '0')]`,qty:`{'pen': 3}`,ok_names:`['pen']`,name:`'glue'`,text:`'two'`}},{line:10,vars:{orders:`[('pen', '3'), ('glue', 'two'), ('ruler', '0')]`,qty:`{'pen': 3, 'glue': 0}`,ok_names:`['pen']`,name:`'glue'`,text:`'two'`}},{line:12,vars:{orders:`[('pen', '3'), ('glue', 'two'), ('ruler', '0')]`,qty:`{'pen': 3, 'glue': 0}`,ok_names:`['pen', 'glue']`,name:`'glue'`,text:`'two'`}},{line:6,vars:{orders:`[('pen', '3'), ('glue', 'two'), ('ruler', '0')]`,qty:`{'pen': 3, 'glue': 0}`,ok_names:`['pen', 'glue']`,name:`'ruler'`,text:`'0'`}},{line:7,vars:{orders:`[('pen', '3'), ('glue', 'two'), ('ruler', '0')]`,qty:`{'pen': 3, 'glue': 0}`,ok_names:`['pen', 'glue']`,name:`'ruler'`,text:`'0'`}},{line:8,vars:{orders:`[('pen', '3'), ('glue', 'two'), ('ruler', '0')]`,qty:`{'pen': 3, 'glue': 0, 'ruler': 0}`,ok_names:`['pen', 'glue']`,name:`'ruler'`,text:`'0'`}},{line:12,vars:{orders:`[('pen', '3'), ('glue', 'two'), ('ruler', '0')]`,qty:`{'pen': 3, 'glue': 0, 'ruler': 0}`,ok_names:`['pen', 'glue', 'ruler']`,name:`'ruler'`,text:`'0'`}},{line:6,vars:{orders:`[('pen', '3'), ('glue', 'two'), ('ruler', '0')]`,qty:`{'pen': 3, 'glue': 0, 'ruler': 0}`,ok_names:`['pen', 'glue', 'ruler']`,name:`'ruler'`,text:`'0'`}},{line:13,vars:{orders:`[('pen', '3'), ('glue', 'two'), ('ruler', '0')]`,qty:`{'pen': 3, 'glue': 0, 'ruler': 0}`,ok_names:`['pen', 'glue', 'ruler']`,name:`'ruler'`,text:`'0'`},out:`['pen', 'glue', 'ruler']
`}]},"py-str-09@v1":{steps:[{line:1,vars:{memo:`'pen 2  glue 1'`}},{line:2,vars:{memo:`'pen 2  glue 1'`},out:`['pen', '2', '', 'glue', '1']
`}]},"py-tuple-09@v1":{code:`a, b = 3, 8
a, b = b, a + b
print(a, b)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{a:`3`,b:`8`}},{line:2,vars:{a:`8`,b:`11`}},{line:3,vars:{a:`8`,b:`11`},out:`8 11
`}]},"py-str-10@v1":{steps:[{line:1,vars:{menu:`'  Icy OJ  '`}},{line:2,vars:{menu:`'  Icy OJ  '`,clean:`'Icy OJ'`}},{line:3,vars:{menu:`'  Icy OJ  '`,clean:`'Icy OJ'`},out:`10 6
`}]},"py-str-11@v1":{code:`code = "CPN-4821-7730"
print(code[:4] + "*" * 4 + code[-5:])`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:1,vars:{code:`'CPN-4821-7730'`}},{line:2,vars:{code:`'CPN-4821-7730'`},out:`CPN-****-7730
`}]},"py-tuple-10@v1":{steps:[{line:1,vars:{foods:`('OJ', 'fries', 'soup')`}},{line:2,vars:{foods:`('OJ', 'fries', 'soup')`,one:`'OJ'`}},{line:3,vars:{foods:`('OJ', 'fries', 'soup')`,one:`'OJ'`,part:`('OJ',)`}},{line:4,vars:{foods:`('OJ', 'fries', 'soup')`,one:`'OJ'`,part:`('OJ',)`},out:`OJ ('OJ',) 1
`}]},"py-tuple-11@v1":{code:`order = ("A-17", "latte", 2, "takeout")
code, menu, qty, how = order
print(menu, qty)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{order:`('A-17', 'latte', 2, 'takeout')`}},{line:2,vars:{order:`('A-17', 'latte', 2, 'takeout')`,code:`'A-17'`,menu:`'latte'`,qty:`2`,how:`'takeout'`}},{line:3,vars:{order:`('A-17', 'latte', 2, 'takeout')`,code:`'A-17'`,menu:`'latte'`,qty:`2`,how:`'takeout'`},out:`latte 2
`}]},"py-iter-10@v1":{steps:[{line:1,vars:{}},{line:3,vars:{picks:`['latte', 'mocha', 'latte', 'tea', 'latte', 'mocha']`}},{line:5,vars:{picks:`['latte', 'mocha', 'latte', 'tea', 'latte', 'mocha']`,c:`Counter({'latte': 3, 'mocha': 2, 'tea': 1})`}},{line:6,vars:{picks:`['latte', 'mocha', 'latte', 'tea', 'latte', 'mocha']`,c:`Counter({'latte': 3, 'mocha': 2, 'tea': 1})`,top:`[('latte', 3)]`}},{line:7,vars:{picks:`['latte', 'mocha', 'latte', 'tea', 'latte', 'mocha']`,c:`Counter({'latte': 3, 'mocha': 2, 'tea': 1})`,top:`[('latte', 3)]`},out:`2 0 [('latte', 3)]
`}]},"py-iter-11@v1":{steps:[{line:1,vars:{}},{line:4,vars:{sold:`defaultdict(<class 'int'>, {})`}},{line:5,vars:{sold:`defaultdict(<class 'int'>, {})`,item:`'pen'`}},{line:6,vars:{sold:`defaultdict(<class 'int'>, {'pen': 1})`,item:`'pen'`}},{line:5,vars:{sold:`defaultdict(<class 'int'>, {'pen': 1})`,item:`'cup'`}},{line:6,vars:{sold:`defaultdict(<class 'int'>, {'pen': 1, 'cup': 1})`,item:`'cup'`}},{line:5,vars:{sold:`defaultdict(<class 'int'>, {'pen': 1, 'cup': 1})`,item:`'pen'`}},{line:6,vars:{sold:`defaultdict(<class 'int'>, {'pen': 2, 'cup': 1})`,item:`'pen'`}},{line:5,vars:{sold:`defaultdict(<class 'int'>, {'pen': 2, 'cup': 1})`,item:`'pen'`}},{line:7,vars:{sold:`defaultdict(<class 'int'>, {'pen': 2, 'cup': 1, 'scissors':…`,item:`'pen'`}},{line:8,vars:{sold:`defaultdict(<class 'int'>, {'pen': 2, 'cup': 1, 'scissors':…`,item:`'pen'`},out:`No scissors sold
`},{line:9,vars:{sold:`defaultdict(<class 'int'>, {'pen': 2, 'cup': 1, 'scissors':…`,item:`'pen'`,kinds:`3`}},{line:10,vars:{sold:`defaultdict(<class 'int'>, {'pen': 2, 'cup': 1, 'scissors':…`,item:`'pen'`,kinds:`3`},out:`3 types
`}]},"py-class-09@v1":{steps:[{line:1,vars:{Lamp:`<class 'Lamp'>`}},{line:8,vars:{Lamp:`<class 'Lamp'>`,Desk:`<class 'Desk'>`}},{line:3,scope:`__init__`,vars:{self:`Lamp(room='living room')`,room:`'living room'`},returned:`None`},{line:12,vars:{Lamp:`<class 'Lamp'>`,Desk:`<class 'Desk'>`,a:`Lamp(room='living room')`}},{line:3,scope:`__init__`,vars:{self:`Desk(room='bedroom')`,room:`'bedroom'`},returned:`None`},{line:13,vars:{Lamp:`<class 'Lamp'>`,Desk:`<class 'Desk'>`,a:`Lamp(room='living room')`,b:`Desk(room='bedroom')`}},{line:6,scope:`info`,vars:{self:`Lamp(room='living room')`},returned:`'living room light'`},{line:10,scope:`info`,vars:{self:`Desk(room='bedroom')`},returned:`'bedroom desk lamp'`},{line:14,vars:{Lamp:`<class 'Lamp'>`,Desk:`<class 'Desk'>`,a:`Lamp(room='living room')`,b:`Desk(room='bedroom')`},out:`living room light bedroom desk lamp
`}]},"py-class-10@v1":{steps:[{line:1,vars:{Cart:`<class 'Cart'>`}},{line:3,scope:`__init__`,vars:{self:`Cart(owner='Mia')`,owner:`'Mia'`}},{line:4,scope:`__init__`,vars:{self:`Cart(owner='Mia')`,owner:`'Mia'`,items:`[]`},returned:`None`},{line:9,vars:{Cart:`<class 'Cart'>`,c:`Cart(owner='Mia')`}},{line:7,scope:`add`,vars:{self:`Cart(owner='Mia')`,name:`'pen'`},raised:`AttributeError: 'Cart' object has no attribute 'items'`},{line:10,vars:{Cart:`<class 'Cart'>`,c:`Cart(owner='Mia')`},raised:`AttributeError: 'Cart' object has no attribute 'items'`}],error:`AttributeError: 'Cart' object has no attribute 'items'`},"py-decorator-09@v1":{steps:[{line:1,vars:{cheer:`<function cheer>`}},{line:6,vars:{cheer:`<function cheer>`}},{line:7,vars:{cheer:`<function cheer>`}},{line:2,scope:`cheer`,vars:{func:`<function greet>`,wrapper:`<function cheer.<locals>.wrapper>`}},{line:4,scope:`cheer`,vars:{func:`<function greet>`,wrapper:`<function cheer.<locals>.wrapper>`},returned:`<function cheer.<locals>.wrapper>`},{line:6,vars:{cheer:`<function cheer>`}},{line:7,vars:{cheer:`<function cheer>`,greet:`<function cheer.<locals>.wrapper>`}},{line:8,scope:`greet`,vars:{},returned:`'Hello'`},{line:3,scope:`wrapper`,vars:{func:`<function greet>`},returned:`'Hello!'`},{line:10,vars:{cheer:`<function cheer>`,greet:`<function cheer.<locals>.wrapper>`},out:`Hello! wrapper
`}]},"py-decorator-10@v1":{code:`names = []
def remember(func):
    names.append(func.__name__)
    return func

def guard(func):
    def check():
        return "Confirm " + func()
    return check

@remember
@guard
def pay():
    return "payment"

print(pay() == "Confirm payment")`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:1,vars:{names:`[]`}},{line:2,vars:{names:`[]`,remember:`<function remember>`}},{line:6,vars:{names:`[]`,remember:`<function remember>`,guard:`<function guard>`}},{line:11,vars:{names:`[]`,remember:`<function remember>`,guard:`<function guard>`}},{line:12,vars:{names:`[]`,remember:`<function remember>`,guard:`<function guard>`}},{line:13,vars:{names:`[]`,remember:`<function remember>`,guard:`<function guard>`}},{line:7,scope:`guard`,vars:{func:`<function pay>`,check:`<function guard.<locals>.check>`}},{line:9,scope:`guard`,vars:{func:`<function pay>`,check:`<function guard.<locals>.check>`},returned:`<function guard.<locals>.check>`},{line:12,vars:{names:`[]`,remember:`<function remember>`,guard:`<function guard>`}},{line:3,scope:`remember`,vars:{func:`<function guard.<locals>.check>`}},{line:4,scope:`remember`,vars:{func:`<function guard.<locals>.check>`},returned:`<function guard.<locals>.check>`},{line:11,vars:{names:`['check']`,remember:`<function remember>`,guard:`<function guard>`}},{line:13,vars:{names:`['check']`,remember:`<function remember>`,guard:`<function guard>`,pay:`<function guard.<locals>.check>`}},{line:14,scope:`pay`,vars:{},returned:`'payment'`},{line:8,scope:`check`,vars:{func:`<function pay>`},returned:`'Confirm payment'`},{line:16,vars:{names:`['check']`,remember:`<function remember>`,guard:`<function guard>`,pay:`<function guard.<locals>.check>`},out:`True
`}]},"py-dict-10@v1":{steps:[{line:1,vars:{stock:`{'pen': 4, 'glue': 0, 'ruler': 7}`}},{line:2,vars:{stock:`{'pen': 4, 'glue': 0, 'ruler': 7, 'cup': 0}`}},{line:3,vars:{stock:`{'pen': 4, 'glue': 0, 'ruler': 7, 'cup': 0}`,n:`4`}},{line:4,vars:{stock:`{'pen': 4, 'glue': 0, 'ruler': 7, 'cup': 0}`,n:`4`},out:`4 True False
`}]},"py-dict-11@v1":{code:`kind = {"cup": "kitchen", "pen": "stationery",
        "ruler": "stationery", "plate": "kitchen"}
by = {}
for name, cat in kind.items():
    by[cat] = by.get(cat, []) + [name]
print(by["stationery"] == ["pen", "ruler"])`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:1,vars:{}},{line:2,vars:{}},{line:1,vars:{kind:`{'cup': 'kitchen', 'pen': 'stationery', 'ruler': 'stationer…`}},{line:3,vars:{kind:`{'cup': 'kitchen', 'pen': 'stationery', 'ruler': 'stationer…`,by:`{}`}},{line:4,vars:{kind:`{'cup': 'kitchen', 'pen': 'stationery', 'ruler': 'stationer…`,by:`{}`,name:`'cup'`,cat:`'kitchen'`}},{line:5,vars:{kind:`{'cup': 'kitchen', 'pen': 'stationery', 'ruler': 'stationer…`,by:`{'kitchen': ['cup']}`,name:`'cup'`,cat:`'kitchen'`}},{line:4,vars:{kind:`{'cup': 'kitchen', 'pen': 'stationery', 'ruler': 'stationer…`,by:`{'kitchen': ['cup']}`,name:`'pen'`,cat:`'stationery'`}},{line:5,vars:{kind:`{'cup': 'kitchen', 'pen': 'stationery', 'ruler': 'stationer…`,by:`{'kitchen': ['cup'], 'stationery': ['pen']}`,name:`'pen'`,cat:`'stationery'`}},{line:4,vars:{kind:`{'cup': 'kitchen', 'pen': 'stationery', 'ruler': 'stationer…`,by:`{'kitchen': ['cup'], 'stationery': ['pen']}`,name:`'ruler'`,cat:`'stationery'`}},{line:5,vars:{kind:`{'cup': 'kitchen', 'pen': 'stationery', 'ruler': 'stationer…`,by:`{'kitchen': ['cup'], 'stationery': ['pen', 'ruler']}`,name:`'ruler'`,cat:`'stationery'`}},{line:4,vars:{kind:`{'cup': 'kitchen', 'pen': 'stationery', 'ruler': 'stationer…`,by:`{'kitchen': ['cup'], 'stationery': ['pen', 'ruler']}`,name:`'plate'`,cat:`'kitchen'`}},{line:5,vars:{kind:`{'cup': 'kitchen', 'pen': 'stationery', 'ruler': 'stationer…`,by:`{'kitchen': ['cup', 'plate'], 'stationery': ['pen', 'ruler'…`,name:`'plate'`,cat:`'kitchen'`}},{line:4,vars:{kind:`{'cup': 'kitchen', 'pen': 'stationery', 'ruler': 'stationer…`,by:`{'kitchen': ['cup', 'plate'], 'stationery': ['pen', 'ruler'…`,name:`'plate'`,cat:`'kitchen'`}},{line:6,vars:{kind:`{'cup': 'kitchen', 'pen': 'stationery', 'ruler': 'stationer…`,by:`{'kitchen': ['cup', 'plate'], 'stationery': ['pen', 'ruler'…`,name:`'plate'`,cat:`'kitchen'`},out:`True
`}]},"py-error-10@v1":{code:`got = []
try:
    for c in ["5", "x", "8"]:
        got.append(int(c))
except ValueError:
    got.append(0)
print(got)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{got:`[]`}},{line:2,vars:{got:`[]`}},{line:3,vars:{got:`[]`,c:`'5'`}},{line:4,vars:{got:`[5]`,c:`'5'`}},{line:3,vars:{got:`[5]`,c:`'x'`}},{line:4,vars:{got:`[5]`,c:`'x'`},raised:`ValueError: invalid literal for int() with base 10: 'x'`},{line:5,vars:{got:`[5]`,c:`'x'`}},{line:6,vars:{got:`[5, 0]`,c:`'x'`}},{line:7,vars:{got:`[5, 0]`,c:`'x'`},out:`[5, 0]
`}]},"py-class-deco-10@v1":{steps:[{line:1,vars:{}},{line:3,vars:{}},{line:4,vars:{}},{line:3,vars:{}},{line:4,vars:{Tag:`<class 'Tag'>`}},{line:8,vars:{Tag:`<class 'Tag'>`,t:`Tag(code='07', label='standard')`}},{line:9,vars:{Tag:`<class 'Tag'>`,t:`Tag(code='07', label='standard')`},out:`Tag(code='07', label='standard')
`}]},"py-values-10@v1":{code:`sec = 7385
h = sec // 3600
sec = sec % 3600
m = sec // 60
sec = sec % 60
print(h, m, sec)`,note:`Ran the lines in the correct order.`,steps:[{line:1,vars:{sec:`7385`}},{line:2,vars:{sec:`7385`,h:`2`}},{line:3,vars:{sec:`185`,h:`2`}},{line:4,vars:{sec:`185`,h:`2`,m:`3`}},{line:5,vars:{sec:`5`,h:`2`,m:`3`}},{line:6,vars:{sec:`5`,h:`2`,m:`3`},out:`2 3 5
`}]},"py-list-10@v1":{steps:[{line:1,vars:{rows:`[['Jan', 120]]`}},{line:2,vars:{rows:`[['Jan', 120]]`,more:`[['Feb', 95], ['Mar', 140]]`}},{line:3,vars:{rows:`[['Jan', 120], ['Feb', 95], ['Mar', 140]]`,more:`[['Feb', 95], ['Mar', 140]]`}},{line:4,vars:{rows:`[['Jan', 120], ['Feb', 95], ['Mar', 140]]`,more:`[['Feb', 95], ['Mar', 140]]`},out:`3 ['Feb', 95]
`}]},"py-list-11@v1":{code:`north = [["pen", 5], ["ruler", 2]]
south = [["glue", 7]]
total = north + south
south[0][1] = 0
south.append(["cup", 4])
north[1] = ["ruler", 9]
print(total[2] == ["glue", 0])`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{north:`[['pen', 5], ['ruler', 2]]`}},{line:2,vars:{north:`[['pen', 5], ['ruler', 2]]`,south:`[['glue', 7]]`}},{line:3,vars:{north:`[['pen', 5], ['ruler', 2]]`,south:`[['glue', 7]]`,total:`[['pen', 5], ['ruler', 2], ['glue', 7]]`}},{line:4,vars:{north:`[['pen', 5], ['ruler', 2]]`,south:`[['glue', 0]]`,total:`[['pen', 5], ['ruler', 2], ['glue', 0]]`}},{line:5,vars:{north:`[['pen', 5], ['ruler', 2]]`,south:`[['glue', 0], ['cup', 4]]`,total:`[['pen', 5], ['ruler', 2], ['glue', 0]]`}},{line:6,vars:{north:`[['pen', 5], ['ruler', 9]]`,south:`[['glue', 0], ['cup', 4]]`,total:`[['pen', 5], ['ruler', 2], ['glue', 0]]`}},{line:7,vars:{north:`[['pen', 5], ['ruler', 9]]`,south:`[['glue', 0], ['cup', 4]]`,total:`[['pen', 5], ['ruler', 2], ['glue', 0]]`},out:`True
`}]},"py-set-11@v1":{code:`# Count each distinct score once.
scores = [90, 85, 90, 70, 85, 60]
second = sorted(set(scores), reverse=True)[1]
print(second)`,note:`Ran with correct option 3 filled into the blank.`,steps:[{line:2,vars:{scores:`[90, 85, 90, 70, 85, 60]`}},{line:3,vars:{scores:`[90, 85, 90, 70, 85, 60]`,second:`85`}},{line:4,vars:{scores:`[90, 85, 90, 70, 85, 60]`,second:`85`},out:`85
`}]},"py-class-12@v1":{steps:[{line:1,vars:{Roll:`<class 'Roll'>`}},{line:3,scope:`__init__`,vars:{self:`Roll(day='Mon')`,day:`'Mon'`,names:`[]`}},{line:4,scope:`__init__`,vars:{self:`Roll(day='Mon', names=[])`,day:`'Mon'`,names:`[]`},returned:`None`},{line:9,vars:{Roll:`<class 'Roll'>`,mon:`Roll(day='Mon', names=[])`}},{line:3,scope:`__init__`,vars:{self:`Roll(day='Tue')`,day:`'Tue'`,names:`[]`}},{line:4,scope:`__init__`,vars:{self:`Roll(day='Tue', names=[])`,day:`'Tue'`,names:`[]`},returned:`None`},{line:10,vars:{Roll:`<class 'Roll'>`,mon:`Roll(day='Mon', names=[])`,tue:`Roll(day='Tue', names=[])`}},{line:3,scope:`__init__`,vars:{self:`Roll(day='Wed')`,day:`'Wed'`,names:`['Mia']`}},{line:4,scope:`__init__`,vars:{self:`Roll(day='Wed', names=['Mia'])`,day:`'Wed'`,names:`['Mia']`},returned:`None`},{line:11,vars:{Roll:`<class 'Roll'>`,mon:`Roll(day='Mon', names=[])`,tue:`Roll(day='Tue', names=[])`,wed:`Roll(day='Wed', names=['Mia'])`}},{line:7,scope:`check`,vars:{self:`Roll(day='Mon', names=['Jay'])`,name:`'Jay'`},returned:`None`},{line:12,vars:{Roll:`<class 'Roll'>`,mon:`Roll(day='Mon', names=['Jay'])`,tue:`Roll(day='Tue', names=['Jay'])`,wed:`Roll(day='Wed', names=['Mia'])`}},{line:7,scope:`check`,vars:{self:`Roll(day='Wed', names=['Mia', 'Zoe'])`,name:`'Zoe'`},returned:`None`},{line:13,vars:{Roll:`<class 'Roll'>`,mon:`Roll(day='Mon', names=['Jay'])`,tue:`Roll(day='Tue', names=['Jay'])`,wed:`Roll(day='Wed', names=['Mia', 'Zoe'])`}},{line:14,vars:{Roll:`<class 'Roll'>`,mon:`Roll(day='Mon', names=['Jay'])`,tue:`Roll(day='Tue', names=['Jay'])`,wed:`Roll(day='Wed', names=['Mia', 'Zoe'])`},out:`['Jay'] ['Mia', 'Zoe']
`}]},"py-error-12@v1":{steps:[{line:2,vars:{menu:`{'latte': 4500, 'mocha': None}`}},{line:4,vars:{menu:`{'latte': 4500, 'mocha': None}`,double:`<function double>`}},{line:12,vars:{menu:`{'latte': 4500, 'mocha': None}`,double:`<function double>`,n:`'latte'`}},{line:5,scope:`double`,vars:{name:`'latte'`}},{line:6,scope:`double`,vars:{name:`'latte'`},returned:`9000`},{line:13,vars:{menu:`{'latte': 4500, 'mocha': None}`,double:`<function double>`,n:`'latte'`},out:`latte 9000
`},{line:12,vars:{menu:`{'latte': 4500, 'mocha': None}`,double:`<function double>`,n:`'green tea'`}},{line:5,scope:`double`,vars:{name:`'green tea'`}},{line:6,scope:`double`,vars:{name:`'green tea'`},raised:`KeyError: 'green tea'`},{line:7,scope:`double`,vars:{name:`'green tea'`}},{line:8,scope:`double`,vars:{name:`'green tea'`},returned:`'Check price'`},{line:13,vars:{menu:`{'latte': 4500, 'mocha': None}`,double:`<function double>`,n:`'green tea'`},out:`green tea Check price
`},{line:12,vars:{menu:`{'latte': 4500, 'mocha': None}`,double:`<function double>`,n:`'mocha'`}},{line:5,scope:`double`,vars:{name:`'mocha'`}},{line:6,scope:`double`,vars:{name:`'mocha'`},raised:`TypeError: unsupported operand type(s) for *: 'NoneType' and 'int'`},{line:7,scope:`double`,vars:{name:`'mocha'`}},{line:8,scope:`double`,vars:{name:`'mocha'`},returned:`'Check price'`},{line:13,vars:{menu:`{'latte': 4500, 'mocha': None}`,double:`<function double>`,n:`'mocha'`},out:`mocha Check price
`},{line:12,vars:{menu:`{'latte': 4500, 'mocha': None}`,double:`<function double>`,n:`'mocha'`}}]},"py-decorator-11@v1":{code:`saved = {}
calls = []

def remember(func):
    def wrapper(n):
        if n not in saved:
            saved[n] = func(n)
        return saved[n]
    return wrapper

@remember
def price(n):
    calls.append(n)
    return n * 100

a = price(3)
b = price(5)
c = price(3)
print(c == 300)`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:1,vars:{saved:`{}`}},{line:2,vars:{saved:`{}`,calls:`[]`}},{line:4,vars:{saved:`{}`,calls:`[]`,remember:`<function remember>`}},{line:11,vars:{saved:`{}`,calls:`[]`,remember:`<function remember>`}},{line:12,vars:{saved:`{}`,calls:`[]`,remember:`<function remember>`}},{line:5,scope:`remember`,vars:{func:`<function price>`,wrapper:`<function remember.<locals>.wrapper>`}},{line:9,scope:`remember`,vars:{func:`<function price>`,wrapper:`<function remember.<locals>.wrapper>`},returned:`<function remember.<locals>.wrapper>`},{line:11,vars:{saved:`{}`,calls:`[]`,remember:`<function remember>`}},{line:12,vars:{saved:`{}`,calls:`[]`,remember:`<function remember>`,price:`<function remember.<locals>.wrapper>`}},{line:6,scope:`wrapper`,vars:{n:`3`,func:`<function price>`}},{line:13,scope:`price`,vars:{n:`3`}},{line:14,scope:`price`,vars:{n:`3`},returned:`300`},{line:7,scope:`wrapper`,vars:{n:`3`,func:`<function price>`}},{line:8,scope:`wrapper`,vars:{n:`3`,func:`<function price>`},returned:`300`},{line:16,vars:{saved:`{3: 300}`,calls:`[3]`,remember:`<function remember>`,price:`<function remember.<locals>.wrapper>`,a:`300`}},{line:6,scope:`wrapper`,vars:{n:`5`,func:`<function price>`}},{line:13,scope:`price`,vars:{n:`5`}},{line:14,scope:`price`,vars:{n:`5`},returned:`500`},{line:7,scope:`wrapper`,vars:{n:`5`,func:`<function price>`}},{line:8,scope:`wrapper`,vars:{n:`5`,func:`<function price>`},returned:`500`},{line:17,vars:{saved:`{3: 300, 5: 500}`,calls:`[3, 5]`,remember:`<function remember>`,price:`<function remember.<locals>.wrapper>`,a:`300`,b:`500`}},{line:6,scope:`wrapper`,vars:{n:`3`,func:`<function price>`}},{line:8,scope:`wrapper`,vars:{n:`3`,func:`<function price>`},returned:`300`},{line:18,vars:{saved:`{3: 300, 5: 500}`,calls:`[3, 5]`,remember:`<function remember>`,price:`<function remember.<locals>.wrapper>`,a:`300`,b:`500`,c:`300`}},{line:19,vars:{saved:`{3: 300, 5: 500}`,calls:`[3, 5]`,remember:`<function remember>`,price:`<function remember.<locals>.wrapper>`,a:`300`,b:`500`,c:`300`},out:`True
`}]},"py-class-deco-11@v1":{code:`from dataclasses import dataclass

@dataclass
class Parcel:
    city: str = "Seoul"
    kg: int = 1
    fragile: bool = False
p = Parcel("Busan", 3)
print(p.city, p.kg, p.fragile)`,note:`Ran the lines in the correct order.`,steps:[{line:1,vars:{}},{line:3,vars:{}},{line:4,vars:{}},{line:3,vars:{}},{line:4,vars:{Parcel:`<class 'Parcel'>`}},{line:8,vars:{Parcel:`<class 'Parcel'>`,p:`Parcel(city='Busan', kg=3, fragile=False)`}},{line:9,vars:{Parcel:`<class 'Parcel'>`,p:`Parcel(city='Busan', kg=3, fragile=False)`},out:`Busan 3 False
`}]},"py-str-12@v1":{steps:[{line:1,vars:{long:`'mousepad'`}},{line:2,vars:{long:`'mousepad'`,short:`'USB'`}},{line:3,vars:{long:`'mousepad'`,short:`'USB'`,shown:`'mouse/USB'`}},{line:4,vars:{long:`'mousepad'`,short:`'USB'`,shown:`'mouse/USB'`},out:`mouse/USB 3
`}]},"py-str-13@v1":{code:`name = "  Weekly_Report.txt  "
name = name.strip()
name = name[:-4]
name = name.replace("_", " ")
print("[" + name + "]")`,note:`Ran the lines in the correct order.`,steps:[{line:1,vars:{name:`'  Weekly_Report.txt  '`}},{line:2,vars:{name:`'Weekly_Report.txt'`}},{line:3,vars:{name:`'Weekly_Report'`}},{line:4,vars:{name:`'Weekly Report'`}},{line:5,vars:{name:`'Weekly Report'`},out:`[Weekly Report]
`}]},"py-iter-12@v1":{steps:[{line:1,vars:{waiting:`['Mia', 'Jay', 'Zoe']`}},{line:2,vars:{waiting:`['Mia', 'Jay', 'Zoe']`,it:`<list_iterator object>`}},{line:3,vars:{waiting:`['Mia', 'Jay', 'Zoe']`,it:`<list_iterator object>`,called:`['Mia', 'Jay']`}},{line:4,vars:{waiting:`['Mia', 'Jay', 'Zoe']`,it:`<list_iterator object>`,called:`['Mia', 'Jay']`},out:`['Mia', 'Jay'] ['Mia', 'Jay', 'Zoe']
`}]},"py-iter-13@v1":{code:`# Distance in km from the start to each stop.
marks = [
    0,
    12,
    30,
    41,
]
gaps = [b - a for a, b in zip(marks, marks[1:])]
print(gaps)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:2,vars:{marks:`[0, 12, 30, 41]`}},{line:8,vars:{marks:`[0, 12, 30, 41]`}},{line:8,vars:{marks:`[0, 12, 30, 41]`}},{line:8,vars:{marks:`[0, 12, 30, 41]`}},{line:8,vars:{marks:`[0, 12, 30, 41]`,gaps:`[12, 18, 11]`}},{line:9,vars:{marks:`[0, 12, 30, 41]`,gaps:`[12, 18, 11]`},out:`[12, 18, 11]
`}]},"py-control-12@v1":{code:`fees = []
for total in [50000, 30000, 29500]:
    if total >= 50000:
        fees.append(0)
    elif total >= 30000:
        fees.append(1500)
    else:
        fees.append(3000)
print(fees)`,note:`Ran with correct option 3 filled into the blank.`,steps:[{line:1,vars:{fees:`[]`}},{line:2,vars:{fees:`[]`,total:`50000`}},{line:3,vars:{fees:`[]`,total:`50000`}},{line:4,vars:{fees:`[0]`,total:`50000`}},{line:2,vars:{fees:`[0]`,total:`30000`}},{line:3,vars:{fees:`[0]`,total:`30000`}},{line:5,vars:{fees:`[0]`,total:`30000`}},{line:6,vars:{fees:`[0, 1500]`,total:`30000`}},{line:2,vars:{fees:`[0, 1500]`,total:`29500`}},{line:3,vars:{fees:`[0, 1500]`,total:`29500`}},{line:5,vars:{fees:`[0, 1500]`,total:`29500`}},{line:8,vars:{fees:`[0, 1500, 3000]`,total:`29500`}},{line:2,vars:{fees:`[0, 1500, 3000]`,total:`29500`}},{line:9,vars:{fees:`[0, 1500, 3000]`,total:`29500`},out:`[0, 1500, 3000]
`}]},"py-dict-12@v1":{code:`box = {"Jay": "L3", "Mia": "L7",
       "Leo": "L3"}
owner = {}
for name, no in box.items():
    owner[no] = name
print(list(owner) == ["L3", "L7"])`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:1,vars:{}},{line:2,vars:{}},{line:1,vars:{box:`{'Jay': 'L3', 'Mia': 'L7', 'Leo': 'L3'}`}},{line:3,vars:{box:`{'Jay': 'L3', 'Mia': 'L7', 'Leo': 'L3'}`,owner:`{}`}},{line:4,vars:{box:`{'Jay': 'L3', 'Mia': 'L7', 'Leo': 'L3'}`,owner:`{}`,name:`'Jay'`,no:`'L3'`}},{line:5,vars:{box:`{'Jay': 'L3', 'Mia': 'L7', 'Leo': 'L3'}`,owner:`{'L3': 'Jay'}`,name:`'Jay'`,no:`'L3'`}},{line:4,vars:{box:`{'Jay': 'L3', 'Mia': 'L7', 'Leo': 'L3'}`,owner:`{'L3': 'Jay'}`,name:`'Mia'`,no:`'L7'`}},{line:5,vars:{box:`{'Jay': 'L3', 'Mia': 'L7', 'Leo': 'L3'}`,owner:`{'L3': 'Jay', 'L7': 'Mia'}`,name:`'Mia'`,no:`'L7'`}},{line:4,vars:{box:`{'Jay': 'L3', 'Mia': 'L7', 'Leo': 'L3'}`,owner:`{'L3': 'Jay', 'L7': 'Mia'}`,name:`'Leo'`,no:`'L3'`}},{line:5,vars:{box:`{'Jay': 'L3', 'Mia': 'L7', 'Leo': 'L3'}`,owner:`{'L3': 'Leo', 'L7': 'Mia'}`,name:`'Leo'`,no:`'L3'`}},{line:4,vars:{box:`{'Jay': 'L3', 'Mia': 'L7', 'Leo': 'L3'}`,owner:`{'L3': 'Leo', 'L7': 'Mia'}`,name:`'Leo'`,no:`'L3'`}},{line:6,vars:{box:`{'Jay': 'L3', 'Mia': 'L7', 'Leo': 'L3'}`,owner:`{'L3': 'Leo', 'L7': 'Mia'}`,name:`'Leo'`,no:`'L3'`},out:`True
`}]},"py-decorator-12@v1":{steps:[{line:2,vars:{calls:`[]`}},{line:4,vars:{calls:`[]`,logged:`<function logged>`}},{line:10,vars:{calls:`[]`,logged:`<function logged>`}},{line:11,vars:{calls:`[]`,logged:`<function logged>`}},{line:5,scope:`logged`,vars:{func:`<function save>`,wrapper:`<function logged.<locals>.wrapper>`}},{line:8,scope:`logged`,vars:{func:`<function save>`,wrapper:`<function logged.<locals>.wrapper>`},returned:`<function save>`},{line:10,vars:{calls:`[]`,logged:`<function logged>`}},{line:11,vars:{calls:`[]`,logged:`<function logged>`,save:`<function save>`}},{line:12,scope:`save`,vars:{},returned:`'Saved'`},{line:12,scope:`save`,vars:{},returned:`'Saved'`},{line:14,vars:{calls:`[]`,logged:`<function logged>`,save:`<function save>`},out:`Saved Saved []
`}]},"py-control-13@v1":{code:`stock = [3, 0, 5]
marks = ["" if n > 0 else "Sold out" for n in stock]
print(marks)`,note:`Ran with correct option 4 filled into the blank.`,steps:[{line:1,vars:{stock:`[3, 0, 5]`}},{line:2,vars:{stock:`[3, 0, 5]`}},{line:2,vars:{stock:`[3, 0, 5]`}},{line:2,vars:{stock:`[3, 0, 5]`}},{line:2,vars:{stock:`[3, 0, 5]`,marks:`['', 'Sold out', '']`}},{line:3,vars:{stock:`[3, 0, 5]`,marks:`['', 'Sold out', '']`},out:`['', 'Sold out', '']
`}]},"py-class-deco-13@v1":{code:`class Ticket:
    issued = 0

    def __init__(self, seat):
        self.seat = seat

    @classmethod
    def issue(cls, seat):
        cls.issued += 1
        return cls(seat)

a = Ticket.issue("A1")
b = Ticket.issue("B2")
c = Ticket("C3")
print(Ticket.issued, b.seat)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{Ticket:`<class 'Ticket'>`}},{line:9,scope:`issue`,vars:{cls:`<class 'Ticket'>`,seat:`'A1'`}},{line:5,scope:`__init__`,vars:{self:`Ticket(seat='A1')`,seat:`'A1'`},returned:`None`},{line:10,scope:`issue`,vars:{cls:`<class 'Ticket'>`,seat:`'A1'`},returned:`Ticket(seat='A1')`},{line:12,vars:{Ticket:`<class 'Ticket'>`,a:`Ticket(seat='A1')`}},{line:9,scope:`issue`,vars:{cls:`<class 'Ticket'>`,seat:`'B2'`}},{line:5,scope:`__init__`,vars:{self:`Ticket(seat='B2')`,seat:`'B2'`},returned:`None`},{line:10,scope:`issue`,vars:{cls:`<class 'Ticket'>`,seat:`'B2'`},returned:`Ticket(seat='B2')`},{line:13,vars:{Ticket:`<class 'Ticket'>`,a:`Ticket(seat='A1')`,b:`Ticket(seat='B2')`}},{line:5,scope:`__init__`,vars:{self:`Ticket(seat='C3')`,seat:`'C3'`},returned:`None`},{line:14,vars:{Ticket:`<class 'Ticket'>`,a:`Ticket(seat='A1')`,b:`Ticket(seat='B2')`,c:`Ticket(seat='C3')`}},{line:15,vars:{Ticket:`<class 'Ticket'>`,a:`Ticket(seat='A1')`,b:`Ticket(seat='B2')`,c:`Ticket(seat='C3')`},out:`2 B2
`}]},"py-class-14@v1":{code:`class Member:
    def __init__(self):
        self.grade = "Standard"
        self.point = 0

class Vip(Member):
    def __init__(self):
        super().__init__()
        self.grade = "VIP"
        self.point += 1000
v = Vip()
print(v.grade, v.point)`,note:`Ran the lines in the correct order.`,steps:[{line:1,vars:{Member:`<class 'Member'>`}},{line:6,vars:{Member:`<class 'Member'>`,Vip:`<class 'Vip'>`}},{line:3,scope:`__init__`,vars:{self:`Vip(grade='Standard')`}},{line:4,scope:`__init__`,vars:{self:`Vip(grade='Standard', point=0)`},returned:`None`},{line:8,scope:`__init__`,vars:{self:`Vip(grade='Standard', point=0)`}},{line:9,scope:`__init__`,vars:{self:`Vip(grade='VIP', point=0)`}},{line:10,scope:`__init__`,vars:{self:`Vip(grade='VIP', point=1000)`},returned:`None`},{line:11,vars:{Member:`<class 'Member'>`,Vip:`<class 'Vip'>`,v:`Vip(grade='VIP', point=1000)`}},{line:12,vars:{Member:`<class 'Member'>`,Vip:`<class 'Vip'>`,v:`Vip(grade='VIP', point=1000)`},out:`VIP 1000
`}]},"py-list-12@v1":{code:`row = []
stores = [row, row[:]]
stores[0].append("pen")
stores[1].append("ruler")
print(stores)`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:1,vars:{row:`[]`}},{line:2,vars:{row:`[]`,stores:`[[], []]`}},{line:3,vars:{row:`['pen']`,stores:`[['pen'], []]`}},{line:4,vars:{row:`['pen']`,stores:`[['pen'], ['ruler']]`}},{line:5,vars:{row:`['pen']`,stores:`[['pen'], ['ruler']]`},out:`[['pen'], ['ruler']]
`}]},"py-set-12@v1":{code:`north = ["pen", "ruler", "pen", "glue"]
south = ["glue", "pen", "ruler"]
print(set(north) == set(south))`,note:`Ran with correct option 3 filled into the blank.`,steps:[{line:1,vars:{north:`['pen', 'ruler', 'pen', 'glue']`}},{line:2,vars:{north:`['pen', 'ruler', 'pen', 'glue']`,south:`['glue', 'pen', 'ruler']`}},{line:3,vars:{north:`['pen', 'ruler', 'pen', 'glue']`,south:`['glue', 'pen', 'ruler']`},out:`True
`}]},"py-func-14@v1":{code:`def tag(name, qty=1):
    return name + ":" + str(qty)

a = tag("pen")
b = tag("ruler", 3)
c = tag(qty=2, name="glue")
print(a, b, c)`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:1,vars:{tag:`<function tag>`}},{line:2,scope:`tag`,vars:{name:`'pen'`,qty:`1`},returned:`'pen:1'`},{line:4,vars:{tag:`<function tag>`,a:`'pen:1'`}},{line:2,scope:`tag`,vars:{name:`'ruler'`,qty:`3`},returned:`'ruler:3'`},{line:5,vars:{tag:`<function tag>`,a:`'pen:1'`,b:`'ruler:3'`}},{line:2,scope:`tag`,vars:{name:`'glue'`,qty:`2`},returned:`'glue:2'`},{line:6,vars:{tag:`<function tag>`,a:`'pen:1'`,b:`'ruler:3'`,c:`'glue:2'`}},{line:7,vars:{tag:`<function tag>`,a:`'pen:1'`,b:`'ruler:3'`,c:`'glue:2'`},out:`pen:1 ruler:3 glue:2
`}]},"py-class-15@v1":{steps:[{line:1,vars:{Notice:`<class 'Notice'>`}},{line:6,vars:{Notice:`<class 'Notice'>`,Urgent:`<class 'Urgent'>`}},{line:4,scope:`show`,vars:{self:`Notice()`,text:`'Maintenance'`},returned:`'Notice: Maintenance'`},{line:9,vars:{Notice:`<class 'Notice'>`,Urgent:`<class 'Urgent'>`},out:`Notice: Maintenance
`},{line:4,scope:`show`,vars:{self:`Urgent()`,text:`'Outage'`},returned:`'Notice: Outage'`},{line:10,vars:{Notice:`<class 'Notice'>`,Urgent:`<class 'Urgent'>`},out:`Notice: Outage
`}]},"py-list-13@v1":{code:`cart = ["milk"]
cart.append("OJ")
print(cart, len(cart))`,note:`Ran with correct option 3 filled into the blank.`,steps:[{line:1,vars:{cart:`['milk']`}},{line:2,vars:{cart:`['milk', 'OJ']`}},{line:3,vars:{cart:`['milk', 'OJ']`},out:`['milk', 'OJ'] 2
`}]},"py-tuple-13@v1":{code:`menu = ["kimbap"]
slot = ("lunch", menu)
menu.append("ramen")
print(slot)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{menu:`['kimbap']`}},{line:2,vars:{menu:`['kimbap']`,slot:`('lunch', ['kimbap'])`}},{line:3,vars:{menu:`['kimbap', 'ramen']`,slot:`('lunch', ['kimbap', 'ramen'])`}},{line:4,vars:{menu:`['kimbap', 'ramen']`,slot:`('lunch', ['kimbap', 'ramen'])`},out:`('lunch', ['kimbap', 'ramen'])
`}]},"py-error-13@v1":{steps:[{line:1,vars:{top:`<function top>`}},{line:4,vars:{top:`<function top>`,heads:`<function heads>`}},{line:13,vars:{top:`<function top>`,heads:`<function heads>`,table:`{'Mon': [3, 5], 'Tue': []}`}},{line:14,vars:{top:`<function top>`,heads:`<function heads>`,table:`{'Mon': [3, 5], 'Tue': []}`,week:`['Mon', 'Tue', 'Wed']`}},{line:15,vars:{top:`<function top>`,heads:`<function heads>`,table:`{'Mon': [3, 5], 'Tue': []}`,week:`['Mon', 'Tue', 'Wed']`}},{line:5,scope:`heads`,vars:{table:`{'Mon': [3, 5], 'Tue': []}`,days:`['Mon', 'Tue', 'Wed']`,out:`[]`}},{line:6,scope:`heads`,vars:{table:`{'Mon': [3, 5], 'Tue': []}`,days:`['Mon', 'Tue', 'Wed']`,out:`[]`,d:`'Mon'`}},{line:7,scope:`heads`,vars:{table:`{'Mon': [3, 5], 'Tue': []}`,days:`['Mon', 'Tue', 'Wed']`,out:`[]`,d:`'Mon'`}},{line:2,scope:`top`,vars:{row:`[3, 5]`},returned:`3`},{line:8,scope:`heads`,vars:{table:`{'Mon': [3, 5], 'Tue': []}`,days:`['Mon', 'Tue', 'Wed']`,out:`[3]`,d:`'Mon'`}},{line:6,scope:`heads`,vars:{table:`{'Mon': [3, 5], 'Tue': []}`,days:`['Mon', 'Tue', 'Wed']`,out:`[3]`,d:`'Tue'`}},{line:7,scope:`heads`,vars:{table:`{'Mon': [3, 5], 'Tue': []}`,days:`['Mon', 'Tue', 'Wed']`,out:`[3]`,d:`'Tue'`}},{line:2,scope:`top`,vars:{row:`[]`},raised:`IndexError: list index out of range`},{line:8,scope:`heads`,vars:{table:`{'Mon': [3, 5], 'Tue': []}`,days:`['Mon', 'Tue', 'Wed']`,out:`[3]`,d:`'Tue'`},raised:`IndexError: list index out of range`},{line:9,scope:`heads`,vars:{table:`{'Mon': [3, 5], 'Tue': []}`,days:`['Mon', 'Tue', 'Wed']`,out:`[3]`,d:`'Tue'`}},{line:10,scope:`heads`,vars:{table:`{'Mon': [3, 5], 'Tue': []}`,days:`['Mon', 'Tue', 'Wed']`,out:`[3, '-']`,d:`'Tue'`}},{line:6,scope:`heads`,vars:{table:`{'Mon': [3, 5], 'Tue': []}`,days:`['Mon', 'Tue', 'Wed']`,out:`[3, '-']`,d:`'Wed'`}},{line:7,scope:`heads`,vars:{table:`{'Mon': [3, 5], 'Tue': []}`,days:`['Mon', 'Tue', 'Wed']`,out:`[3, '-']`,d:`'Wed'`}},{line:8,scope:`heads`,vars:{table:`{'Mon': [3, 5], 'Tue': []}`,days:`['Mon', 'Tue', 'Wed']`,out:`[3, '-']`,d:`'Wed'`},raised:`KeyError: 'Wed'`},{line:9,scope:`heads`,vars:{table:`{'Mon': [3, 5], 'Tue': []}`,days:`['Mon', 'Tue', 'Wed']`,out:`[3, '-']`,d:`'Wed'`},returned:`None`},{line:16,vars:{top:`<function top>`,heads:`<function heads>`,table:`{'Mon': [3, 5], 'Tue': []}`,week:`['Mon', 'Tue', 'Wed']`},raised:`KeyError: 'Wed'`},{line:17,vars:{top:`<function top>`,heads:`<function heads>`,table:`{'Mon': [3, 5], 'Tue': []}`,week:`['Mon', 'Tue', 'Wed']`}},{line:18,vars:{top:`<function top>`,heads:`<function heads>`,table:`{'Mon': [3, 5], 'Tue': []}`,week:`['Mon', 'Tue', 'Wed']`},out:`Missing day
`}]},"py-str-14@v1":{steps:[{line:1,vars:{memo:`'Gift wrap, express shipping'`}},{line:2,vars:{memo:`'Gift wrap, express shipping'`,fixed:`'Gift wrap, express shipping'`}},{line:3,vars:{memo:`'Gift wrap, express shipping'`,fixed:`'Gift wrap, express shipping'`,a:`False`}},{line:4,vars:{memo:`'Gift wrap, express shipping'`,fixed:`'Gift wrap, express shipping'`,a:`False`,b:`True`}},{line:5,vars:{memo:`'Gift wrap, express shipping'`,fixed:`'Gift wrap, express shipping'`,a:`False`,b:`True`,c:`False`}},{line:6,vars:{memo:`'Gift wrap, express shipping'`,fixed:`'Gift wrap, express shipping'`,a:`False`,b:`True`,c:`False`},out:`False True False
`}]},"py-control-14@v1":{steps:[{line:2,vars:{}},{line:3,vars:{}},{line:4,vars:{}},{line:1,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`}},{line:6,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`,count:`0`}},{line:7,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`,count:`0`,shelf:`['pen', 'glue']`}},{line:8,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`,count:`0`,shelf:`['pen', 'glue']`,item:`'pen'`}},{line:9,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`,count:`0`,shelf:`['pen', 'glue']`,item:`'pen'`}},{line:8,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`,count:`0`,shelf:`['pen', 'glue']`,item:`'glue'`}},{line:9,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`,count:`0`,shelf:`['pen', 'glue']`,item:`'glue'`}},{line:10,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`,count:`1`,shelf:`['pen', 'glue']`,item:`'glue'`}},{line:11,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`,count:`1`,shelf:`['pen', 'glue']`,item:`'glue'`}},{line:7,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`,count:`1`,shelf:`['glue', 'ruler', 'glue']`,item:`'glue'`}},{line:8,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`,count:`1`,shelf:`['glue', 'ruler', 'glue']`,item:`'glue'`}},{line:9,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`,count:`1`,shelf:`['glue', 'ruler', 'glue']`,item:`'glue'`}},{line:10,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`,count:`2`,shelf:`['glue', 'ruler', 'glue']`,item:`'glue'`}},{line:11,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`,count:`2`,shelf:`['glue', 'ruler', 'glue']`,item:`'glue'`}},{line:7,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`,count:`2`,shelf:`['string', 'cup']`,item:`'glue'`}},{line:8,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`,count:`2`,shelf:`['string', 'cup']`,item:`'string'`}},{line:9,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`,count:`2`,shelf:`['string', 'cup']`,item:`'string'`}},{line:8,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`,count:`2`,shelf:`['string', 'cup']`,item:`'cup'`}},{line:9,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`,count:`2`,shelf:`['string', 'cup']`,item:`'cup'`}},{line:8,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`,count:`2`,shelf:`['string', 'cup']`,item:`'cup'`}},{line:7,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`,count:`2`,shelf:`['string', 'cup']`,item:`'cup'`}},{line:12,vars:{shelves:`[['pen', 'glue'], ['glue', 'ruler', 'glue'], ['string', 'cu…`,count:`2`,shelf:`['string', 'cup']`,item:`'cup'`},out:`2 cup
`}]},"py-star-12@v1":{code:`# Each row holds sales, returns and an optional damage count.
rows = [
    [2, 1, 9],
    [3, 0, 8],
    [1, 2],
    [4, 1, 7],
    [5, 2, 6],
]
cols = list(zip(*rows))
print(len(cols) == 2)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:3,vars:{}},{line:4,vars:{}},{line:5,vars:{}},{line:6,vars:{}},{line:7,vars:{}},{line:2,vars:{rows:`[[2, 1, 9], [3, 0, 8], [1, 2], [4, 1, 7], [5, 2, 6]]`}},{line:9,vars:{rows:`[[2, 1, 9], [3, 0, 8], [1, 2], [4, 1, 7], [5, 2, 6]]`,cols:`[(2, 3, 1, 4, 5), (1, 0, 2, 1, 2)]`}},{line:10,vars:{rows:`[[2, 1, 9], [3, 0, 8], [1, 2], [4, 1, 7], [5, 2, 6]]`,cols:`[(2, 3, 1, 4, 5), (1, 0, 2, 1, 2)]`},out:`True
`}]},"py-star-13@v1":{code:`front = [
    ("A", 2),
    ("B", 4),
]
back = [
    ("C", 1),
    ("D", 3),
    ("E", 5),
]

def report(*rows, site="west"):
    total = 0
    for code, qty in rows:
        total += qty
    print(site, len(rows), total)

report(*front, *back, site="east")`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:2,vars:{}},{line:3,vars:{}},{line:1,vars:{front:`[('A', 2), ('B', 4)]`}},{line:5,vars:{front:`[('A', 2), ('B', 4)]`,back:`[('C', 1), ('D', 3), ('E', 5)]`}},{line:11,vars:{front:`[('A', 2), ('B', 4)]`,back:`[('C', 1), ('D', 3), ('E', 5)]`,report:`<function report>`}},{line:12,scope:`report`,vars:{site:`'east'`,rows:`(('A', 2), ('B', 4), ('C', 1), ('D', 3), ('E', 5))`,total:`0`}},{line:13,scope:`report`,vars:{site:`'east'`,rows:`(('A', 2), ('B', 4), ('C', 1), ('D', 3), ('E', 5))`,total:`0`,code:`'A'`,qty:`2`}},{line:14,scope:`report`,vars:{site:`'east'`,rows:`(('A', 2), ('B', 4), ('C', 1), ('D', 3), ('E', 5))`,total:`2`,code:`'A'`,qty:`2`}},{line:13,scope:`report`,vars:{site:`'east'`,rows:`(('A', 2), ('B', 4), ('C', 1), ('D', 3), ('E', 5))`,total:`2`,code:`'B'`,qty:`4`}},{line:14,scope:`report`,vars:{site:`'east'`,rows:`(('A', 2), ('B', 4), ('C', 1), ('D', 3), ('E', 5))`,total:`6`,code:`'B'`,qty:`4`}},{line:13,scope:`report`,vars:{site:`'east'`,rows:`(('A', 2), ('B', 4), ('C', 1), ('D', 3), ('E', 5))`,total:`6`,code:`'C'`,qty:`1`}},{line:14,scope:`report`,vars:{site:`'east'`,rows:`(('A', 2), ('B', 4), ('C', 1), ('D', 3), ('E', 5))`,total:`7`,code:`'C'`,qty:`1`}},{line:13,scope:`report`,vars:{site:`'east'`,rows:`(('A', 2), ('B', 4), ('C', 1), ('D', 3), ('E', 5))`,total:`7`,code:`'D'`,qty:`3`}},{line:14,scope:`report`,vars:{site:`'east'`,rows:`(('A', 2), ('B', 4), ('C', 1), ('D', 3), ('E', 5))`,total:`10`,code:`'D'`,qty:`3`}},{line:13,scope:`report`,vars:{site:`'east'`,rows:`(('A', 2), ('B', 4), ('C', 1), ('D', 3), ('E', 5))`,total:`10`,code:`'E'`,qty:`5`}},{line:14,scope:`report`,vars:{site:`'east'`,rows:`(('A', 2), ('B', 4), ('C', 1), ('D', 3), ('E', 5))`,total:`15`,code:`'E'`,qty:`5`}},{line:13,scope:`report`,vars:{site:`'east'`,rows:`(('A', 2), ('B', 4), ('C', 1), ('D', 3), ('E', 5))`,total:`15`,code:`'E'`,qty:`5`}},{line:15,scope:`report`,vars:{site:`'east'`,rows:`(('A', 2), ('B', 4), ('C', 1), ('D', 3), ('E', 5))`,total:`15`,code:`'E'`,qty:`5`},out:`east 5 15
`,returned:`None`},{line:17,vars:{front:`[('A', 2), ('B', 4)]`,back:`[('C', 1), ('D', 3), ('E', 5)]`,report:`<function report>`}}]},"py-values-13@v1":{code:`jobs = [
    ("A", True, 2),
    ("B", False, 4),
    ("C", True, 0),
    ("D", False, 0),
    ("E", True, 3),
]
blocked = []
for code, paid, qty in jobs:
    if not (paid and qty > 0):
        blocked.append(code)
print(blocked)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{jobs:`[('A', True, 2), ('B', False, 4), ('C', True, 0), ('D', Fal…`}},{line:8,vars:{jobs:`[('A', True, 2), ('B', False, 4), ('C', True, 0), ('D', Fal…`,blocked:`[]`}},{line:9,vars:{jobs:`[('A', True, 2), ('B', False, 4), ('C', True, 0), ('D', Fal…`,blocked:`[]`,code:`'A'`,paid:`True`,qty:`2`}},{line:10,vars:{jobs:`[('A', True, 2), ('B', False, 4), ('C', True, 0), ('D', Fal…`,blocked:`[]`,code:`'A'`,paid:`True`,qty:`2`}},{line:9,vars:{jobs:`[('A', True, 2), ('B', False, 4), ('C', True, 0), ('D', Fal…`,blocked:`[]`,code:`'B'`,paid:`False`,qty:`4`}},{line:10,vars:{jobs:`[('A', True, 2), ('B', False, 4), ('C', True, 0), ('D', Fal…`,blocked:`[]`,code:`'B'`,paid:`False`,qty:`4`}},{line:11,vars:{jobs:`[('A', True, 2), ('B', False, 4), ('C', True, 0), ('D', Fal…`,blocked:`['B']`,code:`'B'`,paid:`False`,qty:`4`}},{line:9,vars:{jobs:`[('A', True, 2), ('B', False, 4), ('C', True, 0), ('D', Fal…`,blocked:`['B']`,code:`'C'`,paid:`True`,qty:`0`}},{line:10,vars:{jobs:`[('A', True, 2), ('B', False, 4), ('C', True, 0), ('D', Fal…`,blocked:`['B']`,code:`'C'`,paid:`True`,qty:`0`}},{line:11,vars:{jobs:`[('A', True, 2), ('B', False, 4), ('C', True, 0), ('D', Fal…`,blocked:`['B', 'C']`,code:`'C'`,paid:`True`,qty:`0`}},{line:9,vars:{jobs:`[('A', True, 2), ('B', False, 4), ('C', True, 0), ('D', Fal…`,blocked:`['B', 'C']`,code:`'D'`,paid:`False`,qty:`0`}},{line:10,vars:{jobs:`[('A', True, 2), ('B', False, 4), ('C', True, 0), ('D', Fal…`,blocked:`['B', 'C']`,code:`'D'`,paid:`False`,qty:`0`}},{line:11,vars:{jobs:`[('A', True, 2), ('B', False, 4), ('C', True, 0), ('D', Fal…`,blocked:`['B', 'C', 'D']`,code:`'D'`,paid:`False`,qty:`0`}},{line:9,vars:{jobs:`[('A', True, 2), ('B', False, 4), ('C', True, 0), ('D', Fal…`,blocked:`['B', 'C', 'D']`,code:`'E'`,paid:`True`,qty:`3`}},{line:10,vars:{jobs:`[('A', True, 2), ('B', False, 4), ('C', True, 0), ('D', Fal…`,blocked:`['B', 'C', 'D']`,code:`'E'`,paid:`True`,qty:`3`}},{line:9,vars:{jobs:`[('A', True, 2), ('B', False, 4), ('C', True, 0), ('D', Fal…`,blocked:`['B', 'C', 'D']`,code:`'E'`,paid:`True`,qty:`3`}},{line:12,vars:{jobs:`[('A', True, 2), ('B', False, 4), ('C', True, 0), ('D', Fal…`,blocked:`['B', 'C', 'D']`,code:`'E'`,paid:`True`,qty:`3`},out:`['B', 'C', 'D']
`}]},"py-dict-14@v1":{code:`codes = ["A", "B", "C", "D", "E"]
cache = {"A": 0, "B": 4, "D": 7}
calls = []
def load(code):
    calls.append(code)
    return 2

values = []
for code in codes:
    values.append(cache[code] if code in cache else load(code))
print(values, calls)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{codes:`['A', 'B', 'C', 'D', 'E']`}},{line:2,vars:{codes:`['A', 'B', 'C', 'D', 'E']`,cache:`{'A': 0, 'B': 4, 'D': 7}`}},{line:3,vars:{codes:`['A', 'B', 'C', 'D', 'E']`,cache:`{'A': 0, 'B': 4, 'D': 7}`,calls:`[]`}},{line:4,vars:{codes:`['A', 'B', 'C', 'D', 'E']`,cache:`{'A': 0, 'B': 4, 'D': 7}`,calls:`[]`,load:`<function load>`}},{line:8,vars:{codes:`['A', 'B', 'C', 'D', 'E']`,cache:`{'A': 0, 'B': 4, 'D': 7}`,calls:`[]`,load:`<function load>`,values:`[]`}},{line:9,vars:{codes:`['A', 'B', 'C', 'D', 'E']`,cache:`{'A': 0, 'B': 4, 'D': 7}`,calls:`[]`,load:`<function load>`,values:`[]`,code:`'A'`}},{line:10,vars:{codes:`['A', 'B', 'C', 'D', 'E']`,cache:`{'A': 0, 'B': 4, 'D': 7}`,calls:`[]`,load:`<function load>`,values:`[0]`,code:`'A'`}},{line:9,vars:{codes:`['A', 'B', 'C', 'D', 'E']`,cache:`{'A': 0, 'B': 4, 'D': 7}`,calls:`[]`,load:`<function load>`,values:`[0]`,code:`'B'`}},{line:10,vars:{codes:`['A', 'B', 'C', 'D', 'E']`,cache:`{'A': 0, 'B': 4, 'D': 7}`,calls:`[]`,load:`<function load>`,values:`[0, 4]`,code:`'B'`}},{line:9,vars:{codes:`['A', 'B', 'C', 'D', 'E']`,cache:`{'A': 0, 'B': 4, 'D': 7}`,calls:`[]`,load:`<function load>`,values:`[0, 4]`,code:`'C'`}},{line:5,scope:`load`,vars:{code:`'C'`}},{line:6,scope:`load`,vars:{code:`'C'`},returned:`2`},{line:10,vars:{codes:`['A', 'B', 'C', 'D', 'E']`,cache:`{'A': 0, 'B': 4, 'D': 7}`,calls:`['C']`,load:`<function load>`,values:`[0, 4]`,code:`'C'`}},{line:10,vars:{codes:`['A', 'B', 'C', 'D', 'E']`,cache:`{'A': 0, 'B': 4, 'D': 7}`,calls:`['C']`,load:`<function load>`,values:`[0, 4, 2]`,code:`'C'`}},{line:9,vars:{codes:`['A', 'B', 'C', 'D', 'E']`,cache:`{'A': 0, 'B': 4, 'D': 7}`,calls:`['C']`,load:`<function load>`,values:`[0, 4, 2]`,code:`'D'`}},{line:10,vars:{codes:`['A', 'B', 'C', 'D', 'E']`,cache:`{'A': 0, 'B': 4, 'D': 7}`,calls:`['C']`,load:`<function load>`,values:`[0, 4, 2, 7]`,code:`'D'`}},{line:9,vars:{codes:`['A', 'B', 'C', 'D', 'E']`,cache:`{'A': 0, 'B': 4, 'D': 7}`,calls:`['C']`,load:`<function load>`,values:`[0, 4, 2, 7]`,code:`'E'`}},{line:5,scope:`load`,vars:{code:`'E'`}},{line:6,scope:`load`,vars:{code:`'E'`},returned:`2`},{line:10,vars:{codes:`['A', 'B', 'C', 'D', 'E']`,cache:`{'A': 0, 'B': 4, 'D': 7}`,calls:`['C', 'E']`,load:`<function load>`,values:`[0, 4, 2, 7]`,code:`'E'`}},{line:10,vars:{codes:`['A', 'B', 'C', 'D', 'E']`,cache:`{'A': 0, 'B': 4, 'D': 7}`,calls:`['C', 'E']`,load:`<function load>`,values:`[0, 4, 2, 7, 2]`,code:`'E'`}},{line:9,vars:{codes:`['A', 'B', 'C', 'D', 'E']`,cache:`{'A': 0, 'B': 4, 'D': 7}`,calls:`['C', 'E']`,load:`<function load>`,values:`[0, 4, 2, 7, 2]`,code:`'E'`}},{line:11,vars:{codes:`['A', 'B', 'C', 'D', 'E']`,cache:`{'A': 0, 'B': 4, 'D': 7}`,calls:`['C', 'E']`,load:`<function load>`,values:`[0, 4, 2, 7, 2]`,code:`'E'`},out:`[0, 4, 2, 7, 2] ['C', 'E']
`}]},"py-error-14@v1":{code:`jobs = [
    ("A", 2),
    ("B", 0),
    ("C", 3),
    ("D", 1),
    ("E", 4),
]
def collect(rows):
    picked = []
    try:
        for code, qty in rows:
            if qty > 0:
                picked.append(code)
        return picked[:]
    finally:
        picked.append("closed")

saved = collect(jobs)
print(saved)`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:1,vars:{jobs:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`}},{line:8,vars:{jobs:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,collect:`<function collect>`}},{line:9,scope:`collect`,vars:{rows:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,picked:`[]`}},{line:10,scope:`collect`,vars:{rows:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,picked:`[]`}},{line:11,scope:`collect`,vars:{rows:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,picked:`[]`,code:`'A'`,qty:`2`}},{line:12,scope:`collect`,vars:{rows:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,picked:`[]`,code:`'A'`,qty:`2`}},{line:13,scope:`collect`,vars:{rows:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,picked:`['A']`,code:`'A'`,qty:`2`}},{line:11,scope:`collect`,vars:{rows:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,picked:`['A']`,code:`'B'`,qty:`0`}},{line:12,scope:`collect`,vars:{rows:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,picked:`['A']`,code:`'B'`,qty:`0`}},{line:11,scope:`collect`,vars:{rows:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,picked:`['A']`,code:`'C'`,qty:`3`}},{line:12,scope:`collect`,vars:{rows:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,picked:`['A']`,code:`'C'`,qty:`3`}},{line:13,scope:`collect`,vars:{rows:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,picked:`['A', 'C']`,code:`'C'`,qty:`3`}},{line:11,scope:`collect`,vars:{rows:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,picked:`['A', 'C']`,code:`'D'`,qty:`1`}},{line:12,scope:`collect`,vars:{rows:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,picked:`['A', 'C']`,code:`'D'`,qty:`1`}},{line:13,scope:`collect`,vars:{rows:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,picked:`['A', 'C', 'D']`,code:`'D'`,qty:`1`}},{line:11,scope:`collect`,vars:{rows:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,picked:`['A', 'C', 'D']`,code:`'E'`,qty:`4`}},{line:12,scope:`collect`,vars:{rows:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,picked:`['A', 'C', 'D']`,code:`'E'`,qty:`4`}},{line:13,scope:`collect`,vars:{rows:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,picked:`['A', 'C', 'D', 'E']`,code:`'E'`,qty:`4`}},{line:11,scope:`collect`,vars:{rows:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,picked:`['A', 'C', 'D', 'E']`,code:`'E'`,qty:`4`}},{line:14,scope:`collect`,vars:{rows:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,picked:`['A', 'C', 'D', 'E']`,code:`'E'`,qty:`4`}},{line:16,scope:`collect`,vars:{rows:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,picked:`['A', 'C', 'D', 'E', 'closed']`,code:`'E'`,qty:`4`},returned:`['A', 'C', 'D', 'E']`},{line:18,vars:{jobs:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,collect:`<function collect>`,saved:`['A', 'C', 'D', 'E']`}},{line:19,vars:{jobs:`[('A', 2), ('B', 0), ('C', 3), ('D', 1), ('E', 4)]`,collect:`<function collect>`,saved:`['A', 'C', 'D', 'E']`},out:`['A', 'C', 'D', 'E']
`}]},"py-values-14@v1":{code:`# Quantities for shipments A through E.
qty = [
    2,
    1,
    3,
    2,
    4,
]
stock = 13
ok = stock >= sum(qty)
before = stock
stock = stock - sum(qty)
print(before, stock, ok)`,note:`Ran the lines in the correct order.`,steps:[{line:2,vars:{qty:`[2, 1, 3, 2, 4]`}},{line:9,vars:{qty:`[2, 1, 3, 2, 4]`,stock:`13`}},{line:10,vars:{qty:`[2, 1, 3, 2, 4]`,stock:`13`,ok:`True`}},{line:11,vars:{qty:`[2, 1, 3, 2, 4]`,stock:`13`,ok:`True`,before:`13`}},{line:12,vars:{qty:`[2, 1, 3, 2, 4]`,stock:`1`,ok:`True`,before:`13`}},{line:13,vars:{qty:`[2, 1, 3, 2, 4]`,stock:`1`,ok:`True`,before:`13`},out:`13 1 True
`}]},"py-set-14@v1":{code:`# Scans are in arrival order. Box P was processed earlier.
scans = ["M", "N", "M", "P", "N", "Q"]
seen = {"P"}
out = []
for code in scans:
    if code not in seen:
        out.append(code)
        seen.add(code)
print(out)`,note:`Ran with correct option 3 filled into the blank.`,steps:[{line:2,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`}},{line:3,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'P'}`}},{line:4,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'P'}`,out:`[]`}},{line:5,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'P'}`,out:`[]`,code:`'M'`}},{line:6,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'P'}`,out:`[]`,code:`'M'`}},{line:7,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'P'}`,out:`['M']`,code:`'M'`}},{line:8,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'P', 'M'}`,out:`['M']`,code:`'M'`}},{line:5,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'P', 'M'}`,out:`['M']`,code:`'N'`}},{line:6,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'P', 'M'}`,out:`['M']`,code:`'N'`}},{line:7,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'P', 'M'}`,out:`['M', 'N']`,code:`'N'`}},{line:8,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'N', 'P', 'M'}`,out:`['M', 'N']`,code:`'N'`}},{line:5,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'N', 'P', 'M'}`,out:`['M', 'N']`,code:`'M'`}},{line:6,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'N', 'P', 'M'}`,out:`['M', 'N']`,code:`'M'`}},{line:5,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'N', 'P', 'M'}`,out:`['M', 'N']`,code:`'P'`}},{line:6,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'N', 'P', 'M'}`,out:`['M', 'N']`,code:`'P'`}},{line:5,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'N', 'P', 'M'}`,out:`['M', 'N']`,code:`'N'`}},{line:6,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'N', 'P', 'M'}`,out:`['M', 'N']`,code:`'N'`}},{line:5,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'N', 'P', 'M'}`,out:`['M', 'N']`,code:`'Q'`}},{line:6,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'N', 'P', 'M'}`,out:`['M', 'N']`,code:`'Q'`}},{line:7,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'N', 'P', 'M'}`,out:`['M', 'N', 'Q']`,code:`'Q'`}},{line:8,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'Q', 'N', 'P', 'M'}`,out:`['M', 'N', 'Q']`,code:`'Q'`}},{line:5,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'Q', 'N', 'P', 'M'}`,out:`['M', 'N', 'Q']`,code:`'Q'`}},{line:9,vars:{scans:`['M', 'N', 'M', 'P', 'N', 'Q']`,seen:`{'Q', 'N', 'P', 'M'}`,out:`['M', 'N', 'Q']`,code:`'Q'`},out:`['M', 'N', 'Q']
`}]},"py-list-15@v1":{code:`rows = [
    ["cedar", 4],
    ["birch", 7],
    ["maple", 2],
    ["elm", 6],
    ["pine", 3],
]
review = [row[:] for row in rows]
review[0][1] = 9
review.append(["ash", 1])
print(rows[0], len(rows), review[0], len(review))`,note:`Ran with correct option 4 filled into the blank.`,steps:[{line:2,vars:{}},{line:3,vars:{}},{line:4,vars:{}},{line:5,vars:{}},{line:6,vars:{}},{line:1,vars:{rows:`[['cedar', 4], ['birch', 7], ['maple', 2], ['elm', 6], ['pi…`}},{line:8,vars:{rows:`[['cedar', 4], ['birch', 7], ['maple', 2], ['elm', 6], ['pi…`}},{line:8,vars:{rows:`[['cedar', 4], ['birch', 7], ['maple', 2], ['elm', 6], ['pi…`}},{line:8,vars:{rows:`[['cedar', 4], ['birch', 7], ['maple', 2], ['elm', 6], ['pi…`}},{line:8,vars:{rows:`[['cedar', 4], ['birch', 7], ['maple', 2], ['elm', 6], ['pi…`}},{line:8,vars:{rows:`[['cedar', 4], ['birch', 7], ['maple', 2], ['elm', 6], ['pi…`}},{line:8,vars:{rows:`[['cedar', 4], ['birch', 7], ['maple', 2], ['elm', 6], ['pi…`,review:`[['cedar', 4], ['birch', 7], ['maple', 2], ['elm', 6], ['pi…`}},{line:9,vars:{rows:`[['cedar', 4], ['birch', 7], ['maple', 2], ['elm', 6], ['pi…`,review:`[['cedar', 9], ['birch', 7], ['maple', 2], ['elm', 6], ['pi…`}},{line:10,vars:{rows:`[['cedar', 4], ['birch', 7], ['maple', 2], ['elm', 6], ['pi…`,review:`[['cedar', 9], ['birch', 7], ['maple', 2], ['elm', 6], ['pi…`}},{line:11,vars:{rows:`[['cedar', 4], ['birch', 7], ['maple', 2], ['elm', 6], ['pi…`,review:`[['cedar', 9], ['birch', 7], ['maple', 2], ['elm', 6], ['pi…`},out:`['cedar', 4] 5 ['cedar', 9] 6
`}]},"py-tuple-15@v1":{code:`rows = [
    ("cedar", 2),
    ("birch", 4),
    ("maple", 1),
    ("elm", 3),
    ("violet", 6),
]
first, *middle, last = rows
packet = (last,)
print(type(packet).__name__, len(packet), packet[0])`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{rows:`[('cedar', 2), ('birch', 4), ('maple', 1), ('elm', 3), ('vi…`}},{line:8,vars:{rows:`[('cedar', 2), ('birch', 4), ('maple', 1), ('elm', 3), ('vi…`,first:`('cedar', 2)`,middle:`[('birch', 4), ('maple', 1), ('elm', 3)]`,last:`('violet', 6)`}},{line:9,vars:{rows:`[('cedar', 2), ('birch', 4), ('maple', 1), ('elm', 3), ('vi…`,first:`('cedar', 2)`,middle:`[('birch', 4), ('maple', 1), ('elm', 3)]`,last:`('violet', 6)`,packet:`(('violet', 6),)`}},{line:10,vars:{rows:`[('cedar', 2), ('birch', 4), ('maple', 1), ('elm', 3), ('vi…`,first:`('cedar', 2)`,middle:`[('birch', 4), ('maple', 1), ('elm', 3)]`,last:`('violet', 6)`,packet:`(('violet', 6),)`},out:`tuple 1 ('violet', 6)
`}]},"py-star-15@v1":{code:`orders = [
    ("Q", 2),
    ("R", 4),
    ("S", 1),
    ("T", 3),
    ("U", 5),
]
settings = {"qty": 8, "fee": 2}

def quote(code, qty=1, **opts):
    return qty + opts.get("fee", 0)

result = []
for code, n in orders:
    config = {**settings, "qty": n}
    result.append(quote(code, **config))
print(result, settings)`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:1,vars:{orders:`[('Q', 2), ('R', 4), ('S', 1), ('T', 3), ('U', 5)]`}},{line:8,vars:{orders:`[('Q', 2), ('R', 4), ('S', 1), ('T', 3), ('U', 5)]`,settings:`{'qty': 8, 'fee': 2}`}},{line:10,vars:{orders:`[('Q', 2), ('R', 4), ('S', 1), ('T', 3), ('U', 5)]`,settings:`{'qty': 8, 'fee': 2}`,quote:`<function quote>`}},{line:13,vars:{orders:`[('Q', 2), ('R', 4), ('S', 1), ('T', 3), ('U', 5)]`,settings:`{'qty': 8, 'fee': 2}`,quote:`<function quote>`,result:`[]`}},{line:14,vars:{orders:`[('Q', 2), ('R', 4), ('S', 1), ('T', 3), ('U', 5)]`,settings:`{'qty': 8, 'fee': 2}`,quote:`<function quote>`,result:`[]`,code:`'Q'`,n:`2`}},{line:15,vars:{orders:`[('Q', 2), ('R', 4), ('S', 1), ('T', 3), ('U', 5)]`,settings:`{'qty': 8, 'fee': 2}`,quote:`<function quote>`,result:`[]`,code:`'Q'`,n:`2`,config:`{'qty': 2, 'fee': 2}`}},{line:11,scope:`quote`,vars:{code:`'Q'`,qty:`2`,opts:`{'fee': 2}`},returned:`4`},{line:16,vars:{orders:`[('Q', 2), ('R', 4), ('S', 1), ('T', 3), ('U', 5)]`,settings:`{'qty': 8, 'fee': 2}`,quote:`<function quote>`,result:`[4]`,code:`'Q'`,n:`2`,config:`{'qty': 2, 'fee': 2}`}},{line:14,vars:{orders:`[('Q', 2), ('R', 4), ('S', 1), ('T', 3), ('U', 5)]`,settings:`{'qty': 8, 'fee': 2}`,quote:`<function quote>`,result:`[4]`,code:`'R'`,n:`4`,config:`{'qty': 2, 'fee': 2}`}},{line:15,vars:{orders:`[('Q', 2), ('R', 4), ('S', 1), ('T', 3), ('U', 5)]`,settings:`{'qty': 8, 'fee': 2}`,quote:`<function quote>`,result:`[4]`,code:`'R'`,n:`4`,config:`{'qty': 4, 'fee': 2}`}},{line:11,scope:`quote`,vars:{code:`'R'`,qty:`4`,opts:`{'fee': 2}`},returned:`6`},{line:16,vars:{orders:`[('Q', 2), ('R', 4), ('S', 1), ('T', 3), ('U', 5)]`,settings:`{'qty': 8, 'fee': 2}`,quote:`<function quote>`,result:`[4, 6]`,code:`'R'`,n:`4`,config:`{'qty': 4, 'fee': 2}`}},{line:14,vars:{orders:`[('Q', 2), ('R', 4), ('S', 1), ('T', 3), ('U', 5)]`,settings:`{'qty': 8, 'fee': 2}`,quote:`<function quote>`,result:`[4, 6]`,code:`'S'`,n:`1`,config:`{'qty': 4, 'fee': 2}`}},{line:15,vars:{orders:`[('Q', 2), ('R', 4), ('S', 1), ('T', 3), ('U', 5)]`,settings:`{'qty': 8, 'fee': 2}`,quote:`<function quote>`,result:`[4, 6]`,code:`'S'`,n:`1`,config:`{'qty': 1, 'fee': 2}`}},{line:11,scope:`quote`,vars:{code:`'S'`,qty:`1`,opts:`{'fee': 2}`},returned:`3`},{line:16,vars:{orders:`[('Q', 2), ('R', 4), ('S', 1), ('T', 3), ('U', 5)]`,settings:`{'qty': 8, 'fee': 2}`,quote:`<function quote>`,result:`[4, 6, 3]`,code:`'S'`,n:`1`,config:`{'qty': 1, 'fee': 2}`}},{line:14,vars:{orders:`[('Q', 2), ('R', 4), ('S', 1), ('T', 3), ('U', 5)]`,settings:`{'qty': 8, 'fee': 2}`,quote:`<function quote>`,result:`[4, 6, 3]`,code:`'T'`,n:`3`,config:`{'qty': 1, 'fee': 2}`}},{line:15,vars:{orders:`[('Q', 2), ('R', 4), ('S', 1), ('T', 3), ('U', 5)]`,settings:`{'qty': 8, 'fee': 2}`,quote:`<function quote>`,result:`[4, 6, 3]`,code:`'T'`,n:`3`,config:`{'qty': 3, 'fee': 2}`}},{line:11,scope:`quote`,vars:{code:`'T'`,qty:`3`,opts:`{'fee': 2}`},returned:`5`},{line:16,vars:{orders:`[('Q', 2), ('R', 4), ('S', 1), ('T', 3), ('U', 5)]`,settings:`{'qty': 8, 'fee': 2}`,quote:`<function quote>`,result:`[4, 6, 3, 5]`,code:`'T'`,n:`3`,config:`{'qty': 3, 'fee': 2}`}},{line:14,vars:{orders:`[('Q', 2), ('R', 4), ('S', 1), ('T', 3), ('U', 5)]`,settings:`{'qty': 8, 'fee': 2}`,quote:`<function quote>`,result:`[4, 6, 3, 5]`,code:`'U'`,n:`5`,config:`{'qty': 3, 'fee': 2}`}},{line:15,vars:{orders:`[('Q', 2), ('R', 4), ('S', 1), ('T', 3), ('U', 5)]`,settings:`{'qty': 8, 'fee': 2}`,quote:`<function quote>`,result:`[4, 6, 3, 5]`,code:`'U'`,n:`5`,config:`{'qty': 5, 'fee': 2}`}},{line:11,scope:`quote`,vars:{code:`'U'`,qty:`5`,opts:`{'fee': 2}`},returned:`7`},{line:16,vars:{orders:`[('Q', 2), ('R', 4), ('S', 1), ('T', 3), ('U', 5)]`,settings:`{'qty': 8, 'fee': 2}`,quote:`<function quote>`,result:`[4, 6, 3, 5, 7]`,code:`'U'`,n:`5`,config:`{'qty': 5, 'fee': 2}`}},{line:14,vars:{orders:`[('Q', 2), ('R', 4), ('S', 1), ('T', 3), ('U', 5)]`,settings:`{'qty': 8, 'fee': 2}`,quote:`<function quote>`,result:`[4, 6, 3, 5, 7]`,code:`'U'`,n:`5`,config:`{'qty': 5, 'fee': 2}`}},{line:17,vars:{orders:`[('Q', 2), ('R', 4), ('S', 1), ('T', 3), ('U', 5)]`,settings:`{'qty': 8, 'fee': 2}`,quote:`<function quote>`,result:`[4, 6, 3, 5, 7]`,code:`'U'`,n:`5`,config:`{'qty': 5, 'fee': 2}`},out:`[4, 6, 3, 5, 7] {'qty': 8, 'fee': 2}
`}]},"py-class-deco-14@v1":{code:`class Batch:
    rate = 2

    def __init__(self, code, units):
        self.code = code
        self.units = units

    @classmethod
    def make(cls, code, qty):
        return cls(code, qty * cls.rate)

class PriorityBatch(Batch):
    rate = 3

orders = [
    ("violet", 2),
    ("silver", 4),
    ("amber", 1),
    ("teal", 3),
    ("coral", 5),
]
made = [PriorityBatch.make(code, qty)
        for code, qty in orders]
print(type(made[0]).__name__,
      [item.units for item in made])`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{Batch:`<class 'Batch'>`}},{line:12,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`}},{line:15,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`}},{line:23,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`}},{line:22,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`}},{line:23,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`}},{line:5,scope:`__init__`,vars:{self:`PriorityBatch(code='violet')`,code:`'violet'`,units:`6`}},{line:6,scope:`__init__`,vars:{self:`PriorityBatch(code='violet', units=6)`,code:`'violet'`,units:`6`},returned:`None`},{line:10,scope:`make`,vars:{cls:`<class 'PriorityBatch'>`,code:`'violet'`,qty:`2`},returned:`PriorityBatch(code='violet', units=6)`},{line:22,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`}},{line:23,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`}},{line:5,scope:`__init__`,vars:{self:`PriorityBatch(code='silver')`,code:`'silver'`,units:`12`}},{line:6,scope:`__init__`,vars:{self:`PriorityBatch(code='silver', units=12)`,code:`'silver'`,units:`12`},returned:`None`},{line:10,scope:`make`,vars:{cls:`<class 'PriorityBatch'>`,code:`'silver'`,qty:`4`},returned:`PriorityBatch(code='silver', units=12)`},{line:22,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`}},{line:23,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`}},{line:5,scope:`__init__`,vars:{self:`PriorityBatch(code='amber')`,code:`'amber'`,units:`3`}},{line:6,scope:`__init__`,vars:{self:`PriorityBatch(code='amber', units=3)`,code:`'amber'`,units:`3`},returned:`None`},{line:10,scope:`make`,vars:{cls:`<class 'PriorityBatch'>`,code:`'amber'`,qty:`1`},returned:`PriorityBatch(code='amber', units=3)`},{line:22,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`}},{line:23,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`}},{line:5,scope:`__init__`,vars:{self:`PriorityBatch(code='teal')`,code:`'teal'`,units:`9`}},{line:6,scope:`__init__`,vars:{self:`PriorityBatch(code='teal', units=9)`,code:`'teal'`,units:`9`},returned:`None`},{line:10,scope:`make`,vars:{cls:`<class 'PriorityBatch'>`,code:`'teal'`,qty:`3`},returned:`PriorityBatch(code='teal', units=9)`},{line:22,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`}},{line:23,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`}},{line:5,scope:`__init__`,vars:{self:`PriorityBatch(code='coral')`,code:`'coral'`,units:`15`}},{line:6,scope:`__init__`,vars:{self:`PriorityBatch(code='coral', units=15)`,code:`'coral'`,units:`15`},returned:`None`},{line:10,scope:`make`,vars:{cls:`<class 'PriorityBatch'>`,code:`'coral'`,qty:`5`},returned:`PriorityBatch(code='coral', units=15)`},{line:22,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`}},{line:23,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`}},{line:22,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`,made:`[<PriorityBatch object>, <PriorityBatch object>, <PriorityB…`}},{line:24,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`,made:`[<PriorityBatch object>, <PriorityBatch object>, <PriorityB…`}},{line:25,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`,made:`[<PriorityBatch object>, <PriorityBatch object>, <PriorityB…`}},{line:25,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`,made:`[<PriorityBatch object>, <PriorityBatch object>, <PriorityB…`}},{line:25,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`,made:`[<PriorityBatch object>, <PriorityBatch object>, <PriorityB…`}},{line:25,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`,made:`[<PriorityBatch object>, <PriorityBatch object>, <PriorityB…`}},{line:25,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`,made:`[<PriorityBatch object>, <PriorityBatch object>, <PriorityB…`}},{line:25,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`,made:`[<PriorityBatch object>, <PriorityBatch object>, <PriorityB…`}},{line:24,vars:{Batch:`<class 'Batch'>`,PriorityBatch:`<class 'PriorityBatch'>`,orders:`[('violet', 2), ('silver', 4), ('amber', 1), ('teal', 3), (…`,made:`[<PriorityBatch object>, <PriorityBatch object>, <PriorityB…`},out:`PriorityBatch [6, 12, 3, 9, 15]
`}]},"py-func-15@v1":{code:`def receive(code, bucket=None):
    bucket = bucket if bucket is not None else []
    bucket.append(code)
    return bucket

rows = [
    "wheat",
    "rye",
    "oat",
    "corn",
    "rice",
]
shared = []
for code in rows:
    receive(code, shared)
first = receive("hold")
second = receive("wait")
print(shared, first, second)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{receive:`<function receive>`}},{line:6,vars:{receive:`<function receive>`,rows:`['wheat', 'rye', 'oat', 'corn', 'rice']`}},{line:13,vars:{receive:`<function receive>`,rows:`['wheat', 'rye', 'oat', 'corn', 'rice']`,shared:`[]`}},{line:14,vars:{receive:`<function receive>`,rows:`['wheat', 'rye', 'oat', 'corn', 'rice']`,shared:`[]`,code:`'wheat'`}},{line:2,scope:`receive`,vars:{code:`'wheat'`,bucket:`[]`}},{line:3,scope:`receive`,vars:{code:`'wheat'`,bucket:`['wheat']`}},{line:4,scope:`receive`,vars:{code:`'wheat'`,bucket:`['wheat']`},returned:`['wheat']`},{line:15,vars:{receive:`<function receive>`,rows:`['wheat', 'rye', 'oat', 'corn', 'rice']`,shared:`['wheat']`,code:`'wheat'`}},{line:14,vars:{receive:`<function receive>`,rows:`['wheat', 'rye', 'oat', 'corn', 'rice']`,shared:`['wheat']`,code:`'rye'`}},{line:2,scope:`receive`,vars:{code:`'rye'`,bucket:`['wheat']`}},{line:3,scope:`receive`,vars:{code:`'rye'`,bucket:`['wheat', 'rye']`}},{line:4,scope:`receive`,vars:{code:`'rye'`,bucket:`['wheat', 'rye']`},returned:`['wheat', 'rye']`},{line:15,vars:{receive:`<function receive>`,rows:`['wheat', 'rye', 'oat', 'corn', 'rice']`,shared:`['wheat', 'rye']`,code:`'rye'`}},{line:14,vars:{receive:`<function receive>`,rows:`['wheat', 'rye', 'oat', 'corn', 'rice']`,shared:`['wheat', 'rye']`,code:`'oat'`}},{line:2,scope:`receive`,vars:{code:`'oat'`,bucket:`['wheat', 'rye']`}},{line:3,scope:`receive`,vars:{code:`'oat'`,bucket:`['wheat', 'rye', 'oat']`}},{line:4,scope:`receive`,vars:{code:`'oat'`,bucket:`['wheat', 'rye', 'oat']`},returned:`['wheat', 'rye', 'oat']`},{line:15,vars:{receive:`<function receive>`,rows:`['wheat', 'rye', 'oat', 'corn', 'rice']`,shared:`['wheat', 'rye', 'oat']`,code:`'oat'`}},{line:14,vars:{receive:`<function receive>`,rows:`['wheat', 'rye', 'oat', 'corn', 'rice']`,shared:`['wheat', 'rye', 'oat']`,code:`'corn'`}},{line:2,scope:`receive`,vars:{code:`'corn'`,bucket:`['wheat', 'rye', 'oat']`}},{line:3,scope:`receive`,vars:{code:`'corn'`,bucket:`['wheat', 'rye', 'oat', 'corn']`}},{line:4,scope:`receive`,vars:{code:`'corn'`,bucket:`['wheat', 'rye', 'oat', 'corn']`},returned:`['wheat', 'rye', 'oat', 'corn']`},{line:15,vars:{receive:`<function receive>`,rows:`['wheat', 'rye', 'oat', 'corn', 'rice']`,shared:`['wheat', 'rye', 'oat', 'corn']`,code:`'corn'`}},{line:14,vars:{receive:`<function receive>`,rows:`['wheat', 'rye', 'oat', 'corn', 'rice']`,shared:`['wheat', 'rye', 'oat', 'corn']`,code:`'rice'`}},{line:2,scope:`receive`,vars:{code:`'rice'`,bucket:`['wheat', 'rye', 'oat', 'corn']`}},{line:3,scope:`receive`,vars:{code:`'rice'`,bucket:`['wheat', 'rye', 'oat', 'corn', 'rice']`}},{line:4,scope:`receive`,vars:{code:`'rice'`,bucket:`['wheat', 'rye', 'oat', 'corn', 'rice']`},returned:`['wheat', 'rye', 'oat', 'corn', 'rice']`},{line:15,vars:{receive:`<function receive>`,rows:`['wheat', 'rye', 'oat', 'corn', 'rice']`,shared:`['wheat', 'rye', 'oat', 'corn', 'rice']`,code:`'rice'`}},{line:14,vars:{receive:`<function receive>`,rows:`['wheat', 'rye', 'oat', 'corn', 'rice']`,shared:`['wheat', 'rye', 'oat', 'corn', 'rice']`,code:`'rice'`}},{line:2,scope:`receive`,vars:{code:`'hold'`,bucket:`[]`}},{line:3,scope:`receive`,vars:{code:`'hold'`,bucket:`['hold']`}},{line:4,scope:`receive`,vars:{code:`'hold'`,bucket:`['hold']`},returned:`['hold']`},{line:16,vars:{receive:`<function receive>`,rows:`['wheat', 'rye', 'oat', 'corn', 'rice']`,shared:`['wheat', 'rye', 'oat', 'corn', 'rice']`,code:`'rice'`,first:`['hold']`}},{line:2,scope:`receive`,vars:{code:`'wait'`,bucket:`[]`}},{line:3,scope:`receive`,vars:{code:`'wait'`,bucket:`['wait']`}},{line:4,scope:`receive`,vars:{code:`'wait'`,bucket:`['wait']`},returned:`['wait']`},{line:17,vars:{receive:`<function receive>`,rows:`['wheat', 'rye', 'oat', 'corn', 'rice']`,shared:`['wheat', 'rye', 'oat', 'corn', 'rice']`,code:`'rice'`,first:`['hold']`,second:`['wait']`}},{line:18,vars:{receive:`<function receive>`,rows:`['wheat', 'rye', 'oat', 'corn', 'rice']`,shared:`['wheat', 'rye', 'oat', 'corn', 'rice']`,code:`'rice'`,first:`['hold']`,second:`['wait']`},out:`['wheat', 'rye', 'oat', 'corn', 'rice'] ['hold'] ['wait']
`}]},"py-decorator-15@v1":{code:`calls = []
def record(fn):
    def invoke(qty):
        calls.append(qty)
        return fn(qty)
    return invoke

def amount(qty):
    return qty * 4

tracked = record(amount)
rows = [
    ("linen", 3),
    ("cotton", 0),
    ("hemp", 5),
    ("silk", 2),
    ("wool", 4),
]
totals = []
for code, qty in rows:
    totals.append(tracked(qty))
print(totals, calls)`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:1,vars:{calls:`[]`}},{line:2,vars:{calls:`[]`,record:`<function record>`}},{line:8,vars:{calls:`[]`,record:`<function record>`,amount:`<function amount>`}},{line:3,scope:`record`,vars:{fn:`<function amount>`,invoke:`<function record.<locals>.invoke>`}},{line:6,scope:`record`,vars:{fn:`<function amount>`,invoke:`<function record.<locals>.invoke>`},returned:`<function record.<locals>.invoke>`},{line:11,vars:{calls:`[]`,record:`<function record>`,amount:`<function amount>`,tracked:`<function record.<locals>.invoke>`}},{line:12,vars:{calls:`[]`,record:`<function record>`,amount:`<function amount>`,tracked:`<function record.<locals>.invoke>`,rows:`[('linen', 3), ('cotton', 0), ('hemp', 5), ('silk', 2), ('w…`}},{line:19,vars:{calls:`[]`,record:`<function record>`,amount:`<function amount>`,tracked:`<function record.<locals>.invoke>`,rows:`[('linen', 3), ('cotton', 0), ('hemp', 5), ('silk', 2), ('w…`,totals:`[]`}},{line:20,vars:{calls:`[]`,record:`<function record>`,amount:`<function amount>`,tracked:`<function record.<locals>.invoke>`,rows:`[('linen', 3), ('cotton', 0), ('hemp', 5), ('silk', 2), ('w…`,totals:`[]`,code:`'linen'`,qty:`3`}},{line:4,scope:`invoke`,vars:{qty:`3`,fn:`<function amount>`}},{line:9,scope:`amount`,vars:{qty:`3`},returned:`12`},{line:5,scope:`invoke`,vars:{qty:`3`,fn:`<function amount>`},returned:`12`},{line:21,vars:{calls:`[3]`,record:`<function record>`,amount:`<function amount>`,tracked:`<function record.<locals>.invoke>`,rows:`[('linen', 3), ('cotton', 0), ('hemp', 5), ('silk', 2), ('w…`,totals:`[12]`,code:`'linen'`,qty:`3`}},{line:20,vars:{calls:`[3]`,record:`<function record>`,amount:`<function amount>`,tracked:`<function record.<locals>.invoke>`,rows:`[('linen', 3), ('cotton', 0), ('hemp', 5), ('silk', 2), ('w…`,totals:`[12]`,code:`'cotton'`,qty:`0`}},{line:4,scope:`invoke`,vars:{qty:`0`,fn:`<function amount>`}},{line:9,scope:`amount`,vars:{qty:`0`},returned:`0`},{line:5,scope:`invoke`,vars:{qty:`0`,fn:`<function amount>`},returned:`0`},{line:21,vars:{calls:`[3, 0]`,record:`<function record>`,amount:`<function amount>`,tracked:`<function record.<locals>.invoke>`,rows:`[('linen', 3), ('cotton', 0), ('hemp', 5), ('silk', 2), ('w…`,totals:`[12, 0]`,code:`'cotton'`,qty:`0`}},{line:20,vars:{calls:`[3, 0]`,record:`<function record>`,amount:`<function amount>`,tracked:`<function record.<locals>.invoke>`,rows:`[('linen', 3), ('cotton', 0), ('hemp', 5), ('silk', 2), ('w…`,totals:`[12, 0]`,code:`'hemp'`,qty:`5`}},{line:4,scope:`invoke`,vars:{qty:`5`,fn:`<function amount>`}},{line:9,scope:`amount`,vars:{qty:`5`},returned:`20`},{line:5,scope:`invoke`,vars:{qty:`5`,fn:`<function amount>`},returned:`20`},{line:21,vars:{calls:`[3, 0, 5]`,record:`<function record>`,amount:`<function amount>`,tracked:`<function record.<locals>.invoke>`,rows:`[('linen', 3), ('cotton', 0), ('hemp', 5), ('silk', 2), ('w…`,totals:`[12, 0, 20]`,code:`'hemp'`,qty:`5`}},{line:20,vars:{calls:`[3, 0, 5]`,record:`<function record>`,amount:`<function amount>`,tracked:`<function record.<locals>.invoke>`,rows:`[('linen', 3), ('cotton', 0), ('hemp', 5), ('silk', 2), ('w…`,totals:`[12, 0, 20]`,code:`'silk'`,qty:`2`}},{line:4,scope:`invoke`,vars:{qty:`2`,fn:`<function amount>`}},{line:9,scope:`amount`,vars:{qty:`2`},returned:`8`},{line:5,scope:`invoke`,vars:{qty:`2`,fn:`<function amount>`},returned:`8`},{line:21,vars:{calls:`[3, 0, 5, 2]`,record:`<function record>`,amount:`<function amount>`,tracked:`<function record.<locals>.invoke>`,rows:`[('linen', 3), ('cotton', 0), ('hemp', 5), ('silk', 2), ('w…`,totals:`[12, 0, 20, 8]`,code:`'silk'`,qty:`2`}},{line:20,vars:{calls:`[3, 0, 5, 2]`,record:`<function record>`,amount:`<function amount>`,tracked:`<function record.<locals>.invoke>`,rows:`[('linen', 3), ('cotton', 0), ('hemp', 5), ('silk', 2), ('w…`,totals:`[12, 0, 20, 8]`,code:`'wool'`,qty:`4`}},{line:4,scope:`invoke`,vars:{qty:`4`,fn:`<function amount>`}},{line:9,scope:`amount`,vars:{qty:`4`},returned:`16`},{line:5,scope:`invoke`,vars:{qty:`4`,fn:`<function amount>`},returned:`16`},{line:21,vars:{calls:`[3, 0, 5, 2, 4]`,record:`<function record>`,amount:`<function amount>`,tracked:`<function record.<locals>.invoke>`,rows:`[('linen', 3), ('cotton', 0), ('hemp', 5), ('silk', 2), ('w…`,totals:`[12, 0, 20, 8, 16]`,code:`'wool'`,qty:`4`}},{line:20,vars:{calls:`[3, 0, 5, 2, 4]`,record:`<function record>`,amount:`<function amount>`,tracked:`<function record.<locals>.invoke>`,rows:`[('linen', 3), ('cotton', 0), ('hemp', 5), ('silk', 2), ('w…`,totals:`[12, 0, 20, 8, 16]`,code:`'wool'`,qty:`4`}},{line:22,vars:{calls:`[3, 0, 5, 2, 4]`,record:`<function record>`,amount:`<function amount>`,tracked:`<function record.<locals>.invoke>`,rows:`[('linen', 3), ('cotton', 0), ('hemp', 5), ('silk', 2), ('w…`,totals:`[12, 0, 20, 8, 16]`,code:`'wool'`,qty:`4`},out:`[12, 0, 20, 8, 16] [3, 0, 5, 2, 4]
`}]},"py-class-deco-15@v1":{code:`from dataclasses import dataclass
@dataclass
class Ticket:
    code: str
    qty: int

records = [
    Ticket("sage", 2),
    Ticket("moss", 4),
    Ticket("sage", 2),
    Ticket("sand", 0),
    Ticket("reed", 5),
]
held = records[0]
later = records[2]
removed = records.remove(later)
print(removed is None)`,note:`Ran with correct option 2 filled into the blank.`,steps:[{line:1,vars:{}},{line:2,vars:{}},{line:3,vars:{}},{line:2,vars:{}},{line:3,vars:{Ticket:`<class 'Ticket'>`}},{line:8,vars:{Ticket:`<class 'Ticket'>`}},{line:9,vars:{Ticket:`<class 'Ticket'>`}},{line:10,vars:{Ticket:`<class 'Ticket'>`}},{line:11,vars:{Ticket:`<class 'Ticket'>`}},{line:12,vars:{Ticket:`<class 'Ticket'>`}},{line:7,vars:{Ticket:`<class 'Ticket'>`,records:`[Ticket(code='sage', qty=2), Ticket(code='moss', qty=4), Ti…`}},{line:14,vars:{Ticket:`<class 'Ticket'>`,records:`[Ticket(code='sage', qty=2), Ticket(code='moss', qty=4), Ti…`,held:`Ticket(code='sage', qty=2)`}},{line:15,vars:{Ticket:`<class 'Ticket'>`,records:`[Ticket(code='sage', qty=2), Ticket(code='moss', qty=4), Ti…`,held:`Ticket(code='sage', qty=2)`,later:`Ticket(code='sage', qty=2)`}},{line:16,vars:{Ticket:`<class 'Ticket'>`,records:`[Ticket(code='moss', qty=4), Ticket(code='sage', qty=2), Ti…`,held:`Ticket(code='sage', qty=2)`,later:`Ticket(code='sage', qty=2)`,removed:`None`}},{line:17,vars:{Ticket:`<class 'Ticket'>`,records:`[Ticket(code='moss', qty=4), Ticket(code='sage', qty=2), Ti…`,held:`Ticket(code='sage', qty=2)`,later:`Ticket(code='sage', qty=2)`,removed:`None`},out:`True
`}]},"py-error-15@v1":{code:`rows = [
    ("piper", "6"),
    ("larch", "oops"),
    ("spruce", "0"),
    ("ash", "-"),
    ("fir", "2"),
]
accepted = []
audit = []
for code, text in rows:
    try:
        qty = int(text)
    except ValueError:
        pass
    else:
        accepted.append((code, qty))
    finally:
        audit.append(code)
print(accepted, audit)`,note:`Ran with correct option 3 filled into the blank.`,steps:[{line:1,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`}},{line:8,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[]`}},{line:9,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[]`,audit:`[]`}},{line:10,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[]`,audit:`[]`,code:`'piper'`,text:`'6'`}},{line:11,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[]`,audit:`[]`,code:`'piper'`,text:`'6'`}},{line:12,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[]`,audit:`[]`,code:`'piper'`,text:`'6'`,qty:`6`}},{line:16,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6)]`,audit:`[]`,code:`'piper'`,text:`'6'`,qty:`6`}},{line:18,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6)]`,audit:`['piper']`,code:`'piper'`,text:`'6'`,qty:`6`}},{line:10,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6)]`,audit:`['piper']`,code:`'larch'`,text:`'oops'`,qty:`6`}},{line:11,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6)]`,audit:`['piper']`,code:`'larch'`,text:`'oops'`,qty:`6`}},{line:12,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6)]`,audit:`['piper']`,code:`'larch'`,text:`'oops'`,qty:`6`},raised:`ValueError: invalid literal for int() with base 10: 'oops'`},{line:13,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6)]`,audit:`['piper']`,code:`'larch'`,text:`'oops'`,qty:`6`}},{line:14,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6)]`,audit:`['piper']`,code:`'larch'`,text:`'oops'`,qty:`6`}},{line:18,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6)]`,audit:`['piper', 'larch']`,code:`'larch'`,text:`'oops'`,qty:`6`}},{line:10,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6)]`,audit:`['piper', 'larch']`,code:`'spruce'`,text:`'0'`,qty:`6`}},{line:11,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6)]`,audit:`['piper', 'larch']`,code:`'spruce'`,text:`'0'`,qty:`6`}},{line:12,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6)]`,audit:`['piper', 'larch']`,code:`'spruce'`,text:`'0'`,qty:`0`}},{line:16,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6), ('spruce', 0)]`,audit:`['piper', 'larch']`,code:`'spruce'`,text:`'0'`,qty:`0`}},{line:18,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6), ('spruce', 0)]`,audit:`['piper', 'larch', 'spruce']`,code:`'spruce'`,text:`'0'`,qty:`0`}},{line:10,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6), ('spruce', 0)]`,audit:`['piper', 'larch', 'spruce']`,code:`'ash'`,text:`'-'`,qty:`0`}},{line:11,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6), ('spruce', 0)]`,audit:`['piper', 'larch', 'spruce']`,code:`'ash'`,text:`'-'`,qty:`0`}},{line:12,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6), ('spruce', 0)]`,audit:`['piper', 'larch', 'spruce']`,code:`'ash'`,text:`'-'`,qty:`0`},raised:`ValueError: invalid literal for int() with base 10: '-'`},{line:13,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6), ('spruce', 0)]`,audit:`['piper', 'larch', 'spruce']`,code:`'ash'`,text:`'-'`,qty:`0`}},{line:14,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6), ('spruce', 0)]`,audit:`['piper', 'larch', 'spruce']`,code:`'ash'`,text:`'-'`,qty:`0`}},{line:18,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6), ('spruce', 0)]`,audit:`['piper', 'larch', 'spruce', 'ash']`,code:`'ash'`,text:`'-'`,qty:`0`}},{line:10,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6), ('spruce', 0)]`,audit:`['piper', 'larch', 'spruce', 'ash']`,code:`'fir'`,text:`'2'`,qty:`0`}},{line:11,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6), ('spruce', 0)]`,audit:`['piper', 'larch', 'spruce', 'ash']`,code:`'fir'`,text:`'2'`,qty:`0`}},{line:12,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6), ('spruce', 0)]`,audit:`['piper', 'larch', 'spruce', 'ash']`,code:`'fir'`,text:`'2'`,qty:`2`}},{line:16,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6), ('spruce', 0), ('fir', 2)]`,audit:`['piper', 'larch', 'spruce', 'ash']`,code:`'fir'`,text:`'2'`,qty:`2`}},{line:18,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6), ('spruce', 0), ('fir', 2)]`,audit:`['piper', 'larch', 'spruce', 'ash', 'fir']`,code:`'fir'`,text:`'2'`,qty:`2`}},{line:10,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6), ('spruce', 0), ('fir', 2)]`,audit:`['piper', 'larch', 'spruce', 'ash', 'fir']`,code:`'fir'`,text:`'2'`,qty:`2`}},{line:19,vars:{rows:`[('piper', '6'), ('larch', 'oops'), ('spruce', '0'), ('ash'…`,accepted:`[('piper', 6), ('spruce', 0), ('fir', 2)]`,audit:`['piper', 'larch', 'spruce', 'ash', 'fir']`,code:`'fir'`,text:`'2'`,qty:`2`},out:`[('piper', 6), ('spruce', 0), ('fir', 2)] ['piper', 'larch', 'spruce', 'ash', 'fir']
`}]},"py-iter-15@v1":{code:`rows = [
    ("clay", 0),
    ("chalk", 4),
    ("flint", 2),
    ("slate", 7),
    ("shale", 3),
]
events = []
def quantities():
    for code, qty in rows:
        events.append(code)
        yield qty

stream = quantities()
head = next(stream)
values = [head] + list(stream)
print(values, events)`,note:`Ran with correct option 1 filled into the blank.`,steps:[{line:1,vars:{rows:`[('clay', 0), ('chalk', 4), ('flint', 2), ('slate', 7), ('s…`}},{line:8,vars:{rows:`[('clay', 0), ('chalk', 4), ('flint', 2), ('slate', 7), ('s…`,events:`[]`}},{line:9,vars:{rows:`[('clay', 0), ('chalk', 4), ('flint', 2), ('slate', 7), ('s…`,events:`[]`,quantities:`<function quantities>`}},{line:14,vars:{rows:`[('clay', 0), ('chalk', 4), ('flint', 2), ('slate', 7), ('s…`,events:`[]`,quantities:`<function quantities>`,stream:`<generator object quantities>`}},{line:10,scope:`quantities`,vars:{code:`'clay'`,qty:`0`}},{line:11,scope:`quantities`,vars:{code:`'clay'`,qty:`0`}},{line:12,scope:`quantities`,vars:{code:`'clay'`,qty:`0`},returned:`0`},{line:15,vars:{rows:`[('clay', 0), ('chalk', 4), ('flint', 2), ('slate', 7), ('s…`,events:`['clay']`,quantities:`<function quantities>`,stream:`<generator object quantities>`,head:`0`}},{line:10,scope:`quantities`,vars:{code:`'chalk'`,qty:`4`}},{line:11,scope:`quantities`,vars:{code:`'chalk'`,qty:`4`}},{line:12,scope:`quantities`,vars:{code:`'chalk'`,qty:`4`},returned:`4`},{line:10,scope:`quantities`,vars:{code:`'flint'`,qty:`2`}},{line:11,scope:`quantities`,vars:{code:`'flint'`,qty:`2`}},{line:12,scope:`quantities`,vars:{code:`'flint'`,qty:`2`},returned:`2`},{line:10,scope:`quantities`,vars:{code:`'slate'`,qty:`7`}},{line:11,scope:`quantities`,vars:{code:`'slate'`,qty:`7`}},{line:12,scope:`quantities`,vars:{code:`'slate'`,qty:`7`},returned:`7`},{line:10,scope:`quantities`,vars:{code:`'shale'`,qty:`3`}},{line:11,scope:`quantities`,vars:{code:`'shale'`,qty:`3`}},{line:12,scope:`quantities`,vars:{code:`'shale'`,qty:`3`},returned:`3`},{line:10,scope:`quantities`,vars:{code:`'shale'`,qty:`3`},returned:`None`},{line:16,vars:{rows:`[('clay', 0), ('chalk', 4), ('flint', 2), ('slate', 7), ('s…`,events:`['clay', 'chalk', 'flint', 'slate', 'shale']`,quantities:`<function quantities>`,stream:`<generator object quantities>`,head:`0`,values:`[0, 4, 2, 7, 3]`}},{line:17,vars:{rows:`[('clay', 0), ('chalk', 4), ('flint', 2), ('slate', 7), ('s…`,events:`['clay', 'chalk', 'flint', 'slate', 'shale']`,quantities:`<function quantities>`,stream:`<generator object quantities>`,head:`0`,values:`[0, 4, 2, 7, 3]`},out:`[0, 4, 2, 7, 3] ['clay', 'chalk', 'flint', 'slate', 'shale']
`}]}};export{e as default};