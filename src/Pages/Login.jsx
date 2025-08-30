import React, { useContext, useState } from 'react';
import { Button, Input ,link } from "@heroui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Schema } from '../schema/Loginschema.jsx';
import { sendLoginData } from '../services/authservices';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { AuthContext } from '../Context/AuthContext.jsx';


export default function Login() {
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    resolver: zodResolver(Schema),
    mode: 'onBlur',
    reValidateMode: 'onBlur'
  });
  const navigate = useNavigate();
  const { setIsLoggedIn } = useContext(AuthContext);
  async function signIn(userData) { 
    setLoading(true);
    const response = await sendLoginData(userData);
    if(response.message){
     localStorage.setItem('token', response.token);
setIsLoggedIn(true); // عيّني true بدل response.token
navigate('/');
    }else{
      setApiError(response.error)
    }
    setLoading(false)
  }

  return (
    <div>
      <div className="bg-white rounded-2xl shadow-2xl py-10 px-6 min-w-md">
        <h1 className="text-2xl text-center mb-4">Login Now</h1>
        <form onSubmit={handleSubmit(signIn)} className="flex flex-col gap-4">
          <Input isInvalid={Boolean(errors.email)} errorMessage={errors.email?.message} variant="bordered" label="Email" {...register('email')} type="email" />
          <Input isInvalid={Boolean(errors.password)} errorMessage={errors.password?.message} variant="bordered" label="Password" {...register('password')} type="password" />
          <div>
            <Button isLoading={loading} type="submit">Login</Button>
         <Link to="/auth/register" className="text-blue-600">
                SignUp
              </Link>
            {apiError &&<span className='text-center text-red-500'>{apiError}</span>}
          </div>
        </form>
      </div>
    </div>
  );
}