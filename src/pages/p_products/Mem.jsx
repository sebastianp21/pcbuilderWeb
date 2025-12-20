import "./Cpu.css";
import Waybar from "../../components/Waybar";
import Specsbar from "../../components/Specsbar";
import { useEffect, useState } from "react";


{/**
    Everytime when create page component 
    start with api endpoint, then frontend
  
*/}

function Mem() {
  const [rams, setRams] = useState([]);
  const [sortOrder, setSortOrder] = useState("asc");

  const [cart, setCart] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem("cart") || "[]");
      if (!Array.isArray(raw)) return [];
      return raw;
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    fetch("/api/ram")
      .then((res) => res.json())
      .then((data) => setRams(data));
  }, []);

  function handleSort(key) {
    const newOrder = sortOrder === "asc" ? "desc" : "asc";
    setSortOrder(newOrder);

    fetch(`/api/ram?sort=${key}&order=${newOrder}`)
      .then((res) => res.json())
      .then((data) => setRams(data));
  }

  function addToCart(ram) {

    //check for error
    const id = ram?.opendb_id ?? ram?.metadata?.id ?? ram?.id ?? null;
    const name = ram?.metadata?.name ?? ram?.name ?? "Unknown ram";
    if (!id) {
      console.error("ram has no id, cannot add to cart", ram);
      return;
    }

    setCart((prevCart) => {
      // look for existing CPU with same id
    const existingIndex = prevCart.findIndex((item) => item.id === id);
    let newCart;

    if (existingIndex >= 0) {
      // bump quantity and ensure type is set
      newCart = prevCart.map((item, i) =>
        i === existingIndex
          ? { ...item, qty: (item.qty || 1) + 1, type: "ram" }
          : item
      );
    } else {
      // NEW cart item – tag as cpu
      newCart = [...prevCart, { id, name, qty: 1, type: "ram" }];
    }
    
    try {
      localStorage.setItem("cart", JSON.stringify(newCart));
    } catch (e) {
      console.error("Could not save cart to localStorage", e);
    }
    console.log("Added to cart:", { id, name, type: "ram" });

    return newCart;
    });
  }

  


  return (
    <>
      <Waybar />
      <div className="land_p">
        <div className="land_p_title">
          <h1 className="p_title">RAMs</h1>
        </div>

        <Specsbar comp="ram" onSort={handleSort}  />

        <div className="cpu_products">
          {rams.map((ram, index) => {
            const keyId =
            ram?.opendb_id ?? ram?.metadata?.id ?? ram?.id ?? index;

            const totalCapacity = ram.capacity ?? (ram.modules?.quantity ?? 0) * (ram.modules?.capacity_gb ?? 0);

            return (
                //ram specs ex:
                // speed(ddr5), modules(2x16gb), colorblack, first world latency 12ns, cas latency 36
              <div className="cpu_item_row" key={keyId}>
                <div className="cpu_item_specs" >{ram.metadata?.name}</div>

                 
                <div className="cpu_item_specs">{ram.ram_type ?? "—"}</div>
                <div className="cpu_item_specs">{ram.speed ?? "—"}</div>
            
                <div className="cpu_item_specs">
                  {ram.modules?.quantity ?? 0} × {ram.modules?.capacity_gb ?? 0} GB ({totalCapacity} GB)
                </div>

                <div className="cpu_item_specs">{ram.cas_latency ?? "—"}</div>
                <div className="cpu_item_specs">
                  <button type="button" onClick={() => addToCart(ram)}>
                    🛒 Add
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Mem;
