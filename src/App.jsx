import styles from "./App.module.css"
import Display from "./components/Display"
import Buttoncontainer from "./components/Buttoncontainer";
import Output from "./components/Output";
import { useState } from "react";

function App() {
 const [calval,setcalval] =useState("")
 const onButtonClick=(buttonText)=>{
 if(buttonText=="AC"){
  setcalval("")

 }else if(buttonText==="CUT"){

 }else if(buttonText==="%"){
    const result = eval(calval) / 100;
  setcalval(result.toString());

 }else if(buttonText==="="){
  const result=eval(calval);
  setcalval(result)

 }else{
  const newDisplayval=calval+buttonText;
  setcalval(newDisplayval)}

 };
  return (
    <>
     <div className={styles.calculator}>
      <Display Displayval={calval}></Display>
      <Buttoncontainer onButtonClick={onButtonClick}/>
     </div>
    <Output result={calval} />
    </>
  );
}

export default App;
