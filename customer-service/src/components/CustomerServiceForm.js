import React, { useState, useEffect } from 'react';
import './CustomerServiceForm.css';

const CustomerServiceForm = ({ fetchCustomers, editingCustomer, setEditingCustomer }) => {
  const [customerName, setCustomerName] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [purchaseDetails, setPurchaseDetails] = useState('');

  useEffect(() => {
    if (editingCustomer) {
      setCustomerName(editingCustomer.customerName);
      setCity(editingCustomer.city);
      setPhone(editingCustomer.phone);
      setEmail(editingCustomer.email);
      setPurchaseDetails(editingCustomer.purchaseDetails);
    } else {
      setCustomerName('');
      setCity('');
      setPhone('');
      setEmail('');
      setPurchaseDetails('');
    }
  }, [editingCustomer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const customer = { customerName, city, phone, email, purchaseDetails };

    try {
      if (editingCustomer) {
        await fetch(`http://localhost:8080/customers/${editingCustomer.customerId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(customer),
        });
      } else {
        await fetch('http://localhost:8080/customers', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(customer),
        });
      }
      fetchCustomers();
      setEditingCustomer(null);
    } catch (error) {
      console.error('Error saving customer:', error);
    }
  };

  return (
    <div className="form-container">
      <h2>{editingCustomer ? 'Edit Customer' : 'Add Customer'}</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Customer Name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} required />
        <input type="text" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} required />
        <input type="text" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} required />
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <textarea placeholder="Purchase Details" value={purchaseDetails} onChange={(e) => setPurchaseDetails(e.target.value)} required />
        <button type="submit">{editingCustomer ? 'Update Customer' : 'Add Customer'}</button>
      </form>
    </div>
  );
};

export default CustomerServiceForm;
