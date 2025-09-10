import { useState } from "react";

export default function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchAnswer = async () => {
    if (!question) return;
    setLoading(true);
    setAnswer("");

    try {
      // DuckDuckGo API wrapped in CORS proxy
      const res = await fetch(
        `https://api.allorigins.win/get?url=${encodeURIComponent(
          `https://api.duckduckgo.com/?q=${question}&format=json`
        )}`
      );
      const dataWrapped = await res.json();
      const data = JSON.parse(dataWrapped.contents);

      const answerText =
        data.Abstract ||
        data.AbstractText ||
        data.RelatedTopics?.[0]?.Text ||
        "Sorry, I couldn’t find an answer.";

      setAnswer(answerText);
    } catch (err) {
      console.error(err);
      setAnswer("Error fetching answer. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white px-4">
      <h1 className="text-4xl font-bold mb-6">Ask Anything</h1>

      <div className="flex flex-col sm:flex-row w-full max-w-xl gap-2">
        <input
          type="text"
          placeholder="Type your question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="flex-1 p-3 rounded-md text-black"
        />
        <button
          onClick={fetchAnswer}
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md"
        >
          Ask
        </button>
      </div>

      <div className="mt-6 w-full max-w-xl p-4 bg-gray-800 rounded-md min-h-[80px]">
        {loading ? <p>Loading...</p> : <p>{answer}</p>}
      </div>
    </div>
  );
}

