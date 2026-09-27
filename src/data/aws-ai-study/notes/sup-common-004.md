---
title: "Guardrails의 역할과 경계"
---

## 기능을 질문에 연결하기
| 통제할 대상 | 기능 | 혼동 금지 |
|---|---|---|
| 유해 표현·프롬프트 공격 | 콘텐츠 필터 | 인증·[인가(authorization)](/aws-ai-study/glossary/#authorization) 대체 아님 |
| 업무상 다루지 않을 영역 | 거부된 주제 | 단순 단어 일치와 다름 |
| 특정 단어·문구 | 단어 필터 | 문맥 전체 판정과 다름 |
| [개인 식별 정보(personally identifiable information, PII)](/aws-ai-study/glossary/#pii) 등 민감 정보 | 차단·마스킹, 정규식 | 확률적 탐지는 완전 검출 보장 아님 |
| 소스 이탈·질문 무관 응답 | 컨텍스트 근거 검사 | 모든 세상 지식의 참·거짓 판정 아님 |
| 정의한 논리 규칙과 응답의 일치 | 자동 추론 검사 | 규칙 밖 사실의 포괄적 보증 아님 |

초안에서 테스트하고 사용할 버전을 정한다. [추론(inference)](/aws-ai-study/glossary/#inference) 호출에 ID·버전을 넣는 방식과 [파운데이션 모델(foundation model, FM)](/aws-ai-study/glossary/#foundation-model) 호출 없이 ApplyGuardrail을 적용하는 방식이 있다. 문서에는 추론 콘텐츠 블록 제외, 일부 프롬프트만 선택적으로 평가하는 기능의 SDK/콘솔 차이가 명시되어 있다. 안전 필터가 전체 입력의 모든 블록을 항상 동일하게 검사한다고 가정하지 않는다.

출력 검사는 도구 실행 뒤가 아니라 위험한 동작을 승인하기 전에도 필요하다(설계상 해설). 필터 통과는 자격 증명 및 액세스 관리(AWS Identity and Access Management, IAM) 권한 부여 근거가 아니다.

<strong>적용 범위:</strong> 티어·언어·권한과 선택적 입력 평가의 SDK·콘솔 차이는 구현 전에 확인한다.

## 공식 출처와 이어 읽기

- [Guardrails의 역할과 경계 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/guardrails.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
