---
title: "Converse 요청과 스트림"
---

Converse 요청에서는 대화를 `messages`, 시스템 지침을 `system`, 공통 추론 설정을 `inferenceConfig`에 넣는다. 모델 전용 설정은 별도 필드로 전달한다. 모델을 교체할 때는 지원 모달리티(modality)와 필드를 다시 검증해야 한다. 스트리밍(streaming) 응답은 `contentBlockIndex`별로 나누어 델타(delta), 즉 차례로 도착한 변경분을 합친다. 이후 `messageStop`의 `stopReason`과 `metadata`를 확인해 종료 상태를 판단한다. 일부만 도착한 `toolUse` JSON을 완성된 도구 인수(tool arguments)로 보고 실행해서는 안 된다. Prompt Management의 프롬프트를 사용할 때는 함께 보낼 수 없는 필드가 있으므로 API의 입력 조건을 확인한다.

<a id="독창적-설명과-적용" aria-hidden="true"></a>
<strong>적용 범위:</strong> 모델별 추가 필드·제약과 실제 스트림 조립은 API 계약에 따라 검증한다.

## 공식 출처와 이어 읽기

- [Converse 요청과 스트림 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/conversation-inference.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
