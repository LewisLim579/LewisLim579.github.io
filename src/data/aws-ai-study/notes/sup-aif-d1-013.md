---
title: "Textract 문서 추출"
---

Amazon Textract는 이미지와 PDF에서 문자뿐 아니라 표(table)와 양식(form) 구조를 추출해 후속 데이터 처리에 전달한다. 단일 페이지를 처리하는 동기 방식(synchronous processing)과 여러 페이지를 처리하는 비동기 방식(asynchronous processing)을 목적에 맞게 선택한다. 영수증, 신분증(ID), 대출 문서용 API는 각각 지원 문서가 정해져 있으므로 일반 광학 문자 인식(optical character recognition, OCR)처럼 모든 나라의 문서를 처리한다고 가정하지 않는다. 추출은 문서의 내용을 읽는 작업이지 그 내용이 사실인지 검증하는 작업이 아니다. 파일과 언어의 지원 제한, 요청량 할당량(quota)은 서로 다르며 일부 조건은 조정할 수 없다. 실제 사용할 때는 가격과 한도를 해당 API 문서에서 확인한다.

[AIF-C01 영역 1 — 데이터·학습·추론과 서비스 선택](/aws-ai-study/aif-domain-1/#d-서비스보다-업무-계약을-먼저-고르기).  공식 보충 설명이며 자체 보험 접수 예시는 강의 사례가 아니다.

<a id="참고-문서의-범위" aria-hidden="true"></a>
<strong>적용 범위:</strong> 개별 API·할당량·지원 언어는 별도 확인이 필요하다. 추출 결과가 문서 내용의 사실성을 검증하지는 않는다.

## 공식 출처와 이어 읽기

- [Textract 문서 추출 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/textract/latest/dg/what-is.html)
- [AIF-C01 영역 1 — 데이터·학습·추론과 서비스 선택](/aws-ai-study/aif-domain-1/)
