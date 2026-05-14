import React, { useState } from 'react';
import './App.css';
import InputField from './components/InputField';
import Todolist from './components/Todolist';

export interface Todo {
  id: number;
  todo: string;
}

const App: React.FC = () => {
  const [todo, setTodo] = useState<string>('');
  const [todos, setTodos] = useState<Todo[]>([]);

  return (
    <div className="App">
      <div className="container">
        <h1 className="title">ToDo App</h1>

        <InputField
          todo={todo}
           settodo={setTodo}
          todos={todos}
          settodos={setTodos}
        />

        <Todolist todos={todos} settodos={setTodos} />
      </div>
    </div>
  );
};

export default App;