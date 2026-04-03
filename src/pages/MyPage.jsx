import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { myReservations, myReviews } from '../data/mockData'

function StarRating({ rating }) {
  return (
    <span className="text-yellow-400 text-sm">
      {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
    </span>
  )
}

const statusLabel = {
  active: { text: '진행 중', className: 'bg-green-100 text-green-700' },
  completed: { text: '완료', className: 'bg-gray-100 text-gray-500' },
}

export default function MyPage() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('reservations')

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      {/* 프로필 */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6 flex items-center gap-5">
        <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white text-2xl font-bold">
          김
        </div>
        <div>
          <h1 className="text-lg font-bold text-gray-800">김민수님</h1>
          <p className="text-sm text-gray-400">minsu@email.com</p>
          <div className="flex gap-2 mt-2 text-xs text-gray-500">
            <span className="bg-primary-bg text-primary px-2 py-0.5 rounded-full">예약 {myReservations.length}건</span>
            <span className="bg-gray-100 px-2 py-0.5 rounded-full">후기 {myReviews.length}건</span>
          </div>
        </div>
      </div>

      {/* 탭 */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-6">
        <button
          onClick={() => setTab('reservations')}
          className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${
            tab === 'reservations' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          예약 내역
        </button>
        <button
          onClick={() => setTab('reviews')}
          className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${
            tab === 'reviews' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          내가 쓴 후기
        </button>
      </div>

      {/* 예약 내역 */}
      {tab === 'reservations' && (
        <div className="space-y-4">
          {myReservations.map((res) => (
            <div
              key={res.id}
              onClick={() => res.status === 'active' ? navigate('/progress') : null}
              className={`bg-white rounded-2xl border border-gray-100 shadow-sm p-5 ${
                res.status === 'active' ? 'cursor-pointer hover:shadow-md transition-shadow' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="text-xs text-gray-400 mb-1 block">예약번호 {res.id}</span>
                  <h3 className="font-bold text-gray-800">{res.funeralHomeName}</h3>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusLabel[res.status].className}`}>
                  {statusLabel[res.status].text}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-sm text-gray-500 mb-3">
                <div>🐾 {res.petName} ({res.breed})</div>
                <div>⚖️ {res.weight}</div>
                <div>📅 {res.date}</div>
                <div>🕐 {res.time}</div>
              </div>

              <div className="flex flex-wrap gap-1 mb-3">
                {res.services.map((s) => (
                  <span key={s} className="text-xs bg-primary-bg text-primary px-2 py-0.5 rounded-full">
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-gray-50 pt-3">
                <span className="text-xs text-gray-400">총 서비스 비용</span>
                <span className="font-bold text-gray-800">{res.total.toLocaleString()}원</span>
              </div>

              {res.status === 'active' && (
                <button
                  onClick={(e) => { e.stopPropagation(); navigate('/progress') }}
                  className="w-full mt-3 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  진행 현황 보기 →
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* 내가 쓴 후기 */}
      {tab === 'reviews' && (
        <div className="space-y-4">
          {myReviews.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <div className="text-4xl mb-3">✏️</div>
              <p className="text-sm">아직 작성한 후기가 없어요</p>
            </div>
          ) : (
            myReviews.map((review) => (
              <div key={review.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-gray-800 text-sm">{review.funeralHomeName}</h3>
                  <span className="text-xs text-gray-400">{review.date}</span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <StarRating rating={review.rating} />
                  <span className="text-xs text-gray-400">{review.petName}와의 이별</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{review.content}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
