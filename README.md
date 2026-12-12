# 슬기로운 집사생활 | Pet Health Data Platform

**AI 기반 반려견 백내장 분류 및 반려동물 정보 제공 웹 서비스**

Data Engineering · Cloud Infrastructure · Project Management

| 항목 | 내용 |
|---|---|
| 프로젝트 기간 | 2022.12.13 ~ 2023.01.27 |
| 프로젝트 유형 | 멀티캠퍼스 데이터 엔지니어링·분석 융합 교육 프로젝트 |
| 팀 구성 | 7명 (DE 3명, DS 4명) |
| 담당 역할 | PM / Data Engineer |
| 저장소 상태 | 과거 프로젝트 보존 및 포트폴리오용 정리본 |

## 1. Project Overview

반려인이 집에서 반려견의 안구 사진을 활용해 백내장 진행 단계에 대한 참고 정보를 확인하고, 관련 뉴스 요약 및 주변 동물병원 정보를 이용할 수 있도록 기획한 종합 웹 서비스입니다. 데이터 수집, 인프라, AI 분석, 웹 서비스를 연결하는 팀 프로젝트입니다. 수의학적 진단을 대체하지 않습니다.

## 2. My Contributions

- PM: 프로젝트 기획, 일정 및 역할 관리
- 서버 구축 및 데이터 파이프라인 설계
- GCP 서버 구축 및 Kafka 기반 실시간 데이터 수집 구조 설계 담당
- Docker 환경에서 Kafka Producer / Consumer 메시지 송수신 검증
- WBS상 데이터 명세서, 테이블 정의서, 아키텍처, ERD, UML 및 서비스 흐름도 작성 담당

AI 모델 개발·최적화, ELK 데이터 마트 및 웹 서비스 개발은 팀 공동 성과이며 개인 단독 성과가 아닙니다. WBS에 기재된 담당 업무는 완료 여부와 구분합니다.

## 3. Service Features

| 기능 | 발표 당시 서비스 내용 |
|---|---|
| 백내장 분류 | 안구 이미지 업로드 및 4개 진행 상태 분류 (무, 초기, 미성숙, 성숙) |
| 뉴스 요약 | 매시간 크롤링한 기사 요약 제공 및 원문 연결 |
| 동물병원 검색 | 주소 기반 주변 동물병원 위치 표시 |
| 회원 기능 | 회원가입, 로그인, 마이페이지에서 이미지와 분석 결과 이력 확인 |

Twitter 실시간 키워드 및 워드클라우드는 당시 서버 문제로 향후 개선 사항에 포함되었습니다.

## 4. System Architecture

[시스템 아키텍처 및 설계 범위](docs/architecture.md)

### Database ERD

![Database ERD](assets/erd.webp)

### Kafka Producer / Consumer Demo

![Kafka message test](assets/kafka-demo.gif)

테스트 토픽의 메시지 송수신 증빙입니다. 실제 Twitter 데이터 수집 성공이나 전체 파이프라인 통합 검증을 의미하지 않습니다.

## 5. Technology Stack

| 영역 | 기술 |
|---|---|
| Infrastructure | GCP, Docker, Ubuntu |
| Streaming | Apache Kafka, ZooKeeper, Tweepy |
| Data engineering (설계 및 발표 범위) | Hadoop, Spark, MongoDB, Elasticsearch, Logstash, Airflow, Selenium |
| Web & Database | Python, Django, MySQL, HTML, CSS, JavaScript |
| AI / NLP | TensorFlow, PyTorch, EfficientNet B4, VGG16, ResNet50, KoBART, TextRank |

발표자료의 전체 개발 환경과 현재 저장소에 보존된 코드는 범위가 다릅니다. 모든 기술의 실행 가능한 구현이 포함되어 있지는 않습니다.

## 6. Model Evaluation — Team Results

아래 수치는 2023년 최종 발표자료에 보고된 팀 실험 결과이며 현재 저장소에서 재현한 결과가 아닙니다.

### Image Classification

- 실험 데이터: 30,963장 (Train 27,527장, Validation 3,436장; Train 중 20%를 test로 분할)
- 입력 이미지: 400 × 400 × 3
- 비교 모델: VGG16, ResNet50, EfficientNet B4
- 전처리 비교: 원본 이미지가 흑백 및 이진화 이미지보다 높은 성능
- 선정 모델: EfficientNet B4, 비교 단계 F1 Score **0.847797**
- 최적화: Adam, hidden units 512, learning rate 1e-4, batch size 64
- 최적화 후 F1 및 정확도 각각 약 0.09 개선 (발표자료 기준)

### News Summarization

