import Order from "../models/Order.js";

// ===================== Track Order =====================
export const trackOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findOne({ orderId });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order Not Found",
      });
    }

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===================== Dashboard =====================
export const getDashboard = async (req, res) => {
  try {
    const orders = await Order.find();

    const totalOrders = orders.length;

    const totalRevenue = orders.reduce(
      (sum, order) => sum + order.totalAmount,
      0
    );

    const preparing = orders.filter(
      (order) => order.status === "Preparing"
    ).length;

    const ready = orders.filter(
      (order) => order.status === "Ready"
    ).length;

    const delivered = orders.filter(
      (order) => order.status === "Delivered"
    ).length;

    const cancelled = orders.filter(
      (order) => order.status === "Cancelled"
    ).length;

    res.status(200).json({
      totalOrders,
      totalRevenue,
      preparing,
      ready,
      delivered,
      cancelled,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===================== Create Order =====================
export const createOrder = async (req, res) => {
  try {
    let {
      customerName,
      phone,
      pickupTime,
      note,
      items,
      totalAmount,
    } = req.body;

    if (typeof items === "string") {
      items = JSON.parse(items);
    }

    const orderId = "PFC" + Date.now();

    const newOrder = new Order({
      customerName,
      phone,
      pickupTime,
      note,
      items,
      totalAmount,
      orderId,
      paymentScreenshot: req.file ? req.file.path : "",
      paymentStatus: "Pending",
    });

    await newOrder.save();

    res.status(201).json({
      success: true,
      message: "Order Placed Successfully",
      order: newOrder,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// ===================== Get All Orders =====================
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({
      createdAt: -1,
    });

    res.status(200).json(orders);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===================== Update Order Status & Payment Status =====================
export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, paymentStatus } = req.body;

    const updateData = {};

    if (status) {
      updateData.status = status;
    }

    if (paymentStatus) {
      updateData.paymentStatus = paymentStatus;
    }

    const order = await Order.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Order Updated Successfully",
      order,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};