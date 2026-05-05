import React from "react";
import "../Style/Dashboard.css";

function Dashboard() {
  const cards = [
    { title: "TOTAL INSTALLED", icon: "📊", content: "Installation" },
    { title: "PENDING", icon: "⏳", content: "Waiting" },
    { title: "CAPTURED", icon: "✅", content: "Completed" },
    { title: "ESCALATED", icon: "⚠️", content: "Issues" },
  ];

  const data = [
    { id: 1, name: "John Doe", meter: "MT12345", status: "Installed" },
    { id: 2, name: "Jane Smith", meter: "MT67890", status: "Pending" },
    { id: 3, name: "Bob Brown", meter: "MT24680", status: "Escalated" },
  ];

  return (
    <div className="container3">
      {/* Header and Logout button */}
      <div className="card1">
        <div className="header">
          <div>
            <h1>Dashboard</h1>
            <p>Disrep Meters Installation Overviews</p>
          </div>

          <div className="buttons">
            <button className="button">Logout</button>
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="section">
        <div className="flex-container">
          {cards.map((card, index) => (
            <div key={index} className="card">
                <div className="card-body">
                <p>{card.title}</p>
                <p>{card.icon}</p>
                <p>{card.content}</p>
                </div>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        {/* Heading */}
        <div className="header">
          <h3>Meter Data</h3>
          <div className="flex-container">
            <button className="button2">Excel</button>
            <button className="button1">CSV</button>
          </div>
        </div>

        {/* Search bar and filter button */}
        <div className="card">
            <h3>Meter Number</h3>
            <input type="text" placeholder="Search..." className="search-input" />
            <div className="flex-container">
            <button className="search-button">Search</button>
            <button className="search-button1">Filter</button>
            </div>
        </div>

        <div className="card">
          <table className="custom-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Customer Name</th>
                <th>Meter Number</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.meter}</td>
                  <td>{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard
  