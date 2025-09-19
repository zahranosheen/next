"use client";

export default function Home() {
  return (
    <div className="text-center p-10">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">
        Welcome to Bright Future School
      </h1>
      <p className="text-lg text-gray-700 mb-6">
        We are committed to excellence in education, providing a safe and nurturing
        environment for students from Kindergarten to Grade 10.
      </p>
      <img
        src="school.jpg"
        alt="School Building"
        className="rounded-lg shadow-lg mx-auto"
      />
    </div>
  );
}
