import React from "react";
import { CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../Components/Header";

function PaymentSuccess() {
  return (
   <div>
    <Header/>
     <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-100 flex items-center justify-center p-5">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 text-center border border-green-100">

        {/* Success Icon */}
        <div className="flex justify-center">
          <div className="bg-green-100 p-5 rounded-full animate-bounce">
            <CheckCircle size={70} className="text-green-600" />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-gray-800 mt-6">
          Payment Successful!
        </h1>

        {/* Description */}
        <p className="text-gray-500 mt-3 leading-relaxed">
          Thank you! Your payment has been processed successfully.
          Your order is now confirmed.
        </p>

        {/* Transaction Details */}
        <div className="bg-green-50 rounded-xl mt-6 p-4 text-left space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-500">Transaction ID</span>
            <span className="font-semibold">#TXN872394</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Amount</span>
            <span className="font-semibold text-green-600">₹2,500</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Status</span>
            <span className="font-semibold text-green-600">
              Success
            </span>
          </div>
        </div>

        {/* Button */}
        <Link to="/">
          <button className="mt-8 w-full bg-green-600 hover:bg-green-700 transition-all duration-300 text-white py-3 rounded-xl flex items-center justify-center gap-2 font-semibold shadow-lg hover:shadow-xl">
            Go to Home
            <ArrowRight size={18} />
          </button>
        </Link>
      </div>
    </div>
   </div>
  );
}

export default PaymentSuccess;