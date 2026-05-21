const $=id=>document.getElementById(id);
const samples={
  sniper:`WALLET: 0x9f2f...2ca8
CHAIN: Polygon / Polymarket sample
WINDOW: last 30 days
ACTIVITY:
- 38 trades across political and crypto prediction markets
- average holding period: 3.4 hours
- median position size: $42
- win rate: 57%
- largest loss: -$118 after late entry
- largest win: +$214 from fast news reaction
- 64% of entries happen within 15 minutes after market volume spike
- exits are usually partial, not all-in/all-out
- avoids low-liquidity markets except high-volatility news events
NOTES: wallet reacts fast to momentum and often trims winners early.`,
  farmer:`WALLET: 0xaird...f11e
CHAIN: Ethereum + Base
WINDOW: last 90 days
ACTIVITY:
- dozens of low-value interactions with airdrop, bridge, and quest contracts
- holds tiny balances for long periods
- uses many fresh wallets and repetitive claim routes
- low realized PnL but high interaction count
- does not chase momentum entries
NOTES: wallet looks like a systematic airdrop farmer with low trading aggression.`,
  panic:`WALLET: 0xpan1...c3d2
CHAIN: Solana
WINDOW: last 14 days
ACTIVITY:
- enters after green candles and exits after first red candle
- frequent small losses
- holding time usually under 18 minutes
- reacts to volatility spikes with fear-driven exits
- poor consistency but strong emotional reactivity
NOTES: wallet behaves like a panic seller under pressure.`
};
const profiles={
  sniper:{persona:'Momentum Sniper',desc:'Fast-reacting wallet that enters around volume/news spikes, trims winners early, and accepts meaningful short-term volatility.',copy:68,risk:82,metrics:[['Timing Speed',91],['Risk Appetite',82],['Discipline',64],['Liquidity Selectivity',71],['Consistency',58],['Copytrade Safety',68]],timeline:[['D-27','Volume spike entry','Entered market 11 minutes after news-driven volume spike.'],['D-20','Fast trim','Took partial profit after 2.1h holding period.'],['D-16','Late entry loss','Entered after price extension and realized largest loss.'],['D-09','Liquidity filter','Skipped two low-liquidity markets.'],['D-03','Momentum win','Captured fast move and exited before reversal.']]},
  farmer:{persona:'Airdrop Farmer',desc:'Routine wallet that interacts with many contracts, prioritizes eligibility over profit, and shows low trading aggression.',copy:42,risk:28,metrics:[['Interaction Frequency',88],['Trading Aggression',18],['Wallet Reuse',72],['Liquidity Exposure',24],['Consistency',63],['Copytrade Safety',42]],timeline:[['D-82','Quest loop','Repeated claim and bridge route used across multiple wallets.'],['D-61','Low value interaction','Many tiny balances created across ecosystem apps.'],['D-44','Fresh wallet cluster','Same route repeated from new addresses.'],['D-12','No momentum chase','Skipped volatile market entries.'],['D-02','Eligibility pattern','Behavior consistent with airdrop hunting.']]},
  panic:{persona:'Panic Seller',desc:'Emotion-driven wallet that exits quickly on red candles and struggles to hold winners.',copy:33,risk:74,metrics:[['Reaction Speed',79],['Emotional Volatility',91],['Discipline',24],['Liquidity Selectivity',52],['Consistency',31],['Copytrade Safety',33]],timeline:[['D-12','Late buy','Entered after strong green candle.'],['D-10','Quick exit','Sold at first sign of red candle.'],['D-07','Loss lock','Repeated small stop-outs under pressure.'],['D-04','Fear exit','Exited during volatility spike.'],['D-01','No conviction','Pattern shows poor trade hold discipline.']]}
};
function drawRadar(metrics){const c=$('radar'),ctx=c.getContext('2d'),W=c.width,H=c.height;ctx.clearRect(0,0,W,H);ctx.fillStyle='#060a12';ctx.fillRect(0,0,W,H);const cx=W/2,cy=H/2+10,R=145,n=metrics.length;ctx.strokeStyle='#26364f';ctx.lineWidth=1;for(let ring=1;ring<=5;ring++){ctx.beginPath();for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n;const r=R*ring/5;const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.closePath();ctx.stroke()}metrics.forEach((m,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);ctx.stroke();ctx.fillStyle='#91a1b8';ctx.font='13px Inter';ctx.textAlign='center';ctx.fillText(m[0],cx+Math.cos(a)*(R+42),cy+Math.sin(a)*(R+34))});ctx.beginPath();metrics.forEach((m,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;const r=R*m[1]/100;const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.closePath();ctx.fillStyle='rgba(255,79,216,.22)';ctx.fill();ctx.strokeStyle='#ff4fd8';ctx.lineWidth=4;ctx.stroke();metrics.forEach((m,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;const r=R*m[1]/100;ctx.beginPath();ctx.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r,5,0,Math.PI*2);ctx.fillStyle='#5ea7ff';ctx.fill()})}
function render(kind){const p=profiles[kind];$('persona').textContent=p.persona;$('personaDesc').textContent=p.desc;$('copyScore').textContent=p.copy+'/100';$('riskScore').textContent=p.risk+'/100';$('status').textContent=`Status: ${p.persona} sample loaded.`;$('walletInput').value=samples[kind];drawRadar(p.metrics);$('metrics').innerHTML=p.metrics.map(m=>`<div class="metric"><b>${m[0]} · ${m[1]}/100</b><span>${m[1]>=80?'dominant behavior':m[1]>=65?'strong signal':'moderate signal'}</span><div class="bar"><i style="width:${m[1]}%"></i></div></div>`).join('');$('timeline').innerHTML=p.timeline.map(t=>`<div class="trade"><b>${t[0]} · ${t[1]}</b><span>${t[2]}</span></div>`).join('');$('memo').textContent=`MIMO REASONING MEMO\n\nPersona: ${p.persona}\n\nInterpretation:\n${p.desc}\n\nCopytrade caution:\n${p.persona==='Momentum Sniper'?'Do not blindly copy delayed entries. The edge is timing-sensitive.':'Use caution: behavior is not suited to blind copytrading.'}\n\nRisk summary:\nCopytrade fit ${p.copy}/100, risk appetite ${p.risk}/100.`;$('report').textContent=`# WalletPersona Lab Report\n\n## Wallet\n${$('walletInput').value.split('\n')[0].replace('WALLET: ','')}\n\n## Persona\n${p.persona}\n\n## Copytrade Suitability\n${p.copy}/100\n\n## Risk Appetite\n${p.risk}/100\n\n## Behavior Metrics\n${p.metrics.map(m=>`- ${m[0]}: ${m[1]}/100`).join('\n')}\n\n## Timeline\n${p.timeline.map(t=>`- ${t[0]}: ${t[1]} — ${t[2]}`).join('\n')}\n\n## MiMo Memo\n${$('memo').textContent}`}
function clearDemo(){ $('walletInput').value=''; $('status').textContent='Status: waiting for sample.'; $('persona').textContent='No wallet loaded'; $('personaDesc').textContent='Click a sample below to run the demo.'; $('copyScore').textContent='—'; $('riskScore').textContent='—'; $('metrics').innerHTML='<div class="empty">No analysis yet.</div>'; $('timeline').innerHTML='<div class="empty">No timeline yet.</div>'; $('memo').textContent='No memo yet. Load a wallet sample and click Analyze Wallet.'; $('report').textContent='No report generated yet.'; const c=$('radar'),ctx=c.getContext('2d'); ctx.clearRect(0,0,c.width,c.height); ctx.fillStyle='#060a12'; ctx.fillRect(0,0,c.width,c.height); }
function analyzeCurrent(){
  const raw=$('walletInput').value.trim();
  const kind=raw.includes('Airdrop Farmer')||raw.includes('airdrop')?'farmer':raw.includes('Panic Seller')||raw.includes('panic')?'panic':'sniper';
  render(kind);
}
$('navSample').onclick=()=>render('sniper');
$('heroRun').onclick=()=>render('sniper');
$('loadSample').onclick=()=>render('sniper');
$('analyzeBtn').onclick=analyzeCurrent;
$('clearBtn').onclick=clearDemo;
document.querySelectorAll('.sample-btn').forEach(btn=>btn.onclick=()=>render(btn.dataset.sample));
$('exportReport').onclick=()=>{const b=new Blob([$('report').textContent],{type:'text/markdown'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='walletpersona-report.md';a.click()};
clearDemo();
