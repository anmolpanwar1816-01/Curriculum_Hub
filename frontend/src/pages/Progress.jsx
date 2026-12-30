
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Progress() {
  const topics = [
    'Introduction to Programming',
    'Variables and Data Types',
    'Operators and Expressions',
    'Conditional Statements',
    'Loops',
    'Arrays and Functions'
  ];

  const [completed, setCompleted] = useState([]);

  const toggleTopic = (topic) => {
    setCompleted((previous) =>
      previous.includes(topic)
        ? previous.filter((item) => item !== topic)
        : [...previous, topic]
    );
  };

  const percentage = Math.round(
    (completed.length / topics.length) * 100
  );

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 p-6 md:p-10">
        <h1 className="text-3xl font-bold text-blue-700">
          Academic Progress Tracker
        </h1>

        <p className="text-gray-600 mt-2 mb-8">
          Track your learning progress by marking completed topics.
        </p>

        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold mb-3">
            Programming in C
          </h2>

          <div className="flex justify-between mb-2">
            <span className="text-gray-600">
              Your Progress
            </span>
            <span className="font-bold text-blue-700">
              {percentage}%
            </span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-blue-600 h-3 rounded-full"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <p className="text-sm text-gray-500 mt-3">
            {completed.length} of {topics.length} topics completed
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-blue-700 mb-5">
            Topics Checklist
          </h2>

          <div className="space-y-4">
            {topics.map((topic) => (
              <label
                key={topic}
                className="flex items-center gap-3 border rounded-lg p-4 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={completed.includes(topic)}
                  onChange={() => toggleTopic(topic)}
                  className="w-5 h-5 accent-blue-600"
                />

                <span className={completed.includes(topic) ? 'line-through text-gray-400' : 'text-gray-700'}>
                  {topic}
                </span>
              </label>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Progress;

