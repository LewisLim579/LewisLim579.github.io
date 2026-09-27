---
title: "AWS AI 핵심 개념과 서비스 선택 비교"
---

헷갈리는 개념은 이름보다 바꾸는 대상과 책임 범위를 비교하면 분명해진다. 먼저 AIF 수준의 기초 개념을 정리하고, AIP의 데이터·실행·운영 경계로 확장한다. 용어의 한영 표기와 공식 번역 차이는 [한영 용어 사전](/aws-ai-study/glossary/)에서 확인한다. 아래 표는 전체 제품 사양이나 가격표가 아니다.

## D3~D5 최종 혼동 방지

|비교|구별 조건·상세 근거|
|---|---|
|[개인 식별 정보(personally identifiable information, PII)](/aws-ai-study/glossary/#pii)탐지/보호 대상 건강 정보(protected health information, PHI)탐지·익명화|기능별언어·위치·레이블·법률판정구분; [3.2](/aws-ai-study/aip-domain-3/#d3-32)|
|무훈련·무보존/store=false|모델·프로젝트모드·안전검토·앱로그가별도; [보존](/aws-ai-study/sup-aip-d3-001/)|
|설명문/Agent trace/인과 증거 |공개 가능 근거와 실제 실행을 보며 비공개 내부 추론과 동일시하지 않음; [3.4](/aws-ai-study/aip-domain-3/#d3-34)|
|입력 CountTokens/출력 예산 |동일 모델 입력 계산은 미래 출력 정확 예측 아님; [4.1](/aws-ai-study/aip-domain-4/#d4-41)|
|[프롬프트 캐싱(prompt caching)](/aws-ai-study/glossary/#prompt-caching)·응답 캐시 |접두사 계산 재사용과 완성 답 재사용·호출 제거는 다름; [4.1](/aws-ai-study/aip-domain-4/#d4-41)|
|SageMaker 확장/EC2 오토 스케일링 그룹(Auto Scaling group, ASG)|관리형 프로덕션 변형/ApplicationAutoScaling과 자가 호스팅 구분; [4.2](/aws-ai-study/aip-domain-4/#d4-42)|
|골든 데이터세트/[대규모 언어 모델(large language model, LLM)](/aws-ai-study/glossary/#llm)심사·업무성공|기준시점·평가자교정·실제 부작용·승인결과분리; [5.1](/aws-ai-study/aip-domain-5/#d5-51)|
|JSON 유효·정답·권한 |스키마 통과는 사실 정답·공개 권한 보장 아님; [5.2](/aws-ai-study/aip-domain-5/#d5-52)|

## AIF에서 먼저 구별할 용어

| 비교 | 구별 기준 | 흔한 혼동 |
|---|---|---|
| [인공 지능(artificial intelligence, AI)](/aws-ai-study/glossary/#ai) /[기계 학습(machine learning, ML)](/aws-ai-study/glossary/#ml) /[딥 러닝(deep learning)](/aws-ai-study/glossary/#deep-learning) | 넓은 지적 과업·데이터 학습·다층 신경망 기반 학습 | 모든 AI가 LLM은 아님 |
| 모델·알고리즘 | 학습 결과 동작 구조·학습·처리 방법 | API 호출이 훈련은 아님 |
| 지도·비지도·강화 | 레이블·구조 발견·행동과 보상 | 데이터 형식과 학습 방법은 별도 축 |
| 분류·회귀·군집 | 범주·수치·유사 집단 | 레이블 필요성도 함께 보기 |
| [파운데이션 모델(foundation model, FM)](/aws-ai-study/glossary/#foundation-model) /LLM /에이전트 | 넓게 활용할 기반 모델·언어 중심 모델·도구·상태·단계 조정 시스템 | 에이전트는 단순 긴 답변 아님 |
| 토큰(token)·청크·[임베딩(embedding)](/aws-ai-study/glossary/#embedding) | 모델 처리 단위·[청킹(chunking)](/aws-ai-study/glossary/#chunking)·의미의 숫자 표현 | 청크 수≠토큰 수 |
| 훈련·추론 | 모델 형성·조정·새 입력에 모델 사용 | [검색 증강 생성(Retrieval Augmented Generation, RAG)](/aws-ai-study/glossary/#rag) 검색은 매번 재훈련이 아님 |
| [정밀도(Precision)](/aws-ai-study/glossary/#precision)·[재현율(Recall)](/aws-ai-study/glossary/#recall) | 예측 양성 중 정답·실제 양성 중 발견 | 정확도만으로 희귀 사건 탐지 평가 불가 |

출처: [공식 출처 안내](/aws-ai-study/references/)~D3, [ML 수명 주기](/aws-ai-study/sup-aif-d1-001/), [RAG 내부 흐름](/aws-ai-study/sup-common-003/) ·[에이전트와 도구](/aws-ai-study/sup-common-009/). 기본 정의는 독립 설명이다. 분류지표 정의·수식은 기존 [혼동 행렬과 임계값](/aws-ai-study/sup-aif-d1-009/)·[평가 지표와 교차 검증](/aws-ai-study/sup-aif-d1-010/) 및 [영역1 심화](/aws-ai-study/aif-deep-1/)와 대조했고, 모든 지표 변형 검증은 별도다.

## 추론 방식

| 방식 | 사용 조건 | 반대 조건 |
|---|---|---|
| 실시간 | 대화형·짧은 지연 | 대량 비긴급 처리에서는 다른 방식 검토 |
| 서버리스 | 유휴 기간·인프라 관리 최소화 | 콜드 스타트가 허용되는지 |
| 비동기 | 큰 요청·긴 처리, 결과 나중 수신 | 즉시 완성 답변 요구와 불일치 가능 |
| 배치 | 모아 둔 대량 데이터 | 상시 온라인 인터페이스와 요구 다름 |

출처: [추론 방식 선택](/aws-ai-study/sup-aif-d1-002/) ·[배치 변환](/aws-ai-study/sup-aif-d1-003/). 서버리스는 인프라 관리 축, 비동기는 처리·응답 축이므로 개념적으로 완전히 같은 종류의 구분이 아니다. 서비스별 실제 제공 옵션에서 조건을 확인한다.

## 모델 활용과 사용자 지정

| 선택 | 변경 대상 | 필요한 검증 |
|---|---|---|
| 프롬프트 | 지시·예시·입력 문맥 | 버전·변수·출력 계약·회귀 |
| RAG | 검색한 근거 | 원문 권한·최신성·청킹·검색·근거 활용 |
| [미세 조정(fine-tuning)](/aws-ai-study/glossary/#fine-tuning) | 학습된 동작 | 대표 데이터·사용 권리·품질·안전·비용 |
| 지속 사전 훈련 | 추가 데이터로 학습 | 도메인 적응과 비용·품질 |
| [증류(distillation)](/aws-ai-study/glossary/#distillation) | 다른 모델로 능력 이전 | 작은 모델의 한계·비용·지연 |
| 모델 교체·라우팅 | 호출할 모델 | 계약·권한·리전·폴백 품질 |

출처: [공식 출처 안내](/aws-ai-study/references/), [공식 출처 안내](/aws-ai-study/references/), [Knowledge Bases 선택](/aws-ai-study/sup-common-002/) ·[RAG 내부 흐름](/aws-ai-study/sup-common-003/) ·[프롬프트 관리](/aws-ai-study/sup-common-008/). 세부 지원 모델·구현은 미검증.

## 서비스 선택

| 서비스·기능 | 주된 질문 | 대체하지 못하는 것 |
|---|---|---|
| Amazon Bedrock | 관리형 FM을 어떻게 통합할까? | 고객 데이터·권한·평가 책임 |
| Amazon SageMaker AI | 모델 개발·배포·운영을 어떻게 제어할까? | 업무 요구 정의 |
| JumpStart | 사전 훈련 모델을 빠르게 활용할까? | 모든 사용자 지정 요구 |
| Knowledge Bases | 검색 근거를 생성에 어떻게 연결할까? | 모든 응답의 사실성 보증 |
| Agents | 업무를 도구와 여러 단계로 수행할까? | 업무 승인·최소 권한 설계 |
| Prompt Management | 프롬프트 변수·변형·버전을 어떻게 관리할까? | 자동 품질·정책 준수 보증 |
| Guardrails | 원치 않는 입력·출력을 어떻게 검사할까? | 자격 증명 및 액세스 관리(AWS Identity and Access Management, IAM) [인가(authorization)](/aws-ai-study/glossary/#authorization)·전체 사실 검증 |
| Model Cards | 용도·제한·위험·평가를 어떻게 기록할까? | 실제 편향 제거·내부 계산 설명 |

출처: [Bedrock 역할과 최신 기능 경계](/aws-ai-study/sup-common-001/) ·[Knowledge Bases 선택](/aws-ai-study/sup-common-002/) ·[RAG 내부 흐름](/aws-ai-study/sup-common-003/) ·[Guardrails의 역할과 경계](/aws-ai-study/sup-common-004/) ·[Bedrock 데이터 보호](/aws-ai-study/sup-common-005/) ·[모델 카드와 설명 가능성](/aws-ai-study/sup-common-006/) ·[모델 평가와 RAG 평가](/aws-ai-study/sup-common-007/) ·[프롬프트 관리](/aws-ai-study/sup-common-008/) ·[에이전트와 도구](/aws-ai-study/sup-common-009/), [추론 방식 선택](/aws-ai-study/sup-aif-d1-002/).

## 보안·관찰성

| 개념 | 통제·관찰 대상 | 주의 |
|---|---|---|
| IAM | 주체별 작업·리소스 권한 | 콘텐츠 안전과 별개 |
| 암호화 | 저장·전송 데이터 | 정당하지 않은 접근을 모두 막지는 않음 |
| PrivateLink/가상 프라이빗 클라우드(Amazon Virtual Private Cloud, VPC) | 네트워크 접근 경로 | 데이터 내용·업무 권한과 별개 |
| Amazon Macie | S3 민감정보 발견 | 모든 데이터 소스 전체 PII 방어 아님 |
| CloudWatch | 운영 지표·로그 | 품질 지표를 별도로 설계해야 함 |
| CloudTrail | API 활동 감사 | 전체 프롬프트·응답 로그와 다름 |
| 모델 호출 로깅 | 요청·응답·메타데이터 | 기본 비활성, 지원 범위·보존·접근 주의 |

출처: [공식 출처 안내](/aws-ai-study/references/)/[공식 출처 안내](/aws-ai-study/references/)~D4, [Bedrock 데이터 보호](/aws-ai-study/sup-common-005/) ·[관찰성 — 지표·감사·호출 로그의 차이](/aws-ai-study/sup-common-010/) ·[모델 호출 로깅](/aws-ai-study/sup-common-012/).

## AIP에서 더 깊게 볼 비교

- 검색 실패와 생성 실패: 관련 문서가 없으면 수집·검색, 문서가 있는데 틀리면 문맥·생성·검증을 우선 조사한다.
- 스키마 유효성과 [사실적 정확성(factual accuracy)](/aws-ai-study/glossary/#factual-accuracy): JSON이 파싱된다고 값이 옳거나 실행이 안전한 것은 아니다.
- 스트리밍과 완료: 첫 토큰 수신은 응답 전체 또는 도구 업무 완료가 아니다.
- 프롬프트 캐시와 결과 캐시: 반복 입력 처리 재사용과 답변 재사용은 권한·최신성·비용 조건이 다르다.
- 품질 게이트와 모니터링: 배포 전 통과 기준과 배포 후 변화 탐지를 함께 설계한다.
- 비용·호출과 비용·성공 업무: 재시도·검토·실패 복구까지 포함하면 순위가 바뀔 수 있다.

출처: [공식 출처 안내](/aws-ai-study/references/)/D4/D5, [모델 평가와 RAG 평가](/aws-ai-study/sup-common-007/) ·[프롬프트 캐싱의 조건](/aws-ai-study/sup-common-011/) ·[모델 호출 로깅](/aws-ai-study/sup-common-012/). 설계 비교이며 실측 결과 아님.

### D1 1.6에서 구분할 경계

|구분|판단과 근거|읽기 한계|
|---|---|---|
|유효 기간(time to live, TTL) 만료 /실제 삭제 /앱 세션 사용 금지|TTL은 만료 즉시 물리 삭제를 보장하지 않는다. 남아 있는 만료 이력도 앱이 다시 사용하지 않도록 검사한다. [TTL 상세](/aws-ai-study/sup-aip-d1-001/)|정확한 삭제 시한·저장소별 구현과 법적 보존 조건 확인|
|프롬프트 초안 /버전 /조직 승인 /배포 참조|버전 생성만으로 검토·승인·프로덕션 전환이 완료되지 않는다. [버전과 승인](/aws-ai-study/sup-aip-d1-002/)|하위 API·조직 승인 시스템·역할별 권한 확인|
|시스템 지침 /Guardrails /JSON 검증 /IAM·업무 인가|각각 행동 지시, 설정된 위험 통제, 구조 검증, 실제 접근 권한을 담당한다. 한 기능이 다른 통제를 대신하지 않는다.|정책 버전·검사 범위·실제 집행을 각각 확인|

강좌 관련 항목의 90 일 TTL·7년로그와 성능 수치는 가상조직 예시이지 법률의 보편적 요구·서비스 기본값·실고객 성과가 아니다.

## 시험 범위 혼합 금지

현재 공식 부록에서 AWS AppConfig/X-Ray는 AIF 범위 외, AIP 범위 내에 표시된다. Budgets/Trusted Advisor는 AIF 범위 내, AIP 범위 외 목록에 표시된다. 한 시험의 범위를 다른 시험에 복사하지 않는다. 목록은 완전하지 않고 변경될 수 있다.

[학습 범위와 한계](/aws-ai-study/coverage/) → [AIF](/aws-ai-study/aif-overview/) → 이 비교 → [AIP](/aws-ai-study/aip-overview/)

## D2 통합 패턴의 혼동 방지

|비교|책임과 경계|실제 근거·해설|
|---|---|---|
|SSE /서버 측 암호화|여기서 SSE=Server-Sent Events; 저장 암호화 SSE와 다른 개념|[2.5 API](/aws-ai-study/aip-domain-2/#d2-25-api)|
|WebSocket /SSE /모델 스트림|양방향 연결·서버 이벤트 전달·모델별 델타·종료 이벤트; 자동 상호변환 아님|[API·UI](/aws-ai-study/aip-domain-2/#d2-25-ui)|
|Amplify /OpenAPI /Flows|선언형 앱 개발·인터페이스 계약·처리노드 연결; 접근성·오류검증은 별도|[2.5.2](/aws-ai-study/aip-domain-2/#d2-25-ui)|
|Q Business /Q Developer|기업 지식·커넥터·인덱스/접근 제어 목록(access control list, ACL) /개발 코드·테스트·검토 보조; 기능·권한 동일하지 않음|[업무](/aws-ai-study/aip-domain-2/#d2-25-business)·[생산성](/aws-ai-study/aip-domain-2/#d2-25-productivity)|
|Bedrock 데이터 자동화(Amazon Bedrock Data Automation, BDA) 추출·업무 확정|원문에서 필드·정보 추출·규칙·근거·인간 검토 후 실제 저장|[2.5.3](/aws-ai-study/aip-domain-2/#d2-25-business)|
|Strands·Agent Squad /Bedrock Agents /AgentCore|프레임워크·관리형 에이전트·실행 플랫폼; invoke_agent만으로 Strands SDK 구현 입증 안 됨|[2.5.5](/aws-ai-study/aip-domain-2/#d2-25-agents)|
|Logs Insights /X-Ray /호출 로깅|로그 질의·분산 구간 추적·모델 입출력 기록; 수집 범위·보호·비용 별도|[2.5.6](/aws-ai-study/aip-domain-2/#d2-25-troubleshooting)|
|API 키·usage plan /[인증(authentication)](/aws-ai-study/glossary/#authentication)·인가|사용량 식별·best-effort 제한·주체와 업무리소스 권한|[API 키·사용량 계획은 인증·인가와 엄격한 비용 상한이 아니다](/aws-ai-study/sup-aip-d2-001/)|
|IAM /Amazon Verified Permissions|AWS 실행주체 권한·앱 principal-action-resource-context 정책판정·앱 집행|[Verified Permissions의 정책 평가와 애플리케이션의 집행 책임](/aws-ai-study/sup-aip-d2-002/)|
|모델 단위(Model Unit, MU)·토큰 수정·자동확장|모드별 용량·수정 조건·정책 기반 자동 제어는 별도 검증|[Bedrock 프로비저닝된 처리량과 용량 변경 조건](/aws-ai-study/sup-aip-d2-003/)|
|AWS Outposts 로컬 앱·로컬 FM|앱 위치와 모델 연산 위치는 다름; 일부 로컬 서비스와 리전 연결 구분|[Outposts 로컬 실행과 리전 서비스 연결을 구분하기](/aws-ai-study/sup-aip-d2-004/)|

위 비교는 공식 가이드와 서비스 문서에 따른 독립 설명이다. 교육 토큰·시간·임계값을 제품 상한·기본값으로 암기하지 않으며 정확 제품/SDK·커넥터·BDA·X-Ray 세부는 [학습 범위와 한계](/aws-ai-study/coverage/)에 남긴다.
