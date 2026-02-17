import styles from "../App.module.css"
function Output({result}){
return (<>
   <p className={styles.calculator} id="Output">Output:{result}</p>
</>);
}
export default Output;