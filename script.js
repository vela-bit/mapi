let comunaSeleccionada = null;
const listaDatos = document.querySelector(".datos");
const areaComuna = document.querySelector(".area-comuna");
const nombreComuna = document.querySelector(".nombre-comuna");
const botonVolver = document.querySelector(".boton-volver");
const tituloMapa = document.querySelector(".titulo-mapa");

const mapa = new maplibregl.Map({
  container: "mapa",
  style: {
    version: 8,
    sources: {
      satelite: {
        type: "raster",
        tiles: [
          "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        ],
        tileSize: 256,
        attribution: "Imágenes © Esri",
      },
    },
    layers: [{ id: "satelite", type: "raster", source: "satelite" }],
  },
  center: [-70.65, -33.45],
  zoom: 10,
});
mapa.on("load", () => {
  mapa.addSource("comunas", { type: "geojson", data: "Datos/comunas.geojson" });
  mapa.addLayer({
    id: "relleno-comunas",
    type: "fill",
    source: "comunas",
    paint: {
      "fill-color": "#ffffff",
      "fill-opacity": 0.1,
    },
  });
  mapa.addLayer({
    id: "resaltado-comunas",
    type: "fill",
    source: "comunas",
    filter: ["==", ["get", "name"], ""],
    paint: {
      "fill-color": "#ffffff",
      "fill-opacity": 0.4,
    },
  });
  mapa.addLayer({
    id: "seleccion-comunas",
    type: "fill",
    source: "comunas",
    filter: ["==", ["get", "name"], ""],
    paint: {
      "fill-color": "#ffffff",
      "fill-opacity": 0.55,
    },
  });
  mapa.addLayer({
    id: "fronteras-comunas",
    type: "line",
    source: "comunas",
    paint: {
      "line-color": "#ffffff",
      "line-width": 1.5,
    },
  });
  mapa.on("mousemove", "relleno-comunas", (e) => {
    const comuna = e.features[0];
    const nombre = comuna.properties.name;
    if (comunaSeleccionada === null) {
      nombreComuna.textContent = nombre;
      tituloMapa.textContent = nombre;
    }
    mapa.setFilter("resaltado-comunas", ["==", ["get", "name"], nombre]);
  });
  mapa.on("mouseleave", "relleno-comunas", (e) => {
    if (comunaSeleccionada === null) {
      nombreComuna.textContent = "Santiago, Chile";
      tituloMapa.textContent = "Santiago";
    }
    mapa.setFilter("resaltado-comunas", ["==", ["get", "name"], ""]);
  });
  mapa.on("click", "relleno-comunas", (e) => {
    listaDatos.classList.remove("oculto");
    const comuna = e.features[0];
    comunaSeleccionada = comuna;
    const nombre = comuna.properties.name;
    nombreComuna.textContent = nombre;
    const propiedadesComuna = comuna.properties;
    tituloMapa.textContent = nombre;
    mapa.setFilter("seleccion-comunas", ["==", ["get", "name"], nombre]);
    mapa.fitBounds(
      [
        [propiedadesComuna.minx, propiedadesComuna.miny],
        [propiedadesComuna.maxx, propiedadesComuna.maxy],
      ],
      { padding: 40 },
    );
    areaComuna.textContent = `${propiedadesComuna.area_km2} km2`;
  });
});
botonVolver.addEventListener("click", () => {
  comunaSeleccionada = null;
  nombreComuna.textContent = "Santiago, Chile";
  listaDatos.classList.add("oculto");
  tituloMapa.textContent = "Santiago";
  mapa.setFilter("seleccion-comunas", ["==", ["get", "name"], ""]);
  mapa.flyTo({ center: [-70.65, -33.45], zoom: 10 });
});
