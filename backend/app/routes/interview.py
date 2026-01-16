router=__import__('fastapi').APIRouter()
@router.post('/start')
def s(role:str): return {'questions':['Q1','Q2']}