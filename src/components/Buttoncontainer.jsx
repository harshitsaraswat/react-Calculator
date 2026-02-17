import styles from "./Buttoncontainer.module.css"
// import Buttonall from "./Buttonall"
function Buttoncontainer({onButtonClick}){
   const buttonname = [
    "AC","%","CUT","/","7","8","9","*",
    "4","5","6","-","1","2","3","+",
    "0",".","`","="
  ];
 
  return (<>
  <div className={styles.buttoncontainer}>
  {buttonname.map((buttons, index) => (
         <button 
           key={index} 
           className={styles.button}
           onClick={() => onButtonClick(buttons)} 
         >
           {buttons}
         </button>
       ))}    
        </div>

  </>);
}

export default Buttoncontainer;