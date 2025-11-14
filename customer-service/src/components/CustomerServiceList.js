import React from 'react';
import './CustomerServiceList.css';

const CustomerServiceList = ({ customers, fetchCustomers, setEditingCustomer }) => {
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/customers/${id}`, { method: 'DELETE' });
      fetchCustomers();
    } catch (error) {
      console.error('Error deleting customer:', error);
    }
  };

  return (
    <div className="customer-list-container">
      <h2>Customer Records</h2>
      {customers.length === 0 ? (
        <p className="no-data">No customers found.</p>
      ) : (
        <div className="customer-grid">
          {customers.map((customer) => (
            <div key={customer.customerId} className="customer-card">
              <h3 className="customer-name">{customer.customerName}</h3>
              <p><strong>Email:</strong> {customer.email}</p>
              <p><strong>City:</strong> {customer.city}</p>
              <p><strong>Phone:</strong> {customer.phone}</p>
              <p><strong>Purchase Details:</strong> {customer.purchaseDetails}</p>
              <div className="card-buttons">
                <button className="edit-btn" onClick={() => setEditingCustomer(customer)}>Edit</button>
                <button className="delete-btn" onClick={() => handleDelete(customer.customerId)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomerServiceList;
