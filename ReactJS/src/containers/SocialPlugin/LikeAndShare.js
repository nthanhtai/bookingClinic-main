import React, { Component } from 'react';
import { connect } from 'react-redux';
import { LANGUAGES } from '../../utils';

class LikeAndShare extends Component {
    componentDidMount() {
        this.renderLikeAndShare();
    }

    componentDidUpdate(prevProps) {
        if (this.props.language !== prevProps.language || this.props.dataHref !== prevProps.dataHref) {
            this.renderLikeAndShare();
        }
    }

    renderLikeAndShare = () => {
        if (window.FB) {
            window.FB.XFBML.parse();
        }
    };

    render() {
        let { dataHref } = this.props;

        return (
            <div
                className="fb-like"
                data-href={dataHref}
                data-width=""
                data-layout="standard"
                data-action="like"
                data-size="small"
                data-share="true"
            ></div>
        );
    }
}

const mapStateToProps = (state) => {
    return {
        language: state.app.language,
    };
};

export default connect(mapStateToProps)(LikeAndShare);
