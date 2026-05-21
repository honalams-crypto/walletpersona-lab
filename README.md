# WalletPersona Lab

**Onchain wallet behavior profiler for copytrade and risk intelligence.**

Live demo: `http://52.221.221.71/walletpersona-lab/`

WalletPersona Lab turns wallet activity into an interpretable behavior profile:

- wallet personality card
- behavior radar
- trade timeline
- strategy fingerprint
- copytrade suitability score
- MiMo reasoning memo

The demo uses deterministic sample data so reviewers can test it immediately. Xiaomi MiMo is designed as the reasoning layer for behavioral interpretation, strategy summary, and copytrade caution memos.

## Proof of Work

| Live dashboard | Persona card |
|---|---|
| ![Live dashboard](docs/images/01_live_dashboard.png) | ![Persona card](docs/images/02_persona_card.png) |

| Behavior radar | Timeline |
|---|---|
| ![Radar](docs/images/03_radar.png) | ![Timeline](docs/images/04_timeline.png) |

| CLI / report | Tests |
|---|---|
| ![CLI](docs/images/05_cli.png) | ![Tests](docs/images/06_tests.png) |

| Architecture | Proof bundle |
|---|---|
| ![Architecture](docs/images/07_architecture.png) | ![Bundle](docs/images/08_bundle.png) |

Proof bundle: `docs/WalletPersonaLab_Proof.zip`

## CLI

```bash
PYTHONPATH=src python3 -m walletpersona_lab.cli demo
PYTHONPATH=src python3 -m pytest -q
```
