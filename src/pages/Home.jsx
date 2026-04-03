import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const procedureSteps = [
  { icon: '📞', title: '연락 & 상담', desc: '24시간 언제든 연락 주시면\n친절하게 안내해 드려요' },
  { icon: '🚗', title: '이동 & 모심', desc: '담당 선생님이 직접\n소중한 아이를 모시러 가요' },
  { icon: '🕯️', title: '추모 의식', desc: '정성껏 마련한 공간에서\n따뜻한 마지막 인사를 나눠요' },
  { icon: '🌿', title: '화장 & 안치', desc: '개별 화장 후 유골함에 담아\n소중히 돌려드려요' },
]

const supplies = {
  required: [
    { emoji: '📋', text: '반려동물 이름과 나이를 기억해 두세요' },
    { emoji: '💳', text: '결제 수단을 미리 준비해 두면 좋아요' },
    { emoji: '📸', text: '소중한 사진 한 장을 챙겨오시면 추모에 도움이 돼요' },
    { emoji: '👕', text: '아이가 좋아했던 담요나 장난감을 가져오셔도 좋아요' },
  ],
  helpful: [
    { emoji: '🌸', text: '좋아했던 꽃이나 간식을 함께 보내줄 수 있어요' },
    { emoji: '📝', text: '아이에게 쓰는 편지를 준비하시면 더 의미 있어요' },
    { emoji: '👨‍👩‍👧', text: '가족 모두가 함께 오시면 서로에게 위로가 돼요' },
  ],
  tip: [
    { emoji: '💚', text: '갑작스러운 상황이라도 당황하지 마세요. 저희가 모두 도와드려요' },
    { emoji: '🐾', text: '화장 전 마지막 목욕 서비스를 제공하는 곳도 있어요' },
    { emoji: '🌙', text: '야간에도 운영하는 장례식장들이 있으니 부담 갖지 마세요' },
  ],
}

const detailSteps = [
  {
    number: '01',
    title: '반려동물 상태 확인',
    desc: '수의사 확인 후 사망 진단서를 받거나, 집에서 평안히 떠났다면 장례식장에 연락해 주세요. 빠른 안내를 받으실 수 있어요.',
    img: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=280&fit=crop',
  },
  {
    number: '02',
    title: '장례식장 예약 & 이동',
    desc: '포옹에서 주변 장례식장을 비교하고 예약하세요. 이동 서비스를 신청하시면 담당 선생님이 직접 모시러 가드려요.',
    img: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=280&fit=crop',
  },
  {
    number: '03',
    title: '추모 & 마지막 인사',
    desc: '전용 추모실에서 가족과 함께 마지막 인사를 나눌 수 있어요. 충분한 시간을 드리니 천천히 작별 인사를 해주세요.',
    img: 'https://images.unsplash.com/photo-1585579032697-49f0c63c2b4b?w=400&h=280&fit=crop',
  },
  {
    number: '04',
    title: '화장 & 유골 수령',
    desc: '개별 화장이 완료되면 유골을 정성스럽게 유골함에 담아 드려요. 수목장이나 납골당 등 원하시는 방식으로 안치하실 수 있어요.',
    img: 'https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=400&h=280&fit=crop',
  },
]

