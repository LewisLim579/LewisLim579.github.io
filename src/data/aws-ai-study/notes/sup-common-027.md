---
title: "Model Registry"
---

모델 레지스트리(Model Registry)는 모델 그룹(model group)에 버전을 등록하고 훈련 지표, 모델의 계보(lineage), 승인 상태(approval status)를 연결한다. 계보는 해당 모델이 어떤 데이터와 훈련 과정을 거쳐 만들어졌는지 추적하는 정보다. 모델을 등록했다는 사실만으로 배포가 성공한 것은 아니다. 실제 시스템에서는 전처리(preprocessing), 어댑터(adapter), 프롬프트(prompt)도 모델 버전과 호환되어야 한다. 따라서 함께 검증한 버전 조합을 관리하고, 문제가 생기면 이전 조합으로 롤백(rollback)할 수 있도록 남겨 둔다. 이는 Registry의 자동 보장이 아니라 애플리케이션에서 설계할 운영 방법이다.

<a id="독창적-설명과-적용" aria-hidden="true"></a>
<strong>적용 범위:</strong> 등록과 승인 이후에도 실제 배포·품질·호환성 검증이 필요하다.

## 공식 출처와 이어 읽기

- [Model Registry ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/sagemaker/latest/dg/model-registry.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
