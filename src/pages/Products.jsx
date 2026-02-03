import { useEffect, useState } from "react";
import api from "../api/api";
import ProductCard from "../components/ProductCard";

const Products = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        api.get("/products").then(res => {
            setProducts(res.data.products);
        });
    }, []);

    return (
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {products.map(p => (
                <ProductCard key={p._id} product={p} />
            ))}
        </div>
    );
};

export default Products;
