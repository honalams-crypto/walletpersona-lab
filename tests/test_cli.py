from walletpersona_lab.cli import main

def test_cli_demo(capsys):
    assert main(['demo']) == 0
    out=capsys.readouterr().out
    assert 'WalletPersona Lab Report' in out
