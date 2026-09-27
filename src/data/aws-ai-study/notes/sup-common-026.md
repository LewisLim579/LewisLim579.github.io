---
title: "AgentCore Gateway"
---

Amazon Bedrock AgentCore Gateway의 인바운드(inbound)는 호출 에이전트의 인증, 아웃바운드는 외부 도구의 인증이다. OpenAPI/Lambda 등의 인터페이스를 모델 컨텍스트 프로토콜(Model Context Protocol, MCP)로 노출하고 인증·자격증명 취급을 중앙화할 수 있다. 자연어 도구 설명이 권한 정책을 대체하지 않는다. 현재 문서의 모델·에이전트 라우팅 기능을 모두 시험에 나온다고 주장하지 않는다.

<a id="독창적-설명과-적용" aria-hidden="true"></a>
<strong>적용 범위:</strong> 입구 인증과 외부 도구 인증을 분리하고 세부 연결·정책은 개발 가이드에서 확인한다.

## 공식 출처와 이어 읽기

- [AgentCore Gateway ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock-agentcore/latest/devguide/gateway.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
