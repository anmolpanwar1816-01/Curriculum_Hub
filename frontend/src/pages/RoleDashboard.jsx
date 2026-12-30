
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function RoleDashboard() {
  const [role, setRole] = useState('Student');

  const dashboardData = {
    Student: [
      {
        title: 'Curriculum Explorer',
        description: 'Explore your subjects, semesters and syllabus.',
        link: '/curriculum'
      },
      {
        title: 'Academic Progress',
        description: 'Track your completed topics.',
        link: '/progress'
      },
      {
        title: 'Academic Planner',
        description: 'Organise your study tasks.',
        link: '/planner'
      },
      {
        title: 'Student Complaints',
        description: 'Submit and track academic complaints.',
        link: '/complaints'
      }
    ],

    Faculty: [
      {
        title: 'Faculty Management',
        description: 'Update syllabus and learning resources.',
        link: '/faculty'
      },
      {
        title: 'Curriculum Explorer',
        description: 'View available subjects and semesters.',
        link: '/curriculum'
      }
    ],

    Administration: [
      {
        title: 'Faculty Management',
        description: 'View the faculty management section.',
        link: '/faculty'
      },
      {
        title: 'Student Complaints',
        description: 'View the complaint management section.',
        link: '/complaints'
      },
      {
        title: 'Academic Overview',
        description: 'View the curriculum section.',
        link: '/curriculum'
      }
    ]
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 p-6 md:p-10">
        <h1 className="text-3xl font-bold text-blue-700">
          Role-Based Dashboard
        </h1>

        <p className="text-gray-600 mt-2 mb-8">
          Select your role to view the relevant dashboard.
        </p>

        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <label className="block font-semibold text-gray-700 mb-3">
            Select User Role
          </label>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full md:w-72 border rounded-lg p-3"
          >
            <option value="Student">Student</option>
            <option value="Faculty">Faculty</option>
            <option value="Administration">Administration</option>
          </select>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-5">
          {role} Dashboard
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dashboardData[role].map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-xl shadow-md p-6 border border-gray-200"
            >
              <h3 className="text-xl font-bold text-blue-700 mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600 mb-5">
                {item.description}
              </p>

              <a
                href={item.link}
                className="text-blue-600 font-semibold hover:underline"
              >
                Open Section →
              </a>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default RoleDashboard;
