---
title: "Knowledge Bases 선택"
---

Amazon Bedrock Knowledge Bases(지식 기반)는 외부 자료의 검색과 생성 모델의 응답을 연결한다.

## 검색과 생성의 연결
[검색 증강 생성(Retrieval Augmented Generation, RAG)](/aws-ai-study/glossary/#rag)은 질문 시점에 데이터 소스에서 관련 정보를 찾고 그 자료를 모델 응답의 근거로 제공한다. Knowledge Bases는 이 검색·생성 연결의 관리 부담을 줄인다. 응답에 인용을 붙일 수 있지만, 인용 존재만으로 응답 전체가 사실이 되는 것은 아니다. 원자료 내용과 생성 문장의 부합 여부는 평가해야 한다.

현재 페이지는 관리형과 고객 관리형 지식 기반을 구분한다. 관리형은 수집·인덱싱·저장·검색 기반 운영을 서비스가 담당하며 일부 커넥터 및 문서 권한 연계 기능을 설명한다. 고객 관리형은 [벡터(vector)](/aws-ai-study/glossary/#vector) 스토어와 관련 구성을 더 직접 제어하는 방향이다. 모든 커넥터가 동일한 접근 제어 목록(access control list, ACL) 기능을 제공한다고 일반화하지 않는다. 문서에는 웹 크롤러 예외가 있다.

이 제품의 관리 옵션과 시험 가이드의 RAG 원리는 구분한다. 시험의 RAG 원리와 최신 제품의 관리 옵션을 별개로 기록한다. 리랭킹·멀티모달 쿼리·이미지 검색은 이 페이지에서 기능 존재만 확인했으며 구현 전용 문서와 리전 확인은 남았다.

<a id="참고-문서의-범위" aria-hidden="true"></a>
<strong>적용 범위:</strong> 커넥터별 문서 권한 연계, 리랭킹·멀티모달 검색·리전 지원은 각각의 구현 문서에서 확인한다.

## 공식 출처와 이어 읽기

- [Knowledge Bases 선택 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/knowledge-base.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
