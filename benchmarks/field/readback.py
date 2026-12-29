"""Read reports via independent parsers and compare each cell."""
import json,sys
from pathlib import Path
import docx,openpyxl,pypdf
d=Path(sys.argv[1])
def cells(row):
    return ['' if val is None else str(val) for val in row]
expected=[cells(row) for row in json.loads((d/'table.json').read_text())]
sheet=openpyxl.load_workbook(d/'stations.xlsx',data_only=True)
word=docx.Document(d/'stations.docx')
pdf=pypdf.PdfReader(d/'stations.pdf',strict=True)
assert [cells(row) for row in sheet.active.values]==expected
assert [[c.text for c in row.cells] for row in word.tables[0].rows]==expected
text='\n'.join(page.extract_text() for page in pdf.pages)
lines=[[part.strip() for part in line.split('|')] for line in text.splitlines() if '|' in line]
assert lines==expected,(lines[:3],expected[:3])
print(len(expected),'rows including header and totals verified in all formats',expected[-1])
print('Reader versions:',openpyxl.__version__,docx.__version__,pypdf.__version__)
