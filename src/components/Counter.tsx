import { useState } from 'react'

function Counter() {
    const [count, setCount] = useState(0)

    if (count > 5) {
        alert('du har klickat mer än 5 gånger')
    }

    return <button onClick={() => setCount(count + 1)}>klick: {count}</button>
}

export default Counter
