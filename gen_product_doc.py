from docx import Document
from docx.shared import Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn

doc = Document()

style = doc.styles['Normal']
font = style.font
font.name = '微软雅黑'
font.size = Pt(11)
style.element.rPr.rFonts.set(qn('w:eastAsia'), '微软雅黑')

title = doc.add_heading('商品上架页需求文档', level=0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER
for run in title.runs:
    run.font.size = Pt(22)
    run.font.color.rgb = RGBColor(0, 0, 0)

doc.add_heading('一、概述', level=1)
doc.add_paragraph('商品上架页是商品管理的核心页面，用于创建和编辑商品信息。页面根据商品类型（普通商品/积分商品）动态展示不同的配置区域。')

doc.add_heading('二、适用范围', level=1)
doc.add_paragraph('当用户在"商品类型"中选择"积分商品"时，系统自动切换到"单规格模式"，不再显示规格配置区域和SKU区域，改为在"价格与积分区"直接填写价格和库存。')
doc.add_paragraph('当用户选择"普通商品"时，不显示"价格与积分区"，显示"商品规格区"和"商品库存区"（多规格模式）。')

doc.add_heading('三、页面整体结构', level=1)
doc.add_paragraph('页面由以下区域组成（根据商品类型动态显示）：')
for item in [
    '基本信息（始终显示）',
    '价格与积分区（仅积分商品显示）',
    '商品规格区（仅普通商品显示）',
    '商品库存区（仅普通商品显示）',
    '详情页展示配置区（始终显示）',
]:
    doc.add_paragraph(item, style='List Bullet')

def add_table(doc, headers, data):
    table = doc.add_table(rows=1 + len(data), cols=len(headers), style='Table Grid')
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, h in enumerate(headers):
        cell = table.rows[0].cells[i]
        cell.text = h
        for p in cell.paragraphs:
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            for run in p.runs:
                run.bold = True
    for i, row_data in enumerate(data):
        for j, val in enumerate(row_data):
            table.rows[i + 1].cells[j].text = val
    return table

headers5 = ['字段名', '类型', '必填', '默认值', '说明']
headers4 = ['字段名', '类型', '必填', '说明']

doc.add_heading('四、基本信息', level=1)
doc.add_paragraph('始终显示，包含商品的基础信息字段。')
add_table(doc, headers5, [
    ['商品名称', '文本', '是', '-', '最多50个字符'],
    ['商品主图', '图片上传', '是', '-', '单图上传'],
    ['所属商铺', '下拉选择', '是', '-', '选择已创建的商铺'],
    ['商品类型', '下拉选择', '是', '-', '普通商品 / 积分商品'],
    ['支付类型', '下拉选择', '条件必填', '-', '仅积分商品显示，选项：纯积分 / 积分+现金'],
    ['会员等级要求', '多选下拉', '否', '-', '从会员系统同步，选项如：银卡、金卡、白金卡'],
    ['商品类目', '下拉选择', '是', '-', '需先在商品类目页创建类目'],
    ['商品分类标签', '文本', '否', '-', '最多20个字符'],
    ['商品描述', '多行文本', '否', '-', '最多500字'],
    ['商品状态', '开关', '否', '上架', '上架/下架切换'],
])

doc.add_heading('五、价格与积分区', level=1)
doc.add_paragraph('仅当商品类型选择"积分商品"时显示。当前为单规格模式，价格与库存直接在商品级别填写，无需配置规格和SKU。')
doc.add_paragraph('无论支付类型选择"纯积分"还是"积分+现金"，字段均一致显示。')
add_table(doc, headers5, [
    ['销售价格', '数字', '是', '-', '单位元，支持小数点后两位'],
    ['原价/划线价', '数字', '否', '-', '仅展示用，用于划线价对比，单位元'],
    ['所需积分', '数字', '是', '-', '整数'],
    ['还需金额', '数字', '是', '-', '单位元，支持小数点后两位'],
    ['库存', '数字', '是', '-', '商品总库存，不区分规格，整数'],
    ['排序权重', '数字', '否', '-', '用于列表排序，数值越大越靠前，整数'],
])

doc.add_heading('六、商品规格区', level=1)
doc.add_paragraph('仅当商品类型选择"普通商品"时显示（多规格模式）。')
doc.add_heading('6.1 规格配置表格', level=2)
doc.add_paragraph('支持动态增删规格行，每行包含：')
add_table(doc, headers4, [
    ['规格名', '文本', '是', '如：杯型、口味'],
    ['规格值', '文本', '是', '如：大、中、小'],
])
doc.add_heading('6.2 操作按钮', level=2)
for op in [
    '添加规格：新增一行空白规格',
    '生成SKU组合：根据规格名和规格值进行笛卡尔积运算，自动生成SKU列表',
]:
    doc.add_paragraph(op, style='List Bullet')

doc.add_heading('七、商品库存区', level=1)
doc.add_paragraph('仅当商品类型选择"普通商品"时显示（多规格模式）。展示由规格区生成的SKU组合列表。')
add_table(doc, headers4, [
    ['货品规格', '文本（自动生成）', '-', '由规格名:规格值组合，如"杯型:大 / 口味:原味"'],
    ['SKU编码', '文本（自动生成）', '-', '系统自动生成唯一编码'],
    ['货品售价', '数字', '是', '单位元，支持小数点后两位'],
    ['优惠价格', '数字', '否', '单位元，支持小数点后两位'],
    ['货品数量', '数字', '是', '整数'],
    ['备餐时间', '数字', '条件显示', '仅当所属商铺为机器人配送商铺时显示，单位分钟'],
])
doc.add_paragraph('支持删除单个SKU行。')

doc.add_heading('八、详情页展示配置区', level=1)
doc.add_paragraph('始终显示，用于定制商品详情页的视觉和内容。')
add_table(doc, headers5, [
    ['价格区底部图片', '图片上传', '否', '-', '单图，展示在价格区域下方的装饰图（如品牌角标、活动横幅）'],
    ['中部营销图片', '图片上传', '否', '-', '多图，对应"助力品质生活·省心又省钱"部分的图片'],
    ['参数列表', '动态表格', '否', '-', '可增删，每组包含参数名和参数值'],
    ['商品详情图', '图片上传', '否', '-', '多图上传，支持排序，用于商品展示、细节说明、场景图等'],
    ['购买须知', '多行文本', '否', '-', '富文本格式'],
])

doc.add_heading('8.1 参数列表子表', level=2)
add_table(doc, headers4, [
    ['参数名', '文本', '否', '如：品牌、规格、适用肤质'],
    ['参数值', '文本', '否', '如：娇韵诗、50ml、所有肤质'],
])

doc.add_heading('九、交互逻辑', level=1)

doc.add_heading('9.1 商品类型切换', level=2)
for l in [
    '选择"普通商品"：隐藏支付类型、价格与积分区；显示商品规格区、商品库存区',
    '选择"积分商品"：显示支付类型（纯积分/积分+现金）、价格与积分区；隐藏商品规格区、商品库存区',
    '切换商品类型时自动清空支付类型选择',
]:
    doc.add_paragraph(l, style='List Bullet')

doc.add_heading('9.2 规格与SKU', level=2)
for l in [
    '规格支持动态增删行',
    '点击"生成SKU组合"按钮，根据规格名和规格值进行笛卡尔积运算，自动生成所有SKU组合',
    'SKU列表支持逐行编辑价格、库存等字段',
    'SKU列表支持删除单行',
    '当所属商铺为机器人配送商铺时，SKU列表额外显示"备餐时间"字段',
]:
    doc.add_paragraph(l, style='List Bullet')

doc.add_heading('9.3 表单提交', level=2)
for l in [
    '点击"创建商品"按钮提交表单',
    '必填字段校验不通过时提示对应错误信息',
    '普通商品模式下至少需要一个SKU',
    '积分商品模式下无需SKU，价格和库存直接在商品级别填写',
    '创建成功后跳转至SKU列表页',
]:
    doc.add_paragraph(l, style='List Bullet')

doc.add_heading('十、两种模式对比', level=1)
add_table(doc, ['对比项', '普通商品', '积分商品'], [
    ['支付类型', '不显示', '纯积分 / 积分+现金'],
    ['价格与积分区', '不显示', '显示（销售价格、原价、所需积分、还需金额、库存、排序权重）'],
    ['商品规格区', '显示（可配置多规格）', '不显示'],
    ['商品库存区', '显示（SKU列表）', '不显示'],
    ['详情页展示配置区', '显示', '显示'],
])

doc.save('/Users/yangziyi/Desktop/商品上架页需求文档.docx')
print('Word文档已生成')
