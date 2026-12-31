import { useState, useEffect } from "react";

const Home = () => {
  const [elixirs, setElixirs] = useState([]);
  const [name, setName] = useState("");
  const [effect, setEffect] = useState("");
  const [sideEffects, setSideEffect] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [elixirEdit, setElixirEdit] = useState({});
  const [search, setSearch] = useState("");

  const fetchingElixirs = async () => {
    const response = await fetch("https://wizard-world-api.herokuapp.com/elixirs", {
      method: "GET",
    });

    if (response.ok) {
      const data = await response.json();
      setElixirs(data);
    } else {
      alert("Error al consultar backend");
    }
  };

  useEffect(() => {
    fetchingElixirs();
  }, []);

  const parseIngredients = (input) =>
    input
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
      .map((itemName) => ({ id: crypto.randomUUID(), name: itemName }));

  const handleSubmit = (evento) => {
    evento.preventDefault();
    const formattedIngredients = parseIngredients(ingredients);

    if (elixirEdit.id) {
      setElixirs(
        elixirs.map((elixir) =>
          elixir.id === elixirEdit.id
            ? {
                ...elixir,
                name,
                effect,
                sideEffects,
                ingredients: formattedIngredients,
              }
            : elixir
        )
      );
      setElixirEdit({});
    } else {
      const newElixir = {
        id: crypto.randomUUID(),
        name,
        effect,
        sideEffects,
        ingredients: formattedIngredients,
      };
      setElixirs([newElixir, ...elixirs]);
    }

    setName("");
    setEffect("");
    setSideEffect("");
    setIngredients("");
  };

  const handleDelete = (id) => {
    setElixirs(elixirs.filter((elixir) => elixir.id !== id));
  };

  const handleEdit = (elixir) => {
    setElixirEdit(elixir);
    setName(elixir.name || "");
    setEffect(elixir.effect || "");
    setSideEffect(elixir.sideEffects || "");
    setIngredients(
      Array.isArray(elixir.ingredients)
        ? elixir.ingredients.map((item) => item.name).join(", ")
        : ""
    );
  };

  const filteredElixirs = elixirs.filter((elixir) =>
    (elixir.name || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <h1 className="title">Elixirs in the wirzarding wourld</h1>

      <form className="potion-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(evento) => setName(evento.target.value)}
        />
        <input
          type="text"
          placeholder="Effect"
          value={effect}
          onChange={(evento) => setEffect(evento.target.value)}
        />
        <input
          type="text"
          placeholder="Side effect"
          value={sideEffects}
          onChange={(evento) => setSideEffect(evento.target.value)}
        />
        <input
          type="text"
          placeholder="Ingredients"
          value={ingredients}
          onChange={(evento) => setIngredients(evento.target.value)}
        />
        <button>{elixirEdit.id ? "Save changes" : "Add new potion"}</button>
      </form>

      <div className="toolbar">
        <h2>Elixirs</h2>
        <input
          className="search-box"
          type="search"
          placeholder="Search elixir"
          value={search}
          onChange={(evento) => setSearch(evento.target.value)}
        />
      </div>

      <p className="counter">
        Total elixirs: <strong>{filteredElixirs.length}</strong>
      </p>

      <section className="elixirs-list">
        {filteredElixirs.length > 0 ? (
          filteredElixirs.map((elixir) => (
            <div className="elixir-card" key={elixir.id}>
              <div>
                <h2>{elixir.name}</h2>
                <p>
                  <b>Effect:</b> {elixir.effect ? elixir.effect : "None listed"}
                </p>
                <p>
                  <b>Side Effects:</b>{" "}
                  {elixir.sideEffects ? elixir.sideEffects : "None listed"}
                </p>
                <p>
                  <b>Ingredients:</b>{" "}
                  {elixir.ingredients?.length
                    ? elixir.ingredients.map((ingredient) => ingredient.name).join(", ")
                    : "None listed"}
                </p>
              </div>
              <div className="card-buttons">
                <button className="btn-update" onClick={() => handleEdit(elixir)}>
                  Update potion
                </button>
                <button className="btn-delete" onClick={() => handleDelete(elixir.id)}>
                  Delete potion
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="empty-msg">There are no elixirs to display</p>
        )}
      </section>
    </div>
  );
};

export { Home };