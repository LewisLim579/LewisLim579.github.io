---
title: "RAG 내부 흐름"
---

<a id="입력처리출력" aria-hidden="true"></a>
검색 증강 생성(Retrieval Augmented Generation, RAG)은 검색한 원문 조각을 생성 모델의 근거로 제공한다. 벡터(vector)는 그 조각을 찾기 위한 수치 표현이며 답변 자체가 아니다.

## 입력 → 처리 → 출력
1. 오프라인 수집: 문서를 검색 가능한 표현으로 바꾸고 적당한 단위로 나눈다.
2. 색인: 청크를 [임베딩(embedding)](/aws-ai-study/glossary/#embedding) 모델로 숫자 벡터로 변환하고 원문과의 대응을 유지한다.
3. 질의: 질문도 벡터로 표현하고 의미상 관련 있는 청크를 검색한다.
4. 생성: 검색한 청크를 질문과 함께 생성 모델에 전달한다.

[청킹(chunking)](/aws-ai-study/glossary/#chunking)은 문서 분할이며 토큰화(tokenization)와 동일하지 않다. 임베딩은 검색용 의미 표현이고 생성 답변 자체가 아니다. 원문 대응 정보가 없으면 좋은 답을 얻더라도 출처를 추적하기 어렵다.

## 고유 제약
문서는 float32 와 binary 벡터를 비교한다. 바이너리는 차원당 1 비트, float32는 32 비트이지만, 이 비트 수 비율이 서비스 총비용 절감률을 그대로 뜻하지 않는다. 바이너리를 쓰려면 임베딩 모델과 벡터 스토어 양쪽 지원이 필요하고 표현 정확도 절충이 있다.

전처리 대상인 비정형 문서는 정해진 테이블 스키마가 없는 자료다. 공식 한국어 본문에 “구조화된 프라이빗 데이터”라는 표현이 있지만 같은 절의 영어는 unstructured private data를 가리킨다. 이 교재에서는 비정형 데이터로 구분하며, 저장소에 넣었다는 이유로 문서 내용이 정형화됐다고 보지 않는다.

<strong>적용 범위:</strong> 벡터 형식과 저장소의 호환 조건은 양쪽 문서를 확인한다. 문서·청크·벡터의 대응을 보존해야 한다.

## 공식 출처와 이어 읽기

- [RAG 내부 흐름 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/kb-how-it-works.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
