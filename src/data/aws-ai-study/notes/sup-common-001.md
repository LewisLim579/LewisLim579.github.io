---
title: "Bedrock 역할과 최신 기능 경계"
---

Amazon Bedrock은 다양한 제공자의 [파운데이션 모델(foundation model, FM)](/aws-ai-study/glossary/#foundation-model)을 관리형 접근 방식으로 애플리케이션에 통합하는 서비스다. 모델 훈련부터 인프라까지 직접 구성하는 문제와 이미 제공되는 모델을 안전하게 호출하는 문제를 분리해서 생각하게 해준다. 관리형이라고 고객의 권한 설정, 입력 데이터 관리, 응답 평가 책임까지 없어지지는 않는다([Bedrock 데이터 보호](/aws-ai-study/sup-common-005/)와 함께 읽기).

Bedrock의 모델과 웹 검색(web search), 교차 리전 추론(cross-Region inference) 기능은 계속 바뀐다. 최신 출시 소식에 등장한 모델명, 토큰(token) 한도나 리전 목록을 모두 시험 필수 암기 항목으로 받아들이지는 않는다. 시험에서 요구하는 개념은 시험 가이드로, 실제로 사용할 수 있는 모델과 기능은 해당 제품 문서로 확인한다. 이 글은 변경이 잦은 모델 목록 대신 Bedrock의 역할을 설명한다.

<a id="핵심-설명" aria-hidden="true"></a>
<strong>적용 범위:</strong> 모델 카드(model card)·출시 공지와 현재 가격·리전·성능은 모델별로 확인한다.

## 공식 출처와 이어 읽기

- [Bedrock 역할과 최신 기능 경계 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/what-is-bedrock.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
