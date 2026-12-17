const Career = require('../models/Career');
const { sendCareerApplicationToHR, HR_EMAIL } = require('../config/mailer');

// @desc    Get all active job listings
// @route   GET /api/careers
const getCareers = async (req, res) => {
  try {
    const careers = await Career.find({ isActive: true }).sort({ createdAt: -1 });
    res.json(careers);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Submit a job application
// @route   POST /api/careers/apply
const applyForJob = async (req, res) => {
  try {
    const { name, fullName, email, phone, position, portfolioUrl, coverLetter } = req.body;
    const candidateName = (name || fullName || '').trim();

    if (!candidateName || !email || !position) {
      return res.status(400).json({ message: 'Please fill in all required fields' });
    }

    let mailResult = { sent: false, configured: false, recipient: HR_EMAIL };
    try {
      mailResult = await sendCareerApplicationToHR({
        name: candidateName,
        email: email.trim(),
        phone,
        position,
        portfolioUrl,
        coverLetter,
      });
    } catch (mailError) {
      console.error('[Mailer Error] Failed to send career application:', mailError.message);
    }

    res.status(201).json({
      success: true,
      message: mailResult.sent
        ? `Your application has been submitted and sent to ${HR_EMAIL}!`
        : 'Your application has been submitted successfully!',
      emailResult: mailResult,
      data: { name: candidateName, email, phone, position, portfolioUrl, coverLetter },
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

module.exports = { getCareers, applyForJob };
