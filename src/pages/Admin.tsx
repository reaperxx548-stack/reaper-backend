import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Edit, Trash2, X } from "lucide-react";
import { useStore } from "../store/useStore";
import toast from "react-hot-toast";
import axios from "axios";
import { Product } from "../types";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const FIXED_SIZES = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"];

// ================================
//  ⭐ THE REAL BACKEND URL (LOCALHOST ONLY)
// ================================
const API_BASE = "http://localhost:5000";

const Admin = () => {
  const {
    products,
    fetchProducts,
    addProduct,
    updateProduct,
    deleteProduct,
  } = useStore();

  const [activeTab, setActiveTab] =
    useState<"dashboard" | "products" | "orders">("dashboard");

  const [orders, setOrders] = useState<any[]>([]);

  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    category: "",
    description: "",
  });

  const [images, setImages] = useState<string[]>([]);
  const [newImageURL, setNewImageURL] = useState("");

  const [sizes, setSizes] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [newColorHex, setNewColorHex] = useState("#000000");

  const [bestSelling, setBestSelling] = useState(false);
  const [newArrival, setNewArrival] = useState(false);
  const [discount, setDiscount] = useState(0);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/orders`);
        setOrders(res.data);
      } catch (err) {
        console.log("Orders Load Error:", err);
      }
    };

    if (activeTab === "orders") loadOrders();
  }, [activeTab]);

  const sendWhatsAppManual = async (orderId: string) => {
    try {
      await axios.post(`${API_BASE}/api/orders/${orderId}/send-message`);
      toast.success("WhatsApp message sent!");
    } catch (err) {
      toast.error("Failed to send WhatsApp message");
    }
  };

  const deleteOrder = async (id: string) => {
    if (!window.confirm("هل تريد حذف هذا الأوردر نهائيًا؟")) return;

    try {
      await axios.delete(`${API_BASE}/api/orders/${id}`);
      const refreshed = await axios.get(`${API_BASE}/api/orders`);
      setOrders(refreshed.data);
      toast.success("Order Deleted Successfully");
    } catch (error: any) {
      toast.error("Failed to delete order");
    }
  };

  const exportOrdersToExcel = () => {
    if (!orders || orders.length === 0) {
      toast.error("No orders to export");
      return;
    }

    const excelData = orders.map((order) => ({
      Order_ID: order._id,
      Customer_Name: order.name,
      Phone: order.phone,
      Address: order.address,
      City: order.city,
      Payment_Method: order.paymentMethod,
      Total: order.total,
      Status: order.status,
      Created_At: new Date(order.createdAt).toLocaleString(),

      First_Item_Name: order.items[0]?.name || "",
      First_Item_Size: order.items[0]?.size || "",
      First_Item_Color: order.items[0]?.color || "",
      First_Item_Qty: order.items[0]?.quantity || "",
    }));

    const ws = XLSX.utils.json_to_sheet(excelData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Orders");

    const excelBuffer = XLSX.write(wb, { type: "array", bookType: "xlsx" });

    const file = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(file, "orders.xlsx");
  };

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        title: editingProduct.name || "",
        price: editingProduct.price?.toString() || "",
        category: editingProduct.category || "",
        description: editingProduct.description || "",
      });

      setImages(editingProduct.images || []);
      setSizes(editingProduct.sizes || []);
      setColors(editingProduct.colors || []);

      setBestSelling(editingProduct.bestSelling || false);
      setNewArrival(editingProduct.newArrival || false);
      setDiscount(editingProduct.discount || 0);

    } else {
      setFormData({ title: "", price: "", category: "", description: "" });
      setImages([]);
      setSizes([]);
      setColors([]);

      setBestSelling(false);
      setNewArrival(false);
      setDiscount(0);
    }
  }, [editingProduct]);

  const handleOpenAddForm = () => {
    setEditingProduct(null);
    setShowProductForm(true);
  };

  const addImage = () => {
    if (!newImageURL.trim()) return toast.error("Image URL required");
    setImages([...images, newImageURL.trim()]);
    setNewImageURL("");
  };

  const deleteImage = (i: number) =>
    setImages(images.filter((_, idx) => idx !== i));

  const toggleSize = (name: string) => {
    setSizes((prev) =>
      prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name]
    );
  };

  const addColor = () => {
    setColors([...colors, newColorHex]);
    setNewColorHex("#000000");
  };

  const deleteColor = (i: number) =>
    setColors(colors.filter((_, idx) => idx !== i));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.price)
      return toast.error("Complete the form");

    if (images.length === 0) return toast.error("Add at least 1 image");

    const finalProduct = {
      name: formData.title,
      description: formData.description,
      price: Number(formData.price),
      category: formData.category,
      images,
      sizes,
      colors,

      bestSelling,
      newArrival,
      discount,
    };

    if (editingProduct) {
      await updateProduct(editingProduct._id || editingProduct.id!, finalProduct);
      toast.success("Product Updated");

      fetchProducts();
    } else {
      await addProduct(finalProduct);
      toast.success("Product Added");

      fetchProducts();
    }

    setShowProductForm(false);
    setEditingProduct(null);
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    await deleteProduct(id);
    toast.success("Deleted");
    fetchProducts();
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      await axios.put(`${API_BASE}/api/orders/${id}/status`, {
        status,
      });

      toast.success("Status Updated");

      const refreshed = await axios.get(`${API_BASE}/api/orders`);
      setOrders(refreshed.data);
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  return (
    <div className="pt-16 max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-5xl font-bold text-reaper-gold mb-8">
        Admin Dashboard
      </h1>

      <div className="mb-6 flex space-x-4">
        <button
          onClick={() => setActiveTab("dashboard")}
          className={`btn-secondary ${
            activeTab === "dashboard" ? "bg-reaper-gold text-black" : ""
          }`}
        >
          Dashboard
        </button>

        <button
          onClick={() => setActiveTab("products")}
          className={`btn-secondary ${
            activeTab === "products" ? "bg-reaper-gold text-black" : ""
          }`}
        >
          Products
        </button>

        <button
          onClick={() => setActiveTab("orders")}
          className={`btn-secondary ${
            activeTab === "orders" ? "bg-reaper-gold text-black" : ""
          }`}
        >
          Orders
        </button>
      </div>

      {/* ORDERS */}
      {activeTab === "orders" && (
        <div className="bg-reaper-black p-6 rounded-lg border border-reaper-bone/20">
          <h2 className="text-3xl text-reaper-gold mb-4">Orders</h2>

          <button onClick={exportOrdersToExcel} className="btn-primary mb-4">
            Export Orders to Excel
          </button>

          {orders.length === 0 ? (
            <p className="text-reaper-bone text-lg">No orders yet.</p>
          ) : (
            <div className="space-y-4">
              {orders.map((o) => (
                <div
                  key={o._id}
                  className="p-4 bg-reaper-charcoal rounded border border-reaper-bone/20"
                >
                  <h3 className="text-reaper-gold text-xl font-bold">
                    Order #{o._id.slice(-6)}
                  </h3>

                  <p className="text-reaper-bone">
                    <strong>Name:</strong> {o.name}
                  </p>

                  <p className="text-reaper-bone">
                    <strong>Phone:</strong> {o.phone}
                  </p>

                  <p className="text-reaper-bone">
                    <strong>Address:</strong> {o.address}
                  </p>

                  <p className="text-reaper-gold mt-2">
                    <strong>Status:</strong> {o.status}
                  </p>

                  <div className="flex gap-2 mt-2">
                    {["confirmed", "processing", "shipped", "delivered"].map(
                      (s) => (
                        <button
                          key={s}
                          onClick={() => updateStatus(o._id, s)}
                          className={`px-3 py-1 rounded ${
                            o.status === s
                              ? "bg-reaper-gold text-black"
                              : "bg-gray-600 text-white"
                          }`}
                        >
                          {s}
                        </button>
                      )
                    )}
                  </div>

                  <button
                    onClick={() => sendWhatsAppManual(o._id)}
                    className="mt-3 px-3 py-1 rounded bg-green-600 text-white hover:bg-green-700"
                  >
                    Send WhatsApp
                  </button>

                  <button
                    onClick={() => deleteOrder(o._id)}
                    className="mt-3 px-3 py-1 rounded bg-red-600 text-white hover:bg-red-700 flex items-center gap-2"
                  >
                    <Trash2 size={16} /> Delete Order
                  </button>

                  <h4 className="text-reaper-gold mt-3 mb-1">Items</h4>

                  <ul className="text-reaper-bone list-disc ml-6">
                    {o.items.map((item: any, idx: number) => (
                      <li key={idx}>
                        {item.name} — {item.size} — {item.color} ×{" "}
                        {item.quantity}
                      </li>
                    ))}
                  </ul>

                  <p className="text-reaper-gold text-xl mt-3">
                    <strong>Total:</strong> EGP {o.total}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* PRODUCTS */}
      {activeTab === "products" && (
        <>
          <button
            onClick={handleOpenAddForm}
            className="btn-primary mb-6 flex items-center space-x-2"
          >
            <Plus size={18} /> <span>Add Product</span>
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product._id || product.id}
                className="card p-4 border border-reaper-bone/20"
              >
                <img
                  src={product.images?.[0] || "/fallback.png"}
                  className="w-full h-40 object-cover mb-3"
                />

                <h2 className="text-xl text-reaper-bone">{product.name}</h2>

                <p className="text-reaper-gold font-bold mb-2">
                  EGP {product.price}
                </p>

                <div className="flex space-x-2">
                  <button
                    className="btn-primary flex-1"
                    onClick={() => {
                      setEditingProduct(product);
                      setShowProductForm(true);
                    }}
                  >
                    <Edit size={16} /> Edit
                  </button>

                  <button
                    className="btn-secondary flex-1 bg-red-600 text-white"
                    onClick={() => handleDelete(product._id || product.id!)}
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* PRODUCT FORM */}
      <AnimatePresence>
        {showProductForm && (
          <motion.div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[60]">
            <motion.div className="bg-reaper-charcoal p-6 w-full max-w-lg rounded-md max-h-[90vh] overflow-y-auto relative">
              <button
                onClick={() => {
                  setShowProductForm(false);
                  setEditingProduct(null);
                }}
                className="absolute top-3 right-3 text-reaper-bone hover:text-reaper-crimson"
              >
                <X size={20} />
              </button>

              <h2 className="text-2xl text-reaper-gold mb-4">
                {editingProduct ? "Edit Product" : "Add Product"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label>Title</label>
                  <input
                    type="text"
                    className="input"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label>Price</label>
                  <input
                    type="number"
                    className="input"
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label>Category</label>
                  <input
                    type="text"
                    className="input"
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label>Description</label>
                  <textarea
                    className="input h-24"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        description: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <label>Images</label>

                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      className="input flex-1"
                      placeholder="Image URL"
                      value={newImageURL}
                      onChange={(e) => setNewImageURL(e.target.value)}
                    />
                    <button
                      type="button"
                      className="btn-primary px-4"
                      onClick={addImage}
                    >
                      Add
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {images.map((img, idx) => (
                      <div
                        key={idx}
                        className="relative border border-reaper-bone/20 p-2"
                      >
                        <img src={img} className="w-20 h-20 object-cover" />
                        <button
                          type="button"
                          onClick={() => deleteImage(idx)}
                          className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label>Sizes</label>
                  <div className="flex flex-wrap gap-2">
                    {FIXED_SIZES.map((size) => {
                      const active = sizes.includes(size);

                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => toggleSize(size)}
                          className={`px-3 py-1 border ${
                            active
                              ? "bg-reaper-gold text-black border-reaper-gold"
                              : "border-reaper-bone text-reaper-bone hover:bg-reaper-bone hover:text-black"
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label>Colors</label>

                  <div className="flex gap-2 mb-3">
                    <input
                      type="color"
                      className="w-16 h-10 rounded"
                      value={newColorHex}
                      onChange={(e) => setNewColorHex(e.target.value)}
                    />
                    <button
                      type="button"
                      className="btn-primary px-4"
                      onClick={addColor}
                    >
                      Add
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {colors.map((c, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 bg-reaper-black border px-3 py-2"
                      >
                        <span
                          className="w-6 h-6 rounded-md"
                          style={{ background: c }}
                        />
                        <button
                          onClick={() => deleteColor(idx)}
                          className="text-red-600"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={bestSelling}
                      onChange={(e) => setBestSelling(e.target.checked)}
                    />
                    <span className="text-reaper-bone">Best Selling</span>
                  </label>
                </div>

                <div>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={newArrival}
                      onChange={(e) => setNewArrival(e.target.checked)}
                    />
                    <span className="text-reaper-bone">New Arrival</span>
                  </label>
                </div>

                <div>
                  <label>Discount %</label>
                  <input
                    type="number"
                    className="input"
                    min="0"
                    max="90"
                    value={discount}
                    onChange={(e) => setDiscount(Number(e.target.value))}
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowProductForm(false);
                      setEditingProduct(null);
                    }}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>

                  <button type="submit" className="btn-primary">
                    {editingProduct ? "Save Changes" : "Add Product"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Admin;
