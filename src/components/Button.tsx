import { MouseEvent } from "react";

interface Button{
    name: string,
    event: (e: MouseEvent<HTMLButtonElement>) => void
}

export const Button = ({event, name}: Button) =>{
    return(
        <>
            <button onClick={event} style={{color: "white", backgroundColor: "#0D9488", width: "100%" , height: "35px", borderRadius: "5px"}}>
                {name}
            </button>
        </>
    )
}