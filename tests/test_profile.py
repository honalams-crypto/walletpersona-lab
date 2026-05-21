from walletpersona_lab.profile import analyze_wallet
from walletpersona_lab.report import to_markdown

def test_profile_persona_and_scores():
    p=analyze_wallet()
    assert p['persona'] == 'Momentum Sniper'
    assert p['copytrade_score'] >= 60
    assert p['risk_appetite'] >= 80

def test_report_mentions_mimo():
    md=to_markdown(analyze_wallet())
    assert 'Xiaomi MiMo' in md
    assert 'Copytrade Suitability' in md
