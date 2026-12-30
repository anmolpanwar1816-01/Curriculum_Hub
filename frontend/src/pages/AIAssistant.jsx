
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function AIAssistant() {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);

  const sendQuestion = (e) => {
    e.preventDefault();

    if (!question.trim()) return;

    const newMessage = {
      id: Date.now(),
      text: question
    };

    setMessages([...messages, newMessage]);
    setQuestion('');
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 p-6 md:p-10">
        <h1 className="text-3xl font-bold text-blue-700">
          AI Curriculum Assistant
        </h1>

        <p className="text-gray-600 mt-2 mb-8">
          Ask questions about your subjects and get help with your learning.
        </p>

        <section className="bg-white rounded-xl shadow-md p-6 max-w-4xl mx-auto">
          <div className="bg-blue-50 rounded-lg p-5 mb-6">
            <h2 className="text-lg font-bold text-blue-800">
              Welcome to your AI Assistant!
            </h2>

            <p className="text-gray-600 mt-2">
              You can ask questions about your syllabus, request topic
              explanations or get study-plan suggestions.
            </p>
          </div>

          <div className="min-h-64 space-y-4 mb-6">
            {messages.length === 0 ? (
              <p className="text-center text-gray-400 py-12">
                Your questions will appear here.
              </p>
            ) : (
              messages.map((message) => (
                <div
                  key={message.id}
                  className="bg-gray-100 rounded-lg p-4 ml-auto max-w-2xl"
                >
                  <p className="text-sm text-blue-700 font-semibold mb-1">
                    You
                  </p>

                  <p className="text-gray-700">{message.text}</p>
                </div>
              ))
            )}
          </div>

          <form onSubmit={sendQuestion} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask something about your curriculum..."
              className="flex-1 border rounded-lg p-3"
              required
            />

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Send
            </button>
          </form>

          <p className="text-xs text-gray-400 mt-3">
            AI responses will be connected in a later backend integration step.
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default AIAssistant;

