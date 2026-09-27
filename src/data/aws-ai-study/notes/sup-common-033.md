---
title: "AgentCore 메모리"
---

Amazon Bedrock AgentCore의 단기 메모리(short-term memory)는 세션 내 상호작용, 장기는 세션을 넘어 남기는 선호·사실·요약이다. 대화 기억과 확정 거래 상태를 구별한다. 사용자·세션 네임스페이스·보존·삭제·수정 경로를 정하고 모델이 만든 요약을 권위 있는 원장으로 사용하지 않는 것은 자체 설계 해설이다.

<a id="독창적-설명과-적용" aria-hidden="true"></a>
<strong>적용 범위:</strong> 사용자·세션 경계, 보존·수정·삭제를 앱의 업무 상태와 함께 설계한다.

## 공식 출처와 이어 읽기

- [AgentCore 메모리 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock-agentcore/latest/devguide/memory.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
