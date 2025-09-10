import React, { useContext, useState } from 'react'
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
  Button,
} from "@heroui/react";
import { TbSocial } from "react-icons/tb";
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AiFillHome } from "react-icons/ai";
import { IoMdContact } from "react-icons/io";
import { BsFillPostcardFill } from "react-icons/bs";
import { AuthorizedContext } from '../../Context/AuthorizedContext/AuthorizedContext';
import { CurrentUser } from '../../Context/CurrentUser/CurrentUser';



export default function NavBar() {

      const {token,setToken} = useContext(AuthorizedContext);
      const [isMenuOpen, setIsMenuOpen] = useState(false);
      const menuItems = [
        { name:"Home",path:'/home'},
        { name:"Posts",path:'/posts'},
        { name:"Profile",path:'/profile'},];
      const {currentUserData} = useContext(CurrentUser);
      let navigate = useNavigate();

      
      function logOut() {
        localStorage.removeItem('token');
        sessionStorage.removeItem('token');
        setToken(false)
        navigate('/')
      }


  return (
    <Navbar shouldHideOnScroll onMenuOpenChange='setIsMenuOpen' className='bg-navbar'>
      <NavbarBrand className='cursor-pointer max-w-fit' to='/'>
        {token?<NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="sm:hidden m-2.5 cursor-pointer p-4"
        />:<></>}
        <Link to='/'>
          <p className="font-bold text-inherit text-2xl sm:text-4xl inline">Social App</p>
          <TbSocial className='inline text-2xl align-top'/>
        </Link>
      </NavbarBrand>

      {token?<NavbarContent className="hidden sm:flex gap-4" justify="center">
        <NavbarItem>
          <NavLink color="foreground" to="/home">
            <AiFillHome className='inline text-2xl align-baseline' /> <span className='align-top'>Home</span>
          </NavLink>
        </NavbarItem>
        <NavbarItem>
          <NavLink aria-current="page" color="secondary" to="/posts">
            <BsFillPostcardFill className='inline text-2xl align-baseline' /> <span className='align-top'>Posts</span>
          </NavLink>
        </NavbarItem>
        <NavbarItem>
          <NavLink color="foreground" to="/profile">
            <IoMdContact className='inline text-2xl align-baseline ' /> <span className='align-top'>Profile</span>
          </NavLink>
        </NavbarItem>
      </NavbarContent>:<></>}
      

      {token?<NavbarContent as="div" justify="end" className='max-w-fit justify-self-end'>
        <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Avatar
              isBordered
              as="button"
              className="transition-transform"
              color="primary"
              name={currentUserData?.name}
              size="sm"
              src={currentUserData?.photo}
            />
          </DropdownTrigger>
          <DropdownMenu aria-label="Profile Actions" variant="flat">
            <DropdownItem key="profile" className="h-14 gap-2 ">
              <p className="font-semibold">Signed in as</p>
              <p className="font-semibold">{currentUserData?.email}</p>
            </DropdownItem>
            <DropdownItem as={Link} to='/settings' key="settings">My Settings</DropdownItem>
            <DropdownItem key="help_and_feedback">Help & Feedback</DropdownItem>
            <DropdownItem key="logout" color="danger" onClick={()=>logOut()}>
              Log Out
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </NavbarContent>:<></>}
      
      {token?<></>:<NavbarContent justify="end" className='max-w-fit'>
        <NavbarItem>
          <Button as={Link} className="me-2" color="primary" to='/register' variant="ghost">
            Sign Up
          </Button>
          <Button as={Link} to='/signin' color="primary">
            Sign In
          </Button>
        </NavbarItem>
      </NavbarContent>}
      
      <NavbarMenu >
        {menuItems.map((item , index) => (
          <NavbarMenuItem key={`${item.name}-${index}`}>
            <Link
              className="w-full text-black cursor-pointer"
              size="lg"
              to={item.path}
            >
              {item.name}
            </Link>
          </NavbarMenuItem>
        ))}
      </NavbarMenu>
       
    </Navbar>
  )
}

  
