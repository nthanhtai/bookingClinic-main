import React, { Component } from "react";
import { connect } from 'react-redux';
import { FormattedMessage } from "react-intl";
class HomeFooter extends Component {
    render() {
        let setting = {
            dots: false,
            infinite: true,
            speed: 500,
            slidesToShow: 4,
            slidesToScroll: 1
        };
        return (

            <div className="home-footer">

                <p>&copy; 2025 Quyết Thắng . More information.
                    <a target="_blank" href="https://www.facebook.com/quyet.thang.1422409"> &#8594; Click here &#8592;</a></p>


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
export default connect(mapStateToProps, mapDispatchToProps)(HomeFooter);