import Link from 'next/link';

export default function Sidebar() {
  return (
    <nav className="fixed left-0 top-0 h-full w-[280px] bg-surface flex flex-col py-base z-50 border-r border-outline">
      <div className="px-6 py-6 mb-4">
        <h1 className="font-headline-lg text-headline-lg text-white tracking-tight">Aishwariyam Thanga Maligai</h1>
        <p className="font-label-caps text-label-caps text-primary mt-2 neon-text-glow">JEWELLERY MANAGEMENT</p>
      </div>
      <div className="flex-1 overflow-y-auto">
        <ul className="space-y-1 px-2">
          <li>
            <Link className="border-l-4 border-primary bg-primary/10 text-primary font-bold flex items-center px-4 py-3 rounded-r-lg transition-colors transition-all duration-200 ease-in-out" href="/">
              <span className="material-symbols-outlined mr-4 neon-text-glow" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
              <span className="font-label-caps text-label-caps">Dashboard</span>
            </Link>
          </li>
          <li>
            <Link className="text-secondary flex items-center px-4 py-3 rounded-lg transition-colors hover:text-white hover:bg-surface-variant transition-all duration-200 ease-in-out" href="/inventory">
              <span className="material-symbols-outlined mr-4">inventory_2</span>
              <span className="font-label-caps text-label-caps">Stock & Inventory</span>
            </Link>
          </li>
          <li>
            <Link className="text-secondary flex items-center px-4 py-3 rounded-lg transition-colors hover:text-white hover:bg-surface-variant transition-all duration-200 ease-in-out" href="/sales">
              <span className="material-symbols-outlined mr-4">point_of_sale</span>
              <span className="font-label-caps text-label-caps">Sales & Billing</span>
            </Link>
          </li>
          <li>
            <Link className="text-secondary flex items-center px-4 py-3 rounded-lg transition-colors hover:text-white hover:bg-surface-variant transition-all duration-200 ease-in-out" href="/crm">
              <span className="material-symbols-outlined mr-4">group</span>
              <span className="font-label-caps text-label-caps">Customers</span>
            </Link>
          </li>
          <li>
            <Link className="text-secondary flex items-center px-4 py-3 rounded-lg transition-colors hover:text-white hover:bg-surface-variant transition-all duration-200 ease-in-out" href="/executive">
              <span className="material-symbols-outlined mr-4">analytics</span>
              <span className="font-label-caps text-label-caps">Executive Dashboard</span>
            </Link>
          </li>
        </ul>
      </div>
      <div className="mt-auto px-4 py-4 border-t border-outline">
        <a className="text-secondary flex items-center px-4 py-3 transition-colors hover:text-white hover:bg-surface-variant transition-all duration-200 ease-in-out rounded-lg" href="#">
          <span className="material-symbols-outlined mr-4">account_circle</span>
          <span className="font-label-caps text-label-caps">Admin Profile</span>
        </a>
      </div>
    </nav>
  );
}
