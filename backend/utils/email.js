const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

exports.sendVerificationCode = async (email, code) => {
  const msg = {
    to: email,
    from: 'noreply@edumarket.uz',
    subject: 'Tasdiqlash kodi',
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>EduMarket - Tasdiqlash kodi</h2>
        <p>Sizning tasdiqlash kodingiz:</p>
        <h1 style="color: #4F46E5; font-size: 32px;">${code}</h1>
        <p>Kod 10 daqiqa davomida amal qiladi.</p>
      </div>
    `
  };
  
  await sgMail.send(msg);
};