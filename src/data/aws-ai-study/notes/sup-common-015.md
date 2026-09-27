---
title: "추론 파라미터"
---

추론 파라미터(inference parameters)는 응답 생성 시의 선택과 종료를 조절한다. 온도(temperature)는 토큰(token) 분포를 조정하고 Top K(상위 후보 개수)는 후보 수, Top P(누적 확률 기준)는 누적 확률 질량 기준으로 후보를 제한한다. 최대 토큰·중지 시퀀스는 출력 종료 조건이다. 온도를 낮추는 것은 사실 검증이나 개인정보 보호가 아니다. 모델별 허용 필드와 범위가 다르므로 단일 설정을 모든 모델에 복사하지 않는다.

<a id="독창적-학습-설명" aria-hidden="true"></a>
<strong>적용 범위:</strong> 허용 파라미터와 값의 범위는 모델마다 다르다. 낮은 온도로 사실 검증이나 개인정보 보호를 대신하지 않는다.

## 공식 출처와 이어 읽기

- [추론 파라미터 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/inference-parameters.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
