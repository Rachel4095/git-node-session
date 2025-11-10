
import apiSlice from "../../app/apiSlice";

const productsApiSlice=apiSlice.injectEndpoints({
    endpoints:(build)=>({
        getAllProducte:build.query({
            query:()=>({
                url:"api/products",
                method:"GET"
            })
        }),
        addProducte:build.mutation({
            query:(productsValues)=>({
                url:"api/products",
                method:"POST",
                body:productsValues
            })
        }),
        deleteProducte:build.mutation({
            query:(idProduct)=>({
                url:"api/products",
                method:"DELETE",
                body:idProduct
            })
        }),
        updateProducte:build.mutation({
            query:(values)=>({
                url:`api/products/${values._id}`,
                method:"PUT",
                body:values
            })
        }),
        getTheProducte:build.query({
            query:(id)=>({
                url:`api/products/getTheProducte/${id}`,
                method:"GET"
            })
        }),
        getCategorey:build.query({
            query:(categorey)=>({
            url:`api/products/${categorey}`,
            method:"GET"
           
            })
        })

    })
})

export const{useGetAllProducteQuery,useAddProducteMutation,useDeleteProducteMutation,useUpdateProducteMutation,useGetTheProducteQuery,useGetCategoreyQuery}=productsApiSlice