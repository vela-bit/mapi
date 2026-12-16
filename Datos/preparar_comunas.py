import geopandas as gpd

comunas = gpd.read_file("Datos/comunas.geojson")
comunas_metros = comunas.to_crs("EPSG:32719")
areas_m2 = comunas_metros.area
comunas["area_km2"] = (areas_m2 / 1_000_000).round(1)
limites = comunas.bounds
comunas["minx"] = limites["minx"]
comunas["miny"] = limites["miny"]
comunas["maxx"] = limites["maxx"]
comunas["maxy"] = limites["maxy"]
comunas = comunas[["name", "area_km2", "minx", "miny", "maxx", "maxy", "geometry"]]
comunas.to_file("Datos/comunas.geojson", driver="GeoJSON")
print(comunas)