import React, { useState } from 'react';
import { postTriage } from '../../services/userService';
import './SymptomTriageBox.scss';

export default function SymptomTriageBox({ onSuggestDepartment }) {
    const [text, setText] = useState('');
    const [loading, setLoading] = useState(false);
    const [resu, setResu] = useState(null);
    const [error, setError] = useState('');

    const handleSubmit = async () => {
        setError('');
        setResu(null);
        if (!text.trim()) {
            setError('Vui lòng mô tả triệu chứng của bạn.');
            return;
        }
        setLoading(true);
        try {
            const res = await postTriage({ text });
            if (res?.errCode === 0) {
                setResu(res.data); // res.data mới là payload triage
                if (typeof onSuggestDepartment === 'function') {
                    onSuggestDepartment(res.data);
                }
            } else {
                setError(res?.errMessage || 'Có lỗi xảy ra.');
            }
        } catch (e) {
            setError(e?.message || 'Không kết nối được máy chủ.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="triage-box">
            <h4>Chat phân loại triệu chứng</h4>
            <div className="triage-input">
                <textarea
                    placeholder="VD: Ho khan 3 ngày, sốt nhẹ, nghẹt mũi..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    rows={5}
                />
            </div>
            <div className="triage-actions">
                <button disabled={loading} onClick={handleSubmit}>
                    {loading ? 'Đang phân loại...' : 'Phân loại'}
                </button>
            </div>

            {error && <div className="triage-error">{error}</div>}

            {resu && (
                <div className="triage-result">
                    {resu.deptName ? (
                        <>
                            <div>
                                Gợi ý khoa: <b>{resu.deptName}</b>{' '}
                                <span>(độ tin cậy ~{Math.round((resu.confidence || 0) * 100)}%)</span>
                            </div>
                            <div className="triage-note">
                                * Gợi ý chỉ mang tính tham khảo, không thay thế tư vấn y khoa.
                            </div>
                        </>
                    ) : (
                        <div>
                            Chưa xác định rõ. Bạn có thể chọn <b>Khám tổng quát</b> hoặc mô tả chi tiết hơn.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
