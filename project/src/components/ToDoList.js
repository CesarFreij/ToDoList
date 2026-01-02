import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import Box from '@mui/material/Box';
import ToDo from './ToDo';
import TextField from '@mui/material/TextField';
import { useState, useMemo, useEffect } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { useToast } from '../contexts/ToastContext';
import { useDispatch, useTodos } from '../contexts/ToDoContext';


export default function ToDoList() {
    const {openHideToast} = useToast();
    const [textFieldValue, setTextFieldValue] = useState('');
    const [activeButton, setActiveButton] = useState('all')
    const [openDelete, setOpenDelete] = useState(false);
    const [dialogTodo, setDialogTodo] = useState({});
    const [openUpdate, setOpenUpdate] = useState(false);
    const todos = useTodos();
    const dispatch = useDispatch();

    useEffect( _ => {
        dispatch({type: 'get'})
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const filteredTodos = useMemo( _ => {
        return todos.filter(todo => {
            if (activeButton === 'done') return todo.completed;
            if (activeButton === 'not_done') return !todo.completed;
            return true;
        });
    }, [todos, activeButton])

    function handleClickButton() {
        dispatch({type: 'add', payload: {newTitle: textFieldValue}})
        setTextFieldValue('');
        openHideToast("تمت الإضافة بنجاح");
    }

    function handleKeyDown(e) {
        if (e.key === 'Enter') handleClickButton();
    }

    // Delete
    function handleDeleteButton(todo) {
        setDialogTodo(todo);
        handleDeleteOpen();
    } 
    function handleDeleteConfirm() {
        dispatch({type: 'delete', payload: {id: dialogTodo.id}})
        handleDeleteClose();
        openHideToast('تم الحذف بنجاح')
    } 
    const handleDeleteClose = _ => setOpenDelete(false);
    const handleDeleteOpen = _ => setOpenDelete(true); 


    // Update
    function handleUpdateButton(todo) {
        setDialogTodo(todo);
        handleUpdateOpen();
    }
    const handleSubmit = e => {
        e.preventDefault();
        dispatch({type: 'update', payload: dialogTodo})
        handleUpdateClose();
        openHideToast('تم التعديل بنجاح');
    };
    const handleUpdateOpen = _ => setOpenUpdate(true);
    const handleUpdateClose = _ => setOpenUpdate(false);

    return (
        <>
        {/* Delete Dialog */}
            <Dialog
                open={openDelete}
                onClose={handleDeleteClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                disableEnforceFocus
                disableRestoreFocus
            >
                <DialogTitle id="alert-dialog-title">
                    {"هل أنت متأكد من رغبتك في حذف المهمة؟"}
                </DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        لا يمكنك التراجع عن الحذف في حال احتيار زر: (حذف)
                    </DialogContentText>
                    </DialogContent>
                    <DialogActions>
                    <Button color='info' onClick={handleDeleteClose}>إغلاق</Button>
                    <Button onClick={handleDeleteConfirm} color='error' autoFocus>
                        نعم، قم بالحذف
                    </Button>
                </DialogActions>
            </Dialog>
        {/* // === // End Delete Dialog // === */}

        {/* Update Dialog */}
            <Dialog open={openUpdate} onClose={handleUpdateClose} disableEnforceFocus disableRestoreFocus>
                <DialogTitle className='UpdateDialog'>تعديل المهمة</DialogTitle>
                <DialogContent>
                <form onSubmit={handleSubmit} id="subscription-form">
                    <TextField
                    autoFocus
                    margin="dense"
                    id="name"
                    label="العنوان"
                    fullWidth
                    variant="standard"
                    value={dialogTodo.title}
                    onChange={e => setDialogTodo({...dialogTodo, title: e.target.value})}
                    />
                </form>
                </DialogContent>
                <DialogContent>
                <form onSubmit={handleSubmit} id="subscription-form">
                    <TextField
                    autoFocus
                    margin="dense"
                    id="name"
                    label="التفاصيل"
                    fullWidth
                    variant="standard"
                    value={dialogTodo.details}
                    onChange={e => setDialogTodo({...dialogTodo, details: e.target.value})}
                    />
                </form>
                </DialogContent>
                <DialogActions>
                <Button onClick={handleUpdateClose}>إلغاء</Button>
                <Button type="submit" form="subscription-form">
                    تعديل
                </Button>
                </DialogActions>
            </Dialog>
        {/* === // End Update Dialog // === */}

        <div style={{width: '100%', maxHeight: '80vh', overflowY: 'auto'}}>
            <Box style={{width: '100%', borderBottom: '1px solid #ccc'}}>
                <h1 style={{fontSize: '60px', fontWeight: 'bold', width: 'fit-content', 
                    margin: '0 auto'}}>
                    مهامي
                </h1>
            </Box>
            <Box style={{margin: '20px 0 0', placeSelf: 'center'}}>
                <ButtonGroup color='default' sx={{color: 'grey',}} variant="text" aria-label="Basic button group">
                    <Button onClick={ _ => setActiveButton('all')} sx={{ 
                        backgroundColor: activeButton === 'all' ? 'rgba(220, 88, 88, .4)' : '#fff', 
                        color: activeButton === 'all' ? 'red': 'grey', fontSize: '20px', 
                        borderLeft: '1px solid rgba(0, 0, 0, 0.23)', borderRight: 'none'}}>الكل</Button>
                    <Button onClick={ _ => setActiveButton('done')} sx={{ 
                        backgroundColor: activeButton === 'done' ? 'rgba(220, 88, 88, .4)' : '#fff', 
                        color: activeButton === 'done' ? 'red': 'grey', fontSize: '20px', 
                        borderLeft: '1px solid rgba(0, 0, 0, 0.23)', borderRight: 'none'}}>منجز</Button>
                    <Button onClick={ _ => setActiveButton('not_done')} sx={{ 
                        backgroundColor: activeButton === 'not_done' ? 'rgba(220, 88, 88, .4)' : '#fff', 
                        color: activeButton === 'not_done' ? 'red': 'grey', fontSize: '20px' }}>غير منجز</Button>
                </ButtonGroup>
            </Box>
            <Box sx={{width: '100% '}}>
                {filteredTodos.map(todo => (
                    <ToDo key={todo.id} todo={todo} showDelete={handleDeleteButton} showUpdate={handleUpdateButton}/>))}
            </Box>
            <Box sx={{width: '100%', margin: '20px 0 10px', gap: '10px', display: 'flex',}}>
                <TextField value={textFieldValue} onChange={e => setTextFieldValue(e.target.value)} 
                sx={{width: '60%', fontSize: '20px'}} 
                id="outlined-basic" label="عنوان المهمة" variant="outlined" 
                onKeyDown={handleKeyDown}/>
                <Button variant='contained' onClick={handleClickButton} disabled={textFieldValue.trim() === ''}
                sx={{backgroundColor: '#d51c44ff', width: '40%', fontSize: '20px'}}>إضافة</Button>
            </Box>
        </div>
    </>
    )
}