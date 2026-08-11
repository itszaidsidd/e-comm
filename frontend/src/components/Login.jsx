import React from 'react'
import { useForm } from 'react-hook-form'
import { Navigate, useNavigate } from 'react-router-dom'


    

const Login = () => {
    const navigate=useNavigate()
    const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()

  const onSubmit=async(data)=>{
    console.warn(data)
    let result = await fetch('http://localhost:5000/login',{
      method:'post',
      body:JSON.stringify(data),
      headers:{
        'Content-Type':'application/json'
      }
    });
    result = await result.json();
    console.log(result)
    if(result.name){
      localStorage.setItem('user',JSON.stringify(result))
      navigate('/')
    }else{
      alert('Please Enter Correct details')
    }
  }

  return (
    <div className='form'>
      <h1>Login</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input type="text" {...register('email', {required:true})} placeholder='Enter Email'/>
        {errors.email && <span className='error-msg'>Email field is required</span>}
        <input type="password" {...register('password', {required:true})} placeholder='Enter Password'/>
        {errors.password && <span className='error-msg'>Password field is required</span>}
        <button className='btn'>Login</button>
      </form>
    </div>
  )
}

export default Login
