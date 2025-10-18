const Pet = require('../models/Pet');

// @desc Get all pets for vet
// @route GET /api/pets
exports.getPets = async (req, res) => {
  try {
    const pets = await Pet.find({ vetId: req.vet.id });
    res.json(pets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Create pet
// @route POST /api/pets
exports.createPet = async (req, res) => {
  try {
    const pet = new Pet({ ...req.body, vetId: req.vet.id });
    await pet.save();
    res.status(201).json(pet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get pet by ID
// @route GET /api/pets/:id
exports.getPetById = async (req, res) => {
  try {
    const pet = await Pet.findOne({ _id: req.params.id, vetId: req.vet.id });
    if (!pet) return res.status(404).json({ message: 'Pet not found' });
    res.json(pet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Update pet
// @route PUT /api/pets/:id
exports.updatePet = async (req, res) => {
  try {
    const pet = await Pet.findOneAndUpdate(
      { _id: req.params.id, vetId: req.vet.id },
      req.body,
      { new: true }
    );
    if (!pet) return res.status(404).json({ message: 'Pet not found' });
    res.json(pet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Delete pet
// @route DELETE /api/pets/:id
exports.deletePet = async (req, res) => {
  try {
    const pet = await Pet.findOneAndDelete({ _id: req.params.id, vetId: req.vet.id });
    if (!pet) return res.status(404).json({ message: 'Pet not found' });
    res.json({ message: 'Pet deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};