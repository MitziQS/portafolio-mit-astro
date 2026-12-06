# Dominio y SEO — mitzisoria.com

_Última actualización: 6 dic 2026_

## Nombre profesional

- Uso **"Mitzi Soria"** en todos lados (portafolio, LinkedIn, CV, perfiles públicos).
- Nombre legal (certificados, documentos oficiales): Mitzi Monserratt Quintero Soria.

## Dónde vive cada cosa

| Qué               | Dónde                                                     | Nota                                          |
| ----------------- | --------------------------------------------------------- | --------------------------------------------- |
| Dominio comprado  | **Dynadot**                                               | NO cambiar los name servers ahí               |
| DNS del dominio   | **Netlify DNS** (app.netlify.com → DNS → mitzisoria.com)  | Name servers: dns1–dns4.p01.nsone.net         |
| Hosting del sitio | **Netlify**, proyecto `mitzisoria`                        | Publica automáticamente lo que está en `main` |
| Código            | GitHub, repo `portafolio-mit-astro`                       |                                               |
| Google            | **Search Console**, propiedad de dominio `mitzisoria.com` | Verificada el 6 dic 2026 por DNS              |

## NO borrar

- El registro **TXT `google-site-verification=...`** en Netlify DNS. Si se borra, Search Console deja de reconocer el sitio como mío.

## Configuración del sitio

- El dominio está definido en `src/data/constants.ts` → `URL = 'https://mitzisoria.com'`.
- `astro.config.mjs` usa esa constante para `site` y el canonical del sitemap.
- Sitemap: `https://mitzisoria.com/sitemap-index.xml`

## Checklist

- [x] Verificar dominio en Search Console
- [x] Cambiar dominio de netlify.app a mitzisoria.com en el código
- [x] Merge a `main` y revisar que el sitemap diga mitzisoria.com
- [x] Enviar `sitemap-index.xml` en Search Console → Sitemaps
- [x] Solicitar indexación de `https://mitzisoria.com/`
- [x] Cambiar nombre en LinkedIn a "Mitzi Soria" (Quintero como nombre adicional, si existe el campo)
- [x] Google "Quitar contenido obsoleto" para la URL de LinkedIn
- [ ] Revisar en 2–4 semanas qué aparece al buscar "Mitzi Soria"
- [x] Revisar que el sitemap pase a Correcto en Search Console (quedó Correcto el 6 dic 2026, 4 páginas descubiertas)
- [ ] Revisar estado de la solicitud de contenido obsoleto de LinkedIn
- [x] Revisar ramas `redesign-e` y `rediseno` antes de fusionar o borrar
- [ ] Cambiar las URLs de los casos (`/projects/proyecto-1`, `-2`, `-3`) por nombres descriptivos, por ejemplo `/projects/justo-lo-de-siempre`, al retomar el rediseño de casos. Configurar redirecciones 301 en Netlify desde las URLs viejas para no romper links compartidos.

## Notas

- **LinkedIn:** nombre Mitzi Soria, sitio web apunta a `https://mitzisoria.com`, descripción de The Brand Atelier reescrita el 6 dic 2026.
- **Ramas borradas el 6 dic 2026:** `redesign-e`, `rediseno` y `agent-and-pinning-node-22-f680` (todo estaba en main). Punto de referencia guardado como tag `rediseno-e-nov-2026`.
