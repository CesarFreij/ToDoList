import { createContext, useContext, useState } from "react";

export const ToDosContext = createContext([]);

export default function ToDosProvider({children}) {
    const [todos, setTodos] = useState([])
    return (
        <ToDosContext.Provider value={{todos, setTodos}}>
            {children}
        </ToDosContext.Provider>
    )
}

export const useToDos = _ => {
    return useContext(ToDosContext);
}