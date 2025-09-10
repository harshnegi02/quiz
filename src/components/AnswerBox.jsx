export default function AnswerBox({ answer, loading }) {
  return (
    <div className="mt-8 w-full sm:w-2/3 mx-auto p-6 border rounded-xl shadow-lg bg-gray-50">
      {loading ? (
        <p className="text-blue-600 font-semibold">Fetching answer...</p>
      ) : answer ? (
        <p className="text-gray-800 text-lg">{answer}</p>
      ) : (
        <p className="text-gray-400 italic">Your answer will appear here...</p>
      )}
    </div>
  );
}
