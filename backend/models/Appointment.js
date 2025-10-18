const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  petId: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet', required: true },
  vetId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vet', required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true }, // e.g., '10:00 AM'
  reason: { type: String, required: true },
  status: { type: String, enum: ['Scheduled', 'Completed', 'Cancelled'], default: 'Scheduled' }
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);