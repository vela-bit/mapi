import geopandas as gpd
import osmnx as ox


comunas = gpd.read_file("Datos/comunas.geojson")
poligono = comunas.union_all()

canchas = ox.features_from_polygon(poligono, tags={"leisure": "pitch"})

print(canchas["sport"].isna().sum())
canchas = canchas.reset_index()
canchas.to_file("Datos/canchas_crudas.geojson", driver="GeoJSON")