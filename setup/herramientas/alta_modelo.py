#!/usr/bin/env python3
"""Añade una plantilla PDF editable al catálogo JACRC, sin cambiar la app.
Requiere PyMuPDF (pip install pymupdf).
Ejecutar desde el repositorio. Revisa y publica juntos el catálogo y el PDF.
No publica archivos por sí solo ni distribuye plantillas sin autorización.
"""
import argparse, hashlib, json, re, shutil
from pathlib import Path
from urllib.parse import urlparse
import fitz
def slug(s):
    v=re.sub(r'[^a-z0-9_-]+','-',s.lower()).strip('-')
    if not v:raise ValueError('Marca/modelo no válidos')
    return v
def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--marca',required=True);p.add_argument('--modelo',required=True);p.add_argument('--anio',required=True)
    p.add_argument('--pdf',type=Path,required=True);p.add_argument('--origen',required=True)
    p.add_argument('--presets',type=Path,help='JSON de reglajes ya comprobados: lista con id, label, surface y values (IDs PDF.js)')
    p.add_argument('--biblioteca',type=Path,default=Path('setup/biblioteca'));p.add_argument('--reemplazar',action='store_true')
    a=p.parse_args()
    if not re.fullmatch(r'20\d\d',a.anio):p.error('Año inválido')
    if urlparse(a.origen).scheme!='https' or not urlparse(a.origen).netloc:p.error('Indica la URL HTTPS de origen')
    brand=a.marca.strip().upper();model=a.modelo.strip().upper()
    if not brand or not model or ':' in brand+model:p.error('Marca y modelo no válidos')
    key=':'.join([brand,model,a.anio])
    data=a.pdf.read_bytes()
    with fitz.open(stream=data,filetype='pdf') as doc:
        if len(doc)!=1:p.error('Esta versión admite solamente PDF de una página')
        page=doc[0];widgets={str(w.xref)+'R':w.field_type for w in page.widgets() if w.field_type in (fitz.PDF_WIDGET_TYPE_TEXT,fitz.PDF_WIDGET_TYPE_CHECKBOX,fitz.PDF_WIDGET_TYPE_RADIOBUTTON)}
    if not widgets:p.error('No hay campos editables; requiere un adaptador específico de la marca')
    presets=json.loads(a.presets.read_text()) if a.presets else []
    if not isinstance(presets,list):p.error('Los presets deben ser una lista')
    for pr in presets:
        if not isinstance(pr,dict) or not all(isinstance(pr.get(k),str) for k in ('id','label','surface')) or not isinstance(pr.get('values'),dict):p.error('Formato de preset inválido')
        for field,value in pr['values'].items():
            if field not in widgets:p.error('Campo desconocido: '+field)
            if isinstance(value,bool) and widgets[field] not in (fitz.PDF_WIDGET_TYPE_CHECKBOX,fitz.PDF_WIDGET_TYPE_RADIOBUTTON):p.error('Campo gráfico incompatible: '+field)
            if isinstance(value,str) and widgets[field]!=fitz.PDF_WIDGET_TYPE_TEXT:p.error('Campo de texto incompatible: '+field)
            if not isinstance(value,(bool,str)):p.error('Valor incompatible: '+field)
    catalog_file=a.biblioteca/'catalogo.json'
    catalog=json.loads(catalog_file.read_text(encoding='utf-8')) if catalog_file.exists() else {}
    if key in catalog and not a.reemplazar:p.error('Ya existe este modelo; no se sobrescribe sin --reemplazar')
    digest=hashlib.sha256(data).hexdigest()
    filename=slug(model)+'_'+a.anio+'_'+digest[:12]+'.pdf'
    target=a.biblioteca/slug(brand)/filename
    target.parent.mkdir(parents=True,exist_ok=True)
    target.write_bytes(data)
    catalog[key]={'brand':brand,'model':model,'year':a.anio,'filename':filename,'url':a.origen,'path':'biblioteca/'+slug(brand)+'/'+filename,'sha256':digest,'presets':presets}
    tmp=catalog_file.with_suffix('.tmp')
    tmp.write_text(json.dumps(catalog,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    tmp.replace(catalog_file)
    print(f'{key}: {len(widgets)} campos, {len(presets)} reglajes. Archivo preparado: {target}')
    print('Publica juntos el PDF y catalogo.json. Los coches y setups de los usuarios no se modifican.')
if __name__=='__main__':main()
