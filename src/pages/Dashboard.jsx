import { useState } from "react";
import UsersTable from "../components/UsersTable";
import AddUserForm from "../components/AddUserForm";

function Dashboard() {
  // USERS STATE (Single Source of Truth for Dashboard)
  const [users, setUsers] = useState([
    { name: "Rahul", email: "rahul@gmail.com", role: "Admin", status: "Active" },
    { name: "Anjali", email: "anjali@gmail.com", role: "User", status: "Inactive" },
    { name: "Suresh", email: "suresh@gmail.com", role: "User", status: "Active" },
  ]);

  // EDIT STATES
  const [editIndex, setEditIndex] = useState(null);
  const [editUserData, setEditUserData] = useState(null);

  // START EDIT
  const startEditUser = (index) => {
    setEditIndex(index);
    setEditUserData(users[index]);
  };

  // UPDATE USER
  const updateUser = (updatedUser) => {
    const updatedUsers = users.map((user, index) =>
      index === editIndex ? updatedUser : user
    );
    setUsers(updatedUsers);
    setEditIndex(null);
    setEditUserData(null);
  };

  // DELETE USER
  const deleteUser = (index) => {
    setUsers(users.filter((_, i) => i !== index));
  };

  // ADD USER
  const addUser = (newUser) => {
    setUsers([...users, newUser]);
  };

  // SMART DASHBOARD COUNTS
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.status === "Active").length;
  const inactiveUsers = users.filter(u => u.status === "Inactive").length;

  return (
    <div className="flex-1 p-8 bg-gray-100 min-h-screen">
      {/* PAGE TITLE */}
      <h2 className="text-3xl font-semibold mb-6">Dashboard</h2>

      {/* ADD / UPDATE USER FORM (SINGLE TIME ONLY) */}
      <AddUserForm
        onAddUser={addUser}
        editUser={editUserData}
        onUpdateUser={updateUser}
      />

      {/*  SMART CARDS SECTION */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-gray-500">Total Users</h3>
          <p className="text-2xl font-bold">{totalUsers}</p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-gray-500">Active Users</h3>
          <p className="text-2xl font-bold text-green-600">
            {activeUsers}
          </p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-gray-500">Inactive Users</h3>
          <p className="text-2xl font-bold text-red-500">
            {inactiveUsers}
          </p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-gray-500">Orders</h3>
          <p className="text-2xl font-bold">320</p>
        </div>
      </div>

      {/* USERS TABLE */}
      <UsersTable
        users={users}
        onDelete={deleteUser}
        onEdit={startEditUser}
      />
    </div>
  );
}

export default Dashboard;
