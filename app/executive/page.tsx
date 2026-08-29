export default function ExecutiveDashboard() {
  return (
    <main className="flex-1 px-margin-desktop py-8 bg-background max-w-[1440px] mx-auto w-full relative overflow-hidden">
{/*  Background ambient glow  */}
<div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
{/*  Header Section  */}
<div className="flex justify-between items-end mb-section-gap relative z-10">
<div>
<h2 className="font-headline-lg text-headline-lg text-white mb-2">Executive Dashboard</h2>
<p className="font-body-md text-body-md text-on-surface-variant">Welcome back. Here's what's happening at the store today.</p>
</div>
<div className="flex gap-4">
<button className="bg-primary/20 text-primary border border-primary/50 px-6 py-2 rounded font-label-caps text-label-caps uppercase tracking-wider hover:bg-primary hover:text-white transition-all shadow-[0_0_15px_rgba(255,45,120,0.3)] hover:shadow-[0_0_25px_rgba(255,45,120,0.6)] flex items-center gap-2">
<span className="material-symbols-outlined text-sm">add</span>
                        New Sale
                    </button>
</div>
</div>
{/*  Dashboard Grid  */}
<div className="grid grid-cols-12 gap-gutter mb-section-gap relative z-10">
{/*  Metrics Bento Box  */}
<div className="col-span-12 lg:col-span-8 grid grid-cols-2 gap-gutter">
{/*  Today's Sales  */}
<div className="bg-surface-container-low border border-outline-variant/30 rounded-lg p-6 hover:border-primary/50 transition-colors relative overflow-hidden group">
<div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/10 rounded-full blur-xl group-hover:bg-primary/20 transition-all"></div>
<div className="flex justify-between items-start mb-4 relative z-10">
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">Today's Sales</span>
<span className="material-symbols-outlined text-primary group-hover:drop-shadow-[0_0_8px_rgba(255,45,120,0.5)] transition-all">trending_up</span>
</div>
<div className="relative z-10">
<div className="font-headline-lg text-headline-lg text-white mb-1">₹12.45L</div>
<div className="flex items-center gap-2">
<span className="text-[#00ff9d] px-2 py-0.5 rounded font-data-mono text-xs bg-[#00ff9d]/10 border border-[#00ff9d]/20">+8%</span>
<span className="font-body-sm text-body-sm text-secondary">vs yesterday</span>
</div>
</div>
</div>
{/*  Live Gold Rate  */}
<div className="bg-surface-container-low border border-outline-variant/30 rounded-lg p-6 hover:border-primary/50 transition-colors relative overflow-hidden group">
<div className="flex justify-between items-start mb-4 relative z-10">
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">Live Gold Rate</span>
<span className="material-symbols-outlined text-primary group-hover:drop-shadow-[0_0_8px_rgba(255,45,120,0.5)] transition-all">diamond</span>
</div>
<div className="relative z-10">
<div className="font-headline-lg text-headline-lg text-white mb-1">₹6,240<span className="font-body-md text-secondary ml-1">/gm</span></div>
<div className="font-body-sm text-body-sm text-secondary">24K Pure Gold</div>
</div>
</div>
{/*  Total Inventory  */}
<div className="bg-surface-container-low border border-outline-variant/30 rounded-lg p-6 hover:border-primary/50 transition-colors">
<div className="flex justify-between items-start mb-4">
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">Total Inventory</span>
<span className="material-symbols-outlined text-secondary">inventory_2</span>
</div>
<div>
<div className="font-headline-lg text-headline-lg text-white mb-1">4.2<span className="font-body-md text-secondary ml-1">kg</span></div>
<div className="font-body-sm text-body-sm text-secondary">Across 8 categories</div>
</div>
</div>
{/*  Pending Orders  */}
<div className="bg-surface-container-low border border-outline-variant/30 rounded-lg p-6 hover:border-[#ff9d00]/50 transition-colors">
<div className="flex justify-between items-start mb-4">
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">Pending Orders</span>
<span className="material-symbols-outlined text-[#ff9d00]">pending_actions</span>
</div>
<div>
<div className="font-headline-lg text-headline-lg text-[#ff9d00] mb-1 drop-shadow-[0_0_8px_rgba(255,157,0,0.3)]">14</div>
<div className="font-body-sm text-body-sm text-secondary">Awaiting pickup/delivery</div>
</div>
</div>
</div>
{/*  Quick Actions Vertical Panel  */}
<div className="col-span-12 lg:col-span-4 bg-surface-container-low border border-outline-variant/30 rounded-lg p-6 flex flex-col">
<h3 className="font-title-md text-title-md text-white mb-6 pb-4 border-b border-surface-variant">Quick Actions</h3>
<div className="flex flex-col gap-4 flex-1 justify-center">
<button className="w-full flex items-center justify-between px-4 py-3 border border-outline-variant/50 rounded hover:border-primary hover:bg-primary/5 transition-all group">
<span className="font-body-md text-body-md text-on-surface group-hover:text-primary transition-colors">Add Inventory</span>
<span className="material-symbols-outlined text-secondary group-hover:text-primary transition-colors">add_box</span>
</button>
<button className="w-full flex items-center justify-between px-4 py-3 border border-outline-variant/50 rounded hover:border-primary hover:bg-primary/5 transition-all group">
<span className="font-body-md text-body-md text-on-surface group-hover:text-primary transition-colors">Check Gold Rate History</span>
<span className="material-symbols-outlined text-secondary group-hover:text-primary transition-colors">history</span>
</button>
<button className="w-full flex items-center justify-between px-4 py-3 border border-outline-variant/50 rounded hover:border-primary hover:bg-primary/5 transition-all group">
<span className="font-body-md text-body-md text-on-surface group-hover:text-primary transition-colors">View Customer Directory</span>
<span className="material-symbols-outlined text-secondary group-hover:text-primary transition-colors">contacts</span>
</button>
</div>
</div>
</div>
{/*  Lower Section: Chart & Table  */}
<div className="grid grid-cols-12 gap-gutter mb-8 relative z-10">
{/*  Chart Area Placeholder (Simulated)  */}
<div className="col-span-12 lg:col-span-7 bg-surface-container-low border border-outline-variant/30 rounded-lg p-6 flex flex-col">
<div className="flex justify-between items-center mb-6 pb-4 border-b border-surface-variant">
<h3 className="font-title-md text-title-md text-white">Revenue Overview</h3>
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-wider">This Week</span>
</div>
{/*  Minimalist Chart Representation  */}
<div className="flex-1 flex items-end gap-4 h-48 mt-4 pt-4 relative">
{/*  Chart Grid Lines  */}
<div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
<div className="border-t border-surface-variant/50 w-full h-0"></div>
<div className="border-t border-surface-variant/50 w-full h-0"></div>
<div className="border-t border-surface-variant/50 w-full h-0"></div>
<div className="border-t border-surface-variant/50 w-full h-0"></div>
</div>
{/*  Bars  */}
<div className="flex-1 bg-surface-variant h-[40%] rounded-t-sm hover:bg-primary/30 transition-colors relative group">
<div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-background px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">₹2.1L</div>
</div>
<div className="flex-1 bg-surface-variant h-[60%] rounded-t-sm hover:bg-primary/30 transition-colors relative group"></div>
<div className="flex-1 bg-surface-variant h-[30%] rounded-t-sm hover:bg-primary/30 transition-colors relative group"></div>
<div className="flex-1 bg-primary h-[85%] rounded-t-sm relative group shadow-[0_0_15px_rgba(255,45,120,0.5)]">
<div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-background px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">₹5.2L</div>
</div>
<div className="flex-1 bg-surface-variant h-[50%] rounded-t-sm hover:bg-primary/30 transition-colors relative group"></div>
<div className="flex-1 bg-surface-variant h-[70%] rounded-t-sm hover:bg-primary/30 transition-colors relative group"></div>
<div className="flex-1 bg-surface-variant h-[45%] rounded-t-sm hover:bg-primary/30 transition-colors relative group"></div>
</div>
<div className="flex justify-between text-xs text-secondary mt-2 px-2">
<span>Mon</span><span>Tue</span><span>Wed</span><span className="text-primary font-bold drop-shadow-[0_0_5px_rgba(255,45,120,0.5)]">Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
</div>
</div>
{/*  Recent Transactions Table  */}
<div className="col-span-12 lg:col-span-5 bg-surface-container-low border border-outline-variant/30 rounded-lg flex flex-col overflow-hidden">
<div className="p-6 pb-4 border-b border-surface-variant flex justify-between items-center bg-surface-container-low">
<h3 className="font-title-md text-title-md text-white">Recent Transactions</h3>
<a className="font-label-caps text-label-caps text-primary hover:text-white uppercase tracking-wider transition-colors" href="#">View All</a>
</div>
<div className="overflow-x-auto">
<table className="w-full text-left border-collapse">
<thead>
<tr className="bg-surface-container/50 border-b border-outline-variant/50">
<th className="py-3 px-6 font-label-caps text-label-caps text-secondary uppercase tracking-wider font-semibold">Customer</th>
<th className="py-3 px-6 font-label-caps text-label-caps text-secondary uppercase tracking-wider font-semibold">Item</th>
<th className="py-3 px-6 font-label-caps text-label-caps text-secondary uppercase tracking-wider font-semibold text-right">Amount</th>
</tr>
</thead>
<tbody className="font-body-sm text-body-sm">
<tr className="border-b border-surface-variant/50 hover:bg-primary/5 transition-colors">
<td className="py-4 px-6 text-on-surface font-medium">Vikram S.</td>
<td className="py-4 px-6 text-secondary truncate max-w-[120px]">Antique Gold Necklace</td>
<td className="py-4 px-6 text-right font-data-mono text-white">₹2,45,000</td>
</tr>
<tr className="border-b border-surface-variant/50 hover:bg-primary/5 transition-colors">
<td className="py-4 px-6 text-on-surface font-medium">Priya M.</td>
<td className="py-4 px-6 text-secondary truncate max-w-[120px]">Diamond Stud Earrings</td>
<td className="py-4 px-6 text-right font-data-mono text-white">₹85,500</td>
</tr>
<tr className="border-b border-surface-variant/50 hover:bg-primary/5 transition-colors">
<td className="py-4 px-6 text-on-surface font-medium">Ramesh K.</td>
<td className="py-4 px-6 text-secondary truncate max-w-[120px]">24K Gold Coin (10g)</td>
<td className="py-4 px-6 text-right font-data-mono text-white">₹64,200</td>
</tr>
<tr className="border-b border-surface-variant/50 hover:bg-primary/5 transition-colors">
<td className="py-4 px-6 text-on-surface font-medium">Ananya T.</td>
<td className="py-4 px-6 text-secondary truncate max-w-[120px]">Temple Jewellery Set</td>
<td className="py-4 px-6 text-right font-data-mono text-white">₹4,12,000</td>
</tr>
<tr className="hover:bg-primary/5 transition-colors">
<td className="py-4 px-6 text-on-surface font-medium">Karthik R.</td>
<td className="py-4 px-6 text-secondary truncate max-w-[120px]">Platinum Mens Band</td>
<td className="py-4 px-6 text-right font-data-mono text-white">₹55,000</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
</main>
  );
}
