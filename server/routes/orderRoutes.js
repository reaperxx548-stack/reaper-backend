const express = require("express");
const router = express.Router();
const axios = require("axios");

const Order = require("../dbModels/Order");

// ==================================================
// ⭐ FUNCTION: Send WhatsApp via UltraMsg
// ==================================================
const sendWhatsApp = async (phone, status, orderId) => {
  try {
    // ⛔ إصلاح المشكلة الأساسية هنا
    const idStr = String(orderId); // ← أقوى وأضمن تحويل
    const shortId = idStr.slice(-6);

    const message =
      status === "processing"
        ? `🔄 طلبك رقم ${shortId} جاري تجهيزه الآن.`
        : status === "shipped"
        ? `🚚 طلبك رقم ${shortId} خرج مع المندوب وهو في الطريق إليك.`
        : status === "delivered"
        ? `✅ تم تسليم طلبك رقم ${shortId} بنجاح! ❤️`
        : `✔️ تم استلام طلبك رقم ${shortId} بنجاح.`;

    await axios.post(
      "https://api.ultramsg.com/instance153217/messages/chat?token=0egooobqitqzhbxd",
      {
        to: phone.startsWith("+") ? phone : `+2${phone}`,
        body: message,
        priority: "10",
      }
    );

    console.log("WhatsApp Sent →", phone);
  } catch (err) {
    console.log("WhatsApp Error:", err?.response?.data || err);
  }
};

// ==================================================
// CREATE ORDER
// ==================================================
router.post("/", async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();

    res.json(order);
  } catch (e) {
    res.status(500).json({ error: "Failed to create order" });
  }
});

// ==================================================
// GET ALL ORDERS
// ==================================================
router.get("/", async (_, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

// ==================================================
// UPDATE STATUS
// ==================================================
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ error: "Order not found" });

    order.status = status;
    await order.save();

    res.json({ msg: "Status updated", order });
  } catch (e) {
    res.status(500).json({ error: "Failed to update order status" });
  }
});

// ==================================================
// ⭐ SEND WHATSAPP BUTTON API
// ==================================================
router.post("/:id/send-message", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ error: "Order not found" });

    await sendWhatsApp(order.phone, order.status, order._id);

    res.json({ msg: "WhatsApp message sent!" });
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "Failed to send message" });
  }
});

// ==================================================
// ⭐⭐⭐ DELETE ORDER (يدعم /id و /id/)
// ==================================================
const deleteHandler = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.json({ msg: "Order deleted successfully" });
  } catch (e) {
    res.status(500).json({ error: "Failed to delete order" });
  }
};

router.delete("/:id", deleteHandler);
router.delete("/:id/", deleteHandler);

module.exports = router;
