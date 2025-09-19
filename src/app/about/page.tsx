"use client";

export default function About() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-6 bg-white">
      <h1 className="text-3xl font-bold text-green-600 mb-4">About Our School</h1>
      <p className="text-lg text-gray-700 max-w-2xl mb-6">
        Bright Future School offers a comprehensive curriculum that encourages creativity,
        critical thinking, and character development. Our mission is to prepare students
        for success in life and higher education.
      </p>
      <img
        src="desktop.jpg"
        alt="Students in Classroom"
        className="rounded-lg shadow-lg"
      />
    </div>
  );
}
