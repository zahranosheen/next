"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo / School Name */}
        <h1 className="text-xl font-bold">Bright Future School</h1>

        {/* Links */}
        <ul className="flex space-x-6 font-medium">
          <li>
            <Link href="/" className="hover:text-yellow-300 transition">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-yellow-300 transition">
              About
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-yellow-300 transition">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
