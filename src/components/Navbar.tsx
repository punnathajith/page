import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-4 pt-10 pb-4">
        {/* Logo */}
        <div className="text-xl font-bold">
          <img src="/image/logo.png" alt="Logo" className="h-16" />
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 font-bold font-inter">
          <li className="cursor-pointer hover:text-gray-600"><a href="/">Home</a></li>
          <li className="cursor-pointer hover:text-gray-600">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=indiansand2017@gmail.com&su=Contact%20Us&body=Hello%20Team,"
              target="_blank"
              rel="noopener noreferrer"
            >
              Contact us
            </a>
          </li>

          <li className="cursor-pointer hover:text-gray-600">
            <a href="#about" className="hover:text-gray-600">
              About Us
            </a>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            {open ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden px-4 pb-4">
          <ul className="flex flex-col gap-4 text-center font-medium">
            <li>Home</li>
            <li> <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=indiansand2017@gmail.com&su=Contact%20Us&body=Hello%20Team,"
              target="_blank"
              rel="noopener noreferrer"
            >
              Contact us
            </a></li>
            <li><a href="#about" className="hover:text-gray-600">
              About Us
            </a></li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
