import React from 'react';
import { 
  Users, 
  CheckCircle, 
  Star, 
  Award, 
  TrendingUp, 
  AlertTriangle,
  BookOpen,
  HelpCircle
} from 'lucide-react';

export default function Dashboard({ instructors }) {
  // 1. Calculations
  const totalPool = instructors.length;
  
  const verifiedCount = instructors.filter(ins => ins.status === 'Verified').length;
  const underReviewCount = instructors.filter(ins => ins.status === 'Under Review').length;
  const warningCount = instructors.filter(ins => ins.status === 'Warning').length;
  
  const verificationRate = totalPool > 0 ? Math.round((verifiedCount / totalPool) * 100) : 0;
  
  // Calculate average rating based on avgScore
  const scores = instructors.map(ins => ins.avgScore).filter(s => s > 0);
  const avgRating = scores.length > 0 
    ? (scores.reduce((sum, s) => sum + s, 0) / scores.length).toFixed(2)
    : '0.00';

  // Calculate Fit Ratio based on fitTags and unfitTags
  let totalFitTagsCount = 0;
  let totalUnfitTagsCount = 0;
  
  const fitTagCounts = {};
  const unfitTagCounts = {};

  instructors.forEach(ins => {
    (ins.fitTags || []).forEach(tag => {
      totalFitTagsCount++;
      fitTagCounts[tag] = (fitTagCounts[tag] || 0) + 1;
    });
    (ins.unfitTags || []).forEach(tag => {
      totalUnfitTagsCount++;
      unfitTagCounts[tag] = (unfitTagCounts[tag] || 0) + 1;
    });
  });

  const totalTags = totalFitTagsCount + totalUnfitTagsCount;
  const fitPercentage = totalTags > 0 
    ? Math.round((totalFitTagsCount / totalTags) * 100) 
    : 0;

  // Rating Buckets: 4.5-5.0, 4.0-4.5, 3.5-4.0, 3.0-3.5, < 3.0
  const ratingBuckets = {
    '4.5 - 5.0': 0,
    '4.0 - 4.5': 0,
    '3.5 - 4.0': 0,
    '3.0 - 3.5': 0,
    '< 3.0': 0
  };

  instructors.forEach(ins => {
    const s = ins.avgScore;
    if (s >= 4.5) ratingBuckets['4.5 - 5.0']++;
    else if (s >= 4.0) ratingBuckets['4.0 - 4.5']++;
    else if (s >= 3.5) ratingBuckets['3.5 - 4.0']++;
    else if (s >= 3.0) ratingBuckets['3.0 - 3.5']++;
    else ratingBuckets['< 3.0']++;
  });

  const maxBucketValue = Math.max(...Object.values(ratingBuckets), 1);

  // Get Top Fit & Unfit Criteria (Korean)
  const topFitCriteria = Object.entries(fitTagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);
    
  const topUnfitCriteria = Object.entries(unfitTagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  // Radial chart calculations
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (fitPercentage / 100) * circumference;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* 4 Metrics Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
        
        {/* Metric 1: Total Pool */}
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textAlign: 'left' }}>
          <div style={{ padding: '0.75rem', backgroundColor: 'rgba(59, 130, 246, 0.1)', color: 'hsl(var(--primary))', borderRadius: 'var(--radius-sm)' }}>
            <Users size={24} />
          </div>
          <div>
            <p className="text-xs text-muted-color" style={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>누적 강사 Pool</p>
            <p className="text-h2" style={{ marginTop: '0.25rem' }}>{totalPool}명</p>
          </div>
        </div>

        {/* Metric 2: Verification Rate */}
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textAlign: 'left' }}>
          <div style={{ padding: '0.75rem', backgroundColor: 'hsl(var(--success-bg))', color: 'hsl(var(--success))', borderRadius: 'var(--radius-sm)' }}>
            <CheckCircle size={24} />
          </div>
          <div>
            <p className="text-xs text-muted-color" style={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>검증 완료율 (Verified)</p>
            <p className="text-h2" style={{ marginTop: '0.25rem' }}>{verificationRate}% <span className="text-xs text-muted-color" style={{ fontWeight: 400 }}>({verifiedCount}명)</span></p>
          </div>
        </div>

        {/* Metric 3: Avg Score */}
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textAlign: 'left' }}>
          <div style={{ padding: '0.75rem', backgroundColor: 'rgba(251, 191, 36, 0.1)', color: 'orange', borderRadius: 'var(--radius-sm)' }}>
            <Star size={24} />
          </div>
          <div>
            <p className="text-xs text-muted-color" style={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>전체 강사 평균 평점</p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginTop: '0.25rem' }}>
              <span className="text-h2">{avgRating}</span>
              <span className="text-xs text-muted-color">/ 5.0</span>
            </div>
          </div>
        </div>

        {/* Metric 4: Fit Ratio */}
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textAlign: 'left' }}>
          <div style={{ padding: '0.75rem', backgroundColor: 'hsl(var(--success-bg))', color: 'hsl(var(--success))', borderRadius: 'var(--radius-sm)' }}>
            <Award size={24} />
          </div>
          <div>
            <p className="text-xs text-muted-color" style={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>조직 적합(Fit) 속성 비율</p>
            <p className="text-h2" style={{ marginTop: '0.25rem' }}>{fitPercentage}%</p>
          </div>
        </div>

      </div>

      {/* Warning Alert Panel if there are warned instructors */}
      {warningCount > 0 && (
        <div className="glass-panel" style={{ padding: '1rem 1.25rem', borderLeft: '4px solid hsl(var(--danger))', backgroundColor: 'hsl(var(--danger-bg))', display: 'flex', alignItems: 'center', gap: '0.75rem', textAlign: 'left' }}>
          <AlertTriangle size={20} style={{ color: 'hsl(var(--danger))', flexShrink: 0 }} />
          <div>
            <p className="text-sm font-semibold" style={{ color: 'hsl(var(--danger))' }}>조직 부적합 요소로 인해 주의가 필요한 강사가 존재합니다.</p>
            <p className="text-xs text-secondary-color" style={{ marginTop: '0.125rem' }}>총 <strong>{warningCount}명</strong>의 강사가 '주의(Warning)' 상태로 등록되어 있습니다. 강사 풀 리스트에서 세부 비합치(Unfit) 사유를 확인해 보십시오.</p>
          </div>
        </div>
      )}

      {/* Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '1.25rem' }}>
        
        {/* Radial Progress Chart for LS Fit */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="flex-between">
            <h3 className="text-h3" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <TrendingUp size={18} style={{ color: 'hsl(var(--success))' }} />
              LS 조직 적합성(Fit) 지표 분석
            </h3>
            <span className="badge badge-success">{fitPercentage}% Fit</span>
          </div>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-around', gap: '1rem', padding: '1rem 0' }}>
            {/* SVG Radial Chart */}
            <div style={{ position: 'relative', width: '150px', height: '150px' }}>
              <svg width="150" height="150" viewBox="0 0 150 150">
                {/* Background circle */}
                <circle 
                  cx="75" 
                  cy="75" 
                  r={radius} 
                  fill="transparent" 
                  stroke="hsl(var(--border))" 
                  strokeWidth="12" 
                />
                {/* Progress circle */}
                <circle 
                  cx="75" 
                  cy="75" 
                  r={radius} 
                  fill="transparent" 
                  stroke="hsl(var(--success))" 
                  strokeWidth="12" 
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  transform="rotate(-90 75 75)"
                  style={{ transition: 'stroke-dashoffset 0.8s ease-in-out' }}
                />
              </svg>
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{ fontSize: '1.75rem', fontWeight: 700, color: 'hsl(var(--success))' }}>{fitPercentage}%</span>
                <span className="text-xs text-muted-color" style={{ fontWeight: 500 }}>적합도 지수</span>
              </div>
            </div>

            {/* Top Fit Breakdown */}
            <div style={{ flex: 1, minWidth: '220px', display: 'flex', flexDirection: 'column', gap: '0.75rem', textAlign: 'left' }}>
              <p className="text-sm" style={{ color: 'hsl(var(--text-secondary))', fontWeight: 600 }}>주요 조직 합치(Fit) 요인</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {topFitCriteria.length > 0 ? (
                  topFitCriteria.map(([tag, count]) => (
                    <div key={tag} className="flex-between text-xs" style={{ padding: '0.35rem 0.5rem', backgroundColor: 'hsl(var(--success-bg))', border: '1px solid hsl(var(--success-border))', borderRadius: '4px' }}>
                      <span style={{ color: 'hsl(var(--success))', fontWeight: 500 }}>{tag}</span>
                      <span style={{ color: 'hsl(var(--success))', fontWeight: 700 }}>{count}회 누적</span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-muted-color">등록된 적합성 데이터가 없습니다.</p>
                )}
              </div>
            </div>
          </div>
          
          <div style={{ borderTop: '1px solid hsl(var(--border))', paddingTop: '0.75rem' }}>
            <p className="text-xs text-muted-color" style={{ textAlign: 'left' }}>
              * 강사 풀 전체에 부여된 LS 조직 적합(Fit) 속성 태그 수 대비 부적합(Unfit) 속성 태그 수의 비율입니다.
            </p>
          </div>
        </div>

        {/* Rating Distribution Bar Chart */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="flex-between">
            <h3 className="text-h3" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BookOpen size={18} style={{ color: 'hsl(var(--primary))' }} />
              강사 평균 평점 분포도
            </h3>
            <span className="text-xs text-muted-color">구간별 강사 인원 수</span>
          </div>

          <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '150px', padding: '0.5rem 0' }}>
            {/* SVG Custom Bar Chart */}
            <div style={{ width: '100%', height: '140px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '1rem', paddingBottom: '1.25rem', borderBottom: '1px solid hsl(var(--border))' }}>
              {Object.entries(ratingBuckets).map(([bucket, count]) => {
                const percentHeight = count > 0 ? Math.max((count / maxBucketValue) * 100, 8) : 0;
                
                return (
                  <div key={bucket} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', position: 'relative' }}>
                    {count > 0 && (
                      <span className="text-xs font-bold" style={{ position: 'absolute', bottom: `calc(${percentHeight}% + 4px)`, backgroundColor: 'hsl(var(--primary))', color: 'white', padding: '2px 6px', borderRadius: '4px', fontSize: '10px', zIndex: 10 }}>
                        {count}명
                      </span>
                    )}
                    <div style={{
                      width: '100%',
                      height: `${percentHeight}%`,
                      backgroundColor: count > 0 ? 'hsl(var(--primary))' : 'hsl(var(--border))',
                      borderRadius: '4px 4px 0 0',
                      transition: 'height 0.5s ease-out, background-color 0.2s',
                      opacity: count > 0 ? 0.85 : 0.4,
                      cursor: 'pointer'
                    }} 
                    onMouseEnter={(e) => { e.currentTarget.style.opacity = '1'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.opacity = '0.85'; }}
                    />
                    <span className="text-xs text-muted-color" style={{ position: 'absolute', top: '100%', marginTop: '6px', whiteSpace: 'nowrap', fontSize: '10px', fontWeight: 600 }}>
                      {bucket}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* List of Concerns (Unfit Tags) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'left' }}>
            <p className="text-xs font-semibold text-muted-color" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <AlertTriangle size={14} style={{ color: 'hsl(var(--warning))' }} />
              주요 경고/비합치(Unfit) 감지 요소
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {topUnfitCriteria.length > 0 ? (
                topUnfitCriteria.map(([tag, count]) => (
                  <span key={tag} className="badge badge-danger" style={{ fontSize: '10px', padding: '0.2rem 0.5rem' }}>
                    {tag} ({count}회 감지)
                  </span>
                ))
              ) : (
                <span className="text-xs text-muted-color">현재 감지된 비합치 요소가 없습니다. 우수한 강사 풀이 유지되고 있습니다.</span>
              )}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
