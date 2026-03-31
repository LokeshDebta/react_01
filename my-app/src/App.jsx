import Button from "./components/Button";
import Toggle from "./components/Toggle";
import TextMirror from "./components/TextMirror";
import HoverBox from "./components/HoverBox";
import TrafficLight from "./components/TrafficLight";
import TodoList from "./components/TodoList";

function App() {
  return (
    <>
      <Button label="Save" color="blue" />

      <Toggle />

      <TextMirror />

      <HoverBox />

      <TrafficLight color="red" />
      <TrafficLight color="yellow" />
      <TrafficLight color="green" />
      <TrafficLight color="black" />

      <TodoList />
    </>
  );
}

export default App;