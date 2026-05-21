import argparse, json
from .profile import analyze_wallet, SAMPLE
from .report import to_markdown

def main(argv=None):
    ap=argparse.ArgumentParser(prog='walletpersona')
    sub=ap.add_subparsers(dest='cmd', required=True)
    d=sub.add_parser('demo'); d.add_argument('--json', action='store_true'); d.add_argument('--out')
    ns=ap.parse_args(argv)
    prof=analyze_wallet(SAMPLE)
    out=json.dumps(prof, indent=2) if ns.json else to_markdown(prof)
    if ns.out: open(ns.out,'w').write(out)
    print(out)
    return 0
if __name__=='__main__': raise SystemExit(main())
