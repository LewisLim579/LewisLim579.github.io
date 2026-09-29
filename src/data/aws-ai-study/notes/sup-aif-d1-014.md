---
title: "Rekognition 이미지·영상 분석"
---

Amazon Rekognition은 이미지와 영상을 분석해 객체(object), 텍스트, 얼굴과 콘텐츠 분류 결과를 제공한다. 얼굴 탐지(face detection), 참조 얼굴과의 비교(face comparison), 컬렉션 검색(collection search), 생체 확인(face liveness)은 서로 다른 기능이다. 저장된 영상(stored video)과 스트리밍 영상(streaming video)이 모든 기능을 동일하게 지원한다고 가정하지 않는다. 문서의 표와 양식 구조를 추출하려는 목적이라면 Amazon Textract와 비교한다. IAM, Amazon S3와 Lambda를 연결할 수 있지만, 민감한 얼굴 정보의 적법한 사용과 동의, 임계값(threshold), 사람의 검토(human review)는 별도로 설계해야 한다. HIPAA 적격성(HIPAA eligibility)이 고객의 구성과 법적 의무까지 자동으로 충족한다는 뜻은 아니다. 실제 신뢰도와 정확도, 지원 언어는 해당 기능의 조건을 확인한다.

<a id="참고-문서의-범위" aria-hidden="true"></a>
<strong>적용 범위:</strong> 얼굴 분석의 동의·적법성·임계값과 개별 API 지원은 별도 검토 대상이다. 제품의 HIPAA 적격성과 고객 구성의 법적 준수는 다르다.

## 공식 출처와 이어 읽기

- [Rekognition 이미지·영상 분석 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/rekognition/latest/dg/what-is.html)
- [AIF-C01 영역 1 — 데이터·학습·추론과 서비스 선택](/aws-ai-study/aif-domain-1/)
