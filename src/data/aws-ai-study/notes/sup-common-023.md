---
title: "교차 리전 추론"
---

교차 리전 추론(cross-Region inference)은 추론 프로파일(inference profile)에 정의된 모델과 대상 리전으로 요청을 전달한다. 지리적 프로파일(geographic profile)과 글로벌 프로파일(global profile)은 데이터를 처리할 수 있는 위치가 다르다. 용량과 복원력(resilience)을 높이려는 목적이어도 데이터 레지던시(data residency), 즉 데이터를 보관·처리할 위치에 관한 요구와 서비스 제어 정책(service control policy, SCP)을 지켜야 한다. 교차 리전 추론 프로파일은 프로비저닝된 처리량(Provisioned Throughput)을 지원하지 않는다는 조건도 확인한다. 요청 경로를 조사할 때는 CloudTrail의 소스 리전(source Region) 기록과 실제 처리 리전인 `inferenceRegion`을 연결한다.

<a id="독창적-학습-설명" aria-hidden="true"></a>
<strong>적용 범위:</strong> 모델과 지리적·글로벌 프로파일별 대상 리전은 최신 지원 목록을 확인한다.

## 공식 출처와 이어 읽기

- [교차 리전 추론 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/cross-region-inference.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)

용어 확인: [추론(inference)](/aws-ai-study/glossary/#inference) · [프로비저닝된 처리량(Provisioned Throughput)](/aws-ai-study/glossary/#provisioned-throughput).
