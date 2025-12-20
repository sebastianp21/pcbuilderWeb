import './Specsbar.css'

const SORT_CPU_FIELDS = {
  name: "Name",
  cores: "Core Count",
  baseClock: "Performance Core Clock",
  boostClock: "Performance Core Boost Clock",
  microarch: "Microarchitecture",
  tdp: "TDP"
};

export default function Specsbar({onSort}) {

    {/**
        Change const to Name : 'cpu.metadata.name'
        https://react.dev/learn/sharing-state-between-components
        #https://react.dev/learn/sharing-state-between-components 
        */}

    return (
        <>
            <div className="specsbars_cont cpu_item_row">
                
                {Object.entries(SORT_CPU_FIELDS).map(([key, label]) => (
                    <div className=" specsbars_div" key={key}>
                        <div 
                        className='specButton' 
                        onClick={() => onSort(key)}
                        >
                            <span> ^</span>
                            <p className='specsFont'>{label}</p>
                        </div>
                        
                    </div>
                ))
                }
            </div>
        </>
    )
}