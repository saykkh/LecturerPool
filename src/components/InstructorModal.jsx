import React, { useState } from 'react';
import { 
  X, 
  Mail, 
  Phone, 
  Calendar, 
  Star, 
  Plus, 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  MessageSquare,
  Award,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';

const FIT_CRITERIA_OPTIONS = [
  "LS 가치 부합",
  "실무 중심",
  "학습자 소통 우수",
  "사례 중심",
  "전문성 탁월",
  "동기부여 탁월",
  "열정적인 강의",
  "창의적 접근",
  "현업 적용도 높음"
];

const UNFIT_CRITERIA_OPTIONS = [
  "개인 홍보 심함",
  "이론 치중",
  "일방향 진행",
  "난이도 조절 실패",
  "비유 부적절",
  "정치 발언",
  "시간 미준수"
];

const LS_AFFILIATES = [
  "LS전선",
  "LS일렉트릭",
  "LS MnM",
  "LS엠트론",
  "LS ITC",
  "LS전선 아시아",
  "기타 계열사"
];

export default function InstructorModal({ 
  instructor, 
  onClose, 
  onAddEvaluation,
  onChangeStatus 
}) {
  if (!instructor) return null;

  // 1. Form state
  const [lectureTopic, setLectureTopic] = useState('');
  const [lectureAffiliate, setLectureAffiliate] = useState('LS전선');
  const [participantType, setParticipantType] = useState('팀장급');
  const [rating, setRating] = useState(5);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [feedback, setFeedback] = useState('');
  const [selectedFit, setSelectedFit] = useState([]);
  const [selectedUnfit, setSelectedUnfit] = useState([]);
  const [error, setError] = useState('');

  // Star hover state
  const [hoverRating, setHoverRating] = useState(0);

  // 2. Toggle Fit/Unfit checkboxes
  const handleFitCheckbox = (option) => {
    if (selectedFit.includes(option)) {
      setSelectedFit(selectedFit.filter(item => item !== option));
    } else {
      setSelectedFit([...selectedFit, option]);
    }
  };

  const handleUnfitCheckbox = (option) => {
    if (selectedUnfit.includes(option)) {
      setSelectedUnfit(selectedUnfit.filter(item => item !== option));
    } else {
      setSelectedUnfit([...selectedUnfit, option]);
    }
  };

  // 3. Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!lectureTopic.trim()) {
      setError('강의 주제(Topic)를 입력해 주십시오.');
      return;
    }
    setError('');

    const newLecture = {
      id: `lec_${Date.now()}`,
      date,
      affiliate: lectureAffiliate,
      topic: lectureTopic.trim(),
      participantType: participantType.trim() || '임직원',
      rating: Number(rating),
      feedback: feedback.trim() || '종합 피드백 의견이 등록되지 않았습니다.'
    };

    // Callback to parent with new lecture details and selected tags to append
    onAddEvaluation(instructor.id, newLecture, selectedFit, selectedUnfit);

    // Reset Form
    setLectureTopic('');
    setRating(5);
    setFeedback('');
    setSelectedFit([]);
    setSelectedUnfit([]);
  };

  // Helper: Star ratings renderer
  const renderStars = (rate) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star 
          key={i} 
          size={12} 
          fill={i <= rate ? "#fbbf24" : "none"} 
          stroke={i <= rate ? "#fbbf24" : "hsl(var(--border))"} 
        />
      );
    }
    return <span style={{ display: 'inline-flex', gap: '2px', alignItems: 'center' }}>{stars}</span>;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        style={{ padding: '0', display: 'flex', flexDirection: 'column', maxWidth: '900px' }}
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Header */}
        <div className="flex-between" style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid hsl(var(--border))', backgroundColor: 'hsl(var(--bg-secondary))' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ 
              width: '42px', 
              height: '42px', 
              borderRadius: '9999px', 
              backgroundColor: 'hsl(var(--primary))', 
              color: 'white', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              fontWeight: 700 
            }}>
              {instructor.name.slice(0, 2)}
            </div>
            <div style={{ textAlign: 'left' }}>
              <h2 className="text-h3" style={{ fontSize: '1.2rem', margin: 0 }}>{instructor.name} 강사 상세 프로필</h2>
              <p className="text-xs text-muted-color" style={{ margin: 0 }}>LS 출강 이력 및 L&D 조직 적합성 검증 패널</p>
            </div>
          </div>
          <button onClick={onClose} className="btn btn-outline btn-icon-only" style={{ borderRadius: '9999px', padding: '0.35rem' }}>
            <X size={18} />
          </button>
        </div>

        {/* Modal Body - Two Column Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', minHeight: '500px' }}>
          
          {/* Left Column: Details, Status Change, and Lecture Timeline */}
          <div style={{ padding: '1.5rem', borderRight: '1px solid hsl(var(--border))', display: 'flex', flexDirection: 'column', gap: '1.5rem', maxHeight: '75vh', overflowY: 'auto' }}>
            
            {/* Section 1: Contact Details & Status Dropdown */}
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', textAlign: 'left' }}>
              <h4 className="text-xs text-muted-color" style={{ fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', margin: 0 }}>강사 기본 정보 및 검증 현황</h4>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                <div>소속사/직책: <strong style={{ color: 'hsl(var(--text-primary))' }}>{instructor.affiliation || '미지정'} / {instructor.position || '미지정'}</strong></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Mail size={14} className="text-muted-color" />
                  <span className="text-secondary-color">{instructor.contact?.email || '이메일 없음'}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Phone size={14} className="text-muted-color" />
                  <span className="text-secondary-color">{instructor.contact?.phone || '연락처 없음'}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Award size={14} className="text-muted-color" />
                  <span className="text-secondary-color">주요 강의 분야: <strong>{(instructor.lectureAreas || []).join(', ')}</strong></span>
                </div>
              </div>

              {instructor.fitEvaluation && (
                <div style={{ marginTop: '0.5rem', padding: '0.5rem', backgroundColor: 'hsl(var(--bg-secondary))', borderRadius: '4px', fontSize: '0.8125rem', borderLeft: '3px solid hsl(var(--primary))' }}>
                  <p style={{ margin: 0, fontWeight: 600, color: 'hsl(var(--text-primary))' }}>종합 의견:</p>
                  <p style={{ margin: '0.25rem 0 0 0', color: 'hsl(var(--text-secondary))', lineHeight: 1.4 }}>{instructor.fitEvaluation}</p>
                </div>
              )}

              {/* Status Change Dropdown */}
              <div style={{ marginTop: '0.5rem', borderTop: '1px solid hsl(var(--border))', paddingTop: '0.75rem' }}>
                <label className="form-label" style={{ marginBottom: '0.25rem' }}>LS 강사 검증 판정</label>
                <select
                  value={instructor.status}
                  onChange={(e) => onChangeStatus(instructor.id, e.target.value)}
                  className="form-select text-sm"
                  style={{ padding: '0.5rem' }}
                >
                  <option value="Under Review">검증 진행중 (Under Review)</option>
                  <option value="Verified">검증 완료 (Verified / Fit)</option>
                  <option value="Warning">주의 관리대상 (Warning / Unfit)</option>
                </select>
              </div>
            </div>

            {/* Section 2: LS Lecture History Timeline */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <h4 className="text-xs text-muted-color" style={{ fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', textAlign: 'left', margin: 0 }}>
                LS 출강 이력 타임라인 (총 {instructor.lectureHistory?.length || 0}건)
              </h4>
              
              {instructor.lectureHistory && instructor.lectureHistory.length > 0 ? (
                <div className="timeline" style={{ marginTop: '0.75rem' }}>
                  {instructor.lectureHistory.map((ev, index) => (
                    <div key={ev.id || index} className="timeline-item">
                      <div className="timeline-dot" />
                      <div className="timeline-date">{ev.date} · {ev.affiliate} 출강</div>
                      <div className="timeline-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>{ev.topic}</span>
                        {renderStars(ev.rating)}
                      </div>
                      
                      <p className="text-xs text-muted-color" style={{ margin: '0 0 0.25rem 0' }}>
                        대상: {ev.participantType}
                      </p>
                      
                      <p className="timeline-content" style={{ margin: '0.25rem 0', fontStyle: 'italic', fontSize: '0.8125rem' }}>
                        "{ev.feedback}"
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="glass-panel" style={{ padding: '2rem 1rem', textAlign: 'center', color: 'hsl(var(--text-muted))' }}>
                  <p className="text-sm">기록된 출강 이력이 없습니다.</p>
                  <p className="text-xs">우측 평가 폼을 사용하여 첫 출강 평가를 등록해 주십시오.</p>
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Add New Lecture Evaluation Form */}
          <div style={{ padding: '1.5rem', backgroundColor: 'hsl(var(--bg-secondary))', display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '75vh', overflowY: 'auto' }}>
            
            <div style={{ textAlign: 'left' }}>
              <h3 className="text-h3" style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
                <Plus size={18} style={{ color: 'hsl(var(--primary))' }} />
                신규 출강 이력 및 검증 평가 등록
              </h3>
              <p className="text-xs text-muted-color" style={{ margin: '0.15rem 0 0 0' }}>실제 출강한 교육 결과와 적합성(Fit/Unfit) 요소를 체크합니다.</p>
            </div>

            {error && (
              <div style={{ backgroundColor: 'hsl(var(--danger-bg))', border: '1px solid hsl(var(--danger-border))', color: 'hsl(var(--danger))', padding: '0.5rem 0.75rem', borderRadius: '4px', fontSize: '0.8125rem', display: 'flex', alignItems: 'center', gap: '0.5rem', textAlign: 'left' }}>
                <ShieldAlert size={14} />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              
              {/* Lecture Topic */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">강의 주제 *</label>
                <input
                  type="text"
                  placeholder="예: 생성형 AI를 활용한 제조 공정 효율화 기초"
                  value={lectureTopic}
                  onChange={(e) => setLectureTopic(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              {/* Affiliate Dropdown */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">출강 계열사</label>
                <select
                  value={lectureAffiliate}
                  onChange={(e) => setLectureAffiliate(e.target.value)}
                  className="form-select"
                >
                  {LS_AFFILIATES.map(aff => (
                    <option key={aff} value={aff}>{aff}</option>
                  ))}
                </select>
              </div>

              {/* Target & Date */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">교육 대상</label>
                  <input
                    type="text"
                    placeholder="예: 신임과장급, R&D 실무자"
                    value={participantType}
                    onChange={(e) => setParticipantType(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">출강 날짜</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="form-input"
                  />
                </div>
              </div>

              {/* Rating Interactive Selector */}
              <div className="form-group" style={{ marginBottom: 0, textAlign: 'left' }}>
                <label className="form-label">강사 만족도 평점</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', height: '40px' }}>
                  {[1, 2, 3, 4, 5].map((starIdx) => {
                    const isFilled = hoverRating ? starIdx <= hoverRating : starIdx <= rating;
                    return (
                      <button
                        key={starIdx}
                        type="button"
                        onClick={() => setRating(starIdx)}
                        onMouseEnter={() => setHoverRating(starIdx)}
                        onMouseLeave={() => setHoverRating(0)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '0.125rem',
                          color: isFilled ? '#fbbf24' : 'hsl(var(--border))',
                          transition: 'color 0.15s ease'
                        }}
                      >
                        <Star 
                          size={20} 
                          fill={isFilled ? '#fbbf24' : 'none'} 
                          stroke={isFilled ? '#fbbf24' : 'currentColor'} 
                        />
                      </button>
                    );
                  })}
                  <span className="text-xs font-bold text-secondary-color" style={{ marginLeft: '0.5rem' }}>
                    ({rating} / 5점)
                  </span>
                </div>
              </div>

              {/* Fit Criteria Checkboxes */}
              <div style={{ textAlign: 'left' }}>
                <label className="form-label" style={{ color: 'hsl(var(--success))', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <CheckCircle size={14} />
                  조직 합치 요인 (LS Fit)
                </label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.35rem' }}>
                  {FIT_CRITERIA_OPTIONS.map((opt) => {
                    const isChecked = selectedFit.includes(opt);
                    return (
                      <div 
                        key={opt} 
                        onClick={() => handleFitCheckbox(opt)}
                        className={`checkbox-label ${isChecked ? 'checked-fit' : ''}`}
                        style={{ padding: '0.4rem 0.6rem' }}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {}} // Click handles state
                          className="checkbox-input"
                          style={{ accentColor: 'hsl(var(--success))' }}
                        />
                        <span>{opt}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Unfit Criteria Checkboxes */}
              <div style={{ textAlign: 'left' }}>
                <label className="form-label" style={{ color: 'hsl(var(--danger))', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <AlertTriangle size={14} />
                  조직 비합치 요인 (LS Unfit 경고)
                </label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.35rem' }}>
                  {UNFIT_CRITERIA_OPTIONS.map((opt) => {
                    const isChecked = selectedUnfit.includes(opt);
                    return (
                      <div 
                        key={opt} 
                        onClick={() => handleUnfitCheckbox(opt)}
                        className={`checkbox-label ${isChecked ? 'checked-unfit' : ''}`}
                        style={{ padding: '0.4rem 0.6rem' }}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {}}
                          className="checkbox-input"
                          style={{ accentColor: 'hsl(var(--danger))' }}
                        />
                        <span>{opt}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Feedback Comments */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">종합 평가 코멘트</label>
                <textarea
                  placeholder="강사의 교수법, 교재 품질, 학습자 반응 및 조직 부합도에 대한 상세 의견을 적어주십시오..."
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  className="form-textarea"
                />
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.75rem', marginTop: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <Plus size={16} />
                출강 평가 등록
              </button>

            </form>

          </div>

        </div>

      </div>
    </div>
  );
}
