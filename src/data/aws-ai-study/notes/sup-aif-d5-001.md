---
title: "IAM 보안 모범 사례"
---

AWS Identity and Access Management(IAM)의 기본 접근 원칙은 사람과 워크로드에 맞게 자격 증명을 나누는 것이다. 사람은 페더레이션과 임시 자격 증명, 워크로드는 역할을 통한 임시 자격 증명을 우선한다. 피싱 방지 다중 인증(multi-factor authentication, MFA)와 루트 보호, 사용하지 않는 권한의 정기 검토가 필요하다. 정책의 Action/Resource/Condition을 좁히고 Access Analyzer로 지원되는 외부 접근·정책 문법·활동 기반 권한을 점검한다. 서비스 제어 정책(service control policy, SCP)/리소스 제어 정책(resource control policy, RCP)/권한 경계는 최대 허용 경계를 제한하며 자체적으로 권한을 부여하지 않는다. 장기 키 예외가 있으나 기본 선택으로 코드에 키를 포함하지 않는다.

[AIF 영역 5 출처](/aws-ai-study/references/#aif-d5) → [AIF-C01 영역 5 — 보안·규정 준수·거버넌스](/aws-ai-study/aif-domain-5/#a-인증과-인가와-공동-책임). 최신 문서의 새 기능을 강좌에 등장했다고 하지 않는다.

<strong>적용 범위:</strong> 정책 평가와 API별 예외는 별도 확인이 필요하다. 장기 키 예외가 있더라도 코드에 키를 넣는 것을 기본 설계로 삼지 않는다.

## 공식 출처와 이어 읽기

- [IAM 보안 모범 사례 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/IAM/latest/UserGuide/best-practices.html)
- [AIF-C01 영역 5 — 보안·규정 준수·거버넌스](/aws-ai-study/aif-domain-5/)
