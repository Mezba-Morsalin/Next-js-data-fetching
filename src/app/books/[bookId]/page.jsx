import React from 'react';

export const generateStaticParams= async () => {
    const res = await fetch('http://localhost:4000/books');
    const books = await res.json();
    return books.map(book => ({bookId : book.id}))
    // return books.slice(0,2).map(book => ({bookId : book.id}));
}

const bookPage = async ({params}) => {
    const {bookId} = await params
    const res = await fetch(`http://localhost:4000/books/${bookId}`);
    const bookDetails = await res.json();
    return (
        <div>
            <h1>{bookDetails.title}</h1>
            <p>{bookDetails.price}</p>
        </div>
    );
};

export default bookPage;