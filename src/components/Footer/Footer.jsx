import React from 'react';

const Footer = () => {
    //style
    const style = {
        marginRight: "10px"
    }
    return (
        <div>
            <p>This my footer</p>
            <a style={style} href="/">Privecy</a>
            <a style={style} href="/">Contact Us</a>
            <a style={style} href="/">About us</a>
        </div>
    );
};

export default Footer;