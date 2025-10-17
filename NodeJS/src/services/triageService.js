'use strict';

const RULES = [
    // TIM MẠCH
    {
        deptKey: 'CARDIO',
        vi: 'Tim mạch',
        keywords: [
            /đau ngực/i, /tức ngực/i, /đau tim/i,
            /hụt hơi/i, // có thể chồng với Hô hấp, nhưng tim mạch cũng dùng
            /tim đập nhanh/i, /hồi hộp/i,
            /tăng huyết áp/i, /hạ huyết áp/i, /huyết áp/i,
            /rối loạn mỡ máu/i, /mỡ máu/i, /cholesterol/i,
            /bệnh van tim/i, /hẹp.*van tim/i, /hở.*van tim/i, /hẹp động mạch chủ/i,
            /tim bẩm sinh/i, /tim to/i, /tiền sử tai biến/i,
            /đặt stent/i, /stent/i, /nong động mạch vành/i,
            /giãn tĩnh mạch chân/i
        ]
    },

    // HÔ HẤP
    {
        deptKey: 'RESP',
        vi: 'Hô hấp',
        keywords: [
            /ho/i, /khó thở/i, /khò khè/i, /hen/i,
            /viêm phổi/i, /đàm/i
        ]
    },

    // TAI MŨI HỌNG
    {
        deptKey: 'ENT',
        vi: 'Tai Mũi Họng',
        keywords: [
            /ù tai/i, /đau tai/i, /chảy máu tai/i,
            /thủng màng nhĩ/i, /điếc đột ngột/i,
            /viêm tai giữa/i,
            /\bamidan\b/i, /\bV\.?A\b/i, /viêm amidan/i, /viêm VA/i,
            /viêm xoang/i,
            /nghẹt mũi/i,
            /chảy máu cam/i,
            /đau cổ họng/i, /đau họng/i, /khó nuốt/i,
            /ho kéo dài/i,
            /ngủ ngáy/i
        ]
    },

    // MẮT
    {
        deptKey: 'OPHTH',
        vi: 'Mắt',
        keywords: [
            /đau mắt/i, /mờ mắt/i, /đỏ mắt/i,
            /viêm kết mạc/i, /cộm mắt/i
        ]
    },

    // TIÊU HOÁ
    {
        deptKey: 'GI',
        vi: 'Tiêu hoá',
        keywords: [
            /đau bụng/i, /tiêu chảy/i, /táo bón/i,
            /ợ nóng/i, /trào ngược/i, /buồn nôn/i, /nôn/i,
            /ăn uống kém/i, /không ngon/i, /rối loạn tiêu hóa/i, /bệnh trĩ/i, /\btrĩ\b/i,
            /\bHP\b/i, /heli?cobacter/i,
            /chướng bụng/i, /đầy bụng/i, /ợ chua/i, /đầy hơi/i,
            /co thắt thực quản/i, /hội chứng ruột kích thích/i,
            /đau dạ dày/i, /đau đại tràng/i, /đau thượng vị/i,
            /viêm dạ dày/i, /viêm đại tràng/i, /viêm tá tràng/i,
            /ung thư dạ dày/i, /u nang tuyến tụy/i,
            /bệnh gan/i, /bệnh mật/i, /gan mật/i,
            /nội soi dạ dày/i, /nội soi đại tràng/i, /nội soi tiêu hóa/i
        ]
    },

    // DA LIỄU
    {
        deptKey: 'DERM',
        vi: 'Da liễu',
        keywords: [
            /ngứa/i, /phát ban/i, /mụn/i, /chàm/i, /viêm da/i, /nổi mề đay/i,
            /vẩy nến/i, /da khô/i,
            /rám/i, /tàn nhang/i, /nám/i, /melasma/i,
            /mụn cóc sinh dục/i, /sùi mào gà/i,
            /nấm cơ thể/i, /nấm da đầu/i, /nấm móng/i, /nấm móng tay/i, /nấm móng chân/i,
            /rụng tóc/i, /hói đầu/i,
            /viêm da dị ứng/i, /viêm da tiếp xúc/i, /viêm da tiết bã/i,
            /viêm nang lông/i,
            /xơ cứng bì/i,
            /zona thần kinh/i, /\bzona\b/i
        ]
    },

    // CƠ XƯƠNG KHỚP
    {
        deptKey: 'ORTHO',
        vi: 'Cơ xương khớp',
        keywords: [
            /đau khớp/i, /đau lưng/i, /trật khớp/i, /viêm khớp/i,
            /gai cột sống/i, /đau vai gáy/i,
            /gout/i,
            /thoái hóa khớp/i, /thoái hóa cột sống/i, /thoái hóa đốt sống/i,
            /viêm gân/i,
            /tràn dịch khớp/i, /tràn dịch khớp gối/i, /tràn dịch khớp háng/i, /tràn dịch khớp khuỷu/i, /tràn dịch khớp vai/i,
            /loãng xương/i, /đau nhức xương/i,
            /viêm xương/i, /gai xương/i,
            /viêm cơ/i, /teo cơ/i, /đau mỏi cơ/i,
            /yếu cơ/i, /loạn dưỡng cơ/i,
            /chấn thương cơ/i, /chấn thương xương/i, /chấn thương khớp/i
        ]
    },

    // CỘT SỐNG (tách riêng giúp bắt trúng hơn các cụm phổ biến)
    {
        deptKey: 'SPINE',
        vi: 'Cột sống',
        keywords: [
            /đau cột sống/i, /đau thắt lưng/i,
            /chấn thương cột sống/i,
            /cột sống.*(đau|sưng|cong|vẹo)/i,
            /đau mỏi cổ vai gáy/i, /đau bả vai/i,
            /đau tê mông.*xuống chân/i,
            /phồng đĩa đệm/i,
            /tê bì tay chân/i,
            /thoái hóa đốt sống/i, /\bL4\b/i, /\bL5\b/i,
            /thoát vị đĩa đệm/i,
            /vôi hóa cột sống/i,
            /xẹp cột sống/i
        ]
    },

    // THẦN KINH
    {
        deptKey: 'NEURO',
        vi: 'Thần kinh',
        keywords: [
            /bại não/i,
            /đau đầu/i, /chóng mặt/i, /buồn nôn/i,
            /parkinson/i, /pakison/i, /tiền đình/i,
            /co cơ/i, /căng dây thần kinh/i,
            /động kinh/i, /(cơn )?vắng ý thức/i,
            /tê bì/i, /chèn dây thần kinh/i, /yếu liệt/i,
            /bồn chồn/i, /lo lắng/i, /hồi hộp/i, /run/i,
            /tăng động/i,
            /co rút cổ/i, /đau đầu với mặt/i, /đau mặt/i, /vã mồ hôi/i,
            /chấn thương đầu/i, /chấn thương thần kinh/i,
            /mất ngủ/i, /suy nhược thần kinh/i
        ]
    },

    // SẢN PHỤ KHOA
    {
        deptKey: 'OBGYN',
        vi: 'Sản phụ khoa',
        keywords: [
            /rối loạn kinh nguyệt/i, /trễ kinh/i, /chậm kinh/i, /đau bụng kinh/i, /rong kinh/i, /rong kinh kéo dài/i,
            /tắc (hai )?vòi trứng/i, /đa nang buồng trứng/i, /chụp vòi trứng/i,
            /hiếm muộn/i, /vô sinh/i,
            /khám phụ khoa/i, /kiểm tra phụ khoa/i, /viêm lộ tuyến/i,
            /khám thai/i, /siêu âm thai/i, /tiền sinh/i, /tiền hôn nhân/i,
            /loạn dưỡng vú/i,
            /thai lưu/i,
            /u xơ tử cung/i, /u nang buồng trứng/i
        ]
    },

    // NHI
    {
        deptKey: 'PED',
        vi: 'Nhi',
        keywords: [
            /trẻ/i, /bé/i, /sốt trẻ/i, /ho trẻ/i, /tiêu chảy trẻ/i, /quấy khóc/i,
            /bệnh lý sơ sinh/i, /bệnh tiêu hóa/i, /bệnh tuần hoàn/i, /bệnh hô hấp/i,
            /bệnh huyết học/i, /bệnh thận/i, /tiết niệu/i, /bệnh thần kinh/i, /bệnh ngoài da/i, /bệnh xương khớp/i
        ]
    },

    // Y HỌC CỔ TRUYỀN
    {
        deptKey: 'TRAD',
        vi: 'Y học cổ truyền',
        keywords: [
            /đau đầu/i, /mất ngủ/i, /suy nhược thần kinh/i,
            /đau mỏi tay chân/i, /thoái hóa khớp/i, /viêm khớp/i,
            /tăng huyết áp/i, /huyết áp thấp/i, /đau thắt ngực/i,
            /đau bụng/i, /rối loạn chức năng tiêu hóa/i
        ]
    },

    // CHÂM CỨU
    {
        deptKey: 'ACU',
        vi: 'Châm cứu',
        keywords: [
            /châm cứu/i,
            /đau đầu/i, /mất ngủ/i, /suy nhược thần kinh/i,
            /đau mỏi tay chân/i, /thoái hóa khớp/i, /viêm khớp/i,
            /tăng huyết áp/i, /huyết áp thấp/i, /đau thắt ngực/i,
            /đau bụng/i, /rối loạn chức năng tiêu hóa/i
        ]
    },

    // NGOẠI KHOA
    {
        deptKey: 'SURG',
        vi: 'Ngoại khoa',
        keywords: [
            // Ngoại tiêu hóa
            /viêm loét dạ dày/i, /ung thư dạ dày/i, /sỏi mật/i, /viêm tụy/i, /bệnh trĩ/i, /ung thư đại trực tràng/i,
            // Ngoại tiết niệu
            /sỏi thận/i, /viêm đường tiết niệu/i, /u xơ tuyến tiền liệt/i, /phì đại tuyến tiền liệt/i, /ung thư thận/i, /ung thư bàng quang/i,
            // Ngoại thần kinh
            /thoát vị đĩa đệm/i, /chấn thương cột sống/i, /u não/i,
            // Ngoại sản phụ khoa
            /u xơ tử cung/i, /u nang buồng trứng/i, /chửa ngoài tử cung/i,
            // Ngoại lồng ngực
            /ung thư phổi/i, /viêm màng phổi/i, /chấn thương ngực/i,
            // Ngoại tổng hợp
            /thành bụng/i, /tuyến giáp/i, /mạch máu/i,
            // Chấn thương chỉnh hình
            /gãy xương/i, /bong gân/i, /viêm khớp/i
        ]
    },

    // KHÁM TỔNG QUÁT
    {
        deptKey: 'GEN',
        vi: 'Khám tổng quát',
        keywords: [
            /mệt mỏi/i, /sốt/i, /đau mỏi/i, /khó chịu/i
        ]
    }
];

