---
title: "프롬프트 버전과 배포 승인 구분"
---

프롬프트(prompt)를 배포할 준비가 되면 버전(version)을 만들어 애플리케이션이 사용할 구성을 고정한다. 문제가 생겼을 때 이전 버전으로 되돌리는 롤백(rollback)도 이 버전 정보를 이용한다. 다만 버전을 만드는 기능이 조직의 검토(review), 승인(approval), 평가(evaluation)까지 대신하는 것은 아니다.

[프롬프트 관리](/aws-ai-study/sup-common-008/)의 버전 기능과 조직의 승인 워크플로(approval workflow)를 나누어 설계한다. 예를 들어 작성자, 검토자, 관리자가 순서대로 승인해야 한다면 각 단계의 담당자와 통과 조건을 정하고 실제 제품 기능과 권한 정책으로 구현할 수 있는지 확인한다. 버전 생성 화면이 있다는 사실만으로 이러한 3단계 승인 기능이 자동 제공된다고 가정하지 않는다. 전용 승인 UI의 지원 여부는 구현 전에 확인해야 한다.

자체 예시: 프롬프트 v3의 품질 평가가 좋아도 승인 없이 프로덕션 참조를 바꾸지 않는다. 승인 대상에는 모델·프롬프트 버전·[추론(inference)](/aws-ai-study/glossary/#inference) 설정·검증 규칙을 같이 묶고 실패 시 돌아갈 조합을 남긴다. 실제 배포 전에 이 버전 조합으로 테스트해야 한다.

<a id="독립-설명" aria-hidden="true"></a>
<strong>적용 범위:</strong> 프롬프트 버전 기능과 조직의 승인 절차는 다르다. 전용 승인 UI의 존재 여부와 시스템별 구현은 별도 확인이 필요하다.

## 공식 출처와 이어 읽기

- [프롬프트 버전과 배포 승인 구분 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/prompt-management-deploy.html)
- [AIP-C01 영역 1 — 모델 통합·데이터·검색·프롬프트 설계](/aws-ai-study/aip-domain-1/)
