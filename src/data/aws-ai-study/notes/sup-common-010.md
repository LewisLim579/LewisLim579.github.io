---
title: "관찰성 — 지표·감사·호출 로그의 차이"
---

관찰성(observability)을 설계할 때 지표·감사·호출 로그의 수집 대상을 구분한다. Amazon CloudWatch 지표는 호출량·지연 같은 운영 상태를 수치로 추적하는 축이다. CloudTrail은 API 활동을 감사하는 축이다. 모델 호출 로깅은 프롬프트·응답을 포함한 요청 단위 분석을 지원하는 별도 축이다. 하나를 켰다고 다른 축의 증거까지 자동으로 확보되는 것은 아니다.

페이지는 bedrock-runtime의 Converse/ConverseStream/InvokeModel/InvokeModelWithResponseStream을 설명하며 다른 엔드포인트에는 별도 모니터링 문서를 보도록 구분한다. 따라서 API가 유사해 보여도 관찰성 범위를 확인해야 한다.

한국어 문서와 영어 문서의 용어가 다르면 API 이름과 실제 수집 범위를 함께 확인한다. 특히 모델 호출 로깅(model invocation logging)을 한국어 제목에서 “모델 간접 호출”이라고 표현하더라도 별개의 호출 방식을 뜻하는 것은 아니다.

<a id="설명" aria-hidden="true"></a>
<strong>적용 범위:</strong> 엔드포인트별 모니터링 범위는 다르다. [모델 호출 로깅](/aws-ai-study/sup-common-012/)의 지원 조건과 함께 확인한다.

## 공식 출처와 이어 읽기

- [관찰성 — 지표·감사·호출 로그의 차이 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/monitoring.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
