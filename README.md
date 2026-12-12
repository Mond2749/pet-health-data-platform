# Pet Health Data Platform

AI 기반 반려동물 안구질환 판별 및 실시간 정보 제공 플랫폼

> 2022.12.13–2023.01.27 | 멀티캠퍼스 7인 교육 팀 프로젝트 | 보존·포트폴리오용 코드

## My Role

- Team Leader / PM: 프로젝트 일정 및 역할 관리
- 서버 구축 및 실시간 데이터 수집 파이프라인 설계
- Docker 기반 Kafka 메시지 송수신 테스트

AI 모델과 웹 서비스는 팀 공동 산출물이며 개인 단독 개발로 표시하지 않습니다.

## Architecture

[시스템 아키텍처 및 ERD](docs/architecture.md)

## Kafka Demo

![Kafka console producer/consumer test](assets/kafka-demo.gif)

위 GIF는 테스트 토픽 메시지 송수신 증빙이며 실제 Twitter 수집 성공을 입증하지는 않습니다.

## Technology

- Kafka, ZooKeeper, Docker, Python, Tweepy
- Django, MySQL, TensorFlow, EfficientNetB4, KoBART
- GCP, Hadoop, Spark, MongoDB (설계 범위)

## Dataset (설계 자료 기준)

AI Hub 반려동물 안구질환 이미지 34,400개 (4개 클래스), 뉴스 원문 400,000건. 실제 학습 완료 건수 또는 모델 성능 수치는 확인되지 않았습니다.

## Repository

- `infrastructure/`: Kafka Compose
- `data-pipeline/`: Twitter 수집 Producer
- `web-service/`: Django 원본 기반 정리 코드
- `docs/`: 설계 요약 및 보안 검토
- `assets/`: ERD 및 테스트 GIF

## Local Kafka test (실행 미검증)

```sh
docker compose -f infrastructure/docker-compose.yml up -d
docker compose -f infrastructure/docker-compose.yml exec kafka kafka-topics --bootstrap-server kafka:9092 --create --topic my-topic --partitions 1 --replication-factor 1
docker compose -f infrastructure/docker-compose.yml exec kafka kafka-console-producer --bootstrap-server kafka:9092 --topic my-topic
```

별도 터미널에서:

```sh
docker compose -f infrastructure/docker-compose.yml exec kafka kafka-console-consumer --bootstrap-server kafka:9092 --topic my-topic --from-beginning
```

Twitter 수집에는 별도 API 접근 권한과 환경변수 설정, tweepy 및 kafka-python 설치가 필요합니다. `.env.example`은 설정 예시이며 자동 로드되지 않습니다.

## Status & Security

과거 프로젝트의 정리본으로 완전 실행 가능한 배포 패키지가 아닙니다. 모델 가중치, DB 데이터, 외부 정적 자산은 제외했습니다. Django 실행에는 환경 복원 및 추가 수정이 필요합니다. [보안 검토 및 변경 사항](docs/security-review.md)을 확인하세요. 팀원 및 외부 자산 권리 확인 전 공개 금지. 의료 진단용 서비스가 아닙니다.
