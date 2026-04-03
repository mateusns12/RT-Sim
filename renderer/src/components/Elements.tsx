import { IconResistor, IconDCSource, IconGround } from './Icons';

type Element = {
	name:string,
	icon:React.ReactNode
}

export const Elements:Element[] = [
    {name:"Resistor",icon:<IconResistor/>},
    {name:"DCSource",icon:<IconDCSource/>},
    {name:"Ground",icon:<IconGround/>}
]