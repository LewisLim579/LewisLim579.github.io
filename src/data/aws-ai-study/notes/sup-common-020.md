---
title: "AgentCore 구성요소와 MCP"
---

Amazon Bedrock AgentCore의 구성 요소를 역할별로 구분하면 Runtime은 실행·격리, Memory는 단기·장기 문맥, Gateway는 API/Lambda를 모델 컨텍스트 프로토콜(Model Context Protocol, MCP) 도구로 노출, Identity는 인증·접근, Policy는 도구 실행 전 결정적 규칙, Observability는 추적을 담당한다. 에이전트 프레임워크와 실행 플랫폼은 별개이며 필요한 구성요소를 독립적으로 선택할 수 있다. MCP는 도구 접근 규약이지 무제한 권한이 아니다. 최신 추가 기능을 모두 시험 범위라고 확대하지 않는다.

<a id="독창적-학습-설명" aria-hidden="true"></a>
<strong>적용 범위:</strong> 구성 요소별 개발 가이드와 요금·지원 범위는 별도 확인이 필요하다.

## 공식 출처와 이어 읽기

- [AgentCore 구성요소와 MCP ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
