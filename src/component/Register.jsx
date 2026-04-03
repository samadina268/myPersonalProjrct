import { useNavigate } from "react-router-dom";
import Joi from "joi";
import { toast } from "sonner";
import { User, Mail, Phone, Lock, EyeClosed, Eye } from "lucide-react";
import { useState } from "react";

const Register = () => {
  const navigate = useNavigate();
  const [isOpen, setisOpen] = useState(false);
  const [conIsOpen, setconIsOpen] = useState(false);
  const [fullName, setfullName] = useState("");
  const [email, setemail] = useState("");
  const [phoneNumber, setphoneNumber] = useState("");
  const [password, setpassword] = useState("");
  const [conPassword, setconPassword] = useState("");
  const [loading, setloading] = useState(false);

  const schema = Joi.object({
    fullName: Joi.string().min(6).max(30).required(),
    email: Joi.string()
      .email({
        minDomainSegments: 2,
        tlds: { allow: ["com", "net"] },
      })
      .required(),
    phoneNumber: Joi.string()
      .pattern(/^\+?[0-9]{10,15}$/)
      .required()
      .messages({
        "string.empty": "Enter your phone number",
        "string.pattern.base": "Use a valid phone number with 10 to 15 digits",
      }),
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
    conPassword: Joi.string().valid(Joi.ref("password")).required().messages({
      "any.only": "Passwords do not match",
      "string.empty": "Confirm your password",
    }),
  });

  const handleregister = async (e) => {
    e.preventDefault();

    const data = { fullName, email, phoneNumber, password, conPassword };

    const { error } = schema.validate(data);

    if (error) {
      toast.error(error.details[0].message);
      return;
    }
    setloading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success("Account created successfully");
      navigate("/LogIn");
      window.scrollTo({ top: 0, behavior: "instant" });
    } catch (error) {
      console.log(error);
      toast.error("Registion failed, Please try again.");
    } finally {
      setloading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-green-50 to-yellow-50">
      <div className="max-w-[90%] mx-auto py-10">
        <div className="text-center text-5xl">My Logo</div>
        <div>
          <h1 className="font-bold text-3xl text-center pt-7">
            Create Account
          </h1>
          <p className="text-center text-gray-600 pt-2">
            Start trading Bitcoin today
          </p>

          <div className="border-2 border-green-200 rounded-2xl bg-white py-8 px-6 mt-8 w-full max-w-md mx-auto">
            <form onSubmit={handleregister}>
              <div>
                <label
                  htmlFor="fullName"
                  className="text-gray-900 font-semibold"
                >
                  Full Name *
                </label>
                <div className="flex border-2 gap-2 items-center border-gray-400 rounded-2xl py-3 px-3 focus-within:border-green-500 mt-1">
                  <User className="text-gray-400" />
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="John Doe"
                    required
                    className="w-full outline-none "
                    value={fullName}
                    onChange={(e) => setfullName(e.target.value)}
                  />
                </div>
              </div>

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
                  htmlFor="phoneNumber"
                  className="text-gray-900 font-semibold mt-4 block"
                >
                  Phone Number *
                </label>
                <div className="flex border-2 gap-2 items-center border-gray-400 rounded-2xl py-3 px-3 focus-within:border-green-500 mt-1">
                  <Phone className="text-gray-400" />
                  <input
                    type="tel"
                    id="phoneNumber"
                    name="phoneNumber"
                    placeholder="+234 800 000 0000"
                    className="w-full outline-none "
                    required
                    value={phoneNumber}
                    onChange={(e) => setphoneNumber(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="text-gray-900 font-semibold mt-4 block"
                >
                  Password *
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
                    onClick={() => setisOpen(!isOpen)}
                    className="cursor-pointer"
                  >
                    {isOpen ? (
                      <Eye className="text-gray-400" />
                    ) : (
                      <EyeClosed className="text-gray-400" />
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="conPassword"
                  className="text-gray-900 font-semibold mt-4 block"
                >
                  Confirm Password *
                </label>
                <div className="flex border-2 gap-2 items-center border-gray-400 rounded-2xl py-3 px-3 focus-within:border-green-500 mt-1">
                  <Lock className="text-gray-400" />
                  <input
                    type={conIsOpen ? "text" : "password"}
                    id="conPassword"
                    name="conPassword"
                    placeholder="Re-eneter Password"
                    required
                    className="w-full outline-none "
                    value={conPassword}
                    onChange={(e) => setconPassword(e.target.value)}
                  />
                  <div
                    onClick={() => setconIsOpen(!conIsOpen)}
                    className="cursor-pointer"
                  >
                    {conIsOpen ? (
                      <Eye className="text-gray-400" />
                    ) : (
                      <EyeClosed className="text-gray-400" />
                    )}
                  </div>
                </div>
              </div>

              <div className="my-5 flex justify-center items-start">
                <input
                  type="checkbox"
                  required
                  id="terms&conditions"
                  name="terms&conditions"
                  className="mt-1"
                />
                <label htmlFor="terms&conditions" className="text-sm ms-3 flex">
                  I agree to the{" "}
                  <span
                    className="px-1 text-green-600 font-semibold hover:text-green-700 hover:underline underline-offset-2 cursor-pointer"
                    onClick={() => {
                      navigate("/TermServices");
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: "instant" })
                      }, 0);
                    }}
                  >
                    Terms of Service
                  </span>{" "}
                  and{" "}
                  <span
                    className="ps-1 text-green-600 font-semibold hover:text-green-700  hover:underline underline-offset-2 cursor-pointer"
                    onClick={() => {navigate("/PrivacyPolicy"); setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: "instant" })
                      }, 0)}}
                  >
                    Privacy Policy
                  </span>
                </label>
              </div>

              <button
                className="w-full text-center border-2 text-white bg-green-600 py-3 hover:bg-green-800 rounded-2xl font-bold"
                type="submit"
                disabled={loading}
              >
                {loading ? "Creating Account ..." : "Create Account"}
              </button>
            </form>

            <div className="font-light text-gray-700 mt-5 text-center">
              Already have an account?{" "}
              <span
                className="font-semibold text-green-600  hover:text-green-700 cursor-pointer"
                onClick={() => (navigate("/LogIn"), window.scrollTo(0, 0))}
              >
                Login here
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
