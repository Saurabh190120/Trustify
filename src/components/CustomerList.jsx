import React, { useEffect, useState } from "react";
import axios from "axios";

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/customers").then((res) => {
      setCustomers(res.data);
    });
  }, []);


  const sendReminder = async (c1,c2) => {
  try {
    const response = await fetch("http://localhost:5000/send-sms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        number: c1,  // 👈 customer.mobile should exist
        message: `Hello ${c2}, this is a reminder!`
      })
    });

    const data = await response.json();
    if (response.ok) {
      alert("✅ SMS sent successfully!");
    } else {
      alert("❌ Error: " + data.error);
    }
  } catch (err) {
    console.log(err);
    alert("❌ Server error, check console");
  }
};



  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Customer List</h2>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Name</th>
            <th className="p-2">Mobile</th>
            <th className="p-2">Amount</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((c) => (
            <tr key={c.id} className="border-t">
              <td className="p-2">{c.name}</td>
              <td className="p-2">{c.mobile}</td>
              <td className="p-2">{c.amount}</td>
              <td className="p-2">
                <button
                  className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
                  onClick={() => sendReminder(c.mobile, c.name)}
                >
                  Send Reminder
                </button>
                <button className="bg-yellow-500 text-white px-3 py-1 rounded mr-2">
                  Edit
                </button>
                <button className="bg-red-500 text-white px-3 py-1 rounded">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerList;
