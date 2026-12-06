const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/casagartbl")
  .then(() => console.log("Connected to MongoDB: casagartbl"))
  .catch((err) => console.error("MongoDB connection error:", err));

const Reservation = mongoose.model(
  "Reservation",
  new mongoose.Schema({
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", default: null },
    customerName: { type: String, default: "Guest" },
    email: { type: String, default: "" },
    room: String,
    roomId: String,
    price: Number,
    checkin: String,
    checkout: String,
    status: String,
  })
);

const Customers = mongoose.model(
  "Customer",
  new mongoose.Schema({
    _customerName: String,
    _customerEmail: { type: String, required: true, unique: true },
    _customerContact: mongoose.Schema.Types.Mixed,
    _customerAddress: String,
    _customerPassword: String,
  })
);

app.post("/signup", async (req, res) => {
  try {
    const { name, phone, email, password } = req.body;

    const existing = await Customers.findOne({ _customerEmail: email });
    if (existing) {
      return res.status(400).json({ error: "An account with this email already exists." });
    }

    const customer = await Customers.create({
      _customerName: name,
      _customerEmail: email,
      _customerContact: phone,
      _customerAddress: "",
      _customerPassword: password,
    });

    res.json({
      _id: customer._id,
      name: customer._customerName,
      email: customer._customerEmail,
      phone: String(customer._customerContact || ""),
      address: customer._customerAddress || "",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const customer = await Customers.findOne({ _customerEmail: email });

    if (!customer || customer._customerPassword !== password) {
      return res.status(401).json({ error: "Email or password is incorrect." });
    }

    res.json({
      _id: customer._id,
      name: customer._customerName || "",
      email: customer._customerEmail,
      phone: customer._customerContact ? String(customer._customerContact) : "",
      address: customer._customerAddress || "",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// save booking and auto save to customers 
app.post("/booking", async (req, res) => {
  try {
    const userEmail = req.body.email || "";
    let customer = null;

    if (userEmail) {
      customer = await Customers.findOne({ _customerEmail: userEmail });
      if (!customer) {
        customer = await Customers.create({
          _customerName: req.body.customerName || "Guest",
          _customerEmail: userEmail,
          _customerContact: req.body.phone || "",
          _customerAddress: req.body.address || "",
        });
      }
    }

    const reservation = await Reservation.create({
      customerId: customer ? customer._id : null,
      customerName: req.body.customerName || customer?._customerName || "Guest",
      email: userEmail,
      room: req.body.room,
      roomId: req.body.roomId,
      price: req.body.price,
      checkin: req.body.checkin,
      checkout: req.body.checkout,
      status: req.body.status || "Confirmed",
    });

    res.json(reservation);
  } catch (err) {
    console.error("Booking save error:", err);
    res.status(500).json({ error: err.message });
  }
});

// upd profile 
app.post("/profile", async (req, res) => {
  try {
    const { email, name, phone, address, password } = req.body;

    const updateFields = {
      _customerName: name,
      _customerContact: phone,
      _customerAddress: address,
    };
    if (password) updateFields._customerPassword = password;

    const customer = await Customers.findOneAndUpdate(
      { _customerEmail: email },
      updateFields,
      { new: true, upsert: true }
    );

    await Reservation.updateMany(
      { email, customerId: null },
      { customerId: customer._id, customerName: name }
    );

    res.json({
      _id: customer._id,
      email: customer._customerEmail,
      name: customer._customerName || "",
      phone: customer._customerContact ? String(customer._customerContact) : "",
      address: customer._customerAddress || "",
      password: customer._customerPassword || "",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// profile + reservations
app.get("/profile/:email", async (req, res) => {
  try {
    const email = req.params.email;
    const customer = await Customers.findOne({ _customerEmail: email });
    const reservations = await Reservation.find({ email }).sort({ _id: -1 });

    res.json({
      profile: customer
        ? {
            _id: customer._id,
            email: customer._customerEmail,
            name: customer._customerName || "",
            phone: customer._customerContact ? String(customer._customerContact) : "",
            address: customer._customerAddress || "",
            password: customer._customerPassword || "",
          }
        : null,
      reservations,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});