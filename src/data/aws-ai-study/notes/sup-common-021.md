---
title: "청킹의 설계 절충"
---

고정 크기는 단순하고 중복은 경계 문맥을 보완하나 저장·토큰(token)을 늘린다. 계층적 [청킹(chunking)](/aws-ai-study/glossary/#chunking)은 작은 하위 청크로 검색하고 상위 문맥을 제공하므로 결과 수가 줄 수 있다. 시맨틱 청킹은 의미 경계를 활용하나 추가 비용이 있다. 텍스트 청킹과 멀티모달 [임베딩(embedding)](/aws-ai-study/glossary/#embedding) 단계의 분할을 혼동하지 않는다. 청킹 없음은 문서를 하나로 취급하므로 긴 문서 검색과 페이지 인용에 제약이 있다.

<a id="독창적-학습-설명" aria-hidden="true"></a>
<strong>적용 범위:</strong> 분할 방식은 질문별 검색 품질과 비용을 함께 측정해 선택한다.

## 공식 출처와 이어 읽기

- [청킹의 설계 절충 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/kb-chunking.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
