"""Genera la plantilla de parte de trabajo en Excel (amb fórmules que sumen soles).
Ús (des de PARTEPRO/landing): python scripts/plantilla/generar_excel.py
"""
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.page import PageMargins

SORTIDA = Path(__file__).resolve().parents[2] / "public" / "descargas" / "plantilla-parte-de-trabajo-partepro.xlsx"

BLAU = "1E3A6E"
GRIS = "6B7A93"
LINIA = Side(style="thin", color="C9D2DF")
GRUIXUDA = Side(style="medium", color=BLAU)
EUR = '#,##0.00 "€";-#,##0.00 "€";""'
NUM = '#,##0.##;-#,##0.##;""'

wb = Workbook()
ws = wb.active
ws.title = "Parte de trabajo"
ws.sheet_view.showGridLines = False

# Columnes: A data/concepte, B-C descripció, D hores/quantitat, E preu, F import
for col, amplada in zip("ABCDEF", [13, 24, 20, 10, 12, 14]):
    ws.column_dimensions[col].width = amplada


def etiqueta(cel, text):
    ws[cel] = text
    ws[cel].font = Font(size=9, color=GRIS)


def linia_sota(rang):
    for fila in ws[rang]:
        for c in fila:
            c.border = Border(bottom=LINIA)


def titol_seccio(fila, text):
    c = ws.cell(row=fila, column=1, value=text.upper())
    c.font = Font(size=9, bold=True, color=BLAU)


def capcalera(fila, textos, cols):
    for col, text in zip(cols, textos):
        c = ws.cell(row=fila, column=col, value=text)
        c.font = Font(size=10, bold=True, color="FFFFFF")
        c.fill = PatternFill("solid", fgColor=BLAU)
        c.alignment = Alignment(horizontal="right" if col >= 4 else "left", vertical="center")
    ws.row_dimensions[fila].height = 20


# ---- Capçalera
ws["A1"] = "PARTE DE TRABAJO"
ws["A1"].font = Font(size=20, bold=True, color=BLAU)
ws.row_dimensions[1].height = 30
ws["A2"] = "Tu nombre o empresa · NIF · Teléfono · Dirección"
ws["A2"].font = Font(size=10, color=GRIS, italic=True)
ws.merge_cells("A2:C2")
etiqueta("D1", "N.º parte")
etiqueta("D2", "Fecha")
etiqueta("D3", "Técnico")
for c in ("E1:F1", "E2:F2", "E3:F3"):
    ws.merge_cells(c)
    linia_sota(c)

# ---- Client i lloc
titol_seccio(5, "Cliente")
ws["D5"] = "LUGAR DEL TRABAJO"
ws["D5"].font = Font(size=9, bold=True, color=BLAU)
for i, (a, b) in enumerate([("Nombre", "Dirección"), ("NIF / DNI", "Población"), ("Teléfono", "Aviso / pedido")]):
    f = 6 + i
    etiqueta(f"A{f}", a)
    ws.merge_cells(f"B{f}:C{f}")
    linia_sota(f"B{f}:C{f}")
    etiqueta(f"D{f}", b)
    ws.merge_cells(f"E{f}:F{f}")
    linia_sota(f"E{f}:F{f}")

# ---- Treball fet
titol_seccio(10, "Trabajo realizado")
for f in range(11, 14):
    ws.merge_cells(f"A{f}:F{f}")
    linia_sota(f"A{f}:F{f}")
    ws.row_dimensions[f].height = 18

# ---- Mà d'obra
titol_seccio(15, "Mano de obra")
capcalera(16, ["Fecha", "Descripción", "", "Horas", "€ / hora", "Importe"], [1, 2, 3, 4, 5, 6])
ws.merge_cells("B16:C16")
MO = range(17, 21)
for f in MO:
    ws.merge_cells(f"B{f}:C{f}")
    ws[f"A{f}"].number_format = "dd/mm/yyyy"
    ws[f"D{f}"].number_format = NUM
    ws[f"E{f}"].number_format = EUR
    ws[f"F{f}"] = f"=D{f}*E{f}"
    ws[f"F{f}"].number_format = EUR
    linia_sota(f"A{f}:F{f}")

