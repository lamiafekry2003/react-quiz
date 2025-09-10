
export default function StartScreen({questNumber, dispatch}) {
  return (
    <div className='start'>
      <h2>Welcome To The React Quiz</h2>
      <h3>{questNumber} questions to test your react mastery</h3>
      <button className='btn btn-ui' onClick={()=>dispatch({type:'active'})}>Start quiz</button>
    </div>
  )
}
