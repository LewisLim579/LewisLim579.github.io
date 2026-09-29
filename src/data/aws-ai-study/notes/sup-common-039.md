---
title: "지능형 모델 라우팅"
---

Amazon Bedrock Intelligent Prompt Routing은 지원되는 같은 모델 패밀리(model family) 안에서 품질과 비용을 예측해 요청을 보낼 모델을 고른다. 애플리케이션이 직접 구현한 일반 라우터(router)와 이 관리형 기능을 구분한다. 영어 프롬프트(prompt)에 최적화되고 개별 앱의 성능 데이터에 맞추어 자동 적응하지 못한다는 제약도 있다. 모델 후보를 고를 때는 정책, 모달리티(modality), 리전 제한을 먼저 충족시킨 뒤 비용을 최적화한다. 지원 범위는 최신 제품 문서에서 확인한다.

<a id="독창적-설명과-적용" aria-hidden="true"></a>
<strong>적용 범위:</strong> 지원 모델 패밀리·언어 최적화·라우터 옵션은 최신 문서에서 확인한다.

## 공식 출처와 이어 읽기

- [지능형 모델 라우팅 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/prompt-routing.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
