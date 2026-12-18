<p align="center"><img src="assets/demo.gif" alt="ARA 1825 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1825 logo" width="120"></p>

# ARA 1825 — Planificador de Ruta en Kayak

**Tramos de río, caudal y clase frente a tu nivel, con lista de seguridad.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1825/actions/workflows/ci.yml/badge.svg)

## Qué hace

Planifica un descenso en kayak tramo a tramo: velocidad ajustada, tiempo con porteos, índice de riesgo por clase/caudal/porteos y tramos sobre tu nivel.

- Panel oscuro premium con metáfora visual propia, números grandes y tarjetas de cristal
- Interfaz trilingüe EN (por defecto) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión
- Gráfico (`assets/grafico.svg`) generado por el propio código, verificado byte a byte

## Interfaz

![ARA 1825](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1825 demo
./bin/ara1825 plan exemplo/rio.json
./bin/ara1825 grafico assets/grafico.svg
./bin/ara1825 serve   # http://127.0.0.1:18250
make check
```

## Demo determinista

```text
ARA 1825 — Kayak Trip Planner (demo, 2026-12-18)
- Ponte Velha · 6 km · class 1 · flow 22 m3/s · 1.5 h · risk 2.88 · ok
- Correderas do Moinho · 4.5 km · class 2 · flow 38 m3/s · 1.47 h · risk 6.52 · ok
- Cânion Estreito · 3 km · class 4 · flow 85 m3/s · 1.49 h · risk 13.4 · above_skill
- Remanso Final · 5 km · class 1 · flow 30 m3/s · 1.25 h · risk 3.2 · ok
total_km=18.5km · total_hours=5.71h · max_class=4 · portages=3 · risk_index=6.5
verdict=no_go warnings=w_above_skill,w_high_flow,w_many_portages
safety: PFD for everyone; helmet on class II+; throw bag; spare paddle; dry bag with phone + first aid; tell someone your take-out time
```

## Ejemplo de entrada

Mira [`exemplo/`](exemplo/): datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión. Edita el JSON en la página o pasa tu archivo al comando `plan`.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | comprobación de salud |
| GET | `/api/demo` | resultado de la demo determinista |
| POST | `/api/plan` | analiza tu plan en JSON |

Health returns `{"ok":true,"agente":"ara1825","porta":18250}`.

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Funciona solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

El caudal y la clase son los números que escribes; los ríos cambian rápido. Consulta medidores oficiales, guías locales y normas de acceso, y nunca remes sobre tu entrenamiento.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
