import { Routes, Route } from
  "react-router-dom"
import Register from "./features/auth/register"
import Login from "./features/auth/login"
import Layout from "./components/Layout";
import GetAllProducts from "./features/Products/getAllProducts";
import "./App.css"
import "./flags.css"
import DeleteProducte from "./features/Products/deleteProducte";
import GetTheProducte from "./features/Products/getTheProducte";
import GetBasket from "./features/basket/GetBasket";
import GetCategorey from "./features/Products/GetCategorey";
import Home from "./features/Home/home"

function App() {
  return (
    <div className="App">

      <Routes>
        <Route path='/' element={<Layout />}>
          <Route path='/' element={<Home></Home>} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/הכל' element={<GetAllProducts />} />
          <Route path='/getCategory/:category' element={<GetCategorey />} />
          <Route path='/getCategory/:category' element={<GetCategorey />} />
          <Route path='/getCategory/:category' element={<GetCategorey />} />
          <Route path='/getCategory/:category' element={<GetCategorey />} />
          <Route path='/getCategory/:category' element={<GetCategorey />} />
          <Route path='/getCategory/:category' element={<GetCategorey />} />
          <Route path='/DeleteProducte' element={<DeleteProducte />} />
          <Route path='/getTheProduct/:id' element={<GetTheProducte />} />
          <Route path='/basket' element={<GetBasket />} />
        </Route>
      </Routes>

    </div>
  );
}

export default App;
