---
title: "S3 수명 주기 전환 조건"
---

Amazon S3 수명 주기(S3 Lifecycle)에서 스토리지 클래스(storage class)를 바꾸려면 지원 전환 경로, 객체 크기, 최소 저장 기간(minimum storage duration)을 먼저 확인한다. 빨리 삭제하거나 전환할 때의 비용, 복원 시간과 임시 복사본 비용도 함께 계산한다. 2024년 9월에는 작은 객체의 기본 전환 동작이 바뀌었다. 기본적으로 128KB 미만 객체의 전환이 제한되지만 변경 전 구성에는 예외가 있으므로 규칙 생성 시점과 수정 여부를 확인해야 한다. S3 Glacier Flexible Retrieval과 S3 Glacier Deep Archive는 즉시 읽는 방식이 아니라 복원(restore) 과정이 필요하다. 복원했다고 원래 아카이브 객체(archive object)가 자동으로 일반 스토리지 클래스로 바뀌는 것도 아니다. 암호화(encryption)는 전환 중에도 유지된다. 실제 비용은 현행 요금표로 계산한다.

강좌의 '생성 5일 후 Standard-IA' 예시는 이 페이지 읽기만으로 유효한 구성이라고 확인되지 않아 노트의 배포 가능한 규칙으로 채택하지 않는다. [AIF-C01 영역 5 — 보안·규정 준수·거버넌스](/aws-ai-study/aif-domain-5/#d-거버넌스는-소유자와-수명주기를-정하는-일)에서 일반 원리와 실제 지원 조건을 분리한다.

<strong>적용 범위:</strong> 전환 경로·최소 저장 기간·요금·복원 조건은 공식 표를 확인해야 한다. 특정 일수 예시를 곧바로 실행 가능한 수명 주기 규칙으로 사용하지 않는다.

## 공식 출처와 이어 읽기

- [S3 수명 주기 전환 조건 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/AmazonS3/latest/userguide/lifecycle-transition-general-considerations.html)
- [AIF-C01 영역 5 — 보안·규정 준수·거버넌스](/aws-ai-study/aif-domain-5/)
