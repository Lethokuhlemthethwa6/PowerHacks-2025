const nodemailer = require('nodemailer');

// Create email transporter
const transporter = nodemailer.createTransporter({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: process.env.EMAIL_PORT || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Email templates
const emailTemplates = {
  incidentReported: (incident, user) => ({
    subject: `Incident Reported: ${incident.title}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #3B82F6;">Incident Reported Successfully</h2>
        <p>Dear ${user.name},</p>
        <p>Your incident has been reported successfully and is being reviewed by our team.</p>
        <div style="background: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0;">${incident.title}</h3>
          <p><strong>Category:</strong> ${incident.category}</p>
          <p><strong>Status:</strong> ${incident.status}</p>
          <p><strong>Location:</strong> ${incident.location?.address || 'Not specified'}</p>
        </div>
        <p>You will receive updates as the incident is processed.</p>
        <p style="margin-top: 30px;">Thank you for helping keep our community safe!</p>
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #E5E7EB;">
        <p style="color: #6B7280; font-size: 12px;">SafeSphere - Community Safety Platform</p>
      </div>
    `,
  }),

  statusUpdated: (incident, user, oldStatus) => ({
    subject: `Incident Status Updated: ${incident.title}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #3B82F6;">Incident Status Updated</h2>
        <p>Dear ${user.name},</p>
        <p>The status of your incident has been updated.</p>
        <div style="background: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0;">${incident.title}</h3>
          <p><strong>Previous Status:</strong> <span style="color: #EF4444;">${oldStatus}</span></p>
          <p><strong>New Status:</strong> <span style="color: #10B981;">${incident.status}</span></p>
        </div>
        <a href="${process.env.FRONTEND_URL || 'http://localhost:5173'}/incident/${incident._id}" 
           style="display: inline-block; background: #3B82F6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; margin: 20px 0;">
          View Incident
        </a>
        <p style="margin-top: 30px;">Thank you for your patience!</p>
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #E5E7EB;">
        <p style="color: #6B7280; font-size: 12px;">SafeSphere - Community Safety Platform</p>
      </div>
    `,
  }),

  newComment: (incident, comment, user) => ({
    subject: `New Comment on: ${incident.title}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #3B82F6;">New Comment on Your Incident</h2>
        <p>Dear ${user.name},</p>
        <p>A new comment has been posted on your incident:</p>
        <div style="background: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0;">${incident.title}</h3>
          <p><strong>${comment.user.name}</strong> commented:</p>
          <p style="background: white; padding: 15px; border-radius: 4px; margin-top: 10px;">${comment.text}</p>
        </div>
        <a href="${process.env.FRONTEND_URL || 'http://localhost:5173'}/incident/${incident._id}" 
           style="display: inline-block; background: #3B82F6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; margin: 20px 0;">
          View Incident & Reply
        </a>
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #E5E7EB;">
        <p style="color: #6B7280; font-size: 12px;">SafeSphere - Community Safety Platform</p>
      </div>
    `,
  }),

  welcomeEmail: (user) => ({
    subject: 'Welcome to SafeSphere!',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #3B82F6;">Welcome to SafeSphere!</h2>
        <p>Dear ${user.name},</p>
        <p>Thank you for joining SafeSphere, the community-driven safety platform.</p>
        <p>With SafeSphere, you can:</p>
        <ul style="line-height: 2;">
          <li>Report safety incidents in your community</li>
          <li>Track incident statuses and resolutions</li>
          <li>Engage with other community members</li>
          <li>Help build a safer environment for everyone</li>
        </ul>
        <a href="${process.env.FRONTEND_URL || 'http://localhost:5173'}/report" 
           style="display: inline-block; background: #3B82F6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; margin: 20px 0;">
          Report Your First Incident
        </a>
        <p style="margin-top: 30px;">Together, we make our communities safer!</p>
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #E5E7EB;">
        <p style="color: #6B7280; font-size: 12px;">SafeSphere - Community Safety Platform</p>
      </div>
    `,
  }),
};

// Send email function
const sendEmail = async (to, template, data) => {
  try {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.log('Email credentials not configured. Skipping email send.');
      return { success: false, message: 'Email not configured' };
    }

    const emailContent = emailTemplates[template](data, data.user || data);
    
    const info = await transporter.sendMail({
      from: `"SafeSphere" <${process.env.EMAIL_USER}>`,
      to,
      subject: emailContent.subject,
      html: emailContent.html,
    });

    console.log('Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email send error:', error);
    return { success: false, error: error.message };
  }
};

module.exports = { sendEmail };
