---
title: "Glue Data Quality"
---

AWS Glue Data Quality는 데이터 품질 정의 언어(Data Quality Definition Language, DQDL)의 규칙으로 최신성·무결성 등 품질을 평가한다. 카탈로그의 저장 데이터 검사와 추출·변환·적재(extract, transform, load, ETL) 안의 사전 필터링은 적용 시점이 다르다. 규칙 통과율이 높아도 답변의 의미적 정확성은 별도다. 중첩·목록 데이터의 제약과 평면화 필요를 고려한다. 누락 ID/중복·빈 본문·손상 파일은 생성 모델 호출 전 격리한다는 예시는 자체 설계다.

<a id="독창적-설명과-적용" aria-hidden="true"></a>
<strong>적용 범위:</strong> 중첩·목록 데이터와 한도는 규칙 및 엔진별 조건을 확인한다.

## 공식 출처와 이어 읽기

- [Glue Data Quality ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/glue/latest/dg/glue-data-quality.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
