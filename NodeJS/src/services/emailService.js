require('dotenv').config()
const nodemailer = require('nodemailer')

let sendSimpleEmail = async (dataSend) => {
    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: {
            user: process.env.EMAIL_APP,
            pass: process.env.EMAIL_APP_PASSWORD,
        },
    });

    try {
        const info = await transporter.sendMail({
            from: '"QT" <tonquyetthang12a11@gmail.com>',
            to: dataSend.reciverEmail,
            subject: "Thông tin đặt lịch khám bệnh",
            text: "Hello world?",
            html: getBodyHTMLEmail(dataSend),

        });

        console.log("Message sent: %s", info.messageId);
        return info;
    } catch (error) {
        console.error("Error sending email:", error);
        throw error;
    }
}
let getBodyHTMLEmail = (dataSend) => {
    let result = ''
    if (dataSend.language === 'vi') {
        result =
            `
            <h3>Xin chào ${dataSend.patientName}! </h3>
            <p>Bạn nhận được email này vì đã nhận lịch đặt khám bệnh online trên QTCare.com </p>
            <p>Thông tin đặt lịch khám bệnh: </p>
            <div><b>Thời gian : ${dataSend.time}</b></div>
            <div><b>Bác sĩ : ${dataSend.doctorName}</b></div>

            <p>Nếu các thông tin trên là đúng sự thật, vui lòng click vào đường link dưới 
                để xác nhận và hoàn tất thủ tục đặt lịch khám bệnh.
            </p>
            <div>
            <a href=${dataSend.redirectLink} target= "_blank"> Click here
            </a>
            </div>
            <div>Xin trân thành cảm ơn</div>
            `
    }
    if (dataSend.language === 'en') {
        result =
            `
    <h3>Hello ${dataSend.patientName}! </h3>
    <p>You are receiving this email because you booked an online medical appointment on QTCare.com </p>
    <p>Appointment details: </p>
    <div><b>Time: ${dataSend.time}</b></div>
    <div><b>Doctor: ${dataSend.doctorName}</b></div>

    <p>If the above information is correct, please click the link below 
        to confirm and complete your appointment booking.
    </p>
    <div>
    <a href=${dataSend.redirectLink} target="_blank"> Click here
    </a>
    </div>
    <div>Thank you very much</div>
`

    }
    return result;
}


let getBodyHTMLEmailRemedy = (dataSend) => {
    let result = '';
    const name = dataSend?.patientName || '';

    if (dataSend?.language === 'vi') {
        result = `
      <h3>Xin chào ${name}!</h3>
      <p>Bạn nhận được email này vì đã đặt lịch khám bệnh online trên hệ thống.</p>
      <p>Thông tin đơn thuốc/hóa đơn đã được gửi trong file đính kèm.</p>
      <div>Xin chân thành cảm ơn!</div>
    `;
    }

    if (dataSend?.language === 'en') {
        result = `
      <h3>Dear ${name}!</h3>
      <p>You received this email because you booked an online medical appointment on our system.</p>
      <p>The prescription/invoice details are included in the attached file.</p>
      <div>Sincerely thank!</div>
    `;
    }

    // fallback (nếu không truyền language)
    if (!result) {
        result = `
      <h3>Dear ${name}!</h3>
      <p>The prescription/invoice details are included in the attached file.</p>
      <div>Thank you!</div>
    `;
    }

    return result;
};
let sendAttachment = async (dataSend) => {
    return new Promise(async (resolve, reject) => {
        try {
            // 1) Tạo transporter dùng SMTP Gmail
            let transporter = nodemailer.createTransport({
                host: 'smtp.gmail.com',
                port: 587,
                secure: false, // dùng TLS STARTTLS cho 587
                auth: {
                    user: process.env.EMAIL_APP,
                    pass: process.env.EMAIL_APP_PASSWORD,
                },
            });

            // 2) Gửi mail
            let info = await transporter.sendMail({
                from: `"QT" <${process.env.EMAIL_APP}>`,
                to: dataSend.email,
                subject:
                    dataSend.language === 'vi'
                        ? 'Kết quả đặt lịch khám bệnh'
                        : 'Medical appointment results',
                html: getBodyHTMLEmailRemedy(dataSend),
                attachments: [
                    {
                        // Đính kèm ảnh/base64 (có thể là png/pdf tùy phía client)
                        filename: `remedy-${dataSend.patientId}-${new Date().getTime()}.png`,
                        content: dataSend.imgBase64.split('base64,')[1],
                        encoding: 'base64',
                    },
                ],
            });

            resolve(true);
        } catch (e) {
            reject(e);
        }
    });
};

module.exports = {
    sendSimpleEmail, getBodyHTMLEmailRemedy, sendAttachment
}
