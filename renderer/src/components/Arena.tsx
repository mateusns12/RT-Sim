//import {type Element, Elements} from "./Elements"

const GRID = 20

const Arena = () =>{
	return (
		<div
			className="flex-1 relative overflow-hidden w-full h-full"
			style={{
				backgroundImage: 'radial-gradient(circle, #555555 1px, transparent 1px)',
          		backgroundSize: `${GRID}px ${GRID}px`
			}}
		>

		</div>
	);
}

export default Arena