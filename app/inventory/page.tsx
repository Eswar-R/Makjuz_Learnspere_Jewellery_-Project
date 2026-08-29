export default function InventoryManagement() {
  return (
    <main className="flex-1 px-margin-desktop py-8 bg-background max-w-[1440px] mx-auto w-full">
{/*  Page Header & Action  */}
<div className="flex justify-between items-end mb-section-gap">
<div>
<h1 className="font-headline-lg text-headline-lg text-on-surface mb-2">Inventory Management</h1>
<p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">Manage and monitor your entire jewelry catalog. View detailed metrics, track stock levels, and update product information.</p>
</div>
<button className="flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-full hover:bg-primary-fixed-dim transition-colors shadow-[0_0_15px_rgba(255,45,120,0.4)] font-label-caps text-label-caps font-bold">
<span className="material-symbols-outlined text-[18px]">add</span>
                        ADD NEW ITEM
                    </button>
</div>
{/*  Bento Grid: Stats & Filters  */}
<div className="grid grid-cols-12 gap-gutter mb-section-gap">
{/*  Total Pieces Stat Card  */}
<div className="col-span-12 md:col-span-4 bg-surface-container border border-outline-variant rounded-2xl p-6 card-shadow flex flex-col justify-between relative overflow-hidden">
<div className="absolute -right-10 -top-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
<div className="relative z-10">
<p className="font-label-caps text-label-caps text-primary mb-4 uppercase">Total Pieces in Stock</p>
<p className="font-display-lg text-display-lg text-on-surface tracking-tight">1,240</p>
</div>
<div className="mt-6 flex items-center gap-2 text-on-surface font-body-sm text-body-sm bg-primary-container/20 px-3 py-1.5 rounded-full w-fit relative z-10 border border-primary/20">
<span className="material-symbols-outlined text-[16px] text-primary">trending_up</span>
<span>+24 items this week</span>
</div>
</div>
{/*  Category Breakdown  */}
<div className="col-span-12 md:col-span-8 bg-surface-container border border-outline-variant rounded-2xl p-6 card-shadow">
<div className="flex justify-between items-center mb-6 pb-2 border-b border-outline-variant">
<h3 className="font-label-caps text-label-caps text-primary uppercase">Stock by Category</h3>
<button className="text-on-surface-variant hover:text-primary transition-colors font-body-sm text-body-sm font-medium">View All Categories</button>
</div>
<div className="grid grid-cols-4 gap-4">
{/*  Category Item  */}
<div className="flex flex-col gap-2 p-4 rounded-xl bg-surface-container-high border border-outline-variant hover:border-primary/50 transition-colors group">
<div className="w-10 h-10 rounded-lg bg-surface-container-highest border border-outline-variant flex items-center justify-center mb-1 group-hover:border-primary/50 group-hover:shadow-[0_0_10px_rgba(255,45,120,0.2)] transition-all">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">diamond</span>
</div>
<p className="font-body-md text-body-md font-medium text-on-surface">Necklaces</p>
<p className="font-data-mono text-data-mono text-primary text-lg">450 <span className="text-sm font-normal text-on-surface-variant">pcs</span></p>
</div>
<div className="flex flex-col gap-2 p-4 rounded-xl bg-surface-container-high border border-outline-variant hover:border-primary/50 transition-colors group">
<div className="w-10 h-10 rounded-lg bg-surface-container-highest border border-outline-variant flex items-center justify-center mb-1 group-hover:border-primary/50 group-hover:shadow-[0_0_10px_rgba(255,45,120,0.2)] transition-all">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">radio_button_unchecked</span>
</div>
<p className="font-body-md text-body-md font-medium text-on-surface">Rings</p>
<p className="font-data-mono text-data-mono text-primary text-lg">380 <span className="text-sm font-normal text-on-surface-variant">pcs</span></p>
</div>
<div className="flex flex-col gap-2 p-4 rounded-xl bg-surface-container-high border border-outline-variant hover:border-primary/50 transition-colors group">
<div className="w-10 h-10 rounded-lg bg-surface-container-highest border border-outline-variant flex items-center justify-center mb-1 group-hover:border-primary/50 group-hover:shadow-[0_0_10px_rgba(255,45,120,0.2)] transition-all">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">circle</span>
</div>
<p className="font-body-md text-body-md font-medium text-on-surface">Bangles</p>
<p className="font-data-mono text-data-mono text-primary text-lg">265 <span className="text-sm font-normal text-on-surface-variant">pcs</span></p>
</div>
<div className="flex flex-col gap-2 p-4 rounded-xl bg-surface-container-high border border-outline-variant hover:border-primary/50 transition-colors group">
<div className="w-10 h-10 rounded-lg bg-surface-container-highest border border-outline-variant flex items-center justify-center mb-1 group-hover:border-primary/50 group-hover:shadow-[0_0_10px_rgba(255,45,120,0.2)] transition-all">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">link</span>
</div>
<p className="font-body-md text-body-md font-medium text-on-surface">Chains</p>
<p className="font-data-mono text-data-mono text-primary text-lg">145 <span className="text-sm font-normal text-on-surface-variant">pcs</span></p>
</div>
</div>
</div>
</div>
{/*  Detailed Data Table Section  */}
<div className="bg-surface-container border border-outline-variant rounded-2xl overflow-hidden card-shadow">
{/*  Table Toolbar / Filters  */}
<div className="p-4 border-b border-outline-variant flex justify-between items-center bg-surface-container">
<div className="flex items-center gap-4">
{/*  Metal Filter  */}
<div className="relative">
<select className="appearance-none bg-surface-container-high border border-outline-variant rounded-lg pl-4 pr-10 py-2 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-body-sm text-body-sm text-on-surface cursor-pointer">
<option value="all">All Metals</option>
<option value="gold">Gold</option>
<option value="silver">Silver</option>
<option value="platinum">Platinum</option>
</select>
<span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline text-[18px] pointer-events-none">expand_more</span>
</div>
{/*  Purity Filter  */}
<div className="relative">
<select className="appearance-none bg-surface-container-high border border-outline-variant rounded-lg pl-4 pr-10 py-2 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-body-sm text-body-sm text-on-surface cursor-pointer">
<option value="all">All Purity</option>
<option value="22k">22K</option>
<option value="18k">18K</option>
</select>
<span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline text-[18px] pointer-events-none">expand_more</span>
</div>
</div>
{/*  Table Actions  */}
<div className="flex items-center gap-2">
<button className="p-2 text-on-surface-variant hover:text-primary transition-colors border border-transparent hover:border-outline-variant hover:bg-surface-container-high rounded-lg" title="Filter options">
<span className="material-symbols-outlined text-[20px]">tune</span>
</button>
<button className="p-2 text-on-surface-variant hover:text-primary transition-colors border border-transparent hover:border-outline-variant hover:bg-surface-container-high rounded-lg" title="Export Data">
<span className="material-symbols-outlined text-[20px]">download</span>
</button>
</div>
</div>
{/*  The Table  */}
<div className="overflow-x-auto">
<table className="w-full text-left border-collapse">
<thead>
<tr className="bg-surface-container-low border-b border-outline-variant">
<th className="py-3 px-6 font-label-caps text-label-caps text-on-surface-variant uppercase w-20">ID</th>
<th className="py-3 px-6 font-label-caps text-label-caps text-on-surface-variant uppercase w-24">Item</th>
<th className="py-3 px-6 font-label-caps text-label-caps text-on-surface-variant uppercase">Category</th>
<th className="py-3 px-6 font-label-caps text-label-caps text-on-surface-variant uppercase text-center">Purity</th>
<th className="py-3 px-6 font-label-caps text-label-caps text-on-surface-variant uppercase text-right">Gross Wt.</th>
<th className="py-3 px-6 font-label-caps text-label-caps text-on-surface-variant uppercase text-right">Net Wt.</th>
<th className="py-3 px-6 font-label-caps text-label-caps text-on-surface-variant uppercase text-center w-32">Status</th>
<th className="py-3 px-4 font-label-caps text-label-caps text-on-surface-variant uppercase w-16"></th>
</tr>
</thead>
<tbody className="font-data-mono text-data-mono text-on-surface bg-surface-container">
{/*  Row 1  */}
<tr className="border-b border-outline-variant/50 hover:bg-surface-container-high transition-colors group cursor-pointer">
<td className="py-4 px-6 text-on-surface-variant text-sm group-hover:text-primary transition-colors">#NK-842</td>
<td className="py-4 px-6">
<div className="w-12 h-12 rounded-lg border border-outline-variant overflow-hidden bg-surface-container-lowest group-hover:border-primary/50 group-hover:shadow-[0_0_10px_rgba(255,45,120,0.2)] transition-all">
<img className="w-full h-full object-cover mix-blend-screen" data-alt="A high-quality macro photograph of a luxurious 22K gold necklace with intricate traditional Indian filigree work. The jewelry is presented on a clean, soft white studio background with diffused, high-key lighting that emphasizes the rich yellow tone of the gold. Minimalist and professional presentation." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXl7Ue2HsdhT_p1jXb1Yiscj8xPXsKknKO6HSq0KBsIHFUfJNijLc7mYt45Nng7ox27tD-kUr325IDkLtzt1ojsz-4meMqtiw48hDIA6QT9Yi2x2e1XkoViTENqeDcl-awpJSb9QzVEiCAfugXvYo1i9jLjJuKLorY_lhQ84MSgaMUiJtBjKbY8uWxL-u0dU3jewxJqjftOC4N2rtDx_4QMmFRT3gHchRwi0IS51qqwgPzSuSWHa0"/>
</div>
</td>
<td className="py-4 px-6 font-medium text-body-sm font-body-sm">Antique Bridal Necklace</td>
<td className="py-4 px-6 text-center text-on-surface-variant">22K Gold</td>
<td className="py-4 px-6 text-right">45.230 g</td>
<td className="py-4 px-6 text-right">43.100 g</td>
<td className="py-4 px-6 text-center">
<span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#00ff88]/10 text-[#00ff88] border border-[#00ff88]/20 shadow-[0_0_10px_rgba(0,255,136,0.2)]">In Stock</span>
</td>
<td className="py-4 px-4 text-center">
<button className="text-on-surface-variant hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
<span className="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</td>
</tr>
{/*  Row 2  */}
<tr className="border-b border-outline-variant/50 hover:bg-surface-container-high transition-colors group cursor-pointer">
<td className="py-4 px-6 text-on-surface-variant text-sm group-hover:text-primary transition-colors">#RG-105</td>
<td className="py-4 px-6">
<div className="w-12 h-12 rounded-lg border border-outline-variant overflow-hidden bg-surface-container-lowest group-hover:border-primary/50 group-hover:shadow-[0_0_10px_rgba(255,45,120,0.2)] transition-all">
<img className="w-full h-full object-cover mix-blend-screen" data-alt="A close-up studio shot of a modern 18K gold ring featuring a single small diamond. The design is sleek and minimalist. The ring rests on a pristine white surface with a soft drop shadow, illuminated by bright, cool-toned professional lighting to highlight the metal's polish." src="https://lh3.googleusercontent.com/aida-public/AB6AXuASQufebGkZpnlHJzGbEiUO4dBWlxJMiAHf-b-T2I3j16-7M3A-lc8ZRDjlY6JpeTu8BiyqZiqZHoHRZiRlZVbopGhUv_bJ6y42HFL6j20uCrbbARJbmYRKZp0mNKLiJReGGclOarsfYwuUA1fM9CPHgmdMy6hXm00Tw2dqzGKxqtMqIK8L4YCHqGR-p2BMG1kaluaPQXUSHaw7CCWl3JbhZ8XPOjkKtrhhTNDX8IzwXzozcikqKHQ"/>
</div>
</td>
<td className="py-4 px-6 font-medium text-body-sm font-body-sm">Solitaire Accent Ring</td>
<td className="py-4 px-6 text-center text-on-surface-variant">18K Gold</td>
<td className="py-4 px-6 text-right">4.500 g</td>
<td className="py-4 px-6 text-right">4.420 g</td>
<td className="py-4 px-6 text-center">
<span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#00ff88]/10 text-[#00ff88] border border-[#00ff88]/20 shadow-[0_0_10px_rgba(0,255,136,0.2)]">In Stock</span>
</td>
<td className="py-4 px-4 text-center">
<button className="text-on-surface-variant hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
<span className="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</td>
</tr>
{/*  Row 3 (Low Stock)  */}
<tr className="border-b border-outline-variant/50 hover:bg-surface-container-high transition-colors group cursor-pointer bg-primary-container/5 border-l-2 border-l-[#ffb300]">
<td className="py-4 px-6 text-on-surface-variant text-sm group-hover:text-primary transition-colors">#BG-322</td>
<td className="py-4 px-6">
<div className="w-12 h-12 rounded-lg border border-[#ffb300]/50 overflow-hidden bg-surface-container-lowest group-hover:shadow-[0_0_10px_rgba(255,179,0,0.2)] transition-all">
<img className="w-full h-full object-cover mix-blend-screen" data-alt="A professional product image of a pair of heavy 22K gold bangles with detailed geometric carving. The bangles are stacked slightly askew on a flat white background. The lighting is balanced, creating a high-end luxury feel while clearly showing the texture of the metal." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGcDDYAi2ghB431Owj92MUZn3ZDIkQMUGmOR2_IUAvWzqZCH2ydWOcb364x2rp09X7NsfmVO5ZPDDWHqpqEZjixjwDn9jSI7uuUCE_HP-o7bOwbA_rXLnQ9ceFV1B0KxM7lfRhiLQklEr8nzwD7tawuX1gGSHmVGHJBzy8p4ZjhvoLfCsIUkkv8PvgglYDBYkQi2g4NZEgFQfHjj7Xf_iaVv7Fbb5_y3RW_1w7yXJmawyj9A32Tlk"/>
</div>
</td>
<td className="py-4 px-6 font-medium text-body-sm font-body-sm">Kundan Carved Bangle</td>
<td className="py-4 px-6 text-center text-on-surface-variant">22K Gold</td>
<td className="py-4 px-6 text-right">24.850 g</td>
<td className="py-4 px-6 text-right">24.850 g</td>
<td className="py-4 px-6 text-center">
<span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#ffb300]/10 text-[#ffb300] border border-[#ffb300]/20 shadow-[0_0_10px_rgba(255,179,0,0.2)]">Low Stock</span>
</td>
<td className="py-4 px-4 text-center">
<button className="text-on-surface-variant hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
<span className="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</td>
</tr>
{/*  Row 4  */}
<tr className="hover:bg-surface-container-high transition-colors group cursor-pointer">
<td className="py-4 px-6 text-on-surface-variant text-sm group-hover:text-primary transition-colors">#CH-991</td>
<td className="py-4 px-6">
<div className="w-12 h-12 rounded-lg border border-outline-variant overflow-hidden bg-surface-container-lowest group-hover:border-primary/50 group-hover:shadow-[0_0_10px_rgba(255,45,120,0.2)] transition-all">
<img className="w-full h-full object-cover mix-blend-screen" data-alt="A detailed studio photograph of a delicate 18K white gold chain laid out in an elegant curve on a pure white surface. The lighting is crisp and modern, highlighting the links of the chain against the minimalist background. Professional jewelry photography style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmNpZOpeJAA1nMLfE5tZ60-qoBFpK3AyxQ1x6_Z3oG9S6nhmNKJJR1qR6NmLC5JYZUCaEcOvNfoE63eQhBTG-aT-ErNzxh5ce2pHAHUFLHIc6i2IQx7jJiQdemLD3toduJ72VMNUigsfgxMYsijJ2VirQr208nQFqN0dEyp_ke6nboB7bA5mTXW94sQ4p-9y46Hq8hy2-Qe0WzaQBJh79_Ulf1V3YAKDls30U2yZ8UeaWZgOR5AgQ"/>
</div>
</td>
<td className="py-4 px-6 font-medium text-body-sm font-body-sm">Platinum Trace Chain</td>
<td className="py-4 px-6 text-center text-on-surface-variant">Platinum</td>
<td className="py-4 px-6 text-right">12.100 g</td>
<td className="py-4 px-6 text-right">12.100 g</td>
<td className="py-4 px-6 text-center">
<span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#00ff88]/10 text-[#00ff88] border border-[#00ff88]/20 shadow-[0_0_10px_rgba(0,255,136,0.2)]">In Stock</span>
</td>
<td className="py-4 px-4 text-center">
<button className="text-on-surface-variant hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
<span className="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</td>
</tr>
</tbody>
</table>
</div>
{/*  Pagination Footer  */}
<div className="px-6 py-4 border-t border-outline-variant bg-surface-container flex justify-between items-center text-body-sm font-body-sm text-on-surface-variant">
<span>Showing 1 to 4 of 1,240 items</span>
<div className="flex items-center gap-2">
<button className="p-1 rounded-lg hover:bg-surface-container-high transition-colors disabled:opacity-50" disabled={true}>
<span className="material-symbols-outlined text-[20px]">chevron_left</span>
</button>
<span className="px-3 py-1 rounded-lg bg-primary/20 text-primary font-medium border border-primary/30">1</span>
<span className="px-3 py-1 rounded-lg hover:bg-surface-container-high cursor-pointer transition-colors">2</span>
<span className="px-3 py-1 rounded-lg hover:bg-surface-container-high cursor-pointer transition-colors">3</span>
<span className="px-2">...</span>
<span className="px-3 py-1 rounded-lg hover:bg-surface-container-high cursor-pointer transition-colors">310</span>
<button className="p-1 rounded-lg hover:bg-surface-container-high transition-colors text-on-surface">
<span className="material-symbols-outlined text-[20px]">chevron_right</span>
</button>
</div>
</div>
</div>
</main>
  );
}
