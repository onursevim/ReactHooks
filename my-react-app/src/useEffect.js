import React, { useState,useEffect } from 'react';

function Sayac(){
    const [sayi,SetSayi] = useState(0);

    // useEffect(()=>{                //Sadece bir kere yükler
    //     console.log("Bileşen yüklendi!");
    // },[]);

    useEffect(()=>{                   //Sayaç her attığında yükler
        console.log("Bileşen yüklendi!");
    },[sayi]);

    return(
        <div>
            <h2>Sayi:{sayi}</h2>
            <button onClick={()=>SetSayi(sayi+1)}>Arttır</button>
        </div>
    )
}
export default Sayac;