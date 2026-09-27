---
title: "프롬프트 캐싱의 조건"
---

[프롬프트 캐싱(prompt caching)](/aws-ai-study/glossary/#prompt-caching)은 반복되는 입력 접두사의 처리 결과를 재사용하는 것이며 완성된 답변을 반환하는 응답 캐시와 다르다. 안정적인 지침·참고자료를 앞에 놓고 바뀌는 질문을 뒤에 배치하면 재사용 기회가 커진다.

암시적 방식은 적격 접두사를 자동으로 재사용하려 하고 명시적 방식은 지원되는 캐시 제어·체크포인트로 경계를 지정한다. 두 경우 모두 적중을 보장하지 않는다. 최소 누적 토큰(token) 수 미달, 접두사 변경, 유효 기간(time to live, TTL) 경과, 모델/API 조건 때문에 [추론(inference)](/aws-ai-study/glossary/#inference) 성공과 캐시 적중이 서로 다를 수 있다.

캐시 쓰기가 일반 입력보다 비쌀 수 있으므로 읽기 절감액과 쓰기 비용을 함께 비교한다. 문서상 온디맨드 엔드포인트에 지원되며 배치 추론 API는 지원되지 않는다. 긴 TTL이 유용한 일괄성 업무라는 표현을 배치 API 지원으로 혼동하지 않는다. 모델별 TTL·최소 토큰·가격 수치는 전역 공통값으로 암기하지 않는다.

추가 확인: 체크포인트의 최소 토큰은 앞선 접두사의 누적 토큰 기준이다. tools → system → messages의 앞선 콘텐츠 변경은 뒤 캐시에도 영향을 준다. TTL/최대 체크포인트·캐시 쓰기 요금은 모델마다 다르다. Converse에서는 inputTokens가 비캐시 입력만 나타날 수 있으므로 총 입력은 inputTokens+cacheReadInputTokens+cacheWriteInputTokens로 확인한다. 1시간 TTL의 장기 작업 예시를 배치 추론 API 지원으로 읽지 않는다.

<a id="설명" aria-hidden="true"></a>
<strong>적용 범위:</strong> 선택형 API·코드 예시와 모델 카드(model card) 전체를 검증한 실행 안내는 아니다. 모델별 TTL·요금·최소 토큰을 확인한다.

## 공식 출처와 이어 읽기

- [프롬프트 캐싱의 조건 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/prompt-caching.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
