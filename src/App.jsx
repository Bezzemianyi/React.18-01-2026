import "./App.css";
import ChangeColor from "./components/ChangeColor/ChangeColor";

import Counter from "./components/Counter/Counter";
import TodoList from "./components/TodoList/TodoList";

function App() {
  return (
    <div className="">
      <Counter />
      <ChangeColor />
      <TodoList />
    </div>
  );
}

export default App;
