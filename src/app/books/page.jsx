import React from 'react';
import Book from './Book';

const books = async () =>{
    // const res = await fetch('http://localhost:4000/books', {cache : 'no-store'});
    const res = await fetch('http://localhost:4000/books', {next : {revalidate : 10}});
    if (!res.ok) {
        throw new Error('Something went wrong Please try again later')
    }
    return res.json();
}
const BooksPage = async () => {
    const booksData = await books();
    return (
        <div className='grid grid-cols-3 gap-10'>
            {
                booksData.map(bookData => <Book key={bookData.id} bookData = {bookData}></Book>)
            }
        </div>
    );
};

export default BooksPage;