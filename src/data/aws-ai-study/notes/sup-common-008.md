---
title: "프롬프트 관리"
---

프롬프트(prompt)를 관리할 때는 문장만 저장하지 말고 사용할 모델, 추론 설정(inference configuration), 변수(variable)도 함께 관리한다. 변수는 요청마다 바뀌는 질문이나 문맥을 채워 넣을 자리다. 변형(variant)은 모델이나 메시지, 설정이 서로 다른 후보를 비교하기 위한 구성이다. 버전(version)은 수정 중인 구성의 특정 상태를 고정해 같은 조건으로 재현하거나 배포할 수 있게 한다.

고정된 평가 입력으로 변형을 비교하고, 채택한 버전을 애플리케이션 추론 또는 Flows의 프롬프트 노드에 연결한다. 이 구조에서는 이상 결과가 생겼을 때 '프롬프트를 바꿨다'가 아니라 어느 모델·버전·변수·설정의 조합이 바뀌었는지 조사할 수 있다.

버전을 저장했다고 조직의 검토와 승인(approval), 배포(deployment)가 끝난 것은 아니다. 누가 변경할 수 있는지, 어떤 테스트를 통과해야 하는지, 누가 승인하는지 정해야 한다. 배포 후 문제가 생겼을 때 이전 버전으로 되돌리는 롤백(rollback) 방법도 준비한다. 버전 관리 기능과 이러한 조직의 승인 절차는 구분해서 설계한다. 이는 AIP-C01 과업 1.6의 거버넌스(governance) 요구와 제품 개요를 연결한 설계 설명이며, 제품이 조직의 승인 UI 전체를 제공한다고 확인한 것은 아니다.

<a id="설명" aria-hidden="true"></a>
<strong>적용 범위:</strong> 배포·최적화·승인 흐름은 [프롬프트 버전과 승인](/aws-ai-study/sup-aip-d1-002/)에서 구분한다.

## 공식 출처와 이어 읽기

- [프롬프트 관리 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/prompt-management.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)

용어 확인: [추론(inference)](/aws-ai-study/glossary/#inference).
