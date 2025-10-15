import { Link, useNavigate } from "react-router-dom"
import { auth } from "../../firebase"
import styles from "./home.module.css"
function Salir() {
    return auth.signOut()
    navigate("/");
}
 export function Home(props){
    return (<div className={styles.container}>
        <div className={styles.nav}>
            <div>
                <h1>
                    <Link to="/login" className={styles.link}>
                    Login
                    </Link>
                    <br/>
                </h1>
                <h1>
                    <Link to="/signup" className={styles.link}>
                    Registrar
                    </Link>
                </h1>
            </div>
        </div>
        <h2 className={styles.title}>{props.name? `Bienvenido - ${props.name}`:"inicie Sesion"}</h2>
        <button onClick={Salir} className={styles.logoutBtn}> Salir</button>
    </div>)
}