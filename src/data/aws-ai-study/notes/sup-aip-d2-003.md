---
title: "Bedrock 프로비저닝된 처리량과 용량 변경 조건"
---

### MU는 공통 GPU 개수나 고정 RPS가 아니다

개요는 모델 단위(Model Unit, MU)가 특정 모델에 대한 입력·출력 토큰(token)의 분당 처리 수준을 제공한다고 설명한다. 모델별 처리 단위이므로 1 MU의 성능을 모든 모델에서 같게 취급하거나 요청 수에 일률적으로 환산하면 안 된다. 입력 길이와 출력 길이가 다른 서비스는 같은 요청률에서도 서로 다른 용량을 요구한다.

모델 ID의 컨텍스트 변형과 지원 리전도 중요하다. 지원 표에는 같은 모델 이름이라도 컨텍스트가 다른 ID가 별도 행으로 나온다. 표를 읽었다는 것은 모든 리전·모든 [파운데이션 모델(foundation model, FM)](/aws-ai-study/glossary/#foundation-model)의 프로비저닝 지원을 확인했다는 뜻이 아니다. 예를 들어 Nova Lite의 두 컨텍스트 변형 행은 us-east-1을, Llama 3.1 70B Instruct 행은 us-west-2를 표시한다. 이는 이번 표의 사례이지 계정별 구매 가능성이나 미래 지원을 보장하는 고정 목록이 아니다.

<a id="독립-상세-설명" aria-hidden="true"></a>
<a id="autoscaling-판정과-잔여" aria-hidden="true"></a>
<a id="본문-통합-완료권리qa" aria-hidden="true"></a>
### 구매·약정·할당량은 별도의 조건이다

MU 중심 개요에서 약정 없음은 삭제 가능, 1개월/6개월은 해당 약정 종료 전 삭제 제한으로 설명된다. 또한 약정 만료와 자동 과금 종료는 같지 않으며 삭제할 때까지 과금이 계속된다는 참고가 있다. 요금은 모델·MU 수·약정 기간에 따라 달라진다. 현재 정확 단가·자동 갱신 해제 절차는 이번 검증 범위 밖이다.

구매 문서는 MU 방식에 대해 약정 수준과 MU 수를 정하고, 계정에 사용할 MU를 요청해 승인받는 절차를 설명한다. 사전 조건에는 모델 접근, 필요한 자격 증명 및 액세스 관리(AWS Identity and Access Management, IAM) API 권한, 해당되는 사용자 지정 모델의 키 관리 서비스(AWS Key Management Service, KMS) 복호화 권한이 나온다. ‘FullAccess 정책이 필수’라고 외우지 않는다. 문서에는 Action/Resource 범위를 제한하는 방법도 있으며, 정책 코드 자체는 추출되지 않아 여기서 작동 가능한 정책을 제시하지 않는다.

지원 표의 GovCloud 참고는 무약정 사용자 지정 모델 조건을 따로 기술하고, 끝 참고는 Titan Image Generator G1 V1/V2의 기본 모델에 대한 무약정 구매 제한을 명시한다. 이런 예외 때문에 모든 모델에 세 약정 옵션이 동일하게 제공된다고 단정할 수 없다. 표의 일부 모델 ID에 철자·공백이 어색한 표기도 있어 이를 실행용 ID로 복사하지 않는다.

### MU 변경과 모델 교체와 토큰 변경을 분리한다

공식 한국어 「[프로비저닝된 처리량(Provisioned Throughput)](/aws-ai-study/glossary/#provisioned-throughput) 수정」의 도입부는 MU 방식에서 편집 가능한 항목을 이름·태그 및 사용자 지정 모델일 때의 모델로 제한하여 설명한다. 따라서 이 설명 범위에서는 기존 MU [처리량(throughput)](/aws-ai-study/glossary/#throughput)의 수치를 경보 하나로 10에서 25로 늘릴 수 있다는 강좌 해석을 뒷받침하지 않는다. 이는 단순히 ‘autoscaling이라는 단어가 없다’는 논리가 아니라 문서가 열거하는 수정 가능 범위에 근거한 제한적 판단이다. 정확한 API 파라미터·다른 제공 방식까지 전부 검사한 결론은 아니다.

같은 문서는 토큰 방식에는 분당 입력·출력 토큰 수 수정 등 다른 옵션이 있다고 명시한다. 그러므로 ‘Amazon Bedrock 프로비저닝 용량은 어떤 방식에서도 절대 변경 불가’로 넓히는 것도 잘못이다. 토큰 변경이 가능하다는 사실 역시 자동 확장 정책이 기본 내장됐다는 증거는 아니다.

모델 교체도 별개의 작업이다. MU 설명에서 기본 모델에 연결된 처리량의 모델은 변경할 수 없고, 사용자 지정 모델에 연결된 경우에는 그 기본 모델 또는 같은 기본 모델에서 파생된 다른 사용자 지정 모델로 전환할 수 있다. 업데이트 동안 추론은 계속할 수 있지만 완전히 배포되기 전에는 이전 모델의 출력을 받을 수 있다. 무중단 호출 가능성과 즉시 새 모델로 전환됨을 구분해야 한다.

## 용량 수정과 자동 확장을 구분하기

|질문|이번 근거로 가능한 판정|
|---|---|
|강좌의 MU 10 → 25를 현재 기본 제공 자동확장 기능으로 배워도 되는가?|아니다. 강좌는 설계 사례이며 현재 KO MU 변경 설명과 구분해야 한다. 숫자·경보 조건을 제품 보장으로 통합하지 않는다.|
|모든 Bedrock 프로비저닝 방식의 AutoScaling이 미지원인가?|미확정. 읽은 페이지에는 자동확장 지원·미지원 전체를 확정하는 근거가 없고, 토큰 방식 상세·선택 탭/API를 읽지 못했다. 전면 미지원이라 단정하지 않는다.|
|토큰 수 수정 가능은 확인했는가?|수정 문서 도입의 명시는 확인. 절차·지원 모델·약정·자동화 연계는 정확한 한국어 상세 추가 확인 필요.|
|자체 경보·자동화로 용량 조정을 구현할 수 있는가?|이번에 검증·구현하지 않음. 변경 가능 API·quota·약정·전환 지연을 확인하기 전 가능하다고 약속하지 않는다.|

개요의 ‘사용자 지정 모델 사용에는 프로비저닝 구매 필요’라는 표현도 이 MU 중심 설명 범위에서 읽었으며 모든 새 배포 방식에 적용되는 보편 명제로 확대하지 않는다. 계정 실제 이용권한·용량 확보·모델 단종 여부는 확인하지 않았다.

<strong>적용 범위:</strong> 위 제약과 예외를 적용 대상의 현재 공식 문서와 대조한다. 이 해설은 API 실행 성공이나 법적 준수를 보증하지 않는다.

<a id="출처와-적용-범위" aria-hidden="true"></a>
## 공식 출처와 이어 읽기

- [Bedrock 프로비저닝된 처리량과 용량 변경 조건 ·AWS 공식 문서 (1)](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/prov-throughput.html)
- [Bedrock 프로비저닝된 처리량과 용량 변경 조건 ·AWS 공식 문서 (2)](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/prov-thru-supported.html)
- [Bedrock 프로비저닝된 처리량과 용량 변경 조건 ·AWS 공식 문서 (3)](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/prov-thru-prereq.html)
- [Bedrock 프로비저닝된 처리량과 용량 변경 조건 ·AWS 공식 문서 (4)](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/prov-thru-purchase.html)
- [Bedrock 프로비저닝된 처리량과 용량 변경 조건 ·AWS 공식 문서 (5)](https://docs.aws.amazon.com/ko_kr/bedrock/latest/userguide/prov-thru-edit.html)
- [AIP-C01 영역 2 — 에이전트·배포·기업 시스템 통합](/aws-ai-study/aip-domain-2/)