export default function Home() {
  const navigate = useNavigate()
  const holeSectionRef = useRef(null)
  const overlayRef = useRef(null)

  useEffect(() => {
    let rafId = null

    const handleScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        rafId = null
        const section = holeSectionRef.current
        const overlay = overlayRef.current
        if (!section || !overlay) return

        const rect = section.getBoundingClientRect()
        const windowH = window.innerHeight
        const sectionH = section.offsetHeight

        // 섹션 진행도: 0(진입 전) ~ 1(완전 지나침)
        const progress = 1 - (rect.bottom / (windowH + sectionH))
        const clamped = Math.max(0, Math.min(1, progress))

        // 구멍 크기 계산: 0 → 최대 → 0 (bell curve 형태)
        // 0~0.3: 열림, 0.3~0.7: 최대, 0.7~1: 닫힘
        let holeSize = 0
        if (clamped < 0.3) {
          holeSize = (clamped / 0.3) * 650
        } else if (clamped < 0.7) {
          holeSize = 650
        } else {
          holeSize = ((1 - clamped) / 0.3) * 650
        }

        overlay.style.maskImage = `radial-gradient(circle at 50% 50%, transparent ${holeSize}px, #F7FAF7 ${holeSize + 2}px)`
        overlay.style.webkitMaskImage = `radial-gradient(circle at 50% 50%, transparent ${holeSize}px, #F7FAF7 ${holeSize + 2}px)`
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary to-primary-light text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1600&h=800&fit=crop"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 py-24 text-center">
          <p className="text-primary-pale text-sm font-medium mb-4 tracking-wide">반려동물 장례식장 비교·예약 서비스</p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            소중한 이별,<br />
            <span className="text-primary-pale">따뜻하게 함께할게요</span>
          </h1>
          <p className="text-white/80 text-lg mb-10 leading-relaxed">
            마지막 순간이 두렵고 막막하더라도 괜찮아요.<br />
            포옹이 처음부터 끝까지 곁에 있을게요.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => navigate('/quote')}
              className="bg-white text-primary font-bold px-8 py-3.5 rounded-full hover:bg-primary-pale transition-colors shadow-lg text-base"
            >
              장례식장 알아보기 →
            </button>
            <button
              onClick={() => document.getElementById('procedure-detail').scrollIntoView({ behavior: 'smooth' })}
              className="border-2 border-white/50 text-white font-medium px-8 py-3.5 rounded-full hover:bg-white/10 transition-colors text-base"
            >
              장례 절차 보기
            </button>
          </div>
        </div>
      </section>

      {/* 장례 절차 요약 */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">이렇게 진행돼요</h2>
          <p className="text-gray-500 text-sm">걱정하지 않으셔도 돼요. 하나씩 함께 할게요 💚</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {procedureSteps.map((step, i) => (
            <div key={i} className="relative bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              {i < procedureSteps.length - 1 && (
                <span className="hidden md:block absolute -right-2 top-1/2 -translate-y-1/2 text-gray-300 text-xl z-10">→</span>
              )}
              <div className="text-4xl mb-3">{step.icon}</div>
              <div className="text-xs font-bold text-primary mb-1">STEP {i + 1}</div>
              <div className="font-semibold text-gray-800 mb-1">{step.title}</div>
              <div className="text-xs text-gray-500 whitespace-pre-line leading-relaxed">{step.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ★ 스크롤 홀 이펙트 섹션 ★ */}
      <section
        ref={holeSectionRef}
        className="relative"
        style={{ height: '300vh' }}
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          {/* 배경 이미지: 사람과 강아지, 등을 보이며 앉아있음 */}
          <img
            src="https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=1600&h=900&fit=crop&crop=center"
            alt="사람과 강아지가 나란히 앉아 하늘을 바라보고 있어요"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* 어두운 오버레이 (이미지 위) */}
          <div className="absolute inset-0 bg-black/20" />
          {/* 홀 오버레이: 초기에 완전히 덮고 있다가 구멍이 뚫림 */}
          <div
            ref={overlayRef}
            className="absolute inset-0"
            style={{
              backgroundColor: '#F7FAF7',
              maskImage: 'radial-gradient(circle at 50% 50%, transparent 0px, #F7FAF7 2px)',
              WebkitMaskImage: 'radial-gradient(circle at 50% 50%, transparent 0px, #F7FAF7 2px)',
            }}
          />
          {/* 중앙 텍스트 (구멍 안에서 보임) */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4 pointer-events-none">
            <p className="text-xl md:text-3xl font-bold drop-shadow-lg">
              언제나 함께였으니까요
            </p>
            <p className="text-sm md:text-base mt-2 opacity-90 drop-shadow">
              마지막도, 포옹이 함께할게요 🐾
            </p>
          </div>
        </div>
      </section>

      {/* 준비물 섹션 */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">이런 걸 준비해 두시면 좋아요</h2>
          <p className="text-gray-500 text-sm">미리 알아두시면 당황하지 않을 수 있어요</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 꼭 필요한 것들 */}
          <div className="bg-white rounded-2xl p-6 border border-primary-pale shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-7 h-7 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">!</span>
              <h3 className="font-bold text-gray-800">이런 게 꼭 필요해요</h3>
            </div>
            <ul className="space-y-3">
              {supplies.required.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                  <span>{item.emoji}</span>
                  <span className="leading-relaxed">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 있으면 더 좋은 것들 */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-7 h-7 bg-primary-light rounded-full flex items-center justify-center text-white text-sm font-bold">+</span>
              <h3 className="font-bold text-gray-800">있으면 더 좋아요</h3>
            </div>
            <ul className="space-y-3">
              {supplies.helpful.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                  <span>{item.emoji}</span>
                  <span className="leading-relaxed">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 미리 알면 좋은 것들 */}
          <div className="bg-primary-bg rounded-2xl p-6 border border-primary-pale shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-7 h-7 bg-primary-pale rounded-full flex items-center justify-center text-primary text-sm font-bold">💡</span>
              <h3 className="font-bold text-gray-800">미리 알면 도움이 돼요</h3>
            </div>
            <ul className="space-y-3">
              {supplies.tip.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                  <span>{item.emoji}</span>
                  <span className="leading-relaxed">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 장례 절차 상세 */}
      <section id="procedure-detail" className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">장례 절차를 자세히 알려드릴게요</h2>
            <p className="text-gray-500 text-sm">막막하셨죠? 단계별로 함께해요 🌿</p>
          </div>
          <div className="space-y-12">
            {detailSteps.map((step, i) => (
              <div
                key={i}
                className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center`}
              >
                <div className="md:w-1/2">
                  <img
                    src={step.img}
                    alt={step.title}
                    className="w-full h-56 object-cover rounded-2xl shadow-md"
                  />
                </div>
                <div className="md:w-1/2 space-y-3">
                  <span className="text-5xl font-black text-primary-pale">{step.number}</span>
                  <h3 className="text-xl font-bold text-gray-800">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA 배너 */}
      <section className="bg-primary text-white py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-3">준비가 되셨다면, 함께 알아볼게요</h2>
          <p className="text-white/80 mb-8 text-sm leading-relaxed">
            지역과 반려동물 정보를 입력하시면<br />
            맞춤 장례식장들을 추천해 드려요.
          </p>
          <button
            onClick={() => navigate('/quote')}
            className="bg-white text-primary font-bold px-10 py-4 rounded-full text-base hover:bg-primary-pale transition-colors shadow-lg"
          >
            장례식장 알아보기 →
          </button>
        </div>
      </section>
    </div>
  )
}
