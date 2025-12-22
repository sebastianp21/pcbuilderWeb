import './Specsbar.css'

const SORT_CPU_FIELDS = {
  name: "Name",
  cores: "Core Count",
  baseClock: "Performance Core Clock",
  boostClock: "Performance Core Boost Clock",
  microarch: "Microarchitecture",
  price: "Price"
};

const SORT_MOTH_FIELDS = {
    name: "Name",
    socket: "Socket",
    memorySlots: "Memory Slots",
    memoryMax: "Memory Max",
    formFactor: "Form Factor",
    price: "Price"

};

const SORT_RAM_FIELDS = {
    name: "Name",
    //speed
    ram_type: "Ram Type",
    speed: "Speed",


    //mod
    //modQuantity: "mod Quantity",
    //modCapacity: "mod Capacity",
    //capacity will add modQuantity and modCapacity both
    // but sort based on capacity
    capacity: "Modules",

    casLatency: "Cas Latency",

    price: "Price"

};

{/**
    specs for motherboard:
    "metadata" "name": "Gigabyte A520 M H AM4 DDR4 Micro ATX",
    "socket": "LGA775",
    "memory" "slots": 2
    "memory" "max": 64,
    "form_factor": "Micro ATX",
    "color": "BLACK"
     */}
export default function Specsbar({ onSort, comp}) {
    let field = {};

    if (comp === "cpu") {
        field = SORT_CPU_FIELDS;
    } 
    else if (comp === "moth") {
        field = SORT_MOTH_FIELDS;
    }
    else if (comp === "ram") {
        field = SORT_RAM_FIELDS;
    }

    {/**
        Change const to Name : 'cpu.metadata.name'
        https://react.dev/learn/sharing-state-between-components
        #https://react.dev/learn/sharing-state-between-components 
        */}

    return (
        <>
            <div className="specsbars_cont cpu_item_row">
                
                {Object.entries(field).map(([key, label]) => (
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