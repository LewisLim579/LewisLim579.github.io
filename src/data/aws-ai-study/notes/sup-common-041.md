---
title: "Flows 버전과 별칭"
---

Amazon Bedrock Flows는 노드(node)의 출력과 다음 노드의 입력을 연결해 모델 호출, 지식 기반(knowledge base) 검색, Lambda 실행 등의 단계를 구성한다. 수정하며 테스트하는 초안(draft)과 게시 후 변경할 수 없는 버전(version)은 다르다. 애플리케이션은 별칭(alias)을 통해 버전을 호출하므로, 별칭이 가리키는 버전을 바꾸어 업그레이드하거나 이전 버전으로 롤백(rollback)할 수 있다. 화면에서 노드를 연결했다고 검증이 끝난 것은 아니다. IAM 권한, 실패 시 분기와 단계별 입력·출력 스키마(schema)를 확인해야 한다.

<a id="참고-문서의-범위" aria-hidden="true"></a>
<strong>적용 범위:</strong> 하위 노드의 입력·출력 스키마와 별칭 배포 조건은 별도 확인한다.

## 공식 출처와 이어 읽기

- [Flows 버전과 별칭 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/flows.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
