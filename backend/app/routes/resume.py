router=__import__('fastapi').APIRouter()
@router.post('/analyze')
def a(d:dict): return {'saved':True}