"""Genera en Excel (amb fórmules) les plantilles de pressupost, factura i albarà.
Ús (des de PARTEPRO/landing): python scripts/plantilla/generar_excel_documents.py
El parte de treball el fa generar_excel.py.
"""
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.page import PageMargins

DESCARREGUES = Path(__file__).resolve().parents[2] / "public" / "descargas"
BLAU = "1E3A6E"
GRIS = "6B7A93"
LINIA = Side(style="thin", color="C9D2DF")
GRUIXUDA = Side(style="medium", color=BLAU)
EUR = '#,##0.00 "€";-#,##0.00 "€";""'
NUM = '#,##0.##;-#,##0.##;""'
PCT = '0" %"'


class Full:
    def __init__(self, titol, amplades):
        self.wb = Workbook()
        self.ws = self.wb.active
        self.ws.title = titol
        self.ws.sheet_view.showGridLines = False
        for col, amplada in zip("ABCDEF", amplades):
            self.ws.column_dimensions[col].width = amplada

    def etiqueta(self, cel, text):
        self.ws[cel] = text
        self.ws[cel].font = Font(size=9, color=GRIS)

    def linia(self, rang, fusiona=True):
        if fusiona and ":" in rang:
            self.ws.merge_cells(rang)
        for fila in self.ws[rang]:
            for c in fila:
                c.border = Border(bottom=LINIA)

    def seccio(self, fila, text, col=1):
        c = self.ws.cell(row=fila, column=col, value=text.upper())
        c.font = Font(size=9, bold=True, color=BLAU)

    def capcalera_taula(self, fila, textos):
        for col, text in enumerate(textos, start=1):
            c = self.ws.cell(row=fila, column=col, value=text)
            c.font = Font(size=10, bold=True, color="FFFFFF")
            c.fill = PatternFill("solid", fgColor=BLAU)
            c.alignment = Alignment(horizontal="right" if col >= 4 else "left", vertical="center")
        self.ws.row_dimensions[fila].height = 20

    def cap(self, titol, sub, camps):
        ws = self.ws
        ws["A1"] = titol
        ws["A1"].font = Font(size=20, bold=True, color=BLAU)
        ws.row_dimensions[1].height = 30
        ws["A2"] = sub
        ws["A2"].font = Font(size=10, color=GRIS, italic=True)
        ws.merge_cells("A2:C2")
        self.linia("A3:C3")
        for i, text in enumerate(camps):
            self.etiqueta(f"D{1 + i}", text)
            self.linia(f"E{1 + i}:F{1 + i}")

    def total(self, fila, text, formula=None, gran=False):
        ws = self.ws
        ws[f"D{fila}"] = text
        ws[f"D{fila}"].font = Font(size=12 if gran else 10, bold=gran, color=BLAU if gran else "4A5A75")
        if formula:
            ws[f"F{fila}"] = formula
        ws[f"F{fila}"].number_format = EUR
        ws[f"F{fila}"].alignment = Alignment(horizontal="right")
        for col in "DEF":
            ws[f"{col}{fila}"].border = Border(bottom=GRUIXUDA if gran else LINIA)
        if gran:
            ws[f"F{fila}"].font = Font(size=12, bold=True, color=BLAU)

    def peu(self, fila, text, url):
        self.ws[f"A{fila}"] = text
        self.ws[f"A{fila}"].font = Font(size=8, color=GRIS)
        self.ws[f"A{fila}"].hyperlink = url

    def desa(self, nom, darrera_fila, titol_doc):
        ws = self.ws
        ws.print_area = f"A1:F{darrera_fila}"
        ws.page_setup.paperSize = ws.PAPERSIZE_A4
        ws.page_setup.orientation = "portrait"
        ws.page_setup.fitToWidth = 1
        ws.page_setup.fitToHeight = 1
        ws.sheet_properties.pageSetUpPr.fitToPage = True
        ws.page_margins = PageMargins(left=0.5, right=0.5, top=0.5, bottom=0.5)
        self.wb.properties.title = titol_doc
        self.wb.properties.creator = "PartePro"
        DESCARREGUES.mkdir(parents=True, exist_ok=True)
        self.wb.save(DESCARREGUES / nom)
        print("Fet:", nom)


