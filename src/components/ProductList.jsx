import { useEffect, useState } from "react";
import Product from "./Product";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const getProduits = () => {
    setLoading(true);
    fetch(`https://fakestoreapi.com/products`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Network connection was not ok!`);
        }
        return res.json();
      })
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    getProduits();
  }, []);

  const displayproducts = () => {
    const productTemp = products.filter((product) =>
      product.title.toLowerCase().includes(searchInput.toLowerCase())
    );
    if (productTemp.length > 0) {
      return productTemp.map((product) => (
        <Product key={product.id} {...product} />
      ));
    }
    return (
      <tr>
        <td colSpan="7">No items</td>
      </tr>
    );
  };

  return (
    <div>
      <h2 className="text-bg-primary py-2">List des Produits</h2>
      <div className="container mt-4">
        <form>
          <input
            type="text"
            className="form-control w-100"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search here...."
          />
        </form>
      </div>
      {error && (
        <div className="alert alert-danger " role="alert">
          Error : {error}
        </div>
      )}
      {loading && (
        <div className="text-bg-info py-2" role="status">
          Loading data......
        </div>
      )}
      {!loading && (
        <div className="container mt-4">
          <table className="table table-striped table-bordered">
            <thead className="table-dark">
              <tr>
                <th>Id</th>
                <th>Title</th>
                <th>Price</th>
                <th>Description</th>
                <th>category</th>
                <th>Image</th>
                <th>Rating</th>
              </tr>
            </thead>
            <tbody>{displayproducts()}</tbody>
          </table>
        </div>
      )}
    </div>
  );
}
