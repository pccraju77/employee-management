
import express from 'express';
import { getSystemSettings, saveSystemSettings } from '../store';

const router = express.Router();

// Get system settings
router.get('/', async (req, res) => {
    try {
        const settings = await getSystemSettings();
        res.json(settings);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching settings' });
    }
});

// Update system settings
router.post('/', async (req, res) => {
    try {
        const settings = await saveSystemSettings(req.body);
        res.json(settings);
    } catch (error) {
        res.status(500).json({ message: 'Error saving settings' });
    }
});

export default router;
