# Architecture

![Architecture](images/07_architecture.png)

```text
Wallet Activity Sample
  trades / holding period / PnL / markets / timing
        ↓
Feature Extractor
  frequency, concentration, volatility, timing, realized wins/losses
        ↓
Persona Classifier
  sniper, swing trader, farmer, whale follower, panic seller, conviction holder
        ↓
Risk Scorer
  appetite, discipline, consistency, drawdown, copytrade suitability
        ↓
Xiaomi MiMo Reasoning Layer
  behavior interpretation, strategy memo, caution summary
        ↓
Dashboard + Report Writer
  persona card, radar, timeline, Markdown report
```
