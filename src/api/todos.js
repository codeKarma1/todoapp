import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/todos";

export const fetchTodos = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const fetchTodo = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};
