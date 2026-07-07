import React from "react";
import { XCircle, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";
import { div } from "framer-motion/client";
import Header from "../Components/Header";

function PaymentFailed() {
  return (
   <div>
    <Header/>
     <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-rose-100 flex items-center justify-center p-5">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 text-center border border-red-100">

        {/* Failed Icon */}
        <div className="flex justify-center">
          <div className="bg-red-100 p-5 rounded-full animate-pulse">
            <XCircle size={70} className="text-red-600" />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-gray-800 mt-6">
          Payment Failed
        </h1>

        {/* Description */}
        <p className="text-gray-500 mt-3 leading-relaxed">
          Unfortunately, we couldn't process your payment.
          Please verify your payment details and try again.
        </p>

        {/* Error Details */}
        <div className="bg-red-50 rounded-xl mt-6 p-4 text-left space-y-2">

          <div className="flex justify-between">
            <span className="text-gray-500">Status</span>
            <span className="font-semibold text-red-600">
              Failed
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Reason</span>
            <span className="font-semibold">
              Payment Cancelled
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Reference</span>
            <span className="font-semibold">
              #TXN872394
            </span>
          </div>

        </div>

        {/* Buttons */}
        <div className="mt-8 space-y-3">

          <button className="w-full bg-red-600 hover:bg-red-700 transition-all duration-300 text-white py-3 rounded-xl flex justify-center items-center gap-2 font-semibold shadow-lg hover:shadow-xl">
            <RefreshCw size={18} />
            Try Again
          </button>

          <Link to="/">
            <button className="w-full border border-gray-300 hover:bg-gray-100 transition-all duration-300 py-3 rounded-xl font-semibold">
              Back to Home
            </button>
          </Link>

        </div>
      </div>
    </div>
   </div>
  );
}

export default PaymentFailed;