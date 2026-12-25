# Propuesta del caso «¿Lo de siempre?»

Estado al 25 de diciembre de 2026: la propuesta está en `main` como **borrador**.
No se ve en el sitio publicado; el caso visible sigue siendo `proyecto-1.md`.

- Archivo: `src/content/projects/proyecto-1-propuesta.md` (`draftOf: 'proyecto-1'`)
- Ver en local: `npm run dev` y abrir `/comparar/proyecto-1/`

## Datos de ejemplo (inventados) por reemplazar

Están marcados con la clase `dato-ejemplo`. El build falla si un caso publicado
los tiene. La clase solo se quita cuando exista el dato real.

| #   | Dato de ejemplo                                                     | Dónde buscar el real                                                       | Si no existe      |
| --- | ------------------------------------------------------------------- | -------------------------------------------------------------------------- | ----------------- |
| 1   | 62% de quienes usaron el buscador agregó algo que ya había comprado | Mixpanel: "Product Added" con origen "search", cruzado con compras previas | Quitar la tarjeta |
| 2   | 58% de 140 encuestados compara precio o presentación                | Resultados de la encuesta a recurrentes                                    | Quitar la tarjeta |
| 3   | 54% de las búsquedas terminó con dos o más productos vistos         | Mixpanel                                                                   | Quitar la tarjeta |
| 4   | «La encuesta y los datos lo confirmaron»                            | Depende de 1, 2 y 3                                                        | Quitar la frase   |
| 5   | 14 días antes contra 14 después (13% a 23.7%)                       | Mixpanel o PM                                                              | Quitar el periodo |
| 6   | +3.2 pts en la prueba A/B                                           | PM o data                                                                  | Quitar la columna |
| 7   | 95% de confianza en la prueba A/B                                   | PM o data                                                                  | Quitar la columna |
| 8   | Noviembre de 2024 (datos de la gráfica de barras)                   | Captura original de Mixpanel                                               | Poner «2024»      |
| 9   | 90 días (periodo del 70% que repite compras)                        | PM o data                                                                  | Quitar el periodo |
| 10  | El uso de departamentos cayó 1.1 puntos                             | Mixpanel, origen "department"                                              | Quitar la frase   |

Para ver los que faltan:

```bash
grep -n "dato-ejemplo" src/content/projects/proyecto-1-propuesta.md
```

## Cifras por revisar

- **13% → 23.7%** aparece tres veces: Resumen, Validación y Resultado.
- **10.9%** aparece dos veces: Resumen y Resultado.
- **27% → 44%** (uso entre recurrentes) es la métrica destacada del caso publicado
  y no aparece en la propuesta. La propuesta dice «Solo 20% usaba». Confirmar
  cuál cuenta la historia y que las dos cifras midan lo mismo.
- **4 de 7** (no habían notado la sección) y **4 de 7** (iban directo al buscador):
  confirmar que ambas salen de las mismas entrevistas y son correctas.
- **39.6%**, **69.1%** y **36.6%**: confirmar contra la captura original.

## Para publicar la propuesta

Solo cuando no quede ningún `dato-ejemplo`:

1. Pasar el contenido a `proyecto-1.md`, sin la línea `draftOf`
   (así la URL sigue siendo `/projects/proyecto-1`).
2. Borrar `proyecto-1-propuesta.md`.
3. Correr `npm run build` y revisar el resultado antes de subir.
