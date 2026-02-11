-- Insert Initial Products for Harvest Logic
-- Avicola
INSERT INTO public.productos (nombre, categoria, unidad, stock_actual)
VALUES 
('Huevos', 'avicola', 'unidades', 0);

-- Agricola
INSERT INTO public.productos (nombre, categoria, unidad, stock_actual)
VALUES 
('Plátano Verde', 'agricola', 'racimos', 0),
('Guineito', 'agricola', 'racimos', 0),
('Gandules (lbs)', 'agricola', 'libras', 0);

-- Optional: Insert a sample Batch
INSERT INTO public.lotes_incubacion (raza, fecha_inicio, cantidad_huevos, incubadora_id, estado)
VALUES
('Rhode Island Red', now() - interval '19 days', 350, 'INC-01', 'Casi listo');
