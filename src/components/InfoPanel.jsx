export default function InfoPanel({ planet, onClose }) {
  if (!planet) return null

  return (
    <div className="fixed top-6 right-6 bg-gradient-to-br from-slate-900 to-slate-800 border border-cyan-500 rounded-lg shadow-2xl p-6 max-w-xs z-50 animate-fade-in">
      <button
        onClick={onClose}
        className="absolute top-3 right-3 text-gray-400 hover:text-cyan-400 transition-colors text-lg leading-none"
        aria-label="Đóng"
      >
        ✕
      </button>

      <div className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-cyan-400 mb-1">{planet.name}</h2>
          <p className="text-sm text-gray-400">Solar System</p>
        </div>

        <div className="border-t border-slate-700 pt-4 space-y-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500 font-semibold">Loại hành tinh</p>
            <p className="text-lg text-cyan-300 font-semibold">{planet.type}</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500 font-semibold">Khoảng cách tới Mặt Trời</p>
            <p className="text-lg text-cyan-300 font-semibold">{planet.distance.toFixed(1)} AU</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500 font-semibold">Bán kính</p>
            <p className="text-lg text-cyan-300 font-semibold">{planet.size.toFixed(2)} x Earth</p>
          </div>
        </div>

        <div className="text-xs text-gray-500 pt-2 border-t border-slate-700">
          Nhấp vào hành tinh khác để tìm hiểu thêm
        </div>
      </div>
    </div>
  )
}
