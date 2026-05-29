import { useState } from 'react'
import Cabecalho from './Componentes/Cabecalho'
import Corpo from './Componentes/Corpo'
import Login from './Componentes/Login'
import { useEffect } from 'react'
import { useNavigate } from 'react-router'


function App() {
  let navega = useNavigate()

  useEffect(()=>{
    if(!localStorage.getItem("Logado") && localStorage.getItem("Logado")!="sim"){
      navega("/login")
    }
  },[])

  return (
    <>
      <Cabecalho/>
      <Corpo/>
     
    </>
  )
}

export default App
