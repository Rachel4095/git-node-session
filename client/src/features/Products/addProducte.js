
// import { useState } from "react"
// import{useAddProducteMutation} from "./productsApiSlice"


// const AddProduct=()=>{
// const [addProduct,{isError,error,isSuccess}]=useAddProducteMutation()

// const[values,setValues]=useState({
//     name:"",
//     descreption:"",
//     category:"",
//     price:0,
//     imageUrl:"",
//     rating:0,
//     inventoryStatus:""
// })

// const handleSubmit=(e)=>{
//     e.preventDefault()
//     addProduct(values)
// }

// const changeInput=(e)=>{
//     setValues({...values,[e.target.name]:e.target.value})
// }



// return(
//     <form onSubmit={handleSubmit}>
//             <h2>הכנס מוצר</h2>
//             {isError && (
//                 <div className="error-message">
//                     {error?.data || "An unexpected error occurred"}
//                 </div>
//             )}
            
//             <div className="form-input">
//                 <label for="name">Name</label>
//                 <input id="name" name="name" type="text" required onChange={changeInput} />
//             </div>

//             <div className="form-input">
//                 <label for="description">description</label>
//                 <input id="description" name="description" type="text" required onChange={changeInput} />
//             </div>

//             <div className="form-input">
//                 <label for="category">category</label>
//                 <input id="category" name="category" type="category" required onChange={changeInput} />
//             </div>
//             <div className="form-input">
//                 <label for="price">price</label>
//                 <input id="price" name="price" type="number" required onChange={changeInput} />
//             </div>
//             <div className="form-input">
//                 <label for="imageUrl">imageUrl</label>
//                 <input id="imageUrl" name="imageUrl" type="text" required onChange={changeInput} />
//             </div>
//             <div className="form-input">
//                 <label for="rating">rating</label>
//                 <input id="rating" name="rating" type="number" required onChange={changeInput} />
//             </div>
//             <div className="form-input">
//                 <label for="inventoryStatus">inventoryStatus</label>
//                 <input id="inventoryStatus" name="inventoryStatus" type="text" required onChange={changeInput} />
//             </div>


//             <button type="submit">Send</button>
//             <div> <h5> <a href="./login">להתחברות</a></h5></div>
//         </form>

// )
// }

// export default AddProduct