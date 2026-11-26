import React, { useState, useEffect, useContext } from "react";


const StarTrak = () => {






    useEffect(() => {
        fetchMovies();
    }, []);

    const fetchMovies = async () => {
        const response = await fetch(`https://stapi.co/api/v1/rest/title?uid=battle`);
        const data = await response.json();
   
        console.log("zvezdane staze", data);
    }

   
  
  
       
    return (
        <>
         <div className="showMain">
<p>
    Star Trak
</p>
         </div>
      
        </>
    );
}
export default StarTrak;