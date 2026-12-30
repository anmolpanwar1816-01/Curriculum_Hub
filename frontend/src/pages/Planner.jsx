
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Planner() {
  const [task, setTask] = useState('');
  const [date, setDate] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = (e) => {
    e.preventDefault();

    if (!task.trim() || !date) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        name: task,
        date: date,
        completed: false
      }
    ]);

    setTask('');
    setDate('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((item) =>
      item.id === id
        ? { ...item, completed: !item.completed }
        : item
    ));
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 p-6 md:p-10">
        <h1 className="text-3xl font-bold text-blue-700">
          Academic Planner
        </h1>

        <p className="text-gray-600 mt-2 mb-8">
          Organise your study tasks and manage target dates.
        </p>

        <form
          onSubmit={addTask}
          className="bg-white p-6 rounded-xl shadow-md mb-8"
        >
          <h2 className="text-xl font-bold mb-4">
            Add a New Task
          </h2>

          <input
            type="text"
            placeholder="Enter your study task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="w-full border rounded-lg p-3 mb-4"
            required
          />

          <label className="block text-gray-700 mb-2">
            Target Date
          </label>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border rounded-lg p-3 mb-4"
            required
          />

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Add Task
          </button>
        </form>

        <section className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-bold text-blue-700 mb-4">
            My Study Tasks
          </h2>

          {tasks.length === 0 ? (
            <p className="text-gray-500">
              No tasks added yet. Add your first study task above.
            </p>
          ) : (
            <div className="space-y-3">
              {tasks.map((item) => (
                <label
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center gap-2 border rounded-lg p-4"
                >
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => toggleTask(item.id)}
                    className="w-5 h-5 accent-blue-600"
                  />

                  <span
                    className={
                      item.completed
                        ? 'line-through text-gray-400'
                        : 'text-gray-700'
                    }
                  >
                    {item.name}
                  </span>

                  <span className="text-sm text-gray-500 sm:ml-auto">
                    Target: {item.date}
                  </span>
                </label>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Planner;
