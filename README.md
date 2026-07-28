# 김효준 | Data Analyst Portfolio

공공 데이터 품질 관리 경험을 바탕으로, 분석 결과를 실제 의사결정에 활용할 수 있는 대시보드와 리포트로 연결하는 데이터 분석가입니다.

[포트폴리오](https://public-wine-eta.vercel.app/) · [이력서 보기](https://public-wine-eta.vercel.app/kim-hyojun-data-analyst-resume.html) · [GitHub](https://github.com/gywns7507) · [이메일](mailto:gywns7507@naver.com)

![김효준 데이터 분석가 포트폴리오 미리보기](public/og.png)

## About

- 국토교통부·환경부 소관 국유재산 데이터 약 **400만 건**의 정제, 구조화, 정합성 검증 경험
- 기관별 데이터 기준과 검증 절차를 표준화하여 연말 결산 기간을 **2개월에서 1개월로 단축**
- Python·SQL 기반 분석부터 머신러닝, 해석, Tableau·Streamlit 대시보드 구현까지 전 과정을 수행

## Featured Projects

| 프로젝트 | 핵심 과제와 접근 | 주요 결과 | 링크 |
| --- | --- | --- | --- |
| **InSight — 상권 매출 진단 및 창업 가이드**<br>개인 프로젝트 | 서울시 상권 데이터 5개 테이블을 분기 패널로 통합하고 XGBoost·SHAP으로 매출 영향 요인을 해석 | 2026년 1분기 홀드아웃 `R² 0.923`, 기준 모델 대비 `MAE 11.0% 개선`; 7개 탭 Streamlit 서비스 구현 | [상세 보기](https://public-wine-eta.vercel.app/project-seoul-commercial.html) · [GitHub](https://github.com/gywns7507/seoul-commercial-analysis) · [서비스](https://seoul-commercial-analysis-5fsljhseuxkwbrkhjahpda.streamlit.app/) |
| **콘텐츠 마케팅 성과 진단 자동화**<br>개인 프로젝트 | 과거 콘텐츠 69건을 바탕으로 ANOVA·Welch t-test·Leave-One-Out 분석을 수행하고 신규 콘텐츠 진단을 자동화 | 신규 콘텐츠 5건 진단; 예측 구간 폭 `22% 축소`; 진단·도달·회귀·전략 화면을 통합한 대시보드 구현 | [상세 보기](https://public-wine-eta.vercel.app/project-content-marketing.html) · [GitHub](https://github.com/gywns7507/sparta_hackathon) · [서비스](https://spartahackathon-dzrj6unxpf2qhjno7eqcrl.streamlit.app/) |
| **MLB Texas Rangers 2025 Report**<br>4인 팀 프로젝트 | 기대 승수와 실제 승수의 차이를 EDA, XGBoost·SHAP, Markov Chain, Monte Carlo로 진단 | 기대 승수 `90.1승` 대비 실제 `81승`, 격차 `-9.1승`의 원인을 분석하고 시나리오 리포트 제작 | [상세 보기](https://public-wine-eta.vercel.app/project-mlb-report.html) · [GitHub](https://github.com/gywns7507/Final_Baseball) · [서비스](https://monday-likes-baseball.vercel.app/) |
| **온라인 교육 플랫폼 이탈률·수료율 분석**<br>5인 팀 프로젝트 | edX 학습자 637,242명의 퍼널과 생존 패턴을 분석하고 결과 변수 누수를 제거한 모델링 수행 | 조회→탐색 구간 약 `90% 이탈` 확인; 운영자·콘텐츠 제작자용 Tableau 대시보드 분리 설계 | [상세 보기](https://public-wine-eta.vercel.app/project-online-education.html) · [GitHub](https://github.com/gywns7507/third_project/tree/teamwork) |

## Tech Stack

- **Data Analysis:** Python, Pandas, NumPy, Matplotlib, Seaborn, EDA, Statistical Testing
- **SQL & Database:** Oracle, PostgreSQL, DDL/DML, JOIN, CTE, 데이터 정제·통합
- **Machine Learning:** XGBoost, CatBoost, SHAP, Optuna, Survival Analysis
- **Visualization:** Tableau, Streamlit, KPI·퍼널·추천·성과 리포트 설계
- **Web Portfolio:** HTML, CSS, JavaScript, Vercel

## Experience

### (주)아프로시스 · 주임

`2021.10 - 2024.11`

- 국토교통부·환경부 소관 국유재산 데이터 약 400만 건 정제 및 DB화
- 기관별 스키마 비교, 공통 키와 매핑 규칙 재정의, 통합 조회 체계 설계
- 전월 대비 증감 및 기획재정부 데이터와의 정합성 검증
- 데이터 기준과 검증 절차를 매뉴얼화하여 연말 결산 기간 단축

## Education & Certifications

- **KDT 실무형 데이터 분석가 양성과정 11회차** · 2025.12 - 2026.05
- **백석대학교 인공지능제어학과** · 2016.02 - 2022.02 · 3.9/4.5
- 빅데이터분석기사 · 2025.12
- 정보처리기사 · 2021.06
- SQLD · 2020.12
- ADsP · 2020.09

## Repository Structure

```text
portfolio-site/
├─ public/
│  ├─ index.html                              # 포트폴리오 메인
│  ├─ kim-hyojun-data-analyst-resume.html    # 웹 이력서
│  ├─ project-*.html                          # 프로젝트 상세 페이지
│  └─ assets/                                 # 프로젝트 시각화 자료
├─ app/                                       # vinext 앱 진입점
├─ worker/                                    # Cloudflare Worker 설정
└─ package.json
```

## Local Run

Node.js `22.13.0` 이상이 필요합니다.

```bash
npm install
npm run dev
```

프로덕션 빌드는 다음 명령으로 확인할 수 있습니다.

```bash
npm run build
```

## Contact

- Email: [gywns7507@naver.com](mailto:gywns7507@naver.com)
- GitHub: [github.com/gywns7507](https://github.com/gywns7507)
- Portfolio: [public-wine-eta.vercel.app](https://public-wine-eta.vercel.app/)
