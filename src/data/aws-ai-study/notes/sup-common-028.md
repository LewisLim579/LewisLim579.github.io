---
title: "Knowledge Bases 동기화"
---

Amazon Bedrock Knowledge Bases의 데이터 동기화(data synchronization)에서는 원문의 추가·수정·삭제를 색인에 반영한다. 원문 추가·수정·삭제는 동기화와 재인덱싱이 필요하다. 일반적으로 변경 문서를 다시 구문분석·[청킹(chunking)](/aws-ai-study/glossary/#chunking)·[임베딩(embedding)](/aws-ai-study/glossary/#embedding)한다. 메타데이터만 변경, CSV가 아닌 데이터, 사용자 지정 변환 Lambda 없음 조건이 모두 맞으면 기존 임베딩 재사용 최적화가 가능하다. 삭제 완료는 색인에서도 사라졌는지 확인한다.

<a id="독창적-설명과-적용" aria-hidden="true"></a>
<strong>적용 범위:</strong> 탭별 실행 예시와 동기화 완료·삭제 반영은 환경에서 별도 검증해야 한다.

## 공식 출처와 이어 읽기

- [Knowledge Bases 동기화 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/kb-data-source-sync-ingest.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