# ---- Material
titol_seccio(22, "Material")
capcalera(23, ["Concepto", "", "", "Cantidad", "Precio", "Importe"], [1, 2, 3, 4, 5, 6])
ws.merge_cells("A23:C23")
MAT = range(24, 31)
for f in MAT:
    ws.merge_cells(f"A{f}:C{f}")
    ws[f"D{f}"].number_format = NUM
    ws[f"E{f}"].number_format = EUR
    ws[f"F{f}"] = f"=D{f}*E{f}"
    ws[f"F{f}"].number_format = EUR
    linia_sota(f"A{f}:F{f}")

# ---- Totals
titol_seccio(32, "Observaciones")
for f in range(33, 37):
    ws.merge_cells(f"A{f}:C{f}")
    linia_sota(f"A{f}:C{f}")

totals = [
    (33, "Mano de obra", f"=SUM(F{MO.start}:F{MO.stop - 1})"),
    (34, "Material", f"=SUM(F{MAT.start}:F{MAT.stop - 1})"),
    (35, "Desplazamiento", None),
    (36, "Base imponible", "=F33+F34+F35"),
    (37, "IVA", "=F36*E37/100"),
    (38, "TOTAL", "=F36+F37"),
]
for f, text, formula in totals:
    ws[f"D{f}"] = text
    ws[f"D{f}"].font = Font(size=10, color="4A5A75")
    if formula:
        ws[f"F{f}"] = formula
    ws[f"F{f}"].number_format = EUR
    for col in "DEF":
        ws[f"{col}{f}"].border = Border(bottom=LINIA)
ws["E37"] = 21
ws["E37"].number_format = '0" %"'
ws["E37"].font = Font(size=10, color=BLAU, bold=True)
ws["E35"].value = None
ws["F35"].fill = PatternFill("solid", fgColor="F2F5F9")
for col in "DEF":
    ws[f"{col}38"].font = Font(size=12, bold=True, color=BLAU)
    ws[f"{col}38"].border = Border(bottom=GRUIXUDA)

# ---- Firmes
ws["A40"] = "El cliente está conforme con el trabajo realizado y con el material indicado."
ws["A40"].font = Font(size=8, color=GRIS, italic=True)
for f in range(41, 44):
    ws.row_dimensions[f].height = 16
etiqueta("A44", "Firma cliente")
ws.merge_cells("B44:C44")
linia_sota("B44:C44")
etiqueta("A45", "Nombre y DNI")
ws.merge_cells("B45:C45")
linia_sota("B45:C45")
etiqueta("D44", "Firma técnico")
ws.merge_cells("E44:F44")
linia_sota("E44:F44")
etiqueta("D45", "Hora fin")
ws.merge_cells("E45:F45")
linia_sota("E45:F45")

# ---- Peu
ws["A47"] = "Plantilla gratuita de PartePro. Hazlo en el móvil, con la firma del cliente y la factura en un clic: partepro.com"
ws["A47"].font = Font(size=8, color=GRIS)
ws["A47"].hyperlink = "https://partepro.com/app-partes-de-trabajo/"

# Els imports que es calculen sols, alineats a la dreta
for f in list(MO) + list(MAT) + [33, 34, 36, 37, 38]:
    ws[f"F{f}"].alignment = Alignment(horizontal="right")

# ---- Impressió: A4 vertical, una pàgina d'ample
ws.print_area = "A1:F47"
ws.page_setup.paperSize = ws.PAPERSIZE_A4
ws.page_setup.orientation = "portrait"
ws.page_setup.fitToWidth = 1
ws.page_setup.fitToHeight = 1
ws.sheet_properties.pageSetUpPr.fitToPage = True
ws.page_margins = PageMargins(left=0.5, right=0.5, top=0.5, bottom=0.5)

wb.properties.title = "Plantilla de parte de trabajo"
wb.properties.creator = "PartePro"
SORTIDA.parent.mkdir(parents=True, exist_ok=True)
wb.save(SORTIDA)
print("Fet:", SORTIDA)
