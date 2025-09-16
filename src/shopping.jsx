import { useState } from "react"

export default function Shopping(){

    const [mall, setmall] = useState(0)
    const [dress, setDress] = useState(0)
    const [shoe, setShoe] = useState(0)
    const [hijab, setHijab] = useState(0)

    const handleMakeup=()=>{
        const newMakeup = mall + 1;
        setmall(newMakeup)
    }
    const handleDress=()=>{
        const newDress = dress + 1;
        setDress(newDress)
    }
    const handleShoe=()=>{
        const newShoe = shoe + 1;
        setShoe(newShoe)
    }
    const handleHijab=()=>{
        const newHijab = hijab + 1;
        setHijab(newHijab)
    }

    const styleShop ={
        border:'3px solid blue'
    }
    return(
        <div style={styleShop}>
            <h2>Shopping Mall</h2>
            <h3>Makeup:{mall}</h3>
            <h3>Dress:{dress}</h3>
            <h3>Shoe:{shoe}</h3>
            <h3>Hijab:{hijab}</h3>
            <button onClick={handleMakeup}>Makeup</button>
            <button onClick={handleDress}>Dress</button>
            <button onClick={handleShoe}>Shoes</button>
            <button onClick={handleHijab}>Hijab</button>
        </div>
    )
}