# Plan y decisiones

- **Tecnología:** PWA con Next.js + pnpm, exportada estática y desplegada en GitHub Pages
  (https://emanuelediaz.github.io/control-mediciones-cupet/). Una sola URL sirve a iPhone y Android.
- **Origen de los requisitos:** `CONVERSATION_HISTORY_CUPET.md` (chat con ChatGPT) y las fotos de `cuaderno/`.
- **Fórmulas:** en `lib/calculos.ts`, con pruebas (`pnpm test`) que usan los ejemplos del cuaderno
  (interpolar 30 cm → 0,082; extrapolar 140 cm → 0,598).
- **Interpolar y extrapolar** usan la misma recta; solo cambian las etiquetas de los campos.
- **Splash:** 15 s, se salta tocando la pantalla y sale una vez por sesión.

## Pendiente de confirmar con el dueño
- Vara de medición: en el cuaderno las medidas se toman en cm y se pasan a litros; hoy la pantalla pide litros.

## Resuelto
- 2026-11-19 (cliente): la diferencia de medición se muestra positiva y la cantidad a reclamar =
  diferencia − margen (300 descargados / 400 facturados → 100 − 12 = 88 L, «Existe Faltante»). Si no
  supera el margen → 0 y «No existe» (esto último lo decidimos nosotros; confirmar con el cliente).
  «Error en la cantidad facturada» pasa a llamarse «Diferencia en la cantidad facturada».
- 2026-11-02 (audio del cliente): signo invertido. Positivo = «Existe Sobrante», negativo = «Existe Faltante».
- Logo oficial entregado por el cliente: `public/logo-cupet-santiago.png` (Comercialización Santiago de Cuba).
- Tablas de aforo: confirmado que el usuario escribe a mano los valores superior e inferior.
