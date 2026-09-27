---
title: "대규모 모델 호스팅"
---

대형 모델은 다운로드·로딩 시간이 길 수 있다. 다운로드 시간 초과, 컨테이너 초기화, [추론(inference)](/aws-ai-study/glossary/#inference) 중 지연을 구분한다. 디스크 용량을 늘리는 것은 GPU 메모리 부족 해결과 다르다. ContainerStartupHealthCheckTimeoutInSeconds와 ModelDataDownloadTimeoutInSeconds가 다른 단계임을 확인한다. 원문 예제의 수치를 모든 모델의 권장값으로 쓰지 않는다.

<a id="독창적-설명과-적용" aria-hidden="true"></a>
<strong>적용 범위:</strong> 컨테이너·모델별 준비 시간과 메모리 조건은 실제 부하에서 검증해야 한다.

## 공식 출처와 이어 읽기

- [대규모 모델 호스팅 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/sagemaker/latest/dg/large-model-inference-hosting.html)
- [AIP-C01 기술별 심화 — 98개 기술과 독립 설계 판단](/aws-ai-study/aip-technologies/)
