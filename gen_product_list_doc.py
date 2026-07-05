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
run = title.add_run('商品中心 — 商品列表页需求文档')
run.font.size = Pt(22)
run.font.color.rgb = RGBColor(0, 0, 0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER

# 一、概述
doc.add_heading('一、概述', level=1)
doc.add_paragraph('商品列表页按SPU（商品）维度展示，每个商品只显示一行，不再直接罗列SKU。提供多条件筛选，并支持对每个商品进行编辑、删除、上下架、管理规格、管理SKU金额等操作。')

# 二、页面位置
doc.add_heading('二、页面位置', level=1)
doc.add_paragraph('菜单路径：商品中心 → 商品列表')

# 三、筛选条件
doc.add_heading('三、筛选条件', level=1)
doc.add_paragraph('位于页面上方，包含以下筛选项和操作按钮：')

filter_data = [
    ['筛选项', '类型', '说明'],
    ['所属店铺', '下拉选择', '从已有商铺列表中选择，支持清空'],
    ['商品状态', '下拉选择', '选项：已上架 / 已下架'],
    ['商品名称', '文本输入', '支持模糊搜索'],
    ['商品类型', '下拉选择', '选项：普通商品 / 积分商品'],
    ['支付类型', '下拉选择', '选项：纯现金 / 纯积分 / 积分+现金'],
]
t1 = doc.add_table(rows=len(filter_data), cols=3, style='Light Grid Accent 1')
t1.alignment = WD_TABLE_ALIGNMENT.CENTER
for i, rd in enumerate(filter_data):
    for j, ct in enumerate(rd):
        c = t1.cell(i, j)
        c.text = ct
        for p in c.paragraphs:
            for r in p.runs:
                r.font.size = Pt(10)
                if i == 0:
                    r.font.bold = True

doc.add_paragraph('')
doc.add_paragraph('操作按钮：查询、重置、新增商品。点击"查询"按筛选条件过滤列表；点击"重置"清空所有筛选项并刷新；点击"新增商品"跳转至商品上架页。')

# 四、列表字段
doc.add_heading('四、列表字段（每行一个SPU）', level=1)

col_data = [
    ['列名', '宽度', '说明'],
    ['SPU编码', '120px', '商品唯一编码'],
    ['商品主图', '80px', '缩略图展示，48×48px'],
    ['商品名称', '160px', '文本展示'],
    ['商品类型', '100px', '标签展示：普通商品（蓝色）/ 积分商品（紫色）'],
    ['商品性质', '100px', '标签展示：虚拟商品（青色）/ 实体商品（极客蓝）'],
    ['商品分类', '100px', '文本展示，如"底妆"'],
    ['规格类型', '100px', '标签展示：单规格（默认）/ 多规格（橙色）'],
    ['状态', '80px', '标签展示：上架（绿色）/ 下架（红色）'],
    ['操作', '280px', '包含5个操作按钮（见下文）'],
]
t2 = doc.add_table(rows=len(col_data), cols=3, style='Light Grid Accent 1')
t2.alignment = WD_TABLE_ALIGNMENT.CENTER
for i, rd in enumerate(col_data):
    for j, ct in enumerate(rd):
        c = t2.cell(i, j)
        c.text = ct
        for p in c.paragraphs:
            for r in p.runs:
                r.font.size = Pt(10)
                if i == 0:
                    r.font.bold = True

# 五、操作按钮说明
doc.add_heading('五、操作按钮说明', level=1)

btn_data = [
    ['按钮', '说明'],
    ['编辑', '跳转至商品上架页，修改商品所有信息'],
    ['删除', '二次确认后逻辑删除该商品（若有关联未完成订单则提示无法删除）'],
    ['下架/上架', '动态切换按钮，点击后立即改变商品状态'],
    ['规格', '点击弹出"商品规格编辑"弹窗（详见第六节）'],
    ['SKU金额', '点击弹出"SKU管理"弹窗（详见第七节）'],
]
t3 = doc.add_table(rows=len(btn_data), cols=2, style='Light Grid Accent 1')
t3.alignment = WD_TABLE_ALIGNMENT.CENTER
for i, rd in enumerate(btn_data):
    for j, ct in enumerate(rd):
        c = t3.cell(i, j)
        c.text = ct
        for p in c.paragraphs:
            for r in p.runs:
                r.font.size = Pt(10)
                if i == 0:
                    r.font.bold = True

# 六、商品规格编辑弹窗
doc.add_heading('六、商品规格编辑弹窗', level=1)

doc.add_heading('6.1 弹窗概述', level=2)
doc.add_paragraph('弹窗标题为"商品规格编辑"，宽度750px。用于配置多规格商品的规格名和规格值，保存后系统根据笛卡尔积自动生成SKU组合。')

doc.add_heading('6.2 弹窗布局', level=2)
doc.add_paragraph('弹窗顶部有一个"新增规格"按钮，用于添加全新的规格组。')
doc.add_paragraph('主体部分是一个动态表格，包含三列：')

spec_col = [
    ['列名', '宽度', '说明'],
    ['操作', '80px', '每行最左侧有"删除规格"按钮，删除当前整组规格（规格名+所有规格值）'],
    ['规格名', '160px', '文本输入框，必填，占位提示"请输入规格名"，例如"杯型"'],
    ['规格值', '380px', '区域内横向排列多个规格值输入框，每个输入框后有删除按钮；区域末尾有"新增规格值"按钮'],
]
t4 = doc.add_table(rows=len(spec_col), cols=3, style='Light Grid Accent 1')
t4.alignment = WD_TABLE_ALIGNMENT.CENTER
for i, rd in enumerate(spec_col):
    for j, ct in enumerate(rd):
        c = t4.cell(i, j)
        c.text = ct
        for p in c.paragraphs:
            for r in p.runs:
                r.font.size = Pt(10)
                if i == 0:
                    r.font.bold = True

doc.add_heading('6.3 规格值操作', level=2)
doc.add_paragraph('点击"新增规格值"：在当前规格组内新增一个规格值输入框（不新增行），规格值输入框横向排列。', style='List Bullet')
doc.add_paragraph('每个规格值输入框后面有一个删除按钮，点击删除该规格值。每组至少保留一个规格值输入框。', style='List Bullet')
doc.add_paragraph('点击"删除规格"：删除整组规格（包括规格名和所有规格值）。至少保留一组规格。', style='List Bullet')

doc.add_heading('6.4 保存规格', level=2)
doc.add_paragraph('点击"保存规格"按钮，系统弹出确认提示："修改规格将重置已有SKU数据，需要重新填写每个SKU的价格和库存。确认继续？"', style='List Bullet')
doc.add_paragraph('确认后，系统根据规格名和规格值的笛卡尔积自动生成所有SKU组合，原有SKU数据清除。', style='List Bullet')
doc.add_paragraph('保存成功后提示"规格已保存，请点击SKU按钮填写价格和库存"。', style='List Bullet')

# 七、SKU管理弹窗
doc.add_heading('七、SKU管理弹窗', level=1)

doc.add_heading('7.1 弹窗概述', level=2)
doc.add_paragraph('弹窗标题为"SKU管理 - [商品名称]"，宽度1200px。以表格形式展示该商品的所有SKU明细，由规格组合自动生成。支持分页，默认每页20条。')

doc.add_heading('7.2 SKU列表字段', level=2)

sku_col = [
    ['字段', '宽度', '说明'],
    ['SKU编码', '120px', '系统自动生成的唯一编码，只读，等宽字体展示'],
    ['商品名称', '120px', '商品的SPU名称，只读'],
    ['商品规格', '160px', '由规格名和规格值自动组合生成（如"杯型:大 / 口味:原味"），只读'],
    ['销售价格(元)', '110px', '该SKU的售价，支持两位小数'],
    ['划线价(元)', '100px', '选填，用于展示原价对比'],
    ['所需积分', '100px', '仅积分商品显示，该SKU兑换所需的积分数量'],
    ['还需金额(元)', '110px', '仅积分+现金模式显示，除积分外还需支付的现金'],
    ['库存', '70px', '该SKU的库存数量，整数'],
    ['备货时间', '90px', '单位分钟，用于机器人送餐或实体商品备货'],
    ['状态', '70px', '标签展示：上架（绿色）/ 下架（红色）'],
    ['操作', '160px', '包含3个按钮（见下文）'],
]
t5 = doc.add_table(rows=len(sku_col), cols=3, style='Light Grid Accent 1')
t5.alignment = WD_TABLE_ALIGNMENT.CENTER
for i, rd in enumerate(sku_col):
    for j, ct in enumerate(rd):
        c = t5.cell(i, j)
        c.text = ct
        for p in c.paragraphs:
            for r in p.runs:
                r.font.size = Pt(10)
                if i == 0:
                    r.font.bold = True

doc.add_heading('7.3 SKU操作按钮', level=2)

sku_btn = [
    ['按钮', '说明'],
    ['编辑', '弹出"SKU编辑"弹窗（详见第八节）'],
    ['下架/上架', '立即切换该SKU的上下架状态'],
    ['删除', '二次确认后删除该SKU，提示"删除后可能导致规格不完整"'],
]
t6 = doc.add_table(rows=len(sku_btn), cols=2, style='Light Grid Accent 1')
t6.alignment = WD_TABLE_ALIGNMENT.CENTER
for i, rd in enumerate(sku_btn):
    for j, ct in enumerate(rd):
        c = t6.cell(i, j)
        c.text = ct
        for p in c.paragraphs:
            for r in p.runs:
                r.font.size = Pt(10)
                if i == 0:
                    r.font.bold = True

doc.add_heading('7.4 保存SKU', level=2)
doc.add_paragraph('弹窗底部有"取消"和"保存"按钮。点击"保存"将所有SKU数据提交到后端，成功后提示"SKU数据已保存"并关闭弹窗。')

# 八、SKU编辑弹窗
doc.add_heading('八、SKU编辑弹窗', level=1)

doc.add_heading('8.1 弹窗概述', level=2)
doc.add_paragraph('弹窗标题为"SKU编辑"，宽度500px。用于编辑单个SKU的详细信息。')

doc.add_heading('8.2 字段内容', level=2)

sku_edit = [
    ['字段', '类型', '必填', '说明'],
    ['SKU编码', '文本（只读）', '-', '系统自动生成，不可编辑'],
    ['销售价格(元)', '数字输入框', '是', '支持两位小数'],
    ['划线价(元)', '数字输入框', '否', '用于展示原价对比'],
    ['所需积分', '数字输入框', '否', '仅积分商品显示且必填'],
    ['还需金额(元)', '数字输入框', '否', '仅积分+现金模式显示且必填'],
    ['库存', '数字输入框', '是', '整数'],
    ['备货时间', '数字输入框', '否', '单位分钟'],
    ['状态', '下拉选择', '否', '选项：上架 / 下架'],
]
t7 = doc.add_table(rows=len(sku_edit), cols=4, style='Light Grid Accent 1')
t7.alignment = WD_TABLE_ALIGNMENT.CENTER
for i, rd in enumerate(sku_edit):
    for j, ct in enumerate(rd):
        c = t7.cell(i, j)
        c.text = ct
        for p in c.paragraphs:
            for r in p.runs:
                r.font.size = Pt(10)
                if i == 0:
                    r.font.bold = True

doc.add_heading('8.3 操作按钮', level=2)
doc.add_paragraph('底部有"取消"和"保存"按钮。保存后更新该SKU的信息，并刷新SKU管理弹窗的列表。')

# 九、规格与SKU的联动规则
doc.add_heading('九、规格与SKU的联动规则', level=1)
doc.add_paragraph('规格定义是生成SKU的基础。保存规格后，系统自动生成新的SKU组合。', style='List Bullet')
doc.add_paragraph('若修改规格（增加、删除规格名或规格值），系统提示"修改规格将重置已有SKU数据"，确认后按新规格重新生成SKU列表，原有SKU数据清除，需要运营重新填写每个SKU的价格和库存。', style='List Bullet')
doc.add_paragraph('单规格商品：系统自动生成一个默认SKU（商品规格为"默认规格"），运营直接在SKU管理弹窗中填写价格和库存即可。', style='List Bullet')
doc.add_paragraph('多规格商品：系统根据规格名和规格值的笛卡尔积自动生成所有SKU组合，运营需逐个填写每个SKU的价格、库存等信息。', style='List Bullet')

doc.save('/Users/yangziyi/Desktop/商品列表页需求文档.docx')
print('OK')
