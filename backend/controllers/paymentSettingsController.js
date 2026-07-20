import PaymentSettings from "../models/PaymentSettings.js";

export const savePaymentSettings = async (req, res) => {
  try {
    const { restaurantName, phone, upiId } = req.body;

    let settings = await PaymentSettings.findOne();

    if (settings) {
      settings.restaurantName = restaurantName;
      settings.phone = phone;
      settings.upiId = upiId;

      if (req.file) {
        settings.qrCode = req.file.path;
      }

      await settings.save();

      return res.status(200).json({
        success: true,
        message: "Payment Settings Updated",
        settings,
      });
    }

    settings = await PaymentSettings.create({
      restaurantName,
      phone,
      upiId,
      qrCode: req.file ? req.file.path : "",
    });

    res.status(201).json({
      success: true,
      message: "Payment Settings Saved",
      settings,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const getPaymentSettings = async (req, res) => {
  try {
    const settings = await PaymentSettings.findOne();

    res.status(200).json(settings);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};