def files_import(f, files, col_q="D", col_p="E"):
    for r in files:
        f.ws[f"{col_q}{r}"].number_format = NUM
        f.ws[f"{col_p}{r}"].number_format = EUR
        f.ws[f"F{r}"] = f'=IF({col_p}{r}="","",{col_q}{r}*{col_p}{r})'
        f.ws[f"F{r}"].number_format = EUR
        f.ws[f"F{r}"].alignment = Alignment(horizontal="right")


def pressupost():
    f = Full("Presupuesto", [24, 20, 10, 10, 12, 14])
    f.cap("PRESUPUESTO", "Tu nombre o empresa · NIF · Teléfono · Dirección · Correo", ["N.º presupuesto", "Fecha", "Válido hasta"])
    f.seccio(5, "Cliente")
    f.ws["D5"] = "OBRA"
    f.ws["D5"].font = Font(size=9, bold=True, color=BLAU)
    for i, (a, b) in enumerate([("Nombre", "Dirección"), ("NIF / DNI", "Población"), ("Teléfono", "Plazo previsto")]):
        r = 6 + i
        f.etiqueta(f"A{r}", a)
        f.linia(f"B{r}:C{r}")
        f.etiqueta(f"D{r}", b)
        f.linia(f"E{r}:F{r}")
    f.seccio(10, "Descripción de los trabajos")
    for r in range(11, 14):
        f.linia(f"A{r}:F{r}")
    f.seccio(15, "Partidas")
    f.capcalera_taula(16, ["Concepto", "", "Unidad", "Cantidad", "Precio", "Importe"])
    f.ws.merge_cells("A16:B16")
    files = range(17, 29)
    for r in files:
        f.ws.merge_cells(f"A{r}:B{r}")
        f.linia(f"A{r}:F{r}", fusiona=False)
    files_import(f, files)
    f.total(30, "Base imponible", f"=SUM(F{files.start}:F{files.stop - 1})")
    f.total(31, "IVA", "=F30*E31/100")
    f.ws["E31"] = 21
    f.ws["E31"].number_format = PCT
    f.total(32, "TOTAL", "=F30+F31", gran=True)
    f.seccio(30, "Condiciones")
    for r, text in [(31, "Forma de pago"), (32, "Anticipo"), (33, "Garantía")]:
        f.etiqueta(f"A{r}", text)
        f.linia(f"B{r}:C{r}")
    f.ws["A35"] = "Los trabajos no incluidos en este presupuesto se presupuestarán aparte antes de hacerlos."
    f.ws["A35"].font = Font(size=8, color=GRIS, italic=True)
    f.etiqueta("A37", "Acepto (firma cliente)")
    f.linia("B37:C37")
    f.etiqueta("A38", "Nombre y fecha")
    f.linia("B38:C38")
    f.etiqueta("D37", "Firma empresa")
    f.linia("E37:F37")
    f.peu(40, "Plantilla gratuita de PartePro. Presupuestos y facturas en el móvil: partepro.com", "https://partepro.com/plantilla-presupuesto/")
    f.desa("plantilla-presupuesto-partepro.xlsx", 40, "Plantilla de presupuesto")


