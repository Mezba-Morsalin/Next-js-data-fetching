import Link from 'next/link';
import React from 'react';

const Book = ({bookData}) => {
    return (
        <div className="card bg-base-100 shadow-sm">
  <div className="card-body">
    <h2 className="card-title">{bookData.title}</h2>
    <p>{bookData.author}</p>
    <p>{bookData.rating}</p>
    <p>{bookData.price}</p>
    <div className="card-actions justify-end">
      <Link href={`/books/${bookData.id}`} className="btn btn-primary">See Details</Link>
    </div>
  </div>
</div>
    );
};

export default Book;