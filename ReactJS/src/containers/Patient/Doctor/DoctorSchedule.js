import React, { Component } from 'react';
import { connect } from 'react-redux';
import './DoctorSchedule.scss';
import moment from 'moment';
import { LANGUAGES } from '../../../utils';
import { getScheduleDoctorByDate } from '../../../services/userService';
import { FormattedMessage } from 'react-intl';
import BookingModal from './Modal/BookingModal';

class DoctorSchedule extends Component {
    constructor(props) {
        super(props);
        this.state = {
            allDays: [],
            allAvalableTime: [],
            isOpenModalBooking: false,
            dataScheduleTimeModal: {},
        }
    }

    capitalizeFirstLetter(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    getArrDays = (language) => {
        let allDays = [];
        for (let i = 0; i < 7; i++) {
            let object = {};
            if (language === LANGUAGES.VI) {
                object.label = i === 0
                    ? `Hôm nay - ${moment().format('DD/MM')}`
                    : this.capitalizeFirstLetter(moment().add(i, 'days').format('dddd - DD/MM'));
            } else {
                object.label = i === 0
                    ? `Today - ${moment().format('DD/MM')}`
                    : moment().add(i, 'days').locale('en').format('dddd - DD/MM');
            }
            object.value = moment().add(i, 'days').startOf('day').valueOf();
            allDays.push(object);
        }
        return allDays;
    }

    async componentDidMount() {
        const { language, doctorIdFromParent } = this.props;
        const allDays = this.getArrDays(language);
        this.setState({ allDays });

        // --- Load lịch hôm nay ngay khi mount ---
        if (doctorIdFromParent) {
            let res = await getScheduleDoctorByDate(doctorIdFromParent, allDays[0].value);
            this.setState({
                allAvalableTime: res && res.errCode === 0 ? res.data : []
            });
        }
    }

    async componentDidUpdate(prevProps) {
        const { language, doctorIdFromParent } = this.props;

        // Khi đổi ngôn ngữ
        if (language !== prevProps.language) {
            const allDays = this.getArrDays(language);
            this.setState({ allDays });

            // Tự động load lịch hôm nay của bác sĩ hiện tại
            if (doctorIdFromParent) {
                let res = await getScheduleDoctorByDate(doctorIdFromParent, allDays[0].value);
                this.setState({
                    allAvalableTime: res && res.errCode === 0 ? res.data : []
                });
            }
        }

        // Khi chọn bác sĩ khác
        if (doctorIdFromParent !== prevProps.doctorIdFromParent) {
            const allDays = this.getArrDays(language);
            let res = await getScheduleDoctorByDate(doctorIdFromParent, allDays[0].value);
            this.setState({
                allAvalableTime: res && res.errCode === 0 ? res.data : []
            });
        }
    }

    handleOnChangeSelect = async (event) => {
        const { doctorIdFromParent } = this.props;
        if (doctorIdFromParent) {
            const date = event.target.value;
            let res = await getScheduleDoctorByDate(doctorIdFromParent, date);
            this.setState({
                allAvalableTime: res && res.errCode === 0 ? res.data : []
            });
        }
    }

    handleClickScheduleTime = (time) => {
        this.setState({
            isOpenModalBooking: true,
            dataScheduleTimeModal: time,
        })
    }

    closeBookingClose = () => {
        this.setState({ isOpenModalBooking: false });
    }

    render() {
        const { allDays, allAvalableTime, isOpenModalBooking, dataScheduleTimeModal } = this.state;
        const { language } = this.props;

        return (
            <>
                <div className='doctor-schedule-container'>
                    <div className='all-schedule'>
                        <select onChange={this.handleOnChangeSelect}>
                            {allDays.map((item, index) => (
                                <option value={item.value} key={index}>
                                    {item.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className='all-available-time'>
                        <div className='text-calendar'>
                            <i className='fas fa-calendar-alt'>
                                <span><FormattedMessage id="patient.detail-doctor.schedule" /></span>
                            </i>
                        </div>
                        <div className='time-content'>
                            {allAvalableTime && allAvalableTime.length > 0 ? (
                                <>
                                    <div className='time-content-btns'>
                                        {allAvalableTime.map((item, index) => {
                                            const timeDisplay = language === LANGUAGES.VI
                                                ? item.timeTypeData.valueVi
                                                : item.timeTypeData.valueEn;
                                            return (
                                                <button
                                                    key={index}
                                                    className={language === LANGUAGES.VI ? 'btn-vie' : 'btn-en'}
                                                    onClick={() => this.handleClickScheduleTime(item)}
                                                >
                                                    {timeDisplay}
                                                </button>
                                            )
                                        })}
                                    </div>
                                    <div className='book-free'>
                                        <span>
                                            <FormattedMessage id="patient.detail-doctor.choose" />
                                            <i className='far fa-hand-point-up'></i>
                                            <FormattedMessage id="patient.detail-doctor.book-free" />
                                        </span>
                                    </div>
                                </>
                            ) : (
                                <div className='no-schedule'>
                                    <FormattedMessage id="patient.detail-doctor.no-schedule" />
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <BookingModal
                    isOpenModal={isOpenModalBooking}
                    closeBookingClose={this.closeBookingClose}
                    dataTime={dataScheduleTimeModal}
                />
            </>
        )
    }
}

const mapStateToProps = state => ({
    language: state.app.language,
});

export default connect(mapStateToProps, null)(DoctorSchedule);
