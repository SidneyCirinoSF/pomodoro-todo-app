import { useEffect, useState } from "react";

type ToDoProps = {
  title: string;
  isDone: boolean;
  id: string;
};

function ToDos() {
  const [toDoList, setToDoList] = useState<ToDoProps[]>([]);
  const [title, setTitle] = useState("");

  const addToDo = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Nomeie sua tarefa!");
      return;
    }

    setToDoList([
      ...toDoList,
      { title: title, isDone: false, id: crypto.randomUUID() },
    ]);

    setTitle("");
  };

  const deleteToDo = (id: string) => {
    setToDoList(toDoList.filter((todo) => todo.id !== id));
  };

  const toggleToDo = (id: string) => {
    setToDoList(
      toDoList.map((todo) =>
        todo.id === id ? { ...todo, isDone: !todo.isDone } : todo,
      ),
    );
  };

  return (
    <div className="bg-gray-100 shadow-lg rounded-2xl p-8 w-80 space-y-6 h-130 flex flex-col">
      <h1 className="text-2xl font-semibold text-gray-800 text-center">
        Tarefas
      </h1>

      <form onSubmit={addToDo} className="flex gap-2">
        <input
          type="text"
          placeholder="Nova tarefa..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
        >
          +
        </button>
      </form>

      <ul className="space-y-3 flex-1 overflow-y-auto pr-2">
        {toDoList.length === 0 && (
          <p className="text-gray-400 text-center">Sem tarefas</p>
        )}

        {toDoList.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-lg hover:bg-gray-300"
          >
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={todo.isDone}
                onChange={() => toggleToDo(todo.id)}
                className="w-4 h-4"
              />

              <span
                className={
                  todo.isDone ? "line-through text-gray-400" : "text-gray-700"
                }
              >
                {todo.title}
              </span>
            </div>

            <button
              onClick={() => deleteToDo(todo.id)}
              className="text-red-500 hover:text-red-700 font-bold"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function timerDisplay(time: number) {
  const minutes = Math.floor(time / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (time % 60).toString().padStart(2, "0");

  return (
    <p>
      {minutes}:{seconds}
    </p>
  );
}

function Pomodoro() {
  const [minutes, setMinutes] = useState(25);
  const workTime = minutes * 60;
  const breakTime = workTime / 5;

  const [time, setTime] = useState(workTime);
  const [isRunning, setIsRunning] = useState(false);
  const [isBreakTime, setIsBreakTime] = useState(false);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setTime((time) => {
        if (time <= 1) {
          return 0;
        }

        return time - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  useEffect(() => {
    if (time === 0) {
      if (isBreakTime === false) {
        setIsBreakTime(true);
        setTime(breakTime);
        alert("Hora do descanso!");
      } else {
        setCycle(cycle + 1);
        setIsBreakTime(false);
        setTime(workTime);
        alert("Tempo esgotado, hora de voltar ao trabalho!");
      }
    }
  }, [time]);

  useEffect(() => {
    if (!isRunning) {
      setTime(minutes * 60);
    }
  }, [minutes]);

  return (
    <div className="p-8 w-100 text-center space-y-4">
      <h1 className="text-5xl font-semibold text-white">Pomodoro</h1>

      <div
        className={
          !isBreakTime
            ? "text-5xl font-bold text-green-500"
            : "text-5xl font-bold text-red-500"
        }
      >
        {timerDisplay(time)}
      </div>

      <div
        className={
          isRunning ? "hidden" : "flex items-center justify-center gap-2"
        }
      >
        <button
          onClick={() => setMinutes((m) => Math.max(1, m - 1))}
          className="w-6 h-6 flex items-center justify-center rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
        >
          -
        </button>

        <button
          onClick={() => setMinutes((m) => m + 1)}
          className="w-6 h-6 flex items-center justify-center rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
        >
          +
        </button>
      </div>

      <p className="text-gray-500">
        Ciclos concluídos: <span className="font-medium">{cycle}</span>
      </p>

      <div className="flex justify-center gap-3">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className={
            isRunning
              ? "px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
              : "px-4 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600 transition"
          }
        >
          {isRunning ? "Pause" : "Start"}
        </button>

        <button
          onClick={() => {
            setTime(workTime);
            setIsRunning(false);
            setIsBreakTime(false);
            setCycle(0);
          }}
          className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 gap-8">
        <Pomodoro />
        <ToDos />
      </div>
    </>
  );
}
