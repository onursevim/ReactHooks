import React, { useEffect, useState } from 'react';

const useFetch = (url) =>{
    const[data,SetData] = useState(null);

    useEffect(()=>{
        fetch(url)
        .then((res)=>res.json())
        .then((data) => SetData(data))

    })
    return [data];
}
export default useFetch;
