# Tertulia Matemática · Memorias

**Divagaciones en torno a los efectos del uso de la IA** · 2 y 3 de diciembre de 2026 · Fundación Universitaria Konrad Lorenz

Sitio: https://viajeradelaluz.github.io/tertulia-matematica-26/

La tertulia nació con la idea de reunirse a conversar y debatir sobre el impacto de la IA en las matemáticas y en la sociedad. Las charlas fueron de estudiantes de varios semestres, y la invitación fue abierta a toda la facultad, incluidas las ingenierías. El profesor John A. Arredondo impulsó la tertulia y gestionó el espacio ante la universidad.

## Charlas

| # | Expositor | Charla | Día | Material |
|---|-----------|--------|-----|----------|
| 01 | Miguel Ángel Meneses | El código generado por IA es deuda técnica con intereses altísimos | Jue 3 | [PDF](presentaciones/01-meneses-codigo-ia-deuda-tecnica.pdf) |
| 02 | Rodrigo Andrés Torres | Formalizar demostraciones con IA: Lean y sus aplicaciones | Mié 2 | [PDF](presentaciones/02-torres-lean-verificacion-demostraciones.pdf) |
| 03 | José Leonardo Hernández | Reconstrucción epistemológica en la obra de Smale | material compartido | [PDF](presentaciones/03-hernandez-smale-reconstruccion-epistemologica.pdf) |
| 04 | Lady Johanna Alfonso | Predicciones y profetas de la IA | Mié 2 | [PDF](presentaciones/04-alfonso-predicciones-profetas-ia.pdf) |
| 05 | Kevin Andrés Ortiz | Entre resultados y comprensión | Mié 2 | [PDF](presentaciones/05-ortiz-resultados-y-comprension.pdf) |
| 06 | David Ernesto Ramírez | El valor está en lo que sabes | Jue 3 | _pendiente_ |
| 07 | Félix Ernesto Orduz | Del Vibe Coding al Vibe Math | Mié 2 | [PDF](presentaciones/07-orduz-vibe-coding-vibe-math.pdf) · [memes](presentaciones/07-orduz-vibe-coding-vibe-math-memes.pdf) |
| 08 | John A. Arredondo | Un paseo cronológico por efectos varios de la IA | Jue 3 | _charla conversada, sin presentación_ |
| 09 | Andrea Carolina Curtidor | IA aplicada a la metrología | Jue 3 | [Genially](https://view.genially.com/6b10315abd1076e07baf7347) |
| 10 | Juan Jacobo López | Construcción de software real con IA | Jue 3 | [Web](presentaciones/10-lopez-de-usuario-a-director.html) · [Mapa de memoria](presentaciones/10-lopez-mapa-de-memoria.html) |

## Estructura del repo

```
index.html              la landing (GitHub Pages sirve la raíz de main)
404.html                página de error con enlace de regreso
assets/                 estilos, script, favicon, foto grupal y afiche
assets/miniaturas/      primera lámina de cada presentación
presentaciones/         materiales de cada charla: NN-apellido-tema.ext
```

El número `NN` es el del expositor en el afiche.

## Agregar o cambiar una presentación

1. Súbela a `presentaciones/` con el nombre `NN-apellido-tema.ext`.
2. En `index.html`, busca la tarjeta del expositor y cambia `Presentación próximamente` por un botón `<a class="btn" href="presentaciones/...">`.
3. Genera su miniatura (primera lámina) en `assets/miniaturas/` y actualiza la etiqueta de formato y la tabla de este README.

## Créditos

Tertulia organizada y coordinada por el profesor John A. Arredondo, con charlas de estudiantes de la Fundación Universitaria Konrad Lorenz.

## Derechos y licencia

- Las presentaciones, la foto grupal y el afiche son de sus autores. Este repositorio solo los reúne y los organiza (ver [`presentaciones/AVISO.md`](presentaciones/AVISO.md)).
- El código del sitio (`index.html`, `404.html`, `assets/*.css`, `assets/*.js`) se publica bajo CC0 (ver [`LICENSE`](LICENSE)).
