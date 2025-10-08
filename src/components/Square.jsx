import React, { useState } from 'react'
import { useContext } from 'react'

const turn = useContext(TurnContext);
function Square() {
    
    const [value,setValue] = useState('')
    
    return (
        <button className='square' onClick={()=>setValue({TurnContext})}>{value}</button>
    )
}

export default Square