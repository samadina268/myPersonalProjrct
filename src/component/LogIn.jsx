import { useNavigate } from "react-router-dom";
import { Mail, Lock, EyeClosed, Eye } from "lucide-react";
import { useState } from "react";
import Joi from "joi";
import { toast } from "sonner";

const LogIn = () => {
  const navigate = useNavigate();
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [isOpen, setisOpen] = useState(false);
  const [loading, setloading] = useState(false)

  const schema = Joi.object({
    email: Joi.string()
      .email({
        minDomainSegments: 2,
        tlds: { allow: ["com", "net"] },
      })
      .required(),
    password: Joi.string()
      .min(8)
      .pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])/)
      .required()
      .messages({
        "string.empty": "Enter your password",
        "string.min": "Password must be at least 8 characters",
        "string.pattern.base":
          "Password must include uppercase, lowercase, and a number",
      }),
  });

  
  const handleLogin = async (e) => {
    e.preventDefault()

    const data = {email, password}

    const {error} = schema.validate(data)
    if(error){
      toast.error(error.details[0].message)
      return
    }

    setloading(true)
    try{
        await new Promise((resolve) => setTimeout(resolve, 2000))
        toast.success("Login Successfull !!")
        navigate("/Dashboard")
    }catch(error){
      console.log(error)
      toast.error("Login failed, Try again.")
    }finally{
      setloading(false)
    }


  }

  return (
    <div className="bg-gradient-to-br from-green-50 to-yellow-50">
      <div className="max-w-[90%] mx-auto py-10">
        <div className="text-center text-5xl">My Logo</div>
        <div>
          <h1 className="font-bold text-3xl text-center pt-7">Welcome Back</h1>
          <p className="text-center text-gray-600 pt-2">
            Login to continue trading
          </p>

          <div className="border-2 border-green-200 rounded-2xl bg-white py-8 px-6 mt-8 w-full max-w-md mx-auto">
            <form onSubmit={handleLogin}>
              <div>
                <label
                  htmlFor="email"
                  className="text-gray-900 font-semibold mt-4 block"
                >
                  Email Address *
                </label>
                <div className="flex border-2 gap-2 items-center border-gray-400 rounded-2xl py-3 px-3 focus-within:border-green-500 mt-1">
                  <Mail className="text-gray-400" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="yourEmail@gmail.com"
                    required
                    className="w-full outline-none "
                    value={email}
                    onChange={(e) => setemail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="text-gray-900 font-semibold mt-4 block"
                >
                  Password*
                </label>
                <div className="flex border-2 gap-2 items-center border-gray-400 rounded-2xl py-3 px-3 focus-within:border-green-500 mt-1">
                  <Lock className="text-gray-400" />
                  <input
                    type={isOpen ? "text" : "password"}
                    id="password"
                    name="password"
                    placeholder="Minimum 8 characters"
                    required
                    className="w-full outline-none "
                    value={password}
                    onChange={(e) => setpassword(e.target.value)}
                  />
                  <div
                    className="cursor-pointer"
                    onClick={() => setisOpen(!isOpen)}
                  >
                    {isOpen ? (
                      <Eye className="text-gray-400" />
                    ) : (
                      <EyeClosed className="text-gray-400" />
                    )}
                  </div>
                </div>
              </div>

              <div className="my-5 grid grid-cols-2 ">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="remindMe"
                    name="remindMe"
                    className=""
                  />
                  <label For="remindMe" className="text-sm ms-2">
                    Remind Me
                  </label>
                </div>
                <div className="text-end text-sm  text-green-600  hover:text-green-700 font-semibold cursor-pointer">
                  Forget Password?
                </div>
              </div>

              <button className="w-full text-center border-2 text-white bg-green-600 py-3 hover:bg-green-800 rounded-2xl font-bold" type="submit" disabled={loading}>
                {loading ? "Loging In ..." : "LogIn"}
              </button>
            </form>

            <div className="font-light text-gray-700 mt-5 text-center">
              Don't have an account?{" "}
              <span
                className="font-semibold text-green-600  hover:text-green-700 cursor-pointer"
                onClick={() => (navigate("/Register"), window.scrollTo(0, 0))}
              >
                Register here
              </span>
            </div>
          </div>

          <div className="text-center mt-5 text-sm">
            By continuing, you agree to our{" "}
            <span
              className="text-green-600 font-semibold hover:text-green-700 hover:underline underline-offset-2 cursor-pointer"
              onClick={() => {navigate("/TermServices");  setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: "instant" })
                      }, 0)}}
            >
              Terms of Service
            </span>{" "}
            and{" "}
            <span
              className="text-green-600 font-semibold hover:text-green-700  hover:underline underline-offset-2 cursor-pointer"
              onClick={() => {navigate("/PrivacyPolicy");  setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: "instant" })
                      }, 0)}}
            >
              Privacy Policy
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogIn;
