import Sidebar from "./components/Sidebar";
import Arena from "./components/Arena"

function App() {
  return (
  	<div className="flex flex-h bg-[#181818] overflow-hidden w-full h-full">
		<Sidebar/>
		<Arena/>
	</div>
  );
}

export default App;