// Tính "điểm tin cậy" sơ bộ theo số từ khóa khớp
function confidenceFor(rule, text) {
    const hits = rule.keywords.filter(re => re.test(text)).length;
    return Math.min(0.5 + hits * 0.1, 0.95);
}

const triage = (textRaw = '') => {
    const text = (textRaw || '').trim();
    if (!text) return { deptKey: null, deptName: null, confidence: 0, reasons: [] };

    // Thu thập tất cả khoa có khớp ít nhất 1 từ khóa
    const candidates = [];
    for (const rule of RULES) {
        const matched = rule.keywords.some(re => re.test(text));
        if (matched) {
            candidates.push({
                deptKey: rule.deptKey,
                deptName: rule.vi,
                confidence: confidenceFor(rule, text),
            });
        }
    }

    if (!candidates.length) {
        return { deptKey: null, deptName: null, confidence: 0.2, reasons: [] };
    }

    // Chọn ứng viên có confidence cao nhất
    candidates.sort((a, b) => b.confidence - a.confidence);
    const best = candidates[0];
    return { ...best, reasons: candidates.map(c => ({ deptKey: c.deptKey, confidence: c.confidence })) };
};
// (bổ sung, nếu muốn map sang Specialty)
const { Op } = require('sequelize');
const db = require('../models');

async function findSpecialtyIdByNameLike(nameVi) {
    if (!nameVi) return null;
    const found = await db.Specialty.findOne({
        where: { name: { [Op.like]: `%${nameVi}%` } },
        attributes: ['id'],
        raw: true
    });
    return found?.id || null;
}
module.exports = { triage, findSpecialtyIdByNameLike };
