import React, { useState } from "react";

const Counter = () => {

    const [count, setCount] = useState(0);

    return (
        <div>
            <h1>Counter App</h1>
            <h4>Count: {count}</h4>

            <button onClick={(e)=> setCount(count + 1)}>Increment</button>
            <button onClick={(e)=> setCount(count - 1)}>Decrement</button>
        </div>
    );

};

export default Counter;