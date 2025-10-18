const mongoose = require('mongoose');

const petSchema = new mongoose.Schema({
  name: { type: String, required: true },
  species: { type: String, required: true }, // e.g., Dog, Cat
  breed: { type: String, required: true },
  age: { type: Number, required: true },
  ownerName: { type: String, required: true },
  ownerContact: { type: String, required: true },
  vetId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vet', required: true },
  medicalHistory: [{ type: String }] // Array of notes
}, { timestamps: true });

module.exports = mongoose.model('Pet', petSchema);