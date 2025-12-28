import React, { useContext, useState } from 'react'
import { GlobalContext } from '../context/GlobalState';

const AddTransaction = () => {

  
  const [text,setText] = useState('');
  const [amount,setAmount] = useState(0);
  
  const {addTransaction} = useContext(GlobalContext)


    const textHandler = (e) => {
        setText(e.target.value)
    }

    const amountHandler = (e) => {
        setAmount(e.target.value)
    }

    const onAdd = (e) => {
      e.preventDefault()
      const newTransaction = {
        id : Math.floor(Math.random() *1000000),
        text,
        amount:+amount
      }
      addTransaction(newTransaction)
    }

  return (
  <>
  <h3>Add new transaction</h3>
      <form onSubmit={onAdd}>
        <div className="form-control">
          <label htmlFor="text">Text</label>
          <input type="text" value={text} onChange={textHandler}  placeholder="Enter text..." />
        </div>
        <div className="form-control">
          <label htmlFor="amount"
            >Amount <br />
            (negative - expense, positive - income)</label
          >
          <input type="number" value={amount} onChange={amountHandler} placeholder="Enter amount..." />
        </div>
        <button className="btn">Add transaction</button>
      </form>
  </>
  )
}

export default AddTransaction