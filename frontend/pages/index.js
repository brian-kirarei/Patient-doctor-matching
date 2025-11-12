import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-blue-700 mb-4">
        🏥 Patient–Doctor Matching System
      </h1>
      <p className="text-gray-700 text-center max-w-md mb-6">
        This platform helps patients find the right doctors based on their health
        conditions and location. Click below to get a quick diagnosis and doctor match.
      </p>

      <Link
        href="/diagnose"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Diagnose Me
      </Link>
    </div>
  );
}
