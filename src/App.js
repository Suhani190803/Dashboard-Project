import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Orders from "./pages/Orders";
import Settings from "./pages/Settings";

function App() {
  const [users, setUsers] = useState([
  {
    id: 1,
    name: "Rahul",
    email: "rahul@gmail.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: 2,
    name: "Anjali",
    email: "anjali@gmail.com",
    role: "User",
    status: "Inactive",
  },
  {
    id: 3,
    name: "Suresh",
    email: "suresh@gmail.com",
    role: "User",
    status: "Active",
  },
]);


  const [orders, setOrders] = useState([
    { id: 1, amount: 1200 },
    { id: 2, amount: 850 },
  ]);

  return (
    <BrowserRouter>
      <div className="flex min-h-screen">
        <Sidebar />

        <Routes>
          <Route
            path="/"
            element={<Dashboard users={users} orders={orders} />}
          />

          <Route
            path="/users"
            element={<Users users={users} setUsers={setUsers} />}
          />

          <Route
            path="/orders"
            element={<Orders orders={orders} setOrders={setOrders} />}
          />

          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
