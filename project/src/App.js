import './App.css';
import ToDoList from './components/ToDoList';
import Container from '@mui/material/Container';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import ToastProvider from './contexts/ToastContext';
import TodosProvider from './contexts/ToDoContext';
import ToDosProvider from './contexts/TodosContext';

const theme = createTheme({
  typography: {
    fontFamily: ['Alexandria'],
  },

  palette: {
    primary: {
      main: '#d51c44ff'
    },
  }
})

function App() {
  return (
    <ThemeProvider theme={theme}>
      <ToDosProvider>
        <TodosProvider>
          <ToastProvider>
            <div className="App" style={{
              display: 'flex', justifyContent: 'center', alignItems: 'center',
              flexDirection: 'column', height: '100vh', padding: '10px'}}>
              <Container maxWidth='sm' sx={{ 
                display: 'flex', justifyContent: 'center', alignItems: 'center', 
                flexDirection: 'column', backgroundColor: '#fff', padding: '10px !important', borderRadius: '5px',}}>
                <ToDoList />
              </Container>
            </div>
          </ToastProvider>
        </TodosProvider>
      </ToDosProvider>
    </ThemeProvider>
  );
}

export default App;
