---
title: "교차 리전 추론"
---

[추론(inference)](/aws-ai-study/glossary/#inference) 프로파일이 모델과 라우팅 대상 리전을 정의한다. 지리적 프로파일과 글로벌 프로파일은 데이터 처리 위치 제약이 다르다. 용량·복원력을 높여도 데이터 레지던시/서비스 제어 정책(service control policy, SCP)를 우회하면 안 된다. 현재 문서에서 프로파일은 [프로비저닝된 처리량(Provisioned Throughput)](/aws-ai-study/glossary/#provisioned-throughput)을 지원하지 않는다고 명시한다. CloudTrail의 소스 리전 기록과 실제 inferenceRegion을 연결한다.

<a id="독창적-학습-설명" aria-hidden="true"></a>
<strong>적용 범위:</strong> 모델과 지리적·글로벌 프로파일별 대상 리전은 최신 지원 목록을 확인한다.

## 공식 출처와 이어 읽기

- [교차 리전 추론 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/cross-region-inference.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
