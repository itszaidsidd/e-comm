import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
    const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()

  const navigate=useNavigate();
  
  const onSubmit=async(data)=>{
    console.log(data.name,data.email,data.password)
    let result = await fetch('http://localhost:5000/register',{
      method:'post',
      body:JSON.stringify(data),
      headers:{
        'Content-Type':'application/json'
      },
    })
    result = await result.json()
    console.log(result)
    localStorage.setItem('user',JSON.stringify(result))
    navigate('/')
  }

  useEffect(()=>{
    const auth=localStorage.getItem('user')
    if(auth){
      navigate('/')
    }
  },[])

  return (
    <div className='form'>
      <h1>Register</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input type="text" {...register('name', {required:true})} placeholder='Enter name'/>
        {errors.name && <span className='error-msg'>Name field is required</span>}
        <input type="text" {...register('email', {required:true})} placeholder='Enter Email'/>
        {errors.email && <span className='error-msg'>Email field is required</span>}
        <input type="password" {...register('password', {required:true})} placeholder='Enter Password'/>
        {errors.password && <span className='error-msg'>Password field is required</span>}
        <button className='btn'>Singup</button>
      </form>
    </div>
  )
}

export default Signup
