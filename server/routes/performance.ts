import { Router } from 'express';
import { getPerformanceReviews, savePerformanceReview } from '../store';

const router = Router();

// GET all performance reviews
router.get('/', async (req, res) => {
    try {
        const reviews = await getPerformanceReviews();
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching performance reviews' });
    }
});

// ADD performance review
router.post('/', async (req, res) => {
    try {
        const reviewData = req.body;
        const newReview = {
            id: `pr-${Date.now()}`,
            ...reviewData
        };
        const saved = await savePerformanceReview(newReview);
        res.status(201).json(saved);
    } catch (error) {
        res.status(500).json({ message: 'Error saving performance review' });
    }
});

export default router;
