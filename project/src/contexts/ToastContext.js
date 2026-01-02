import { createContext, useContext, useState } from "react";
import MySnakeBar from '../components/MySnakeBar';

export const ToastContext = createContext({})

const ToastProvider = ({children}) => {
        const [open, setOpen] = useState(false);
        const [message, setMessage] = useState('');

        function openHideToast(message) {
            setMessage(message)
            setOpen(true)
            setTimeout(() => {
            setOpen(false)
            }, 2000);
        }
    
    return (
        <ToastContext.Provider value={{openHideToast}}>
            <MySnakeBar open={open} message={message}/>
            {children}
        </ToastContext.Provider>
    )
}

export const useToast = _ => {
    return useContext(ToastContext);
}

export default ToastProvider;