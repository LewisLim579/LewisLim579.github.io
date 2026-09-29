---
title: "AppConfig 구성 배포"
---

AWS AppConfig는 애플리케이션 구성(application configuration)을 관리하며, 코드를 다시 배포하지 않고 기능 플래그(feature flag)나 자유형 구성(freeform configuration)을 바꿀 수 있게 한다. 예를 들어 모델 라우팅(routing) 설정을 변경할 때 구성 유효성 검사(configuration validation)로 잘못된 값을 걸러내고, 점진 배포(gradual rollout)로 영향을 조금씩 확인할 수 있다. CloudWatch 경보(alarm)에 따른 롤백(rollback)은 문제가 생긴 구성을 되돌리는 데 사용한다. 다만 설정만 바꿔도 모델의 요청·응답 스키마(schema)나 정책 호환성이 달라질 수 있으므로 이러한 조건도 검증해야 한다.

<a id="참고-문서의-범위" aria-hidden="true"></a>
<strong>적용 범위:</strong> 점진 배포와 롤백에도 모델 스키마·정책 호환성 검증이 필요하다.

## 공식 출처와 이어 읽기

- [AppConfig 구성 배포 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/appconfig/latest/userguide/what-is-appconfig.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
