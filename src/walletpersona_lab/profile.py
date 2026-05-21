SAMPLE = """WALLET: 0x9f2f...2ca8
CHAIN: Polygon / Polymarket sample
WINDOW: last 30 days
ACTIVITY:
- 38 trades across political and crypto prediction markets
- average holding period: 3.4 hours
- median position size: $42
- win rate: 57%
- largest loss: -$118 after late entry
- largest win: +$214 from fast news reaction
"""

def analyze_wallet(raw=SAMPLE):
    metrics={'Timing Speed':91,'Risk Appetite':82,'Discipline':64,'Liquidity Selectivity':71,'Consistency':58,'Copytrade Safety':68}
    timeline=['Volume spike entry','Fast trim','Late entry loss','Liquidity filter','Momentum win']
    return {'wallet':'0x9f2f...2ca8','persona':'Momentum Sniper','copytrade_score':68,'risk_appetite':82,'metrics':metrics,'timeline':timeline,'raw':raw}
