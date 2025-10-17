import React, { Component } from 'react';
import { connect } from 'react-redux';
import { postVerifyBookAppointment } from '../../services/userService';
import HomeHeader from '../HomePage/HomeHeader';
import './VerifyEmail.scss';

class VerifyEmail extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isLoading: true,
            statusVerify: false,
            errCode: 0,
        };
    }

    async componentDidMount() {
        if (this.props.location && this.props.location.search) {
            let urlParams = new URLSearchParams(this.props.location.search);
            let token = urlParams.get('token');
            let doctorId = urlParams.get('doctorId');

            try {
                let res = await postVerifyBookAppointment({ token, doctorId });

                if (res && res.errCode === 0) {
                    this.setState({
                        isLoading: false,
                        statusVerify: true,
                        errCode: 0,
                    });
                } else {
                    this.setState({
                        isLoading: false,
                        statusVerify: false,
                        errCode: res?.errCode || -1,
                    });
                }
            } catch (e) {
                this.setState({
                    isLoading: false,
                    statusVerify: false,
                    errCode: -1,
                });
            }
        }
    }

    render() {
        let { isLoading, statusVerify, errCode } = this.state;

        return (
            <>
                <HomeHeader />
                <div className="verify-email-container">
                    {isLoading ? (
                        <div className="loading">Đang xử lý xác nhận...</div>
                    ) : (
                        <div>
                            {statusVerify && errCode === 0 ? (
                                <div className="infor-booking success">
                                    ✅ Xác nhận lịch hẹn thành công!
                                </div>
                            ) : (
                                <div className="infor-booking error">
                                    ❌ Lịch hẹn không tồn tại hoặc đã xác nhận trước đó!
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </>
        );
    }
}

const mapStateToProps = (state) => {
    return {
        language: state.app.language,
    };
};

export default connect(mapStateToProps)(VerifyEmail);
