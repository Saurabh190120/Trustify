import React from "react";
import { useNavigate } from "react-router-dom";

const DefaultPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-10 flex flex-col items-center gap-6">
        <h1 className="text-2xl font-bold text-gray-800">Customer Dashboard</h1>
        
        <div className="flex gap-6">
          <button
            onClick={() => navigate("/add-customer")}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow hover:bg-blue-700 transition"
          >
            Add Customer
          </button>

          <button
            onClick={() => navigate("/customer-list")}
            className="px-6 py-3 bg-green-600 text-white font-semibold rounded-xl shadow hover:bg-green-700 transition"
          >
            Customer List
          </button>
        </div>
      </div>
    </div>
  );
};

export default DefaultPage;
