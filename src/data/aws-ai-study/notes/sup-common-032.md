---
title: "도구 실행 책임"
---

도구 사용(tool use)에서 모델은 필요한 도구와 요청을 제안하고 실제 실행은 앱 코드 또는 지원되는 서버 측 실행이 담당한다. 클라이언트 측은 인수 검증·권한·실행·결과 반환 책임이 앱에 있다. 서버 측은 지원 API/모델 조건과 등록된 도구 정책을 확인한다. 모든 Converse 호출이 도구를 자동 실행한다고 가정하지 않는다.

<a id="독창적-설명과-적용" aria-hidden="true"></a>
<strong>적용 범위:</strong> 서버 측 실행은 지원 API·모델·도구 정책의 조건을 확인한다.

## 공식 출처와 이어 읽기

- [도구 실행 책임 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/tool-use.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
