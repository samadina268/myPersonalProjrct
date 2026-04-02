const Footer = () => {
  return (
    <footer>
      <div className="bg-[#00012d] text-white py-15">
        <div className="border-b max-w-[90%] mx-auto grid grid-cols-2 md:grid-cols-4 text-center gap-8 pb-8 border-b-white/30">
          <div>
            <h1 className="font-bold text-4xl">My Logo</h1>
            <p className=" text-white/70 font-light pt-3">Nigeria's trusted Bitcoin trading platform</p>
          </div>

          <div>
            <ul>
              <li className="font-bold text-xl">Product</li>
              <li className="font-light">
                <span className=" text-white/70 hover:text-green-400">
                  Features
                </span>
              </li>
              <li className="font-light">
                <span className=" text-white/70 hover:text-green-400">
                  Pricing
                </span>
              </li>
              <li className="font-light">
                <span className=" text-white/70 hover:text-green-400">
                  Security
                </span>
              </li>
            </ul>
          </div>

          <div>
            <ul>
              <li className="font-bold text-xl">Company</li>
              <li className="font-light">
                <span className=" text-white/70 hover:text-green-400">
                  About Us
                </span>
              </li>
              <li className="font-light">
                <span className=" text-white/70 hover:text-green-400">
                  Careers
                </span>
              </li>
              <li className="font-light">
                <span className=" text-white/70 hover:text-green-400">
                  Blog
                </span>
              </li>
            </ul>
          </div>

          <div>
            <ul>
              <li className="font-bold text-xl">Legal</li>
              <li className="font-light">
                <span className=" text-white/70 hover:text-green-400">
                  Terms of Service
                </span>
              </li>
              <li className="font-light">
                <span className=" text-white/70 hover:text-green-400">
                  Privacy Policy
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center  text-white/70 font-semibold pt-10">
            © 2026 NairaBTC. All rights reserved.
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
