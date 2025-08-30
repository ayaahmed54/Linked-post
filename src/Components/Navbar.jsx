import React, { useContext, useState } from 'react';
import { Navbar as HeroNavbar, NavbarBrand, NavbarContent, NavbarItem, link, Button } from '@heroui/react';
import { NavLink, useNavigate } from 'react-router-dom';
import { CounterContext } from '../Context/CouterContext';
import { AuthContext } from '../Context/AuthContext';
import { Link } from 'react-router-dom';
export default function Navbar() {
let {isLoggedIn,setIsLoggedIn ,setuserData}=useContext(AuthContext)
  const navigate=useNavigate();
 function LogOut(){
  localStorage.removeItem('token');
  setIsLoggedIn(null);
  setuserData(null);
  navigate('auth/login')

 }
let { Counter } = useContext(CounterContext);
  return (
    <HeroNavbar position="static">
      <NavbarBrand>
        <Link to={'/'} className="font-bold text-inherit">Linked-Posts{Counter}</Link>
      </NavbarBrand>
      
      <NavbarContent justify="end">
        {isLoggedIn ? <>
          <NavbarItem onClick={LogOut}>
           
              LogOut
           
          </NavbarItem>
          <NavbarItem>
            <NavLink to={'profile'}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
</svg>
</NavLink>
          </NavbarItem>

        </>: (
          <>
            <NavbarItem>
              <NavLink to="/auth/register">SignUp</NavLink>
            </NavbarItem>
            <NavbarItem>
              <NavLink to="/auth/login">SignIn</NavLink>
            </NavbarItem>
          </>
        )}
      </NavbarContent>
    </HeroNavbar>
  );
}