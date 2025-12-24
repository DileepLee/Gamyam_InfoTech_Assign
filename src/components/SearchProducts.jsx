import { useEffect, useState } from 'react';
import ProductData from '../assets/products.json';

const SearchProducts = () => {

    const [searchInput, setSearchInput] = useState("");
    const [product, setProducts] = useState(ProductData);
    
    useEffect(()=>{
        let timer = setTimeout(() => {
            let filteredProduct = ProductData.filter((p)=> p.name.toLowerCase().includes(searchInput.toLowerCase()) || p.category.toLowerCase().includes(searchInput.toLowerCase()));
            setProducts(filteredProduct);
        }, 500);
        return () => clearTimeout(timer)
    },[searchInput]);
  return (
    <div className='flex flex-col justify-center items-center bg-zinc-950 min-h-screen px-4 pt-25 pb-10'>
        <h1 className="font-sans text-4xl font-bold text-zinc-400">2. Search Products</h1>
        <div className='flex justify-center mt-6 w-full max-w-xl'>
            <input onChange={(e)=> setSearchInput(e.target.value)} className='h-12 w-200 px-4 bg-zinc-900 border border-amber-600 rounded-tl-2xl rounded-bl-2xl text-zinc-300 font-mono font-bold focus:outline-none focus:ring-1 focus:ring-amber-600' placeholder='Search by product name / category...?' type="text" />
            <button className='h-12 p-3 border border-amber-600 text-zinc-300 font-mono font-bold rounded-tr-2xl rounded-br-2xl  hover:bg-amber-600 transition cursor-pointer'>Search</button>
        </div>
        <table className="table table-sm table-border w-300 mt-15">
            <thead className="text-center text-amber-600">
                <tr>
                    <th className="text-muted">ID</th>
                    <th className="text-muted">NAME</th>
                    <th className="text-muted">PRICE</th>
                    <th className="text-muted">CATEGORY</th>
                    <th className="text-muted">STOCKS</th>
                    <th className="text-muted">CREATED DATE</th> 
                </tr>
            </thead>
            <tbody className='text-center mt-5'>
                {product.map((item, index)=> (
                    <tr key={index} className="align-middle pt-10 text-zinc-300">
                    <td className='pt-5'>{item.id}</td>
                    <td className='pt-5'>{item.name}</td>
                    <td className='pt-5'>{item.price}</td>
                    <td className='pt-5'>{item.category}</td>
                    <td className='pt-5'>{item.stock}</td>
                    <td className='pt-5'>{new Date(item.createdAt).toLocaleDateString("en-IN")}</td>
                </tr>
                ))}
            </tbody>
        </table>
    </div>
  )
}

export default SearchProducts
