
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Login() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 p-8">
        <h1 className="text-3xl font-bold text-blue-700">
          Login to Campus Curriculum Hub
        </h1>

        <p className="text-gray-600 mt-3">
          Access your personalized academic dashboard.
        </p>
      </main>

      <Footer />
    </>
  );
}

export default Login;
