const express = require('express');
const router = express.Router();
const Parcel = require('../models/Parcel');
const auth = require('../middleware/authMiddleware');

// CREATE - protected
router.post('/add', auth, async (req, res) => {
  try {
    const parcel = new Parcel(req.body);
    await parcel.save();
    res.status(201).json({ message: "Parcel Added Successfully", parcel });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ (all) - public (you can change to auth if desired)
router.get('/', async (req, res) => {
  const parcels = await Parcel.find();
  res.json(parcels);
});

// READ by trackingID - public
router.get('/:trackingID', async (req, res) => {
  const parcel = await Parcel.findOne({ trackingID: req.params.trackingID });
  parcel ? res.json(parcel) : res.status(404).json({ message: "Parcel not found" });
});

// UPDATE - protected
router.put('/:trackingID', auth, async (req, res) => {
  const parcel = await Parcel.findOneAndUpdate(
    { trackingID: req.params.trackingID },
    req.body,
    { new: true }
  );
  res.json(parcel);
});

// DELETE - protected
router.delete('/:trackingID', auth, async (req, res) => {
  await Parcel.findOneAndDelete({ trackingID: req.params.trackingID });
  res.json({ message: "Parcel Deleted Successfully" });
});

module.exports = router;
