---
title: "Transcribe 입력·출력과 운영 방식"
---

Amazon Transcribe는 자동 음성 인식(automatic speech recognition, ASR)으로 오디오를 텍스트로 바꾸는 서비스다. Amazon S3의 파일을 처리하는 배치 전사(batch transcription)와 음성이 들어오는 동안 처리하는 스트리밍 전사(streaming transcription)를 구분한다. 누가 말했는지 나누는 화자 구분(speaker diarization)과 채널 처리(channel processing)는 언어를 번역하는 기능과 다르다. 실시간 자막을 만들 때는 지연과 지원 언어를, 많은 녹음을 처리할 때는 입력 파일, 완료 상태와 결과 저장을 관리한다. 서울 리전에서 배치와 스트리밍을 지원한다는 사실만으로 모든 언어의 부가 기능까지 지원한다고 볼 수는 없다. 개인정보 필터와 사용자 지정 언어 기능, 요금은 별도로 확인한다.

<strong>적용 범위:</strong> 언어·리전별 기능과 개인정보 필터, 사용자 지정 언어 기능은 지원표와 요금을 별도로 확인한다.

## 공식 출처와 이어 읽기

- [Transcribe 입력·출력과 운영 방식 ·AWS 공식 문서](https://docs.aws.amazon.com/ko_kr/transcribe/latest/dg/what-is.html)
- [AIF-C01 영역 1 — 데이터·학습·추론과 서비스 선택](/aws-ai-study/aif-domain-1/)
