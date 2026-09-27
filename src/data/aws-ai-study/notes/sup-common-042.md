---
title: "미세 조정과 하이퍼파라미터"
---

[미세 조정(fine-tuning)](/aws-ai-study/glossary/#fine-tuning)은 가중치를 바꾸며 프롬프트만 바꾸는 것과 다르다. 학습률(learning rate)·에포크(epoch)·배치 크기·입력 길이·검증 분할을 관리한다. 저순위 적응(low-rank adaptation, LoRA) r/alpha/dropout과 int8/완전 샤딩 데이터 병렬 처리(Fully Sharded Data Parallel, FSDP) 옵션은 비용·메모리·적응성에 영향을 주지만 모델별 지원을 확인한다. 표 제목의 [추론(inference)](/aws-ai-study/glossary/#inference) 파라미터라는 표현을 따라 학습 파라미터와 추론 설정을 혼동하지 않는다.

<a id="참고-문서의-범위" aria-hidden="true"></a>
<strong>적용 범위:</strong> LoRA·양자화·FSDP 옵션은 모델별 지원이 다르며 학습 설정과 추론 설정을 구별한다.

## 공식 출처와 이어 읽기

- [미세 조정과 하이퍼파라미터 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/sagemaker/latest/dg/jumpstart-foundation-models-fine-tuning.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
