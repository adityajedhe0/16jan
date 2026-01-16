router=__import__('fastapi').APIRouter()
@router.get('/summary')
def s(): return {'dashboard':'ok'}