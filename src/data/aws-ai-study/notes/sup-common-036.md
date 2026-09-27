---
title: "AgentCore 정책"
---

Amazon Bedrock AgentCore Policy의 정책 엔진(policy engine)은 Gateway를 지나는 도구 요청을 실행 전에 평가한다. 사용자 ID와 도구 인수에 따라 조건을 정할 수 있다. 자연어 규칙에서 생성한 후보 정책도 검증 대상이다. 모델 프롬프트 밖에서 결정적으로 통제하며 해당 Gateway 밖 호출까지 자동 통제한다고 과장하지 않는다.

<a id="독창적-설명과-적용" aria-hidden="true"></a>
<strong>적용 범위:</strong> 해당 Gateway를 우회하는 도구 호출까지 정책이 자동 적용되는 것은 아니다.

## 공식 출처와 이어 읽기

- [AgentCore 정책 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock-agentcore/latest/devguide/policy.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
