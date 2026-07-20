import Menu from "../models/Menu.js";

// =======================
// Get All Menu Items
// =======================
export const getMenu = async (req, res) => {
  try {
    const menu = await Menu.find().sort({ createdAt: -1 });

    res.status(200).json(menu);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// =======================
// Add Menu Item
// =======================
export const addMenuItem = async (req, res) => {
  try {
    const { name, price, category, description } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image is required",
      });
    }

    const menu = await Menu.create({
      name,
      price,
      category,
      description,
      image: req.file.path,
    });

    res.status(201).json({
      success: true,
      message: "Food Added Successfully",
      menu,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// =======================
// Update Menu Item
// =======================
export const updateMenuItem = async (req, res) => {
  try {
    const menu = await Menu.findById(req.params.id);

    if (!menu) {
      return res.status(404).json({
        success: false,
        message: "Food not found",
      });
    }

    menu.name = req.body.name;
    menu.price = req.body.price;
    menu.category = req.body.category;
    menu.description = req.body.description;

    if (req.file) {
      menu.image = req.file.path;
    }

    await menu.save();

    res.status(200).json({
      success: true,
      message: "Food Updated Successfully",
      menu,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// =======================
// Delete Menu Item
// =======================
export const deleteMenuItem = async (req, res) => {
  try {
    const menu = await Menu.findById(req.params.id);

    if (!menu) {
      return res.status(404).json({
        success: false,
        message: "Food not found",
      });
    }

    await menu.deleteOne();

    res.status(200).json({
      success: true,
      message: "Food Deleted Successfully",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};