import React from "react"
import { useDispatch, useSelector } from "react-redux"
const counter=()=>{
    const handleIncrement=()=>{
        const count=useSelector((state)=>state.counter.value)
        useDispatch(increment())
    }
    return(
        <>
        <h1>{count}</h1>
        <button onClick={handleIncrement}>+</button>
        <button>-</button>
        <button>Reset</button>
        </>
    )
}