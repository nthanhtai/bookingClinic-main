import React, { Component } from 'react';
import { connect } from 'react-redux';
import './RemedyModal.scss';
import { FormattedMessage } from 'react-intl';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap';
import { toast } from 'react-toastify';
import moment from 'moment';
import { CommonUtils } from '../../../utils';
class RemedyModal extends Component {
    constructor(props) {
        super(props);
        this.state = {
            email: '',
            imgBase64: '',
        };
    }

    componentDidMount() {
        const { dataModal } = this.props;
        if (dataModal && dataModal.email) {
            this.setState({ email: dataModal.email });
        }
    }

    componentDidUpdate(prevProps) {
        if (prevProps.dataModal !== this.props.dataModal) {
            const email = this.props?.dataModal?.email || '';
            this.setState({ email, imgBase64: '' });
        }
    }

    handleOnchangeEmail = (event) => {
        this.setState({ email: event.target.value });
    };

    handleOnchangeImage = async (event) => {
        let data = event.target.files;
        let file = data[0];
        if (file) {
            let base64 = await CommonUtils.getBase64(file);
            this.setState({ imgBase64: base64 });
        }
    };

    handleSendRemedy = () => {
        // Có thể kiểm tra nhanh trước khi gửi
        // if (!this.state.email || !this.state.imgBase64) return;
        this.props.sendRemedy(this.state);
    };

    render() {
        let { isOpenRemedyModal, closeRemedyModal } = this.props;
        let { email } = this.state;

        return (
            <Modal isOpen={isOpenRemedyModal} className={'booking-modal-container'} size="md" centered>
                <div className="modal-header">
                    <h5 className="modal-title">Gửi hóa đơn khám bệnh thành công</h5>
                    <button
                        type="button"
                        className="close"
                        aria-label="Close"
                        onClick={closeRemedyModal}
                    >
                        <span aria-hidden="true">×</span>
                    </button>
                </div>

                <ModalBody>
                    <div className="row">
                        <div className="col-6 form-group">
                            <label>Email bệnh nhân</label>
                            <input
                                className="form-control"
                                type="email"
                                value={email}
                                onChange={this.handleOnchangeEmail}
                            />
                        </div>

                        <div className="col-6 form-group">
                            <label>Chọn file đơn thuốc</label>
                            <input
                                className="form-control-file"
                                type="file"
                                onChange={(event) => this.handleOnchangeImage(event)}
                            />
                        </div>
                    </div>
                </ModalBody>

                <ModalFooter>
                    <Button color="primary" onClick={() => this.handleSendRemedy()}>
                        Send
                    </Button>
                    <Button color="secondary" onClick={closeRemedyModal}>
                        Cancel
                    </Button>
                </ModalFooter>
            </Modal>
        );
    }
}

const mapStateToProps = (state) => ({
    language: state.app.language,
});

const mapDispatchToProps = () => ({});

export default connect(mapStateToProps, mapDispatchToProps)(RemedyModal);