---
title: "추론 방식 선택"
---

## 선택 기준
| 요구 | 후보 | 조건·주의 |
|---|---|---|
| 대화형·짧은 지연 | 실시간 엔드포인트 | 지속 서비스 자원과 트래픽에 대한 용량 관리 필요 |
| 호출이 드물고 유휴 시간이 큼 | 서버리스 추론 | 콜드 스타트를 허용할 수 있는지 확인 |
| 큰 요청·긴 처리, 나중에 결과 수신 가능 | 비동기 추론 | 요청을 큐에 넣는 방식; 대화형 즉시 응답과 다름 |
| 사전 훈련 모델을 UI로 빨리 배포 | Studio의 JumpStart | 세부 사용자 지정보다 간소화에 초점 |
| 자체 모델의 배포 구성을 제어 | ModelBuilder | Python과 배포 설정 관리 필요 |
| 반복 가능한 대규모 배포 | 코드형 인프라(infrastructure as code, IaC)/CloudFormation | 인프라 코드와 지속적 통합·전달(continuous integration /continuous delivery, CI/CD) 운영 역량 필요 |

문서상 비동기 추론의 예시 한도는 요청 최대 1GB·처리 최대 1시간이다. 이는 2026-09-20 확인한 SageMaker AI 해당 방식의 조건이며 모든 AWS 모델/API의 공통 한도가 아니다. 실제 배포 전 전용 문서와 할당량을 재확인해야 한다.

대량 데이터를 모아 처리하는 방식은 [배치 변환](/aws-ai-study/sup-aif-d1-003/)에서 비교한다. 서버리스는 인프라 관리 방식, 비동기는 응답 전달 방식이므로 개념 축을 혼동하지 않는다.

<a id="참고-문서의-범위" aria-hidden="true"></a>
<strong>적용 범위:</strong> 여기서는 Amazon SageMaker AI의 추론 선택 기준을 다룬다. 엔드포인트별 한도와 가격은 배포 전에 해당 방식의 공식 문서에서 확인한다.

## 공식 출처와 이어 읽기

- [추론 방식 선택 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/sagemaker/latest/dg/deploy-model.html)
- [AIF-C01 영역 1 — 데이터·학습·추론과 서비스 선택](/aws-ai-study/aif-domain-1/)
