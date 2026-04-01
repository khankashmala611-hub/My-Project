"use client";
import React, { useContext, useState } from "react";
import { TransactionContext } from "./transcontext";





export default function Child() {
    const { transactions, addTransaction } = useContext(TransactionContext);
    let [newDesc, setDesc] = useState("");
    let [newAmount, setAmount] = useState(0);
    const handleAddition = (event: any) => {
        event.preventDefault();
        if (Number(newAmount) === 0) {
            alert("please Enter correct value");
            return false;
        }
        addTransaction({
            amount: Number(newAmount),
            desc: newDesc
        })
        setDesc('');
        setAmount(0)
    }
    //   const getIncome = () =>{
    //     let income = 0;
    //     for (let i = 0; i < transactions.length; i++){
    //         if (transactions[i].amount > 0)
    //         income += transactions[i].amount
    //     }
    //     return income;
    //   }
    //   const getExpense = () =>{
    //     let Expense = 0;
    //     for (let i = 0; i < transactions.length; i++){
    //         if (transactions[i].desc < 0)
    //         Expense += transactions[i].desc

    //     }
    //     return Expense;
    //   }
    const getIncome = () => {
        return transactions
            .filter(trans => trans.amount > 0)
            .reduce((acc, trans) => acc + trans.amount, 0);
    }
    const getExpense = () => {
        return transactions
            .filter(trans => trans.amount < 0)
            .reduce((acc, trans) => acc + trans.amount, 0);
    }
    return (
        <div className="Container">
            <h1 className="text">Expense Tracker</h1>
            <h2>Your Balance <br />$ {getIncome() -Math.abs (getExpense())}</h2>
            <div className="rate-container">
                <h3>INCOME <br /><span style={{ color: 'green', fontSize: '40px' }}>$ {getIncome()}</span></h3><br />
                <h3>EXPENSE <br /><span style={{ color: 'red', fontSize: '40px' }}>$ {getExpense()}</span></h3>
            </div>
            <h2>History</h2>
            <hr />
            <ul className="transaction-list">
                {transactions.map((transObj, ind) => {
                    return (<li key={ind}>
                        <span>{transObj.desc}</span>
                        <span>$ {transObj.amount}</span>
                    </li>
                    )
                })}
            </ul>
            <h3>Add new transaction</h3>
            <hr />
            <form className="transaction-form" onSubmit={handleAddition}>
                <label>
                    Enter Description <br />
                    <input type="text"
                        value={newDesc}
                        placeholder="Description"
                        onChange={(ev: any) => setDesc(ev.target.value)} required />
                </label><br />
                <label>
                    Enter Amount <br />
                    <input type="number"
                        value={newAmount}
                        placeholder="Amount"
                        onChange={(ev: any) => setAmount(ev.target.value)} required />
                </label>
                <br />
                <input type="submit"
                    value="Add Transaction"
                    //  className="submit-btn"
                    style={{ backgroundColor: 'purple', color: 'white', padding: '10px 20px', border: 'none', cursor: 'pointer' }} />
            </form>

        </div>
    )

}