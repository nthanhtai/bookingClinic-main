'use strict';
import db from '../models';
import { v4 as uuidv4 } from 'uuid';
import { Op } from 'sequelize';

const getWaitlistForDoctor = (doctorId, date) => {
    return new Promise(async (resolve, reject) => {
        try {
            const rows = await db.Waitlist.findAll({
                where: { doctorId, date, status: 'W' },
                order: [['queueNumber', 'ASC']],
                include: [
                    {
                        model: db.User, as: 'patientData',
                        attributes: ['id', 'email', 'firstName', 'address', 'gender', 'phonenumber'],
                        include: [{ model: db.Allcode, as: 'genderData', attributes: ['valueVi', 'valueEn'] }]
                    }
                ],
                raw: false, nest: true
            });
            resolve({ errCode: 0, data: rows });
        } catch (e) { reject(e); }
    });
};

/**
 * Gọi số đầu hàng chờ → tạo Booking (S1) cho bệnh nhân đó ở timeType chỉ định
 * Dùng transaction + lock để tránh 2 nơi gọi trùng lúc
 */
const serveNextFromWaitlist = (doctorId, date, timeType) => {
    return new Promise(async (resolve, reject) => {
        const t = await db.sequelize.transaction();
        try {
            // Lấy bản ghi đầu tiên đang chờ (FOR UPDATE)
            const entry = await db.Waitlist.findOne({
                where: { doctorId, date, status: 'W' },
                order: [['queueNumber', 'ASC']],
                lock: t.LOCK.UPDATE,
                transaction: t
            });
            if (!entry) {
                await t.rollback();
                return resolve({ errCode: 2, errMessage: 'Không có ai trong danh sách chờ.' });
            }

            // Kiểm tra có booking trùng slot chưa
            const existing = await db.Booking.findOne({
                where: { doctorId, date, timeType, patientId: entry.patientId },
                transaction: t
            });
            if (existing) {
                // Nếu đã có sẵn booking cho bệnh nhân này ở slot đó → đánh served và trả OK
                entry.status = 'S';
                await entry.save({ transaction: t });
                await t.commit();
                return resolve({ errCode: 0, data: { servedWaitlistId: entry.id, bookingId: existing.id, duplicated: true } });
            }

            // Tạo booking (S1: chờ xác nhận) + token verify
            const token = uuidv4();
            const newBooking = await db.Booking.create({
                statusId: 'S1',
                doctorId,
                patientId: entry.patientId,
                date,
                timeType,
                token
            }, { transaction: t });

            // Cập nhật waitlist -> Served
            entry.status = 'S';
            await entry.save({ transaction: t });

            await t.commit();
            resolve({ errCode: 0, data: { servedWaitlistId: entry.id, bookingId: newBooking.id, token } });
        } catch (e) {
            await t.rollback();
            reject(e);
        }
    });
};

module.exports = {
    getWaitlistForDoctor,
    serveNextFromWaitlist
};
