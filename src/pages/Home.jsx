import { useState } from "react";
import SearchBox from "../components/SearchBox";
import AnswerBox from "../components/AnswerBox";

export default function Home() {
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchAnswer = async (question) => {
    setLoading(true);
    setAnswer("");

    try {
      const res = await fetch(
        `https://api.duckduckgo.com/?q=${encodeURIComponent(question)}&format=json`
      );
      const data = await res.json();
      setAnswer(data.Abstract || "Sorry, I couldn’t find an answer.");
    } catch (err) {
      setAnswer("Error fetching answer. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-semibold text-gray-700">Ask Anything</h2>
      <SearchBox onSearch={fetchAnswer} />
      <AnswerBox answer={answer} loading={loading} />
    </div>
  );
}
