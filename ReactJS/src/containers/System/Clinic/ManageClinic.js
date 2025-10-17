import React, { Component } from 'react';
import { connect } from 'react-redux';
import { FormattedMessage } from 'react-intl';
import './ManageClinic.scss';
import MarkdownIt from 'markdown-it';
import MdEditor from 'react-markdown-editor-lite';
import { CommonUtils } from '../../../utils';
import { createNewClinic } from '../../../services/userService';
import { toast } from 'react-toastify';

const mdParser = new MarkdownIt();

class ManageClinic extends Component {
    constructor(props) {
        super(props);
        this.state = {
            name: '',
            address: '',
            imageBase64: '',
            descriptionHTML: '',
            descriptionMarkdown: '',
        };
    }

    handleOnChangeInput = (event, id) => {
        this.setState({ [id]: event.target.value });
    }

    handleEditorChange = ({ html, text }) => {
        this.setState({
            descriptionHTML: html,
            descriptionMarkdown: text,
        });
    }

    handleOnChangeImage = async (event) => {
        let file = event.target.files[0];
        if (file) {
            let base64 = await CommonUtils.getBase64(file);
            this.setState({ imageBase64: base64 });
        }
    }

    handleSaveNewClinic = async () => {
        let { name, address, imageBase64, descriptionMarkdown } = this.state;

        if (!name || !address || !imageBase64 || !descriptionMarkdown) {
            toast.error("Please fill all fields!");
            return;
        }

        let res = await createNewClinic(this.state);
        if (res && res.errCode === 0) {
            toast.success("Add new clinic succeeds!");
            this.setState({
                name: '',
                address: '',
                imageBase64: '',
                descriptionHTML: '',
                descriptionMarkdown: '',
            });
        } else {
            toast.error("Something went wrong...");
            console.log("check", res);
        }
    }

    render() {
        return (
            <div className='manage-clinic-container'>
                <div className='m-s-title'>
                    <FormattedMessage id="manage-clinic-container.title" />
                </div>

                <div className='add-new-clinic row'>
                    <div className='col-6 form-group'>
                        <label>
                            <FormattedMessage id="manage-clinic-container.nameClinic" />
                        </label>
                        <input
                            className='form-control'
                            type='text'
                            value={this.state.name}
                            onChange={(event) => this.handleOnChangeInput(event, 'name')}
                        />
                    </div>

                    <div className='col-6 form-group'>
                        <label>
                            <FormattedMessage id="manage-clinic-container.imageClinic" />
                        </label>
                        <input
                            className='form-control-file'
                            type='file'
                            onChange={(event) => this.handleOnChangeImage(event)}
                        />
                    </div>

                    <div className='col-6 form-group'>
                        <label>
                            <FormattedMessage id="manage-clinic-container.addressClinic" />
                        </label>
                        <input
                            className='form-control'
                            type='text'
                            value={this.state.address}
                            onChange={(event) => this.handleOnChangeInput(event, 'address')}
                        />
                    </div>

                    <div className='col-12'>
                        <MdEditor
                            style={{ height: '300px' }}
                            renderHTML={text => mdParser.render(text)}
                            onChange={this.handleEditorChange}
                            value={this.state.descriptionMarkdown}
                        />
                    </div>

                    <div className='col-12'>
                        <button
                            className='btn-save-clinic'
                            onClick={this.handleSaveNewClinic}
                        >
                            <FormattedMessage id="manage-clinic-container.save" />
                        </button>
                    </div>
                </div>
            </div>
        );
    }
}

const mapStateToProps = state => {
    return { language: state.app.language };
};

const mapDispatchToProps = dispatch => {
    return {};
};

export default connect(mapStateToProps, mapDispatchToProps)(ManageClinic);
