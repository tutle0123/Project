import { useState } from 'react'
import { progressSteps, careMemos, myReservations } from '../data/mockData'

const reservation = myReservations[0]

export default function ProgressTracking() {
  const [chatOpen, setChatOpen] = useState(false)

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">실시간 진행 현황</h1>
        <p className="text-sm text-gray-400">
          {reservation.petName}이의 마지막 여정을 함께하고 있어요 🐾
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* 메인 영역 */}
        <div className="flex-1 min-w-0 space-y-5">
          {/* 진행 단계 타임라인 */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-800 mb-5">진행 단계</h2>
            <div className="space-y-0">
              {progressSteps.map((step, i) => (
                <div key={step.id} className="flex gap-4">
                  {/* 타임라인 선 & 아이콘 */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                        step.status === 'completed'
                          ? 'bg-primary text-white'
                          : step.status === 'active'
                          ? 'bg-primary-light text-white ring-4 ring-primary-pale'
                          : 'bg-gray-100 text-gray-300'
                      }`}
                    >
                      {step.status === 'completed' ? '✓' : step.status === 'active' ? '▶' : '·'}
                    </div>
                    {i < progressSteps.length - 1 && (
                      <div
                        className={`w-0.5 flex-1 min-h-8 my-1 ${
                          step.status === 'completed' ? 'bg-primary' : 'bg-gray-100'
                        }`}
                      />
                    )}
                  </div>

                  {/* 내용 */}
                  <div className={`pb-6 flex-1 ${i === progressSteps.length - 1 ? 'pb-0' : ''}`}>
                    <div className="flex items-center gap-2 mb-1">
                      <h3
                        className={`font-semibold text-sm ${
                          step.status === 'pending' ? 'text-gray-300' : 'text-gray-800'
                        }`}
                      >
                        {step.title}
                      </h3>
                      {step.status === 'active' && (
                        <span className="text-xs bg-primary-light text-white px-2 py-0.5 rounded-full animate-pulse">
                          진행 중
                        </span>
                      )}
                    </div>
                    {step.time && (
                      <p className="text-xs text-gray-400 mb-1">{step.time}</p>
                    )}
                    <p className={`text-xs leading-relaxed ${step.status === 'pending' ? 'text-gray-300' : 'text-gray-500'}`}>
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 케어 메모 */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-800 mb-4">케어 메모</h2>
            <p className="text-xs text-gray-400 mb-4">담당 선생님이 직접 남겨주시는 메모예요 💚</p>
            <div className="space-y-3">
              {careMemos.map((memo) => (
                <div key={memo.id} className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-full bg-primary-pale flex items-center justify-center text-primary text-sm flex-shrink-0">
                    🐾
                  </div>
                  <div className="bg-primary-bg rounded-xl px-3 py-2.5 flex-1">
                    <div className="text-xs text-gray-400 mb-1">{memo.time}</div>
                    <p className="text-sm text-gray-700 leading-relaxed">{memo.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 사진 업데이트 (예시) */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-800 mb-3">사진 업데이트</h2>
            <p className="text-xs text-gray-400 mb-3">완료 후 담당자가 사진을 공유해 드릴 거예요</p>
            <div className="bg-gray-50 rounded-xl p-8 text-center text-gray-300">
              <div className="text-3xl mb-2">🌿</div>
              <p className="text-sm">진행 완료 후 업로드돼요</p>
            </div>
          </div>
        </div>

        {/* 우측 고정 정보 바 */}
        <div className="lg:w-72 flex-shrink-0">
          <div className="sticky top-28 space-y-4">
            {/* 예약 정보 */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-bold text-gray-800 text-sm">예약 정보</h2>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">진행 중</span>
              </div>

              <div className="text-xs text-gray-400 mb-0.5">예약번호</div>
              <div className="text-sm font-mono font-semibold text-gray-800 mb-4">{reservation.id}</div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <div className="text-gray-400 mb-0.5">장례식장</div>
                  <div className="font-medium text-gray-800">{reservation.funeralHomeName}</div>
                </div>
                <div>
                  <div className="text-gray-400 mb-0.5">담당 선생님</div>
                  <div className="font-medium text-gray-800">김민지 선생님</div>
                  <div className="text-primary">010-1234-5678</div>
                </div>
                <div>
                  <div className="text-gray-400 mb-0.5">예약 일시</div>
                  <div className="font-medium text-gray-800">{reservation.date} {reservation.time}</div>
                </div>
              </div>
            </div>

            {/* 반려동물 정보 */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="font-bold text-gray-800 text-sm mb-3">소중한 아이 정보</h2>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-400">이름</span>
                  <span className="font-medium text-gray-800">{reservation.petName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">종류</span>
                  <span className="font-medium text-gray-800">
                    {reservation.petType === 'dog' ? '반려견' : '반려묘'} · {reservation.breed}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">몸무게</span>
                  <span className="font-medium text-gray-800">{reservation.weight}</span>
                </div>
              </div>
            </div>

            {/* 서비스 내역 */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="font-bold text-gray-800 text-sm mb-3">서비스 내역</h2>
              <div className="space-y-1.5 text-xs mb-3">
                {reservation.services.map((s) => (
                  <div key={s} className="flex items-center gap-1.5 text-gray-600">
                    <span className="text-primary">✓</span> {s}
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-2.5 flex justify-between text-sm">
                <span className="text-gray-500">합계</span>
                <span className="font-bold text-primary">{reservation.total.toLocaleString()}원</span>
              </div>
            </div>

            {/* 버튼 */}
            <div className="space-y-2">
              <a
                href="tel:02-1234-5678"
                className="w-full py-3 rounded-xl border-2 border-primary text-primary text-sm font-medium flex items-center justify-center gap-1 hover:bg-primary-bg transition-colors"
              >
                📞 업체 전화하기
              </a>
              <button
                onClick={() => setChatOpen(true)}
                className="w-full py-3 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-1"
              >
                🐾 포옹이 AI 상담
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* AI 상담 팝업 (간단) */}
      {chatOpen && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden">
            <div className="bg-primary text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl">🐾</span>
                <div>
                  <div className="font-bold text-sm">포옹이</div>
                  <div className="text-xs opacity-80">AI 상담사</div>
                </div>
              </div>
              <button onClick={() => setChatOpen(false)} className="text-white/80 hover:text-white text-xl">✕</button>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex gap-2">
                <span className="w-7 h-7 rounded-full bg-primary-pale flex items-center justify-center text-sm flex-shrink-0">🐾</span>
                <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-3 py-2 text-xs text-gray-700 leading-relaxed">
                  안녕하세요! 지금 {reservation.petName}이의 장례가 진행 중이에요. 궁금하신 게 있으시면 편하게 물어보세요 💚
                </div>
              </div>
              <div className="space-y-1.5">
                {['현재 어느 단계인가요?', '언제 완료되나요?', '담당자와 연결하고 싶어요'].map((q) => (
                  <button
                    key={q}
                    className="w-full text-left text-xs text-primary bg-primary-bg border border-primary-pale px-3 py-2 rounded-lg hover:bg-primary-pale/50"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
            <div className="border-t p-3 flex gap-2">
              <input
                type="text"
                placeholder="무엇이든 물어보세요"
                className="flex-1 text-xs px-3 py-2 border border-gray-200 rounded-full outline-none focus:border-primary"
              />
              <button className="bg-primary text-white text-xs px-3 py-2 rounded-full">전송</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
