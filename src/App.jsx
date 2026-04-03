import { Routes, Route } from "react-router-dom";
import Landing from "./component/Landing";
import Home from "./Home";
import Register from "./component/Register";
import LogIn from "./component/LogIn";
import PrivacyPolicy from "./component/PrivacyPolicy";
import TermServices from "./component/TermServices";
import Dashboard from "./component/Dashboard";
import AllContext from "../allContext/AllContext";
import { Toaster } from "sonner";

function App() {
  const scrollToSection = (id) => {
   const section = document.getElementById(id)
   section?.scrollIntoView({behavior: "smooth"})
  } 
  
  return (
    <div>
      <AllContext.Provider value={{scrollToSection}}>
        <Toaster/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/landing" element={<Landing />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<LogIn />} />
        <Route path="/privacypolicy" element={<PrivacyPolicy />} />
        <Route path="/termservices" element={<TermServices />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<h1>path not available</h1>} />
      </Routes>
      </AllContext.Provider>
    </div>
  );
}

export default App;
