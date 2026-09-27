---
title: "훈련 후 편향 지표"
---

여러 공정성 기준을 동시에 전부 만족시키기 어려우므로 업무·이해관계자 관점에서 지표를 선택한다. 예측 양성 비율 차이(DPPL), 비율의 비(DI), 정확도 차이(AD), [재현율(Recall)](/aws-ai-study/glossary/#recall)차이(RD), [정밀도(Precision)](/aws-ai-study/glossary/#precision)차이(DAR), 특이도 차이(SD), 오류 유형 비교(TE) 등 서로 다른 질문을 다룬다. 원래 레이블 y와 예측 y'를 구분한다. 비율 지표를 건수 차이로 해석하지 않으며 표의 '편향없음' 표현은 해당 지표에만 한정한다. 분모 0/연속값·다중 클래스 확장은 하위 정의를 확인해야 한다.

지표 개수보다 각 지표가 답하는 질문을 구분하는 것이 중요하다. 법적 차별 여부를 숫자 하나로 판정하지 않으며, 집단별 분모·표본 수·오류 유형을 함께 확인한다. [공정성 평가 해설](/aws-ai-study/aif-domain-4/#a-공정성은-한-개의-정확도-점수가-아니다)과 연결해 읽는다.

<strong>적용 범위:</strong> 개별 지표의 수식, 분모가 0인 경우, 연속값·다중 클래스 확장은 각각의 정의에서 확인해야 한다.

## 공식 출처와 이어 읽기

- [훈련 후 편향 지표 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/sagemaker/latest/dg/clarify-measure-post-training-bias.html)
- [AIF-C01 영역 4 — 책임 있는 AI의 측정과 운영](/aws-ai-study/aif-domain-4/)
