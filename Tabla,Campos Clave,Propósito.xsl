Tabla,Campos Clave,Propósito
productos,"id, nombre, categoria (avicola/agricola), stock",Catálogo de lo que produces.
cosechas,"id, producto_id, cantidad, fecha, es_fertil (bool)",Registro diario que harás en el terreno.
incubacion,"id, fecha_inicio, cantidad, fecha_fin_est (inicio + 21d)",Tracker de los pollitos.
clientes,"id, nombre_colmado, contacto, ubicacion",Directorio de ventas.
ventas,"id, cliente_id, monto, estado (pagado/pendiente)",Control de dinero.