import React from 'react';
import { Link, useNavigate } from 'react-router';

const Post = ({post}) => {
    const navigate = useNavigate()
    // console.log(post);
    const {id, title} = post;
    return (
        <div className='border mb-5'>
            <h1>{id}</h1>
            <p>{title}</p>
            <Link to={`/posts/${id}`}>Read More</Link>
            
        </div>
    );
};

export default Post;