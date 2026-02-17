import styles from "./Display.module.css"
function Display({Displayval}){
  return (<>
    <input type="text" className={styles.display} value={Displayval}/>
  </>);
}

export default Display;