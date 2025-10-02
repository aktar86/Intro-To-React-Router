import React, { use } from 'react';

const Users2 = ({userPromise}) => {
    const users2 = use(userPromise)
    console.log('users 2 data load:', users2);
    return (
        <div>
            <p>This is users 2</p>
        </div>
    );
};

export default Users2;