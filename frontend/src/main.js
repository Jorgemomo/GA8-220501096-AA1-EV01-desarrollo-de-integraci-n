document.getElementById("btn-cargar").onclick = async () => {
  const res = await fetch("http://localhost:5500/e-commerce/productos");
  const productos = await res.json();

  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  productos.forEach((p) => {
    const li = document.createElement("li");
    li.className = "producto-item";
    li.textContent = `${p.id} - ${p.nombre} ($${p.precio})`;
    lista.appendChild(li);
  });
};

document.getElementById("btn-agregar").onclick = async () => {
  const nombre = document.getElementById("nombre").value;
  const precio = document.getElementById("precio").value;

  if (!nombre || !precio) {
    alert("Por favor completa todos los campos.");
    return;
  }

  await fetch("http://localhost:5500/e-commerce/productos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre, precio }),
  });

  alert("Producto agregado correctamente");

  document.getElementById("nombre").value = "";
  document.getElementById("precio").value = "";
};
