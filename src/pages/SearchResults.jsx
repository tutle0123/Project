import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { funeralHomes } from '../data/mockData'

const serviceFilters = ['전체', '개별화장', '합동화장', '수목장', '24시간', '반려묘 전문']

function StarRating({ rating }) {
  return (
    <span className="text-yellow-400 text-sm">
      {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
      <span className="text-gray-600 text-xs ml-1">{rating}</span>
    </span>
  )
}

export default function SearchResults() {
  const navigate = useNavigate()
  const location = useLocation()
  const quoteData = location.state || {}

  const [serviceFilter, setServiceFilter] = useState('전체')
  const [minRating, setMinRating] = useState(0)
  const [onlyAvailable, setOnlyAvailable] = useState(false)
  const [sortBy, setSortBy] = useState('rating')

  const filtered = funeralHomes
    .filter((h) => {
      if (serviceFilter !== '전체' && !h.tags.includes(serviceFilter)) return false
      if (h.rating < minRating) return false
      if (onlyAvailable && !h.available) return false
      return true
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating
      if (sortBy === 'price') return a.priceFrom - b.priceFrom
      if (sortBy === 'review') return b.reviewCount - a.reviewCount
      return 0
    })

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">
          {quoteData.district
            ? `${quoteData.district} 근처 장례식장이에요`
            : '추천 장례식장이에요'}
        </h1>
        <p className="text-sm text-gray-500">
          {filtered.length}개의 장례식장을 찾았어요 💚
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* 필터 패널 */}
        <aside className="lg:w-56 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm sticky top-28">
            <h2 className="font-bold text-gray-800 mb-4 text-sm">필터</h2>

            {/* 서비스 유형 */}
            <div className="mb-5">
              <h3 className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">서비스 유형</h3>
              <div className="space-y-1.5">
                {serviceFilters.map((f) => (
                  <button
                    key={f}
                    onClick={() => setServiceFilter(f)}
                    className={`w-full text-left text-sm px-3 py-1.5 rounded-lg transition-colors ${
                      serviceFilter === f
                        ? 'bg-primary text-white'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* 최소 별점 */}
            <div className="mb-5">
              <h3 className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">최소 별점</h3>
              <div className="space-y-1.5">
                {[0, 4, 4.5, 4.8].map((r) => (
                  <button
                    key={r}
                    onClick={() => setMinRating(r)}
                    className={`w-full text-left text-sm px-3 py-1.5 rounded-lg transition-colors ${
                      minRating === r
                        ? 'bg-primary text-white'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {r === 0 ? '전체' : `${r}점 이상`}
                  </button>
                ))}
              </div>
            </div>

            {/* 예약 가능만 */}
            <div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyAvailable}
                  onChange={(e) => setOnlyAvailable(e.target.checked)}
                  className="w-4 h-4 accent-primary"
                />
                <span className="text-sm text-gray-600">예약 가능한 곳만</span>
              </label>
            </div>
          </div>
        </aside>

        {/* 결과 목록 */}
        <div className="flex-1">
          {/* 정렬 */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-500">총 {filtered.length}개</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 outline-none focus:border-primary"
            >
              <option value="rating">별점 높은 순</option>
              <option value="review">리뷰 많은 순</option>
              <option value="price">가격 낮은 순</option>
            </select>
          </div>

          <div className="space-y-4">
            {filtered.map((home) => (
              <button
                key={home.id}
                onClick={() => navigate(`/detail/${home.id}`)}
                className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden text-left"
              >
                <div className="flex flex-col sm:flex-row">
                  {/* 이미지 */}
                  <div className="sm:w-48 h-40 sm:h-auto flex-shrink-0">
                    <img
                      src={home.images[0]}
                      alt={home.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* 정보 */}
                  <div className="flex-1 p-5">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="font-bold text-gray-800 text-base">{home.name}</h3>
                        <p className="text-xs text-gray-400 mt-0.5">📍 {home.location}</p>
                      </div>
                      <span
                        className={`text-xs px-2 py-1 rounded-full flex-shrink-0 font-medium ${
                          home.available
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        {home.available ? '예약 가능' : '예약 마감'}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 mb-2">
                      <StarRating rating={home.rating} />
                      <span className="text-xs text-gray-400">({home.reviewCount}개 후기)</span>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-3">
                      {home.tags.map((tag) => (
                        <span key={tag} className="text-xs bg-primary-bg text-primary px-2 py-0.5 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-400">🕐 {home.openHours}</span>
                      <span className="text-sm font-bold text-primary">
                        {home.priceFrom.toLocaleString()}원~
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}

            {filtered.length === 0 && (
              <div className="text-center py-16 text-gray-400">
                <div className="text-4xl mb-3">🔍</div>
                <p className="text-sm">조건에 맞는 장례식장이 없어요</p>
                <p className="text-xs mt-1">필터를 조정해 보세요</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
