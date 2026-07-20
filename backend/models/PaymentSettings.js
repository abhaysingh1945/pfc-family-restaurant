import mongoose from "mongoose";

const paymentSettingsSchema = new mongoose.Schema(
  {
    restaurantName: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    upiId: {
      type: String,
      required: true,
      trim: true,
    },

    // Cloudinary QR Code URL
    qrCode: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const PaymentSettings = mongoose.model(
  "PaymentSettings",
  paymentSettingsSchema
);

export default PaymentSettings;