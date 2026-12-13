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
  // aquí va todo lo que agregue datos al mapa
});