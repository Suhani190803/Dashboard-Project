import { useState } from "react";

function Orders() {
  const [orders, setOrders] = useState([
    {
      id: 1,
      orderId: "ORD001",
      customer: "Rahul",
      amount: 1200,
      status: "Completed",
    },
    {
      id: 2,
      orderId: "ORD002",
      customer: "Anjali",
      amount: 850,
      status: "Pending",
    },
  ]);

  const deleteOrder = (id) => {
    setOrders(orders.filter((order) => order.id !== id));
  };

  return (
    <div className="flex-1 p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Orders</h1>

      <div className="bg-white p-6 rounded shadow overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3">Order ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t">
                <td className="p-3">{order.orderId}</td>
                <td className="p-3">{order.customer}</td>
                <td className="p-3">₹{order.amount}</td>
                <td
                  className={`p-3 font-semibold ${
                    order.status === "Completed"
                      ? "text-green-600"
                      : "text-orange-500"
                  }`}
                >
                  {order.status}
                </td>
                <td className="p-3">
                  <button
                    onClick={() => deleteOrder(order.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Orders;
