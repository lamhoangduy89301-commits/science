export default function InfoPanel({ body, onClose }) {
  if (!body) return null

  const isMoon = Boolean(body.parentName)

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
          <h2 className="text-2xl font-bold text-cyan-400 mb-1">{body.name}</h2>
          <p className="text-sm text-gray-400">
            {isMoon ? `Vệ tinh của ${body.parentName}` : 'Solar System'}
          </p>
        </div>

        <div className="border-t border-slate-700 pt-4 space-y-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500 font-semibold">
              Loại thiên thể
            </p>
            <p className="text-lg text-cyan-300 font-semibold">{body.type}</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500 font-semibold">
              {isMoon ? `Khoảng cách tới ${body.parentName}` : 'Khoảng cách tới Mặt Trời'}
            </p>
            <p className="text-lg text-cyan-300 font-semibold">
              {body.distance.toFixed(1)} {isMoon ? 'đơn vị mô phỏng' : 'AU'}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500 font-semibold">Bán kính</p>
            <p className="text-lg text-cyan-300 font-semibold">
              {body.size.toFixed(2)} x bán kính Trái Đất
            </p>
          </div>
        </div>

        {body.funFact && (
          <div className="border-l-4 border-yellow-400 bg-yellow-400/10 rounded-r-lg p-3">
            <p className="text-xs uppercase tracking-widest text-yellow-400 font-semibold mb-1 flex items-center gap-1">
              <span>💡</span> Sự thật thú vị
            </p>
            <p className="text-sm text-gray-200 leading-relaxed italic">{body.funFact}</p>
          </div>
        )}

        <div className="text-xs text-gray-500 pt-2 border-t border-slate-700">
          Nhấp vào hành tinh hoặc mặt trăng khác để tìm hiểu thêm
        </div>
      </div>
    </div>
  )
}
