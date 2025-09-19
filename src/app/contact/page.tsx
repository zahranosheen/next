"use client";

export default function Contact() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center p-6">
      <h1 className="text-3xl font-bold text-purple-600 mb-4">Contact Us</h1>
      <p className="text-lg text-gray-700 mb-2">📍 Address: 123 Education Road, City</p>
      <p className="text-lg text-gray-700 mb-2">📧 Email: info@brightfuture.edu</p>
      <p className="text-lg text-gray-700 mb-6">📞 Phone:0317-0145512</p>
      <img
        src="https://via.placeholder.com/400x250"
        alt="School Contact"
        className="rounded-lg shadow-lg"
      />
    </div>
  );
}
