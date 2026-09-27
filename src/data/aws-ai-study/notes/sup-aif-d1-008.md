---
title: "Polly와 음성 합성"
---

Amazon Polly는 텍스트를 음성으로 바꾸는 음성 합성(text-to-speech, TTS) 서비스다. 뉴스 읽기, 접근성 지원, 학습 콘텐츠처럼 문장을 소리로 전달하는 용도다. 음성을 텍스트로 바꾸는 Amazon Transcribe와 방향이 반대다. 생성형·롱폼·신경망·표준 음성 옵션이 있지만 모든 음성과 언어가 모든 엔진에 제공된다고 가정하지 않는다. 합성 오디오의 캐싱·재생은 프롬프트 캐싱(prompt caching)과 저장 대상이 다르다.

자체 다국어 상담 예시에서는 Amazon Translate로 번역한 결과를 Polly로 읽어준다. 언어 변환 뒤에 음성 합성이 이어지는 구조이며 각 단계의 품질과 언어 지원을 따로 확인한다.

<strong>적용 범위:</strong> 음성 엔진별 지원표와 음성 합성 마크업 언어(SSML)의 지원 범위는 별도로 확인한다.

## 공식 출처와 이어 읽기

- [Polly와 음성 합성 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/polly/latest/dg/what-is.html)
- [AIF-C01 영역 1 — 데이터·학습·추론과 서비스 선택](/aws-ai-study/aif-domain-1/)
