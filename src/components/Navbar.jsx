import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()

  const isActive = (path) => location.pathname === path

  return (
    <header className="sticky top-0 z-50 w-full shadow-md">
      {/* 상단 바 */}
      <div className="bg-primary text-white">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-14">
          <Link to="/" className="text-2xl font-bold tracking-tight hover:opacity-90 transition-opacity">
            🐾 포옹
          </Link>
          <div className="flex items-center gap-3">
            <Link
              to="/mypage"
              className="text-sm font-medium hover:opacity-80 transition-opacity"
            >
              마이페이지
            </Link>
            <button className="bg-white text-primary text-sm font-semibold px-4 py-1.5 rounded-full hover:bg-primary-pale transition-colors">
              로그인
            </button>
          </div>
        </div>
      </div>

      {/* 하단 바 */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 flex items-center gap-1 h-11">
          <NavItem to="/" label="장례 절차 안내" active={isActive('/')} />
          <NavItem to="/quote" label="장례식장 알아보기" active={isActive('/quote') || isActive('/results')} />
          <NavItem to="/progress" label="진행 현황" active={isActive('/progress')} />
          <div className="ml-auto">
            <button
              onClick={() => navigate('/quote')}
              className="bg-primary text-white text-xs font-semibold px-4 py-1.5 rounded-full hover:bg-primary/90 transition-colors"
            >
              견적 바로 받기 →
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

function NavItem({ to, label, active }) {
  return (
    <Link
      to={to}
      className={`relative text-sm font-medium px-3 py-2 rounded transition-colors ${
        active
          ? 'text-primary font-semibold'
          : 'text-gray-600 hover:text-primary'
      }`}
    >
      {label}
      {active && (
        <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-primary rounded-full" />
      )}
    </Link>
  )
}
