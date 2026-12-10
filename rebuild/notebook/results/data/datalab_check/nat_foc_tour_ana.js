var local_page = {
	url		: "/visualize/getTempleteData.do",
	param	: {'qid':'test_ajax'},
	
	chart_init : function(params){
		loadingStart();
		if(params.tabDiv == '1'){
			nat_foc_tour_ana.chart_init_01(params);
			
			// 글로벌이 아닐시
			if($('#tarCd').val() != '' && $('#natNm').val() != '글로벌(GLOBAL)'){
				nat_foc_tour_ana.chart_init_02(params);
			}
			
			nat_foc_tour_ana.chart_init_03(params);
		} else if(params.tabDiv == '2'){
			nat_foc_tour_ana.chart_init_04(params);
			
			// 글로벌이 아닐시
			if($('#tarCd').val() != '' && $('#natNm').val() != '글로벌(GLOBAL)'){
				nat_foc_tour_ana.chart_init_05(params);
				
				// 업종별 관광소비 추이
				nat_foc_tour_ana.chart_init_11(params);
				// 관광소비 유형
				nat_foc_tour_ana.chart_init_12(params);
			}
			
			nat_foc_tour_ana.chart_init_06(params);
		} else if(params.tabDiv == '4'){
			// 검증을 위해 임시 주석
			// nat_foc_tour_ana.chart_init_07(params);
			nat_foc_tour_ana.chart_init_08(params);
			nat_foc_tour_ana.chart_init_09(params);
			nat_foc_tour_ana.chart_init_10(params);
		} else if(params.tabDiv == '3'){
			
			nat_foc_tour_ana.chart_init_21(params);
			nat_foc_tour_ana.chart_init_22(params);
			nat_foc_tour_ana.chart_init_23(params);
		} 
	},
	// 전체 외국인 방문자수 및 증감율
	chart_init_01 : function(params){
		var chartId = '';
		if(params.chartId == null){
			chartId = 'chart_01';
		}else {
			chartId = params.chartId;
		}
		addLoading(chartId);
		
		// 전 세계 나라를 검색을 위해 독립적인 매개변수를 넘겨줘야 한다.
		var srchParam = {
			qid : "NAT_11_01_001",
			dnname : "전체 외국인 방문자수 및 증감율",
			BASE_YM1 : params.BASE_YM1,
			BASE_YM2 : params.BASE_YM2,
			srchAreaDate : params.srchAreaDate,
			tabDiv : params.tabDiv
		}
		
		$.ajax({
			url: nat_foc_tour_ana.url,
			type: "POST",
			data: srchParam,
			success: function(data) {
				if(data != null && data.length != 0){
					if(typeof(callBackChart_01_1) != 'undefined'){
						chartRegParam[chartId] = $.extend({}, srchParam);
						callBackChart_01_1(data, srchParam, chartId);
		            }
				} else {
					rmLoading(chartId);
					noDataChartMsg(chartId);
				}
			},
			error: function(status, e) {
				rmLoading(chartId);
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e));
			},
			complete : function(data){
				rmLoading(chartId);
			}
		});
	},
	// 국가 관광객 방문비율
	chart_init_02 : function(params){
		var chartId = '';
		if(params.chartId == null){
			chartId = 'chart_02';
		}else {
			chartId = params.chartId;
		}
		
		addLoading(chartId);
		params.qid = "NAT_11_01_001";
		params.dnname = "해당 국가 관광객 방문비율";
		
		$.ajax({
			url: nat_foc_tour_ana.url,
			type: "POST",
			data: params,
			success: function(data){
				if(data != null && data.list != null && data.list.length != 0){
					if(typeof(callBackChart_01_2) != 'undefined'){
						chartRegParam[chartId] = $.extend({}, params);
						callBackChart_01_2(data, params, chartId);
		            }
				} else {
					rmLoading(chartId);
					noDataChartMsg(chartId);
				}
			},
			error: function(status, e){
				rmLoading(chartId);
				console.log(JSON.stringify(status));
				console.log(JSON.stringify(e));
			},
			complete : function(data){
				rmLoading(chartId);
			}
		});
	},
	// 방문자수  > 관광객 지역별 방문비율
	chart_init_03 : function(params){
		var chartId = '';
		if(params.chartId == null){
			chartId = 'chart_03';
		}else {
			chartId = params.chartId;
		}
		addLoading(chartId);
		params.qid = "NAT_11_01_002";
		params.dnname = "관광객 지역별 방문비율";
		$.ajax({
			url: nat_foc_tour_ana.url,
			type: "POST",
			data: params,
			success: function(data) {
				if(data != null && data.list != null && data.list.length != 0){
					if(typeof(callBackChart_01_3) != 'undefined'){
						chartRegParam[chartId] = $.extend({}, params);
						callBackChart_01_3(data, params, chartId);
					}
				} else {
					rmLoading(chartId);
					noDataChartMsg(chartId);
				}
			},
			error: function(status, e) {
				rmLoading(chartId);
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			},
			complete : function(data){
				rmLoading(chartId);
			}
		});
	},
	// 전체 외국인 관광소비액 및 증감율
	chart_init_04 : function(params){
		var chartId = '';
		if(params.chartId == null){
			chartId = 'chart_04';
		}else {
			chartId = params.chartId;
		}
		addLoading(chartId);
		
		// 전 세계 나라를 검색을 위해 독립적인 매개변수를 넘겨줘야 한다.
		var srchParam = {
			qid : "NAT_11_02_001",
			dnname : "전체 외국인 관광소비액 및 증감율",
			BASE_YM1 : params.BASE_YM1,
			BASE_YM2 : params.BASE_YM2,
			srchAreaDate : params.srchAreaDate,
			tabDiv : params.tabDiv
		}
		
		$.ajax({
			url: nat_foc_tour_ana.url,
			type: "POST",
			data: srchParam,
			success: function(data) {
				if(data != null && data.length != 0){
					if(typeof(callBackChart_02_1) != 'undefined'){
						chartRegParam[chartId] = $.extend({}, srchParam);
						callBackChart_02_1(data, srchParam, chartId);
		            }
				} else {
					rmLoading(chartId);
					noDataChartMsg(chartId);
				}
			},
			error: function(status, e) {
				rmLoading(chartId);
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e));
			},
			complete : function(data){
				rmLoading(chartId);
			}
		});
	},
	// 관광객 관광소비비율
	chart_init_05 : function(params){
		var chartId = '';
		if(params.chartId == null){
			chartId = 'chart_05';
		}else {
			chartId = params.chartId;
		}
		addLoading(chartId);
		params.qid = "NAT_11_02_001";
		params.dnname = "해당 국가 관광객 관광소비비율";
		
		$.ajax({
			url: nat_foc_tour_ana.url,
			type: "POST",
			data: params,
			success: function(data){
				if(data != null && data.list != null && data.list.length != 0){
					if(typeof(callBackChart_01_2) != 'undefined'){
						chartRegParam[chartId] = $.extend({}, params);
						callBackChart_01_2(data, params, chartId);
		            }
				} else {
					rmLoading(chartId);
					noDataChartMsg(chartId);
				}
			},
			error: function(status, e){
				rmLoading(chartId);
				console.log(JSON.stringify(status));
				console.log(JSON.stringify(e));
			},
			complete : function(data){
				rmLoading(chartId);
			}
		});
	},
	// 방문자수  > 관광객 지역별 소비비율
	chart_init_06 : function(params){
		var chartId = '';
		if(params.chartId == null){
			chartId = 'chart_06';
		}else {
			chartId = params.chartId;
		}
		addLoading(chartId);
		params.qid = "NAT_11_02_002";
		params.dnname = "관광객 지역별 소비비율";
		$.ajax({
			url: nat_foc_tour_ana.url,
			type: "POST",
			data: params,
			success: function(data) {
				if(data != null && data.list != null && data.list.length != 0){
					if(typeof(callBackChart_02_3) != 'undefined'){
						chartRegParam[chartId] = $.extend({}, params);
						callBackChart_02_3(data, params, chartId);
					}
				} else {
					rmLoading(chartId);
					noDataChartMsg(chartId);
				}
			},
			error: function(status, e) {
				rmLoading(chartId);
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			},
			complete : function(data){
				rmLoading(chartId);
			}
		});
	},
	// 외국인 > 업종별 관광소비 추이
	chart_init_11 : function(params){
		var chartId = '';
		if(params.chartId == null){
			chartId = 'chart_11';
		}else {
			chartId = params.chartId;
		}
		addLoading(chartId);
		params.qid = "NAT_11_02_003"; // 수정 예정
		params.dnname = "업종별 관광소비 추이";
		$.ajax({
			url: nat_foc_tour_ana.url, 
			type: "POST",
			data: params,
			success: function(data) {
				if(data != null && data.list != null && data.list.length != 0){
					if(typeof(callBackChart_02_4) != 'undefined')
		            {
						chartRegParam[chartId] = $.extend({}, params);
						// areaDataChart_beta.callBackChart_2006(data, '',params.chartId06); //차트 콜백함수를 불러준다.
						callBackChart_02_4(data, params,chartId); //차트 콜백함수를 불러준다.
		            }else {
						rmLoading(chartId);
						noDataChartMsg(chartId);
					}
				}
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			},
			complete : function(data){
				rmLoading(chartId);
			}
		});
	},
	
	// 외국인 > 관광소비 유형
	chart_init_12 : function(params){
		var chartId = '';
		if(params.chartId == null){
			chartId = 'chart_12';
		}else {
			chartId = params.chartId;
		}
		addLoading(chartId);
		params.qid = "NAT_11_02_004"; // 수정 예정
		params.dnname = "관광소비 유형";
		$.ajax({
			url: nat_foc_tour_ana.url, 
			type: "POST",
			data: params,
			success: function(data) {
				if(data != null && data.list != null && data.list.length != 0){
					if(typeof(callBackChart_02_5) != 'undefined')
		            {
						chartRegParam[chartId] = $.extend({}, params);
						// areaDataChart_beta.callBackChart_2006(data, '',params.chartId06); //차트 콜백함수를 불러준다.
						callBackChart_02_5(data, params,chartId); //차트 콜백함수를 불러준다.
		            }else {
						rmLoading(chartId);
						noDataChartMsg(chartId);
					}
				}else {
					rmLoading(chartId);
					noDataChartMsg(chartId);
				}
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			},
			complete : function(data){
				rmLoading(chartId);
			}
		});
	},
	// 숙박리뷰탭 > 감정 분석 추이
	chart_init_07 : function(params){
		var chartId = 'chart_07';
		addLoading(chartId);
		params.qid = "NAT_11_03_007";
		params.dnname = "감성 분석 추이";
		$.ajax({
			url: nat_foc_tour_ana.url,
			type: "POST",
			data: params,
			success: function(data) {
				if(data != null && data.list != null && data.list.length != 0){
					if(typeof(callBackChart_03_1) != 'undefined'){
						chartRegParam[chartId] = $.extend({}, params);
						callBackChart_03_1(data, params,chartId);
					}
				} else {
					rmLoading(chartId);
					noDataChartMsg(chartId);
				}
			},
			error: function(status, e) {
				rmLoading(chartId);
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			},
			complete : function(data){
				rmLoading(chartId);
			}
		});
	},
	// 숙박리뷰 분석 > 숙박유형별 감성 분석 > 감성 분석(비율)
	chart_init_08 : function(params){
		var chartId = 'chart_08';
		addLoading(chartId);
		params.qid = "NAT_11_03_008";
		params.dnname = "숙박유형별 감성 분석 감성 분석(비율)";
		$.ajax({
			url: nat_foc_tour_ana.url,
			type: "POST",
			data: params,
			success: function(data) {
				if(data != null && data.list != null && data.list.length != 0){
					if(typeof(callBackChart_03_2) != 'undefined'){
						chartRegParam[chartId] = $.extend({}, params);
						callBackChart_03_2(data, params,chartId);
					}
				} else {
					rmLoading(chartId);
					noDataChartMsg(chartId);
				}
			},
			error: function(status, e) {
				rmLoading(chartId);
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			},
			complete : function(data){
				rmLoading(chartId);
			}
		});
	},
	// 숙박리뷰 분석 > 숙박유형별 감성 분석 > 긍정 주요 키워드
	chart_init_09 : function(params){
		var chartId = 'chart_09';
		// qid를 공통으로 사용하기 위해
		var srchParam = {
			qid : "NAT_11_03_009",
			dnname : "숙박유형별 감성 분석 긍정 주요 키워드",
			BASE_YM1 : params.BASE_YM1,
			BASE_YM2 : params.BASE_YM2,
			tabDiv   : params.tabDiv,
			tarCd	 : params.tarCd,
			srchKwrdText : "POSTIVE",
			srchAreaDate : params.srchAreaDate,
			srchTypeText : params.srchTypeText,
		}
		
		addLoading(chartId);
		$.ajax({
			url: nat_foc_tour_ana.url,
			type: "POST",
			data: srchParam,
			success: function(data) {
				if(data != null && data.list != null && data.list.length != 0){
					if(typeof(callBackChart_03_3) != 'undefined'){
						chartRegParam[chartId] = $.extend({}, srchParam);
						callBackChart_03_3(data, srchParam,chartId);
					}
				} else {
					rmLoading(chartId);
					noDataChartMsg(chartId);
				}
			},
			error: function(status, e) {
				rmLoading(chartId);
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			},
			complete : function(data){
				rmLoading(chartId);
			}
		});
	},
	// 숙박리뷰 분석 > 숙박유형별 감성 분석 > 부정 주요 키워드
	chart_init_10 : function(params){
		var chartId = 'chart_10';
		// qid를 공통으로 사용하기 위해
		var srchParam = {
			qid : "NAT_11_03_009",
			dnname : "숙박유형별 감성 분석 부정 주요 키워드",
			BASE_YM1 : params.BASE_YM1,
			BASE_YM2 : params.BASE_YM2,
			tabDiv   : params.tabDiv,
			tarCd    : params.tarCd,
			srchKwrdText : "NEGATIVE",
			srchAreaDate : params.srchAreaDate,
			srchTypeText : params.srchTypeText,
		}
		addLoading(chartId);
		$.ajax({
			url: nat_foc_tour_ana.url,
			type: "POST",
			data: srchParam,
			success: function(data) {
				if(data != null && data.list != null && data.list.length != 0){
					if(typeof(callBackChart_03_3) != 'undefined'){
						chartRegParam[chartId] = $.extend({}, srchParam);
						callBackChart_03_3(data, srchParam,chartId);
					}
				} else {
					rmLoading(chartId);
					noDataChartMsg(chartId);
				}
			},
			error: function(status, e) {
				rmLoading(chartId);
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			},
			complete : function(data){
				rmLoading(chartId);
			}
		});
	},
	
	
	// 간편결제 데이터 영역 
	// 간편결제 데이터 영역 
	// 간편결제 데이터 영역 
	
	// 관광소비(간편결제) > 간편결제 업종별 관광소비 추이
	chart_init_21 : function(params){
		var chartId = '';
		if(params.chartId == null){
			chartId = 'chart_4101';
		}else {
			chartId = params.chartId;
		}
		addLoading(chartId);

		params.qid = "NAT_12_01_001";
		params.dnname = "간편결제 업종별 관광소비 비율 추이";

		$.ajax({
			url: nat_foc_tour_ana.url,
			type: "POST",
			data: params,
			success: function(data) {
				if(data != null && data.length != 0){
					if(typeof(callBackChart_02_01) != 'undefined'){
						chartRegParam[chartId] = $.extend({}, srchParam);
						callBackChart_02_01(data, srchParam, chartId);
		            }
				} else {
					rmLoading(chartId);
					noDataChartMsg(chartId);
				}
			},
			error: function(status, e) {
				rmLoading(chartId);
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e));
			},
			complete : function(data){
				rmLoading(chartId);
			}
		});
	},
	
	// 관광소비(간편결제) > 간편결제 관광소비 유형
	chart_init_22 : function(params){
		var chartId = '';
		if(params.chartId == null){
			chartId = 'chart_4102';
		}else {
			chartId = params.chartId;
		}
		addLoading(chartId);
		
		params.qid = "NAT_12_01_002"; 
		params.dnname = "간편결제 관광소비 유형";
		$.ajax({
			url: nat_foc_tour_ana.url, 
			type: "POST",
			data: params,
			success: function(data) {
				if(data != null && data.list != null && data.list.length != 0){
					if(typeof(callBackChart_02_02) != 'undefined')
		            {
						chartRegParam[chartId] = $.extend({}, params);
						// areaDataChart_beta.callBackChart_2006(data, '',params.chartId06); //차트 콜백함수를 불러준다.
						callBackChart_02_02(data, params,chartId); //차트 콜백함수를 불러준다.
		            }else {
						rmLoading(chartId);
						noDataChartMsg(chartId);
					}
				} else {
					rmLoading(chartId);
					noDataChartMsg(chartId);
				}
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			},
			complete : function(data){
				rmLoading(chartId);
			}
		});
	},
	
	
	// 관광소비(간편결제) > 간편결제 지역별 소비비율
	chart_init_23 : function(params){
		var chartId = '';
		if(params.chartId == null){
			chartId = 'chart_4103';
		}else {
			chartId = params.chartId;
		}
		addLoading(chartId);
		
		params.qid = "NAT_12_01_003"; 
		params.dnname = "간편결제 지역별 소비비율";
		$.ajax({
			url: nat_foc_tour_ana.url, 
			type: "POST",
			data: params,
			success: function(data) {
				if(data != null && data.list != null && data.list.length != 0){
					if(typeof(callBackChart_02_03) != 'undefined')
		            {
						chartRegParam[chartId] = $.extend({}, params);
						// areaDataChart_beta.callBackChart_2006(data, '',params.chartId06); //차트 콜백함수를 불러준다.
						callBackChart_02_03(data, params,chartId); //차트 콜백함수를 불러준다.
		            }else {
						rmLoading(chartId);
						noDataChartMsg(chartId);
					}
				} else {
					rmLoading(chartId);
					noDataChartMsg(chartId);
				}
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			},
			complete : function(data){
				rmLoading(chartId);
			}
		});
	},
	


