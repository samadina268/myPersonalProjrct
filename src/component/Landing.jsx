import {MoveRight, Check, Zap  ,Shield ,TrendingUp   } from "lucide-react"
import Footer from "./Footer";
import {useNavigate } from "react-router-dom";
import AllContext from "../../allContext/AllContext";
import { useContext } from "react";


const Landing = () => {

    const navigate = useNavigate()
    const {scrollToSection} = useContext(AllContext)

  return (
    <div className="">
      <header className="border-b">
        <div className="max-w-[90%] mx-auto">
          <div className="flex justify-between ">
            <div className=" py-4 px-2 text-xl font-bold">My Logo</div>
            <div className="  py-4 ">
              <div className="flex gap-5 ">
                <button onClick={() => (navigate("/LogIn"), window.scrollTo(0, 0))} className="block hover:text-green-500   text-black text-lg">
                  Login
                </button>
                <button  onClick={() => (navigate("/Register"), window.scrollTo(0, 0))} className="block bg-green-600 hover:bg-green-900 text-white rounded-2xl py-2 px-6 border-none text-lg">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main >
       <section className="bg-green-50 py-20">
         <div className="max-w-[90%] mx-auto">
          <div className="flex flex-col lg:flex-row gap-10">

           <div className="w-full lg:w-1/2 flex items-center">
             <div className=" ">
              <h1 className="text-black text-3xl sm:text-5xl md:text-5xl font-bold ">
                Trade Bitcoin with{" "}
                <span className="text-green-600 text-3xl sm:text-5xl md:text-5xl font-bold ">
                  Nigerian Naira
                </span>
              </h1>

              <p className="pt-5 text-lg md:text-xl">
                Buy and sell Bitcoin instantly with the best rates. Secure,
                fast, and reliable crypto trading platform.
              </p>

              <div className="gap-7 grid md:grid-cols-2 pt-9">
              <button  onClick={() => (navigate("/Register"), window.scrollTo(0, 0))} className=" px-5 rounded-xl  flex items-center gap-3 text-white bg-green-600 hover:bg-green-900 border-none text-lg py-4  justify-center ">
                 Start Trading <MoveRight />
              </button>
              <a onClick={(e) => {e.preventDefault(); scrollToSection("why-us")}} href="#why-us" className="py-3 px-5 rounded-xl border-2 border-green-600 bg-transparent  justify-center hover:bg-green-100 text-green-700 text-lg md:me-5 flex">
                Learn More
              </a>
              </div>

              <div className="flex pt-7 gap-4">
                <div className="flex items-center gap-2">
                    <Check className="text-green-600"/> Instant Transactions
                </div>
                <div className="flex items-center gap-2">
                    <Check className="text-green-600"/> Secure Platform
                </div>
                <div className="flex items-center gap-2">
                    <Check className="text-green-600"/> 24/7 Support
                </div>
                
              </div>

            </div>
           </div>

            <div className="w-full lg:w-1/2 pt-12 lg:pt-0">
              <div className="border-2 rounded-2xl border-green-300 bg-white  "> 
                <div className="w-[90%] mx-auto py-8">
                    <div className="flex justify-between font-bold text-lg ">
                        Live BTC Rate 
                        <span className="block">
                            <button className="bg-green-100 text-green-700 rounded-3xl py-1 px-2 font-semibold">
                                +2.30%
                            </button>
                        </span>
                    </div>

                    <h1 className="text-green-700 text-4xl font-bold pt-4">₦72,519,137</h1>
                    <p className="pt-1  font-light">per 1 BTC</p>
                    
                    <div className="flex pt-5 gap-5">
                        <div className="bg-green-50 rounded-xl w-100 py-5 px-4 items-center font-light border-1 border-green-100">
                            24h High
                            <span className="block font-semibold">
                               ₦74,663,007
                            </span>
                        </div>
                        <div className="bg-yellow-50 rounded-xl w-100 py-5 px-4 items-center font-light border-1 border-yellow-100">
                            24h Low
                            <span className="block font-semibold">
                               ₦70,663,007
                            </span>
                        </div>
                    </div>

                    <div className="pt-6">
                        <button  onClick={() => (navigate("/Register"), window.scrollTo(0, 0))} className="w-full text-center border-2 text-white bg-green-600 py-3 hover:bg-green-800 rounded-2xl">
                            Start Trading Now
                        </button>
                    </div>
                </div>
              </div>
            </div>

          </div>
        </div>
       </section>

       <section id="why-us">
        <div className="max-w-[90%] mx-auto">
            <div className="text-center pt-20">
                <h1 className="text-4xl font-bold">Why Choose NairaBTC?</h1>
                <p className="font-light text-xl py-5">The best platform for trading Bitcoin in Nigeria</p>
            </div>

            <div className="flex flex-col gap-7 md:flex-row py-15" >
               
                <div className="border-2 bg-green-50 border-green-100 w-full md:w-1/3 hover:bg-green-50 hover:border-green-200 rounded-2xl py-5 px-5">
                   <Zap  className="text-green-700 py-3 px-3 rounded-xl w-13 h-13 bg-green-200 " />
                    <h2 className="text-lg font-semibold pt-6">
                        Bank-Level Security
                    </h2>
                    <p className="font-light pt-2">
                       Your funds and data are protected with enterprise-grade security measures. 
                    </p>
                </div>

                <div className="border-2 bg-yellow-50 border-yellow-100 w-full md:w-1/3 hover:bg-yellow-50 hover:border-yellow-200 rounded-2xl py-5 px-5">
                   <TrendingUp className="text-yellow-700 py-3 px-3 rounded-xl w-13 h-13 bg-yellow-200 " />
                    <h2 className="text-lg font-semibold pt-6">
                        Bank-Level Security
                    </h2>
                    <p className="font-light pt-2">
                       Your funds and data are protected with enterprise-grade security measures. 
                    </p>
                </div>

                <div className="border-2 bg-green-50 border-green-100 w-full md:w-1/3 hover:bg-green-50 hover:border-green-200 rounded-2xl py-5 px-5">
                   <Shield className="text-green-700 py-3 px-3 rounded-xl w-13 h-13 bg-green-200 " />
                    <h2 className="text-lg font-semibold pt-6">
                        Bank-Level Security
                    </h2>
                    <p className="font-light pt-2">
                       Your funds and data are protected with enterprise-grade security measures. 
                    </p>
                </div>
               
            </div>

        </div>
       </section>

       <section>
        <div className="py-20 bg-gradient-to-br from-green-50 to bg-yellow-50">
            <div className="max-w-[90%] mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8  text-center" >
                <div className="w-full">
                <h2 className="text-green-600 text-3xl font-bold ">₦2.4B+</h2>
                <p className="font-light ">Trading Volume</p>
                </div>
                
                <div className="w-full">
                <h2 className="text-green-600 text-4xl font-bold ">50K+</h2>
                <p className="font-light ">Active Users</p>
                </div>
                
                <div className="w-full">
                <h2 className="text-green-600 text-4xl font-bold ">99.9%</h2>
                <p className="font-light ">Uptime</p>
                </div>

                <div className="w-full">
                <h2 className="text-green-600 text-4xl font-bold ">24/7</h2>
                <p className="font-light ">Support</p>
                </div>

            </div>

        </div>
        </div>
       </section>

       <section>
        <div className="max-w-[90%] mx-auto rounded-2xl bg-gradient-to-br from-green-500 to-green-700 py-15 px-15 my-15 ">
           <div className=" ">
             <h2 className="font-bold text-2xl md:text-4xl text-white text-center">
                Ready to Start Trading?
            </h2>
            <p className="text-white py-5 text-center">
                Join thousands of Nigerians trading Bitcoin with confidence. Create your free account in minutes.
            </p>
            <button  onClick={() => (navigate("/Register"),window.scrollTo(0, 0))} className="mt-3 py-3 px-7 text-green-700 rounded-xl bg-white  items-center justify-center flex text-center mx-auto hover:bg-green-50">
                Create Free Account
            </button>
           </div>

        </div>
       </section>
      </main>

      <footer>
        <Footer/>
      </footer>
    </div>
  );
};

export default Landing;
