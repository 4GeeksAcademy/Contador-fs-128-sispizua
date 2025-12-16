import React from "react";


const SecondCounter = (props) => {
	return (
		<div className="flex-container contador">
			<div className="digitClock digit2 "> <i className="fa-regular fa-clock "></i> </div>
			<div className="digit">{props.string.charAt(0)}</div>
			<div className="digit">{props.string.charAt(1)}</div>
			<div className="digit">{props.string.charAt(2)}</div>
			<div className="digit">{props.string.charAt(3)}</div>
			<div className="digit">{props.string.charAt(4)}</div>
			<div className="digit">{props.string.charAt(5)}</div>
		</div>	
	);
	
};

export default SecondCounter;