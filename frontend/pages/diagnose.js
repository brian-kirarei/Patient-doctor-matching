import { useState } from "react";

export default function Diagnose() {
  const [condition, setCondition] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("http://localhost:5000/api/diagnose", {
        // ✅ matches backend port (5000)
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ condition }),
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      setResult({ error: "Unable to connect to server. Please try again later." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100 py-10 px-4">
      <div className="w-full max-w-2xl bg-white shadow-md rounded-xl p-8">
        <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
          🧠 AI Diagnosis & Doctor Finder
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={5}
            placeholder="Describe your symptoms or upload a summary of your health issue..."
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition"
          >
            {loading ? "Analyzing your condition..." : "Find My Doctor"}
          </button>
        </form>

        {result && (
          <div className="mt-8 bg-gray-50 border rounded-lg p-5">
            {result.error ? (
              <p className="text-red-500 text-center font-semibold">{result.error}</p>
            ) : (
              <>
                <h2 className="text-xl font-bold text-green-700 mb-2">Diagnosis Result</h2>
                <p><strong>Possible Condition:</strong> {result.condition}</p>
                <p><strong>Recommended Doctor:</strong> {result.doctor}</p>
                <p><strong>Hospital Location:</strong> {result.hospital}</p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
