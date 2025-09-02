"use client"

import { useState } from "react";

interface ButtonProps {
    text?: string;
    tex1?: string;
    color?: string;
}

export default function Button({text, tex1,color}: ButtonProps) {
    //Kumpulan Kode Kode Javascript]
    const [count, setCount] = useState<number>(0)
    //handler event
    const onClick = ()=>{
        setCount(count + 1)
    }
    return (
        <div>
            <button onClick={onClick} className = {`bg-${color}-500 text-white px-4 py-2 rounded-md hover:bg-${color}-600 focus:outline-none focus:ring-2 focus:ring-${color}-400 focus:ring-opacity-75`}>
            Click Me {text} {tex1}
        </button>

        <p>Saya Sudah Di Klik Sebanyak :{count} kali</p>
        </div>
    )
}