import React, { Component } from 'react';
import { LANGUAGES } from '../../utils';


class Comment extends Component {
    componentDidMount() {
        if (window.FB) {
            window.FB.XFBML.parse();
        }
    }

    componentDidUpdate(prevProps) {
        if (this.props.language !== prevProps.language || this.props.dataHref !== prevProps.dataHref) {
            if (window.FB) {
                window.FB.XFBML.parse();
            }
        }
    }


    renderFBComment = () => {
        if (window.FB) {
            window.FB.XFBML.parse();
        }
    };

    render() {
        let { dataHref, width } = this.props;

        return (
            <div
                className="fb-comments"
                dataHref={"https://developers.facebook.com/docs/plugins/comments#configurator"}
                data-width={width || '100%'}
                data-numposts="5"
            ></div>
        );
    }
}

export default Comment;
