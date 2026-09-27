---
title: "AppConfig 구성 배포"
---

AWS AppConfig는 애플리케이션 구성(application configuration)을 관리한다. 코드를 재배포하지 않고 기능 플래그·자유형 구성을 배포할 수 있다. 구성 유효성 검사·점진 롤아웃·CloudWatch 경보 기반 롤백은 모델 라우팅 설정 변경의 위험을 줄인다. 설정만 바꿔도 모델 스키마·정책 호환성이 달라질 수 있으므로 검증해야 한다.

<a id="참고-문서의-범위" aria-hidden="true"></a>
<strong>적용 범위:</strong> 점진 배포와 롤백에도 모델 스키마·정책 호환성 검증이 필요하다.

## 공식 출처와 이어 읽기

- [AppConfig 구성 배포 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/appconfig/latest/userguide/what-is-appconfig.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
