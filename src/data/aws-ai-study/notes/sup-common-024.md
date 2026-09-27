---
title: "Converse 요청과 스트림"
---

Converse는 messages/system/inferenceConfig를 사용하고 모델 전용 설정은 별도 필드다. 모델을 교체해도 지원 모달리티·필드는 재검증한다. 스트림은 contentBlockIndex별 델타를 조합하고 messageStop의 stopReason과 metadata를 확인한다. 부분 toolUse JSON을 완전한 인수로 오인해 실행하지 않는다. Prompt Management 프롬프트 사용 시 함께 넣을 수 없는 필드 제한을 확인한다.

<a id="독창적-설명과-적용" aria-hidden="true"></a>
<strong>적용 범위:</strong> 모델별 추가 필드·제약과 실제 스트림 조립은 API 계약에 따라 검증한다.

## 공식 출처와 이어 읽기

- [Converse 요청과 스트림 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/conversation-inference.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
