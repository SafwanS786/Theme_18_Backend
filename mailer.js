const nodemailer = require("nodemailer")

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
})

const sendResetEmail = async (toEmail, resetLink) => {
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: toEmail,
        subject: "Password Reset Request",
        html: `<p>Aapne password reset request kiya hai. Neeche diye link pe click karke naya password set karein:</p>
               <a href="${resetLink}">${resetLink}</a>
               <p>Ye link 15 minutes me expire ho jayega.</p>`
    };

    await transporter.sendMail(mailOptions);
}
module.exports = sendResetEmail;