import express from 'express';
import { protect, admin } from '../middleware/authMiddleware.js';

const createCrudRouter = (Model) => {
    const router = express.Router();

    // GET /api/[entity] - Get all (Protected - viewers and admins)
    router.get('/', protect, async (req, res) => {
        try {
            const data = await Model.find({});
            res.json(data);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    });

    // GET /api/[entity]/:id - Get single by object ID (Protected)
    router.get('/:id', protect, async (req, res) => {
        try {
            const item = await Model.findById(req.params.id);
            if (item) {
                res.json(item);
            } else {
                res.status(404).json({ message: 'Item not found' });
            }
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    });

    // POST /api/[entity] - Create new (Admin Only)
    router.post('/', protect, admin, async (req, res) => {
        try {
            const createdItem = await Model.create(req.body);
            res.status(201).json(createdItem);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    });

    // PUT /api/[entity]/:id - Update (Admin Only)
    router.put('/:id', protect, admin, async (req, res) => {
        try {
            const updatedItem = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
            if (updatedItem) {
                res.json(updatedItem);
            } else {
                res.status(404).json({ message: 'Item not found' });
            }
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    });

    // DELETE /api/[entity]/:id - Delete (Admin Only)
    router.delete('/:id', protect, admin, async (req, res) => {
        try {
            const item = await Model.findByIdAndDelete(req.params.id);
            if (item) {
                res.json({ message: 'Item removed' });
            } else {
                res.status(404).json({ message: 'Item not found' });
            }
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    });

    return router;
};

export default createCrudRouter;
