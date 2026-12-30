
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Faculty() {
  const [subject, setSubject] = useState('');
  const [syllabus, setSyllabus] = useState('');
  const [resource, setResource] = useState('');
  const [updates, setUpdates] = useState([]);

  const addUpdate = (e) => {
    e.preventDefault();

    if (!subject.trim() || !syllabus.trim()) return;

    setUpdates([
      ...updates,
      {
        id: Date.now(),
        subject,
        syllabus,
        resource
      }
    ]);

    setSubject('');
    setSyllabus('');
    setResource('');
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 p-6 md:p-10">
        <h1 className="text-3xl font-bold text-blue-700">
          Faculty Management
        </h1>

        <p className="text-gray-600 mt-2 mb-8">
          Manage syllabus updates and share learning resources.
        </p>

        <form
          onSubmit={addUpdate}
          className="bg-white p-6 rounded-xl shadow-md mb-8"
        >
          <h2 className="text-xl font-bold mb-5">
            Add Syllabus Update
          </h2>

          <label className="block text-gray-700 mb-2">
            Subject Name
          </label>

          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Enter subject name"
            className="w-full border rounded-lg p-3 mb-5"
            required
          />

          <label className="block text-gray-700 mb-2">
            Syllabus Information
          </label>

          <textarea
            value={syllabus}
            onChange={(e) => setSyllabus(e.target.value)}
            placeholder="Enter syllabus details or updates"
            rows="4"
            className="w-full border rounded-lg p-3 mb-5"
            required
          />

          <label className="block text-gray-700 mb-2">
            Learning Resource Link (Optional)
          </label>

          <input
            type="url"
            value={resource}
            onChange={(e) => setResource(e.target.value)}
            placeholder="Paste a learning resource URL"
            className="w-full border rounded-lg p-3 mb-5"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Publish Update
          </button>
        </form>

        <section className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-bold text-blue-700 mb-5">
            Published Updates
          </h2>

          {updates.length === 0 ? (
            <p className="text-gray-500">
              No syllabus updates published yet.
            </p>
          ) : (
            <div className="space-y-4">
              {updates.map((item) => (
                <div
                  key={item.id}
                  className="border rounded-lg p-4"
                >
                  <h3 className="font-bold text-lg text-gray-800">
                    {item.subject}
                  </h3>

                  <p className="text-gray-600 mt-2">
                    {item.syllabus}
                  </p>

                  {item.resource && (
                    <a
                      href={item.resource}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline mt-3 inline-block"
                    >
                      Open Learning Resource
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Faculty;
