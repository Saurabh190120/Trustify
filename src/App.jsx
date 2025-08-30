import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DefaultPage from './components/Defaultpage'
import AddCustomer from './components/AddCustomer'
import CustomerList from './components/CustomerList'
const App = () => {
  return (
   <Router>
      <Routes>
        <Route path="/" element={<DefaultPage />} />
        <Route path="/add-customer" element={<AddCustomer />} />
        <Route path="/customer-list" element={<CustomerList />} />
      </Routes>
    </Router>
  )
}

export default App