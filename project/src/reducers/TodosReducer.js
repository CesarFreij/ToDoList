import { v4 as uuidv4 } from 'uuid';

export default function TodosReducer(currentReducer, action) {
    switch(action.type) {
        case 'add': {
            const text = action.payload.newTitle;
            if (!text) return;
            const newTodo = { id: uuidv4(), title: text, details: '', completed: false};
            const T = [...currentReducer, newTodo]; 
            localStorage.setItem('todos', JSON.stringify(T))
            return T;
        };
        case 'delete': {
            const updatedTodos = currentReducer.filter(t => t.id !== action.payload.id)
            localStorage.setItem('todos', JSON.stringify(updatedTodos));
            return updatedTodos;
        }
        case 'update': {
        const updatedTodos = currentReducer.map(t => t.id === action.payload.id ? 
            {...t, title: action.payload.title, details: action.payload.details} : t);
        localStorage.setItem('todos', JSON.stringify(updatedTodos));
        return updatedTodos;
        }
        case 'get': {
            const raw = localStorage.getItem('todos');
            return raw ? JSON.parse(raw) : [];
        }
        case 'check': {
            const updatedTodos = currentReducer.map(t => t.id === action.payload.id ? 
                {...t, completed: !action.payload.completed} : t);
            localStorage.setItem('todos', JSON.stringify(updatedTodos));
            return updatedTodos;
        }
        default: {
            throw Error("Unknown Action " + action.type);
        }
    }
}