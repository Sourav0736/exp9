const mongoose = require('mongoose');

const parcelSchema = new mongoose.Schema({
  trackingID: { type: String, required: true, unique: true },
  senderName: String,
  receiverName: String,
  source: String,
  destination: String,
  parcelWeight: Number,
  status: { type: String, default: "Ordered" },
  expectedDelivery: Date
});

module.exports = mongoose.model('Parcel', parcelSchema);
