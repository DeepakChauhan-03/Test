import { useEffect } from 'react';
import {useNavigate} from 'react-router-dom'

export default function CheckAuth(children){
  const isAuthenticated = false;
  const navigate = useNavigate();

  useEffect(()=>{
    if(!isAuthenticated){
        navigate("/")
    }
  },[])

  return children
}
