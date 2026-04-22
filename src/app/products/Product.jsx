
const Product = ({product}) => {
    const {id, image, name, brand, rating, price} = product
    return ( 
        <div className="card bg-base-100 shadow-sm">
  <figure>
    <img
      src={image}
      alt={image} />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      {name}
      <div className="badge badge-secondary">NEW</div>
    </h2>
    <p>{brand}</p>
    <p>{price}</p>
    <p>{rating}</p>
    <div className="card-actions justify-end">
      <div className="badge badge-outline">Fashion</div>
      <div className="badge badge-outline">Products</div>
    </div>
  </div>
</div>
    );
};

export default Product;