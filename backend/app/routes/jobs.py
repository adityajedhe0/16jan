router=__import__('fastapi').APIRouter()
@router.post('/search')
def s(d:dict): return [{'title':'Backend Dev'}]