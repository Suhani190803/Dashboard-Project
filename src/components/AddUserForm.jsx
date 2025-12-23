
import { useState, useEffect } from "react";

function AddUserForm({ onAddUser, editUser, onUpdateUser }) {
    useEffect(() => {
    if (editUser) {
    setFormData(editUser);
   }
   }, [editUser]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "User",
    status: "Active",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  if (!formData.name || !formData.email) return;

  if (editUser) {
    onUpdateUser(formData);
  } else {
    onAddUser(formData);
  }


    // reset form
    setFormData({
      name: "",
      email: "",
      role: "User",
      status: "Active",
    });
  };

  return (
    <div className="bg-white p-6 rounded shadow mb-8">
      <h3 className="text-xl font-semibold mb-4">Add New User</h3>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option>User</option>
          <option>Admin</option>
        </select>

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option>Active</option>
          <option>Inactive</option>
        </select>

        <button type="submit">
     {editUser ? "Update User" : "Add User"}
        </button>
      </form>
    </div>
  );
}

export default AddUserForm;
