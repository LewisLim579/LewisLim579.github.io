---
title: "모델 평가와 RAG 평가"
---

평가는 한 가지 정확도 숫자로 끝나지 않는다. 프로그램 기반 평가는 반복 가능한 데이터세트와 계산 기준이 필요하다. 사람은 분야 적합성이나 표현의 실제 유용성 같은 측면을 판단할 수 있다. [LLM 평가자(LLM-as-a-judge)](/aws-ai-study/glossary/#llm-judge)는 다른 LLM이 답을 채점하고 설명하는 방법이며, 속도를 높일 수 있지만 판정 모델의 오류·편향 가능성을 제거하지는 않는다(방법의 한계에 대한 해설).

[검색 증강 생성(Retrieval Augmented Generation, RAG)](/aws-ai-study/glossary/#rag) 평가는 검색 단계가 올바른 근거를 찾았는지와 생성 단계가 그 근거로 좋은 답을 만들었는지를 나누어 봐야 한다. 공식 본문은 질문뿐 아니라 예상 검색 텍스트 및 답변 등 ground truth가 들어간 데이터세트를 설명한다. 정보가 아예 검색되지 않은 문제를 생성 모델만 바꾸어 해결하려 하면 원인을 놓칠 수 있다.

자체 예시: 반품 규정 질문에서 올바른 규정을 검색했지만 환불 기간을 틀리게 답하면 생성·근거 활용을, 오래된 규정만 검색하면 데이터 최신성·검색을 먼저 조사한다.

<a id="독창적-설명" aria-hidden="true"></a>
<strong>적용 범위:</strong> 지표·지원 모델·리전과 작업 생성 조건은 평가 방식별 문서를 확인한다.

## 공식 출처와 이어 읽기

- [모델 평가와 RAG 평가 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/evaluation.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
