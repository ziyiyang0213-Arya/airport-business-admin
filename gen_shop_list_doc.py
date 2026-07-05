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
run = title.add_run('商铺中心 — 商铺列表页需求文档')
run.font.size = Pt(22)
run.font.color.rgb = RGBColor(0, 0, 0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER

# 一、概述
doc.add_heading('一、概述', level=1)
doc.add_paragraph('商铺列表页以表格形式展示所有商铺，支持多条件筛选、上下架管理、权重设置和关联优惠券配置。每条商铺记录占用一行，提供编辑、上下架、权重、优惠券等操作按钮。')

# 二、页面位置
doc.add_heading('二、页面位置', level=1)
doc.add_paragraph('菜单路径：商铺中心 → 商铺列表')

# 三、筛选条件
doc.add_heading('三、筛选条件', level=1)
doc.add_paragraph('位于表格上方，包含以下筛选项：')

filter_data = [
    ['筛选项', '类型', '说明'],
    ['商铺类型', '下拉选择', '从商铺类型列表中选择（如餐饮、零售等），支持清空'],
    ['商铺名称', '文本输入', '支持模糊搜索'],
    ['是否上架', '下拉选择', '选项：已上架 / 已下架'],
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
doc.add_paragraph('工具栏按钮：新建商铺（跳转至商铺上架页）。')

# 四、列表字段
doc.add_heading('四、列表字段', level=1)

col_data = [
    ['列名', '宽度', '说明'],
    ['商铺类型', '150px', '标签展示，如"餐饮""零售"等，蓝色标签'],
    ['商铺ID', '100px', '商铺唯一编码'],
    ['商铺头图', '80px', '缩略图展示，50×50px，点击可预览大图'],
    ['商铺名称', '150px', '文本展示'],
    ['商铺类目', '80px', '文本展示，如"餐饮""零售"'],
    ['权重', '60px', '数字展示，支持排序'],
    ['上架状态', '80px', '标签展示：已上架（绿色）/ 已下架（红色）'],
    ['操作', '260px', '包含4个操作按钮（见下文）'],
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
    ['编辑', '跳转至商铺上架页，修改商铺所有信息'],
    ['上架/下架', '动态切换按钮。点击后弹出确认提示，确认后立即改变商铺上架状态。下架后前端不再展示该商铺，上架后重新展示'],
    ['权重', '点击弹出"设置权重"弹窗（详见第六节），用于设置商铺排序权重'],
    ['优惠券', '点击弹出"关联优惠券"侧边抽屉（详见第七节），用于配置该商铺关联的优惠券'],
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

# 六、权重编辑弹窗
doc.add_heading('六、权重编辑弹窗', level=1)

doc.add_heading('6.1 弹窗概述', level=2)
doc.add_paragraph('弹窗标题为"设置权重 - [商铺名称]"，用于设置商铺的排序权重值。')

doc.add_heading('6.2 字段', level=2)
weight_f = [
    ['字段', '类型', '说明'],
    ['权重值', '数字输入框', '整数，最小值0，数值越大排序越靠前'],
]
t4 = doc.add_table(rows=len(weight_f), cols=3, style='Light Grid Accent 1')
t4.alignment = WD_TABLE_ALIGNMENT.CENTER
for i, rd in enumerate(weight_f):
    for j, ct in enumerate(rd):
        c = t4.cell(i, j)
        c.text = ct
        for p in c.paragraphs:
            for r in p.runs:
                r.font.size = Pt(10)
                if i == 0:
                    r.font.bold = True

doc.add_heading('6.3 操作', level=2)
doc.add_paragraph('弹窗提示"数值越大排序越靠前"。点击"保存"后更新该商铺的权重值并刷新列表。')

# 七、关联优惠券抽屉
doc.add_heading('七、关联优惠券配置抽屉', level=1)

doc.add_heading('7.1 抽屉概述', level=2)
doc.add_paragraph('抽屉标题为"关联优惠券 - [商铺名称]"，宽度520px，从右侧滑出。用于为该商铺配置关联的优惠券，支持添加多组优惠券配置。')

doc.add_heading('7.2 每组优惠券配置字段', level=2)
doc.add_paragraph('每组配置以卡片形式展示，包含以下字段：')

coupon_f = [
    ['字段名称', '类型', '必填', '说明'],
    ['选择优惠券批次', '下拉选择框（可搜索）', '是', '数据来源为优惠券列表，拉取该商户号下的优惠券批次'],
    ['优惠券图标', '图片上传（单张）', '否', '用于前端展示券入口图标（如小图）'],
    ['优惠券描述1', '文本输入框', '否', '营销展示文案，如"满减"、"5元券"'],
    ['优惠券描述2', '文本输入框', '否', '补充说明，如"满100元可用"'],
    ['跳转链接', '文本输入框', '否', '点击优惠券后跳转的目标URL（如领券页或活动页）'],
]
t5 = doc.add_table(rows=len(coupon_f), cols=4, style='Light Grid Accent 1')
t5.alignment = WD_TABLE_ALIGNMENT.CENTER
for i, rd in enumerate(coupon_f):
    for j, ct in enumerate(rd):
        c = t5.cell(i, j)
        c.text = ct
        for p in c.paragraphs:
            for r in p.runs:
                r.font.size = Pt(10)
                if i == 0:
                    r.font.bold = True

doc.add_heading('7.3 动态增删', level=2)
doc.add_paragraph('默认显示一组配置，点击底部"添加优惠券"按钮可动态增加一组配置。', style='List Bullet')
doc.add_paragraph('每组配置右上角有"删除"按钮，可删除该组配置（至少保留一组）。', style='List Bullet')
doc.add_paragraph('点击"保存"按钮保存所有优惠券配置，点击"取消"关闭抽屉不保存。', style='List Bullet')

doc.add_heading('7.4 前端展示', level=2)
doc.add_paragraph('保存后，该商铺在机场商业首页或店铺列表中会展示这些优惠券入口，包括图标、描述文案和跳转链接。')

doc.save('/Users/yangziyi/Desktop/商铺列表页需求文档.docx')
print('OK')
