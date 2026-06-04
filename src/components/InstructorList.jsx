import React, { useState, useMemo } from 'react';
import { 
  Search, 
  LayoutGrid, 
  List, 
  Star, 
  Phone, 
  Mail, 
  CheckCircle,
  Clock, 
  AlertTriangle, 
  Eye,
  FilterX
} from 'lucide-react';

export default function InstructorList({ instructors, onSelectInstructor }) {
  // 1. Local states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedFitTag, setSelectedFitTag] = useState('All');
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'grid'

  // 2. Extract unique areas and fit tags for filters
  const uniqueAreas = useMemo(() => {
    const areas = instructors.flatMap(ins => ins.lectureAreas || []);
    return ['All', ...new Set(areas)];
  }, [instructors]);

  const uniqueFitTags = useMemo(() => {
    const tags = [];
    instructors.forEach(ins => {
      (ins.fitTags || []).forEach(tag => {
        if (!tags.includes(tag)) tags.push(tag);
      });
    });
    return ['All', ...tags];
  }, [instructors]);

  // 3. Filtered instructor list
  const filteredInstructors = useMemo(() => {
    return instructors.filter(ins => {
      const query = searchQuery.toLowerCase();
      
      const matchesSearch = 
        ins.name.toLowerCase().includes(query) ||
        (ins.affiliation && ins.affiliation.toLowerCase().includes(query)) ||
        (ins.contact?.email && ins.contact.email.toLowerCase().includes(query)) ||
        (ins.lectureAreas || []).some(area => area.toLowerCase().includes(query));

      const matchesArea = selectedArea === 'All' || (ins.lectureAreas || []).includes(selectedArea);
      const matchesStatus = selectedStatus === 'All' || ins.status === selectedStatus;
      
      const matchesFitTag = selectedFitTag === 'All' || (ins.fitTags || []).includes(selectedFitTag);

      return matchesSearch && matchesArea && matchesStatus && matchesFitTag;
    });
  }, [instructors, searchQuery, selectedArea, selectedStatus, selectedFitTag]);

  // Helper: Status badge
  const renderStatusBadge = (status) => {
    switch (status) {
      case 'Verified':
        return (
          <span className="badge badge-success">
            <CheckCircle size={12} />
            검증 완료 (Fit)
          </span>
        );
      case 'Under Review':
        return (
          <span className="badge badge-warning">
            <Clock size={12} />
            검증 진행중
          </span>
        );
      case 'Warning':
        return (
          <span className="badge badge-danger">
            <AlertTriangle size={12} />
            주의 (Unfit 감지)
          </span>
        );
      default:
        return (
          <span className="badge badge-muted">
            <Clock size={12} />
            대기중
          </span>
        );
    }
  };

  // Helper: Star ratings
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.45; // custom rounding

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} size={14} fill="currentColor" stroke="none" />);
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(
          <span key={i} style={{ position: 'relative', display: 'inline-block', width: '14px', height: '14px' }}>
            <Star size={14} style={{ color: 'hsl(var(--border))' }} />
            <span style={{ position: 'absolute', top: 0, left: 0, width: '50%', overflow: 'hidden', color: '#fbbf24' }}>
              <Star size={14} fill="currentColor" stroke="none" />
            </span>
          </span>
        );
      } else {
        stars.push(<Star key={i} size={14} style={{ color: 'hsl(var(--border))' }} />);
      }
    }
    return (
      <div className="stars-display" title={`${rating}점`}>
        {stars}
        <span className="text-xs text-muted-color" style={{ marginLeft: '4px', fontWeight: 600 }}>({rating.toFixed(2)})</span>
      </div>
    );
  };

  // Reset all filters
  const resetFilters = () => {
    setSearchQuery('');
    setSelectedArea('All');
    setSelectedStatus('All');
    setSelectedFitTag('All');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      
      {/* Filter panel */}
      <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        
        {/* Row 1: Search & View modes */}
        <div className="flex-between" style={{ flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: '280px' }}>
            <span style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--text-muted))', display: 'flex', alignItems: 'center' }}>
              <Search size={18} />
            </span>
            <input
              type="text"
              placeholder="강사명, 소속사, 메일 주소 또는 강의 분야 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="form-input"
              style={{ paddingLeft: '2.5rem' }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              onClick={() => setViewMode('table')}
              className={`btn btn-outline btn-icon-only ${viewMode === 'table' ? 'active' : ''}`}
              title="테이블 뷰"
              style={viewMode === 'table' ? { backgroundColor: 'hsl(var(--secondary))', borderColor: 'hsl(var(--primary))' } : {}}
            >
              <List size={18} />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`btn btn-outline btn-icon-only ${viewMode === 'grid' ? 'active' : ''}`}
              title="카드 그리드 뷰"
              style={viewMode === 'grid' ? { backgroundColor: 'hsl(var(--secondary))', borderColor: 'hsl(var(--primary))' } : {}}
            >
              <LayoutGrid size={18} />
            </button>
          </div>
        </div>

        {/* Row 2: Filter selectors */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', alignItems: 'end' }}>
          
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">강의 세부 분야 (Specialty)</label>
            <select
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              className="form-select"
            >
              {uniqueAreas.map(area => (
                <option key={area} value={area}>{area === 'All' ? '전체 분야' : area}</option>
              ))}
            </select>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">HR 검증 상태 (Status)</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="form-select"
            >
              <option value="All">전체 상태</option>
              <option value="Verified">검증 완료 (Verified)</option>
              <option value="Under Review">검증 진행중 (Under Review)</option>
              <option value="Warning">주의 관리대상 (Warning)</option>
            </select>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">조직 합치 요인 (Fit Tags)</label>
            <select
              value={selectedFitTag}
              onChange={(e) => setSelectedFitTag(e.target.value)}
              className="form-select"
            >
              {uniqueFitTags.map(tag => (
                <option key={tag} value={tag}>{tag === 'All' ? '전체 적합 요인' : tag}</option>
              ))}
            </select>
          </div>

          {/* Reset Filters button */}
          {(searchQuery || selectedArea !== 'All' || selectedStatus !== 'All' || selectedFitTag !== 'All') && (
            <button 
              onClick={resetFilters} 
              className="btn btn-secondary text-sm"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: '40px' }}
            >
              <FilterX size={16} />
              필터 초기화
            </button>
          )}

        </div>

      </div>

      {/* Results Header */}
      <div className="flex-between" style={{ padding: '0 0.5rem' }}>
        <p className="text-sm text-secondary-color" style={{ fontWeight: 600 }}>
          총 {instructors.length}명 중 {filteredInstructors.length}명의 강사가 조회되었습니다.
        </p>
      </div>

      {/* Empty State */}
      {filteredInstructors.length === 0 && (
        <div className="glass-panel flex-center" style={{ flexDirection: 'column', padding: '4rem 2rem', gap: '1rem' }}>
          <div style={{ color: 'hsl(var(--text-muted))' }}>
            <Search size={48} strokeWidth={1.5} />
          </div>
          <div style={{ textAlign: 'center' }}>
            <p className="text-h3" style={{ marginBottom: '0.25rem' }}>검색 결과가 없습니다</p>
            <p className="text-sm text-muted-color">키워드나 필터링 조건을 다시 확인해 주십시오.</p>
          </div>
          <button onClick={resetFilters} className="btn btn-primary btn-sm">
            필터 및 검색 초기화
          </button>
        </div>
      )}

      {/* List Layouts */}
      {filteredInstructors.length > 0 && (
        viewMode === 'table' ? (
          /* TABLE VIEW */
          <div className="table-container glass-panel">
            <table className="table">
              <thead>
                <tr>
                  <th>강사 프로필 (강사명/소속)</th>
                  <th>강의 분야</th>
                  <th>평균 평점</th>
                  <th>조직 적합 요인 (Fit)</th>
                  <th>검증 상태</th>
                  <th style={{ textAlign: 'right' }}>관리 및 상세</th>
                </tr>
              </thead>
              <tbody>
                {filteredInstructors.map((ins) => {
                  return (
                    <tr key={ins.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textAlign: 'left' }}>
                          <div style={{ 
                            width: '40px', 
                            height: '40px', 
                            borderRadius: '9999px', 
                            backgroundColor: 'hsl(var(--secondary))', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center', 
                            fontWeight: 700,
                            color: 'hsl(var(--primary))',
                            border: '1px solid hsl(var(--border))'
                          }}>
                            {ins.name.slice(0, 2)}
                          </div>
                          <div>
                            <p style={{ fontWeight: 600, color: 'hsl(var(--text-primary))', margin: 0 }}>{ins.name}</p>
                            <p className="text-xs text-muted-color" style={{ margin: 0 }}>
                              {ins.affiliation} · {ins.position}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                          {(ins.lectureAreas || []).map(area => (
                            <span key={area} className="badge badge-muted" style={{ fontSize: '10px', padding: '0.1rem 0.35rem' }}>{area}</span>
                          ))}
                        </div>
                      </td>
                      <td>
                        {renderStars(ins.avgScore)}
                      </td>
                      <td>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', maxWidth: '250px', justifyContent: 'flex-start' }}>
                          {(ins.fitTags || []).slice(0, 2).map(tag => (
                            <span key={tag} className="badge badge-success" style={{ fontSize: '10px', padding: '0.15rem 0.4rem' }}>
                              {tag}
                            </span>
                          ))}
                          {(ins.fitTags || []).length > 2 && (
                            <span className="badge badge-muted" style={{ fontSize: '10px', padding: '0.15rem 0.4rem' }} title={(ins.fitTags || []).slice(2).join(', ')}>
                              +{(ins.fitTags || []).length - 2}개 더보기
                            </span>
                          )}
                          {(ins.fitTags || []).length === 0 && (
                            <span className="text-xs text-muted-color">평가 데이터 없음</span>
                          )}
                        </div>
                      </td>
                      <td>
                        {renderStatusBadge(ins.status)}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <button 
                          onClick={() => onSelectInstructor(ins)} 
                          className="btn btn-outline btn-sm"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                        >
                          <Eye size={12} />
                          상세/검증하기
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          /* CARD GRID VIEW */
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
            {filteredInstructors.map((ins) => {
              return (
                <div key={ins.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
                  
                  {/* Card Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ 
                        width: '46px', 
                        height: '46px', 
                        borderRadius: '9999px', 
                        backgroundColor: 'hsl(var(--secondary))', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        fontWeight: 700,
                        color: 'hsl(var(--primary))',
                        border: '1px solid hsl(var(--border))',
                        fontSize: '1.1rem'
                      }}>
                        {ins.name.slice(0, 2)}
                      </div>
                      <div style={{ textAlign: 'left' }}>
                        <h4 className="text-h3" style={{ fontSize: '1rem', fontWeight: 700, margin: 0 }}>{ins.name}</h4>
                        <span className="text-xs text-muted-color">{ins.affiliation} · {ins.position}</span>
                      </div>
                    </div>
                    {renderStatusBadge(ins.status)}
                  </div>

                  {/* Specialty tag badges */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', marginBottom: '0.75rem', justifyContent: 'flex-start' }}>
                    {(ins.lectureAreas || []).map(area => (
                      <span key={area} className="badge badge-muted" style={{ fontSize: '10px' }}>{area}</span>
                    ))}
                  </div>

                  {/* Contact details */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginBottom: '1rem', fontSize: '0.8125rem', color: 'hsl(var(--text-secondary))', textAlign: 'left' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Mail size={12} className="text-muted-color" />
                      <span>{ins.contact?.email || '이메일 없음'}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Phone size={12} className="text-muted-color" />
                      <span>{ins.contact?.phone || '연락처 없음'}</span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div style={{ borderBottom: '1px solid hsl(var(--border))', marginBottom: '1rem' }} />

                  {/* Ratings & Tags section */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flexGrow: 1, textAlign: 'left', marginBottom: '1.25rem' }}>
                    <div>
                      <span className="text-xs text-muted-color" style={{ fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>출강 평점</span>
                      {renderStars(ins.avgScore)}
                    </div>

                    {/* Fit & Unfit Tags list */}
                    <div>
                      <span className="text-xs text-muted-color" style={{ fontWeight: 600, display: 'block', marginBottom: '0.35rem' }}>검증된 조직 적합 속성</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                        {(ins.fitTags || []).map(tag => (
                          <span key={tag} className="badge badge-success" style={{ fontSize: '10px' }}>
                            {tag}
                          </span>
                        ))}
                        {(ins.unfitTags || []).map(tag => (
                          <span key={tag} className="badge badge-danger" style={{ fontSize: '10px' }}>
                            {tag}
                          </span>
                        ))}
                        {(ins.fitTags || []).length === 0 && (ins.unfitTags || []).length === 0 && (
                          <span className="text-xs text-muted-color">평가 및 태깅 내역이 없습니다.</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button 
                    onClick={() => onSelectInstructor(ins)} 
                    className="btn btn-primary"
                    style={{ width: '100%', marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    상세 및 검증/평가 입력
                  </button>

                </div>
              );
            })}
          </div>
        )
      )}

    </div>
  );
}
