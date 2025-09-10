import { useReducer, useState } from "react"


function reducer(state,action){
     if(action.type === 'inc') return state + 1;
     if(action.type === 'dec') return state - 1;
     if(action.type === 'set') return action.payload;
}

export default function DataCounter() {
    const [step,setStep] = useState(1)
    // const [count,setCount] = useState(0)

    const [count,dispatch] = useReducer(reducer,0)


   const date = new Date();
  date.setDate(date.getDate() + count);


     const defineCount = function (e) {
    // setCount(Number(e.target.value));
    dispatch({type:'setCount',payload:Number(e.target.value)})
  };

  const defineStep = function (e) {
    setStep(Number(e.target.value));
  };
    // console.log(count)
    function inc(){
        // setCount(count=>count+step)
        dispatch({type:'inc'})
    }
    function dec(){
        // setCount(count=>count-step)
        dispatch({type:'dec'})
    }
    function reset(){
        setStep(1)
        // setCount(0)
    }
  return (
    <div>
      <input value={step} type="range" name="" id="" min={1} max={100} onChange={defineStep}/>
      <span>{step}</span>
      <div>
        <button onClick={inc}>+</button>
        <input value={count} type="text" name="" id="" onChange={defineCount}/>
        <button onClick={dec}>-</button>
        <p>{date.toDateString()}</p>
        <div>
            <button onClick={reset}>Reset</button>
        </div>
      </div>
    </div>
  )
}
