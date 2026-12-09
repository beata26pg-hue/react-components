import { useState } from "react";
export default function CookieClicker() {
    const [count, setCount] = useState(0);
    return <>
        <button
            type="button"
            className="counter"
            onClick={() => setCount((prev) => prev + 1)}
        >
            <img className="cookie-btn" src="cookie.png" alt="cookie" width={50} height={50}></img>
        </button>
        <p>Antall poeng {count}</p>
    </>
}