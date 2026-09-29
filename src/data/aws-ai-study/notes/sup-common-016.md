---
title: "설명 가능성과 SHAP"
---

섀플리 값 기반 특징 기여도(SHapley Additive exPlanations, SHAP)는 기준 예측과 비교해 각 특징(feature)이 예측 결과에 얼마나 기여했는지 설명한다. 부분 의존도 도표(partial dependence plot, PDP)는 특정 특징의 값이 달라질 때 모델 출력이 어떻게 달라지는지 살펴보는 데 사용한다. 한 건의 예측을 설명하는 것과 모델의 전반적인 동작을 설명하는 것은 구분한다. 모델이 자연어로 그럴듯한 이유를 생성했다고 해서 실제 특징 기여도를 분석한 것은 아니다. Clarify 문서에는 신규 고객 이용 제한이 안내되어 있으므로, 시험 개념을 공부하는 것과 서비스를 새로 도입할 수 있는지는 별도로 확인한다.

<a id="독창적-학습-설명" aria-hidden="true"></a>
<strong>적용 범위:</strong> Clarify 신규 고객 이용 제한은 2026년 9월 20일 문서 검토 기준이다. 수학적 세부와 현재 이용 가능 여부는 별도로 확인한다.

## 공식 출처와 이어 읽기

- [설명 가능성과 SHAP ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/sagemaker/latest/dg/clarify-model-explainability.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
