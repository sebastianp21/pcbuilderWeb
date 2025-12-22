import "./Moth.css";
import Waybar from "../../components/Waybar";
import Specsbar from "../../components/Specsbar";
import { useEffect, useState } from "react";

function Moth() {
  const [boards, setBoards] = useState([]);
  const [sortOrder, setSortOrder] = useState("asc");

  // local cart state synced with localStorage (same pattern as Cpu.jsx)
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
    fetch("/api/moth")
      .then((res) => res.json())
      .then((data) => setBoards(data));
  }, []);


  function addToCart(board) {
    const id = board?.opendb_id ?? board?.metadata?.id ?? board?.id ?? null;
    const name = board?.metadata?.name ?? board?.name ?? "Unknown Motherboard";
    if (!id) {
      console.error("Motherboard has no id, cannot add to cart", board);
      return;
    }

    const existingIndex = cart.findIndex((item) => item.id === id);
    let newCart;

    if (existingIndex >= 0) {
        // bump quantity and ensure type is set
        newCart = cart.map((item, i) =>
          i === existingIndex
            ? { ...item, qty: (item.qty || 1) + 1, type: "motherboard" }
            : item
        );
     } 
    else {
        // NEW cart item – tag as motherboard
        newCart = [...cart, { id, name, qty: 1, type: "motherboard" }];
    }
    setCart(newCart);
    try {
      localStorage.setItem("cart", JSON.stringify(newCart));
    } catch (e) {
      console.error("Could not save cart to localStorage", e);
    }

    
  }

  function handleSort(key) {
    const newOrder = sortOrder === "asc" ? "desc" : "asc";
    setSortOrder(newOrder);

    fetch(`/api/moth?sort=${key}&order=${newOrder}`)
      .then((res) => res.json())
      .then((data) => setBoards(data));
  }

  return (
    <>
      <Waybar />
      <div className="land_p">
        <div className="land_p_title">
          <h1 className="p_title">Motherboards</h1>
        </div>

        <div>
          {boards.length} Motherboards{boards.length !== 1 ? "s" : ""} fetched
        </div>

        <div className="cpu_productsUI">
          <Specsbar comp="moth" onSort={handleSort}/>

          <div className="cpu_products">
            {boards.map((board, index) => {
              const keyId =
                board?.opendb_id ?? board?.metadata?.id ?? board?.id ?? index;
              return (
                <div className="cpu_item_row" key={keyId}>
                  <div className="cpu_item_specs">{board.metadata?.name}</div>
                  <div className="cpu_item_specs">{board.socket ?? "—"}</div>
                  <div className="cpu_item_specs">
                    {board.memory?.slots ?? "—"}
                  </div>
                  <div className="cpu_item_specs">
                    {board.memory?.max ?? "—"} GB
                  </div>
                  <div className="cpu_item_specs">{board.form_factor ?? "—"}</div>
                  <div className="cpu_item_specs">
                    Price
                    <button
                      type="button"
                      onClick={() => addToCart(board)}
                      style={{ marginLeft: "8px" }}
                    >
                      🛒 Add
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

export default Moth;
