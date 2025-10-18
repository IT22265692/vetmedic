const Vet = require('../models/Vet');
const jwt = require('jsonwebtoken');

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });

// @desc Register vet
// @route POST /api/vets/register
exports.registerVet = async (req, res) => {
  try {
    const { name, email, password, licenseNumber, clinic } = req.body;
    const vetExists = await Vet.findOne({ email });
    if (vetExists) return res.status(400).json({ message: 'Vet already exists' });

    const vet = await Vet.create({ name, email, password, licenseNumber, clinic });
    res.status(201).json({
      _id: vet._id,
      name: vet.name,
      email: vet.email,
      token: generateToken(vet._id)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Login vet
// @route POST /api/vets/login
exports.loginVet = async (req, res) => {
  try {
    const { email, password } = req.body;
    const vet = await Vet.findOne({ email });
    if (!vet || !(await vet.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    res.json({
      _id: vet._id,
      name: vet.name,
      email: vet.email,
      token: generateToken(vet._id)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get vet profile
// @route GET /api/vets/profile
exports.getProfile = async (req, res) => {
  try {
    const vet = await Vet.findById(req.vet.id).select('-password');
    res.json(vet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};