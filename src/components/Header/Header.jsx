import React from 'react';
import { Link } from 'react-router';
import './Header.css'

const Header = () => {
    return (
        <div>
            <h1>This is header</h1>
            <nav>
                <Link to={'/'}>Home</Link>
                <Link to={'/Mobiles'}>Mobiles</Link>
                <Link to={'/laptop'}>Laptops</Link>
                <Link to={'/users'}>Users</Link>
                <Link to={'/users2'}>Users2</Link>
                <Link to={'/posts'}>Posts</Link>
            </nav>
        </div>
    );
};

export default Header;