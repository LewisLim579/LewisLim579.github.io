---
title: "OpenSearch 샤드 선택"
---

OpenSearch의 샤드(shard)는 인덱스를 분할한 단위다. 너무 큰 샤드는 복구가 무거워지고 너무 많은 작은 샤드는 CPU/메모리 오버헤드가 증가한다. 데이터 증가·인덱싱 오버헤드·목표 샤드 크기로 초기 수를 추정하되 대표 워크로드로 검증한다. 기본 샤드 수 변경의 어려움과 재인덱싱 전략을 고려한다. 일반 검색 지침의 GiB 숫자를 모든 [벡터(vector)](/aws-ai-study/glossary/#vector) workload의 최적값으로 일반화하지 않는다.

<a id="참고-문서의-범위" aria-hidden="true"></a>
<strong>적용 범위:</strong> 버전별 제한과 벡터 워크로드의 실제 부하로 샤드 수를 검증한다.

## 공식 출처와 이어 읽기

- [OpenSearch 샤드 선택 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/opensearch-service/latest/developerguide/bp-sharding.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