- 원천 데이터셋: 뉴스 원문 40만 건, 요약문 80만 건
- 실험 데이터: Train 243,983건, Validation 30,122건
- 비교 모델: TextRank (추출 요약), KoBART (생성 요약)
- TextRank 최적 조건: Okt, Word2Vec
- KoBART 최적 조건: learning rate 3e-5, batch size 8, num beams 5
- 발표상 선정 모델: TextRank, **ROUGE F1 0.514**

보존된 웹 서비스에는 KoBART 관련 코드가 포함되어 있습니다. 발표에서 선정한 TextRank 모델이 최종 웹 서비스에 배포되었는지는 확인되지 않았습니다.

## 7. Technical Challenges & Lessons Learned

| 문제 | 당시 경험 및 개선 방향 |
|---|---|
| Twitter API | 인증 권한, 버전 및 서버 문제 경험; 실시간 수집 안정화는 향후 과제 |
| 서비스 보안 | 발표자료에 DDoS 문제 및 Kakao 현재 위치 기능의 로컬 환경 제약 기록 |
| GPU 자원 | GPU RAM 부족 및 Colab 런타임 초기화 문제 |
| GCP 환경 | Ubuntu 20.04, TensorFlow 2.11.0 환경에서 CUDA 11.2, driver 460.106, cuDNN 8.2 조합으로 정상 동작했다고 보고 |

당시 향후 개선 사항: Nginx 및 SSL 인증서를 활용한 HTTPS 적용, 사용자·로그 데이터 분석, 실시간 키워드 시각화, 추가 안구질환 분류. 완료된 개선 사항으로 간주하지 않습니다.

## 8. Repository Structure

```text
pet-health-data-platform/
├── assets/           # ERD, Kafka 테스트 GIF
├── data-pipeline/    # Twitter 수집 Producer
├── docs/             # 아키텍처 및 보안 검토
├── infrastructure/   # Kafka / ZooKeeper Docker Compose
├── web-service/      # Django 웹 서비스 정리 코드
├── .env.example
├── .gitignore
└── README.md
```

## 9. Security Review — Portfolio Revision

과거 코드의 보존 과정에서 다음 보안 개선을 적용했습니다.

- Django 및 DB 인증정보, Twitter 토큰, Kakao API 키의 환경변수 처리
- DEBUG 기본 비활성화 및 허용 호스트 설정
- 신규 회원 비밀번호 해싱 및 로그인 검증, 세션 키 갱신
- Kafka 포트 로컬 바인딩 및 컨테이너 이미지 버전 고정
- 대용량 모델, 원본 DB 덤프, 개인정보 포함 가능 자료 및 외부 자산 제외

[보안 검토 및 남은 개선 사항](docs/security-review.md)

위 변경은 포트폴리오 정리 과정의 수정이며 2023년 당시 구현 성과와 구분합니다. 전체 취약점 검증이나 운영 배포 검증은 수행하지 않았습니다.

## 10. Local Kafka Test

Docker Compose 환경에서 테스트할 수 있는 예시입니다. 현재 정리본에서 재실행 검증하지 않았습니다.

```sh
docker compose -f infrastructure/docker-compose.yml up -d
docker compose -f infrastructure/docker-compose.yml exec kafka kafka-topics --bootstrap-server kafka:9092 --create --topic my-topic --partitions 1 --replication-factor 1
docker compose -f infrastructure/docker-compose.yml exec kafka kafka-console-producer --bootstrap-server kafka:9092 --topic my-topic
```

별도 터미널:

```sh
docker compose -f infrastructure/docker-compose.yml exec kafka kafka-console-consumer --bootstrap-server kafka:9092 --topic my-topic --from-beginning
```

Twitter 수집에는 별도 API 접근 권한, 환경변수 및 Python 의존성 설치가 필요합니다. `.env.example`은 설정 예시이며 자동 로드되지 않습니다.

## 11. Status & License

- 모델 가중치, DB 데이터, 일부 정적 자산이 제외되어 Django 전체 서비스 실행에는 추가 복원 및 수정이 필요합니다.
- 기존 인증정보는 폐기 또는 교체해야 합니다. 의존성 업데이트 및 업로드 보안 검증이 필요합니다.

자료 기준: 2023년 「슬기로운 집사생활」 최종 발표자료 (5, 8–13, 15–26, 29–60, 63–69페이지), 프로젝트 기획 및 설계 자료, 보존 소스코드.

## Project Resources

| 자료 | 링크 |
|---|---|
| 서비스 시연 영상 | [Service Demo](assets/service-demo.mp4) |
| 최종 발표자료 | [Presentation](docs/project-presentation.pdf) |
