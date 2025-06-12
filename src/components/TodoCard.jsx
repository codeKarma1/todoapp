import { Link } from "react-router-dom";

const TodoCard = ({ todo }) => {
  return (
    <div className="p-4 border rounded shadow-sm hover:bg-gray-50 transition">
      <Link to={`/todos/${todo.id}`}>
        <h2 className="font-semibold">{todo.title}</h2>
        <p className={todo.completed ? "text-green-600" : "text-red-600"}>
          {todo.completed ? "Completed" : "Incomplete"}
        </p>
      </Link>
    </div>
  );
};

export default TodoCard;
