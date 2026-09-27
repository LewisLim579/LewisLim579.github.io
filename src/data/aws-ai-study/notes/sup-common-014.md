---
title: "프롬프트 구성과 퓨샷"
---

프롬프트(prompt)의 명령·입력·문맥·예시는 다른 역할이다. 제로샷은 예시 없이, 퓨샷은 입력-출력 예시로 과업 형식을 알려준다. API의 이전 대화가 현재 요청에 포함되지 않으면 모델이 자동 기억한다고 가정하지 않는다. 템플릿은 재현성을 높이지만 외부 자료의 지시를 신뢰하도록 만들어서는 안 된다. 문서의 예전 Human/Assistant 문자열 형식은 최신 모든 API의 의무 형식으로 일반화하지 않는다.

<a id="독창적-학습-설명" aria-hidden="true"></a>
<strong>적용 범위:</strong> 모델별 프롬프트 형식은 공급자 가이드와 실제 API 계약을 확인한다.

## 공식 출처와 이어 읽기

- [프롬프트 구성과 퓨샷 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/prompt-engineering-guidelines.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
