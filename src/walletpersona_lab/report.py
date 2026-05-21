def to_markdown(profile):
    md = "# WalletPersona Lab Report\n\n"
    md += f"## Wallet\n\n{profile['wallet']}\n\n"
    md += f"## Persona\n\n{profile['persona']}\n\n"
    md += f"## Copytrade Suitability\n\n{profile['copytrade_score']}/100\n\n"
    md += f"## Risk Appetite\n\n{profile['risk_appetite']}/100\n\n"
    md += "## Behavior Metrics\n\n"
    for name, value in profile['metrics'].items():
        md += f"- {name}: {value}/100\n"
    md += "\n## Timeline\n\n"
    for i, event in enumerate(profile['timeline'], 1):
        md += f"{i}. {event}\n"
    md += "\n## MiMo Reasoning Memo\n\n"
    md += "This wallet behaves like a short-horizon momentum trader. Xiaomi MiMo will refine behavioral interpretation, copytrade caution, and multilingual strategy summaries.\n"
    return md
