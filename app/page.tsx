export default function AdminDashboard() {
  return (
    <main className="flex-1 px-margin-desktop py-8 max-w-[1440px] mx-auto w-full">
{/*  Welcome Header  */}
<div className="mb-10 flex justify-between items-end">
<div>
<h2 className="font-headline-lg text-headline-lg text-on-surface">Good morning, Admin</h2>
<p className="font-body-md text-body-md text-secondary mt-1">Here is the overview of Aishwariyam Thanga Maligai today.</p>
</div>
<div className="flex gap-2">
<button className="px-4 py-2 bg-surface-variant border border-outline text-on-surface font-label-caps text-label-caps rounded-DEFAULT hover:border-primary transition-colors flex items-center">
<span className="material-symbols-outlined text-sm mr-2 text-primary">download</span> Export Report
                    </button>
</div>
</div>
{/*  KPI Row (Bento Style)  */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter mb-section-gap">
{/*  KPI 1  */}
<div className="bg-card-dark rounded-lg card-border p-6 relative overflow-hidden transition-all group cursor-default">
<div className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary"></div>
<div className="flex justify-between items-start mb-4">
<span className="font-label-caps text-label-caps text-secondary">STOCK VALUE</span>
<div className="p-2 bg-surface-variant rounded-full text-primary group-hover:bg-primary/20 transition-colors">
<span className="material-symbols-outlined text-lg neon-text-glow">diamond</span>
</div>
</div>
<div className="font-display-lg text-display-lg text-on-surface mb-2">₹1.84 Cr</div>
<div className="flex items-center text-sm font-data-mono text-data-mono">
<span className="success-text flex items-center mr-2"><span className="material-symbols-outlined text-[16px] mr-1">arrow_upward</span> 2.1%</span>
<span className="text-secondary">this week</span>
</div>
</div>
{/*  KPI 2  */}
<div className="bg-card-dark rounded-lg card-border p-6 relative overflow-hidden transition-all group cursor-default">
<div className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary"></div>
<div className="flex justify-between items-start mb-4">
<span className="font-label-caps text-label-caps text-secondary">TODAY'S SALES</span>
<div className="p-2 bg-surface-variant rounded-full text-primary group-hover:bg-primary/20 transition-colors">
<span className="material-symbols-outlined text-lg neon-text-glow">point_of_sale</span>
</div>
</div>
<div className="font-display-lg text-display-lg text-on-surface mb-2">₹6.2 L</div>
<div className="flex items-center text-sm font-data-mono text-data-mono">
<span className="success-text flex items-center mr-2"><span className="material-symbols-outlined text-[16px] mr-1">arrow_upward</span> 14%</span>
<span className="text-secondary">vs yesterday</span>
</div>
</div>
{/*  KPI 3  */}
<div className="bg-card-dark rounded-lg card-border p-6 relative overflow-hidden transition-all group cursor-default">
<div className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary"></div>
<div className="flex justify-between items-start mb-4">
<span className="font-label-caps text-label-caps text-secondary">OUTSTANDING RECEIVABLE</span>
<div className="p-2 bg-surface-variant rounded-full text-primary group-hover:bg-primary/20 transition-colors">
<span className="material-symbols-outlined text-lg neon-text-glow">account_balance_wallet</span>
</div>
</div>
<div className="font-display-lg text-display-lg text-on-surface mb-2">₹9.7 L</div>
<div className="flex items-center text-sm font-data-mono text-data-mono">
<span className="text-secondary">Across 18 customers</span>
</div>
</div>
{/*  KPI 4 (Alert)  */}
<div className="bg-card-dark rounded-lg card-border p-6 relative overflow-hidden transition-all group cursor-default bg-error-container/20 border-error/50">
<div className="absolute left-0 top-0 bottom-0 w-[2px] bg-error"></div>
<div className="flex justify-between items-start mb-4">
<span className="font-label-caps text-label-caps error-text font-bold">LOW STOCK ALERTS</span>
<div className="p-2 bg-error/20 rounded-full text-error group-hover:bg-error group-hover:text-white transition-colors">
<span className="material-symbols-outlined text-lg">warning</span>
</div>
</div>
<div className="font-display-lg text-display-lg text-on-surface mb-2">7 items</div>
<div className="flex items-center text-sm font-data-mono text-data-mono">
<span className="error-text font-medium">Needs immediate reorder</span>
</div>
</div>
</div>
{/*  Middle Row: Charts & Activity  */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter mb-section-gap">
{/*  Chart Area  */}
<div className="lg:col-span-8 bg-card-dark rounded-lg card-border p-6 flex flex-col">
<div className="flex justify-between items-center mb-6 pb-4 border-b border-outline">
<h3 className="font-title-md text-title-md text-on-surface">Sales Overview (Last 7 Days)</h3>
<div className="text-right">
<div className="font-label-caps text-label-caps text-secondary mb-1">TOTAL SALES</div>
<div className="font-title-md text-title-md font-bold text-primary neon-text-glow">₹32.4 L</div>
</div>
</div>
{/*  Faux Chart Container  */}
<div className="flex-1 flex items-end justify-between gap-2 pt-4 relative min-h-[240px]">
{/*  Y-Axis labels  */}
<div className="absolute left-0 top-0 bottom-8 flex flex-col justify-between text-xs font-data-mono text-secondary pr-4 border-r border-outline pb-2">
<span>₹8L</span>
<span>₹6L</span>
<span>₹4L</span>
<span>₹2L</span>
<span>0</span>
</div>
{/*  Bars (Offset for axis)  */}
<div className="flex-1 flex items-end justify-around pl-12 h-full pb-8 relative">
{/*  Horizontal grid lines  */}
<div className="absolute left-12 right-0 top-0 border-t border-dashed border-outline/50"></div>
<div className="absolute left-12 right-0 top-1/4 border-t border-dashed border-outline/50"></div>
<div className="absolute left-12 right-0 top-2/4 border-t border-dashed border-outline/50"></div>
<div className="absolute left-12 right-0 top-3/4 border-t border-dashed border-outline/50"></div>
<div className="absolute left-12 right-0 bottom-8 border-t border-outline"></div>
{/*  Bar 1  */}
<div className="w-12 flex flex-col items-center group relative z-10">
<div className="w-8 bg-gradient-to-t from-tertiary to-primary rounded-t-sm h-[60%] transition-all duration-300 opacity-80 group-hover:opacity-100 group-hover:neon-glow"></div>
<span className="font-label-caps text-[10px] text-secondary mt-3 absolute -bottom-6">Mon</span>
</div>
{/*  Bar 2  */}
<div className="w-12 flex flex-col items-center group relative z-10">
<div className="w-8 bg-gradient-to-t from-tertiary to-primary rounded-t-sm h-[40%] transition-all duration-300 opacity-80 group-hover:opacity-100 group-hover:neon-glow"></div>
<span className="font-label-caps text-[10px] text-secondary mt-3 absolute -bottom-6">Tue</span>
</div>
{/*  Bar 3  */}
<div className="w-12 flex flex-col items-center group relative z-10">
<div className="w-8 bg-gradient-to-t from-tertiary to-primary rounded-t-sm h-[85%] transition-all duration-300 opacity-80 group-hover:opacity-100 group-hover:neon-glow"></div>
<span className="font-label-caps text-[10px] text-secondary mt-3 absolute -bottom-6">Wed</span>
</div>
{/*  Bar 4  */}
<div className="w-12 flex flex-col items-center group relative z-10">
<div className="w-8 bg-gradient-to-t from-tertiary to-primary rounded-t-sm h-[55%] transition-all duration-300 opacity-80 group-hover:opacity-100 group-hover:neon-glow"></div>
<span className="font-label-caps text-[10px] text-secondary mt-3 absolute -bottom-6">Thu</span>
</div>
{/*  Bar 5  */}
<div className="w-12 flex flex-col items-center group relative z-10">
<div className="w-8 bg-gradient-to-t from-tertiary to-primary rounded-t-sm h-[70%] transition-all duration-300 opacity-80 group-hover:opacity-100 group-hover:neon-glow"></div>
<span className="font-label-caps text-[10px] text-secondary mt-3 absolute -bottom-6">Fri</span>
</div>
{/*  Bar 6  */}
<div className="w-12 flex flex-col items-center group relative z-10">
<div className="w-8 bg-gradient-to-t from-tertiary to-primary rounded-t-sm h-[95%] transition-all duration-300 opacity-80 group-hover:opacity-100 group-hover:neon-glow"></div>
<span className="font-label-caps text-[10px] text-secondary mt-3 absolute -bottom-6">Sat</span>
</div>
{/*  Bar 7  */}
<div className="w-12 flex flex-col items-center group relative z-10">
<div className="w-8 bg-primary rounded-t-sm h-[45%] transition-all duration-300 neon-glow"></div>
<span className="font-label-caps text-[10px] text-primary font-bold mt-3 absolute -bottom-6 neon-text-glow">Sun</span>
</div>
</div>
</div>
<div className="mt-4 pt-4 border-t border-outline text-right">
<span className="font-body-sm text-body-sm text-secondary">Daily Average: <strong className="font-data-mono text-on-surface">₹4.63 L</strong></span>
</div>
</div>
{/*  Recent Activity  */}
<div className="lg:col-span-4 bg-card-dark rounded-lg card-border p-6 flex flex-col">
<div className="flex justify-between items-center mb-6 pb-4 border-b border-outline">
<h3 className="font-title-md text-title-md text-on-surface">Recent Activity</h3>
<button className="text-primary hover:text-white transition-colors">
<span className="material-symbols-outlined text-sm">open_in_new</span>
</button>
</div>
<div className="flex-1 overflow-hidden relative">
{/*  Connecting Line  */}
<div className="absolute left-2.5 top-2 bottom-4 w-px bg-outline"></div>
<ul className="space-y-6 relative z-10">
<li className="flex items-start gap-4">
<div className="w-5 h-5 rounded-full border-2 border-primary bg-background flex-shrink-0 mt-0.5 relative z-10 neon-glow"></div>
<div>
<p className="font-body-md text-body-md text-on-surface mb-1">Invoice <span className="font-data-mono text-primary">#INV-2023-089</span> generated</p>
<p className="font-body-sm text-body-sm text-secondary">Customer: R. Lakshmi • ₹1.2 L</p>
<span className="font-label-caps text-[10px] text-secondary mt-1 block">10 MINS AGO</span>
</div>
</li>
<li className="flex items-start gap-4">
<div className="w-5 h-5 rounded-full border-2 border-tertiary bg-background flex-shrink-0 mt-0.5 relative z-10"></div>
<div>
<p className="font-body-md text-body-md text-on-surface mb-1">Purchase order received</p>
<p className="font-body-sm text-body-sm text-secondary">Supplier: Gold Traders Ltd • ₹4.5 L</p>
<span className="font-label-caps text-[10px] text-secondary mt-1 block">45 MINS AGO</span>
</div>
</li>
<li className="flex items-start gap-4">
<div className="w-5 h-5 rounded-full border-2 border-outline bg-background flex-shrink-0 mt-0.5 relative z-10"></div>
<div>
<p className="font-body-md text-body-md text-on-surface mb-1">Stock adjustment</p>
<p className="font-body-sm text-body-sm text-secondary">SKU: RNG-24K-002 • -1 Item</p>
<span className="font-label-caps text-[10px] text-secondary mt-1 block">2 HOURS AGO</span>
</div>
</li>
<li className="flex items-start gap-4">
<div className="w-5 h-5 rounded-full border-2 border-outline bg-background flex-shrink-0 mt-0.5 relative z-10"></div>
<div>
<p className="font-body-md text-body-md text-on-surface mb-1">Payment received</p>
<p className="font-body-sm text-body-sm text-secondary">Customer: V. Kumar • ₹45,000</p>
<span className="font-label-caps text-[10px] text-secondary mt-1 block">4 HOURS AGO</span>
</div>
</li>
</ul>
</div>
<button className="w-full mt-4 py-2 border border-outline rounded text-secondary font-label-caps text-label-caps hover:bg-surface-variant hover:text-white transition-colors">
                        VIEW ALL ACTIVITY
                    </button>
</div>
</div>
{/*  Bottom Section: Low Stock Table  */}
<div className="bg-card-dark rounded-lg card-border mb-section-gap">
<div className="px-6 py-5 border-b border-outline flex justify-between items-center bg-surface-variant/50">
<h3 className="font-title-md text-title-md text-on-surface flex items-center gap-2">
<span className="material-symbols-outlined error-text">warning</span>
                        Low Stock Alerts
                    </h3>
<button className="font-label-caps text-label-caps text-primary hover:text-white transition-colors neon-text-glow">MANAGE INVENTORY</button>
</div>
<div className="overflow-x-auto">
<table className="w-full text-left border-collapse">
<thead>
<tr className="bg-surface-variant border-b border-outline">
<th className="py-3 px-6 font-label-caps text-label-caps text-secondary font-semibold">SKU</th>
<th className="py-3 px-6 font-label-caps text-label-caps text-secondary font-semibold">PRODUCT</th>
<th className="py-3 px-6 font-label-caps text-label-caps text-secondary font-semibold">PURITY</th>
<th className="py-3 px-6 font-label-caps text-label-caps text-secondary font-semibold text-right">ON HAND</th>
<th className="py-3 px-6 font-label-caps text-label-caps text-secondary font-semibold text-right">REORDER LVL</th>
<th className="py-3 px-6 font-label-caps text-label-caps text-secondary font-semibold text-center">STATUS</th>
<th className="py-3 px-6 font-label-caps text-label-caps text-secondary font-semibold text-right">ACTION</th>
</tr>
</thead>
<tbody className="font-body-sm text-body-sm">
<tr className="border-b border-outline hover:bg-surface-variant/50 transition-colors h-[56px]">
<td className="py-3 px-6 font-data-mono text-on-surface">NK-G-045</td>
<td className="py-3 px-6 text-on-surface">Temple Design Necklace</td>
<td className="py-3 px-6 text-secondary">22K Gold</td>
<td className="py-3 px-6 font-data-mono text-right error-text font-medium">1</td>
<td className="py-3 px-6 font-data-mono text-right text-secondary">3</td>
<td className="py-3 px-6 text-center">
<span className="inline-block px-2 py-1 bg-error/20 error-text text-[10px] font-bold rounded uppercase tracking-wider border border-error/50">Critical</span>
</td>
<td className="py-3 px-6 text-right">
<button className="text-secondary hover:text-primary transition-colors font-label-caps">VIEW</button>
</td>
</tr>
<tr className="border-b border-outline hover:bg-surface-variant/50 transition-colors h-[56px]">
<td className="py-3 px-6 font-data-mono text-on-surface">BN-S-112</td>
<td className="py-3 px-6 text-on-surface">Bridal Silver Anklet Set</td>
<td className="py-3 px-6 text-secondary">Silver</td>
<td className="py-3 px-6 font-data-mono text-right error-text font-medium">2</td>
<td className="py-3 px-6 font-data-mono text-right text-secondary">5</td>
<td className="py-3 px-6 text-center">
<span className="inline-block px-2 py-1 bg-error/20 error-text text-[10px] font-bold rounded uppercase tracking-wider border border-error/50">Critical</span>
</td>
<td className="py-3 px-6 text-right">
<button className="text-secondary hover:text-primary transition-colors font-label-caps">VIEW</button>
</td>
</tr>
<tr className="border-b border-outline hover:bg-surface-variant/50 transition-colors h-[56px]">
<td className="py-3 px-6 font-data-mono text-on-surface">RG-G-088</td>
<td className="py-3 px-6 text-on-surface">Men's Solitaire Band</td>
<td className="py-3 px-6 text-secondary">18K Gold</td>
<td className="py-3 px-6 font-data-mono text-right text-primary font-medium">4</td>
<td className="py-3 px-6 font-data-mono text-right text-secondary">5</td>
<td className="py-3 px-6 text-center">
<span className="inline-block px-2 py-1 bg-primary/20 text-primary text-[10px] font-bold rounded uppercase tracking-wider border border-primary/50">Low</span>
</td>
<td className="py-3 px-6 text-right">
<button className="text-secondary hover:text-primary transition-colors font-label-caps">VIEW</button>
</td>
</tr>
</tbody>
</table>
</div>
</div>
{/*  Summary Row  */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-section-gap">
{/*  Summary 1  */}
<div className="bg-card-dark rounded-lg card-border p-5 relative overflow-hidden flex justify-between items-center">
<div className="absolute left-0 top-0 bottom-0 w-[2px] bg-secondary-container"></div>
<div>
<span className="font-label-caps text-label-caps text-secondary block mb-1">PURCHASES TODAY</span>
<div className="font-title-md text-title-md text-on-surface font-bold">₹3.8 L</div>
</div>
<span className="material-symbols-outlined text-secondary opacity-50 text-2xl">shopping_cart</span>
</div>
{/*  Summary 2  */}
<div className="bg-card-dark rounded-lg card-border p-5 relative overflow-hidden flex justify-between items-center">
<div className="absolute left-0 top-0 bottom-0 w-[2px] bg-secondary-container"></div>
<div>
<span className="font-label-caps text-label-caps text-secondary block mb-1">SUPPLIER PAYABLES</span>
<div className="font-title-md text-title-md text-on-surface font-bold">₹5.4 L</div>
</div>
<span className="material-symbols-outlined text-secondary opacity-50 text-2xl">account_balance</span>
</div>
{/*  Summary 3  */}
<div className="bg-card-dark rounded-lg card-border p-5 relative overflow-hidden flex justify-between items-center">
<div className="absolute left-0 top-0 bottom-0 w-[2px] bg-secondary-container"></div>
<div>
<span className="font-label-caps text-label-caps text-secondary block mb-1">CUSTOMER RECEIVABLES</span>
<div className="font-title-md text-title-md text-on-surface font-bold">₹9.7 L</div>
</div>
<span className="material-symbols-outlined text-secondary opacity-50 text-2xl">payments</span>
</div>
</div>
{/*  Quick Actions  */}
<div className="bg-surface-variant/30 rounded-lg p-6 border border-outline border-dashed">
<h3 className="font-label-caps text-label-caps text-secondary mb-4">QUICK ACTIONS</h3>
<div className="flex flex-wrap gap-3">
<button className="bg-primary text-white font-label-caps text-label-caps px-4 py-2 rounded shadow-sm hover:bg-primary/80 transition-colors flex items-center neon-glow">
<span className="material-symbols-outlined text-[16px] mr-2">add</span> New Sale
                    </button>
<button className="bg-surface border border-outline text-on-surface font-label-caps text-label-caps px-4 py-2 rounded hover:border-primary hover:text-primary transition-colors flex items-center">
<span className="material-symbols-outlined text-[16px] mr-2">inventory</span> Add Product
                    </button>
<button className="bg-surface border border-outline text-on-surface font-label-caps text-label-caps px-4 py-2 rounded hover:border-primary hover:text-primary transition-colors flex items-center">
<span className="material-symbols-outlined text-[16px] mr-2">person_add</span> Add Customer
                    </button>
<button className="bg-surface border border-outline text-on-surface font-label-caps text-label-caps px-4 py-2 rounded hover:border-primary hover:text-primary transition-colors flex items-center">
<span className="material-symbols-outlined text-[16px] mr-2">local_shipping</span> Add Supplier
                    </button>
<button className="bg-surface border border-outline text-on-surface font-label-caps text-label-caps px-4 py-2 rounded hover:border-primary hover:text-primary transition-colors flex items-center">
<span className="material-symbols-outlined text-[16px] mr-2">price_change</span> Update Metal Rate
                    </button>
<button className="bg-surface border border-outline text-on-surface font-label-caps text-label-caps px-4 py-2 rounded hover:border-primary hover:text-primary transition-colors flex items-center">
<span className="material-symbols-outlined text-[16px] mr-2">upload_file</span> Upload Document
                    </button>
<button className="bg-surface border border-outline text-on-surface font-label-caps text-label-caps px-4 py-2 rounded hover:border-primary hover:text-primary transition-colors flex items-center">
<span className="material-symbols-outlined text-[16px] mr-2">bar_chart</span> View Reports
                    </button>
</div>
</div>
</main>
  );
}
