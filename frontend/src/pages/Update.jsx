import { useEffect, useState } from 'react'
import { Input, Select } from '../ui/Input'
import { Button } from '../ui/Button'
import { Api } from '../api/Api'
import toast, { Toaster } from 'react-hot-toast'
import { useParams } from 'react-router-dom'

function Update() {
  const {id} = useParams()
  const [category, setCategory] = useState([])
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    quantity: '',
    category: '',
    image: null,
  })

  const fetchCat = async () => {
    try {
      const { data } = await Api.getCat()
      setCategory(data.category)
    } catch (error) {
      console.error('Erreur lors du chargement des catégories', error)
    }
  }
  const fetchProduct = async()=>{
    const {data} = await Api.details(id)
    setFormData({
        name: data.name,
        price: data.price,
        quantity: data.quantity,
        category: data.category_id,
        image: null,
    })

  }

  useEffect(() => {
    fetchCat()
    fetchProduct()
  }, [])

  const handleChange = (e) => {
    const { name, value, files } = e.target
    if (name === 'image') {
      setFormData((prevData) => ({
        ...prevData,
        image: files[0] || null,
      }))
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }))
    }
  }

  const handleUpdate = async (e) => {
    e.preventDefault()

    const payload = new FormData()
    payload.append('_method', 'PUT');

    payload.append('name', formData.name)
    payload.append('price', formData.price)
    payload.append('quantity', formData.quantity)
    payload.append('category', formData.category)
    if (formData.image) {
      payload.append('image', formData.image)
    }
    try {
      const response = await Api.update(id,payload)
      if (response.status === 200) {
        toast.success(response.data.message)
        setFormData({
          name: '',
          price: '',
          quantity: '',
          category: '',
          image: null,
        })
      }
    } catch (error) {
        console.log(error)
    }
  }

  return (
    <>
    <div><Toaster/></div>
      <h1>Update Product :</h1>
      <form onSubmit={handleUpdate} encType='multipart/form-data'>
        <Input
          label='Name Product'
          type='text'
          name='name'
          value={formData.name}
          change={handleChange}
        />
        <Input
          label='Price'
          type='text'
          name='price'
          value={formData.price}
          change={handleChange}
        />
        <Input
          label='Quantity'
          type='number'
          name='quantity'
          value={formData.quantity}
          change={handleChange}
        />
        <Select
          category={category}
          label='Category'
          name='category'
          value={formData.category}
          change={handleChange}
        />
        <Input
          label='Image'
          type='file'
          name='image'
          change={handleChange}
        />
        <Button color='success' value='Update' />
      </form>
    </>
  )
}

export default Update


