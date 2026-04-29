-- ═══════════════════════════════════════════════════════
--  포트폴리오 DB 초기 데이터 (Supabase SQL Editor에서 실행)
-- ═══════════════════════════════════════════════════════

-- projects 테이블 초기 데이터
INSERT INTO projects (title, description, tags, category, status, demo_url, year, sort_order) VALUES
(
  '도시가스 커버리지 대시보드',
  '전국 도시가스 보급률 데이터를 시각화한 인터랙티브 Streamlit 대시보드. 지역별 보급률, 연도별 추이, 주요 공급사 현황을 지도 기반으로 제공.',
  'Python,Streamlit,Pandas,Plotly,데이터시각화',
  '데이터 분석', 'live',
  'https://korea-citygas-coverage-dashboard.streamlit.app',
  2024, 1
),
(
  'LNG/LPG 가격 예측 시스템',
  '지정학적 리스크 시나리오별 LNG·LPG 수입 가격 예측. XGBoost, Random Forest, Holt 지수평활 앙상블 모델 활용.',
  'Python,XGBoost,scikit-learn,Streamlit,Google Sheets',
  '머신러닝', 'live', NULL, 2025, 2
),
(
  '거북선 프로젝트 (GEO-TURTLE 01)',
  '이순신 장군의 거북선 컨셉을 우주 태양광 발전 위성(SBSP)으로 재해석한 창의 프로젝트. AI 이미지/영상 생성 및 시나리오 기획.',
  'Midjourney,Kling AI,Veo 3,RunwayML,창의기획',
  'AI 크리에이티브', 'dev', NULL, 2025, 3
),
(
  '가스 매출 데이터 파이프라인',
  '월별 도시가스 과금 CSV 처리 → BigQuery 적재 → Streamlit 리포트 자동화. CP949 인코딩 처리, GCS 연동, 배치 업로드 포함.',
  'Python,BigQuery,GCS,Pandas,Streamlit',
  '데이터 엔지니어링', 'live', NULL, 2024, 4
),
(
  '이상기온 판단 시스템',
  'KOGAS 공급 계약 기준에 연동한 이상기온 판단 Streamlit 앱. 날씨 API + 기준치 비교 자동화.',
  'Python,Streamlit,기상청 API,Pandas',
  '데이터 분석', 'live', NULL, 2024, 5
);

-- skills 테이블 초기 데이터
INSERT INTO skills (name, level, category, sort_order) VALUES
-- Python 생태계
('Python', 90, 'Python', 1),
('Pandas', 88, 'Python', 2),
('scikit-learn', 78, 'Python', 3),
('XGBoost', 75, 'Python', 4),
('FastAPI', 72, 'Python', 5),
('Streamlit', 85, 'Python', 6),
-- 데이터/DB
('SQL', 82, 'Database', 1),
('BigQuery', 78, 'Database', 2),
('PostgreSQL', 65, 'Database', 3),
('Supabase', 60, 'Database', 4),
-- 프론트엔드
('React', 60, 'Frontend', 1),
('TypeScript', 55, 'Frontend', 2),
('Tailwind CSS', 60, 'Frontend', 3),
-- 기타
('Google Sheets API', 80, '기타', 1),
('Docker', 60, '기타', 2),
('Git', 75, '기타', 3),
('Power BI', 70, '기타', 4);
