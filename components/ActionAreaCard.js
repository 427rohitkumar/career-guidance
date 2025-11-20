"use client"
import Image from "next/image";
import studentBanner from "@/public/images/studentBanner.png";

export default function ActionAreaCard({ student }) {
  if (!student) {
    return <h2 className="text-center text-red-600 mt-10">Student not found!</h2>;
  }

  return (
    <div className="w-full bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
      
      {/* Banner Image */}
      <div className="w-full h-28 lg:h-80 relative">
        <Image
          src={studentBanner}
          alt="student-banner"
          fill
          className="object-containe lg:object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-6">

        {/* Name + Score */}
        <div className="mb-4">
          <h2 className="text-2xl font-bold">{student.name}</h2>
          <p className="text-sm mt-1 text-gray-600">
            Aptitude Score: {student.aptitudeScore}/{student.maxAptitudeScore}
            {"  "} | {"  "}
            Roll: {student.rollNumber}
          </p>
        </div>

        <hr className="border-gray-300" />

        {/* Main Container */}
        <div className="mt-6 w-full lg:w-[60%]">

          {/* Analysis */}
          <h3 className="mt-4 mb-2 font-bold text-xl">🔍 Analysis</h3>
          <p className="text-gray-700">{student.analysis.summary}</p>

          {/* Strengths */}
          <h3 className="mt-6 mb-2 font-bold text-xl">💪 Strengths</h3>
          <ul className="list-disc ml-6 text-gray-700">
            {student.analysis.strengths.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          {/* Weaknesses */}
          <h3 className="mt-6 mb-2 font-bold text-xl">😓 Weaknesses</h3>
          <ul className="list-disc ml-6 text-gray-700">
            {student.analysis.weaknesses.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          {/* Interest Area */}
          <h3 className="mt-8 font-bold text-xl">😎 Interest Area</h3>
          <p className="mt-2 font-semibold text-lg">
            HollandCodes: {student.interestArea.hollandCodes.join(", ")}
          </p>

          <ul className="list-disc ml-6 text-gray-700 mt-2">
            {Object.entries(student.interestArea.meanings).map(([key, val], i) => (
              <li key={i}>
                <strong>{key}:</strong> {val}
              </li>
            ))}
          </ul>

          {/* Career Suggestions */}
          <h3 className="mt-8 mb-2 font-bold text-xl">🥈 Career Suggestions</h3>
          <ul className="list-disc ml-6 text-gray-700">
            {student.careerSuggestions.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          {/* Improvements */}
          <h3 className="mt-8 mb-2 font-bold text-xl">🏋️ Improvements</h3>
          <ul className="list-disc ml-6 text-gray-700">
            {student.improvements.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

        </div>
      </div>
    </div>
  );
}
