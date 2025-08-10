import { CustomAxios } from "./CustomAxios"

export const Api = {
    getAll:async()=>{
        return await CustomAxios.get('/products')
    },
    store:async(data)=>{
        return CustomAxios.post('/products',data,{
            headers:{'Content-Type': 'multipart/form-data' }
        })
    },
    getCat:async()=>{
        return CustomAxios.get('/categories')
    },
    destroy:async(id)=>{
        return CustomAxios.delete(`/products/${id}`)
    },
    details:async(id)=>{
        return CustomAxios.get(`/products/${id}`)
    },
    update:async(id,data)=>{
        return CustomAxios.post(`/products/${id}`,data);
    }
    }