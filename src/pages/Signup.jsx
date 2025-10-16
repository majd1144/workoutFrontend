import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from 'axios'

const  Signup=() => {
    const[email,setEmail]=useState('')
    const[password,setPassword]=useState('')
    const navigate=useNavigate()
    const[error,setError]=useState(null)
    const[isLoading,setIsLoaading]=useState(null)
    const handsubmit =async (e) =>{
        e.preventDefault()
        try{
            setIsLoaading(true)
            setError(null)
            const response= await axios.post(import.meta.env.VITE_URI+'/api/users/signup',{email,password})
      localStorage.setItem('user', JSON.stringify(response.data))
      setIsLoaading(false)
      navigate('/')
      window.location.reload();//تاكيد للنافيقيت الي ضفتها فووق

        }catch(error){
            setIsLoaading(false)
            setError(error.response.data.error)
        }
    }
  return (
    <form  className="signup" onSubmit={handsubmit}>
        <h3>Sign Up</h3>
        <label>Email address:</label>
        <input type="text"
        onChange={(e)=>setEmail(e.target.value)}
        value={email}
        />
        <label>Password:</label>
        <input type="password"
        onChange={(e)=>setPassword(e.target.value)}
        value={password}
        />

        <button disabled={isLoading}>Sign Up</button>
        {error && <div className="error">{error}</div>}
    </form>
  )
}
export default Signup;
