import React,{ useState } from "react";
import { Elements } from "./Elements"
import { CaretDoubleRightIcon }from "@phosphor-icons/react";

const area = "editor/circuit-area";

function Sidebar(){
	const [collapsed,setCollapsed] = useState(true)
	//const toogle = () => {setCollapsed(!collapsed)}
	const collapse = () => {setCollapsed(true)}
	const expand = () => {setCollapsed(false)}
	
	const moveToCanvas = (ctx:React.DragEvent<HTMLDivElement>,id:string) => {
		ctx.dataTransfer.setData(area,id)
		ctx.dataTransfer.effectAllowed = 'copy'
	}
	
	return (
		<div className={`${collapsed ? 'w-16':'w-32'}
		 h-screen bg-[#181818] border-r border-zinc-500
		 transition-all durantion-200 ease-in-out relative`}
		 onMouseEnter={expand} onMouseLeave={collapse}>
			<aside>
			<div className="m-1 h-8 flex items-center justify-center cursor-pointer
			">
				{collapsed ?
				<div className="w-6 h-6 flex items-center justify-center border rounded-full border-zinc-500 text-zinc-200
				"><CaretDoubleRightIcon size={20}/>
				</div> : <h1 className="text-white text-lg">Componentes</h1>
				}
			</div>
			
			{/* Elements */}
			<div
				className="m-1 flex flex-col">
				{ 
					Elements.map((item)=>{
						return(
							<div 
								draggable 
								style={{filter:'drop-shadow(0 0 2px rgba(59,130,246,0.3))'}}						
								className="
								w-10 h-10 m-2 border border-zinc-500 rounded-lg
								flex items-center justify-center
								bg-[#09090b] text-zinc-200
								hover:bg-linear-[120deg,#C400BA_25%,#00C40A_60%,#C400BA_5%]
								hover:bg-size-[200%_200%]
								hover:animate-bg-shine hover:border-white
								hover:font-bold hover:border-2
								hover:text-white transition-colors"
								onDragStart={(e) => moveToCanvas(e,item.name)}>
								{item.icon}
							</div>
						);
					})
				}
			</div>
		</aside>
		</div>
	);
}

export default Sidebar;
