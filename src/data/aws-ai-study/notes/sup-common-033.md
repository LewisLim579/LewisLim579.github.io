---
title: "AgentCore 메모리"
---

Amazon Bedrock AgentCore의 단기 메모리(short-term memory)는 한 세션(session) 안의 상호작용을 다루고, 장기 메모리(long-term memory)는 세션을 넘어 사용할 선호, 사실과 요약을 다룬다. 이런 대화 메모리(conversation memory)는 주문이나 결제가 확정된 상태를 기록하는 업무 데이터와 다르다. 애플리케이션은 사용자와 세션별 네임스페이스(namespace)를 나누고 보존 기간, 수정과 삭제 방법을 정해야 한다. 모델이 만든 대화 요약에 ‘결제 완료’라고 쓰여 있어도 이를 거래 원장의 확정 기록처럼 사용하지 않는다. 대화 정보와 실제 업무 상태를 분리하는 것은 앱에서 설계할 책임이다.

<a id="독창적-설명과-적용" aria-hidden="true"></a>
<strong>적용 범위:</strong> 사용자·세션 경계, 보존·수정·삭제를 앱의 업무 상태와 함께 설계한다.

## 공식 출처와 이어 읽기

- [AgentCore 메모리 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock-agentcore/latest/devguide/memory.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
