import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchTodo } from "../types/todo";
import { Todo } from "../types/todo";

const TodoDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const {
    data: todo,
    isLoading,
    isError,
  } = useQuery<Todo>({
    queryKey: ["todo", id],
    queryFn: () => fetchTodo(id),
  });

  if (isLoading) return <p className="p-4">Loading...</p>;
  if (isError || !todo) return <p className="p-4">Error loading todo.</p>;

  return (
    <main className="p-4 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">{todo.title}</h1>
      <p>Status: {todo.completed ? "Completed ✅" : "Incomplete ❌"}</p>
      <button
        onClick={() => navigate(-1)}
        className="mt-4 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
      >
        Back
      </button>
    </main>
  );
};

export default TodoDetail;
