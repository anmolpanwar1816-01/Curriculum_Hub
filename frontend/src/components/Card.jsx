
function Card({ title, description }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200">
      <h2 className="text-xl font-bold text-blue-700 mb-3">
        {title}
      </h2>

      <p className="text-gray-600">
        {description}
      </p>

      <button className="mt-4 text-blue-600 font-semibold hover:underline">
        Learn More
      </button>
    </div>
  );
}

export default Card;
