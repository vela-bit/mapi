import geopandas as gpd
import pandas as pd

canchas = gpd.read_file("Datos/canchas_crudas.geojson")

CATEGORIAS = {
    "soccer": "futbol",
    "futsal": "futbol",
    "baby_futbol": "futbol",
    "soc": "futbol",
    "basketball": "basquetbol",
    "tennis": "tenis",
    "padel": "padel",
    "paddle_tennis": "padel",
    "multi": "multicancha",
    "chess": "zona_recreativa",
    "billiards": "zona_recreativa",
    "table_soccer": "zona_recreativa",
    "table_tennis": "zona_recreativa",
    "shooting": "zona_recreativa",
    "equestrian": "zona_recreativa",
    "horse_racing": "zona_recreativa",
    "motocross": "zona_recreativa",
    "archery": "zona_recreativa",
}

TODAS = ["futbol", "basquetbol", "tenis", "padel", "multicancha",
         "otros", "zona_recreativa", "sin_deporte"]


def categorias_de(sport):
    if pd.isna(sport):
        return ["sin_deporte"]
    resultado = set()
    for valor in sport.split(";"):
        resultado.add(CATEGORIAS.get(valor.strip(), "otros"))
    return sorted(resultado)


canchas["categorias"] = canchas["sport"].apply(categorias_de)

for cat in TODAS:
    canchas[cat] = canchas["categorias"].apply(lambda lista: cat in lista)


canchas_metros = canchas.to_crs("EPSG:32719")
canchas["area_m2"] = canchas_metros.area.round(0)


es_punto = canchas.geom_type == "Point"
canchas.loc[es_punto, "area_m2"] = None

muy_pequenas = canchas["area_m2"] < 50
for cat in TODAS:
    canchas.loc[muy_pequenas, cat] = (cat == "zona_recreativa")
canchas.loc[muy_pequenas, "categorias"] = canchas.loc[muy_pequenas, "categorias"].apply(
    lambda _: ["zona_recreativa"]
)


comunas = gpd.read_file("Datos/comunas.geojson")
comunas = comunas[["name", "geometry"]].rename(columns={"name": "comuna"})

puntos = canchas.copy()
puntos["geometry"] = canchas.representative_point()

puntos = gpd.sjoin(puntos, comunas, how="left", predicate="within")
canchas["comuna"] = puntos["comuna"]


canchas["osm_id"] = canchas["element"] + "/" + canchas["id"].astype(str)

COLUMNAS = ["osm_id", "name", "sport", "access", "surface", "lit", "covered",
            *TODAS, "area_m2", "comuna", "geometry"]
canchas = canchas[COLUMNAS]


canchas.to_file("Datos/canchas.geojson", driver="GeoJSON")

canchas_puntos = canchas.copy()
canchas_puntos["geometry"] = canchas.representative_point()
canchas_puntos.to_file("Datos/canchas_puntos.geojson", driver="GeoJSON")

print("Guardadas:", len(canchas))