# -*- coding: utf-8 -*-
from docx import Document
from docx.shared import Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn

doc = Document()

style = doc.styles['Normal']
font = style.font
font.name = 'Microsoft YaHei'
font.size = Pt(11)
style.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')

# 标题
title = doc.add_heading('', level=0)
run = title.add_run('订单中心 — 订单管理页需求文档')
run.font.size = Pt(22)
run.font.color.rgb = RGBColor(0, 0, 0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER

# 一、概述
doc.add_heading('一、概述', level=1)
doc.add_paragraph('订单管理页以表格形式展示所有订单数据，支持多条件筛选、数据导出、商品详情查看和任务详情查看。页面由筛选条件区和列表表格区两部分组成。')

# 二、页面位置
doc.add_heading('二、页面位置', level=1)
doc.add_paragraph('菜单路径：订单中心 → 订单管理')

# 三、筛选条件区
doc.add_heading('三、筛选条件区', level=1)
doc.add_paragraph('筛选条件区位于页面顶部，采用多行布局，将常用条件放置在第一行，右侧放置操作按钮。')

doc.add_heading('3.1 筛选字段', level=2)
f = [
    ['字段名称', '类型', '说明'],
    ['航旅订单号', '文本输入框', '支持模糊搜索，可输入完整或部分订单号进行匹配，可清空'],
    ['订单下单日期', '日期范围选择器', '用户可选择具体日期范围，精确到日，包含开始日期和结束日期'],
    ['用户UID', '文本输入框', '精准搜索，输入用户唯一标识进行查询，可清空'],
    ['商铺名称', '文本输入框', '支持模糊搜索，快速定位指定商户的订单，可清空'],
    ['订单状态', '多选下拉框', '选项包括：待处理、备餐中、配送中、已到达、已完成、已取消、已退款，支持多选，可清空'],
]
t1 = doc.add_table(rows=len(f), cols=3, style='Light Grid Accent 1')
t1.alignment = WD_TABLE_ALIGNMENT.CENTER
for i, rd in enumerate(f):
    for j, ct in enumerate(rd):
        c = t1.cell(i, j)
        c.text = ct
        for p in c.paragraphs:
            for r in p.runs:
                r.font.size = Pt(10)
                if i == 0:
                    r.font.bold = True

doc.add_heading('3.2 操作按钮', level=2)
b = [
    ['按钮', '说明'],
    ['重置', '清空所有筛选条件，恢复默认状态，并刷新列表数据'],
    ['查询', '触发列表刷新，按当前筛选条件加载数据'],
    ['导出', '下拉按钮，包含两个选项：导出全部（导出当前筛选条件下的所有订单）、导出选中（导出列表中勾选的订单，未勾选时提示"请先选择要导出的订单"）'],
]
t2 = doc.add_table(rows=len(b), cols=2, style='Light Grid Accent 1')
t2.alignment = WD_TABLE_ALIGNMENT.CENTER
for i, rd in enumerate(b):
    for j, ct in enumerate(rd):
        c = t2.cell(i, j)
        c.text = ct
        for p in c.paragraphs:
            for r in p.runs:
                r.font.size = Pt(10)
                if i == 0:
                    r.font.bold = True

# 四、列表表格区
doc.add_heading('四、列表表格区', level=1)
doc.add_paragraph('列表表格区以订单为维度展示核心信息，支持行选择（勾选框）和分页。')

doc.add_heading('4.1 列表主行字段', level=2)
c = [
    ['列名', '宽度', '说明'],
    ['航旅订单号', '170px', '系统生成的唯一订单标识，支持点击复制到剪贴板，右侧显示复制图标'],
    ['用户ID', '110px', '用户的唯一标识'],
    ['商铺名称', '150px', '文本展示'],
    ['商铺类型', '140px', '标签展示：机器人送餐商铺（蓝色标签）/ 积分商铺（紫色标签）'],
    ['订单状态', '90px', '标签展示，不同状态使用不同颜色区分：待处理（灰色）、备餐中（蓝色处理中）、配送中（蓝色处理中）、已到达（青色）、已完成（绿色）、已取消（黄色）、已退款（红色）'],
    ['订单类型', '120px', '标签展示：预定单（橙色标签）/ 立即配送单（蓝色标签）'],
    ['订单原价', '110px', '普通商品显示"¥XX.XX"；纯积分商品的订单原价显示积分数，如"500积分"（紫色标签）'],
    ['优惠金额', '95px', '显示"-¥XX.XX"，无优惠时显示"-"'],
    ['支付金额', '95px', '用户实际支付的金额，显示"¥XX.XX"'],
    ['积分抵扣', '95px', '显示"XX积分"（紫色标签），无积分抵扣时显示"-"'],
    ['创建时间', '165px', '用户下单的时间，精确到秒'],
    ['预计送达时间', '130px', '预定单记录用户选择的预计送达时间段；立即配送单记录系统提供的预计送达时间段，以时间段形式展示（如"10:25-10:35"）'],
    ['实际送达时间', '130px', '实际完成送达的时间，未送达时显示"-"'],
    ['是否备餐超时', '120px', '标签展示：是（红色）/ 否（绿色）。商家在建议的最晚出餐时间之后点击结束备餐，即为备餐超时'],
    ['操作', '160px', '包含"商品详情"和"任务详情"两个按钮'],
]
t3 = doc.add_table(rows=len(c), cols=3, style='Light Grid Accent 1')
t3.alignment = WD_TABLE_ALIGNMENT.CENTER
for i, rd in enumerate(c):
    for j, ct in enumerate(rd):
        c2 = t3.cell(i, j)
        c2.text = ct
        for p in c2.paragraphs:
            for r in p.runs:
                r.font.size = Pt(10)
                if i == 0:
                    r.font.bold = True

doc.add_heading('4.2 行选择', level=2)
doc.add_paragraph('列表左侧提供复选框，支持单选或多选订单行。选中的订单行用于"导出选中"功能。')

doc.add_heading('4.3 分页', level=2)
doc.add_paragraph('列表默认每页显示10条数据，支持翻页。')

# 五、操作按钮详情
doc.add_heading('五、操作按钮详情', level=1)

doc.add_heading('5.1 商品详情', level=2)
doc.add_paragraph('点击"商品详情"按钮，弹出商品详情弹窗，标题为"商品详情 - [航旅订单号]"，宽度800px。弹窗内以表格展示该订单的所有商品信息，字段如下：')

p = [
    ['字段名称', '宽度', '说明'],
    ['商品名称', '140px', '商品完整名称'],
    ['规格', '150px', '商品规格描述，如"杯型:大 / 温度:热"或"默认规格"'],
    ['原价', '90px', '普通商品显示"¥XX.XX"；积分商铺的原价显示积分数，如"99积分"（紫色标签）'],
    ['数量', '60px', '购买数量'],
    ['实际支付金额', '110px', '普通商品显示"¥XX.XX"；积分商铺显示"-"'],
    ['抵扣积分', '90px', '显示"XX积分"（紫色标签），无抵扣时显示"-"'],
    ['图片', '70px', '商品缩略图，50×50px，点击可预览大图'],
]
t4 = doc.add_table(rows=len(p), cols=3, style='Light Grid Accent 1')
t4.alignment = WD_TABLE_ALIGNMENT.CENTER
for i, rd in enumerate(p):
    for j, ct in enumerate(rd):
        c2 = t4.cell(i, j)
        c2.text = ct
        for p2 in c2.paragraphs:
            for r in p2.runs:
                r.font.size = Pt(10)
                if i == 0:
                    r.font.bold = True

doc.add_paragraph('')
doc.add_paragraph('弹窗无底部按钮，点击右上角关闭图标或弹窗外部区域关闭。')

doc.add_heading('5.2 任务详情', level=2)
doc.add_paragraph('点击"任务详情"按钮，暂未实现弹窗功能，当前仅提示"任务详情功能开发中"。后续版本将展示订单的配送任务详情，包括配送方式、收货地址、送达时间等信息。')

# 六、订单状态说明
doc.add_heading('六、订单状态流转说明', level=1)
s = [
    ['状态', '颜色', '说明'],
    ['待处理', '灰色', '订单已创建，等待商家处理'],
    ['备餐中', '蓝色', '商家已接单，正在备餐'],
    ['配送中', '蓝色', '备餐完成，机器人正在配送'],
    ['已到达', '青色', '机器人已到达指定位置，等待用户取餐'],
    ['已完成', '绿色', '用户已取餐，订单完成'],
    ['已取消', '黄色', '订单已被取消'],
    ['已退款', '红色', '订单已退款'],
]
t5 = doc.add_table(rows=len(s), cols=3, style='Light Grid Accent 1')
t5.alignment = WD_TABLE_ALIGNMENT.CENTER
for i, rd in enumerate(s):
    for j, ct in enumerate(rd):
        c2 = t5.cell(i, j)
        c2.text = ct
        for p2 in c2.paragraphs:
            for r in p2.runs:
                r.font.size = Pt(10)
                if i == 0:
                    r.font.bold = True

# 七、积分商品与普通商品的展示差异
doc.add_heading('七、积分商品与普通商品的展示差异', level=1)
d = [
    ['展示位置', '普通商品', '积分商品（积分商铺）'],
    ['订单原价（列表）', '¥XX.XX', 'XX积分（紫色标签）'],
    ['商品原价（商品详情弹窗）', '¥XX.XX', 'XX积分（紫色标签）'],
    ['实际支付金额（商品详情弹窗）', '¥XX.XX', '-' ],
    ['抵扣积分（商品详情弹窗）', '有则显示，无则"-"', '显示具体积分数'],
]
t6 = doc.add_table(rows=len(d), cols=3, style='Light Grid Accent 1')
t6.alignment = WD_TABLE_ALIGNMENT.CENTER
for i, rd in enumerate(d):
    for j, ct in enumerate(rd):
        c2 = t6.cell(i, j)
        c2.text = ct
        for p2 in c2.paragraphs:
            for r in p2.runs:
                r.font.size = Pt(10)
                if i == 0:
                    r.font.bold = True

doc.save('/Users/yangziyi/Desktop/订单管理页需求文档.docx')
print('OK')
