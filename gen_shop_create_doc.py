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
run = title.add_run('商铺中心 — 商铺上架页需求文档')
run.font.size = Pt(22)
run.font.color.rgb = RGBColor(0, 0, 0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER

# 一、概述
doc.add_heading('一、概述', level=1)
doc.add_paragraph('商铺上架页用于创建和编辑商铺信息，页面分为两大区块：基础信息区和商铺分类与信息区。基础信息区包含商铺名称、上架状态、商铺类型、积分模式等核心配置；商铺分类与信息区包含分类标签、地址、图片、营业信息等详细数据。')

# 二、页面入口
doc.add_heading('二、页面入口', level=1)
doc.add_paragraph('新建：商铺中心 → 商铺列表 → 点击「新增商铺」按钮，进入空白商铺上架页。', style='List Bullet')
doc.add_paragraph('编辑：商铺中心 → 商铺列表 → 点击某商铺的「编辑」按钮，进入带预填数据的商铺上架页。', style='List Bullet')

# 三、页面整体结构
doc.add_heading('三、页面整体结构', level=1)
doc.add_paragraph('页面自上而下由以下卡片区块组成：')

s = [
    ['区块名称', '说明'],
    ['基础信息', '商铺核心属性字段，包括名称、上架状态、商铺类型、积分模式、积分价值规则'],
    ['商铺分类与信息', '商铺的分类标签、地址联系、业务介绍、图片、营业时间等详细信息'],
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

# 四、基础信息区
doc.add_heading('四、基础信息区', level=1)
doc.add_paragraph('基础信息区包含以下字段，按页面从上到下的顺序排列：')

f = [
    ['字段名称', '类型', '必填', '说明'],
    ['商铺名称', '文本输入框', '是', '最多50个字符'],
    ['商铺是否上架', '开关控件', '否', '默认"上架"，可切换为"下架"'],
    ['商铺类型', '多选标签组', '是', '选项包括：餐饮、零售、便利、休闲娱乐、医疗服务、其他等，支持多选'],
    ['积分模式', '单选按钮组', '否', '选项：全局汇率模式 / 商品独立模式。\n全局汇率模式：统一按兑换规则计算积分与现金关系，商品上架时只需设置现金价格，系统自动根据汇率计算所需积分。\n商品独立模式：不使用店铺级汇率，每个商品独立配置所需积分或"积分+现金"价格'],
    ['积分价值规则', '填空式数字输入', '条件必填', '格式：1积分=[X]元。选择"全局汇率模式"时必填，否则选填。此规则用于店铺级全局换算'],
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

# 五、商铺分类与信息区
doc.add_heading('五、商铺分类与信息区', level=1)
doc.add_paragraph('该区域包含商铺的分类标签、地址、业务、图片等详细信息，按页面从上到下的顺序排列：')

d = [
    ['字段名称', '类型', '必填', '说明'],
    ['商铺所属类目', '下拉选择框', '是', '数据来自商铺类目页创建的一级分类'],
    ['商铺所属筛选标签', '级联多选选择器', '否', '从店铺标签页维护的标签树中选择（一级→二级→三级），支持多选，支持跨级混合选择'],
    ['商铺地址', '文本输入框', '是', '商铺的具体物理地址'],
    ['联系方式', '文本输入框', '是', '手机或座机号码'],
    ['主营业务', '文本输入框', '是', '简要描述，如"咖啡、简餐"'],
    ['商户介绍', '多行文本输入框', '否', '最多500字，未填写则前端展示"暂无"'],
    ['支付方式', '文本输入框', '否', '如：微信、支付宝、现金'],
    ['地图跳转链接', '文本输入框', '否', '用于前端"导航"按钮的链接地址'],
    ['商铺文本标签', '标签输入组件', '否', '输入后回车添加标签，最多5个，如：新店、网红'],
    ['商铺头图', '图片上传（单张）', '是', '1张，用于列表页正方形展示'],
    ['商铺展示图', '图片上传（多张）', '是', '多张，用于详情页顶部长方形展示，取第一张作为机器人送餐商铺点单页顶部图'],
    ['营业时间', '文本输入框', '是', '如：09:00-21:00'],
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

# 六、交互逻辑
doc.add_heading('六、交互逻辑', level=1)

doc.add_heading('6.1 积分模式与积分价值规则联动', level=2)
doc.add_paragraph('选择"全局汇率模式"时，积分价值规则字段变为必填，需填写兑换比例。', style='List Bullet')
doc.add_paragraph('选择"商品独立模式"时，积分价值规则字段变为选填（置灰或可忽略）。', style='List Bullet')
doc.add_paragraph('切换积分模式时，已填写的积分价值规则不会被自动清空，但校验规则会根据当前模式动态变化。', style='List Bullet')

doc.add_heading('6.2 商铺所属筛选标签数据来源', level=2)
doc.add_paragraph('标签数据来自"店铺标签页"中维护的三级标签树。', style='List Bullet')
doc.add_paragraph('级联选择器支持逐级展开（一级→二级→三级），支持多选和跨级混合选择。', style='List Bullet')
doc.add_paragraph('支持只选择一级标签、同时选择一级和三级标签等混合场景。', style='List Bullet')

doc.add_heading('6.3 商铺头图与展示图', level=2)
doc.add_paragraph('商铺头图：仅上传1张，用于列表页正方形展示，建议使用1:1比例图片。', style='List Bullet')
doc.add_paragraph('商铺展示图：支持上传多张，用于详情页或商铺点单页顶部长方形展示，第一张将作为机器人送餐商铺点单页顶部图。', style='List Bullet')

doc.add_heading('6.4 商铺文本标签', level=2)
doc.add_paragraph('使用标签输入组件，用户输入文字后按回车即可添加标签，最多5个。', style='List Bullet')
doc.add_paragraph('每个标签可单独点击x删除，与"商铺所属筛选标签"（结构化标签树）不同，文本标签为自由输入的非结构化标签。', style='List Bullet')

doc.add_heading('6.5 表单提交', level=2)
doc.add_paragraph('新建模式：点击"创建商铺"按钮，校验必填字段通过后提交，成功后跳转至商铺列表页，提示"创建成功"。', style='List Bullet')
doc.add_paragraph('编辑模式：点击"更新商铺"按钮，校验必填字段通过后提交，成功后跳转至商铺列表页，提示"更新成功"。', style='List Bullet')
doc.add_paragraph('点击"取消"按钮返回商铺列表页。', style='List Bullet')

# 七、页面操作按钮
doc.add_heading('七、页面操作按钮', level=1)
bd = [
    ['按钮', '位置', '说明'],
    ['返回列表', '页面左上角', '返回商铺列表页'],
    ['取消', '页面底部', '返回商铺列表页'],
    ['创建商铺 / 更新商铺', '页面底部', '提交表单，新建或更新商铺数据'],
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

doc.save('/Users/yangziyi/Desktop/商铺上架页需求文档.docx')
print('OK')
