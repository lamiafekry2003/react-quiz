import React from 'react'

export default function Options({questations,dispatch ,answer}) {

    const hasAnswered= answer != null
   
  return (
    <div className="options">
        {questations?.options.map((option,index)=>
        <button  key={option} className={`btn btn-option ${index === answer ?'answer':''} ${hasAnswered ? index === questations.correctOption ?'correct' :'wrong':''} `} 
        onClick={()=>dispatch({type:'newAnswer' ,payload:index})}>
           {option}
        </button>)}
      </div>
  )
}
