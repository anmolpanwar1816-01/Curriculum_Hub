
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Complaints() {
  const [category, setCategory] = useState('Attendance Issue');
  const [description, setDescription] = useState('');
  const [complaints, setComplaints] = useState([]);

  const submitComplaint = (e) => {
    e.preventDefault();

    if (!description.trim()) return;

    const newComplaint = {
      id: Date.now(),
      category,
      description,
      status: 'Pending'
    };

    setComplaints([...complaints, newComplaint]);
    setDescription('');
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 p-6 md:p-10">
        <h1 className="text-3xl font-bold text-blue-700">
          Student Complaint Management
        </h1>

        <p className="text-gray-600 mt-2 mb-8">
          Submit your academic issues and track their status.
        </p>

        <form
          onSubmit={submitComplaint}
          className="bg-white p-6 rounded-xl shadow-md mb-8"
        >
          <h2 className="text-xl font-bold mb-5">
            Submit a Complaint
          </h2>

          <label className="block text-gray-700 mb-2">
            Complaint Category
          </label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border rounded-lg p-3 mb-5"
          >
            <option>Attendance Issue</option>
            <option>Leave Related Issue</option>
            <option>Marks or Result Issue</option>
            <option>Other Academic Issue</option>
          </select>

          <label className="block text-gray-700 mb-2">
            Complaint Description
          </label>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your issue here..."
            rows="5"
            className="w-full border rounded-lg p-3 mb-5"
            required
          />

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Submit Complaint
          </button>
        </form>

        <section className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-bold text-blue-700 mb-5">
            My Complaints
          </h2>

          {complaints.length === 0 ? (
            <p className="text-gray-500">
              No complaints submitted yet.
            </p>
          ) : (
            <div className="space-y-4">
              {complaints.map((item) => (
                <div
                  key={item.id}
                  className="border rounded-lg p-4"
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
                    <h3 className="font-bold text-gray-800">
                      {item.category}
                    </h3>

                    <span className="text-sm text-yellow-700 bg-yellow-100 px-3 py-1 rounded-full w-fit">
                      {item.status}
                    </span>
                  </div>

                  <p className="text-gray-600 mt-3">
                    {item.description}
                  </p>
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

export default Complaints;
