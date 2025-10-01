// emailService.js
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'Gmail', // or your email provider
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendRegistrationEmail = async (to, name) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject: 'Welcome to Our App!',
    text: `Hi ${name},\n\nThank you for registering! Your account has been successfully created.\n\nCheers,\nYour App Team`,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Registration email sent');
  } catch (err) {
    console.error('Failed to send registration email', err);
  }
};
