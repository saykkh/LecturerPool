import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import InstructorList from './components/InstructorList';
import InstructorModal from './components/InstructorModal';
import { 
  Award, 
  Users, 
  TrendingUp, 
  Sun, 
  Moon, 
  Plus, 
  X,
  UserCheck,
  Download,
  Upload,
  ShieldAlert
} from 'lucide-react';
import {
  getInstructors,
  addInstructor,
  updateInstructor,
  exportToCSV,
  exportToJSON,
  importFromJSON
} from './utils/storage';

const AVAILABLE_AREAS = ["DX", "AI", "Leadership", "ESG", "Global Business", "기타"];

function App() {
  // 1. Core States
  const [instructors, setInstructors] = useState([]);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined" && window.localStorage) {
      const saved = localStorage.getItem('dark_mode');
      return saved === 'true';
    }
    return false;
  });

  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' or 'pool'
  const [selectedInstructor, setSelectedInstructor] = useState(null);
  const [isRegistering, setIsRegistering] = useState(false);

  // Registration Form States
  const [regName, setRegName] = useState('');
  const [regAffiliation, setRegAffiliation] = useState('');
  const [regPosition, setRegPosition] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regAreas, setRegAreas] = useState([]);
  const [regStatus, setRegStatus] = useState('Under Review');
  const [regFitEvaluation, setRegFitEvaluation] = useState('');
  const [regError, setRegError] = useState('');

  // 2. Load instructors from local storage on mount
  useEffect(() => {
    setInstructors(getInstructors());
  }, []);

  // 3. Synchronize dark/light theme
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    if (typeof window !== "undefined" && window.localStorage) {
      localStorage.setItem('dark_mode', darkMode);
    }
  }, [darkMode]);

  // 4. Evaluation Add Handler
  const handleAddEvaluation = (instructorId, newLecture, selectedFit, selectedUnfit) => {
    // Fetch latest instructors
    const currentInstructors = getInstructors();
    const instIndex = currentInstructors.findIndex(ins => ins.id === instructorId);
    
    if (instIndex !== -1) {
      const ins = currentInstructors[instIndex];
      const updatedHistory = [...(ins.lectureHistory || []), newLecture];
      
      // Merge selected fit tags uniquely
      const mergedFitTags = Array.from(new Set([...(ins.fitTags || []), ...selectedFit]));
      // Merge selected unfit tags uniquely
      const mergedUnfitTags = Array.from(new Set([...(ins.unfitTags || []), ...selectedUnfit]));
      
      const updatedData = {
        lectureHistory: updatedHistory,
        fitTags: mergedFitTags,
        unfitTags: mergedUnfitTags
      };

      // Call storage update (recalculates average automatically)
      const updatedInst = updateInstructor(instructorId, updatedData);
      
      // Update states
      const refreshedList = getInstructors();
      setInstructors(refreshedList);
      
      // Refresh modal detailed view
      setSelectedInstructor(updatedInst);
    }
  };

  // 5. Change Verification Status
  const handleChangeStatus = (instructorId, newStatus) => {
    const updatedInst = updateInstructor(instructorId, { status: newStatus });
    setInstructors(getInstructors());
    setSelectedInstructor(updatedInst);
  };

  // 6. Registration Form Handler
  const handleRegisterInstructor = (e) => {
    e.preventDefault();
    if (!regName.trim() || !regAffiliation.trim() || !regEmail.trim()) {
      setRegError('필수 입력 항목(*강사명, *소속사, *이메일)을 채워주십시오.');
      return;
    }
    if (regAreas.length === 0) {
      setRegError('최소 하나의 강의 분야를 선택해 주십시오.');
      return;
    }
    setRegError('');

    const newIns = {
      name: regName.trim(),
      affiliation: regAffiliation.trim(),
      position: regPosition.trim() || '강사',
      contact: {
        email: regEmail.trim(),
        phone: regPhone.trim() || '미기입'
      },
      lectureAreas: regAreas,
      status: regStatus,
      fitEvaluation: regFitEvaluation.trim() || '검증 심사 대기 중입니다.',
      fitTags: [],
      unfitTags: [],
      lectureHistory: []
    };

    addInstructor(newIns);
    
    // Refresh states
    setInstructors(getInstructors());
    setIsRegistering(false);

    // Reset Form
    setRegName('');
    setRegAffiliation('');
    setRegPosition('');
    setRegEmail('');
    setRegPhone('');
    setRegAreas([]);
    setRegStatus('Under Review');
    setRegFitEvaluation('');
  };

  // Checkbox toggle for registration areas
  const handleAreaCheckbox = (area) => {
    if (regAreas.includes(area)) {
      setRegAreas(regAreas.filter(a => a !== area));
    } else {
      setRegAreas([...regAreas, area]);
    }
  };

  // 7. CSV Export
  const handleExportCSV = () => {
    const csvContent = exportToCSV(instructors);
    const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' }); // Add UTF-8 BOM for Excel Korean support
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `LS_Instructor_Pool_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 8. JSON Export
  const handleExportJSON = () => {
    const jsonContent = exportToJSON(instructors);
    const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `LS_Instructor_Pool_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 9. JSON Import
  const handleImportJSON = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const validatedPool = importFromJSON(event.target.result);
        setInstructors(validatedPool);
        alert("성공적으로 강사 데이터를 가져왔습니다!");
      } catch (err) {
        alert("가져오기 실패: " + err.message);
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // Reset file input
  };

  return (
    <div id="app-container">
      
      {/* App Header */}
      <header className="app-header glass-panel">
        <div className="app-title-section">
          <div className="logo-icon">
            <UserCheck size={24} />
          </div>
          <div style={{ textAlign: 'left' }}>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, color: 'hsl(var(--text-primary))' }}>
              LS 출강 강사 검증/관리 시스템
            </h1>
            <p className="text-xs text-muted-color" style={{ margin: 0 }}>LS Group L&D Instructor Pool Management & Fit Verification</p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* Backup / Export actions */}
          <div style={{ display: 'flex', gap: '0.35rem' }}>
            <button onClick={handleExportCSV} className="btn btn-outline btn-sm" title="Excel/CSV로 내보내기">
              <Download size={14} />
              CSV 내보내기
            </button>
            <button onClick={handleExportJSON} className="btn btn-outline btn-sm" title="JSON 백업 생성">
              JSON 백업
            </button>
            <label className="btn btn-outline btn-sm" style={{ cursor: 'pointer', margin: 0 }} title="JSON 백업에서 복구">
              <Upload size={14} />
              복구하기
              <input 
                type="file" 
                accept=".json" 
                onChange={handleImportJSON} 
                style={{ display: 'none' }} 
              />
            </label>
          </div>

          {/* Theme mode toggle */}
          <button 
            onClick={() => setDarkMode(!darkMode)} 
            className="btn btn-outline btn-icon-only"
            title="테마 토글 (라이트/다크)"
            style={{ borderRadius: '9999px' }}
          >
            {darkMode ? <Sun size={18} style={{ color: 'orange' }} /> : <Moon size={18} />}
          </button>
          
          {/* Add New Instructor */}
          <button onClick={() => setIsRegistering(true)} className="btn btn-primary">
            <Plus size={18} />
            신규 강사 등록
          </button>
        </div>
      </header>

      {/* Tabs */}
      <nav className="tabs-container">
        <button 
          onClick={() => setActiveTab('dashboard')} 
          className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
        >
          <TrendingUp size={18} />
          대시보드 및 분석지표
        </button>
        <button 
          onClick={() => setActiveTab('pool')} 
          className={`tab-btn ${activeTab === 'pool' ? 'active' : ''}`}
        >
          <Users size={18} />
          강사 Pool 관리 리스트 ({instructors.length}명)
        </button>
      </nav>

      {/* Main Container */}
      <main style={{ flexGrow: 1 }}>
        {activeTab === 'dashboard' ? (
          <Dashboard instructors={instructors} />
        ) : (
          <InstructorList 
            instructors={instructors} 
            onSelectInstructor={setSelectedInstructor} 
          />
        )}
      </main>

      {/* Modal 1: Detailed Profile & Evaluation timeline */}
      {selectedInstructor && (
        <InstructorModal
          instructor={selectedInstructor}
          onClose={() => setSelectedInstructor(null)}
          onAddEvaluation={handleAddEvaluation}
          onChangeStatus={handleChangeStatus}
        />
      )}

      {/* Modal 2: Register New Instructor Modal */}
      {isRegistering && (
        <div className="modal-overlay" onClick={() => setIsRegistering(false)}>
          <div 
            className="modal-content" 
            style={{ maxWidth: '550px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex-between" style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid hsl(var(--border))', backgroundColor: 'hsl(var(--bg-secondary))' }}>
              <h3 className="text-h3" style={{ fontSize: '1.1rem', margin: 0 }}>신규 강사 Pool 등록</h3>
              <button onClick={() => setIsRegistering(false)} className="btn btn-outline btn-icon-only" style={{ borderRadius: '9999px', padding: '0.35rem' }}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleRegisterInstructor} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {regError && (
                <div style={{ backgroundColor: 'hsl(var(--danger-bg))', border: '1px solid hsl(var(--danger-border))', color: 'hsl(var(--danger))', padding: '0.5rem 0.75rem', borderRadius: '4px', fontSize: '0.8125rem', display: 'flex', alignItems: 'center', gap: '0.5rem', textAlign: 'left' }}>
                  <ShieldAlert size={14} />
                  <span>{regError}</span>
                </div>
              )}

              {/* Name & Affiliation */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">강사명 *</label>
                  <input
                    type="text"
                    placeholder="예: 홍길동"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">소속사 *</label>
                  <input
                    type="text"
                    placeholder="예: 한국AI연구소"
                    value={regAffiliation}
                    onChange={(e) => setRegAffiliation(e.target.value)}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              {/* Position & Email */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">직책</label>
                  <input
                    type="text"
                    placeholder="예: 대표, 수석컨설턴트, 교수"
                    value={regPosition}
                    onChange={(e) => setRegPosition(e.target.value)}
                    className="form-input"
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">이메일 *</label>
                  <input
                    type="email"
                    placeholder="example@mail.com"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">연락처</label>
                <input
                  type="text"
                  placeholder="010-XXXX-XXXX"
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  className="form-input"
                />
              </div>

              {/* Lecture Areas Checkboxes */}
              <div style={{ textAlign: 'left' }}>
                <label className="form-label">교육 강의 전문 분야 * (중복 선택 가능)</label>
                <div className="checkbox-grid" style={{ marginTop: '0.35rem' }}>
                  {AVAILABLE_AREAS.map(area => {
                    const isChecked = regAreas.includes(area);
                    return (
                      <div 
                        key={area}
                        onClick={() => handleAreaCheckbox(area)}
                        className={`checkbox-label ${isChecked ? 'checked-fit' : ''}`}
                        style={{ padding: '0.4rem 0.6rem' }}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {}} // click on div controls state
                          className="checkbox-input"
                        />
                        <span>{area}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Initial Status */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">초기 강사 판정 상태</label>
                <select
                  value={regStatus}
                  onChange={(e) => setRegStatus(e.target.value)}
                  className="form-select"
                >
                  <option value="Under Review">검증 진행중 (Under Review)</option>
                  <option value="Verified">검증 완료 (Verified / Fit)</option>
                  <option value="Warning">주의 관리대상 (Warning / Unfit)</option>
                </select>
              </div>

              {/* Fit Evaluation Summary */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">최초 검증 의견</label>
                <textarea
                  placeholder="강사 소개 및 섭외 검토 사유, 혹은 간략한 심사평을 적어주십시오..."
                  value={regFitEvaluation}
                  onChange={(e) => setRegFitEvaluation(e.target.value)}
                  className="form-textarea"
                />
              </div>

              {/* Form Controls */}
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                <button 
                  type="button" 
                  onClick={() => setIsRegistering(false)} 
                  className="btn btn-outline" 
                  style={{ flex: 1 }}
                >
                  취소
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ flex: 2 }}
                >
                  강사 등록 완료
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer style={{ borderTop: '1px solid hsl(var(--border))', padding: '1.5rem 0', marginTop: '3rem', textAlign: 'center' }}>
        <p className="text-xs text-muted-color">
          &copy; {new Date().getFullYear()} LS Group Learning & Development Center. All rights reserved (Internal Use Only).
        </p>
      </footer>

    </div>
  );
}

export default App;
