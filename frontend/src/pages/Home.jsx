
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Card from '../components/Card';
import Footer from '../components/Footer';

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <section className="px-8 py-12 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-8">
          Explore Our Features
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          <Card
            title="Curriculum Explorer"
            description="Explore departments, semesters, subjects, units and topics."
          />

          <Card
            title="Academic Progress Tracker"
            description="Mark completed topics and monitor subject-wise academic progress."
          />

          <Card
            title="AI Curriculum Assistant"
            description="Get syllabus-related answers, topic explanations and personalised study plans."
          />

          <Card
            title="Faculty Management"
            description="Allow authorised faculty to update syllabi and upload learning resources."
          />

          <Card
            title="Student Complaint Management"
            description="Submit and track attendance, leave and academic marks complaints."
          />

          <Card
            title="Role-Based Dashboard"
            description="Provide separate dashboards and permissions for students, faculty and administrators."
          />

        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;
