
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

function Dashboard() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 p-6 md:p-10">

        <h1 className="text-3xl font-bold text-blue-700">
          Student Dashboard
        </h1>

        <p className="text-gray-600 mt-2 mb-8">
          Welcome back! Manage your academic journey here.
        </p>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-bold text-blue-700">
              My Subjects
            </h2>
            <p className="text-gray-600 mt-2">
              View your semester-wise subjects.
            </p>
            <Link to="/curriculum" className="text-blue-600 mt-4 inline-block">
              Explore Subjects →
            </Link>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-bold text-blue-700">
              Academic Progress
            </h2>
            <p className="text-gray-600 mt-2">
              Track your completed topics and learning progress.
            </p>
            <span className="text-blue-600 mt-4 inline-block">
              Progress tracking coming soon
            </span>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-bold text-blue-700">
              Academic Planner
            </h2>
            <p className="text-gray-600 mt-2">
              Organise your study tasks and target dates.
            </p>
            <span className="text-blue-600 mt-4 inline-block">
              Planner coming soon
            </span>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-bold text-blue-700">
              Student Complaints
            </h2>
            <p className="text-gray-600 mt-2">
              Submit and track your academic complaints.
            </p>
            <span className="text-blue-600 mt-4 inline-block">
              Complaint section coming soon
            </span>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-bold text-blue-700">
              Announcements
            </h2>
            <p className="text-gray-600 mt-2">
              Stay updated with college announcements.
            </p>
            <span className="text-blue-600 mt-4 inline-block">
              No announcements yet
            </span>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-bold text-blue-700">
              AI Curriculum Assistant
            </h2>
            <p className="text-gray-600 mt-2">
              Get help with syllabus-related questions.
            </p>
            <span className="text-blue-600 mt-4 inline-block">
              AI assistant coming soon
            </span>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}

export default Dashboard;
