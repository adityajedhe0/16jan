router=__import__('fastapi').APIRouter()
@router.post('/start')
def s(): return {'session_id':1}
@router.post('/chat')
def c(session_id:int,message:str): return {'reply':'Keep going'}