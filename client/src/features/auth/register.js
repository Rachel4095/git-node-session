import { useEffect, useState } from "react"
 import "./register.css"
import { useRegisterFuncMutation } from "./authApiSlice"
import { useNavigate } from "react-router-dom"
const Register = () => {

    const [register, { isError, error, isSuccess, isLoading }] = useRegisterFuncMutation()

    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        register(values)
        console.log("submitted clicked")
    }
    const [values, setValues] = useState({
        name: "",
        userName: "",
        password: "",
        email: ""
    })
    useEffect(() => {
        if (isSuccess)
            navigate('/login')
    }, [isSuccess])

    const changeInput = (e) => {
        setValues({ ...values, [e.target.name]: e.target.value })
    }

    return <div className="app">
        <form onSubmit={handleSubmit}>
            <h2>Register</h2>
            {isError && (
                <div className="error-message">
                    {error?.data || "An unexpected error occurred"}
                </div>
            )}
            <div className="form-input">
                <label for="name">Name</label>
                <input id="name" name="name" type="text" required onChange={changeInput} />
            </div>

            <div className="form-input">
                <label for="userName">userName</label>
                <input id="userName" name="userName" type="text" required onChange={changeInput} />
            </div>

            <div className="form-input">
                <label for="password">password</label>
                <input id="password" name="password" type="password" required onChange={changeInput} />
            </div>
            <div className="form-input">
                <label for="email">email</label>
                <input id="email" name="email" type="email" required onChange={changeInput} />
            </div>
            <button type="submit">Send</button>
            <div> <h5> <a href="./login">להתחברות</a></h5></div>
        </form>
    </div>
}
export default Register



