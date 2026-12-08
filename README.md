# korean-business-sales-purchase — 사업자 매출·매입 내역 조회 (Korean business sales and purchase records)

[![npm](https://img.shields.io/npm/v/korean-business-sales-purchase.svg)](https://www.npmjs.com/package/korean-business-sales-purchase) [![license](https://img.shields.io/npm/l/korean-business-sales-purchase.svg)](LICENSE)

**사업자의 매출·매입 내역과 누계, 가맹점·소비자 사용 내역, 증빙서류 묶음을 본인 승인으로 받아오는 Node.js 라이브러리.** Fetch Korean business sales, purchase, cumulative and evidence document bundles.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-business-sales-purchase) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-business-sales-purchase) · [개발가이드](https://apick.app/dev_guide/data_business_sales?utm_source=github&utm_medium=lib&utm_campaign=korean-business-sales-purchase) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-business-sales-purchase) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-business-sales-purchase)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-business-sales-purchase)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-business-sales-purchase
```

```js
const { requestBusinessSales } = require('korean-business-sales-purchase');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await requestBusinessSales({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', businessNo: 'sample-businessNo', telco: 'sample-telco' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-business-sales-purchase)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-business-sales-purchase)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-business-sales-purchase)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-business-sales-purchase)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await requestBusinessSales({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', businessNo: 'sample-businessNo', telco: 'sample-telco' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**사업자 매출 조회 요청** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/req_business_sales/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","businessNo":"sample-businessNo","telco":"sample-telco"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/req_business_sales \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","businessNo":"sample-businessNo","telco":"sample-telco"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [사업자 매출 조회 요청 개발가이드](https://apick.app/dev_guide/data_business_sales?utm_source=github&utm_medium=lib&utm_campaign=korean-business-sales-purchase)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-business-sales-purchase` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-business-sales-purchase').requestBusinessSales({'name':'sample-name','birthDate':'sample-birthDate','phone':'sample-phone','authProvider':'sample-authProvider','businessNo':'sample-businessNo','telco':'sample-telco'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { requestBusinessSales } = require('korean-business-sales-purchase');

const result = await requestBusinessSales({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', businessNo: 'sample-businessNo', telco: 'sample-telco' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `requestBusinessSales()` | 사업자 매출 조회 요청 | 20P |
| `getBusinessSales()` | 사업자 매출 결과 조회 | 개발가이드 참고 |
| `requestBusinessPurchase()` | 사업자 매입 조회 요청 | 20P |
| `getBusinessPurchase()` | 사업자 매입 결과 조회 | 개발가이드 참고 |
| `requestBizPurchaseTotal()` | 사업자 매입내역 누계 조회 요청 | 20P |
| `getBizPurchaseTotal()` | 사업자 매입내역 누계 결과 조회 | 개발가이드 참고 |
| `requestConsumerUsageTotal()` | 소비자 사용내역 누계 조회 요청 | 20P |
| `getConsumerUsageTotal()` | 소비자 사용내역 누계 결과 조회 | 개발가이드 참고 |
| `requestFranchiseSalesTotal()` | 가맹점 매출내역 누계 조회 요청 | 20P |
| `getFranchiseSalesTotal()` | 가맹점 매출내역 누계 결과 조회 | 개발가이드 참고 |
| `requestBusinessCertBundle()` | 사업자 증빙서류 통합 조회 요청 | 20P |
| `getBusinessCertBundle()` | 사업자 증빙서류 통합 결과 조회 | 개발가이드 참고 |
| `waitForBusinessSales(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForBusinessPurchase(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForBizPurchaseTotal(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForConsumerUsageTotal(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForFranchiseSalesTotal(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForBusinessCertBundle(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `requestBusinessSales(input, options?)` — 사업자 매출 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `businessNo` | string | 필수 | 사업자등록번호 10자리 |
| `businessYear` | string | 선택 | 귀속연도 4자리. 없으면 지난해 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |
| `agreed` | boolean | 선택 | 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. |

### `getBusinessSales(input, options?)` — 사업자 매출 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestBusinessPurchase(input, options?)` — 사업자 매입 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `businessNo` | string | 필수 | 사업자등록번호 10자리 |
| `businessYear` | string | 선택 | 귀속연도 4자리. 없으면 지난해 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |
| `agreed` | boolean | 선택 | 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. |

### `getBusinessPurchase(input, options?)` — 사업자 매입 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestBizPurchaseTotal(input, options?)` — 사업자 매입내역 누계 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `bizNo` | string | 필수 | 사업자등록번호 10자리 |
| `year` | string | 선택 | 조회연도 4자리. 기본 올해 |

### `getBizPurchaseTotal(input, options?)` — 사업자 매입내역 누계 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestConsumerUsageTotal(input, options?)` — 소비자 사용내역 누계 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `year` | string | 선택 | 조회연도 4자리. 기본 올해 |

### `getConsumerUsageTotal(input, options?)` — 소비자 사용내역 누계 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestFranchiseSalesTotal(input, options?)` — 가맹점 매출내역 누계 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `bizNo` | string | 필수 | 사업자등록번호 10자리 |
| `year` | string | 선택 | 조회연도 4자리. 기본 올해 |

### `getFranchiseSalesTotal(input, options?)` — 가맹점 매출내역 누계 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestBusinessCertBundle(input, options?)` — 사업자 증빙서류 통합 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |
| `business_no` | string | 필수 | 사업자등록번호 10자리 |
| `engl_yn` | string | 선택 | 영문 증명 여부 Y/N(기본 N) |
| `use_purpose` | string | 필수 | 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. |
| `submit_to` | string | 필수 | 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. |
| `delivery` | string | 필수 | 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. |
| `quantity` | string | 선택 | 발급희망수량 1~5(생략 시 1) |
| `email` | string | 선택 | 이메일(미입력 시 회원정보) |
| `fax_no` | string | 선택 | 팩스번호(팩스 발송 시 필수) |
| `format` | string | 선택 | 응답 형식(pdf=PDF만·j on=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |
| `year` | string | 필수 | 귀속연도 4자리(최근 5년) |
| `period` | string | 선택 | 과세기간(1=1기, 2=2기, all=연간) |
| `agreed` | boolean | 선택 | 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. |

### `getBusinessCertBundle(input, options?)` — 사업자 증빙서류 통합 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## 승인 후 결과 받기 — `waitForBusinessSales`

```js
const { requestBusinessSales, waitForBusinessSales } = require('korean-business-sales-purchase');
const accepted = await requestBusinessSales({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', businessNo: 'sample-businessNo', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForBusinessSales(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForBusinessPurchase`

```js
const { requestBusinessPurchase, waitForBusinessPurchase } = require('korean-business-sales-purchase');
const accepted = await requestBusinessPurchase({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', businessNo: 'sample-businessNo', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForBusinessPurchase(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForBizPurchaseTotal`

```js
const { requestBizPurchaseTotal, waitForBizPurchaseTotal } = require('korean-business-sales-purchase');
const accepted = await requestBizPurchaseTotal({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', bizNo: 'sample-bizNo', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForBizPurchaseTotal(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForConsumerUsageTotal`

```js
const { requestConsumerUsageTotal, waitForConsumerUsageTotal } = require('korean-business-sales-purchase');
const accepted = await requestConsumerUsageTotal({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForConsumerUsageTotal(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForFranchiseSalesTotal`

```js
const { requestFranchiseSalesTotal, waitForFranchiseSalesTotal } = require('korean-business-sales-purchase');
const accepted = await requestFranchiseSalesTotal({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', bizNo: 'sample-bizNo', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForFranchiseSalesTotal(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForBusinessCertBundle`

```js
const { requestBusinessCertBundle, waitForBusinessCertBundle } = require('korean-business-sales-purchase');
const accepted = await requestBusinessCertBundle({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', business_no: 'sample-business_no', use_purpose: 'sample-use_purpose', submit_to: 'sample-submit_to', delivery: 'sample-delivery', year: 'sample-year', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForBusinessCertBundle(accepted.data.transactionId);
```

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-business-sales-purchase) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**어떻게 동작하나요?**

접수 함수로 인증 요청을 보내면 사용자가 휴대폰에서 승인합니다. 승인과 결과 준비가 끝날 때까지 wait 함수가 기다린 뒤 결과를 돌려줍니다. 승인 유효시간은 5분입니다.

**본인 명의가 아니어도 되나요?**

아니요. 조회 대상 본인이 본인 명의 휴대폰으로 승인해야 결과를 받을 수 있습니다.

**오류 응답은 요금이 차감되나요?**

아니요. 오류 응답은 요금이 차감되지 않고, 정상 처리된 요청에만 포인트가 차감됩니다.

**먼저 요금 없이 연동을 확인할 수 있나요?**

`{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 요청·응답 형식을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-etax-invoice | [npm](https://www.npmjs.com/package/korean-etax-invoice) | [GitHub](https://github.com/lead788/korean-etax-invoice) |
| korean-tax-clearance-cert | [npm](https://www.npmjs.com/package/korean-tax-clearance-cert) | [GitHub](https://github.com/lead788/korean-tax-clearance-cert) |

## 링크

- [개발가이드](https://apick.app/dev_guide/data_business_sales?utm_source=github&utm_medium=lib&utm_campaign=korean-business-sales-purchase)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-business-sales-purchase)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
