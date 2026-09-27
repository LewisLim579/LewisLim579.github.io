---
title: "Verified Permissions의 정책 평가와 애플리케이션의 집행 책임"
---

### 신원 확인, 인가 결정, 실제 실행은 세 단계다

개요는 보안 주체가 다른 [인증(authentication)](/aws-ai-study/glossary/#authentication) 수단으로 이미 식별·인증됐다고 가정하며, 특정 컨텍스트에서 해당 주체가 리소스에 작업을 할 수 있는지 판단한다고 설명한다. 개념상 입력은 ‘누가(principal), 어떤 작업(action), 어떤 대상(resource), 어떤 상황(context)’이고, 출력은 작업을 허용할지 거부할지에 대한 결정이다. 이것은 API 필드 전부를 검증한 요청·응답 사양이 아니라 한국어 개요에서 확인한 결정 계약의 해설이다.

정책 평가를 요청한 뒤 허용이면 작업을 수행하고 거부이면 요청을 막는 것은 애플리케이션 처리 경로의 책임이다. 서비스가 허용 결정을 반환했다는 이유만으로 문서 수정·송금·모델 호출이 실제 완료된 것은 아니다. 앱이 평가를 호출하지 않는 별도 경로를 열어 둔다면 그 경로까지 자동으로 통제된다고 가정할 수 없다.

Express 문서는 미들웨어가 요청을 가로채 [인가(authorization)](/aws-ai-study/glossary/#authorization) 검사를 처리하는 구체 통합을 보여 준다. 이는 앱 개발자가 모든 검사 코드를 수작업으로 작성해야만 한다는 뜻은 아니지만, 미들웨어 배치·보호 경로·사용자 매핑을 올바르게 구성하고 테스트해야 한다는 책임을 없애지 않는다.

### 정책 스토어와 앱 데이터 저장소는 같은 것이 아니다

Amazon Verified Permissions는 Cedar 정책을 서비스에 저장하고 중앙 관리하며, 앱은 권한 부여 API로 그 정책 평가를 요청한다. Express 예제에는 정책 스토어 생성, 스키마 연결, 정책 업로드, 사용자 풀·그룹 연결이 별도 단계로 나온다. 앱의 업무 개념을 엔터티·작업·그룹으로 모델링한 뒤 이를 정책에 연결하는 과정이다.

스키마는 엔터티 유형과 작업 구조를 선언한다. 정책이 그 구조에 맞는지 검증하는 것과 실제 사용자 요청을 허용하는 것은 다르다. 스키마는 선택 사항이지만 프로덕션 사용을 권장하며, 정책 검증을 활성화했을 때 새 정책의 준수가 요구된다는 조건을 함께 읽어야 한다. ‘항상 모든 정책이 자동 검증된다’고 일반화하지 않는다.

정책 저장은 대화 이력·모든 [대규모 언어 모델(large language model, LLM)](/aws-ai-study/glossary/#llm) 프롬프트·응답의 영구 저장과 같지 않다. 이번 문서는 정책 스토어를 설명하지만 모든 인가 입력·출력의 자동 보존 기간·범위를 확인해 주지 않는다. 감사 로그의 보관 위치·기간·민감정보 최소화는 별도 검증 잔여다. 또한 정책 생성·업데이트가 조직의 사람 승인 완료와 같다는 근거는 없다. 내장 승인 기능의 존재 또는 부재 역시 이 읽기 범위만으로 단정하지 않는다.

### IAM과 앱 인가를 겹쳐 놓지 않는다

기존 [IAM 인증과 인가](/aws-ai-study/sup-common-018/)의 자격 증명 및 액세스 관리(AWS Identity and Access Management, IAM) 설명과 공식 한국어 개요를 결합하면, IAM 역할은 AWS 서비스/API에 대한 실행 주체의 권한을 다루고 Verified Permissions는 고객이 만든 앱의 업무 리소스·작업에 대한 세분화된 결정을 다룬다고 구분할 수 있다. 이 비교는 두 출처의 독립 종합이지 영어 FAQ 번역이 아니다.

자체 예: 상담 앱의 백엔드 역할이 Amazon Bedrock을 호출할 IAM 권한을 갖고 있어도 모든 상담원이 모든 고객 기록을 읽을 권한을 갖는 것은 아니다. 앱은 상담원과 고객 기록의 관계에 맞는 인가를 먼저 확인해야 한다. 반대로 앱 정책이 기록 열람을 허용해도 백엔드에 필요한 AWS 권한이 없으면 AWS 호출이 성공한다고 보장할 수 없다.

앱의 ‘관리자·직원·고객’ 그룹과 AWS IAM 역할을 동일시하지 않는다. Express 문서의 그룹별 정책은 앱 권한 모델의 예이며 이름만 같다고 IAM 권한이 생성되거나 상속되는 것은 아니다.

<a id="독립-상세-설명" aria-hidden="true"></a>
<a id="제약예외미확보" aria-hidden="true"></a>
<a id="본문-통합-완료권리qa" aria-hidden="true"></a>
## 제약과 추가로 확인할 조건

- 개요의 외부 인증 가정을 ‘Verified Permissions는 토큰(token) 검증을 절대로 못 한다’로 바꾸지 않는다. Express KO 문서는 인가 정책 평가와 함께 토큰 검증도 할 수 있음을 명시한다. 지원 토큰/issuer/audience 등 상세 API 조건은 미검증이다.
- Express 문서는 정책이 없는 경우 거부한다고 설명한다. 모든 Cedar 충돌·오류 처리 규칙까지 확인한 것은 아니다.
- API 반환값의 부가 필드, 엔터티 전달 형식, 로그 보관·내장 승인, IAM과 Cedar 문법의 완전한 호환성 판정은 상세 API 문서에서 확인해야 한다.
- 표시 예제를 실행하지 않았고 라이브러리 이름·버전 불일치나 운영 적합성을 보증하지 않는다.

<strong>적용 범위:</strong> 위 제약과 예외를 적용 대상의 현재 공식 문서와 대조한다. 이 해설은 API 실행 성공이나 법적 준수를 보증하지 않는다.

<a id="출처와-적용-범위" aria-hidden="true"></a>
## 공식 출처와 이어 읽기

- [Verified Permissions의 정책 평가와 애플리케이션의 집행 책임 ·AWS 공식 문서 (1)](https://docs.aws.amazon.com/ko_kr/verifiedpermissions/latest/userguide/what-is-avp.html)
- [Verified Permissions의 정책 평가와 애플리케이션의 집행 책임 ·AWS 공식 문서 (2)](https://docs.aws.amazon.com/ko_kr/verifiedpermissions/latest/userguide/integration-express.html)
- [Verified Permissions의 정책 평가와 애플리케이션의 집행 책임 ·AWS 공식 문서 (3)](https://docs.aws.amazon.com/ko_kr/verifiedpermissions/latest/userguide/schema.html)
- [Verified Permissions의 정책 평가와 애플리케이션의 집행 책임 ·AWS 공식 문서 (4)](https://aws.amazon.com/ko/verified-permissions/faqs/)
- [Verified Permissions의 정책 평가와 애플리케이션의 집행 책임 ·AWS 공식 문서 (5)](https://docs.aws.amazon.com/ko_kr/verifiedpermissions/latest/userguide/)
- [AIP-C01 영역 2 — 에이전트·배포·기업 시스템 통합](/aws-ai-study/aip-domain-2/)
