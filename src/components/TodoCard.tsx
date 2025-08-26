import { Todo } from "../types/todo";

interface TodoCardProps {
  todo: Todo;
}

const TodoCard = ({ todo }: TodoCardProps) => {
  return (
    <div className="border p-4 rounded">
      <h2 className="font-bold">{todo.title}</h2>
      <p>{todo.completed ? "✅ Completed" : "❌ Incomplete"}</p>
    </div>
  );
};

export default TodoCard;
