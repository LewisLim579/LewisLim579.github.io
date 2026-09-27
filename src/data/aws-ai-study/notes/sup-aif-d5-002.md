---
title: "Macie의 발견 범위"
---

Amazon Macie는 S3 범용 버킷의 보안·공개 상태를 평가하고 객체의 민감정보를 관리형·사용자 지정 식별자로 탐지한다. 자동 검색은 대표 객체 샘플링을 사용하고 작업은 범위·깊이를 지정하므로 '버킷에 문제 없음'이 모든 바이트의 완벽한 검사와 동일하지 않다. 조사 결과를 EventBridge/Security Hub와 연계할 수 있지만 발견을 자동 삭제나 법적 판단으로 취급하지 않는다. 객체 분석·S3/키 관리 서비스(AWS Key Management Service, KMS) 등 추가 비용을 고려한다. 무료 평가판이 모든 민감정보 검색 작업을 포함하지 않는다는 고지가 있다.


<strong>적용 범위:</strong> 자동 검색은 표본 기반이며 모든 객체의 모든 바이트를 검사했다는 뜻이 아니다. 비용과 검색 범위를 함께 확인한다.

## 공식 출처와 이어 읽기

- [Macie의 발견 범위 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/macie/latest/user/what-is-macie.html)
- [AIF-C01 영역 5 — 보안·규정 준수·거버넌스](/aws-ai-study/aif-domain-5/)
