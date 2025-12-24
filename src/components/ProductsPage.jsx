import { useEffect, useState } from "react";
import ProductForm from "./ProductForm";
import ProductData from "../assets/products.json";

const ProductsPage = () => {
  //   const [products, setProducts] = useState(ProductData);
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem("products");
    return savedProducts ? JSON.parse(savedProducts) : ProductData;
  });
  const [editingProduct, setEditingProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
  localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const handleSave = (product) => {
    setProducts((prev) => {
    if (prev.some((p) => p.id === product.id)) {
      return prev.map((p) =>
        p.id === product.id ? product : p
      );
    }
    const lastId = prev.length > 0 ? Math.max(...prev.map((p) => Number(p.id))) + 1 : 1;
    return [...prev, {...product, id: lastId, createdAt: new Date()},];
    });
    setEditingProduct(null);
    setShowModal(false);
  };

  return (
    <>
    <div className="bg-zinc-950 flex flex-col justify-center items-center h-[100%] pt-25 pb-20">
        <h1 className="font-sans text-4xl font-bold text-zinc-400">3. Add & Edit Product</h1>
        <button className="mb-6 bg-cyan-600 px-4 py-2 rounded font-bold text-zinc-300 mt-10" onClick={() => {
                setEditingProduct(null);
                setShowModal(true);
            }}>Add Product</button>

        {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <div className="relative w-full max-w-xl">
            <button className="absolute top-3 right-3 text-zinc-300 cursor-pointer rounded bg-red-600 px-2 hover:text-white" onClick={() => setShowModal(false)}>✕</button>
            <ProductForm
              onSubmit={handleSave}
              editingProduct={editingProduct}
              onCancel={() => {
                setShowModal(false);
                setEditingProduct(null);
              }}
            />
          </div>
        </div>
      )}

      <div className="bg-zinc-900 pt-10 p-4 border border-amber-600 mt-10">
            <table className="table table-sm table-border w-250 m-3">
                <thead className="text-center text-amber-600">
                    <tr>
                        <th className="text-muted">Id</th>
                        <th className="text-muted">Name</th>
                        <th className="text-muted">Price</th>
                        <th className="text-muted">Category</th>
                        <th className="text-muted">Stock</th>
                        <th className="text-muted">Created</th>
                        <th className="text-muted">Update</th>
                    </tr>
                </thead>
                <tbody className='text-center'>
                    {products.map((item, index)=> (
                        <tr key={index} className="align-middle pt-10 text-zinc-300">
                        <td className='pt-5'>{item.id}</td>
                        <td className='pt-5'>{item.name}</td>
                        <td className='pt-5'>{item.price}</td>
                        <td className='pt-5'>{item.category}</td>
                        <td className='pt-5'>{item.stock}</td>
                        <td className='pt-5'>{new Date(item.createdAt).toLocaleDateString("en-IN")}</td>
                        <td><button className="mt-3 text-amber-400"onClick={() => {
                            setEditingProduct(item);
                            setShowModal(true);
                        }}>Edit</button></td>
                    </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
    </>
  );
};

export default ProductsPage;