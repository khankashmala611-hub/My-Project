"use client";


const transactionReducer = ((state: any, action: any) => {
    switch(action.type){
        case "ADD":{
            return [ ...state ,action.payload ]

        }
        default :
        return state;
    }
})
export default transactionReducer;