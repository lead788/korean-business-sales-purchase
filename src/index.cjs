'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestBusinessSales: { path: "/rest/req_business_sales", method: "POST" },
	getBusinessSales: { path: "/rest/get_business_sales", method: "POST" },
	requestBusinessPurchase: { path: "/rest/req_business_purchase", method: "POST" },
	getBusinessPurchase: { path: "/rest/get_business_purchase", method: "POST" },
	requestBizPurchaseTotal: { path: "/rest/req_biz_purchase_total", method: "POST" },
	getBizPurchaseTotal: { path: "/rest/get_biz_purchase_total", method: "POST" },
	requestConsumerUsageTotal: { path: "/rest/req_consumer_usage_total", method: "POST" },
	getConsumerUsageTotal: { path: "/rest/get_consumer_usage_total", method: "POST" },
	requestFranchiseSalesTotal: { path: "/rest/req_franchise_sales_total", method: "POST" },
	getFranchiseSalesTotal: { path: "/rest/get_franchise_sales_total", method: "POST" },
	requestBusinessCertBundle: { path: "/rest/req_business_cert_bundle", method: "POST" },
	getBusinessCertBundle: { path: "/rest/get_business_cert_bundle", method: "POST" },
};

/** 사업자 매출 조회 요청 */
function requestBusinessSales(input, options) {
	return request(OPS.requestBusinessSales, input, options);
}

/** 사업자 매출 결과 조회 */
function getBusinessSales(input, options) {
	return request(OPS.getBusinessSales, input, options);
}

/** 사업자 매입 조회 요청 */
function requestBusinessPurchase(input, options) {
	return request(OPS.requestBusinessPurchase, input, options);
}

/** 사업자 매입 결과 조회 */
function getBusinessPurchase(input, options) {
	return request(OPS.getBusinessPurchase, input, options);
}

/** 사업자 매입내역 누계 조회 요청 */
function requestBizPurchaseTotal(input, options) {
	return request(OPS.requestBizPurchaseTotal, input, options);
}

/** 사업자 매입내역 누계 결과 조회 */
function getBizPurchaseTotal(input, options) {
	return request(OPS.getBizPurchaseTotal, input, options);
}

/** 소비자 사용내역 누계 조회 요청 */
function requestConsumerUsageTotal(input, options) {
	return request(OPS.requestConsumerUsageTotal, input, options);
}

/** 소비자 사용내역 누계 결과 조회 */
function getConsumerUsageTotal(input, options) {
	return request(OPS.getConsumerUsageTotal, input, options);
}

/** 가맹점 매출내역 누계 조회 요청 */
function requestFranchiseSalesTotal(input, options) {
	return request(OPS.requestFranchiseSalesTotal, input, options);
}

/** 가맹점 매출내역 누계 결과 조회 */
function getFranchiseSalesTotal(input, options) {
	return request(OPS.getFranchiseSalesTotal, input, options);
}

/** 사업자 증빙서류 통합 조회 요청 */
function requestBusinessCertBundle(input, options) {
	return request(OPS.requestBusinessCertBundle, input, options);
}

/** 사업자 증빙서류 통합 결과 조회 */
function getBusinessCertBundle(input, options) {
	return request(OPS.getBusinessCertBundle, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForBusinessSales(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getBusinessSales({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForBusinessPurchase(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getBusinessPurchase({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForBizPurchaseTotal(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getBizPurchaseTotal({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForConsumerUsageTotal(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getConsumerUsageTotal({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForFranchiseSalesTotal(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getFranchiseSalesTotal({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForBusinessCertBundle(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getBusinessCertBundle({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestBusinessSales: bind(requestBusinessSales),
		getBusinessSales: bind(getBusinessSales),
		requestBusinessPurchase: bind(requestBusinessPurchase),
		getBusinessPurchase: bind(getBusinessPurchase),
		requestBizPurchaseTotal: bind(requestBizPurchaseTotal),
		getBizPurchaseTotal: bind(getBizPurchaseTotal),
		requestConsumerUsageTotal: bind(requestConsumerUsageTotal),
		getConsumerUsageTotal: bind(getConsumerUsageTotal),
		requestFranchiseSalesTotal: bind(requestFranchiseSalesTotal),
		getFranchiseSalesTotal: bind(getFranchiseSalesTotal),
		requestBusinessCertBundle: bind(requestBusinessCertBundle),
		getBusinessCertBundle: bind(getBusinessCertBundle),
		waitForBusinessSales: function (id, options) { return waitForBusinessSales(id, Object.assign({}, base, options)); },
		waitForBusinessPurchase: function (id, options) { return waitForBusinessPurchase(id, Object.assign({}, base, options)); },
		waitForBizPurchaseTotal: function (id, options) { return waitForBizPurchaseTotal(id, Object.assign({}, base, options)); },
		waitForConsumerUsageTotal: function (id, options) { return waitForConsumerUsageTotal(id, Object.assign({}, base, options)); },
		waitForFranchiseSalesTotal: function (id, options) { return waitForFranchiseSalesTotal(id, Object.assign({}, base, options)); },
		waitForBusinessCertBundle: function (id, options) { return waitForBusinessCertBundle(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestBusinessSales;
module.exports.default = requestBusinessSales;
Object.assign(module.exports, { requestBusinessSales, getBusinessSales, requestBusinessPurchase, getBusinessPurchase, requestBizPurchaseTotal, getBizPurchaseTotal, requestConsumerUsageTotal, getConsumerUsageTotal, requestFranchiseSalesTotal, getFranchiseSalesTotal, requestBusinessCertBundle, getBusinessCertBundle, waitForBusinessSales, waitForBusinessPurchase, waitForBizPurchaseTotal, waitForConsumerUsageTotal, waitForFranchiseSalesTotal, waitForBusinessCertBundle, createClient, ApickError });
