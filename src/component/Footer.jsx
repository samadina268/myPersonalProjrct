import { useNavigate } from "react-router-dom";

const Footer = () => {

  const navigate = useNavigate()

  return (
    <footer>
      <div className="bg-[#00012d] text-white py-15">
        <div className="border-b max-w-[90%] mx-auto grid grid-cols-2 md:grid-cols-4 text-center gap-8 pb-8 border-b-white/30">
          <div>
            <h1 className="font-bold text-4xl pb-2">My Logo</h1>
            <p className=" text-white/70 font-light pt-3">Nigeria's trusted Bitcoin trading platform</p>
          </div>

          <div>
            <ul>
              <li className="font-bold text-xl pb-2">Product</li>
              <li className="font-light">
                <span className=" text-white/70 hover:text-green-400 pb-1 block">
                  Features
                </span>
              </li>
              <li className="font-light">
                <span className=" text-white/70 hover:text-green-400 pb-1 block">
                  Pricing
                </span>
              </li>
              <li className="font-light">
                <span className=" text-white/70 hover:text-green-400 pb-1 block">
                  Security
                </span>
              </li>
            </ul>
          </div>

          <div>
            <ul className="pb-">
              <li className="font-bold text-xl pb-2">Company</li>
              <li className="font-light">
                <span className=" text-white/70 hover:text-green-400 pb-1 block">
                  About Us
                </span>
              </li>
              <li className="font-light">
                <span className=" text-white/70 hover:text-green-400 pb-1 block">
                  Careers
                </span>
              </li>
              <li className="font-light">
                <span className=" text-white/70 hover:text-green-400 pb-1 block">
                  Blog
                </span>
              </li>
            </ul>
          </div>

          <div>
            <ul className="pb-">
              <li className="font-bold text-xl pb-2">Legal</li>
              <li className="font-light">
                <span onClick={() => (navigate("/TermServices"), window.scrollTo(0, 0))} className=" text-white/70 hover:text-green-400 pb-1 block">
                  Terms of Service
                </span>
              </li>
              <li className="font-light">
                <span onClick={() => (navigate("/PrivacyPolicy"), window.scrollTo(0, 0))} className=" text-white/70 hover:text-green-400 pb-1 block">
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
