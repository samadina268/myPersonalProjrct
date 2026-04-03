import { useNavigate } from "react-router-dom"
import { ArrowLeft } from "lucide-react"


const TermServices = () => {
 const navigate = useNavigate()

  return (
    <div>

       <header className="border-b">
        <div className="max-w-[90%] mx-auto">
          <div className="flex justify-between ">
            <div className=" py-4 px-2 text-xl font-bold">My Logo</div>
            <div className="  py-4 ">
             
                
                <button  onClick={() => navigate("/Landing")} className=" hover:text-gray-950 text-gray-600 text-lg flex items-center">
                  <ArrowLeft className="me-3" />
                  Back to Home
                </button>
            </div>
          </div>
        </div>
      </header>

      <main className="bg-gray-100" >
        <div className="max-w-[90%] mx-auto pt-15 ">
          <div className="w-full max-w-4xl mx-auto">
            <div>
            <h1 className=" font-bold text-4xl">Terms of Service</h1>
          <p className="pt-4 text-gray-700 ">Last updated: March 30, 2026</p>
          </div>

          <div className=" border-1 border-gray-300 mt-7 py-7 px-7 rounded-2xl bg-white">
            <ol className="list-decimal list-inside ">
              <div>
                <li className="font-bold text-xl ">
                Acceptance of Terms
              </li>
               <p className="pt-4 text-gray-700">
                By accessing and using NairaBTC's platform, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
              </div>

              <div>
                <li className="font-bold text-xl pt-7">
              Use License
              </li>
              <p className=" pt-4 text-gray-700">
                Permission is granted to temporarily access NairaBTC's platform for personal, non-commercial transitory use only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>

              <ul className="list-disc list-inside ml-6  pt-4 text-gray-700 ">
                <li>
                  Modify or copy the materials
              </li>
              <li className="pt-2">
                  Use the materials for any commercial purpose
              </li>
              <li className="pt-2">
                  Attempt to decompile or reverse engineer any software contained on the platform
              </li>
              <li className="pt-2">
                  Remove any copyright or other proprietary notations from the materials
              </li>
              <li className="pt-2">
                  Transfer the materials to another person or "mirror" the materials on any other server
              </li>
              </ul>
              </div>

             <div>
               <li className="font-bold text-xl pt-7">
              User Account
              </li>
               <p className=" pt-4 text-gray-700">
                To use certain features of our platform, you must register for an account. When you register, you agree to:
              </p>
              <ul className="list-disc list-inside ml-6 pt-4 text-gray-700">
                <li>
                  Provide accurate, current, and complete information
              </li>
              <li className="pt-2">
                  Maintain and promptly update your account information
              </li>
              <li className="pt-2">
                  Maintain the security of your password and accept all risks of unauthorized access
              </li>
              <li className="pt-2">
                  Notify us immediately if you discover or suspect any security breach
              </li>
              <li className="pt-2">
                 Be responsible for all activities that occur under your account
              </li>
              </ul>
             </div>

              <div>
                <li className="font-bold text-xl pt-7">
              Trading Rules
              </li>
              <p className=" pt-4 text-gray-700">
                When trading on NairaBTC, users agree to:
              </p>
              <ul className="list-disc list-inside ml-6 pt-4 text-gray-700">
                <li >
                 Complete KYC verification as required by Nigerian regulations
              </li>
              <li className="pt-2">
                  Only trade with funds from legitimate sources
              </li>
              <li className="pt-2">
                  Comply with all applicable anti-money laundering (AML) laws
              </li>
              <li className="pt-2">
                  Accept market prices at the time of transaction execution
              </li>
              <li className="pt-2">
                 Pay all applicable fees and charges
              </li>
              </ul>
              </div>

              <div>
                <li className="font-bold text-xl pt-7">
               Fees and Payments
              </li>
              <p className=" pt-4 text-gray-700">
                NairaBTC charges fees for certain transactions. All applicable fees will be displayed before you complete a transaction. You agree to pay all fees and charges incurred in connection with your account. We reserve the right to adjust our fees at any time with prior notice.
              </p>
              </div>

             <div>
               <li className="font-bold text-xl pt-7">
              Prohibited Activities
              </li>
              <p className=" pt-4 text-gray-700">
                You may not use NairaBTC's platform to:
              </p>
               <ul className="list-disc list-inside ml-6 pt-4 text-gray-700">
                <li>
                 Engage in any illegal activities or money laundering
              </li>
              <li>
                  Violate any laws or regulations
              </li>
              <li>
                  Infringe on intellectual property rights
              </li>
              <li>
                  Attempt to gain unauthorized access to our systems
              </li>
              <li>
                 Manipulate or interfere with the platform's proper functioning
              </li>
              </ul>
             </div>

              <div>
                <li className="font-bold text-xl pt-7">
               Disclaimer
              </li>
              <p className=" pt-4 text-gray-700">
                The materials on NairaBTC's platform are provided on an 'as is' basis. NairaBTC makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
              </div>

              <div>
                <li className="font-bold text-xl pt-7">
              Limitations
              </li>
              <p className=" pt-4 text-gray-700">
                In no event shall NairaBTC or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use NairaBTC's platform, even if NairaBTC or an authorized representative has been notified orally or in writing of the possibility of such damage.
              </p>
              </div>

              <div>
                <li className="font-bold text-xl pt-7">
              Risk Disclosure
              </li>
              <p className=" pt-4 text-gray-700">
                Trading in cryptocurrencies carries significant risks. The value of cryptocurrencies can fluctuate significantly. You should carefully consider whether trading is suitable for you in light of your circumstances, knowledge, and financial resources. You may lose some or all of your invested capital.
              </p>
              </div>

              <div>
                <li className="font-bold text-xl pt-7">
              Modifications
              </li>
              <p className=" pt-4 text-gray-700">
                NairaBTC may revise these terms of service at any time without notice. By using this platform, you are agreeing to be bound by the then-current version of these terms of service.
              </p>
              </div>

             <div>
               <li className="font-bold text-xl pt-7">
              Governing Law
              </li>
              <p className=" pt-4 text-gray-700">
                These terms and conditions are governed by and construed in accordance with the laws of Nigeria, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
              </p>
             </div>

              <div>
                <li className="font-bold text-xl pt-7">
              Contact Information
              </li>
              <p className=" pt-4 text-gray-700">
                If you have any questions about these Terms of Service, please contact us at
              </p>
              <ul className=" ml-6 pt-4 text-gray-700">
                <li>Email: abubakarsamad26.com</li>
                <li className="">Phone: +234 705 752 6067</li>
                <li className="">Address: Lagos, Nigeria</li>
              </ul>
              </div>
            </ol>
          </div>
          </div>

          <footer className="text-center py-10 text-orange-500 hover:text-orange-600 font-bold" onClick={() => (navigate("/Landing"), window.scrollTo(0, 0))}>
        Return to Homepage
         </footer>

        </div>
      </main>
      
    </div>
  )
}

export default TermServices
