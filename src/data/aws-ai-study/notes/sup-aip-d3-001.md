---
title: "Bedrock 데이터 보존 — 모델·범위·모드의 구분"
---

유효 보존 모드는 프로젝트 → 계정 → 모델 기본값에서 inherit가 아닌 첫 값으로 결정된다. none/default/aws_review/레거시 provider_data_share는 같은 동작의 다른 이름이 아니다. none은 무보존 요구이며 보존을 요구하는 모델과 충돌하면 요청을 차단한다. 모델을 쓰기 위해 조직의 보존 제한을 자동 완화해서는 안 된다. default의 실제 보존은 모델 조건에 달려 있다.

aws_review는 필요한 모델에 대해 AWS 경계 안에서 보존·사람 검토를 허용하는 모드다. 더 허용적인 계정 모드가 있다고 모든 모델이 데이터를 보존하는 것은 아니며 모델의 allowed_modes와 요구사항을 함께 확인해야 한다. 문서상 provider_data_share는 레거시 이름이며 현재 모델 공급자와 콘텐츠를 공유하지 않는다고 설명한다. 이름만 보고 실제 외부 공유가 수행된다고 결론 내리지 않는다.

Responses의 store=false는 고객이 결과를 다시 조회하지 못하도록 하는 상태와 관계되며 그 자체로 안전 검토용 데이터 보존까지 없음을 보장하지 않는다. none에서는 store=true가 거절되고 배경 모드도 사용할 수 없다고 이 페이지는 설명한다. 앱 자체 로그·S3·대화 캐시의 삭제는 이 설정과 별도다.

확인일 문서는 aws_review가 필요한 특정 Claude 모델의 입력·출력이 최대 30일 동안 AWS 경계에 보존될 수 있고, 교차 리전 추론이면 처리 대상 리전에 저장된다고 설명한다. 이를 모든 Amazon Bedrock 모델·API의 보편 30일 규칙으로 확대하지 않는다. 해당 페이지의 Claude Fable 5/5.1·Opus 4.8 예시는 현재 문서 조건이며 강좌의 Claude-v2 예제와 동일한 버전이 아니다. 모델별 조건·침해 탐지 상세는 하위 문서 잔여다.

자격 증명 및 액세스 관리(AWS Identity and Access Management, IAM)과 조직 정책으로 보존 설정을 바꿀 수 있는 주체를 제한한다. 설정 변경 권한의 통제와 데이터의 실제 처리 경로는 서로 다르다. 정책만으로 기존 로그나 모든 복제본이 삭제되는 것은 아니므로 저장 위치·보존 기한·삭제 증거를 별도 관리한다.

<a id="독립-설명" aria-hidden="true"></a>
<a id="통합" aria-hidden="true"></a>
<strong>적용 범위:</strong> 위 제약과 예외를 적용 대상의 현재 공식 문서와 대조한다. 이 해설은 API 실행 성공이나 법적 준수를 보증하지 않는다.

## 공식 출처와 이어 읽기

- [Bedrock 데이터 보존 — 모델·범위·모드의 구분 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/data-retention.html)
- [AIP-C01 영역 3 — 안전·프라이버시·거버넌스](/aws-ai-study/aip-domain-3/)
