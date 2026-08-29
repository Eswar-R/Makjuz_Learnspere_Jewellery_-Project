export default function CustomerCRM() {
  return (
    <main className="flex-1 flex flex-col bg-background w-full">
{/*  Live Rates Bar  */}
<div className="w-full bg-surface-container-highest border-b border-outline-variant py-2 px-margin-desktop flex justify-between items-center text-xs font-data-mono">
<div className="flex gap-6 items-center flex-wrap">
<div className="flex gap-2 items-center">
<span className="text-primary font-bold tracking-wider" style={{ textShadow: '0 0 5px rgba(255, 45, 120, 0.5)' }}>GOLD 24K/g:</span>
<span className="text-on-surface">₹7,412</span>
<span className="text-neon-green" style={{ textShadow: '0 0 5px rgba(57, 255, 20, 0.5)' }}>(▲ 0.6%)</span>
</div>
<div className="flex gap-2 items-center">
<span className="text-primary font-bold tracking-wider" style={{ textShadow: '0 0 5px rgba(255, 45, 120, 0.5)' }}>GOLD 22K/g:</span>
<span className="text-on-surface">₹6,794</span>
<span className="text-neon-green" style={{ textShadow: '0 0 5px rgba(57, 255, 20, 0.5)' }}>(▲ 0.6%)</span>
</div>
<div className="flex gap-2 items-center">
<span className="text-primary font-bold tracking-wider" style={{ textShadow: '0 0 5px rgba(255, 45, 120, 0.5)' }}>GOLD 18K/g:</span>
<span className="text-on-surface">₹5,559</span>
<span className="text-neon-red" style={{ textShadow: '0 0 5px rgba(255, 7, 58, 0.5)' }}>(▼ 0.1%)</span>
</div>
<div className="flex gap-2 items-center">
<span className="text-primary font-bold tracking-wider" style={{ textShadow: '0 0 5px rgba(255, 45, 120, 0.5)' }}>SILVER/g:</span>
<span className="text-on-surface">₹94.20</span>
<span className="text-neon-green" style={{ textShadow: '0 0 5px rgba(57, 255, 20, 0.5)' }}>(▲ 1.2%)</span>
</div>
</div>
<div className="flex gap-4 items-center text-on-surface-variant font-label-caps">
<span>Last updated: 10:45 AM</span>
<span className="pl-4 border-l border-outline-variant">Current Branch: Main Branch (Chennai)</span>
</div>
</div>
<div className="px-margin-desktop py-8 flex-1 max-w-[1440px] mx-auto w-full">
<div className="flex justify-between items-end mb-8">
<div>
<h2 className="font-headline-lg text-headline-lg text-on-surface mb-2" style={{ textShadow: '0 0 15px rgba(255, 45, 120, 0.2)' }}>Customer Intelligence</h2>
<p className="font-body-md text-body-md text-on-surface-variant">Manage relationships, track preferences, and monitor loyalty.</p>
</div>
<button className="bg-primary text-on-primary px-6 py-2 rounded-md font-label-caps text-label-caps hover:bg-surface-tint transition-colors shadow-[0_0_15px_rgba(255,45,120,0.4)] hover:shadow-[0_0_25px_rgba(255,45,120,0.6)]">
                New Customer
            </button>
</div>
{/*  Filters  */}
<div className="flex gap-4 mb-6">
<select className="bg-surface-container border border-outline-variant rounded-md px-4 py-2 font-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary">
<option>All Tiers</option>
<option>Gold</option>
<option>Platinum</option>
</select>
<select className="bg-surface-container border border-outline-variant rounded-md px-4 py-2 font-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary">
<option>All Cities</option>
<option>Chennai</option>
<option>Madurai</option>
</select>
</div>
<div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
{/*  Customer Table  */}
<div className="xl:col-span-2 bg-surface-container-low border border-outline-variant rounded-lg overflow-hidden flex flex-col shadow-[0_0_15px_rgba(0,0,0,0.5)]">
<div className="px-6 py-4 border-b border-outline-variant bg-surface-container">
<h3 className="font-title-md text-title-md text-on-surface">Client Roster</h3>
</div>
<div className="overflow-x-auto flex-1">
<table className="w-full text-left border-collapse">
<thead>
<tr className="bg-surface-container border-b border-outline-variant">
<th className="py-3 px-6 font-label-caps text-label-caps text-on-surface-variant">Name</th>
<th className="py-3 px-6 font-label-caps text-label-caps text-on-surface-variant">Contact</th>
<th className="py-3 px-6 font-label-caps text-label-caps text-on-surface-variant">Lifetime Value</th>
<th className="py-3 px-6 font-label-caps text-label-caps text-on-surface-variant">Tier</th>
<th className="py-3 px-6 font-label-caps text-label-caps text-on-surface-variant text-right">Action</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-outline-variant hover:bg-surface-container-high transition-colors cursor-pointer group">
<td className="py-4 px-6 font-data-mono text-data-mono text-on-surface font-medium">Ananya Sharma</td>
<td className="py-4 px-6 font-body-sm text-body-sm text-on-surface-variant">+91 98765 43210</td>
<td className="py-4 px-6 font-data-mono text-data-mono text-on-surface">₹12,45,000</td>
<td className="py-4 px-6">
<span className="inline-block px-2 py-1 rounded-md bg-primary/20 text-primary font-label-caps text-label-caps border border-primary/30">Platinum</span>
</td>
<td className="py-4 px-6 text-right">
<button className="text-primary hover:text-surface-tint opacity-0 group-hover:opacity-100 transition-opacity">
<span className="material-symbols-outlined text-sm" data-icon="arrow_forward">arrow_forward</span>
</button>
</td>
</tr>
<tr className="border-b border-outline-variant hover:bg-surface-container-high transition-colors cursor-pointer group">
<td className="py-4 px-6 font-data-mono text-data-mono text-on-surface font-medium">Vikram Singh</td>
<td className="py-4 px-6 font-body-sm text-body-sm text-on-surface-variant">+91 99887 76655</td>
<td className="py-4 px-6 font-data-mono text-data-mono text-on-surface">₹4,20,500</td>
<td className="py-4 px-6">
<span className="inline-block px-2 py-1 rounded-md bg-surface-variant text-on-surface-variant font-label-caps text-label-caps border border-outline-variant">Gold</span>
</td>
<td className="py-4 px-6 text-right">
<button className="text-primary hover:text-surface-tint opacity-0 group-hover:opacity-100 transition-opacity">
<span className="material-symbols-outlined text-sm" data-icon="arrow_forward">arrow_forward</span>
</button>
</td>
</tr>
<tr className="border-b border-outline-variant hover:bg-surface-container-high transition-colors cursor-pointer group">
<td className="py-4 px-6 font-data-mono text-data-mono text-on-surface font-medium">Meera Patel</td>
<td className="py-4 px-6 font-body-sm text-body-sm text-on-surface-variant">+91 87654 32109</td>
<td className="py-4 px-6 font-data-mono text-data-mono text-on-surface">₹8,90,000</td>
<td className="py-4 px-6">
<span className="inline-block px-2 py-1 rounded-md bg-primary/20 text-primary font-label-caps text-label-caps border border-primary/30">Platinum</span>
</td>
<td className="py-4 px-6 text-right">
<button className="text-primary hover:text-surface-tint opacity-0 group-hover:opacity-100 transition-opacity">
<span className="material-symbols-outlined text-sm" data-icon="arrow_forward">arrow_forward</span>
</button>
</td>
</tr>
</tbody>
</table>
</div>
</div>
{/*  Profile Preview Bento  */}
<div className="xl:col-span-1 space-y-6">
{/*  Highlight Card  */}
<div className="bg-surface-container-low border border-outline-variant rounded-lg p-6 shadow-[0_0_15px_rgba(0,0,0,0.5)] transition-shadow">
<div className="flex items-start justify-between mb-4">
<div>
<h4 className="font-title-md text-title-md text-on-surface">Ananya Sharma</h4>
<p className="font-body-sm text-body-sm text-on-surface-variant">Chennai, TN</p>
</div>
<span className="material-symbols-outlined text-primary" data-icon="diamond" style={{ textShadow: '0 0 10px rgba(255, 45, 120, 0.8)' }}>diamond</span>
</div>
<div className="flex gap-4 mt-6 border-t border-surface-variant pt-4">
<div>
<p className="font-label-caps text-label-caps text-on-surface-variant">LTV</p>
<p className="font-data-mono text-data-mono text-on-surface mt-1">₹12.45L</p>
</div>
<div className="pl-4 border-l border-surface-variant">
<p className="font-label-caps text-label-caps text-on-surface-variant">Visits</p>
<p className="font-data-mono text-data-mono text-on-surface mt-1">14</p>
</div>
</div>
</div>
{/*  Recent Purchases & Chits  */}
<div className="bg-surface-container-low border border-outline-variant rounded-lg p-6 shadow-[0_0_15px_rgba(0,0,0,0.5)] transition-shadow">
<h5 className="font-label-caps text-label-caps text-on-surface-variant mb-4 border-b border-surface-variant pb-2">Active Engagements</h5>
<div className="space-y-4">
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded-md bg-surface-container flex items-center justify-center text-primary border border-outline-variant">
<span className="material-symbols-outlined text-[16px]" data-icon="receipt_long">receipt_long</span>
</div>
<div className="flex-1">
<p className="font-body-sm text-body-sm text-on-surface font-medium">Gold Bangle (22k)</p>
<p className="text-xs text-on-surface-variant">Last Purchase • Oct 12</p>
</div>
</div>
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded-md bg-surface-container flex items-center justify-center text-secondary border border-outline-variant">
<span className="material-symbols-outlined text-[16px]" data-icon="account_balance_wallet">account_balance_wallet</span>
</div>
<div className="flex-1">
<p className="font-body-sm text-body-sm text-on-surface font-medium">Swarna Chit Scheme</p>
<p className="text-xs text-error">Pending Installment • ₹5,000</p>
</div>
</div>
</div>
</div>
{/*  Dates  */}
<div className="bg-surface-container-low border border-outline-variant rounded-lg p-6 shadow-[0_0_15px_rgba(0,0,0,0.5)] transition-shadow">
<h5 className="font-label-caps text-label-caps text-on-surface-variant mb-4 border-b border-surface-variant pb-2">Key Dates</h5>
<div className="flex items-center justify-between">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary text-sm" data-icon="cake">cake</span>
<span className="font-body-sm text-body-sm text-on-surface">Birthday</span>
</div>
<span className="font-data-mono text-data-mono text-on-surface-variant">Nov 24</span>
</div>
</div>
</div>
</div>
</div>
</main>
  );
}
