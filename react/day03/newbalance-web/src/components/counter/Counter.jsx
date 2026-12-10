import React, { useEffect, useState } from 'react'


const Counter = () => {
  const [count, setCount] = useState(0)

  const [motu, setMotu] = useState(0)

  useEffect(() => {
    console.log("hello")
  }, [motu])
  return (



    <div>
      <div>
        <h1 style={{ textAlign: 'right' }}>{count} Cart</h1>


        <button onClick={() => { setCount(count + 1) }}>Add to Cart</button>

        <button onClick={() => { setCount(count - 1) }}>Remove from cart</button>

        <button onClick={() => { setCount(count * 2) }}>Multiply by 2</button>

        <button onClick={() => { setCount(count / 2) }}>Divide by 2</button>


        <h1>Count - {motu}</h1>
        <button onClick={() => { setMotu(motu + 1) }}>add one</button>
      </div>
    </div>
  )
}

export default Counter