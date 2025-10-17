'use strict';
const waitlistService = require('../services/waitlistService');

let getWaitlist = async (req, res) => {
    try {
        const { doctorId, date } = req.query;
        if (!doctorId || !date) {
            return res.status(200).json({ errCode: 1, errMessage: 'Missing required parameters' });
        }
        const result = await waitlistService.getWaitlistForDoctor(doctorId, date);
        return res.status(200).json(result);
    } catch (e) {
        return res.status(200).json({ errCode: -1, errMessage: 'Server error' });
    }
};

let postServeNext = async (req, res) => {
    try {
        const { doctorId, date, timeType } = req.body;
        if (!doctorId || !date || !timeType) {
            return res.status(200).json({ errCode: 1, errMessage: 'Missing required parameters' });
        }
        const result = await waitlistService.serveNextFromWaitlist(doctorId, date, timeType);
        return res.status(200).json(result);
    } catch (e) {
        return res.status(200).json({ errCode: -1, errMessage: 'Server error' });
    }
};

module.exports = {
    getWaitlist,
    postServeNext
};
