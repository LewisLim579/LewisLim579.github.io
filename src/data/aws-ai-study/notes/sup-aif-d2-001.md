---
title: "트랜스포머 구성요소"
---

트랜스포머(transformer)의 입력 처리에서 토큰화(tokenization)는 문자열을 모델 어휘의 항목에 대응시키고, [임베딩(embedding)](/aws-ai-study/glossary/#embedding)은 이산 항목을 학습 가능한 연속 [벡터(vector)](/aws-ai-study/glossary/#vector)로 표현한다. 위치 정보는 순서의 의미를 반영한다. 셀프 어텐션(self-attention)은 문맥 속 관련 요소를 가중해 표현을 바꾸며 피드포워드 층·잔차 연결·정규화(normalization)와 결합한다. 마지막 로짓에 소프트맥스를 적용하면 토큰(token) 확률 분포가 된다. 숫자 ID 자체가 의미 거리라는 뜻은 아니다. 이 페이지의 단어·과일 좌표는 설명 비유이며 실제 토크나이저·임베딩 알고리즘의 일반 규칙이 아니다.


<a id="참고-문서의-범위" aria-hidden="true"></a>
<strong>적용 범위:</strong> 입력 임베딩, 위치 정보, 트랜스포머 블록과 출력 확률의 관계를 다룬다. 모든 구조 변형과 수학적 유도까지 다루지는 않는다.

## 공식 출처와 이어 읽기

- [트랜스포머 구성요소 ·AWS 공식 문서](https://aws.amazon.com/ko/what-is/transformers-in-artificial-intelligence/)
- [AIF-C01 영역 2 — 생성형 AI의 원리와 활용](/aws-ai-study/aif-domain-2/)
