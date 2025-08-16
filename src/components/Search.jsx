import { useState } from "react";

const Search = ({search,onSearch}) => {
    
    return (
        <div className="flex justify-center mb-4 mx-5">

            <input className="w-full md:w-1/2   p-2 border rounded" placeholder="Search..." value={search} onChange={(e)=>onSearch(e.target.value)} >

            </input>
            
        </div> 
        
     );
}
 
export default Search;