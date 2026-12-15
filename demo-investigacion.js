const demo = document.querySelector("[data-research-demo]");

if (demo) {
  const projects = [
    ["Analítica para el aprendizaje", "Tecnología", "En ejecución", "Explorar patrones de participación en un conjunto de datos ficticio."],
    ["Aulas accesibles", "Educación", "Finalizado", "Evaluar una guía de accesibilidad para recursos educativos."],
    ["Mapa de emprendimientos", "Desarrollo territorial", "En revisión", "Organizar un inventario simulado de iniciativas locales."],
    ["Laboratorio de recursos abiertos", "Educación", "En ejecución", "Clasificar y evaluar recursos de enseñanza reutilizables."],
    ["Tablero de sostenibilidad", "Tecnología", "Finalizado", "Visualizar indicadores simulados de consumo y seguimiento."],
    ["Red de aprendizaje comunitario", "Desarrollo territorial", "En ejecución", "Diseñar un recorrido de formación con actores de ejemplo."]
  ];
  const get = (name) => demo.querySelector("[data-" + name + "]");
  const search = get("search");
  const line = get("line");
  const state = get("state");
  const rows = get("rows");
  const detail = get("detail");
  const normalize = (value) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const add = (parent, tag, value) => {
    const node = document.createElement(tag);
    node.textContent = value;
    parent.append(node);
    return node;
  };

  function render() {
    const query = normalize(search.value.trim());
    const items = projects.filter(([title, area, progress]) => normalize(title + " " + area).includes(query)
      && (!line.value || line.value === area) && (!state.value || state.value === progress));
    rows.replaceChildren();
    for (const [title, area, progress, description] of items) {
      const row = add(rows, "tr", "");
      const button = add(add(row, "td", ""), "button", title);
      button.type = "button";
      button.addEventListener("click", () => {
        detail.replaceChildren();
        add(detail, "strong", title + " · " + progress);
        add(detail, "p", description);
      });
      add(row, "td", area);
      add(row, "td", progress);
    }
    get("count").textContent = items.length;
    get("active").textContent = items.filter((project) => project[2] === "En ejecución").length;
    get("done").textContent = items.filter((project) => project[2] === "Finalizado").length;
    get("empty").hidden = items.length > 0;
    detail.textContent = items.length ? "Selecciona un proyecto para consultar su ficha." : "No hay fichas disponibles con estos filtros.";
  }
  search.addEventListener("input", render);
  line.addEventListener("change", render);
  state.addEventListener("change", render);
  get("reset").addEventListener("click", () => {
    search.value = line.value = state.value = "";
    render();
    search.focus();
  });
  render();
}
