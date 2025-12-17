import Clearance from '../models/Clearance.js';

// GET all clearances
export const getAllClearances = async (req, res) => {
  try {
    const clearances = await Clearance.find();
    res.status(200).json({
      success: true,
      message: 'Clearances retrieved successfully',
      data: clearances
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE new clearance
export const createClearance = async (req, res) => {
  try {
    const { facultyId, facultyName, department, office } = req.body;

    // Simple validation
    if (!facultyId || !facultyName || !department || !office) {
      return res.status(400).json({ message: 'All clearance fields are required' });
    }

    const newClearance = await Clearance.create({ facultyId, facultyName, department, office });

    res.status(201).json({
      success: true,
      message: 'Clearance created successfully',
      data: newClearance
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE clearance (partial update allowed)
export const updateClearance = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedData = req.body;

    const updatedClearance = await Clearance.findByIdAndUpdate(id, updatedData, {
      new: true,
      runValidators: true
    });

    if (!updatedClearance) {
      return res.status(404).json({ message: 'Clearance not found' });
    }

    res.status(201).json({
      success: true,
      message: 'Clearance updated successfully',
      data: updatedClearance
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE clearance
export const deleteClearance = async (req, res) => {
  try {
    // Extract ID from URL parameter
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: 'Clearance ID is required' });
    }

    const deletedClearance = await Clearance.findByIdAndDelete(id);

    if (!deletedClearance) {
      return res.status(404).json({ message: 'Clearance not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Clearance deleted successfully',
      data: deletedClearance
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
