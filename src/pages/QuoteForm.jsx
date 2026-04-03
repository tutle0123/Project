import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cities, districts, breeds, services } from '../data/mockData'

const steps = ['지역 선택', '반려동물 정보', '서비스 선택', '날짜 & 요청사항']

const weights = [
  { value: 'xs', label: '초소형 (~2kg)', desc: '치와와, 요크셔테리어 등' },
  { value: 'sm', label: '소형 (2~5kg)', desc: '말티즈, 포메라니안 등' },
  { value: 'md', label: '중형 (5~15kg)', desc: '코커스패니얼, 비글 등' },
  { value: 'lg', label: '대형 (15~30kg)', desc: '라브라도, 허스키 등' },
  { value: 'xl', label: '초대형 (30kg 이상)', desc: '그레이트데인, 세인트버나드 등' },
]

const timeSlots = ['오전 9시', '오전 11시', '오후 1시', '오후 3시', '오후 5시', '오후 7시']

export default function QuoteForm() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    city: '',
    district: '',
    petType: '',
    breed: '',
    weight: '',
    services: [],
    date: '',
    timeSlot: '',
    memo: '',
  })

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const toggleService = (id) => {
    setForm((f) => ({
      ...f,
      services: f.services.includes(id)
        ? f.services.filter((s) => s !== id)
        : [...f.services, id],
    }))
  }

  const canNext = () => {
    if (step === 0) return form.city && form.district
    if (step === 1) return form.petType && form.breed && form.weight
    if (step === 2) return form.services.length > 0
    if (step === 3) return form.date && form.timeSlot
    return false
  }

  const handleNext = () => {
    if (step < 3) setStep((s) => s + 1)
    else navigate('/results', { state: form })
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      {/* 진행 바 */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                  i < step
                    ? 'bg-primary text-white'
                    : i === step
                    ? 'bg-primary text-white ring-4 ring-primary-pale'
                    : 'bg-gray-200 text-gray-400'
                }`}
              >
                {i < step ? '✓' : i + 1}
              </div>
              {i < steps.length - 1 && (
                <div className={`h-0.5 w-12 md:w-24 mx-1 ${i < step ? 'bg-primary' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs text-gray-400">
          {steps.map((s, i) => (
            <span key={i} className={i === step ? 'text-primary font-medium' : ''}>{s}</span>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
        <h1 className="text-xl font-bold text-gray-800 mb-1">{steps[step]}</h1>
        <p className="text-sm text-gray-400 mb-6">
          {step === 0 && '어느 지역에서 찾고 계세요?'}
          {step === 1 && '소중한 아이의 정보를 알려주세요'}
          {step === 2 && '원하시는 서비스를 골라주세요'}
          {step === 3 && '언제 방문하실 건가요?'}
        </p>

        {/* Step 0: 지역 */}
        {step === 0 && (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">시 / 도</label>
              <select
                value={form.city}
                onChange={(e) => { update('city', e.target.value); update('district', '') }}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary"
              >
                <option value="">선택해 주세요</option>
                {cities.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>
            {form.city && (
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">구 / 군</label>
                <select
                  value={form.district}
                  onChange={(e) => update('district', e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary"
                >
                  <option value="">선택해 주세요</option>
                  {(districts[form.city] || []).map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            )}
          </div>
        )}

        {/* Step 1: 반려동물 */}
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-2">반려견 / 반려묘</label>
              <div className="flex gap-3">
                {[{ value: 'dog', label: '🐶 반려견' }, { value: 'cat', label: '🐱 반려묘' }].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => { update('petType', opt.value); update('breed', '') }}
                    className={`flex-1 py-3 rounded-xl border-2 font-medium text-sm transition-colors ${
                      form.petType === opt.value
                        ? 'border-primary bg-primary-bg text-primary'
                        : 'border-gray-200 text-gray-600 hover:border-primary-pale'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            {form.petType && (
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">품종</label>
                <select
                  value={form.breed}
                  onChange={(e) => update('breed', e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary"
                >
                  <option value="">선택해 주세요</option>
                  {(breeds[form.petType] || []).map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
            )}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-2">몸무게 / 크기</label>
              <div className="space-y-2">
                {weights.map((w) => (
                  <button
                    key={w.value}
                    onClick={() => update('weight', w.value)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border-2 transition-colors text-left ${
                      form.weight === w.value
                        ? 'border-primary bg-primary-bg'
                        : 'border-gray-100 hover:border-primary-pale'
                    }`}
                  >
                    <span className={`text-sm font-medium ${form.weight === w.value ? 'text-primary' : 'text-gray-700'}`}>{w.label}</span>
                    <span className="text-xs text-gray-400">{w.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: 서비스 */}
        {step === 2 && (
          <div className="space-y-3">
            {services.map((svc) => (
              <button
                key={svc.id}
                onClick={() => toggleService(svc.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-colors text-left ${
                  form.services.includes(svc.id)
                    ? 'border-primary bg-primary-bg'
                    : 'border-gray-100 hover:border-primary-pale'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 border-2 ${
                    form.services.includes(svc.id)
                      ? 'bg-primary border-primary text-white'
                      : 'border-gray-300'
                  }`}
                >
                  {form.services.includes(svc.id) && <span className="text-xs">✓</span>}
                </div>
                <div>
                  <div className={`text-sm font-medium ${form.services.includes(svc.id) ? 'text-primary' : 'text-gray-700'}`}>
                    {svc.label}
                  </div>
                  <div className="text-xs text-gray-400">{svc.description}</div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Step 3: 날짜 & 요청사항 */}
        {step === 3 && (
          <div className="space-y-5">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">방문 날짜</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => update('date', e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-2">원하시는 시간대</label>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((t) => (
                  <button
                    key={t}
                    onClick={() => update('timeSlot', t)}
                    className={`py-2.5 rounded-xl text-sm border-2 font-medium transition-colors ${
                      form.timeSlot === t
                        ? 'border-primary bg-primary text-white'
                        : 'border-gray-200 text-gray-600 hover:border-primary-pale'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                추가 요청사항 <span className="text-gray-400 font-normal">(선택)</span>
              </label>
              <textarea
                value={form.memo}
                onChange={(e) => update('memo', e.target.value)}
                placeholder="특별히 원하시는 게 있으시면 편하게 적어주세요"
                rows={4}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary resize-none"
              />
            </div>
          </div>
        )}

        {/* 버튼 */}
        <div className="flex gap-3 mt-8">
          {step > 0 && (
            <button
              onClick={() => setStep((s) => s - 1)}
              className="flex-1 py-3.5 rounded-xl border-2 border-gray-200 text-gray-600 font-medium hover:border-gray-300 transition-colors"
            >
              이전
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={!canNext()}
            className={`flex-1 py-3.5 rounded-xl font-bold text-white transition-colors ${
              canNext() ? 'bg-primary hover:bg-primary/90' : 'bg-gray-200 cursor-not-allowed'
            }`}
          >
            {step === 3 ? '장례식장 찾아보기 →' : '다음'}
          </button>
        </div>
      </div>
    </div>
  )
}
