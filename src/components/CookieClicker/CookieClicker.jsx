import './CookieClicker.css'

import { useState } from "react";
export default function CookieClicker() {
    const [count, setCount] = useState(0);
    return <>
        <button
            type="button"
            className="counter"
            onClick={() => setCount((prev) => prev + 1)}
        >
            <img className="cookie-btn" src="images/cookie.png" alt="cookie" width={200} height={200}></img>
        </button>
        <p className='counter'>Antall poeng {count}</p>
    </>
}