import React from 'react';
import { Todo } from '../App';

interface Props {
  todos: Todo[];
  settodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}

const Todolist = ({ todos, settodos }: Props) => {

  const deleteTodo = (id: number) => {
    settodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="todolist">
      {todos.map((el) => (
        <div className="todo" key={el.id}>
          <h3>{el.todo}</h3>

          <button
            className="trash"
            onClick={() => deleteTodo(el.id)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="22"
              height="22"
            >
              <path
                fill="currentColor"
                d="M6 7h12l-1 14H7L6 7zm3-3h6l1 2H8l1-2z"
              />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
};

export default Todolist;