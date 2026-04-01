"use client";
import React from "react"
import Child from "./components/Child";
import"./globals.css";
 import { TransactionProvider } from "./components/transcontext";








  export default function Page(){

  return (

    
   <TransactionProvider>
     <Child/>
   </TransactionProvider>
     

      
      
  
  )
}