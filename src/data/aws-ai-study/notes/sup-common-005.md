---
title: "Bedrock 데이터 보호"
---

AWS가 인프라를 보호하더라도 데이터와 보안 설정을 관리하는 고객의 책임은 남는다. 최소 권한을 사용자별로 부여하고, 다중 인증(multi-factor authentication, MFA)·전송 암호화·활동 로깅을 함께 고려한다. 문서는 TLS 1.2 필수, 1.3 권장이라고 설명한다(2026-09-20 확인; 모든 서비스 조건으로 확대하지 않음).

입력 프롬프트만 살피면 부족하다. 이메일 등 기밀 정보가 태그나 자유 텍스트 이름에 들어가면 청구·진단 로그로 이동할 수 있다. 외부 URL에 인증 정보를 넣는 것도 피해야 한다. S3의 민감 데이터 발견은 Amazon Macie의 역할과 연결된다.

문서는 Amazon Bedrock 서비스 팀의 모델 배포 계정과 모델 공급자의 접근 경계를 설명한다. 공급자가 그 계정에 접근할 수 없다는 설명을 '고객의 어떤 데이터도 어느 곳에도 저장되지 않는다'로 확대 해석하지 않는다. 보존·침해 탐지·고객 로깅의 별도 조건은 하위 문서 확인이 필요하다.

<a id="핵심-설명" aria-hidden="true"></a>
<strong>적용 범위:</strong> 모델별 보존·침해 탐지·고객 로깅 조건은 [데이터 보존](/aws-ai-study/sup-aip-d3-001/)과 함께 읽는다.

## 공식 출처와 이어 읽기

- [Bedrock 데이터 보호 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/data-protection.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
