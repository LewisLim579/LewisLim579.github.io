---
title: "PrivateLink와 네트워크 경계"
---

인터페이스 엔드포인트로 가상 프라이빗 클라우드(Amazon Virtual Private Cloud, VPC)에서 퍼블릭 IP나 인터넷 경로 없이 Amazon Bedrock에 접근한다. DNS·엔드포인트 정책·호출 역할을 함께 설계한다. 사설 경로는 모델 권한이나 테넌트 문서 권한을 대신하지 않는다. 컨트롤 플레인과 런타임 API의 목적을 구분한다.

<a id="독창적-학습-설명" aria-hidden="true"></a>
<strong>적용 범위:</strong> 엔드포인트 정책의 전체 예시와 실제 네트워크·DNS·권한 조합은 검증하지 않은 구현 범위다.

## 공식 출처와 이어 읽기

- [PrivateLink와 네트워크 경계 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/vpc-interface-endpoints.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
