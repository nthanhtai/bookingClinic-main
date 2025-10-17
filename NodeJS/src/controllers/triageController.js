'use strict';
const triageService = require('../services/triageService');

let postTriage = async (req, res) => {
    try {
        const { text } = req.body || {};
        const result = triageService.triage(text);
        let specialtyId = null;
        if (result?.deptName) {
            specialtyId = await triageService.findSpecialtyIdByNameLike(result.deptName);
        }
        return res.status(200).json({ errCode: 0, data: { ...result, specialtyId } });
    } catch (e) {
        console.error('postTriage error:', e);
        return res.status(200).json({ errCode: -1, errMessage: 'Server error' });
    }
};

module.exports = {
    postTriage,
};
