import { useEffect, useState } from "react"
import { Api } from "../api/Api"
import { Link } from "react-router-dom"
import { MdDeleteSweep } from "react-icons/md"
import { TbInfoSquareRoundedFilled } from "react-icons/tb"
import { FaPencil } from "react-icons/fa6"
import toast, { Toaster } from "react-hot-toast"

function Display() {
  const[products,setProducts] = useState([])
  const[search,setSearch] = useState('')
  const[isLoading,setIsLoading] = useState(true)
  const filterProducts = products.filter((element)=>{
    return element.name.startsWith(search)
  })
  const fetchProduct = async()=>{
    try {
      const { data } = await Api.getAll()
      setProducts(data.products)
    } catch (error) {
      console.error("Erreur lors de la récupération des produits", error)
    } finally {
      setIsLoading(false)
    }
  }
  useEffect(()=>{
    fetchProduct()
    setIsLoading(true)
  }
  
  ,[])

  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce produit ?")) return
    try {
      const response = await Api.destroy(id)
      setProducts((prev) => prev.filter((p) => p.id !== id))
      toast.success(response.data.message)
    } catch (error) {
      console.error("Erreur lors de la suppression", error.response?.data || error)
    }
  }

  if (isLoading) return <>Chargement...</>
  return (
    <>
    <div><Toaster/></div>
    <h1>Liste of Products : </h1>
    <input 
        type="text" 
        value={search} 
        className="form-control" 
        placeholder="Search the Product...." 
        onChange={(e)=>setSearch(e.target.value)}
    />
      <table className="table table-striped mt-4">
        <thead>
          <tr>
          <th>#</th>
          <th>Name Product</th>
          <th>Price</th>
          <th>Quantity</th>
          <th>Category</th>
          <th>Image</th>
          <th colSpan="3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filterProducts.length>0 ? filterProducts.map((element=>{
            return <tr key={element.id}>
              <td>{element.id}</td>
              <td>{element.name}</td>
              <td>{element.price}</td>
              <td>{element.quantity}</td>
              <td>{element.category.name_category}</td>
              <td>
                <img width="12" src={`http://localhost:8000/storage/${element.image}`}/>
              </td>
              <td>
                <div className="d-flex gap-2">
                  <Link to={`/update/${element.id}`}><FaPencil className="text-success" /></Link>
                  <Link>                  <MdDeleteSweep
                      className="text-danger"
                      style={{ cursor: "pointer" }}
                      onClick={() => handleDelete(element.id)}
                    /></Link>
                </div>
              </td>
            </tr>
          })) : <tr><td colSpan='9' className="text-center">Aucun Product</td></tr> }
        </tbody>
      </table>
    </>
  )
}
export default Display