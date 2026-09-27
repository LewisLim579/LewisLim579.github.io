---
title: "검색 필터·리랭킹·질의 분해"
---

시맨틱 검색(semantic search)은 의미 [벡터(vector)](/aws-ai-study/glossary/#vector)로 관련 후보를 찾는다. 하이브리드 검색(hybrid search)은 키워드 검색과 벡터 검색을 함께 사용한다. 하이브리드·필터는 저장소와 엔진별 지원 조건이 있다. 메타데이터의 시각·소유권·타입을 일관되게 수집한다. 리랭킹은 검색 후보의 순서를 개선하지만 후보에 없는 정답을 만들지 못한다. 질의 분해는 하위 질문을 찾아 결합하므로 호출 수·지연이 늘 수 있다. 사용자 질의로 생성한 필터를 권한의 신뢰 근거로 쓰지 않는다.

<a id="독창적-학습-설명" aria-hidden="true"></a>
<strong>적용 범위:</strong> 저장소·엔진별 필터와 검색 유형, API별 예시를 별도 확인한다.

## 공식 출처와 이어 읽기

- [검색 필터·리랭킹·질의 분해 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/kb-test-config.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
