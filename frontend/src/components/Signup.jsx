import React from 'react'
import { useForm } from 'react-hook-form'

const Signup = () => {
    const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()

  const onSubmit=(data)=>{
    console.log(data)
  }

  return (
    <div className='form'>
      <h1>Register</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input type="text" {...register('name', {required:true})} placeholder='Enter name'/>
        {errors.name && <span className='error-msg'>Name field is required</span>}
        <input type="text" {...register('email', {required:true})} placeholder='Enter Email'/>
        {errors.email && <span className='error-msg'>Email field is required</span>}
        <input type="text" {...register('password', {required:true})} placeholder='Enter Password'/>
        {errors.password && <span className='error-msg'>Password field is required</span>}
        <button className='btn'>Singup</button>
      </form>
    </div>
  )
}

export default Signup
