 "use client";
 import React, { addTransitionType } from "react";
 
 import  { createContext, useReducer } from "react";
 import transactionReducer from "./transReducer";
 
 
 const initialTransaction: any[] =[];
        //  {amount :500, desc :"Cash"},
        //  {amount :40, desc :"Book"},
        //  {amount :-200, desc :"Camera"},
        //  {amount : 100, desc :"bills"}
     
     interface TransactionContextType {
        transactions: any[];
        addTransaction: (transObj: any)=> void;
     }


    export const TransactionContext= createContext<TransactionContextType>({transactions: initialTransaction,
        addTransaction: () => {}
    });
    
    export const TransactionProvider = ({children}:{children:React.ReactNode})=>{
      let [state ,dispatch] = useReducer(transactionReducer,initialTransaction );
            function addTransaction(transObj:{amount:number, desc: string}){
                 dispatch({
                    type:"ADD",
                      
                     payload: {
                        amount:transObj.amount,
                        desc:transObj.desc,
                     },

                 })
            }
            return(
                <TransactionContext.Provider value={{
                  transactions: state,
                   addTransaction
                }}>
                                    
                    {children}
                    </TransactionContext.Provider>
            )
    }
