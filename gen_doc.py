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
run = title.add_run('商品中心 — 商品上架页需求文档')
run.font.size = Pt(22)
run.font.color.rgb = RGBColor(0, 0, 0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER

# 一、概述
doc.add_heading('一、概述', level=1)
doc.add_paragraph('商品上架页用于创建和编辑商品，页面分为两大区块：基本信息区和详情页展示配置区。')
doc.add_paragraph('基本信息区包含商品的交易属性、规格模式、支付类型等核心数据；详情页展示配置区负责商品详情页的视觉与内容定制。')
doc.add_paragraph('规格与SKU的管理不在本页面完成，而是在商品列表页通过弹窗进行管理。')

# 二、页面入口
doc.add_heading('二、页面入口', level=1)
doc.add_paragraph('新建：商品中心 → 商品列表 → 点击「新增商品」按钮，进入空白商品上架页。', style='List Bullet')
doc.add_paragraph('编辑：商品中心 → 商品列表 → 点击某商品的「编辑」按钮，进入带预填数据的商品上架页。', style='List Bullet')

# 三、页面整体结构
doc.add_heading('三、页面整体结构', level=1)
doc.add_paragraph('页面自上而下由以下卡片区块组成：')

s = [
    ['区块名称', '说明'],
    ['基本信息', '商品核心属性字段，包括名称、类型、规格模式、支付类型等'],
    ['详情页展示配置区', '商品详情页的视觉与内容定制，所有字段均为选填'],
]
t = doc.add_table(rows=len(s), cols=2, style='Light Grid Accent 1')
t.alignment = WD_TABLE_ALIGNMENT.CENTER
for i, rd in enumerate(s):
    for j, ct in enumerate(rd):
        c = t.cell(i, j)
        c.text = ct
        for p in c.paragraphs:
            for r in p.runs:
                r.font.size = Pt(10)
                if i == 0:
                    r.font.bold = True

# 四、基本信息区
doc.add_heading('四、基本信息区', level=1)
doc.add_paragraph('基本信息区包含以下字段，按页面从上到下的顺序排列：')

f = [
    ['字段名称', '类型', '必填', '说明'],
    ['商品名称', '文本输入框', '是', '最多50个字符'],
    ['商品描述', '多行文本输入框', '否', '最多500字，用于商品详情页的描述'],
    ['所属店铺', '下拉选择框', '是', '从已有商铺列表中选择，选择后联动加载该商铺的商品分类'],
    ['商品主图', '图片上传', '是', '仅支持单张图片上传'],
    ['商品类型', '下拉选择框', '是', '选项：普通商品 / 积分商品'],
    ['商品性质', '下拉选择框', '是', '选项：虚拟商品 / 实体商品'],
    ['商品分类', '下拉选择框', '是', '需先在商品类目页面创建类目后方可选择，数据根据所选商铺联动'],
    ['规格模式', '下拉选择框', '是', '选项：单规格 / 多规格，默认单规格。该字段决定商品的定价方式，规格和SKU在商品列表页管理'],
    ['支付类型', '下拉选择框', '否', '选项：现金 / 积分 / 现金+积分'],
    ['会员等级要求', '多选下拉框', '否', '从会员系统同步会员等级（如银卡、金卡、白金卡），支持多选'],
    ['商品状态', '开关控件', '否', '默认"上架"，可切换为"下架"'],
]
t2 = doc.add_table(rows=len(f), cols=4, style='Light Grid Accent 1')
t2.alignment = WD_TABLE_ALIGNMENT.CENTER
for i, rd in enumerate(f):
    for j, ct in enumerate(rd):
        c = t2.cell(i, j)
        c.text = ct
        for p in c.paragraphs:
            for r in p.runs:
                r.font.size = Pt(10)
                if i == 0:
                    r.font.bold = True

# 五、详情页展示配置区
doc.add_heading('五、详情页展示配置区', level=1)
doc.add_paragraph('该区域用于定制商品详情页的视觉和内容，所有字段均为选填。')

d = [
    ['字段名称', '类型', '必填', '说明'],
    ['价格区底部图片', '图片上传（单张）', '否', '展示在价格区域下方的装饰图（如品牌角标、活动横幅）'],
    ['中部营销图片', '图片上传（多张）', '否', '对应"助力品质生活·省心又省钱"部分的图片，可配置多张'],
    ['参数列表', '动态表格', '否', '每行包含参数名和参数值（如：品牌→娇韵诗，规格→50ml），支持动态增删行'],
    ['商品详情图', '图片上传（多张，可排序）', '否', '用于详情页中商品展示、细节说明、场景图等，支持拖拽排序'],
    ['购买须知', '多行文本输入框', '否', '支持富文本格式'],
]
t3 = doc.add_table(rows=len(d), cols=4, style='Light Grid Accent 1')
t3.alignment = WD_TABLE_ALIGNMENT.CENTER
for i, rd in enumerate(d):
    for j, ct in enumerate(rd):
        c = t3.cell(i, j)
        c.text = ct
        for p in c.paragraphs:
            for r in p.runs:
                r.font.size = Pt(10)
                if i == 0:
                    r.font.bold = True

# 5.1 参数列表子表结构
doc.add_heading('5.1 参数列表子表结构', level=2)
ps = [
    ['列名', '类型', '说明'],
    ['参数名', '文本输入框', '如"品牌"、"规格"、"适用肤质"'],
    ['参数值', '文本输入框', '如"娇韵诗"、"50ml"、"所有肤质"'],
    ['操作', '按钮', '删除按钮（至少保留一行）'],
]
t3_1 = doc.add_table(rows=len(ps), cols=3, style='Light Grid Accent 1')
t3_1.alignment = WD_TABLE_ALIGNMENT.CENTER
for i, rd in enumerate(ps):
    for j, ct in enumerate(rd):
        c = t3_1.cell(i, j)
        c.text = ct
        for p in c.paragraphs:
            for r in p.runs:
                r.font.size = Pt(10)
                if i == 0:
                    r.font.bold = True
doc.add_paragraph('底部提供"添加参数"按钮，可动态增加参数行。')

# 六、交互逻辑
doc.add_heading('六、交互逻辑', level=1)

doc.add_heading('6.1 所属店铺与商品分类联动', level=2)
doc.add_paragraph('选择"所属店铺"后，系统自动加载该商铺下已创建的商品分类，填充到"商品分类"下拉框中。', style='List Bullet')
doc.add_paragraph('切换所属店铺时，已选的商品分类会被清空，需重新选择。', style='List Bullet')

doc.add_heading('6.2 规格模式说明', level=2)
doc.add_paragraph('选择"单规格"：商品只有一种规格，定价简单，SKU由系统自动生成一个默认SKU。', style='List Bullet')
doc.add_paragraph('选择"多规格"：商品有多个规格维度（如杯型、口味），需在商品列表页通过"规格"弹窗配置规格名和规格值，系统根据笛卡尔积自动生成SKU组合。', style='List Bullet')
doc.add_paragraph('本页面仅做规格模式的标记，不直接管理规格和SKU数据。', style='List Bullet')

doc.add_heading('6.3 表单提交', level=2)
doc.add_paragraph('新建模式：点击"创建商品"按钮，校验必填字段通过后提交，成功后跳转至商品列表页，提示"创建成功"。', style='List Bullet')
doc.add_paragraph('编辑模式：点击"更新商品"按钮，校验必填字段通过后提交，成功后跳转至商品列表页，提示"更新成功"。', style='List Bullet')
doc.add_paragraph('点击"取消"按钮返回上一页。', style='List Bullet')

# 七、页面操作按钮
doc.add_heading('七、页面操作按钮', level=1)
bd = [
    ['按钮', '位置', '说明'],
    ['返回', '页面左上角', '返回上一页（浏览器历史）'],
    ['取消', '页面底部', '返回上一页'],
    ['创建商品 / 更新商品', '页面底部', '提交表单，新建或更新商品数据'],
]
t5 = doc.add_table(rows=len(bd), cols=3, style='Light Grid Accent 1')
t5.alignment = WD_TABLE_ALIGNMENT.CENTER
for i, rd in enumerate(bd):
    for j, ct in enumerate(rd):
        c = t5.cell(i, j)
        c.text = ct
        for p in c.paragraphs:
            for r in p.runs:
                r.font.size = Pt(10)
                if i == 0:
                    r.font.bold = True

doc.save('/Users/yangziyi/Desktop/商品上架页需求文档.docx')
print('OK')
