import { useEffect, useState } from "react"
import { useLoginFuncMutation } from "../auth/authApiSlice"
import { useDispatch } from "react-redux"
import { setToken } from "./authSlice"
import { useNavigate } from "react-router-dom"


const Login = () => {
    const dispatch=useDispatch()
    const navigate=useNavigate()

    const [login, { isError, error, isSuccess, isLoading ,data}] = useLoginFuncMutation()
     
    const handleSubmit = (e) => {
        e.preventDefault()
        login(values)
    }

    const [values, setValues] = useState({
        userName: "",
        password: ""
    })

    useEffect(() => {
        if (isSuccess){
            console.log(data);
            dispatch(setToken(data))
            navigate("/")
        }
    }, [isSuccess])


    const changeInput = (e) => {
        setValues({ ...values, [e.target.name]: e.target.value })
    }



    return (
        <div className="app">
            <form onSubmit={handleSubmit}>
                <h2>Login</h2>
                {isError && (
                    <div className="error-message">
                        {error?.data|| "An unexpected error occurred"}
                    </div>
                )}

                <div className="form-input">
                    <label for="userName">userName</label>
                    <input id="userName" name="userName" type="text" required onChange={changeInput} />
                </div>

                <div className="form-input">
                    <label for="password">password</label>
                    <input id="password" name="password" type="password" required onChange={changeInput} />
                </div>
                <button type="submit">Send</button>
                 <div> <h5>עדיין לא נרשמת?  <a href="./register">להרשמה</a></h5></div>
            </form>
        </div>
       
    )
}
export default Login