<p align="center"><img src="assets/demo.gif" alt="ARA 1825 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1825 logo" width="120"></p>

# ARA 1825 — Planejador de Descida de Caiaque

**Trechos de rio, vazão e classe contra seu nível — com checklist de segurança.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1825/actions/workflows/ci.yml/badge.svg)

## O que faz

Planeja uma descida de caiaque trecho a trecho: velocidade ajustada, tempo com portagens, índice de risco por classe/vazão/portagens e trechos acima do seu nível.

- Dashboard escuro premium com metáfora visual própria, números grandes e cartões de vidro
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo determinística offline
- Gráfico (`assets/grafico.svg`) gerado pelo próprio código, conferido byte a byte

## Interface

![ARA 1825](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1825 demo
./bin/ara1825 plan exemplo/rio.json
./bin/ara1825 grafico assets/grafico.svg
./bin/ara1825 serve   # http://127.0.0.1:18250
make check
```

## Demo determinística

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

## Exemplo de entrada

Veja [`exemplo/`](exemplo/) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline. Edite o JSON na página ou passe seu arquivo ao comando `plan`.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | verificação de saúde |
| GET | `/api/demo` | resultado da demo determinística |
| POST | `/api/plan` | analisa seu plano em JSON |

Health returns `{"ok":true,"agente":"ara1825","porta":18250}`.

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

Vazão e classe são os números que você digita; rios mudam rápido. Consulte réguas oficiais, guias locais e regras de acesso, e nunca reme acima do seu treino.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
