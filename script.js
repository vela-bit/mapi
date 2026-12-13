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
    id: "fronteras-comunas",
    type: "line",
    source: "comunas",
    paint: {
      "line-color": "#ffffff",
      "line-width": 1.5,
    },
  });
});
