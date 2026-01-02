import { createContext, useContext } from "react";
import TodosReducer from "../reducers/TodosReducer";
import { useReducer } from "react";

export const ToDoContext = createContext([]);
export const DispatchContext = createContext(null);

export default function TodosProvider({children}) {
    const [todos, dispatch] = useReducer(TodosReducer, []);
    return (
        <ToDoContext.Provider value={todos}>
            <DispatchContext.Provider value={dispatch}>
                {children}
            </DispatchContext.Provider>
        </ToDoContext.Provider>
    )
}

export const useTodos = _ => {
    return useContext(ToDoContext);
}

export const useDispatch = _ => {
    return useContext(DispatchContext);
}