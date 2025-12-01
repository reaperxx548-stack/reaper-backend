import React, { useEffect, useState } from "react";
import axios from "axios";

const Orders = () => {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/orders");
        setOrders(res.data);
      } catch (err) {
        console.log("Orders Load Error:", err);
      }
    };

    loadOrders();
  }, []);

  return (
    <div className="pt-20 px-6 min-h-screen">
      <h1 className="text-3xl font-bold text-reaper-gold mb-6">
        Orders Management
      </h1>

      {orders.length === 0 ? (
        <p className="text-gray-400 text-lg">No orders yet.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order, index) => (
            <div
              key={order._id}
              className="bg-black/40 p-5 rounded-lg border border-gray-700"
            >
              <h2 className="text-xl font-semibold text-reaper-gold">
                Order #{order._id.slice(-6)}
              </h2>

              <p className="text-gray-300">
                <strong>Name:</strong> {order.name}
              </p>
              <p className="text-gray-300">
                <strong>Phone:</strong> {order.phone}
              </p>
              <p className="text-gray-300">
                <strong>Address:</strong> {order.address}
              </p>
              <p className="text-gray-300">
                <strong>City:</strong> {order.city}
              </p>

              <h3 className="text-lg mt-3 text-reaper-gold">Items</h3>
              <ul className="list-disc ml-6 text-gray-300">
                {order.items.map((item: any, i: number) => (
                  <li key={i}>
                    {item.name} — {item.size} — {item.color} × {item.quantity}
                  </li>
                ))}
              </ul>

              <p className="mt-3 text-xl text-white">
                <strong>Total:</strong> EGP {order.total}
              </p>

              <p className="text-gray-400 text-sm mt-2">
                Ordered at: {new Date(order.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
