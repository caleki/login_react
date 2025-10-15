 import style from "./InputControl.module.css";
 export function InputControl(props){
    return (
        <div className={style.container}>
            {props.label && <label>{props.label}</label>}
            <input type="text"{...props}></input>

        </div>
    ) 
}