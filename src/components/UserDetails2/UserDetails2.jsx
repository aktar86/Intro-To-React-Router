import React, { use } from 'react';

const UserDetails2 = ({userPromise}) => {
    const user = use(userPromise)
    const {username, email} = user;
    return (
        <div>
            <h3>username: {username}</h3>
            <p>email: {email}</p>
        </div>
    );
};

export default UserDetails2;