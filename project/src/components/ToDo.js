import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import EditOutlinedIcon from '@mui/icons-material/UpdateOutlined';
import CheckIcon from '@mui/icons-material/Check';
import { useToast } from '../contexts/ToastContext';
import { useDispatch } from '../contexts/ToDoContext';

export default function ToDo({todo, showDelete, showUpdate}) {
    const {openHideToast} = useToast();
    const dispatch = useDispatch()
    
    // Check
    function handleCheckButton() {
        dispatch({type: 'check', payload: todo})
        openHideToast('تم تعديل المهمة')
    }

    // Delete
    const handleDeleteButton = _ => {
        showDelete(todo)
    }

    // Update
    const handleUpdateButton = _ => {
        showUpdate(todo)
    }

    return (
        <>
            <div className='todoDiv' style={{backgroundColor: 'purple', color: 'white', padding: '10px',
                display: 'flex', width: '100%', justifyContent: 'space-between', 
                alignItems: 'center', borderRadius: '5px', marginTop: '20px'
            }}>
                <div>
                    <h2 style={{textDecoration: todo.completed ? 'line-through' : 'none'}}>{todo.title}</h2>
                    <h3>{todo.details}</h3>
                </div>
                <Stack direction="row" sx={{gap: '10px'}} >
                    <Button className='iconButton' 
                    sx={{backgroundColor: todo.completed ? '#4caf50' : '#fff', 
                        border: todo.completed ? '2px solid #fff' : '2px solid #4caf50', 
                        borderRadius: '50%', minWidth: 0, height: '40px', width: '40px', 
                        padding: 0, margin: '0 !important'}} variant='outlined' onClick={handleCheckButton}>
                            <CheckIcon sx={{color: todo.completed ? '#fff' : '#4caf50'}}/>
                    </Button>
                    <Button className='iconButton' sx={{backgroundColor: '#fff', border: '2px solid #0d47a1', 
                        borderRadius: '50%', minWidth: 0, height: '40px', width: '40px', 
                        padding: 0, margin: '0 !important'}} variant='outlined' onClick={handleUpdateButton}>
                            <EditOutlinedIcon sx={{color: '#0d47a1'}}/>
                    </Button>
                    <Button className='iconButton' sx={{backgroundColor: '#fff', border: '2px solid red', 
                        borderRadius: '50%', minWidth: 0, height: '40px', width: '40px', 
                        padding: 0, margin: '0 !important'}} variant='outlined' onClick={handleDeleteButton}>
                            <DeleteOutlineIcon sx={{color: 'red'}} />
                    </Button>
                </Stack>            
            </div>
        </>
    )
}
