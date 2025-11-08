// Parent component renamed
import { useCallback, useState } from "react";
import FruitImage from "./FruitImage";
const fruits={
    apple,
    banana,
    mango
};
export default function FruitSearchApp(){
    const [query,setQuery]= useState("");

    const getFruit= useCallback(()=>{
        return fruits[query]||null; 
    }, [query]);

    return(
        <div>
            <h2>Fruit Search</h2>
            <input type="text" placeholder="Type fruit name..." value={query}
            onChange={(e)=>setQuery(e.target.value)} 
            />
            <FruitImage getFruit={getFruit}/>
        </div>
    );
}
