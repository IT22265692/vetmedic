const Appointment = require('../models/Appointment');

// @desc Get all appointments for vet
// @route GET /api/appointments
exports.getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ vetId: req.vet.id }).populate('petId');
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Create appointment
// @route POST /api/appointments
exports.createAppointment = async (req, res) => {
  try {
    const appointment = new Appointment({ ...req.body, vetId: req.vet.id });
    await appointment.save();
    const populated = await Appointment.findById(appointment._id).populate('petId');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Update appointment status
// @route PUT /api/appointments/:id
exports.updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOneAndUpdate(
      { _id: req.params.id, vetId: req.vet.id },
      req.body,
      { new: true }
    ).populate('petId');
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Delete appointment
// @route DELETE /api/appointments/:id
exports.deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOneAndDelete({ _id: req.params.id, vetId: req.vet.id });
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    res.json({ message: 'Appointment deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};