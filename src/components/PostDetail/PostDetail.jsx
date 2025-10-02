import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';

const PostDetail = () => {
    const post = useLoaderData()
    const navigate = useNavigate()
    // console.log(post);
    const {title, body} = post;

    return (
        <div className='border p-3'>
            <h1 className='font-bold'>{title}</h1>
            <p>{body}</p>
            <button onClick={() => navigate(-1)}>Go Back</button>
        </div>
    );
};

export default PostDetail;