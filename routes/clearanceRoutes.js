import express from 'express';
import {
  getAllClearances,
  createClearance,
  updateClearance,
  deleteClearance
} from '../controllers/clearanceController.js';

const router = express.Router();

// GET all clearances
router.get('/clearances', getAllClearances);

// CREATE new clearance
router.post('/clearances', createClearance);

// UPDATE clearance by ID
router.put('/clearances/:id', updateClearance);

// DELETE clearance by ID (fix!)
router.delete('/clearances/:id', deleteClearance);

export default router;
