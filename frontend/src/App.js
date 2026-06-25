import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  // 🔑 Active Role State (VENDOR or ADMIN)
  const [currentRole, setCurrentRole] = useState('VENDOR');

  // Inventory & Orders States
  const [equipmentList, setEquipmentList] = useState([]);
  const [name, setName] = useState('');
  const [modelNumber, setModelNumber] = useState('');
  const [vendorName, setVendorName] = useState('');
  const [price, setPrice] = useState('');
  const [stockQuantity, setStockQuantity] = useState('');

  const [ordersList, setOrdersList] = useState([]);
  const [orderEquipmentId, setOrderEquipmentId] = useState('');
  const [hospitalAdminId, setHospitalAdminId] = useState('');
  const [orderQuantity, setOrderQuantity] = useState('');

  const fetchEquipment = () => {
    fetch('http://localhost:8080/api/equipment')
        .then(response => response.json())
        .then(data => setEquipmentList(data))
        .catch(error => console.error("Error fetching equipment:", error));
  };

  const fetchOrders = () => {
    fetch('http://localhost:8080/api/orders')
        .then(response => response.json())
        .then(data => setOrdersList(data))
        .catch(error => console.error("Error fetching orders:", error));
  };

  useEffect(() => {
    fetchEquipment();
    fetchOrders();
  }, []);

  const handleAddEquipment = (e) => {
    e.preventDefault();
    const newEquipment = { name, modelNumber, vendorName, price: parseFloat(price), stockQuantity: parseInt(stockQuantity) };
    fetch('http://localhost:8080/api/equipment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newEquipment)
    })
        .then(response => response.json())
        .then(() => {
          setName(''); setModelNumber(''); setVendorName(''); setPrice(''); setStockQuantity('');
          fetchEquipment();
        })
        .catch(error => console.error("Error adding equipment:", error));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const newOrder = { equipmentId: parseInt(orderEquipmentId), hospitalAdminId: parseInt(hospitalAdminId), orderQuantity: parseInt(orderQuantity) };
    fetch('http://localhost:8080/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newOrder)
    })
        .then(response => {
          if (!response.ok) throw new Error("Order failed! Check stock availability.");
          return response.json();
        })
        .then(() => {
          setOrderEquipmentId(''); setHospitalAdminId(''); setOrderQuantity('');
          fetchEquipment();
          fetchOrders();
        })
        .catch(error => alert(error.message));
  };

  return (
      <div className="App" style={{ padding: '20px', fontFamily: 'Arial', maxWidth: '900px', margin: '0 auto' }}>
        <h2>🏥 MediMarket - B2B Procurement Platform</h2>

        {/* 🔑 Role Selector Toggle Bar */}
        <div style={{ background: '#333', padding: '12px', borderRadius: '6px', marginBottom: '25px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'white' }}>
          <span style={{ fontWeight: 'bold' }}>👤 Current Session Role: <span style={{ color: currentRole === 'VENDOR' ? '#4CAF50' : '#FF9800' }}>{currentRole}</span></span>
          <div>
            <button onClick={() => setCurrentRole('VENDOR')} style={{ marginRight: '10px', padding: '6px 12px', background: currentRole === 'VENDOR' ? '#4CAF50' : '#555', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
              Vendor Portal
            </button>
            <button onClick={() => setCurrentRole('ADMIN')} style={{ padding: '6px 12px', background: currentRole === 'ADMIN' ? '#FF9800' : '#555', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
              Hospital Admin Portal
            </button>
          </div>
        </div>

        {/* 🧭 STRICT PARTITION LOGIC */}
        {currentRole === 'VENDOR' ? (
            /* 🏭 VENDOR VIEW */
            <div>
              <div style={{ background: '#f9f9f9', padding: '20px', borderRadius: '8px', boxShadow: '0px 0px 5px #ddd', textAlign: 'left', marginBottom: '25px' }}>
                <h3 style={{ marginTop: 0, color: '#4CAF50' }}>🏭 Vendor Console - Supply Logistics</h3>
                <form onSubmit={handleAddEquipment}>
                  <input type="text" placeholder="Equipment Name" value={name} onChange={(e) => setName(e.target.value)} required style={{ width: '97%', padding: '6px', marginBottom: '10px' }} />
                  <input type="text" placeholder="Model Number" value={modelNumber} onChange={(e) => setModelNumber(e.target.value)} required style={{ width: '97%', padding: '6px', marginBottom: '10px' }} />
                  <input type="text" placeholder="Vendor Name" value={vendorName} onChange={(e) => setVendorName(e.target.value)} required style={{ width: '97%', padding: '6px', marginBottom: '10px' }} />
                  <input type="number" placeholder="Price (INR)" value={price} onChange={(e) => setPrice(e.target.value)} required style={{ width: '97%', padding: '6px', marginBottom: '10px' }} />
                  <input type="number" placeholder="Stock Quantity" value={stockQuantity} onChange={(e) => setStockQuantity(e.target.value)} required style={{ width: '97%', padding: '6px', marginBottom: '15px' }} />
                  <button type="submit" style={{ padding: '8px 16px', background: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Publish to Catalog</button>
                </form>
              </div>

              <h3>📦 Your Active Catalog Items</h3>
              <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead style={{ backgroundColor: '#f2f2f2' }}>
                <tr><th>ID</th><th>Name</th><th>Model</th><th>Vendor</th><th>Price</th><th>Available Stock</th></tr>
                </thead>
                <tbody>
                {equipmentList.map(item => (
                    <tr key={item.id}><td>{item.id}</td><td>{item.name}</td><td>{item.modelNumber}</td><td>{item.vendorName}</td><td>₹{item.price.toLocaleString()}</td><td>{item.stockQuantity}</td></tr>
                ))}
                </tbody>
              </table>
            </div>
        ) : (
            /* 🏥 HOSPITAL ADMIN VIEW */
            <div>
              <div style={{ background: '#fff9e6', padding: '20px', borderRadius: '8px', boxShadow: '0px 0px 5px #ddd', textAlign: 'left', marginBottom: '25px' }}>
                <h3 style={{ marginTop: 0, color: '#b38600' }}>🏥 Hospital Procurement Officer Desk</h3>
                <form onSubmit={handlePlaceOrder}>
                  <input type="number" placeholder="Enter Target Equipment ID" value={orderEquipmentId} onChange={(e) => setOrderEquipmentId(e.target.value)} required style={{ width: '97%', padding: '6px', marginBottom: '10px' }} />
                  <input type="number" placeholder="Your Admin ID" value={hospitalAdminId} onChange={(e) => setHospitalAdminId(e.target.value)} required style={{ width: '97%', padding: '6px', marginBottom: '10px' }} />
                  <input type="number" placeholder="Required Quantity" value={orderQuantity} onChange={(e) => setOrderQuantity(e.target.value)} required style={{ width: '97%', padding: '6px', marginBottom: '15px' }} />
                  <button type="submit" style={{ padding: '8px 16px', background: '#FF9800', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Authorize B2B Purchase Order</button>
                </form>
              </div>

              <h3>📦 Market Equipment Catalog (Browse Mode)</h3>
              <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', marginBottom: '30px' }}>
                <thead style={{ backgroundColor: '#f2f2f2' }}>
                <tr><th>ID</th><th>Name</th><th>Model</th><th>Vendor</th><th>Price</th><th>Stock Status</th></tr>
                </thead>
                <tbody>
                {equipmentList.map(item => (
                    <tr key={item.id}><td>{item.id}</td><td>{item.name}</td><td>{item.modelNumber}</td><td>{item.vendorName}</td><td>₹{item.price.toLocaleString()}</td><td>{item.stockQuantity > 0 ? `${item.stockQuantity} units left` : 'Out of Stock'}</td></tr>
                ))}
                </tbody>
              </table>

              <h3>📋 Internal Procurement Order Audits</h3>
              <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead style={{ backgroundColor: '#e6f2ff' }}>
                <tr><th>Order ID</th><th>Equipment ID</th><th>Authorized Admin ID</th><th>Qty Ordered</th><th>Total Gross Liability</th><th>Status</th></tr>
                </thead>
                <tbody>
                {ordersList.map(order => (
                    <tr key={order.id}><td>{order.id}</td><td>{order.equipmentId}</td><td>{order.hospitalAdminId}</td><td>{order.orderQuantity}</td><td>₹{order.totalAmount.toLocaleString()}</td><td style={{ fontWeight: 'bold', color: 'green' }}>{order.orderStatus}</td></tr>
                ))}
                </tbody>
              </table>
            </div>
        )}
      </div>
  );
}

export default App;