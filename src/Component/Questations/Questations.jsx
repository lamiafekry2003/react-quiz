import Options from "../Options/Options"

export default function Questations({questations ,dispatch ,answer}) {
    console.log(questations)
  return (
    <div>
      <h4>{questations?.question}</h4>
      <Options questations={questations} dispatch={dispatch} answer={answer} />
    </div>
  )
}
