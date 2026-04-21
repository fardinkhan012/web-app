import React,{useState} from 'react'


const Login = () => {
  const [name,setName]=useState('')
  const[password,setPassword]=useState('')

  const handleChange=(e)=>{

setName(e.target.value)

console.log(e.target.value)
  }
  const handleChangePassword=(e)=>{

setPassword(e.target.value)

console.log(e.target.value)
  }
  return (
    <div className='login'>
     <div className="container">
        
            <h2>Enter your name</h2>
            <input type="text" className='inp' value={name} onChange={handleChange}></input>
            <h2>Enter your password</h2>
            <input type="password" className='inp' value={password} onChange={handleChangePassword}></input>
            <button className='btn' style={{backgroundColor:"blue"}} type='submit'>Submit</button>
            <button className='btn' style={{backgroundColor:"red"}} type='reset'>Reset</button>
       
     </div>
    </div>
  )
}

export default Login
