---
title: "Bedrock 역할과 최신 기능 경계"
---

Amazon Bedrock은 다양한 제공자의 [파운데이션 모델(foundation model, FM)](/aws-ai-study/glossary/#foundation-model)을 관리형 접근 방식으로 애플리케이션에 통합하는 서비스다. 모델 훈련부터 인프라까지 직접 구성하는 문제와 이미 제공되는 모델을 안전하게 호출하는 문제를 분리해서 생각하게 해준다. 관리형이라고 고객의 권한 설정, 입력 데이터 관리, 응답 평가 책임까지 없어지지는 않는다([Bedrock 데이터 보호](/aws-ai-study/sup-common-005/)와 함께 읽기).

확인한 페이지에는 최신 모델·웹 검색·교차 리전 기능 출시 정보가 포함되어 있었다. 이 사실만으로 해당 모델 이름·토큰(token) 한도·리전 목록을 시험 필수 암기 항목으로 승격하지 않았다. 시험 범위 근거는 각 시험 가이드이고, 제품 사용 가능성은 모델별 문서를 별도로 읽어야 한다. 이 노트는 가변 모델 카탈로그를 복제하지 않는다.

<a id="핵심-설명" aria-hidden="true"></a>
<strong>적용 범위:</strong> 모델 카드(model card)·출시 공지와 현재 가격·리전·성능은 모델별로 확인한다.

## 공식 출처와 이어 읽기

- [Bedrock 역할과 최신 기능 경계 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/what-is-bedrock.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
