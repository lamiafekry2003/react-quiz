import React from 'react'

export default function Progress({points,maxPossiblePoints,index,questNumber,answer}) {
  return (
    <header className='progress'>
        <progress max={questNumber} value={index + Number(answer !== null)}/>
        <p>
            <strong>{index + 1 }</strong>
            / {questNumber}
        </p>
        <p>
            <strong>{points}</strong>
            / {maxPossiblePoints} Points
        </p>
      
    </header>
  )
}
