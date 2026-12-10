import osmnx as ox

comuna = ox.geocode_to_gdf("Ñuñoa, Chile")
print(comuna)