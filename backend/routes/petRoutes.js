const express = require('express');
const { getPets, createPet, getPetById, updatePet, deletePet } = require('../controllers/petController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);
router.route('/').get(getPets).post(createPet);
router.route('/:id').get(getPetById).put(updatePet).delete(deletePet);

module.exports = router;