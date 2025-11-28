const express = require('express');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');
const Incident = require('../models/Incident');
const User = require('../models/User');
const ModerationLog = require('../models/ModerationLog');

const router = express.Router();

// Admin stats
router.get('/stats', auth, role('admin'), async (req, res) => {
  try {
    const totalIncidents = await Incident.countDocuments();
    const resolved = await Incident.countDocuments({ status: 'resolved' });
    const flagged = await Incident.countDocuments({ status: 'flagged' });
    const users = await User.countDocuments();
    res.json({ totalIncidents, resolved, flagged, users });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Admin incident queue
router.get('/incidents', auth, role('admin'), async (req, res) => {
  try {
    const { status = 'pending' } = req.query;
    const list = await Incident.find({ status }).sort({ createdAt: -1 });
    res.json(list);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Admin users list
router.get('/users', auth, role('admin'), async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
});

// Admin role update
router.patch('/users/:id/role', auth, role('admin'), async (req, res) => {
  const { role: newRole } = req.body;
  const user = await User.findByIdAndUpdate(req.params.id, { role: newRole }, { new: true });
  res.json(user);
});

// Moderation logs
router.get('/moderation/logs', auth, role('admin'), async (req, res) => {
  const logs = await ModerationLog.find().sort({ createdAt: -1 }).limit(100);
  res.json(logs);
});

module.exports = router;
