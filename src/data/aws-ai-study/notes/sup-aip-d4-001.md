---
title: "입력 토큰 계산의 정확도와 지원 경계"
---

CountTokens는 지정 모델에 동일 입력을 전송했을 때의 <strong>입력</strong> 토큰(token) 수를 계산한다. 아직 생성하지 않은 출력 길이를 정확히 예측하는 기능이 아니다. 출력은 상한과 실제 사용량을 나누어 예산을 계획한다. 문자 수/4나 단어수×1.3은 특정 언어·모델의 거친 추정일 뿐 한국어를 포함한 보편 토크나이저가 아니다.

runtime의 InvokeModel과 Converse는 입력 구조가 다르므로 실제 [추론(inference)](/aws-ai-study/glossary/#inference)에 사용할 system/messages와 같은 입력으로 계산한다. 모델별 지원 확인이 필요하다. 본문은 일부 Claude/CRIS 전용 모델에는 runtime CountTokens가 없을 수 있고 mantle의 Claude 전용 count_tokens 경로를 별도 설명한다. endpoint·자격 증명 및 액세스 관리(AWS Identity and Access Management, IAM) 서비스 접두사·요청·응답·오류 형식·SDK 지원이 같지 않다. 비 Claude 모델에 Claude 전용 경로를 적용하지 않는다. 본문 모델명과 예제 코드의 Haiku 버전이 다르므로 예제를 현재 지원표의 대체물로 사용하지 않는다.

토큰 계산 요청도 모델의 입력 스키마를 검증하므로 미지원 필드는 거절될 수 있다. 계산 성공과 추론 허가·용량·안전성은 별도다. 사전 계산 후 프롬프트를 수정했다면 이전 값은 그대로 재사용할 수 없다. 계수 API의 실제 호출과 SDK 동작은 별도 검증 대상이다.

<a id="독립-설명" aria-hidden="true"></a>
<strong>적용 범위:</strong> 모델·리전별 지원표와 runtime·mantle의 인증 및 요청 형식은 별도 확인이 필요하다. 토큰 계산 성공은 추론 권한이나 가용 용량을 보장하지 않는다.

## 공식 출처와 이어 읽기

- [입력 토큰 계산의 정확도와 지원 경계 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/count-tokens.html)
- [AIP-C01 영역 4 — 비용·성능·관찰성 최적화](/aws-ai-study/aip-domain-4/)
