export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestBusinessSalesInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자등록번호 10자리 */
	businessNo: string;
	/** 귀속연도 4자리. 없으면 지난해 */
	businessYear?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
	/** 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. */
	agreed?: boolean;
}
/** 사업자 매출 조회 요청 */
export function requestBusinessSales(input: RequestBusinessSalesInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetBusinessSalesInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 사업자 매출 결과 조회 */
export function getBusinessSales(input: GetBusinessSalesInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestBusinessPurchaseInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자등록번호 10자리 */
	businessNo: string;
	/** 귀속연도 4자리. 없으면 지난해 */
	businessYear?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
	/** 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. */
	agreed?: boolean;
}
/** 사업자 매입 조회 요청 */
export function requestBusinessPurchase(input: RequestBusinessPurchaseInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetBusinessPurchaseInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 사업자 매입 결과 조회 */
export function getBusinessPurchase(input: GetBusinessPurchaseInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestBizPurchaseTotalInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자등록번호 10자리 */
	bizNo: string;
	/** 조회연도 4자리. 기본 올해 */
	year?: string;
}
/** 사업자 매입내역 누계 조회 요청 */
export function requestBizPurchaseTotal(input: RequestBizPurchaseTotalInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetBizPurchaseTotalInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 사업자 매입내역 누계 결과 조회 */
export function getBizPurchaseTotal(input: GetBizPurchaseTotalInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestConsumerUsageTotalInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 조회연도 4자리. 기본 올해 */
	year?: string;
}
/** 소비자 사용내역 누계 조회 요청 */
export function requestConsumerUsageTotal(input: RequestConsumerUsageTotalInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetConsumerUsageTotalInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 소비자 사용내역 누계 결과 조회 */
export function getConsumerUsageTotal(input: GetConsumerUsageTotalInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestFranchiseSalesTotalInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자등록번호 10자리 */
	bizNo: string;
	/** 조회연도 4자리. 기본 올해 */
	year?: string;
}
/** 가맹점 매출내역 누계 조회 요청 */
export function requestFranchiseSalesTotal(input: RequestFranchiseSalesTotalInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetFranchiseSalesTotalInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 가맹점 매출내역 누계 결과 조회 */
export function getFranchiseSalesTotal(input: GetFranchiseSalesTotalInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestBusinessCertBundleInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
	/** 사업자등록번호 10자리 */
	business_no: string;
	/** 영문 증명 여부 Y/N(기본 N) */
	engl_yn?: string;
	/** 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. */
	use_purpose: string;
	/** 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. */
	submit_to: string;
	/** 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. */
	delivery: string;
	/** 발급희망수량 1~5(생략 시 1) */
	quantity?: string;
	/** 이메일(미입력 시 회원정보) */
	email?: string;
	/** 팩스번호(팩스 발송 시 필수) */
	fax_no?: string;
	/** 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) */
	format?: string;
	/** 귀속연도 4자리(최근 5년) */
	year: string;
	/** 과세기간(1=1기, 2=2기, all=연간) */
	period?: string;
	/** 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. */
	agreed?: boolean;
}
/** 사업자 증빙서류 통합 조회 요청 */
export function requestBusinessCertBundle(input: RequestBusinessCertBundleInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetBusinessCertBundleInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 사업자 증빙서류 통합 결과 조회 */
export function getBusinessCertBundle(input: GetBusinessCertBundleInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForBusinessSales(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForBusinessPurchase(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForBizPurchaseTotal(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForConsumerUsageTotal(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForFranchiseSalesTotal(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForBusinessCertBundle(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestBusinessSales(input: RequestBusinessSalesInput, options?: ApickOptions): Promise<ApickResponse>;
	getBusinessSales(input: GetBusinessSalesInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestBusinessPurchase(input: RequestBusinessPurchaseInput, options?: ApickOptions): Promise<ApickResponse>;
	getBusinessPurchase(input: GetBusinessPurchaseInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestBizPurchaseTotal(input: RequestBizPurchaseTotalInput, options?: ApickOptions): Promise<ApickResponse>;
	getBizPurchaseTotal(input: GetBizPurchaseTotalInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestConsumerUsageTotal(input: RequestConsumerUsageTotalInput, options?: ApickOptions): Promise<ApickResponse>;
	getConsumerUsageTotal(input: GetConsumerUsageTotalInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestFranchiseSalesTotal(input: RequestFranchiseSalesTotalInput, options?: ApickOptions): Promise<ApickResponse>;
	getFranchiseSalesTotal(input: GetFranchiseSalesTotalInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestBusinessCertBundle(input: RequestBusinessCertBundleInput, options?: ApickOptions): Promise<ApickResponse>;
	getBusinessCertBundle(input: GetBusinessCertBundleInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForBusinessSales(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForBusinessPurchase(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForBizPurchaseTotal(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForConsumerUsageTotal(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForFranchiseSalesTotal(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForBusinessCertBundle(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestBusinessSales;
export default main;
