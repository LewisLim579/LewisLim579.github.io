---
title: "Transcribe 입력·출력과 운영 방식"
---

Amazon Transcribe는 자동 음성 인식(automatic speech recognition, ASR)으로 오디오 → 텍스트 자동 음성 인식 서비스다. 파일을 S3에 두는 배치와 실시간 스트리밍이 다른 운영 방식이다. 화자 구분과 채널 처리는 번역과 다르다. 실시간 자막 자체 예시에서는 지연과 지원 언어를 확인하고, 대량 녹취 자체 예시에서는 입력 파일·완료 상태·결과 저장을 관리한다. 표에 서울의 배치·스트리밍이 보인다고 모든 언어의 모든 부가기능을 보장하지 않는다. 개인정보 필터·사용자 지정 언어 기능의 조건과 요금은 따로 확인한다.

<strong>적용 범위:</strong> 언어·리전별 기능과 개인정보 필터, 사용자 지정 언어 기능은 지원표와 요금을 별도로 확인한다.

## 공식 출처와 이어 읽기

- [Transcribe 입력·출력과 운영 방식 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/transcribe/latest/dg/what-is.html)
- [AIF-C01 영역 1 — 데이터·학습·추론과 서비스 선택](/aws-ai-study/aif-domain-1/)
