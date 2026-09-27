---
title: "LLM 평가자"
---

LLM 평가자(LLM-as-a-judge)는 생성기 응답을 지표별 프롬프트로 채점한다. 사람의 정답과 같은 절대 권위는 아니므로 평가 기준을 고정하고 사람 표본과 교정한다. 콘솔 미리보기 일부 예시와 S3 전체 보고서를 구분한다. 평가자 버전을 바꾼 점수를 기존 점수와 무조건 비교하지 않는다.

<a id="독창적-설명과-적용" aria-hidden="true"></a>
<strong>적용 범위:</strong> 평가자 버전·프롬프트와 사람 표본 기준을 고정해야 전후 점수를 비교할 수 있다.

## 공식 출처와 이어 읽기

- [LLM 평가자 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/evaluation-judge.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
