const express = require('express');
const User = require('../models/User');
const Organization = require('../models/Organization');
const GeneratedDocument = require('../models/GeneratedDocument');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

/**
 * @route   GET /api/admin/reports
 * @desc    Platform-wide admin analytics: total users, orgs, contracts, daily sign-ups
 * @access  Private (Admin)
 */
router.get('/reports', protect, authorize('Admin'), async (req, res) => {
  try {
    const fourteenDaysAgo = new Date();
    fourteenDaysAgo.setDate(fourteenDaysAgo.getDate() - 13);
    fourteenDaysAgo.setHours(0, 0, 0, 0);

    const [
      totalUsers,
      totalOrganizations,
      totalDocuments,
      dailySignups,
      dailyDocuments,
      recentUsers,
    ] = await Promise.all([
      User.countDocuments(),
      Organization.countDocuments(),
      GeneratedDocument.countDocuments(),
      User.aggregate([
        { $match: { createdAt: { $gte: fourteenDaysAgo } } },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            count: { $sum: 1 },
          },
        },
        { $sort: { _id: -1 } },
      ]),
      GeneratedDocument.aggregate([
        { $match: { createdAt: { $gte: fourteenDaysAgo } } },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            count: { $sum: 1 },
          },
        },
        { $sort: { _id: -1 } },
      ]),
      User.find()
        .select('fullName email role createdAt organizationId')
        .populate('organizationId', 'name')
        .sort({ createdAt: -1 })
        .limit(10),
    ]);

    res.json({
      success: true,
      data: {
        totals: {
          users: totalUsers,
          organizations: totalOrganizations,
          documents: totalDocuments,
        },
        dailySignups: dailySignups.map((d) => ({ date: d._id, count: d.count })),
        dailyDocuments: dailyDocuments.map((d) => ({ date: d._id, count: d.count })),
        recentUsers,
      },
    });
  } catch (error) {
    console.error('[Admin Reports Error]:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to load platform reports',
      error: error.message,
    });
  }
});

module.exports = router;
