---
title: "AgentCore 구성요소와 MCP"
---

Amazon Bedrock AgentCore는 에이전트 프레임워크(agent framework)로 만든 코드를 실행하고 운영하는 데 필요한 기능을 제공한다. Runtime은 에이전트를 실행하고 격리하며, Memory는 단기·장기 문맥(context)을 관리한다. Gateway는 API나 Lambda 함수를 모델 컨텍스트 프로토콜(Model Context Protocol, MCP) 도구로 제공한다. Identity는 인증(authentication)과 접근을, Policy는 도구 실행 전 결정적 규칙(deterministic rules)에 따른 판단을 맡는다. Observability는 실행 경로를 추적해 동작과 문제를 살피도록 돕는다. 필요한 구성 요소를 독립적으로 선택할 수 있으며, 프레임워크와 실행 플랫폼을 같은 것으로 보지 않는다. MCP는 도구에 접근하는 통신 규약이지 모든 작업을 허용하는 권한이 아니다. 최신 기능이 추가됐다는 이유만으로 모두 시험 범위라고 가정하지도 않는다.

<a id="독창적-학습-설명" aria-hidden="true"></a>
<strong>적용 범위:</strong> 구성 요소별 개발 가이드와 요금·지원 범위는 별도 확인이 필요하다.

## 공식 출처와 이어 읽기

- [AgentCore 구성요소와 MCP ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
