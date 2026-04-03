import { useNavigate } from "react-router-dom"
import { ArrowLeft } from "lucide-react"

const PrivacyPolicy = () => {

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
            <h1 className=" font-bold text-4xl">Privacy Policy</h1>
          <p className="pt-4 text-gray-700 ">Last updated: March 30, 2026</p>
          </div>

          <div className=" border-1 border-gray-300 mt-7 py-7 px-7 rounded-2xl bg-white">
            <ol className="list-decimal list-inside ">
              <div>
                <li className="font-bold text-xl ">
                Introduction
              </li>
               <p className="pt-4 text-gray-700">
                NairaBTC ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our cryptocurrency trading platform. Please read this privacy policy carefully.
              </p>
              </div>

              <div>
                <li className="font-bold text-xl pt-7">
              Information We Collect
              </li>
              <p className=" pt-4 text-gray-700">
                We collect information that you provide directly to us, including:
              </p>

              <ul className="list-disc list-inside ml-6  pt-4 text-gray-700 font-bold">
                <li>
                  Personal Information: <span className="font-normal">Name, email address, phone number, date of birth, and residential address</span>
              </li>
              <li className="pt-2">
                  Identity Verification: <span className="font-normal">Government-issued ID, passport, driver's license, or other identification documents</span>
              </li>
              <li className="pt-2">
                  Financial Information: <span className="font-normal">Bank account details, transaction history, and wallet addresses</span>
              </li>
              <li className="pt-2">
                  Usage Data: <span className="font-normal">Bank account details, transaction history, and wallet addresses</span>
              </li>
              <li className="pt-2">
                  Communications: <span className="font-normal">Records of your communications with our customer support team</span>
              </li>
              </ul>
              </div>

             <div>
               <li className="font-bold text-xl pt-7">
              How We Use Your Information
              </li>
               <p className=" pt-4 text-gray-700">
                We use the information we collect for various purposes, including:
              </p>
              <ul className="list-disc list-inside ml-6 pt-4 text-gray-700">
                <li>
                  To provide, maintain, and improve our services
              </li>
              <li className="pt-2">
                  To process your transactions and send transaction confirmations
              </li>
              <li className="pt-2">
                  To verify your identity and comply with KYC/AML regulations
              </li>
              <li className="pt-2">
                  To detect, prevent, and address fraud, security, or technical issues
              </li>
              <li className="pt-2">
                 To respond to your comments, questions, and customer service request
              </li>
              <li className="pt-2">
                 To send you technical notices, updates, and security alerts
              </li>
              <li className="pt-2">
                 To communicate with you about products, services, and promotional offers
              </li>
              <li className="pt-2">
                 To monitor and analyze usage patterns and trends
              </li>
              </ul>
             </div>

              <div>
                <li className="font-bold text-xl pt-7">
              Information Sharing and Disclosure
              </li>
              <p className=" pt-4 text-gray-700">
                We may share your information in the following circumstances:
              </p>
              <ul className="list-disc list-inside ml-6  pt-4 text-gray-700 font-bold">
                <li>
                  Compliance with Laws: <span className="font-normal"> When required by law, regulation, or legal process</span>
              </li>
              <li className="pt-2">
                  Service Providers: <span className="font-normal">With third-party vendors who perform services on our behalf</span>
              </li>
              <li className="pt-2">
                  Business Transfers: <span className="font-normal">In connection with any merger, sale of company assets, or acquisition</span>
              </li>
              <li className="pt-2">
                 Protection of Rights: <span className="font-normal">To protect the rights, property, or safety of NairaBTC, our users, or the public</span>
              </li>
              <li className="pt-2">
                  With Your Consent: <span className="font-normal">When you have given us explicit permission to share your information</span>
              </li>
              </ul>
              </div>

              <div>
                <li className="font-bold text-xl pt-7">
               Data Security
              </li>
              <p className=" pt-4 text-gray-700">
                We implement appropriate technical and organizational measures to protect your personal information, including:
              </p>
              <ul className="list-disc list-inside ml-6 pt-4 text-gray-700">
                <li>
                  Encryption of sensitive data in transit and at rest
              </li>
              <li className="pt-2">
                  Regular security assessments and penetration testing
              </li>
              <li className="pt-2">
                  Restricted access to personal information on a need-to-know basis
              </li>
              <li className="pt-2">
                  Multi-factor authentication for account access
              </li>
              <li className="pt-2">
                 Regular monitoring for suspicious activities
              </li>
              </ul>
              <p className=" pt-4 text-gray-700">
                However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
              </p>
              </div>
              
              <div>
                <li className="font-bold text-xl pt-7">
                Data Retention
              </li>
              <p className=" pt-4 text-gray-700">
                We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law. When we no longer need your information, we will securely delete or anonymize it.
              </p>
              </div>

             <div>
                <li className="font-bold text-xl pt-7">
              Your Rights and Choices
              </li>
              <p className=" pt-4 text-gray-700">
                Depending on your location, you may have certain rights regarding your personal information:
              </p>
              <ul className="list-disc list-inside ml-6  pt-4 text-gray-700 font-bold">
                <li>
                  Access: <span className="font-normal">Request access to your personal information</span>
              </li>
              <li className="pt-2">
                 Correction: <span className="font-normal">Request correction of inaccurate information</span>
              </li>
              <li className="pt-2">
                  Deletion: <span className="font-normal">Request deletion of your personal information</span>
              </li>
              <li className="pt-2">
                 Portability: <span className="font-normal">Request a copy of your data in a portable format</span>
              </li>
              <li className="pt-2">
                  Objection: <span className="font-normal">Object to processing of your information</span>
              </li>
              <li className="pt-2">
                  Restriction: <span className="font-normal">Request restriction of processing</span>
              </li>
              <li className="pt-2">
                  Withdraw Consent: <span className="font-normal">Withdraw consent where processing is based on consent</span>
              </li>
              </ul>
              </div>

              <div>
                <li className="font-bold text-xl pt-7">
              Cookies and Tracking Technologies
              </li>
              <p className=" pt-4 text-gray-700">We use cookies and similar tracking technologies to collect and track information about your use of our platform. Cookies are small data files stored on your device. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our platform
              </p>
              </div>

              <div>
                <li className="font-bold text-xl pt-7">
              Third-Party Links
              </li>
              <p className=" pt-4 text-gray-700">
                Our platform may contain links to third-party websites or services that are not operated by us. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.
              </p>
              </div>

              <div>
                <li className="font-bold text-xl pt-7">
              Children's Privacy
              </li>
              <p className=" pt-4 text-gray-700">
                Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children under 18. If we become aware that a child under 18 has provided us with personal information, we will take steps to delete such information.
              </p>
              </div>

             <div>
               <li className="font-bold text-xl pt-7">
              International Data Transfers
              </li>
              <p className=" pt-4 text-gray-700">
                Your information may be transferred to and maintained on servers located outside of your country, where data protection laws may differ. By using our services, you consent to the transfer of your information to countries outside of your country of residence.
              </p>
             </div>

             <div>
               <li className="font-bold text-xl pt-7">
              Changes to This Privacy Policy
              </li>
              <p className=" pt-4 text-gray-700">
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date. You are advised to review this Privacy Policy periodically for any changes.
              </p>
             </div>

              <div>
                <li className="font-bold text-xl pt-7">
              Contact Us
              </li>
              <p className=" pt-4 text-gray-700">
                If you have any questions about this Privacy Policy or our data practices, please contact us at:
              </p>
              <ul className=" ml-6 pt-4 text-gray-700">
                <li>Email: abubakarsamad26.com</li>
                <li className="">Phone: +234 705 752 6067</li>
                <li className="">Address: Lagos, Nigeria</li>
              </ul>
              </div>

              <div>
               <li className="font-bold text-xl pt-7">
              Regulatory Compliance
              </li>
              <p className=" pt-4 text-gray-700">
                NairaBTC complies with applicable Nigerian data protection laws and regulations, including the Nigeria Data Protection Regulation (NDPR). We are committed to protecting your privacy rights and ensuring the security of your personal information in accordance with these regulations.
              </p>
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

export default PrivacyPolicy
