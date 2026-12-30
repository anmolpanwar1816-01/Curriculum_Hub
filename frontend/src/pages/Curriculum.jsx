
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const courses = {
  'B.Tech': {
    branches: {
      'Computer Science and Engineering (CSE)': {
        semesters: [
          ['Mathematics I', 'Engineering Physics', 'Programming in C', 'Basic Electrical Engineering', 'Engineering Graphics'],
          ['Mathematics II', 'Engineering Chemistry', 'Data Structures', 'Basic Electronics', 'Communication Skills'],
          ['Discrete Mathematics', 'Object Oriented Programming', 'Computer Organization', 'Database Management Systems', 'Operating Systems'],
          ['Design and Analysis of Algorithms', 'Computer Networks', 'Theory of Computation', 'Software Engineering', 'Web Development'],
          ['Artificial Intelligence', 'Machine Learning', 'Compiler Design', 'Cloud Computing', 'Cyber Security'],
          ['Data Science', 'Mobile Application Development', 'Distributed Systems', 'Information Security', 'Professional Elective'],
          ['Deep Learning', 'Big Data Analytics', 'Internet of Things', 'Project Work', 'Open Elective'],
          ['Major Project', 'Internship', 'Advanced Computing', 'Technical Seminar'],
          ['Advanced Elective', 'Research Project'],
          ['Final Project', 'Industry Internship']
        ]
      }
    }
  }
};

const syllabus = {
  'Programming in C': [
    {
      unit: 'Unit 1 - Introduction to C',
      topics: ['History and features of C', 'Structure of a C program', 'Variables and data types', 'Constants and operators']
    },
    {
      unit: 'Unit 2 - Control Statements',
      topics: ['If-else statements', 'Switch statements', 'For loop', 'While and do-while loops']
    },
    {
      unit: 'Unit 3 - Arrays and Functions',
      topics: ['One-dimensional arrays', 'Two-dimensional arrays', 'User-defined functions', 'Recursion']
    },
    {
      unit: 'Unit 4 - Pointers and Strings',
      topics: ['Introduction to pointers', 'Pointer operations', 'String handling', 'Pointers and arrays']
    },
    {
      unit: 'Unit 5 - Structures and Files',
      topics: ['Structures and unions', 'File handling', 'Reading and writing files']
    }
  ]
};

function Curriculum() {
  const [course, setCourse] = useState('B.Tech');
  const [branch, setBranch] = useState('Computer Science and Engineering (CSE)');
  const [semester, setSemester] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');

  const branches = courses[course].branches;

  const subjects = semester
    ? branches[branch].semesters[Number(semester) - 1]
    : [];

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 p-6 md:p-10">
        <h1 className="text-3xl font-bold text-blue-700">
          Curriculum Explorer
        </h1>

        <p className="text-gray-600 mt-2 mb-8">
          Explore your course, branch, semester and subject syllabus.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div>
            <label className="block font-semibold mb-2">Select Course</label>
            <select
              value={course}
              onChange={(e) => {
                setCourse(e.target.value);
                setBranch(Object.keys(courses[e.target.value].branches)[0]);
                setSemester('');
                setSelectedSubject('');
              }}
              className="w-full p-3 border rounded-lg bg-white"
            >
              {Object.keys(courses).map(item => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2">Select Branch</label>
            <select
              value={branch}
              onChange={(e) => {
                setBranch(e.target.value);
                setSemester('');
                setSelectedSubject('');
              }}
              className="w-full p-3 border rounded-lg bg-white"
            >
              {Object.keys(branches).map(item => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2">Select Semester</label>
            <select
              value={semester}
              onChange={(e) => {
                setSemester(e.target.value);
                setSelectedSubject('');
              }}
              className="w-full p-3 border rounded-lg bg-white"
            >
              <option value="">Choose Semester</option>
              {Array.from({ length: 10 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  Semester {i + 1}
                </option>
              ))}
            </select>
          </div>
        </div>

        {semester ? (
          <section className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-blue-700 mb-5">
              Semester {semester} Subjects
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {subjects.map(subject => (
                <button
                  key={subject}
                  onClick={() =>
                    setSelectedSubject(
                      selectedSubject === subject ? '' : subject
                    )
                  }
                  className={`text-left border rounded-lg p-5 hover:shadow-md ${
                    selectedSubject === subject
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 bg-white'
                  }`}
                >
                  <h3 className="font-bold text-gray-800">{subject}</h3>
                  <p className="text-blue-600 text-sm mt-3">
                    {selectedSubject === subject ? 'Hide syllabus ↑' : 'View syllabus ↓'}
                  </p>
                </button>
              ))}
            </div>

            {selectedSubject && (
              <div className="mt-8 border-t pt-6">
                <h2 className="text-2xl font-bold text-blue-700 mb-5">
                  {selectedSubject} - Units and Topics
                </h2>

                {syllabus[selectedSubject] ? (
                  <div className="space-y-4">
                    {syllabus[selectedSubject].map((unit, index) => (
                      <div
                        key={index}
                        className="bg-gray-50 border rounded-lg p-5"
                      >
                        <h3 className="font-bold text-lg text-gray-800">
                          {unit.unit}
                        </h3>
                        <ul className="list-disc pl-6 mt-3 space-y-2 text-gray-600">
                          {unit.topics.map(topic => (
                            <li key={topic}>{topic}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600 bg-gray-50 p-5 rounded-lg">
                    Detailed units and topics for this subject will be added soon.
                  </p>
                )}
              </div>
            )}
          </section>
        ) : (
          <div className="bg-white p-8 rounded-xl text-center shadow-sm">
            <h2 className="text-xl font-semibold text-gray-700">
              Select a semester to view subjects
            </h2>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}

export default Curriculum;