def factura():
    f = Full("Factura", [24, 20, 10, 10, 12, 14])
    f.cap("FACTURA", "Emisor: nombre y apellidos · NIF · Dirección completa", ["N.º factura (serie)", "Fecha expedición", "Fecha del trabajo"])
    f.seccio(5, "Cliente")
    for i, (a, b) in enumerate([("Nombre o razón social", "Dirección"), ("NIF", "CP y población")]):
        r = 6 + i
        f.etiqueta(f"A{r}", a)
        f.linia(f"B{r}:C{r}")
        f.etiqueta(f"D{r}", b)
        f.linia(f"E{r}:F{r}")
    f.seccio(9, "Detalle")
    f.capcalera_taula(10, ["Concepto", "", "", "Cantidad", "Precio", "Importe"])
    f.ws.merge_cells("A10:C10")
    files = range(11, 27)
    for r in files:
        f.ws.merge_cells(f"A{r}:C{r}")
        f.linia(f"A{r}:F{r}", fusiona=False)
    files_import(f, files)
    f.total(28, "Base imponible", f"=SUM(F{files.start}:F{files.stop - 1})")
    f.total(29, "IVA", "=F28*E29/100")
    f.ws["E29"] = 21
    f.ws["E29"].number_format = PCT
    f.total(30, "Retención IRPF", "=-F28*E30/100")
    f.ws["E30"] = 0
    f.ws["E30"].number_format = PCT
    f.total(31, "TOTAL", "=F28+F29+F30", gran=True)
    for c in ("E29", "E30"):
        f.ws[c].font = Font(size=10, bold=True, color=BLAU)
    f.seccio(28, "Pago")
    for r, text in [(29, "Forma de pago"), (30, "IBAN"), (31, "Vencimiento")]:
        f.etiqueta(f"A{r}", text)
        f.linia(f"B{r}:C{r}")
    f.ws["A33"] = "Retención: pon 15 % (o 7 % los primeros años) si eres profesional y facturas a una empresa o a otro autónomo. Si la operación está exenta de IVA, indica el artículo de la ley."
    f.ws["A33"].font = Font(size=8, color=GRIS, italic=True)
    f.ws["A33"].alignment = Alignment(wrap_text=True, vertical="top")
    f.ws.merge_cells("A33:F34")
    f.ws.row_dimensions[33].height = 18
    f.peu(36, "Plantilla gratuita de PartePro. Facturas desde el parte firmado, en el móvil: partepro.com", "https://partepro.com/plantilla-factura-autonomo/")
    f.desa("plantilla-factura-autonomo-partepro.xlsx", 36, "Plantilla de factura para autónomos")


def albara():
    f = Full("Albarán", [14, 30, 10, 10, 12, 14])
    f.cap("ALBARÁN", "Tu nombre o empresa · NIF · Teléfono · Dirección", ["N.º albarán", "Fecha", "Pedido / obra"])
    f.seccio(5, "Cliente")
    f.ws["D5"] = "LUGAR DE ENTREGA"
    f.ws["D5"].font = Font(size=9, bold=True, color=BLAU)
    for i, (a, b) in enumerate([("Nombre", "Dirección"), ("NIF / DNI", "Población"), ("Teléfono", "Transporte")]):
        r = 6 + i
        f.etiqueta(f"A{r}", a)
        f.linia(f"B{r}:C{r}")
        f.etiqueta(f"D{r}", b)
        f.linia(f"E{r}:F{r}")
    f.seccio(10, "Material entregado")
    f.capcalera_taula(11, ["Referencia", "Descripción", "", "Cantidad", "Precio", "Importe"])
    f.ws.merge_cells("B11:C11")
    files = range(12, 28)
    for r in files:
        f.ws.merge_cells(f"B{r}:C{r}")
        f.linia(f"A{r}:F{r}", fusiona=False)
    files_import(f, files)
    f.total(29, "Total sin IVA", f"=SUM(F{files.start}:F{files.stop - 1})")
    f.total(30, "N.º de bultos")
    f.ws["F30"].number_format = NUM
    f.seccio(29, "Observaciones")
    for r in (30, 31):
        f.linia(f"A{r}:C{r}")
    f.ws["A33"] = "Recibí conforme la mercancía indicada, en buen estado."
    f.ws["A33"].font = Font(size=8, color=GRIS, italic=True)
    f.etiqueta("A35", "Firma")
    f.linia("B35:C35")
    f.etiqueta("A36", "Nombre y DNI")
    f.linia("B36:C36")
    f.etiqueta("D35", "Entregado por")
    f.linia("E35:F35")
    f.etiqueta("D36", "Fecha y hora")
    f.linia("E36:F36")
    f.peu(38, "Plantilla gratuita de PartePro. Partes y albaranes firmados en el móvil: partepro.com", "https://partepro.com/modelo-albaran/")
    f.desa("modelo-albaran-partepro.xlsx", 38, "Modelo de albarán")


if __name__ == "__main__":
    pressupost()
    factura()
    albara()
