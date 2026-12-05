const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
  "mongodb://127.0.0.1:27017/casagartbl"
);

const Reservation = mongoose.model(
  "Reservation",
  new mongoose.Schema({
    email: String,
    room: String,
    roomId: String,
    price: Number,
    checkin: String,
    checkout: String,
    status: String
  })
);

const Customers = mongoose.model(
  "Customer",
  new mongoose.Schema({
    email: String,
    contact: String,
    name: String,
    address: String,
  })
);

app.post("/booking", async (req, res) => {
  try {
    const reservation = await Reservation.create(req.body);
    res.json(reservation);
  } catch (err) {
    res.status(500).json(err);
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});