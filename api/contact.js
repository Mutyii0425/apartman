const nodemailer = require('nodemailer');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Csak POST kérés engedélyezett.' });
  }

  const { name, email, phone, message } = req.body || {};

  if (!name || !email || !phone || !message) {
    return res.status(400).json({ error: 'Minden mező kitöltése kötelező.' });
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: `"Apartman Weboldal" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      replyTo: email,
      subject: `Új üzenet a weboldalról: ${name}`,
      text: `Név: ${name}\nE-mail: ${email}\nTelefon: ${phone}\n\nÜzenet:\n${message}`,
    });

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Gmail küldési hiba:', err);
    return res.status(500).json({ error: 'Nem sikerült elküldeni az üzenetet.' });
  }
};
