import Product from "./Product";

const getProducts = async () => {
    const res = await fetch('http://localhost:4000/products', {next : {revalidate : 10}});
    if (!res.ok) {
        throw new Error('Something Went Wrong Please try again letter');
    }
    return res.json();
}
const Products = async () => {
    const products = await getProducts();
    return (
        <div className="max-w-6xl mx-auto">
            <h2>Products : {products.length}</h2>
            <div className="grid grid-cols-3 gap-6">
                {
                    products.map(product => <Product key={product.id} product = {product}></Product>)
                }
            </div>
        </div>
    );
};

export default Products;