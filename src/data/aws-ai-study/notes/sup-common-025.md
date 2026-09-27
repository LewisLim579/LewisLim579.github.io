---
title: "Step Functions 오류 처리"
---

재시도 가능한 일시 오류와 권한·형식 오류를 나눈다. Retry 후 해결되지 않으면 Catch로 분기한다. IntervalSeconds/BackoffRate/MaxDelaySeconds/MaxAttempts로 대기와 횟수를 제한하고 FULL 지터로 동시 재시도를 분산한다. States.ALL도 모든 종류의 실패를 포착하지는 않는다. 오류 결과를 보존할 ResultPath와 최종 실패 상태를 설계한다. 실제 상태 머신은 이 오류 처리 규칙에 따라 별도로 검증해야 한다.

<a id="독창적-설명과-적용" aria-hidden="true"></a>
<strong>적용 범위:</strong> 재시도·오류 포착 범위는 상태와 오류 종류에 따라 다르다. 이 설명은 실행된 상태 머신이 아니다.

## 공식 출처와 이어 읽기

- [Step Functions 오류 처리 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/step-functions/latest/dg/concepts-error-handling.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
