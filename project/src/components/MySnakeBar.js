import * as React from 'react';
import Snackbar from '@mui/material/Snackbar';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';

export default function SimpleSnackbar({open, message}) {

    const action = (
        <React.Fragment>
        <IconButton
            size="small"
            aria-label="close"
            color="inherit"
        >
            <CloseIcon fontSize="small" />
        </IconButton>
        </React.Fragment>
    );

    let severity;

    if (message === 'تم الحذف بنجاح') {
    severity = 'error';
    } else if (message === 'تم التعديل بنجاح') {
    severity = 'info';
    } else {
    severity = 'success';
    }

    return (
        <div>
            <Stack sx={{ width: '100%' }} spacing={2}>
                <Snackbar
                    open={open}
                    autoHideDuration={6000}
                    message="Note archived"
                    action={action}
                >
                <Alert variant="filled" severity={severity}>
                    {message}
                </Alert>
                </Snackbar>
            </Stack>
        </div>
    );
}