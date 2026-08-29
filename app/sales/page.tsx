export default function SalesBilling() {
  return (
    <main className="flex-1 px-margin-desktop py-8 bg-background max-w-[1440px] mx-auto w-full min-h-[calc(100vh-5rem)]">
<div className="flex justify-between items-end mb-8">
<div>
<h2 className="font-headline-lg text-headline-lg text-on-surface">New Invoice</h2>
<p className="font-data-mono text-body-sm text-secondary mt-1">INV-2023-4091 • 24 Oct, 10:42 AM</p>
</div>
<button className="px-4 py-2 border border-primary text-primary font-label-caps text-label-caps rounded-DEFAULT hover:bg-primary/10 hover:shadow-[0_0_15px_rgba(255,45,120,0.4)] transition-all">
                SUSPEND SALE
            </button>
</div>
<div className="grid grid-cols-12 gap-gutter items-start">
{/*  Left Column: Primary Billing Actions (8 Cols)  */}
<div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
{/*  Customer Selection  */}
<section className="bg-surface border border-outline-variant rounded-lg p-6 shadow-hover-card transition-all">
<div className="flex justify-between items-center mb-4 border-b border-surface-container-high pb-3">
<h3 className="font-title-md text-title-md text-on-surface">Customer Details</h3>
<button className="text-primary font-label-caps text-label-caps flex items-center gap-1 hover:drop-shadow-[0_0_8px_rgba(255,45,120,0.8)] transition-all">
<span className="material-symbols-outlined text-sm">add</span> ADD NEW
                        </button>
</div>
<div className="relative">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
<input className="w-full pl-10 pr-4 py-3 bg-surface-container border border-outline-variant rounded-DEFAULT focus:border-primary focus:ring-1 focus:ring-primary focus:shadow-[0_0_10px_rgba(255,45,120,0.3)] font-body-md text-on-surface outline-none transition-all placeholder:text-secondary" placeholder="Search by Phone Number or Name..." type="text"/>
</div>
</section>
{/*  Item Entry  */}
<section className="bg-surface border border-outline-variant rounded-lg p-6 shadow-hover-card transition-all">
<div className="relative">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">barcode_scanner</span>
<input className="w-full pl-10 pr-24 py-4 bg-surface-container border border-outline-variant rounded-DEFAULT focus:border-primary focus:ring-1 focus:ring-primary focus:shadow-[0_0_10px_rgba(255,45,120,0.3)] font-data-mono text-on-surface outline-none transition-all placeholder:text-secondary" placeholder="Scan Barcode or Enter Item ID..." type="text"/>
<button className="absolute right-2 top-1/2 -translate-y-1/2 bg-surface-container-high text-on-surface px-4 py-2 rounded font-label-caps text-label-caps hover:bg-primary/20 hover:text-primary transition-colors border border-outline-variant hover:border-primary">
                            ENTER
                        </button>
</div>
</section>
{/*  Bill Calculation Table  */}
<section className="bg-surface border border-outline-variant rounded-lg shadow-hover-card transition-all overflow-hidden">
<div className="overflow-x-auto">
<table className="w-full text-left border-collapse">
<thead>
<tr className="bg-surface-container-low border-b border-outline-variant font-label-caps text-label-caps text-on-surface-variant">
<th className="p-4 font-semibold">ITEM DESCRIPTION</th>
<th className="p-4 font-semibold text-right">WT (G)</th>
<th className="p-4 font-semibold text-right">RATE</th>
<th className="p-4 font-semibold text-right">WAST. (%)</th>
<th className="p-4 font-semibold text-right">MC (₹)</th>
<th className="p-4 font-semibold text-right">TOTAL</th>
<th className="p-4 w-12 text-center"></th>
</tr>
</thead>
<tbody className="font-data-mono text-data-mono text-on-surface">
{/*  Row 1  */}
<tr className="border-b border-surface-container-high hover:bg-surface-container/50 transition-colors group">
<td className="p-4">
<div className="font-medium text-on-surface">Antique Gold Necklace 22K</div>
<div className="font-data-mono text-body-sm text-secondary mt-0.5">ID: NK-AG-0921</div>
</td>
<td className="p-4 text-right">45.500</td>
<td className="p-4 text-right">6,240</td>
<td className="p-4 text-right">12.5%</td>
<td className="p-4 text-right">8,500</td>
<td className="p-4 text-right font-semibold text-primary drop-shadow-[0_0_5px_rgba(255,45,120,0.5)]">₹328,000</td>
<td className="p-4 text-center">
<button className="text-outline-variant hover:text-primary hover:drop-shadow-[0_0_8px_rgba(255,45,120,0.8)] transition-all opacity-0 group-hover:opacity-100">
<span className="material-symbols-outlined text-xl">delete</span>
</button>
</td>
</tr>
{/*  Row 2  */}
<tr className="border-b border-surface-container-high hover:bg-surface-container/50 transition-colors group">
<td className="p-4">
<div className="font-medium text-on-surface">Gold Bangle Set (2pc)</div>
<div className="font-data-mono text-body-sm text-secondary mt-0.5">ID: BG-22-1104</div>
</td>
<td className="p-4 text-right">24.200</td>
<td className="p-4 text-right">6,240</td>
<td className="p-4 text-right">9.0%</td>
<td className="p-4 text-right">3,200</td>
<td className="p-4 text-right font-semibold text-primary drop-shadow-[0_0_5px_rgba(255,45,120,0.5)]">₹167,800</td>
<td className="p-4 text-center">
<button className="text-outline-variant hover:text-primary hover:drop-shadow-[0_0_8px_rgba(255,45,120,0.8)] transition-all opacity-0 group-hover:opacity-100">
<span className="material-symbols-outlined text-xl">delete</span>
</button>
</td>
</tr>
</tbody>
</table>
</div>
{/*  Empty State / Add more row  */}
<div className="p-3 text-center border-t border-outline-variant border-dashed m-4 rounded bg-surface-container text-secondary hover:text-primary hover:border-primary hover:bg-primary/5 transition-all cursor-pointer font-label-caps text-label-caps flex items-center justify-center gap-2">
<span className="material-symbols-outlined text-sm">add_circle</span> ADD ANOTHER ITEM
                    </div>
</section>
{/*  Payment Methods  */}
<section className="bg-surface border border-outline-variant rounded-lg p-6 shadow-hover-card transition-all">
<h3 className="font-title-md text-title-md text-on-surface mb-4 border-b border-surface-container-high pb-3">Payment Tender</h3>
<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
<label className="cursor-pointer">
<input defaultChecked className="peer sr-only" name="payment" type="radio"/>
<div className="border border-outline-variant rounded p-4 text-center hover:border-primary hover:shadow-[0_0_10px_rgba(255,45,120,0.2)] peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:shadow-[0_0_15px_rgba(255,45,120,0.3)] transition-all">
<span className="material-symbols-outlined text-primary mb-2 block drop-shadow-[0_0_5px_rgba(255,45,120,0.8)]">payments</span>
<span className="font-label-caps text-label-caps text-on-surface">CASH</span>
</div>
</label>
<label className="cursor-pointer">
<input className="peer sr-only" name="payment" type="radio"/>
<div className="border border-outline-variant rounded p-4 text-center hover:border-primary hover:shadow-[0_0_10px_rgba(255,45,120,0.2)] peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:shadow-[0_0_15px_rgba(255,45,120,0.3)] transition-all">
<span className="material-symbols-outlined text-outline mb-2 block peer-checked:text-primary peer-checked:drop-shadow-[0_0_5px_rgba(255,45,120,0.8)]">credit_card</span>
<span className="font-label-caps text-label-caps text-on-surface">CARD</span>
</div>
</label>
<label className="cursor-pointer">
<input className="peer sr-only" name="payment" type="radio"/>
<div className="border border-outline-variant rounded p-4 text-center hover:border-primary hover:shadow-[0_0_10px_rgba(255,45,120,0.2)] peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:shadow-[0_0_15px_rgba(255,45,120,0.3)] transition-all">
<span className="material-symbols-outlined text-outline mb-2 block peer-checked:text-primary peer-checked:drop-shadow-[0_0_5px_rgba(255,45,120,0.8)]">qr_code_scanner</span>
<span className="font-label-caps text-label-caps text-on-surface">UPI</span>
</div>
</label>
<label className="cursor-pointer">
<input className="peer sr-only" name="payment" type="radio"/>
<div className="border border-outline-variant rounded p-4 text-center hover:border-primary hover:shadow-[0_0_10px_rgba(255,45,120,0.2)] peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:shadow-[0_0_15px_rgba(255,45,120,0.3)] transition-all">
<span className="material-symbols-outlined text-outline mb-2 block peer-checked:text-primary peer-checked:drop-shadow-[0_0_5px_rgba(255,45,120,0.8)]">currency_exchange</span>
<span className="font-label-caps text-label-caps text-on-surface">OLD GOLD</span>
</div>
</label>
</div>
</section>
</div>
{/*  Right Column: Summary Sidebar (4 Cols)  */}
<div className="col-span-12 lg:col-span-4">
<div className="bg-surface border border-outline-variant rounded-lg p-6 shadow-[0px_4px_24px_rgba(0,0,0,0.3)] sticky top-[88px]">
<h3 className="font-title-md text-title-md text-on-surface mb-6 border-b border-surface-container-high pb-3">Bill Summary</h3>
<div className="space-y-4 font-data-mono text-data-mono text-on-surface-variant">
<div className="flex justify-between items-center">
<span>Total Gross WT</span>
<span className="font-medium text-on-surface">69.700 g</span>
</div>
<div className="flex justify-between items-center">
<span>Total Net WT</span>
<span className="font-medium text-on-surface">69.700 g</span>
</div>
<div className="h-px w-full bg-outline-variant my-2"></div>
<div className="flex justify-between items-center">
<span>Value of Goods</span>
<span className="font-medium text-on-surface">₹484,100.00</span>
</div>
<div className="flex justify-between items-center">
<span>Total Making Charges</span>
<span className="font-medium text-on-surface">₹11,700.00</span>
</div>
<div className="flex justify-between items-center">
<span>SGST (1.5%)</span>
<span className="font-medium text-on-surface">₹7,437.00</span>
</div>
<div className="flex justify-between items-center">
<span>CGST (1.5%)</span>
<span className="font-medium text-on-surface">₹7,437.00</span>
</div>
{/*  Discount Input  */}
<div className="pt-2">
<label className="font-label-caps text-label-caps text-secondary block mb-1">DISCOUNT (₹)</label>
<input className="w-full px-3 py-2 bg-surface-container border border-outline-variant rounded focus:border-primary focus:shadow-[0_0_10px_rgba(255,45,120,0.3)] outline-none text-right font-data-mono text-on-surface transition-all" type="text" value="0.00"/>
</div>
</div>
<div className="mt-6 pt-6 border-t-2 border-outline-variant border-dashed">
<div className="flex justify-between items-end mb-1">
<span className="font-label-caps text-label-caps text-on-surface-variant">NET AMOUNT</span>
<span className="font-headline-lg text-headline-lg text-primary tracking-tight neon-text">₹510,674</span>
</div>
<p className="text-right text-xs text-secondary mb-6 font-data-mono">Rupees Five Lakh Ten Thousand Six Hundred Seventy Four Only</p>
<button className="w-full bg-primary text-on-primary font-label-caps text-label-caps py-4 rounded-DEFAULT hover:bg-primary-fixed-dim hover:shadow-[0_0_20px_rgba(255,45,120,0.6)] transition-all flex items-center justify-center gap-2">
<span className="material-symbols-outlined">receipt_long</span>
                            COMPLETE SALE &amp; PRINT
                        </button>
</div>
</div>
</div>
</div>
</main>
  );
}
