import "./App.css";
import { type Task } from "./types/task";
import { TaskList } from "./components/TaskList";
import { TaskForm } from "./components/TaskForm";
import { UserList } from "./components/UserList";
import { useFetch } from "./hooks/useFetch";

type GreetingProps = {
  name: string;
};

function Greeting(props: GreetingProps) {
  return (
    <div>
      <h1>Bonjour {props.name} !</h1>
    </div>
  );
}

function App() {
  const { data, loadingState } = useFetch<Task[]>({
    url: "https://jsonplaceholder.typicode.com/todos?_limit=5",
    initialValue: [],
  });

  function handleTaskDelete(taskIdToDelete: string) {}

  function handleTaskToggle(taskIdToToggle: string) {}

  function handleClear() {}

  function handleCreateTask(taskTitle: string) {}

  if (loadingState === "idle") {
    return null;
  }

  if (loadingState === "loading") {
    return "Loading...";
  }

  if (loadingState === "error") {
    return "❌ Erreur lors du chargement des tâches, veuillez réessayer";
  }

  return (
    <div>
      <Greeting name="George" />
      <p>Vous avez {data.length} tâches !</p>
      <TaskForm onTaskCreated={handleCreateTask} />
      <TaskList
        tasks={data}
        onTaskDelete={handleTaskDelete}
        onTaskToggle={handleTaskToggle}
      />
      <button onClick={handleClear}>Tout supprimer</button>
      <UserList />
    </div>
  );
}

export default App;
