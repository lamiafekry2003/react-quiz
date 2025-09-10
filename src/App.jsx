
import { useEffect, useReducer } from 'react'
import Header from './Component/Header/Header'
import Main from './Component/Main/Main'
import Loader from './Component/Loader/Loader'
import Error from './Component/Error/Error'
import StartScreen from './Component/StartScreen/StartScreen'
import Questations from './Component/Questations/Questations'
import NextButton from './Component/NextButton/NextButton'
import Progress from './Component/Progress/Progress'
import Finish from './Component/Finish/Finish'
import Footer from './Component/Footer/Footer'
import Timer from './Component/Timer/Timer'
// import DataCounter from './DataCounter'


const ECS_PER_QUESTION = 30

const initalState={
  questations:[],
  index:0,
  status:'loading',
  answer:null,
  points:0,
  highScore:0,
  secondRemining:null

}

function reducer(state,action){
   switch(action.type){
    case 'dataReceived':
      return{
        ...state,
        questations:action.payload,
        status:'ready'
      }
    case 'dataFaild':
      return {
        ...state,
        status:'error'
      }
    case 'active':
      return {
        ...state,
        status:'start',
        secondRemining:state.questations.length * ECS_PER_QUESTION
      }
    case 'newAnswer': {
      
      const question = state.questations.at(state.index);

      return {
        ...state,
        answer:action.payload,
        points:action.payload === question.correctOption ?
         state.points + question.points :state.points
      }
    }
    case 'nextQuestion':
      return{
        ...state,
        index:state.index + 1 ,
        answer:null
      }
    case 'finish':
      return{
        ...state,
        highScore:state.points > state.highScore ? state.points : state.highScore,
        status:'Finished'
      }
    case 'restart':
      return {
        ...initalState,
        questations:state.questations,
         status:'ready'
      }
    case 'tick':
      return {
        ...state,
        secondRemining : state.secondRemining -1,
        status:state.secondRemining === 0 ? 'Finished' :state.status
      }
    
    default:
      throw Error('error in fetching data')
   }
}

function App() {
  const [{questations,status,index,answer,points,highScore,secondRemining},dispatch] = useReducer(reducer,initalState)

  console.log(status)

  const questNumber = questations.length
  const maxPossiblePoints = questations.reduce((prev,cur)=> prev + cur.points,0)
 
  useEffect(function(){
     fetch('http://localhost:9000/questions').then((res)=>
      res.json()).then((result)=>dispatch({type:'dataReceived',payload:result})).catch((error)=>dispatch({type:'dataFaild',payload:error}))
  },[])

  return (
    <div className='app'>
      {/* <DataCounter/> */}
      <Header/>
      <Main className='main'>
        {status === 'loading' && <Loader/>}
        {status === 'error' && <Error/>}
        {status === 'ready' && <StartScreen questNumber={questNumber} dispatch={dispatch} />}
        {status === 'start' && (

          <>
          <Progress points={points} maxPossiblePoints={maxPossiblePoints} answer={answer} questNumber={questNumber} index={index}/>
          <Questations questations={questations[index]} dispatch={dispatch} answer={answer} />
          <Footer>
            <Timer secondRemining={secondRemining} dispatch={dispatch}/>
            <NextButton dispatch={dispatch} answer={answer} questNumber={questNumber}  index={index}/>
          </Footer>
          </>
            )
        }
        {status === 'Finished' && <Finish maxPossiblePoints={maxPossiblePoints} dispatch={dispatch} points={points} highScore={highScore} />}

      
      
      </Main>
    </div>
  )
}
export default App
