---
title: "자동 평가 보고서 해석"
---

입력 프롬프트 수와 성공 응답 수가 다르면 성공 응답만으로 계산한 지표에 누락 편향이 생길 수 있다. 오류와 미응답을 별도로 보고한다. BERTScore는 문맥 [임베딩(embedding)](/aws-ai-study/glossary/#embedding)과 코사인 유사도로 후보·참조 문장의 단어를 대응시키며 문자열의 정확 일치와는 다르다. 입력 변형 전후의 점수 차이는 견고성을 평가하는 한 방법이다.

[F1 점수(F1 score)](/aws-ai-study/glossary/#f1)는 [정밀도(Precision)](/aws-ai-study/glossary/#precision)와 [재현율(Recall)](/aws-ai-study/glossary/#recall)의 조화 평균이다. 일반적인 분류 F1은 `2PR/(P+R)`이며 P와 R을 나누는 수식이 아니다. 평가 보고서의 F1이라는 이름만 보고 모든 과업의 토큰(token) 대응·평균 방식까지 같다고 가정하지 않는다. [분류 평가 지표](/aws-ai-study/sup-aif-d1-010/)와 해당 과업의 계산 정의를 함께 확인한다.

<a id="참고-문서의-범위" aria-hidden="true"></a>
<strong>적용 범위:</strong> 과업별 계산·변형 방식·미응답 처리를 확인한다. F1은 정밀도와 재현율의 조화 평균이다.

## 공식 출처와 이어 읽기

- [자동 평가 보고서 해석 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/model-evaluation-report-programmatic.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
