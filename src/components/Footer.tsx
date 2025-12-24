const Footer = () => {
  return (
    <footer className="mt-10 border-t border-gray-300">
      <div className="flex flex-col md:flex-row justify-between items-center px-10 py-6">
        <div className="flex items-center gap-4">
          <img src="/image/logo.png" alt="Logo" className="h-16" />
        </div>
        <div className="flex flex-col justify-center items-center">
          <h2 className="text-xl font-bold font-inter text-gray-800">
            Connect with us
          </h2>
          <div className="flex gap-4 items-center">
 
            <a
              href="https://www.instagram.com/indian_sand__"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <img
                src="/image/instagram.svg"
                alt="Instagram"
                className="h-8 cursor-pointer hover:opacity-70 transition"
              />
            </a>

   
            <a href="mailto:indiansand2017@gmail.com" aria-label="Email">
              <img
                src="/image/gmail.svg"
                alt="Gmail"
                className="h-8 cursor-pointer hover:opacity-70 transition"
              />
            </a>
          </div>
        </div>

        <ul className="flex gap-10 mt-4 md:mt-0 font-bold font-inter text-gray-500">
          <li className="cursor-pointer hover:text-gray-800"><a href="#about" className="hover:text-gray-600">
              About Us
            </a></li>
          <li className="cursor-pointer hover:text-gray-800"><a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=indiansand2017@gmail.com&su=Contact%20Us&body=Hello%20Team,"
              target="_blank"
              rel="noopener noreferrer"
            >Contact Us</a></li>
        </ul>
      </div>

      <div className="text-center text-sm font-bold font-inter text-gray-500 pb-4">
        © 2025 Indian Sand. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
