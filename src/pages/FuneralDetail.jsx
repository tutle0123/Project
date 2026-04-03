import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { funeralHomes, reviews } from '../data/mockData'

function StarRating({ rating, size = 'sm' }) {
  const cls = size === 'lg' ? 'text-xl' : 'text-sm'
  return (
    <span className={`text-yellow-400 ${cls}`}>
      {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
      <span className="text-gray-600 text-sm ml-1">{rating}</span>
    </span>
  )
}

export default function FuneralDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const home = funeralHomes.find((h) => h.id === Number(id)) || funeralHomes[0]
  const homeReviews = reviews.filter((r) => r.funeralHomeId === home.id)

  const [activeImg, setActiveImg] = useState(0)
  const [date, setDate] = useState('')
  const [timeSlot, setTimeSlot] = useState('')
  const [selectedServices, setSelectedServices] = useState([])

  const timeSlots = ['오전 9시', '오전 11시', '오후 1시', '오후 3시', '오후 5시', '오후 7시']

  const toggleService = (svc) => {
    setSelectedServices((prev) =>
      prev.find((s) => s.name === svc.name)
        ? prev.filter((s) => s.name !== svc.name)
        : [...prev, svc]
    )
  }

  const total = selectedServices.reduce((sum, s) => sum + s.price, 0)

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* 뒤로 가기 */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-sm text-gray-400 hover:text-primary mb-5 transition-colors"
      >
        ← 목록으로 돌아가기
      </button>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* 메인 콘텐츠 */}
        <div className="flex-1 min-w-0">
          {/* 헤더 */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-5 shadow-sm">
            <div className="flex items-start gap-4 mb-4">
              <img
                src={home.logo}
                alt={home.name}
                className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h1 className="text-xl font-bold text-gray-800">{home.name}</h1>
                <p className="text-sm text-gray-400 mt-0.5">📍 {home.location}</p>
                <div className="flex items-center gap-2 mt-1">
                  <StarRating rating={home.rating} size="lg" />
                  <span className="text-sm text-gray-400">({home.reviewCount}개 후기)</span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 text-sm text-gray-500">
              <span>🕐 {home.openHours}</span>
              <span>📞 {home.phone}</span>
            </div>
            <p className="mt-3 text-sm text-gray-600 leading-relaxed">{home.description}</p>
          </div>

          {/* 사진 갤러리 */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-5 shadow-sm">
            <h2 className="font-bold text-gray-800 mb-3">시설 사진</h2>
            <img
              src={home.images[activeImg]}
              alt="시설 사진"
              className="w-full h-64 object-cover rounded-xl mb-3"
            />
            <div className="flex gap-2 overflow-x-auto pb-1">
              {home.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-colors ${
                    activeImg === i ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* 편의시설 */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-5 shadow-sm">
            <h2 className="font-bold text-gray-800 mb-3">편의시설</h2>
            <div className="flex flex-wrap gap-2">
              {home.facilities.map((f) => (
                <span key={f} className="text-sm bg-primary-bg text-primary px-3 py-1 rounded-full">
                  ✓ {f}
                </span>
              ))}
            </div>
          </div>

          {/* 서비스 & 요금 */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-5 shadow-sm">
            <h2 className="font-bold text-gray-800 mb-3">서비스 및 요금</h2>
            <p className="text-xs text-gray-400 mb-3">오른쪽 예약 바에서 선택하시면 합계를 바로 확인하실 수 있어요 💚</p>
            <div className="space-y-2">
              {home.services.map((svc) => (
                <div key={svc.name} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <span className="text-sm text-gray-700">{svc.name}</span>
                  <span className="text-sm font-semibold text-gray-800">{svc.price.toLocaleString()}원</span>
                </div>
              ))}
            </div>
          </div>

          {/* 이용 후기 */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <h2 className="font-bold text-gray-800 mb-4">
              이용 후기
              <span className="text-primary ml-2 text-sm font-normal">{homeReviews.length}개</span>
            </h2>
            {homeReviews.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-6">아직 후기가 없어요</p>
            ) : (
              <div className="space-y-5">
                {homeReviews.map((review) => (
                  <div key={review.id} className="border-b border-gray-50 pb-5 last:border-0">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-8 h-8 rounded-full bg-primary-pale flex items-center justify-center text-primary font-bold text-sm">
                        {review.author[0]}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-700">{review.author}</span>
                          <StarRating rating={review.rating} />
                        </div>
                        <div className="text-xs text-gray-400">{review.date} · {review.pet}</div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed mt-2">{review.content}</p>
                    {review.images.length > 0 && (
                      <div className="flex gap-2 mt-2">
                        {review.images.map((img, i) => (
                          <img key={i} src={img} alt="" className="w-16 h-16 rounded-lg object-cover" />
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 우측 예약 바 (sticky) */}
        <div className="lg:w-80 flex-shrink-0">
          <div className="sticky top-28 bg-white rounded-2xl border border-gray-100 shadow-lg p-5">
            <h2 className="font-bold text-gray-800 mb-4">예약하기</h2>

            {/* 날짜 */}
            <div className="mb-4">
              <label className="text-xs font-semibold text-gray-500 block mb-1">방문 날짜</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-primary"
              />
            </div>

            {/* 시간 */}
            <div className="mb-4">
              <label className="text-xs font-semibold text-gray-500 block mb-1">시간 선택</label>
              <div className="grid grid-cols-3 gap-1.5">
                {timeSlots.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTimeSlot(t)}
                    className={`py-1.5 rounded-lg text-xs border transition-colors ${
                      timeSlot === t
                        ? 'border-primary bg-primary text-white'
                        : 'border-gray-200 text-gray-600 hover:border-primary-pale'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* 서비스 선택 */}
            <div className="mb-4">
              <label className="text-xs font-semibold text-gray-500 block mb-1">서비스 선택</label>
              <div className="space-y-1 max-h-40 overflow-y-auto">
                {home.services.map((svc) => (
                  <button
                    key={svc.name}
                    onClick={() => toggleService(svc)}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg border text-xs transition-colors text-left ${
                      selectedServices.find((s) => s.name === svc.name)
                        ? 'border-primary bg-primary-bg text-primary'
                        : 'border-gray-100 text-gray-600 hover:border-primary-pale'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <span>{selectedServices.find((s) => s.name === svc.name) ? '☑' : '☐'}</span>
                      <span>{svc.name}</span>
                    </span>
                    <span className="font-semibold">{svc.price.toLocaleString()}원</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 합계 */}
            {selectedServices.length > 0 && (
              <div className="border-t border-gray-100 pt-3 mb-4">
                <div className="space-y-1 mb-2">
                  {selectedServices.map((s) => (
                    <div key={s.name} className="flex justify-between text-xs text-gray-500">
                      <span>{s.name}</span>
                      <span>{s.price.toLocaleString()}원</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between font-bold text-gray-800 text-sm">
                  <span>합계</span>
                  <span className="text-primary">{total.toLocaleString()}원</span>
                </div>
              </div>
            )}

            {/* 버튼 */}
            <button
              onClick={() => navigate('/progress')}
              disabled={!date || !timeSlot || selectedServices.length === 0}
              className={`w-full py-3 rounded-xl font-bold text-sm transition-colors mb-2 ${
                date && timeSlot && selectedServices.length > 0
                  ? 'bg-primary text-white hover:bg-primary/90'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              예약 확정하기
            </button>
            <a
              href={`tel:${home.phone}`}
              className="w-full py-3 rounded-xl font-medium text-sm border-2 border-primary text-primary hover:bg-primary-bg transition-colors flex items-center justify-center gap-1"
            >
              📞 장례식장 전화 상담
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
