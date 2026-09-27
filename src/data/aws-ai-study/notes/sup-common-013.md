---
title: "모델 사용자 지정"
---

[지도 미세 조정(supervised fine-tuning, SFT)](/aws-ai-study/glossary/#supervised-fine-tuning)은 입력-정답으로 가중치를 조정한다. [강화 미세 조정(reinforcement fine-tuning, RFT)](/aws-ai-study/glossary/#reinforcement-fine-tuning)은 보상 함수의 피드백을 사용한다. [증류(distillation)](/aws-ai-study/glossary/#distillation)는 교사 응답을 이용해 작은 학생 모델을 과업에 맞추는 접근이다. [검색 증강 생성(Retrieval Augmented Generation, RAG)](/aws-ai-study/glossary/#rag)은 조회한 자료를 [추론(inference)](/aws-ai-study/glossary/#inference) 컨텍스트로 제공하므로 이와 다르다. 훈련 토큰(token)·에포크(epoch)·모델 저장 비용과 평가·배포 비용을 고려한다. 지원 모델과 방법을 별도로 확인한다.

<a id="독창적-학습-설명" aria-hidden="true"></a>
<strong>적용 범위:</strong> 사용자 지정 방법별 지원 모델과 훈련·저장·배포 비용을 별도 확인한다.

## 공식 출처와 이어 읽기

- [모델 사용자 지정 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/custom-models.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
