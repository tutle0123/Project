import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-3">🐾 포옹</h3>
            <p className="text-sm leading-relaxed text-gray-400">
              소중한 반려동물과의 마지막 이별,<br />
              포옹이 따뜻하게 함께할게요.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">안내</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">장례 절차 안내</Link></li>
              <li><Link to="/quote" className="hover:text-white transition-colors">장례식장 알아보기</Link></li>
              <li><Link to="/mypage" className="hover:text-white transition-colors">마이페이지</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">고객 지원</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-400">운영 시간: 평일 09:00 ~ 18:00</li>
              <li className="text-gray-400">이메일: hello@poong.kr</li>
              <li className="text-gray-400">카카오톡 채널: @포옹</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-xs text-gray-500 text-center">
          © 2024 포옹. 모든 권리 보유. | 개인정보처리방침 | 이용약관
        </div>
      </div>
    </footer>
  )
}