dataGroupMain :function (data, opt) {
	var crv = [];
	var tempstr = "";
	var tempstr2 = "";
	var colGroup = [];
	var rowGroup = [];
	var valGroup = [];
	if (data.list.length == 0) {
		alert('조회 기간내 불러올 자료가 없습니다.');
		return;
	}
	
	var arr = [];
	if(opt){
		if( opt.sort && opt.sortKey){	
	
			const arrayUniqueKey = [...new Map( (data.list).map( item => [item[opt.sortKey], item] )).values() ];
						
			//console.log( arrayUniqueKey );
			
			arrayUniqueKey.sort ( function(a, b ){
				var nameA = a[opt.sortKey];
				var nameB = b[opt.sortKey];
				return nameA - nameB		
			})
			
			arrayUniqueKey.forEach( item => arr.push( item['C:구분'] )  );
		}
	}
	
	
	
	Object.keys(data.list[0]).forEach(function(key){
		var ele = {};
		tempstr = key.substring(0,2);
		 if (tempstr == "V:") {
				ele.name = key;
				ele.caption = key.substring(2);
				valGroup.push(ele);
				
			}
		 else if (tempstr == "R:") {
			ele.name = key;
			ele.caption = key.substring(2);
			rowGroup.push(ele);

		} else if (tempstr == "C:") {
			ele.name = key;
			ele.caption = key.substring(2);
			colGroup.push(ele);
			
		} else {
			
		}
	})
	crv.push(colGroup);
	crv.push(rowGroup);
	crv.push(valGroup);
	crv.push(arr); // Sort Order
	
	return crv;
	},
	
toRankMonthList : function (rows, {months,placeholder='',sep=''}={} ){
		if(!Array.isArray(rows) || rows.length ===0) return [];
		
		const monthList = (months && months.length ? months : [...new Set(rows.map(r=>String(r.BASE_YM)))]).sort((a,b)=>a.localeCompare(b));
		const rankList = [...new Set(row.map(r => Number(r.RNK)))].sort((a,b)=>a-b);
		
		
	},
}
const nat_foc_tour_ana = local_page;	
