---
title: "Model Registry"
---

모델 레지스트리(Model Registry)는 모델 그룹에 버전을 등록하고 훈련 지표·계보·승인 상태를 연결한다. 등록은 배포 성공과 다르다. 모델뿐 아니라 전처리·어댑터·프롬프트 호환성을 버전 묶음으로 관리하고 롤백 가능한 이전 버전을 유지하는 것은 본문을 바탕으로 한 자체 설계 해설이다.

<a id="독창적-설명과-적용" aria-hidden="true"></a>
<strong>적용 범위:</strong> 등록과 승인 이후에도 실제 배포·품질·호환성 검증이 필요하다.

## 공식 출처와 이어 읽기

- [Model Registry ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/sagemaker/latest/dg/model-registry.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
