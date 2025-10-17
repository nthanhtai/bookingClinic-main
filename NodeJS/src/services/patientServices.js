import db from "../models/index";
require('dotenv').config();
import emailService from './emailService';
import { v4 as uuidv4 } from 'uuid';
import { Op } from "sequelize";
let buildUrlEmail = (doctorId, token) => {
    let result = `${process.env.URL_REACT}/verify-booking?token=${token}&doctorId=${doctorId}`
    return result;
}

let postBookAppointment = (data) => {
    return new Promise(async (resolve, reject) => {
        try {
            // Validate rõ ràng để biết thiếu cái gì
            const required = {
                email: data.email,
                doctorId: data.doctorId,
                timeType: data.timeType,
                date: data.date,
                fullName: data.fullName,
            };
            const missing = Object.entries(required).filter(([, v]) => v === undefined || v === null || v === '').map(([k]) => k);
            if (missing.length) {
                return resolve({ errCode: 1, errMessage: `Missing parameter: ${missing.join(', ')}` });
            }

            // Chuẩn hóa gender (chấp nhận gender / selectedGender)
            const genderKey = data.gender ?? data.selectedGender ?? null;

            // 1) Tìm hoặc tạo user
            const [user, created] = await db.User.findOrCreate({
                where: { email: data.email },
                defaults: {
                    email: data.email,
                    roleId: "R3",
                    firstName: data.fullName ?? null,
                    address: data.address ?? null,
                    gender: genderKey,
                    phonenumber: data.phoneNumber ?? null, // cột trong DB là 'phonenumber'
                },
            });
            if (!created) {
                await user.update({
                    firstName: data.fullName ?? user.firstName,
                    address: data.address ?? user.address,
                    gender: genderKey ?? user.gender,
                    phonenumber: data.phoneNumber ?? user.phonenumber,
                });
            }

            // 2) Tạo token và TẠO BẢN GHI BOOKING MỚI cho slot khác
            const token = uuidv4();

            // Quan trọng: where phải gồm timeType
            const [booking, createdBooking] = await db.Booking.findOrCreate({
                where: {
                    patientId: user.id,
                    doctorId: data.doctorId,
                    date: data.date,
                    timeType: data.timeType,
                },
                defaults: {
                    statusId: "S1",
                    doctorId: data.doctorId,
                    patientId: user.id,
                    date: data.date,
                    timeType: data.timeType,
                    token: token,
                },
            });

            // Nếu bản ghi đã tồn tại (đặt ĐÚNG cùng slot) → trả lỗi rõ ràng
            if (!createdBooking) {
                return resolve({
                    errCode: 2,
                    errMessage: "Bạn đã đặt khung giờ này rồi. Hãy chọn khung giờ khác."
                });
            }

            // 3) CHỈ gửi email sau khi DB đã có token
            await emailService.sendSimpleEmail({
                reciverEmail: data.email,
                patientName: data.fullName,
                time: data.timeString,
                doctorName: data.doctorName,
                language: data.language,
                redirectLink: buildUrlEmail(data.doctorId, token),
            });

            return resolve({ errCode: 0, errMessage: "Save infor patient succeed!" });
        } catch (e) {
            return reject(e);
        }
    });
};

// const haversineKm = (lat1, lon1, lat2, lon2) => {
//     const toRad = d => (d * Math.PI) / 180;
//     const R = 6371;
//     const dLat = toRad(lat2 - lat1);
//     const dLon = toRad(lon2 - lon1);
//     const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
//     return 2 * R * Math.asin(Math.sqrt(a));
// };
// const estimateEtaMins = (pLat, pLng, cLat, cLng) => {
//     if (pLat == null || pLng == null || cLat == null || cLng == null) return null;
//     const km = haversineKm(pLat, pLng, cLat, cLng);
//     const mins = Math.round((km / 30) * 60); // giả định 30km/h
//     return Math.max(mins, 5);
// };

// let postBookAppointment = (data) => new Promise(async (resolve, reject) => {
//     try {
//         // validate...
//         // tạo/tìm user...
//         // Lấy số slot đã đặt
//         const slotCount = await db.Booking.count({
//             where: {
//                 doctorId: data.doctorId,
//                 date: data.date,
//                 timeType: data.timeType,
//                 statusId: { [Op.in]: ['S1', 'S2'] } // chờ xác nhận hoặc đã xác nhận
//             }
//         });

//         const capacity = Number(process.env.MAX_NUMBER_SCHEDULE) || 1;
//         if (slotCount >= capacity) {
//             // FULL → tạo waitlist
//             // lấy clinic lat/lng từ Doctor_infor (bạn có thể thêm 2 cột lat/lng cho clinic nếu chưa có)
//             const docInfo = await db.Doctor_infor.findOne({ where: { doctorId: data.doctorId }, raw: true });
//             const clinicLat = docInfo?.lat || null;
//             const clinicLng = docInfo?.lng || null;
//             const eta = estimateEtaMins(data.patientLat, data.patientLng, clinicLat, clinicLng);

//             // tìm số thứ tự tiếp theo
//             const currentMax = await db.Waitlist.max('queueNumber', {
//                 where: { doctorId: data.doctorId, date: data.date }
//             });
//             const nextNumber = (currentMax || 0) + 1;

//             const entry = await db.Waitlist.create({
//                 doctorId: data.doctorId,
//                 patientId: user.id,
//                 date: data.date,
//                 reason: data.reason || null,
//                 status: 'W',
//                 queueNumber: nextNumber,
//                 etaMinutes: eta,
//                 patientLat: data.patientLat || null,
//                 patientLng: data.patientLng || null
//             });

//             // gửi email/thông báo “đã vào danh sách chờ”
//             await emailService.sendSimpleEmail({
//                 reciverEmail: data.email,
//                 patientName: data.fullName,
//                 time: data.timeString,
//                 doctorName: data.doctorName,
//                 language: data.language,
//                 redirectLink: null, // không cần verify khi waitlist
//                 extraContent: `Bạn đã được thêm vào danh sách chờ số ${nextNumber}. ETA ~ ${eta ?? '?'} phút.`
//             });

//             return resolve({ errCode: 3, errMessage: "Slot full → added to waitlist", waitlist: entry });
//         }

//         // Chưa full → tiếp tục booking như bình thường (gửi email verify S1...)
//         // ... code booking cũ của bạn ở đây ...

//     } catch (e) { reject(e); }
// });
let postVerifyBookAppointment = (data) => {
    return new Promise(async (resolve, reject) => {
        try {
            if (!data.token || !data.doctorId) {
                resolve({
                    errCode: 1,
                    errMessage: 'Missing parameter'
                });
            } else {
                let appointment = await db.Booking.findOne({
                    where: {
                        doctorId: data.doctorId,
                        token: data.token,
                        statusId: 'S1'   // chưa xác nhận
                    },
                    raw: false
                });

                if (appointment) {
                    appointment.statusId = 'S2'; // cập nhật sang đã xác nhận
                    await appointment.save();

                    resolve({
                        errCode: 0,
                        errMessage: 'Update the appointment succeed!'
                    });
                } else {
                    resolve({
                        errCode: 2,
                        errMessage: 'Appointment has been activated or does not exist'
                    });
                }
            }
        } catch (e) {
            reject(e);
        }
    });
};


module.exports = {
    postBookAppointment: postBookAppointment,
    postVerifyBookAppointment: postVerifyBookAppointment,
};
