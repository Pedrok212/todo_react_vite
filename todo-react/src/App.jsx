import { useState } from 'react';
import './App.css';
import Todo from './components/Todo.jsx';
import TodoForm from './components/TodoForm.jsx';
import Search from './components/Search.jsx';
import Filter from './components/Filter.jsx';  // **Certifique-se de que esse arquivo existe**

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Criar funcionalidade x no sistema", category: "Trabalho", isCompleted: false },
    { id: 2, text: "Ir para a academia", category: "Pessoal", isCompleted: false },
    { id: 3, text: "Estudar lógica", category: "Estudos", isCompleted: false },
  ]);

  const addTodo = (text, category) => {
    const newTodo = {
      id: Math.floor(Math.random() * 10000),
      text,
      category,
      isCompleted: false,
    };
    setTodos([...todos, newTodo]);
  };

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const removeTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const completeTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  };

  return (  
    <div className="app"> 
   
    
      
      <h1>Lista de Tarefas</h1>
      <Search search={search} setSearch={setSearch} />
      <Filter filter={filter} setFilter={setFilter} />
      <div className="todo-list">
        {todos
          .filter((todo) => {
            if (filter === "All") return true;
            if (filter === "Completed") return todo.isCompleted;
            return !todo.isCompleted;
          })
          .filter((todo) =>
            todo.text.toLowerCase().includes(search.toLowerCase())
          )
          .map((todo) => (
            <Todo 
              key={todo.id} 
              todo={todo} 
              removeTodo={removeTodo} 
              completeTodo={completeTodo} 
            />
          ))}
      </div>
      <TodoForm addTodo={addTodo} />
    </div>
  );
}

export default App;
