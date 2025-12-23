

function UsersTable({ users = [], onDelete ,onEdit }) {
  return (
    <div className="mt-10 bg-white p-6 rounded-lg shadow overflow-x-auto">
      <h3 className="text-xl font-semibold mb-4">Users List</h3>

      <table className="w-full min-w-[700px] border-collapse">
        <thead>
          <tr className="bg-gray-100 text-left text-sm font-semibold text-gray-600">
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Role</th>
            <th className="p-3">Status</th>
            <th className="p-3">Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user, index) => (
            <tr
              key={index}
              className="border-b hover:bg-gray-50 transition"
            >
              <td className="p-3 font-medium text-gray-800">
                {user.name}
              </td>

              <td className="p-3 text-gray-600">
                {user.email}
              </td>

              <td className="p-3">
                <span className="px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-700">
                  {user.role}
                </span>
              </td>

              <td className="p-3">
                <span
                  className={`px-3 py-1 text-sm rounded-full font-semibold ${
                    user.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {user.status}
                </span>
              </td>

              <td className="p-3">
                <button
                  onClick={() => onDelete(index)}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Delete
                </button>
                <button
               onClick={() => onEdit(index)}
                className="bg-yellow-400 text-white px-3 py-1 rounded mr-2"
                >
              Edit
              </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UsersTable;
