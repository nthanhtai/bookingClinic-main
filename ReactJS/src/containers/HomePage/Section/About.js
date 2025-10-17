import React, { Component } from "react";
import { connect } from 'react-redux';
import { FormattedMessage } from "react-intl";
import SymptomTriageBox from '../../../components/Triage/SymptomTriageBox';

class About extends Component {
    render() {
        let setting = {
            dots: false,
            infinite: true,
            speed: 500,
            slidesToShow: 4,
            slidesToScroll: 1
        };
        return (
            <div className="section-share  section-about">
                <div className="section-about-header">
                    Truyền thông nói về chính sách khám bệnh

                </div>
                <div className="section-about-content">
                    <div className="content-left">
                        <iframe
                            width="100%"
                            height="400px"
                            src="https://www.youtube.com/embed/JA_xgZ1wLn0?si=u8oQcVTPjlcXtWDX"
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        ></iframe>


                    </div>
                    <div className="content-right">
                        <div><p>Bệnh viện Đại học Y Dược TPHCM là bệnh viện đa khoa trực thuộc Đại học Y Dược TPHCM được xây dựng trên mô hình tiên tiến của sự kết hợp Trường-Viện với tầm nhìn trở thành Bệnh viện Đại học dẫn đầu Việt Nam và chuẩn quốc tế. Với sứ mệnh mang đến giải pháp chăm sóc sức khoẻ tối ưu bằng sự tích hợp giữa điều trị, nghiên cứu và đào tạo, Bệnh viện luôn nỗ lực phát huy những giá trị cốt lõi bền vững: Tiên phong - Thấu hiểu - Chuẩn mực - An toàn
                            Hãy đăng ký để tiếp cận ngay các kênh truyền thông giáo dục sức khoẻ chính thống của Bệnh viện Đại học Y Dược </p></div>
                        <div className='triage-box' style={{ maxWidth: 720, margin: '16px auto' }}>
                            <SymptomTriageBox
                                onSuggestDepartment={(res) => {
                                    if (res?.specialtyId) {

                                        window.location.href = `/detail-specialty/${res.specialtyId}`;
                                    }
                                }}
                            />
                        </div>
                    </div>

                </div>


            </div>
        );


    }

}
const mapStateToProps = state => {
    return {
        isLoggedIn: state.user.isLoggedIn,
        language: state.app.language,
    };
};
const mapDispatchToProps = dispatch => {
    return {

    };
};
export default connect(mapStateToProps, mapDispatchToProps)(About);