import React, { useState, useEffect } from 'react';
import './App.css';
import CustomerServiceForm from './components/CustomerServiceForm';
import CustomerServiceList from './components/CustomerServiceList';

const App = () => {
  const [customers, setCustomers] = useState([]);
  const [editingCustomer, setEditingCustomer] = useState(null);

  const fetchCustomers = async () => {
    try {
      const response = await fetch('http://localhost:8080/customers');
      const data = await response.json();
      setCustomers(data);
    } catch (error) {
      console.error('Error fetching customers:', error);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <div className="App">
      <h1>Customer Service Management</h1>
      <CustomerServiceForm
        fetchCustomers={fetchCustomers}
        editingCustomer={editingCustomer}
        setEditingCustomer={setEditingCustomer}
      />
      <CustomerServiceList
        customers={customers}
        fetchCustomers={fetchCustomers}
        setEditingCustomer={setEditingCustomer}
      />
    </div>
  );
};

export default App;
