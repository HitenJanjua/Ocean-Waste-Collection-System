import express from 'express';
import DebrisBatch from '../models/DebrisBatch.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   GET /api/debris-batches
// @desc    Get all debris batches
// @access  Protected (Admin & Viewer)
router.get('/', protect, async (req, res) => {
    try {
        const data = await DebrisBatch.find({});
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/debris-batches/:id
// @desc    Get single debris batch
// @access  Protected
router.get('/:id', protect, async (req, res) => {
    try {
        const item = await DebrisBatch.findById(req.params.id);
        if (item) {
            res.json(item);
        } else {
            res.status(404).json({ message: 'Batch not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/debris-batches/report
// @desc    Report waste (open to viewers, forces Pending status)
// @access  Protected
router.post('/report', protect, async (req, res) => {
    try {
        // Force approval_status to 'Pending' regardless of what the user sends
        const batchData = {
            ...req.body,
            approval_status: 'Pending'
        };
        const createdBatch = await DebrisBatch.create(batchData);
        res.status(201).json(createdBatch);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   PUT /api/debris-batches/:id/status
// @desc    Update approval status of a batch
// @access  Admin Only
router.put('/:id/status', protect, admin, async (req, res) => {
    try {
        const { approval_status } = req.body;
        
        if (!['Pending', 'Approved', 'Rejected'].includes(approval_status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const updatedBatch = await DebrisBatch.findByIdAndUpdate(
            req.params.id, 
            { approval_status }, 
            { new: true, runValidators: true }
        );

        if (updatedBatch) {
            res.json(updatedBatch);
        } else {
            res.status(404).json({ message: 'Batch not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   POST /api/debris-batches
// @desc    Create new batch directly (Admin Only)
router.post('/', protect, admin, async (req, res) => {
    try {
        const createdBatch = await DebrisBatch.create(req.body);
        res.status(201).json(createdBatch);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   PUT /api/debris-batches/:id
// @desc    Update batch (Admin Only)
router.put('/:id', protect, admin, async (req, res) => {
    try {
        const updatedBatch = await DebrisBatch.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (updatedBatch) {
            res.json(updatedBatch);
        } else {
            res.status(404).json({ message: 'Batch not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   DELETE /api/debris-batches/:id
// @desc    Delete batch (Admin Only)
router.delete('/:id', protect, admin, async (req, res) => {
    try {
        const batch = await DebrisBatch.findByIdAndDelete(req.params.id);
        if (batch) {
            res.json({ message: 'Batch removed' });
        } else {
            res.status(404).json({ message: 'Batch not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
