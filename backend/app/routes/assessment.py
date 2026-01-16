router=__import__('fastapi').APIRouter()
@router.post('/submit')
def s(d:dict): return {'score':4}