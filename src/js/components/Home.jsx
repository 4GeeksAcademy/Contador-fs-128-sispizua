import React from "react";
import Digit from "./Digit";
import { useEffect, useState } from "react";

//create your first component
const Home = () => {

// esto hace 3 cosas, crea un estado, el count nos muestra el valor y 
// setCount es la funcion que hace que cambie el estado incial que estaba en 0
	const [count, setCount] = useState(0)

	useEffect(()=> {
		const id = setInterval(()=>{
			setCount((c)=> (c+1)%1000000);//suma de a 1 pero cuando llege a 999999 vuele a 0
		},1000);//se actualiza en cada segundo
		return ()=> clearInterval(id); //corta el intervalo una vez que se sale de la pagina  
	},[]);// y el array vacio hace que solo se ejecute solo una vez, solo cuando se monta.


	const digits =String(count).padStart(6,"0").split("");  // convirte el digito en un array de 6 digitos, 
	                                                        // el pandStrat hace que se rellene con ceros desde la izquierda 

	return (
		<div className="text-center contador">
            <div className="digit">🕒</div>
			{/* mapeamos el array para generar 6 los digitos en cada componente */}
			{digits.map((d, i) => (
				<Digit key={i} count={d} />
			))}
		</div>
	);
};

export default Home;