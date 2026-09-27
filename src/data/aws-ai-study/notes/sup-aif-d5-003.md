---
title: "Lake Formation 접근 제어"
---

AWS Lake Formation은 S3 데이터와 Glue Data Catalog 메타데이터에 세분화된 접근을 관리하며 자격 증명 및 액세스 관리(AWS Identity and Access Management, IAM)을 보강한다. 행·열·셀 필터와 태그 기반 관리, 교차 계정 공유를 지원하지만 지원 엔진과 접근 경로의 조건을 확인해야 한다. 하이브리드 모드는 기존 IAM 접근과 Lake Formation 권한을 점진적으로 적용하는 선택이다. 데이터 카탈로그는 메타데이터이고 실제 데이터를 무조건 그 안으로 복사한다는 뜻은 아니다. 최신 페더레이션 기능은 강좌의 예시보다 넓지만 시험 필수로 자동 확대하지 않는다.


<strong>적용 범위:</strong> 세분화된 권한은 통합 엔진과 접근 경로의 지원 조건 안에서 적용된다. 직접 S3 접근 경로도 함께 점검한다.

## 공식 출처와 이어 읽기

- [Lake Formation 접근 제어 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/lake-formation/latest/dg/what-is-lake-formation.html)
- [AIF-C01 영역 5 — 보안·규정 준수·거버넌스](/aws-ai-study/aif-domain-5/)
