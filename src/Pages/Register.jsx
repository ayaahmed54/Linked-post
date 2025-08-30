
import React, { useState } from 'react';
import { Button, Input, Select, SelectItem , } from "@heroui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { sendRegisterData } from '../services/authservices';
import { useNavigate } from 'react-router-dom';
import { Schema } from '../schema/RegisterSchema.jsx';
import { Link } from 'react-router-dom';
export default function Register() {
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError ,] = useState('');
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      rePassword: '', 
      gender: '',
      dateOfBirth: ''
    },
    resolver: zodResolver(Schema ),
    mode: 'onBlur',
    reValidateMode: 'onBlur'
  });
const navigate = useNavigate();
  async function signUp(userData) {
    setLoading(true);
    const response = await sendRegisterData(userData);
    if(response.message){
       navigate('/login');
    }else{
      setApiError(response.error)
    }
    setLoading(false)
    
  }

  return (
    <div>
      <div className="bg-white rounded-2xl shadow-2xl py-10 px-6 min-w-md">
        <h1 className="text-2xl text-center mb-4">Register Now</h1>
        <form onSubmit={handleSubmit(signUp)} className="flex flex-col gap-4">
          <Input isInvalid={Boolean(errors.name)} errorMessage={errors.name?.message} variant="bordered" label="Name" {...register('name')} type="text" />
          <Input isInvalid={Boolean(errors.email)} errorMessage={errors.email?.message} variant="bordered" label="Email" {...register('email')} type="email" />
          <Input isInvalid={Boolean(errors.password)} errorMessage={errors.password?.message} variant="bordered" label="Password" {...register('password')} type="password" />
          <Input isInvalid={Boolean(errors.rePassword)} errorMessage={errors.rePassword?.message} variant="bordered" label="Re-password" {...register('rePassword')} type="password" /> {/* تغيير repassword إلى rePassword */}
          <div className='flex gap-3'>
            <Input isInvalid={Boolean(errors.dateOfBirth)} errorMessage={errors.dateOfBirth?.message} variant="bordered" label="DateOfBirth" {...register('dateOfBirth')} type="date" />
            <Select isInvalid={Boolean(errors.gender)} errorMessage={errors.gender?.message} variant="bordered" {...register('gender')} label="Select your gender">
              <SelectItem key={'male'}>Male</SelectItem>
              <SelectItem key={'female'}>Female</SelectItem>
            </Select>
          </div>
          <div>
            <Button isLoading={loading} type="submit">Register</Button>
              <div>if you have account please <Link to={'/auth/login'} className='text-blue-600'>signIn</Link></div>
            {apiError &&<span className='text-center text-red-500'>{apiError}</span>}
          </div>
        </form>
      </div>
    </div>
  );
}