import Image from "next/image";

export default function Header() {
  return (
    <header className="docked full-width top-0 h-20 bg-surface/90 backdrop-blur-md flex justify-between items-center px-margin-desktop w-full border-b border-outline z-40 sticky top-0">
      <div className="flex items-center gap-8">
        <span className="font-label-caps text-label-caps text-secondary">TODAY'S RATE</span>
        <nav className="flex gap-6">
          <a className="text-primary font-bold border-b-2 border-primary pb-1 font-label-caps text-label-caps neon-text-glow" href="#">Gold 24K</a>
          <a className="text-secondary font-medium font-label-caps text-label-caps hover:text-primary transition-colors" href="#">22K</a>
          <a className="text-secondary font-medium font-label-caps text-label-caps hover:text-primary transition-colors" href="#">18K</a>
          <a className="text-secondary font-medium font-label-caps text-label-caps hover:text-primary transition-colors" href="#">Silver</a>
        </nav>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-secondary hover:text-primary transition-colors scale-95 active:scale-90 transition-transform">
          <span className="material-symbols-outlined">search</span>
        </button>
        <button className="text-secondary hover:text-primary transition-colors scale-95 active:scale-90 transition-transform mr-4">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <button className="bg-primary text-white font-label-caps text-label-caps px-4 py-2 rounded-DEFAULT hover:bg-primary/90 transition-colors neon-glow">
          + New Sale
        </button>
        <div className="w-10 h-10 rounded-full bg-outline overflow-hidden ml-2 cursor-pointer border border-outline relative">
          <Image 
            alt="Admin Avatar" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHSzio_awX_Sc4W3xHfe3FZqB_8oKwg24Skfgbf4WDmBxi0lQ7hHXrOrWv1rpJFSRqUSovOSHXVA4yQHDaQ1BOLhAeCUR37j83abc1EvIRHNE97fH55I2D9Vz5L3bzVFl_IwcGI8Z7jySp3DKLy9fMvfZtM5Y6m99mktsye_O1i9R760Xgee1c1-6NNTV1CAfDx1OoJIIYjpUtmpp4HXFv0t5E7KvNl3QeNLUwhQl7Yw_KP8850gk" 
            fill
          />
        </div>
      </div>
    </header>
  );
}
