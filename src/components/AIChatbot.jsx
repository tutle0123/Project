import { useState } from 'react'

const faqs = [
  { question: '화장은 어떻게 진행되나요?', answer: '개별 화장은 한 마리씩 단독으로 진행돼요. 화장 후 유골을 유골함에 담아 드리고, 원하시면 수목장이나 납골당을 선택하실 수도 있어요 🌿' },
  { question: '비용이 얼마나 드나요?', answer: '반려동물의 체중과 선택하신 서비스에 따라 달라져요. 보통 소형(5kg 미만) 개별화장은 15만~25만원 정도예요. 견적 받기를 통해 정확한 금액을 알아보세요 💚' },
  { question: '이동 서비스가 되나요?', answer: '네! 많은 장례식장에서 이동 서비스를 제공해요. 견적 작성 시 이동 서비스를 선택하시면 담당 선생님이 직접 모시러 가드려요 🚗' },
  { question: '급하게 연락해도 되나요?', answer: '물론이에요. 24시간 운영하는 곳도 있고, 급하신 상황에 맞춰 최대한 빠르게 안내해 드릴게요. 지금 바로 연락해 주셔도 괜찮아요 🤍' },
]

export default function AIChatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: '안녕하세요 🐾 저는 포옹이예요. 어떤 게 궁금하신가요?',
    },
  ])
  const [input, setInput] = useState('')

  const handleFaq = (faq) => {
    setMessages((prev) => [
      ...prev,
      { type: 'user', text: faq.question },
      { type: 'bot', text: faq.answer },
    ])
  }

  const handleSend = () => {
    if (!input.trim()) return
    setMessages((prev) => [
      ...prev,
      { type: 'user', text: input },
      {
        type: 'bot',
        text: '말씀해 주셔서 감사해요. 더 자세한 상담은 장례식장에 직접 연락하시거나, 견적 받기를 통해 알아보실 수 있어요 💚',
      },
    ])
    setInput('')
  }

  return (
    <>
      {/* 플로팅 버튼 */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center text-2xl hover:bg-primary/90 transition-all hover:scale-105"
        title="포옹이 AI 상담"
      >
        {open ? '✕' : '🐾'}
      </button>

      {/* 채팅 팝업 */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden">
          {/* 헤더 */}
          <div className="bg-primary text-white px-4 py-3 flex items-center gap-2">
            <span className="text-xl">🐾</span>
            <div>
              <div className="font-bold text-sm">포옹이</div>
              <div className="text-xs opacity-80">AI 상담사 · 언제든 물어보세요</div>
            </div>
          </div>

          {/* 메시지 영역 */}
          <div className="flex-1 p-3 space-y-3 max-h-72 overflow-y-auto">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.type === 'bot' && (
                  <span className="w-7 h-7 rounded-full bg-primary-pale flex items-center justify-center text-sm mr-2 flex-shrink-0">🐾</span>
                )}
                <div
                  className={`max-w-[75%] px-3 py-2 rounded-2xl text-xs leading-relaxed ${
                    msg.type === 'user'
                      ? 'bg-primary text-white rounded-br-sm'
                      : 'bg-gray-100 text-gray-800 rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* FAQ 버튼 (마지막이 bot 메시지일 때만) */}
            {messages[messages.length - 1].type === 'bot' && (
              <div className="space-y-1 pl-9">
                {faqs.slice(0, 3).map((faq, i) => (
                  <button
                    key={i}
                    onClick={() => handleFaq(faq)}
                    className="w-full text-left text-xs text-primary bg-primary-bg border border-primary-pale px-2 py-1.5 rounded-lg hover:bg-primary-pale/50 transition-colors"
                  >
                    {faq.question}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 입력창 */}
          <div className="border-t border-gray-100 p-2 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="무엇이든 물어보세요"
              className="flex-1 text-xs px-3 py-2 border border-gray-200 rounded-full outline-none focus:border-primary"
            />
            <button
              onClick={handleSend}
              className="bg-primary text-white text-xs px-3 py-2 rounded-full hover:bg-primary/90"
            >
              전송
            </button>
          </div>
        </div>
      )}
    </>
  )
}
