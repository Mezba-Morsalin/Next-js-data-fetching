
import React from 'react';

// const getPost =async  () => {
//     const res = await fetch('https://jsonplaceholder.typicode.com/posts');
//     return res.json()
// }
const getPost =async  () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    if (!res.ok) {
        throw new Error('Something Went Wrong Please try again letter')
    }
    return res.json()
}
const PostPage = async () => {
    // const res = await fetch ('https://jsonplaceholder.typicode.com/posts');
    // const datas = await res.json()
    const datas = await getPost()
    return (
        <div>
            <h1>{datas.length}</h1>
            <h2>Post ar Coming Soon</h2>
        </div>
    );
};

export default PostPage;