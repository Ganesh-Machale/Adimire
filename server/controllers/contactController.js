const ContactMessage = require('../models/ContactMessage');
const { sendContactEmailToHR, HR_EMAIL } = require('../config/mailer');

// @desc    Submit a contact form message and forward directly to HR email via Nodemailer
// @route   POST /api/contact
const submitContact = async (req, res) => {
  try {
    const {
      name,
      fullName,
      email,
      phone,
      company,
      service,
      budget,
      subject,
      message,
    } = req.body;

    const senderName = (name || fullName || '').trim();
    const resolvedSubject = (
      subject ||
      (service ? `Project Inquiry: ${service}` : 'Website Contact Inquiry')
    ).trim();

    if (!senderName || !email || !message) {
      return res
        .status(400)
        .json({ message: 'Please fill in all required fields (name, email, message).' });
    }

    const contactMessage = await ContactMessage.create({
      name: senderName,
      email: email.trim(),
      phone: (phone || '').trim(),
      company: (company || '').trim(),
      service: (service || '').trim(),
      budget: (budget || '').trim(),
      subject: resolvedSubject,
      message: message.trim(),
    });

    const referenceId = `INQ-${contactMessage._id.toString().slice(-6).toUpperCase()}`;

    let mailResult = { sent: false, configured: false, recipient: HR_EMAIL };
    try {
      mailResult = await sendContactEmailToHR({
        referenceId,
        name: senderName,
        email: email.trim(),
        phone,
        company,
        service,
        budget,
        subject: resolvedSubject,
        message: message.trim(),
      });

      if (mailResult.sent) {
        contactMessage.emailSent = true;
        await contactMessage.save();
      }
    } catch (mailError) {
      console.error('[Mailer Error] Failed to send contact email to HR:', mailError.message);
      mailResult = {
        sent: false,
        configured: true,
        recipient: HR_EMAIL,
        error: mailError.message,
      };
    }

    res.status(201).json({
      success: true,
      message: mailResult.sent
        ? `Your message has been saved and emailed directly to ${HR_EMAIL}!`
        : `Your inquiry (${referenceId}) has been saved to our database. Configure SMTP credentials in server/.env to enable live email delivery to ${HR_EMAIL}.`,
      referenceId,
      emailResult: mailResult,
      data: contactMessage,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

module.exports = { submitContact };
