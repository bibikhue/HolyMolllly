/*
 * file:tourlocal.xml
 * 
 */

var local_page_beta = {
	
	url		: "/visualize/getTempleteData.do", 
	params	: {'qid':'test_ajax'},
	dataSetRe_2001 : null, //지역관광진단 챠트(비교지역 닫기시) 다시 그리기 호출 : 챠트가 보여지지 않아서 create 재 호출시 사용 (DataSet)
	dataSetRe : null, //방문자 거주지 분포 챠트(비교지역 닫기시) 다시 그리기 호출 : 챠트가 보여지지 않아서 create 재 호출시 사용 (DataSet)
	
	chart_init : function(params){   
		var yearOverGlobal = "N";
 		
 		//if (getDayBetween($('#monthStart').val(), $('#monthEnd').val()) > "364" && $("#lookupDate").val() == "1" ){ 
 			//yearOverGlobal = "Y"
// 			params.yearOverGlobal = yearOverGlobal
	    //}else if($('#srchEndYear1').val() != null && (getDayBetween($('#srchBgngYear1').val(), $('#srchEndYear1').val()) > "364" && $("#lookupDate").val() == "4")){
	    	//yearOverGlobal = "Y"
//    		params.yearOverGlobal = yearOverGlobal
	    //}
 		
//	    else if(getDayBetween($('#srchBgngYear1').val(), $('#srchEndYear1').val()) > "364" && $("#lookupDate").val() == "4"){
//	    	yearOverGlobal = "Y"
////	 		params.yearOverGlobal = yearOverGlobal
//	    }
 		
 		params.yearOverGlobal = yearOverGlobal
		
       	loadingStart(); //로딩 시작 함수	
       	paramAll.length = 0; 
        if(params.tabDiv == '1'){ 

			localarea_beta.chart_insight_panel(params);
			
//        	if(params.srchAreaDate == '1'){
//				//관광진단 지표 현황
//				localarea_beta.chart_init_01(params);
//				//관광진단 지표 현황 도표
//				localarea_beta.chart_init_03(params);
//				paramAll.push(deepCopy(params));
//        	}
//        	localarea_beta.chart_init_19_Panel(params);   
//        	localarea_beta.chart_init_20_Panel(params);  
//        	localarea_beta.chart_init_22_Panel(params);  
//        	localarea_beta.chart_init_23_Panel(params);
//        	localarea_beta.chart_init_36_Panel(params);
        	
			//AI 관광 분석
			/*localarea_beta.chart_init_20(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.chart_init_21(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.chart_init_22(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.chart_init_23(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.chart_init_24(params);
			paramAll.push(deepCopy(params));*/
			
			//localarea_beta.chart_init_43(params);
			//paramAll.push(deepCopy(params));
			
			//인기 관광지(지역별 현황)
			//localarea_beta.chart_init_36_1(params);
			//paramAll.push(deepCopy(params));
			
			//localarea_beta.chart_init_37_1(params);
			//paramAll.push(deepCopy(params));
			
			//localarea_beta.chart_init_38_1(params);
			//paramAll.push(deepCopy(params));
			
        }else if(params.tabDiv == '2'){
		
			localarea_beta.chart_insight_panel(params);
			
        	/*localarea_beta.chart_init_19_Panel(params);   
        	localarea_beta.chart_init_20_Panel(params);  
        	localarea_beta.chart_init_22_Panel(params);  
        	localarea_beta.chart_init_23_Panel(params);
        	localarea_beta.chart_init_36_Panel(params);*/
        
			//목적지 유형별 검색량
			localarea_beta.chart_init_62(params);
			paramAll.push(deepCopy(params));
			
			//방문자수 추이
			//localarea_beta.chart_init_50(params);
			//paramAll.push(deepCopy(params));
			
			//방문자 거주지 분포
			localarea_beta.chart_init_08(params);
			paramAll.push(deepCopy(params));
			
			//거리별 방문자 분포
			localarea_beta.chart_init_52(params);
			paramAll.push(deepCopy(params));
			
			//방문자 성연령분포
			localarea_beta.chart_init_49(params);
			paramAll.push(deepCopy(params));

			//내비게이션 검색 유형 분포
			localarea_beta.chart_init_04(params);
			paramAll.push(deepCopy(params));
			
			//현지인 대비 외부방문자 관심지점 비교 
	 		localarea_beta.ai_chart_init_38(params);
	 		//localarea_beta.ai_chart_init_39(params);
	 		
	 		//외국인 방문 현황 Display none
	 		// localarea_beta.chart_init_71(params);
	 		// paramAll.push(deepCopy(params));
	 		
        }else if(params.tabDiv == '3'){  
			localarea_beta.chart_insight_panel(params);
			
			/*localarea_beta.chart_init_33_Panel(params);		
	   	    localarea_beta.chart_init_35_Panel(params);
	   	    localarea_beta.chart_init_41_Panel(params);
	   	    localarea_beta.chart_init_42_Panel(params);*/
        	
			//숙박일수별 방문자 추이
			/*localarea_beta.chart_init_63(params);
			params.dnname = "숙박 방문자 비율(전체)";
			paramAll.push(deepCopy(params));*/
			
			//숙박일수별 방문자 추이(외지인)
			localarea_beta.chart_init_63_1(params);
			params.dnname = "숙박 방문자 비율(외지인)";
			paramAll.push(deepCopy(params));
			
			//숙박일수별 방문자 추이(외국인)
		/*	localarea_beta.chart_init_63_2(params);
			params.dnname = "숙박 방문자 비율(외국인)";
			paramAll.push(deepCopy(params));*/
				
			//숙박방문자 비율_평균 숙박일
		/*	localarea_beta.chart_init_64(params);
			params.dnname = "숙박방문자 비율_평균 숙박일(전체)";
			paramAll.push(deepCopy(params));*/
			
			localarea_beta.chart_init_64_01(params);
			params.dnname = "숙박방문자 비율_평균 숙박일(외지인)";
			paramAll.push(deepCopy(params));
			
			/*localarea_beta.chart_init_64_02(params);
			params.dnname = "숙박방문자 비율_평균 숙박일(외국인)";
			paramAll.push(deepCopy(params));*/
			
			/*localarea_beta.ai_chart_init_45(params); 
	 		params.dnname = "숙박 유형별 방문자 비율(전체)";
	  		paramAll.push(deepCopy(params));*/
	  		
	  		localarea_beta.ai_chart_init_45_01(params); 
	 		params.dnname = "숙박 유형별 방문자 비율(외지인)";
	  		paramAll.push(deepCopy(params));
	  		
	  		/*localarea_beta.ai_chart_init_45_02(params); 
	 		params.dnname = "숙박 유형별 방문자 비율(외국인)";
	  		paramAll.push(deepCopy(params));*/
			
			//체류유형 분포
	  		localarea_beta.ai_chart_init_05(params);  
	 		params.dnname = "체류유형 분포";
	  		paramAll.push(deepCopy(params));
			
	 		//지역별 숙박관광객 비율 추이
	  	/*	localarea_beta.ai_chart_init_06(params); 
			params.dnname = "지역별 숙박방문자 비율 추이(전체)";
	  		paramAll.push(deepCopy(params));*/
	  		
	  		localarea_beta.ai_chart_init_06_01(params); 
			params.dnname = "지역별 숙박방문자 비율 추이(외지인)";
	  		paramAll.push(deepCopy(params));
	  		
	  	/*	localarea_beta.ai_chart_init_06_02(params); 
			params.dnname = "지역별 숙박방문자 비율 추이(외국인)";
	  		paramAll.push(deepCopy(params));*/
	  		
	 		//지역별 평균 체류시간 추이
	  		/*localarea_beta.ai_chart_init_07(params); 
	 		params.dnname = "지역별 평균 체류시간 추이(전체)";
	  		paramAll.push(deepCopy(params));*/
	  		
	  		localarea_beta.ai_chart_init_07_01(params); 
	 		params.dnname = "지역별 평균 체류시간 추이(외지인)";
	  		paramAll.push(deepCopy(params));
	  		
	  		/*localarea_beta.ai_chart_init_07_02(params); 
	 		params.dnname = "지역별 평균 체류시간 추이(외국인)";
	  		paramAll.push(deepCopy(params));*/
	  		
	  		//localarea_beta.ai_chart_init_47(params); 
	 		//params.dnname = "숙박 목적지 검색건수 / 전년 동기 대비 증감률 추이";
	  		//paramAll.push(deepCopy(params));
	  		
	  		localarea_beta.ai_chart_init_46(params); 
	 		params.dnname = "숙박 목적지 유입 지역 분포";
	  		paramAll.push(deepCopy(params)); 
//			//숙박일수별 방문자 수
//			localarea_beta.chart_init_65(params);
//			paramAll.push(deepCopy(params));
//				
//			//평균 체류시간
//			localarea_beta.chart_init_66(params);
//			paramAll.push(deepCopy(params));
        	
        }else if(params.tabDiv == '4'){ 
			// localarea_beta.chart_insight_panel(params);
			
			/*
	 		//localarea_beta.chart_init_24(params); 
        	localarea_beta.chart_init_40_1Panel(params); 
        	localarea_beta.chart_init_40_2Panel(params); 
			//localarea_beta.chart_init_26(params); 
        	localarea_beta.chart_init_40_4Panel(params);
        	localarea_beta.chart_init_40_5Panel(params);
        	localarea_beta.chart_init_40_6Panel(params);*/
        	
			//신용카드  업종별 소비액 추이
			localarea_beta.chart_init_51(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.chart_init_51_01(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.chart_init_51_02(params);
			paramAll.push(deepCopy(params));
			
		/*	localarea_beta.chart_init_51_1(params);
			paramAll.push(deepCopy(params));*/
			//관광소비
			localarea_beta.chart_init_06(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.chart_init_06_001(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.chart_init_06_002(params);
			paramAll.push(deepCopy(params));
			
		/*	
			localarea_beta.chart_init_06_1(params);
			paramAll.push(deepCopy(params));*/
			//성연령별 신용카드
			localarea_beta.chart_init_54(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.ai_chart_init_51(params); 
	 		params.dnname = "전국 대비 지역별 관광소비 추이_내국인";
	 		paramAll.push(deepCopy(params));
	 		
	 		localarea_beta.ai_chart_init_51_01(params); 
	 		params.dnname = "전국 대비 지역별 관광소비 추이_현지인";
	 		paramAll.push(deepCopy(params));
	 		
	 		localarea_beta.ai_chart_init_51_02(params); 
	 		params.dnname = "전국 대비 지역별 관광소비 추이_외지인";
	 		paramAll.push(deepCopy(params));
 
	 	/*	localarea_beta.ai_chart_init_51_1(params);
	 		paramAll.push(deepCopy(params)); */
	 		
	 		//외국인 관광소비 현황
	 	/*	localarea_beta.chart_init_72(params);
	 		paramAll.push(deepCopy(params));*/
	 		
	 		if( params.touDivCd == '2'){
		 		//지역화폐 관광소비 추이
		 		localarea_beta.chart_init_52_01(params);
				paramAll.push(deepCopy(params));
			}

        }else if(params.tabDiv == '5'){
			// localarea_beta.chart_insight_panel(params);
			
        	/*localarea_beta.chart_init_30_1Panel(params);
        	localarea_beta.chart_init_30_2Panel(params);
        	localarea_beta.chart_init_30_3Panel(params);*/
        	
        	/* 2024.01.23 수정요청으로 인하여 삭제 */
        	/*$("#tabPanel54").empty();
        	if($("#lookupDate").val() == 1) {
        		var monthStart = new Date($("#monthStart").val().substr(0,4)-1, $("#monthStart").val().substr(4,5), 0);
        		var monthEnd = new Date($("#monthEnd").val().substr(0,4)-1, $("#monthEnd").val().substr(4,5), 0);
        		monthStart = monthStart.getFullYear() + "" + ('0'+(monthStart.getMonth()+1)).slice(-2);
        		monthEnd = monthEnd.getFullYear() + "" + ('0'+(monthEnd.getMonth()+1)).slice(-2);
        		
        		if(monthStart == monthEnd) {
        			$("#tabPanel54").append("조회기간 기준 전년 동기는 " + monthEnd + "입니다.");
        		} else {
        			$("#tabPanel54").append("조회기간 기준 전년 동기는 " + monthStart + "부터 " + monthEnd + "입니다.");
        		}
        	} else if($("#lookupDate").val() == 4) {
        		var srchBgngYear1 = new Date($("#srchBgngYear1").val());
        		var srchEndYear1 = new Date($("#srchEndYear1").val());
        		
        		if(srchBgngYear1.getFullYear() == srchEndYear1.getFullYear()) {
        			$("#tabPanel54").append("조회기간 기준 전년 동기는 " + (srchEndYear1.getFullYear()-1) + "년입니다.");
        		} else {
        			$("#tabPanel54").append("조회기간 기준 전년 동기는 " + (srchBgngYear1.getFullYear()-1) + "년부터 " + (srchEndYear1.getFullYear()-1) + "년입니다.");
        		}
        	}*/  	
        	
			//sns 언급량
			localarea_beta.chart_init_53(params);
			paramAll.push(deepCopy(params));
			
			//동반유형 언급량
			localarea_beta.chart_init_58(params);
			paramAll.push(deepCopy(params));
			
			//여행유형_트렌드 언급량
			localarea_beta.chart_init_59(params);
			paramAll.push(deepCopy(params));
			
			//동반유형 키워드
			localarea_beta.chart_init_60(params);
			paramAll.push(deepCopy(params));
			
			//여행유형_트렌드 키워드
			localarea_beta.chart_init_61(params);
			paramAll.push(deepCopy(params));
       	
        }else if(params.tabDiv == '6'){ 
			// localarea_beta.chart_insight_panel(params);
			
        	/*localarea_beta.chart_init_60_1Panel(params);
        	localarea_beta.chart_init_60_2Panel(params);
        	localarea_beta.chart_init_60_3Panel(params);*/
        	
			//주요 유료관광지점 입장객
			localarea_beta.chart_init_55(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.chart_init_56(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.chart_init_57(params);
			paramAll.push(deepCopy(params));
			//인기 관광지 
			localarea_beta.chart_init_36(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.chart_init_37(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.chart_init_38(params);
			paramAll.push(deepCopy(params));
			
			//맛집
			localarea_beta.chart_init_39(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.chart_init_40(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.chart_init_41(params);
			paramAll.push(deepCopy(params));
			
			//중심관광지
			localarea_beta.chart_init_42(params);
			paramAll.push(deepCopy(params));
			
			// 내국인 관심 관광지 (대구석)
			localarea_beta.chart_init_68(params);
			paramAll.push(deepCopy(params));
			
			// 외국인 관심 관광지 (대구석)
			localarea_beta.chart_init_lang_01(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.chart_init_lang_02(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.chart_init_lang_03(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.chart_init_lang_04(params);
			paramAll.push(deepCopy(params));
        }else if(params.tabDiv == '7'){
			localarea_beta.chart_insight_panel(params);
			$('#chart_15001').empty();
			$('#chart_15002').empty();
	    	// 유사지역 텍스트 Tab5
        	/*localarea_beta.ai_chart_init_52(params);*/
        	localarea_beta.ai_chart_init_10(params);
        	params.dnname = "유입 출발지 - 유출 목적지 분포";
	  		paramAll.push(deepCopy(params));
	  		
	  		
	  		if( params.SGG_CD.length > 2 ){
		  		// 유입도시 유형 분류
	        	localarea_beta.chart_init_15000(params);
	        	params.dnname = "유입도시 유형 분류 - 지역";
		  		paramAll.push(deepCopy(params));
		  		
		  		if( $('#15003').is(':visible') ){
					// 유입도시 유형 분류
		        	localarea_beta.chart_init_15003(params);
		        	params.dnname = "유입도시 유형 분류 - 지역(비교지역)";
			  		paramAll.push(deepCopy(params));
				}
	  		}
	  		
        }else if(params.tabDiv == '8'){
	    	// 유사지역 텍스트 Tab5
        	localarea_beta.ai_chart_init_30(params);
        	// localarea_beta.ai_chart_init_31(params);	
	 		
	 		// localarea_beta.ai_chart_init_38(params);
	 		// localarea_beta.ai_chart_init_39(params);
	 		localarea_beta.ai_chart_init_63(params);
	 		localarea_beta.ai_chart_init_66(params);
	 		localarea_beta.ai_chart_init_68(params);
    	}else if(params.tabDiv == '9'){
        	
        	//방문자 수 예측
        	localarea_beta.chart_init_69(params);
			paramAll.push(deepCopy(params));
			
			/* 2024.01.09 고객요청으로 미표시
			//숙박방문자 비율/평균 숙박일
			localarea_beta.chart_init_70(params);
			paramAll.push(deepCopy(params));

			localarea_beta.chart_init_70_1(params);
			paramAll.push(deepCopy(params));
			*/
        }else if(params.tabDiv == '10'){
        	localarea_beta.chart_init_73(params);
        	localarea_beta.chart_init_74(params);
        }
   	    //체류유형
//  	    localarea_beta.chart_init_02(params);
//   		paramAll.push(deepCopy(params))
//   	//sns 키워드 
//    	localarea_beta.chart_init_19_1(params);
	},
	
chart_init_adong : function(params){
		
		var yearOverGlobal = "N";
		
		params.yearOverGlobal = yearOverGlobal
		
		loadingStart(); //로딩 시작 함수	
		paramAll.length = 0;
		if(params.tabDiv == '1'){
		
			// 방문자수 추이
			localarea_beta.chart_init_adong_01(params);
			paramAll.push(deepCopy(params));
			
			// 방문자 거주지 분포
			localarea_beta.chart_init_adong_02(params);
			paramAll.push(deepCopy(params));
			
			// 방문자 성연령분포
			localarea_beta.chart_init_adong_03(params);
			paramAll.push(deepCopy(params));
	
		}else if(params.tabDiv == '2'){
			
			// 업종별 관광소비 추이(내국인)
			localarea_beta.chart_init_adong_04(params);
			paramAll.push(deepCopy(params));
			// 업종별 관광소비 추이(외국인)
			localarea_beta.chart_init_adong_05(params);
			paramAll.push(deepCopy(params));
			
			// 업종별 관광소비 분포(내국인)
			localarea_beta.chart_init_adong_06(params);
			paramAll.push(deepCopy(params));
			// 업종별 관광소비 분포(외국인)
			localarea_beta.chart_init_adong_07(params);
			paramAll.push(deepCopy(params));
			
		}else if(params.tabDiv == '3'){
			
			//내비게이션 검색 유형 분포
			localarea_beta.chart_init_adong_08(params);
			paramAll.push(deepCopy(params));
			
			//인기 관광지
			localarea_beta.chart_init_adong_09(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.chart_init_adong_10(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.chart_init_adong_11(params);
			paramAll.push(deepCopy(params));
			
			//맛집
			localarea_beta.chart_init_adong_12(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.chart_init_adong_13(params);
			paramAll.push(deepCopy(params));
			
			localarea_beta.chart_init_adong_14(params);
			paramAll.push(deepCopy(params));
			
		}
	},
	
	chart_init_single : async function(params, value, value2){
		
		const rlt =  await localarea_beta.chart_check_prev_date(params);
		params.P_BASE_YM1 = rlt.list[0].P_START_DAY;
		params.P_BASE_YM2 = rlt.list[0].P_END_DAY;
		params.P_GAP = rlt.list[0].GAP;
			
		var yearOverYn = "N";
		var srchAreaDate = '';
		var base_ym1 = '';
		var base_ym2 = '';
		
		if(params.srchAreaDate == '' || params.srchAreaDate == null) {
			srchAreaDate = $("#lookupDate").val()
		} else {
			srchAreaDate = params.srchAreaDate
		}
		if(params.BASE_YM1 == '' || params.BASE_YM1 == null) {
			base_ym1 = $('#monthStart').val()
		} else {
			base_ym1 = params.BASE_YM1
		}
		if(params.BASE_YM2 == '' || params.BASE_YM2 == null) {
			base_ym2 = $('#monthEnd').val()
		} else {
			base_ym2 = params.BASE_YM2
		}
		
		if (getDayBetween(base_ym1, base_ym2) > "364" && srchAreaDate == "1" ){ 
			yearOverYn = "Y"
	    }else if($('#srchBgngYear1').val() != undefined) {
	    	if(getDayBetween($('#srchBgngYear1').val(), $('#srchEndYear1').val()) > "364" && srchAreaDate == "4"){
	    		yearOverYn = "Y"
	    	}
	    }
	    		
		if(value == '4'){ // 유입
			params.IN_OUT_DIV = 'DIV_IN';
			yearOverYn = "N";
			params.yearOverYn = yearOverYn
			localarea_beta.ai_chart_init_58(params, value2)
		}else if(value == '5'){ // 유출
			 yearOverYn = "N";
			params.IN_OUT_DIV = 'DIV_OUT';
			params.yearOverYn = yearOverYn
			localarea_beta.ai_chart_init_59(params, value2)
		}else if(value == '6'){ // X 안쓰는 로직으로 추정
			//yearOverYn = "N";
			//localarea_beta.ai_chart_init_60(params)
		}else if(value == '7'){ // X 안쓰는 로직으로 추정
			//yearOverYn = "N";
			//localarea_beta.ai_chart_init_61(params)
		}else if(value == '8'){
			yearOverYn = "N";
			localarea_beta.ai_chart_init_65(params, value2)
		}else if(value == '9'){
			yearOverYn = "N";
			localarea_beta.ai_chart_init_70(params, value2)
		}
	},
	
	chart_init_19_Panel : async function(params){ 
		
		if(params.yearOverGlobal == 'Y'){
			params.qid = "LN_03_02_019";
		}else{
			params.qid = "LN_03_01_019";
		}
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				$("#tabPanel21").empty(); 
			},
			success: function(data) {
				$("#tabPanel21").empty(); 
				var rateTxt = "" ;
   			$.each(data.list, function (index, item) {  
   				if(params.SGG_CD.length > 2){
	   				if(params.yearOverGlobal == 'Y'){
//	   					$("#tabPanel21").hide();
//	     				$("#tabPanel21").append(item.SIDO_NM+"의 방문자 수는 조회기간 평균 <strong class='fw500'> "+Math.abs(item.SIDO_RATE)+"%  "+item.SIDO_RATE_NM+"</strong> " +item.SGG_NM+"의 방문자 수 평균 증감률은 <strong class='fw500'>"+Math.abs(item.SGG_RATE)+"%  "+item.SGG_RATE_NM+"</strong>"  ); 
	     				$("#tabPanel21").append(item.SIDO_NM+"의 방문자수(외지인)는 조회기간 평균 증감률은 <strong class='fw500'> "+Math.abs(item.SIDO_RATE)+"%  "+item.SIDO_RATE_NM+"</strong> " +$("#sggNm").val()+"의 방문자수(외지인) 평균 증감률은 <strong class='fw500'>"+Math.abs(item.SGG_RATE)+"%  "+item.SGG_RATE_NM+"</strong>"  ); 
	   				}else{
	   					$("#tabPanel21").show();
//	   					$("#tabPanel21").append(item.SIDO_NM+"의 방문자 수는 전년 동기 대비<strong class='fw500'> "+Math.abs(item.SIDO_RATE)+"%  "+item.SIDO_RATE_NM+"</strong> " +item.SGG_NM+"의 방문자 수는 <strong class='fw500'>전년 동기 대비 "+Math.abs(item.SGG_RATE)+"%  "+item.SGG_RATE_NM+"</strong>"  ); 
	   					//$("#tabPanel21").append(item.SIDO_NM+"의 방문자수(외지인)는 전년 동기 대비<strong class='fw500'> "+Math.abs(item.SIDO_RATE)+"%  "+item.SIDO_RATE_NM+"</strong> " +$("#sggNm").val()+"의 방문자수(외지인)는 <strong class='fw500'>전년 동기 대비 "+Math.abs(item.SGG_RATE)+"%  "+item.SGG_RATE_NM+"</strong>"  );
	   					if( item.SIDO_RATE == ''){
							rateTxt += item.SIDO_NM+"의 방문자수(외지인)는 전년 동기 대비<strong class='fw500'>  데이터가 존재하지 않고 </strong> ";
						} else {
		   				  rateTxt += item.SIDO_NM+"의 방문자수(외지인)는 전년 동기 대비<strong class='fw500'> "+Math.abs(item.SIDO_RATE)+"%  "+item.SIDO_RATE_NM+"</strong> ";
		   				}
		   				
		   				if( item.SGG_RATE == ''){
							rateTxt += $("#sggNm").val()+"의 방문자수(외지인)는 <strong class='fw500'>전년 동기 대비 데이터가 존재하지 않습니다.</strong>";
						} else {
		   					rateTxt += $("#sggNm").val()+"의 방문자수(외지인)는 <strong class='fw500'>전년 동기 대비 "+Math.abs(item.SGG_RATE)+"%  "+item.SGG_RATE_NM+"</strong>";
		   				}
	   					$("#tabPanel21").append( rateTxt ); 
	   				}
   				}else{
					if( item.SIDO_RATE == ''){
						rateTxt += item.SIDO_NM+"의 방문자수(외지인)는 전년 동기 대비 <strong class='fw500'>데이터가 존재하지 않습니다.</strong>"
					} else {
	   				  	rateTxt = item.SIDO_RATE > 0? "증가 했습니다":"감소 했습니다";
	   				  	rateTxt = item.SIDO_NM+"의 방문자수(외지인)는 전년 동기 대비 <strong class='fw500'>"+Math.abs(item.SIDO_RATE)+"% " + rateTxt + ".</strong>"
	   				}
   				  
   				  if(params.yearOverGlobal == 'Y'){
//   					  $("#tabPanel21").hide();
   	      			  $("#tabPanel21").append(item.SIDO_NM+"의 방문자수(외지인)는 조회기간 평균 증감률은 <strong class='fw500'>"+Math.abs(item.SIDO_RATE)+"% " + rateTxt + ".</strong>");   					
   				  }else{
   					  $("#tabPanel21").show();
   	      			  //$("#tabPanel21").append(item.SIDO_NM+"의 방문자수(외지인)는 전년 동기 대비 <strong class='fw500'>"+Math.abs(item.SIDO_RATE)+"% " + rateTxt + ".</strong>");
   	      			  $("#tabPanel21").append(rateTxt);   					
   				  }	
   				} 
   			 });
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_20_Panel : async function(params){
		if(params.yearOverGlobal == "Y"){
			params.qid = "LN_03_02_020_999";
		}else{
			params.qid = "LN_03_01_020_999";
		}
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				$("#tabPanel22").empty(); 
			},
			success: function(data) {
				$("#tabPanel22").empty(); 
				var SIDO_NM = "";
				var divTxt = [];
				var divTxt2 = [];
				var genTxt = [];
				var touNum = [];
				
				let returnTxt = "";
				
				if($("#sggCd").val() == '36110'){
					SIDO_NM = '세종특별자치시'
				}else{
					SIDO_NM = $("#sggNm").val()
				}
				
	   			$.each(data.list, function (index, item) {
	   				if(index == 0){
						returnTxt +=  "전년 동기 대비 " + SIDO_NM +"에서";
						   
						if(!item.GROW_RATE_TOU_NUM){
							returnTxt +=  " 가장 많이 증가 또는 감소한 성/연령 <strong class='fw500'>데이터는 존재하지 않습니다.</strong>";
							return;
						} else {
		   					if(item.GROW_RATE_TOU_NUM<0){
		   						divTxt[0] = '적게 감소한';
		   						divTxt2[0] = '감소';
		   					}else{
		   						divTxt[0] = '많이 증가한';
		   						divTxt2[0] = '증가';
		   					}
		   					
	   						genTxt[0] = item.AGEG_DIV_NM + " " + item.GEN_NM;
		   					touNum[0] = Math.abs(item.GROW_RATE_TOU_NUM) + "% " + divTxt2[0];
		   					
		   					returnTxt +=  " 가장 "+ divTxt[0] +" 성/연령은<strong class='fw500'> " + genTxt[0]+ "</strong>으로 <strong class='fw500'>" + touNum[0] + "</strong>했고, ";
	   					}
	   				}else if(index+1 == data.list.length){
						if(!item.GROW_RATE_TOU_NUM){
						} else {
		   					if(item.GROW_RATE_TOU_NUM<0){
		   						divTxt[1] = '많이 감소한';
		   						divTxt2[1] = '감소';
		   					}else{
		   						divTxt[1] = '적게 증가한';
		   						divTxt2[1] = '증가';
		   					}
		   					
		   					genTxt[1] = item.AGEG_DIV_NM + " " + item.GEN_NM;
		   					touNum[1] = Math.abs(item.GROW_RATE_TOU_NUM) + "% " + divTxt2[1] ;
		   					returnTxt +=  " 가장<strong class='fw500'> " + divTxt[1] + "</strong> 성/연령은 <strong class='fw500'>" + genTxt[1] + "</strong>으로 <strong class='fw500'>" + touNum[1] + "</strong>했습니다."; 
		   					
	   					}
	   				}
	   				//$("#tabPanel22").append("전년 동기 대비 <strong class='fw500'>"+item.AGEG_DIV_NM+" "+item.GEN_NM+" 방문자 수</strong> 증가율이 <strong class='fw500'>"+item.GROW_RATE_TOU_NUM+"%</strong>로 모든 성/연령 가운데 가장 많이 <strong class='fw500'>증가했습니다.</strong>"); 
	   			});
	   			if(params.yearOverGlobal == "Y"){
	   				$("#tabPanel22").append("조회기간 평균 " + SIDO_NM +"에서 가장 "+ divTxt[0] +" 성/연령은<strong class='fw500'> " + genTxt[0]+ "</strong>으로 <strong class='fw500'>" + touNum[0] + "</strong>했고" +
	   						" 가장<strong class='fw500'> " + divTxt[1] + "</strong> 성/연령은 <strong class='fw500'>" + genTxt[1] + "</strong>으로 <strong class='fw500'>" + touNum[1] + "</strong>했습니다."); 
	   			}else{
	   				//$("#tabPanel22").append("전년 동기 대비 " + SIDO_NM +"에서 가장 "+ divTxt[0] +" 성/연령은<strong class='fw500'> " + genTxt[0]+ "</strong>으로 <strong class='fw500'>" + touNum[0] + "</strong>했고" +
	   				//" 가장<strong class='fw500'> " + divTxt[1] + "</strong> 성/연령은 <strong class='fw500'>" + genTxt[1] + "</strong>으로 <strong class='fw500'>" + touNum[1] + "</strong>했습니다."); 
	   				
	   				$("#tabPanel22").append( returnTxt );
	   			}
   				
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_22_Panel : async function(params){
		params.qid = "LN_03_01_022";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				$("#tabPanel23").empty(); 
			},
			success: function(data) {
		    $("#tabPanel23").empty(); 
		    var ARRV_SGG_NM = "";
		    var DPTR_REGN_DTL_NM = ""; 
   			$.each(data.list, function (index, item) {   
   				 
   				 ARRV_SGG_NM = '';
   				 if(index <2){
   				   DPTR_REGN_DTL_NM += item.DPTR_REGN_NM + "("+(index+1)+"순위), ";   
   				 }else{
   				   DPTR_REGN_DTL_NM += item.DPTR_REGN_NM+ "("+(index+1)+"순위)";   
   				 }
      		 });
   			if(params.SGG_CD == '36110'){
   	   			$("#tabPanel23").append("<strong class='fw500'>"+DPTR_REGN_DTL_NM + "</strong>에서 주로 <strong class='fw500'>"+ "세종특별자치시" +"(을)를</strong> 방문합니다.");
   			}else{
   	   			$("#tabPanel23").append("<strong class='fw500'>"+DPTR_REGN_DTL_NM + "</strong>에서 주로 <strong class='fw500'>"+ $('#sggNm').val() +"(을)를</strong> 방문합니다.");
   			}
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_23_Panel : async function(params){
		if(params.yearOverGlobal == "Y"){
			params.qid = "LN_03_02_023_999";
		}else{
			params.qid = "LN_03_01_023_999";
		}
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				$("#tabPanel24").empty(); 
			},
			success: function(data) {
		    $("#tabPanel24").empty(); 
		    var ARRV_SGG_NM = "";
		    var DPTR_REGN_DTL_NM = "";
		    var GROW_RATE = "";
		    var GROW_RATE_NM = "";
		    
		    let listArray = new Array(3);
   			$.each(data.list, function (index, item) {
   				if (index < 3) {
      				 SGG_NM = item.SGG_NM;
       				 if(index <2){
       				   DPTR_REGN_DTL_NM += item.DPTR_REGN_NM+"("+item.TOU_NUM_RATE+"%), ";   
       				 }else{
       				   DPTR_REGN_DTL_NM += item.DPTR_REGN_NM+"("+item.TOU_NUM_RATE+"%) "; 
       				 }
       				 
       				 if( typeof(item.GROW_RATE_TOU_NUM)!=='number'&&!Boolean(item.GROW_RATE_TOU_NUM) ){
						listArray[index] = "데이터 미존재" ;
       				 } else {
						if(item.GROW_RATE_TOU_NUM > 0){
	   	   				    GROW_RATE_NM = "증가";
	   	   				} else if(item.GROW_RATE_TOU_NUM == 0){
	       					GROW_RATE_NM = "동일"; 
	       				} else{
	   	   					GROW_RATE_NM = "감소";
	   	   				}
	   	     			listArray[index] = Math.abs(item.GROW_RATE_TOU_NUM)+"%p "+GROW_RATE_NM;	
					 }
									
   				}
   				 
      		 }); 
	   			if(params.yearOverGlobal == "Y"){
//	   				$("#tabPanel24").hide(); 
	   				$("#tabPanel24").append(SGG_NM + " 내비게이션 검색 비율은 <strong class='fw500'>["+DPTR_REGN_DTL_NM+"]</strong> 순입니다.");
//	   				$("#tabPanel24").append(SGG_NM + " 내비게이션 검색 비율은 <strong class='fw500'>["+DPTR_REGN_DTL_NM+"]</strong> 순이며, 각각 조회기간 평균 <strong class='fw500'>["+GROW_RATE+"]</strong> 하였습니다.");
	   			}else{
//	   				$("#tabPanel24").hide(); 
	   				
	   				let resultArray = listArray.reduce( (ac, v) => ac.includes(v) ? ac : [...ac, v], []); // 중복 데이터 제거 
   	   				$("#tabPanel24").append(SGG_NM + " 내비게이션 검색 비율은 <strong class='fw500'>["+DPTR_REGN_DTL_NM+"]</strong> 순이며, ");
   	   				if( resultArray.length === 1 && resultArray.toString() === '데이터 미존재' ){
						$("#tabPanel24").append("각각 전년 동기 대비 <strong class='fw500'>["+resultArray.toString()+"]</strong>합니다.");
					} else {
						$("#tabPanel24").append("각각 전년 동기 대비 <strong class='fw500'>["+listArray.join(', ')+"]</strong>하였습니다.");
					}
	   				
	   			}
   			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},	
	chart_init_36_Panel : async function(params){
		params.qid = "LN_03_02_043";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				$("#tabPanel25").empty(); 
			},
			success: function(data) {
				$("#tabPanel25").empty();  
				var SIDO_NM = "";
				var DIV_NM = "";
				var DIV_VALUE = "";
				
	   			$.each(data.list, function (index, item) {
	   				if(params.SGG_CD.length==2 && index == 0){
	   					SIDO_NM = item.SIDO_NM
	   				}else if(params.SGG_CD.length==5 && index == 0){
	   					if(item.SGG_NM == '세종특별자치시'){
	   						SIDO_NM = item.SIDO_NM
	   					}else{
	   						SIDO_NM = item.SIDO_NM + " " + item.SGG_NM
	   					}
	   				}
	   				DIV_VALUE += item.CD_NM + "(" + parseInt(index+1)+ "위" + ")"
	   				if(index< 2){
		   				DIV_VALUE += ", "
	   				}
	   			});
	   			$("#tabPanel25").append(SIDO_NM + " 내 현지인 대비 외지인 방문율이 높은 목적지 카테고리는 <strong class='fw500'>"+DIV_VALUE+"</strong> 순입니다.");	   					
   				
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},	
	chart_init_33_Panel : function(params){
		if(params.yearOverGlobal == 'Y'){
			params.qid = "LN_03_02_033";
		}else{
			params.qid = "LN_03_01_033";
		}
		
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				$("#tabPanel32").empty();  
				$("#tabPanel34_1").empty();
			},
			success: function(data) {
				$("#tabPanel32").empty();  
				$("#tabPanel34_1").empty();  
				var SIDO_NM = "";
			    var DPTR_REGN_DTL_NM = "";
	   			$.each(data.list, function (index, item) {  
	   				var str_COMP_LODG_TOU_RAT = "";
	   				var str_COMP_STAY_TM = item.COMP_STAY_TM;
	   				var SGG_NM = item.SGG_NM;
	   				var strLodgMark = "";
	   				var strStayMark = "";
	   				
	   				if(!item.COMP_LODG_TOU_RAT){
						strLodgMark = "<strong class='fw500'>데이터가 미존재</strong>합니다.";   
					} else {
		   				if (item.COMP_LODG_TOU_RAT < 0) {
		   					strLodgMark = "<strong class='fw500'>"+Math.abs(item.COMP_LODG_TOU_RAT)+"% 감소</strong>하였습니다.";
		   				} else if (item.COMP_LODG_TOU_RAT > 0) {
		   					strLodgMark = "<strong class='fw500'>"+Math.abs(item.COMP_LODG_TOU_RAT)+"% 상승</strong>하였습니다.";
		   				} else {
		   					strLodgMark = "<strong class='fw500'>동일</strong>합니다.";
		   				}
	   				}
	   				
	   				if(!item.COMP_STAY_TM){
						strStayMark = "<strong class='fw500'>데이터가 미존재</strong>합니다.";   
					} else {
		   				if (item.COMP_STAY_TM < 0) {
		   					strStayMark = "<strong class='fw500'>"+Math.abs(item.COMP_STAY_TM)+"% 감소</strong>하였습니다.";
		   				} else if (item.COMP_STAY_TM > 0) {
		   					strStayMark = "<strong class='fw500'>"+Math.abs(item.COMP_STAY_TM)+"% 상승</strong>하였습니다.";
		   				} else {
		   					strStayMark = "<strong class='fw500'>동일</strong>합니다.";
		   				}
	   				}
	   				
	   				//$("#tabPanel32").append("전년 동기 "+item.SGG_NM +"의 관광활동 유형은 "+item.STAY_TM_QT+"이었고, 전년 동기 대비 숙박방문자 비율은 "+strLodgMark+" 체류시간은 "+strStayMark+"");   
	   				if(params.yearOverGlobal == 'Y'){
	   					// $("#tabPanel31_1").append("전년 동기 대비 체류시간은 "+strStayMark+"");
	   					$("#tabPanel32").append(SGG_NM + "의 조회기간 평균 숙박 방문자수(외지인+외국인)는 "+strLodgMark+"");
	   					$("#tabPanel34_1").append("조회기간 평균 체류시간은 "+strStayMark+"");
	   				}else{ 
	   					$("#tabPanel32").append(SGG_NM + "의 조회기간 숙박 방문자 수는 전년 동기 대비 "+strLodgMark+"");
	   					$("#tabPanel34_1").append("조회기간의 평균 체류시간은 전년 동기 대비 "+strStayMark+"");
	   				}
	   			});
	   			
	   		/*	if(data.list.length == 0){
	   				$("#tabPanel32").append("조회된 데이터가 없습니다.");
	   			}*/
	   			//전년 동기 강원도 원주시의 체류유형은 경유형이었고, 전년 동기 대비 숙박관광객 비율은 0.4% 상승했으며 체류시간은 0.1시간 증가했습니다.
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_35_Panel : function(params){
		params.qid = "LN_03_01_035_999";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				$("#tabPanel33").empty();  
				$("#tabPanel33_1").empty();  
				$("#tabPanel34").empty();
			},
			success: function(data) {
				$("#tabPanel33").empty();  
				$("#tabPanel33_1").empty();  
				$("#tabPanel34").empty();  
				var SIDO_NM = "";
			    var DPTR_REGN_DTL_NM = "";
	   			$.each(data.list, function (index, item) {  
	   				/*if (item.SGG_NM.trim() == item.SIDO_NM.trim()){
	   					$("#tabPanel24").append(item.SIDO_NM + "의 평균 무박 체류시간은 <strong class='fw500'>"+(item.STAY_TM1)+"분</strong>, 평균 숙박일수는 <strong class='fw500'>"+item.LODG_TOU_RAT1+"일</strong> 입니다.");	   					
	   				} else {	   					
	   					$("#tabPanel24").append(item.SIDO_NM + "의 평균 무박 체류시간은 <strong class='fw500'>"+(item.STAY_TM1)+"분</strong>, 평균 숙박일수는 <strong class='fw500'>"+item.LODG_TOU_RAT1+"일</strong>이며, "+item.SGG_NM +"의 평균 무박 체류시간은  <strong class='fw500'>"+(item.STAY_TM2)+"분</strong>, 평균 숙박일수는 <strong class='fw500'>"+item.LODG_TOU_RAT2+"일</strong> 입니다.");
	   				}	*/	
	   				
	   				var divTxt1 =  "분 길며"
	   				var divTxt2 =  "일 많으며"
	   				var divTxt3 =  "% 증가</strong>하였습니다.";		
	   			 
	   					
	   				if(item.STAY_TM1<0){
	   					divTxt1 = "분 짧으며"
	   					item.STAY_TM1 = Math.abs(item.STAY_TM1)
	   				}
	   				
	   				if(item.LODG_TOU_RAT1<0){
	   					divTxt2 = "일 적으며"
		   				item.LODG_TOU_RAT1 = Math.abs(item.LODG_TOU_RAT1)
	   				}
	   				
	   				if(!item.RATE_CALE){
						   item.RATE_CALE = "";
						   divTxt3 = "데이터가 미존재</strong>합니다.";
					} else {
		   				if(item.RATE_CALE < 0){
		   					divTxt3 = "% 감소</strong>하였습니다."
				   			item.RATE_CALE = Math.abs(item.RATE_CALE);
		   				}
	   				}
	   			
	   				if(params.SGG_CD.length==2 && index == 0){
	   					// $("#tabPanel31").append(item.SGG_NM +"의 평균 체류시간은  <strong class='fw500'>"+(item.STAY_TM2)+"분</strong>으로 전국 광역지자체 평균 대비 <strong class='fw500'>" +item.STAY_TM1+divTxt1+"</strong>, " +"평균 숙박일수는 <strong class='fw500'>"+item.LODG_TOU_RAT2+"일</strong>로 전국 광역지자체 평균 대비 <strong class='fw500'>"+item.LODG_TOU_RAT1 +divTxt2+"</strong>");
	   					$("#tabPanel33").append(item.SGG_NM +"의 평균 숙박일수는 <strong class='fw500'>" + parseFloat(item.LODG_TOU_RAT2).toLocaleString() + "일</strong>로 전국 광역지자체 평균 대비 <strong class='fw500'>" + parseFloat(item.LODG_TOU_RAT1).toLocaleString() + divTxt2 + "</strong>, ");
	   					$("#tabPanel33_1").append("조회기간의 평균 숙박일수는 전년 동기 대비 <strong class='fw500'>"+item.RATE_CALE+"" + divTxt3 + "");
	   					$("#tabPanel34").append(item.SGG_NM +"의 평균 체류시간은  <strong class='fw500'>"+parseFloat(item.STAY_TM2).toLocaleString()+"분</strong>으로 전국 광역지자체 평균 대비 <strong class='fw500'>" + parseFloat(item.STAY_TM1).toLocaleString() + divTxt1 + "</strong>, ");
	   				}else if(params.SGG_CD.length==5 && index == 0){
	   					// $("#tabPanel31").append(item.SGG_NM +"의 평균 체류시간은  <strong class='fw500'>"+(item.STAY_TM2)+"분</strong>으로 전국 기초지자체 평균 대비 <strong class='fw500'>" +item.STAY_TM1+divTxt1+"</strong>, " +"평균 숙박일수는 <strong class='fw500'>"+item.LODG_TOU_RAT2+"일</strong>로 전국 기초지자체 평균 대비 <strong class='fw500'>"+item.LODG_TOU_RAT1 +divTxt2+"</strong>");
	   					$("#tabPanel33").append(item.SIDO_NM + " "+ item.SGG_NM +"의 평균 숙박일수는 <strong class='fw500'>" + parseFloat(item.LODG_TOU_RAT2).toLocaleString() + "일</strong>로 전국 기초지자체 평균 대비 <strong class='fw500'>" + parseFloat(item.LODG_TOU_RAT1).toLocaleString() + divTxt2 + "</strong>, ");
	   					$("#tabPanel33_1").append("조회기간의 평균 숙박일수는 전년 동기 대비 <strong class='fw500'>"+item.RATE_CALE+"" + divTxt3 + "");
	   					$("#tabPanel34").append(item.SIDO_NM + " "+ item.SGG_NM +"의 평균 체류시간은  <strong class='fw500'>" + parseFloat(item.STAY_TM2).toLocaleString() + "분</strong>으로 전국 기초지자체 평균 대비 <strong class='fw500'>"  + parseFloat(item.STAY_TM1).toLocaleString() + divTxt1 + "</strong>, ");
	   				}
	      		 }); 
	   			//강원도의 평균 체류시간은 4.3시간, 숙박관광객 비율은 12%이며, 강원도 원주시의 평균 체류시간은 4.1시간, 숙박관광객 비율은 10% 입니다.
	   			if(data.list.length == 0){
	   				$("#tabPanel33").append("조회된 데이터가 없습니다.");
	   				$("#tabPanel34").append("조회된 데이터가 없습니다.");
	   			}
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_41_Panel : function(params){
		var TOU_CNT = "";
		var TOU_PER = "";
		var SIDO_NM = "";
		var SGG_NM = "";
		// LN_03_01_049 얘도 월간은 외지인+외국인 이렇게 하고  연간은 외지인만 인데 이거 히스토리를 모르겠는데???
		params.qid = "LN_03_01_049";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				$("#tabPanel31").empty();
				$("#tabPanel32_1").empty(); 
			},
			success: function(data) {
				TOU_CNT = data.list[0].TOU_CNT.toLocaleString('en-US') + "명";
				TOU_PER = data.list[0].TOU_PER + "%";
   				SIDO_NM = data.list[0].DSTN_SIDO_NM;
   				SGG_NM  = data.list[0].DSTN_SGG_NM;
   				
   				/*
   				 * 20241116 1년 이상 차이나면 작년동기 대비 증감율 제거 + 1박 ~ 7박 표출
   				 * 
   				// yearOverGlobal ==> 차이가 1년 이상 나면 Y 1년 미만이면 N
   				if(params.yearOverGlobal == 'Y'){
   					params.qid = "LN_03_02_048";
   				}else{
   					params.qid = "LN_03_01_048";
   				}
   				*/
   				params.qid = "LN_03_01_048";
   				
				$.ajax({
					url: localarea_beta.url,
					type: "POST",
					data: params,
					success: function(data) {
						var divTxt1 = " 증가";
						var divTxt2 = " 증가";
						var divTxt3 = " 증가";
						var divTxt4 = " 증가";
						var divTxt5 = " 증가";
						var divTxt6 = " 증가";
						var divTxt7 = " 증가";
						
						$("#tabPanel31").empty();
						$("#tabPanel32_1").empty();
						
			   			$.each(data.list, function (index, item) {
			   				if(params.SGG_CD.length==2 && index == 0){
			   					SIDO_NM = SIDO_NM;
			   				}else if(params.SGG_CD.length==5 && index == 0 && SGG_NM != '세종특별자치시'){
			   					SIDO_NM = SIDO_NM + " " + SGG_NM ;
			   				}
			   				item.D1 = item.D1+"%";
			   				item.D2 = item.D2+"%";
			   				item.D3 = item.D3+"%";
			   				item.D4 = item.D4+"%";
			   				item.D5 = item.D5+"%";
			   				item.D6 = item.D6+"%";
			   				item.D7 = item.D7+"%";
			   				
			   				if(!item.LYD1&& !item.LYD2 && !item.LYD3 && !item.LYD4 && !item.LYD5 && !item.LYD6 && !item.LYD7){
								item.LYD1 = "";
				   				item.LYD2 = "";
				   				item.LYD3 = "";
				   				item.LYD4 = "";
				   				item.LYD5 = "";
				   				item.LYD6 = "";
				   				item.LYD7 = "";
							} else {
				   				if(item.LYD1<0){
				   					divTxt1 = " 감소";			   					
				   				}
				   				if(item.LYD2<0){
				   					divTxt2 = " 감소";			   					
				   				}
				   				if(item.LYD3<0){
				   					divTxt3 = " 감소";
				   				}
				   				if(item.LYD4<0){
				   					divTxt4 = " 감소";
				   				}
				   				if(item.LYD5<0){
				   					divTxt5 = " 감소";
				   				}
				   				if(item.LYD6<0){
				   					divTxt6 = " 감소";
				   				}
				   				if(item.LYD7<0){
				   					divTxt7 = " 감소";
				   				}
				   				/* 20241116
				   				item.LYD1 = Math.abs(item.LYD1)+"%"	+ divTxt1;
				   				item.LYD2 = Math.abs(item.LYD2)+"%" + divTxt2;
				   				item.LYD3 = Math.abs(item.LYD3)+"%" + divTxt3;
				   				item.LYD4 = Math.abs(item.LYD4)+"%"	+ divTxt4;
				   				item.LYD5 = Math.abs(item.LYD5)+"%" + divTxt5;
				   				item.LYD6 = Math.abs(item.LYD6)+"%" + divTxt6;
				   				item.LYD7 = Math.abs(item.LYD7)+"%" + divTxt7;
				   				
				   				item.LYD1 += "%" + divTxt1;
				   				item.LYD2 += "%" + divTxt2;
				   				item.LYD3 += "%" + divTxt3;
				   				item.LYD4 += "%" + divTxt4;
				   				item.LYD5 += "%" + divTxt5;
				   				item.LYD6 += "%" + divTxt6;
				   				item.LYD7 += "%" + divTxt7;
				   				*/
				   				item.LYD1 = Math.abs(item.LYD1) + "%" + divTxt1;
				   				item.LYD2 = Math.abs(item.LYD2) + "%" + divTxt2;
				   				item.LYD3 = Math.abs(item.LYD3) + "%" + divTxt3;
				   				item.LYD4 = Math.abs(item.LYD4) + "%" + divTxt4;
				   				item.LYD5 = Math.abs(item.LYD5) + "%" + divTxt5;
				   				item.LYD6 = Math.abs(item.LYD6) + "%" + divTxt6;
				   				item.LYD7 = Math.abs(item.LYD7) + "%" + divTxt7;
			   				}
			   				
			   				var str = "";
			   				var str2 = "";
		   					/* 1박2박3박 -> 1박2박3박4박 등등
		   					$("#tabPanel33").append(SIDO_NM + "의 숙박방문자는 전체 방문자의 <strong class='fw500'>" +TOU_PER+ "("  +TOU_CNT + ")</strong> 를 차지합니다. " +
				   					"숙박기간 별 외부 방문자 비율은 <strong class='fw500'>1박(" +item.D1 + ")</strong>, <strong class='fw500'>2박(" +item.D2 + ")</strong>, <strong class='fw500'>3박 이상(" +item.D3+ ")</strong>입니다. " +
				   					"조회기간 평균 1박, 2박, 3박 이상 숙박하는 방문자는 각각 <strong class='fw500'>"+ item.LYD1 + item.LYD2 + item.LYD3 + "</strong>했습니다." +
				   			"");
		   					*/
		   					/* 기존
		   					$("#tabPanel33").append(SIDO_NM + "의 숙박방문자는 전체 방문자의 <strong class='fw500'>" +TOU_PER+ "("  +TOU_CNT + ")</strong> 를 차지합니다. " +
				   					"숙박기간 별 외부 방문자 비율은 <strong class='fw500'>1박(" +item.D1 + ")</strong>, <strong class='fw500'>2박(" +item.D2 + ")</strong>, <strong class='fw500'>3박 (" +item.D3+ ")"+
				   					", <strong class='fw500'>2박(" +item.D2 + ")</strong>, <strong class='fw500'>3박 (" +item.D3+ ")" +
				   					", <strong class='fw500'>4박(" +item.D4 + ")</strong>, <strong class='fw500'>5박 (" +item.D5+ ")" +
				   					", <strong class='fw500'>6박(" +item.D6 + ")</strong>, <strong class='fw500'>7박 이상 (" +item.D7+ ")" +
				   					"</strong>입니다. " +
				   					"조회기간 평균 1박, 2박, 3박, 4박, 5박, 6박, 7박 이상 숙박하는 방문자는 각각 <strong class='fw500'>"+ item.LYD1 + item.LYD2 + item.LYD3 + item.LYD4 + item.LYD5 + item.LYD6 + item.LYD7 + "</strong>했습니다." +
				   			"");
				   			*/
		   					str += SIDO_NM + "의 숙박방문자는 전체 외지인 방문자의 <strong class='fw500'>" +TOU_PER+"</strong> 를 차지합니다. ";
		   					str += "전체 숙박 방문자 수 대비 숙박기간별 숙박 방문자 수의 비중은 각각 ";
		   					str += "<strong class='fw500'>1박(" + item.D1 + ")</strong>, ";
		   					str += "<strong class='fw500'>2박(" + item.D2 + ")</strong>, ";
		   					str += "<strong class='fw500'>3박(" + item.D3 + ")</strong>, ";
		   					str += "<strong class='fw500'>4박(" + item.D4 + ")</strong>, ";
		   					str += "<strong class='fw500'>5박(" + item.D5 + ")</strong>, ";
		   					str += "<strong class='fw500'>6박(" + item.D6 + ")</strong>, ";
		   					str += "<strong class='fw500'>7박 이상(" + item.D7 + ")</strong>입니다. ";
		   					$("#tabPanel31").append(str);
		   					
		   					if(!item.LYD1&& !item.LYD2 && !item.LYD3 && !item.LYD4 && !item.LYD5 && !item.LYD6 && !item.LYD7){
								str2 += " 조회기간의 숙박기간별 숙박방문자 수는 전년 동기 대비 <strong class='fw500'>데이터 미존재</strong> 입니다.";
								
							} else {
			   					// str += "조회기간 평균 1박, 2박, 3박, 4박, 5박, 6박, 7박 이상 숙박하는 방문자는 각각 ";
			   					str2 += " 조회기간의 숙박기간별 숙박방문자 수는 전년 동기 대비 각각";
			   					str2 += "<strong class='fw500'>1박(" + (!item.LYD1?'데이터 미존재':item.LYD1) + ")</strong>, ";
			   					str2 += "<strong class='fw500'>2박(" + (!item.LYD2?'데이터 미존재':item.LYD2) + ")</strong>, ";
			   					str2 += "<strong class='fw500'>3박(" + (!item.LYD3?'데이터 미존재':item.LYD3) + ")</strong>, ";
			   					str2 += "<strong class='fw500'>4박(" + (!item.LYD4?'데이터 미존재':item.LYD4) + ")</strong>, ";
			   					str2 += "<strong class='fw500'>5박(" + (!item.LYD5?'데이터 미존재':item.LYD5) + ")</strong>, ";
			   					str2 += "<strong class='fw500'>6박(" + (!item.LYD6?'데이터 미존재':item.LYD6) + ")</strong>, ";
			   					str2 += "<strong class='fw500'>7박 이상(" + (!item.LYD7?'데이터 미존재':item.LYD7) + ")</strong> 입니다.";
			   					// str += "<strong class='fw500'>"+ item.LYD1 + item.LYD2 + item.LYD3 + item.LYD4 + item.LYD5 + item.LYD6 + item.LYD7 + "</strong>했습니다.";
			   					
		   					}
		   					$("#tabPanel32_1").append(str2);
			   			});
					},
					error: function(status, e) {
						console.log(JSON.stringify(status)); 
						console.log(JSON.stringify(e)); 
					}
				});
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_42_Panel : function(params){
		var SIDO_NM = "";
		var SGG_NM = ""	;
		var TOU_PER = "";
		var LY_TOU_PER = "";
		var LY_TOU_PER_TXT = " 증가 "	;
		if(params.yearOverGlobal == 'Y'){
			params.qid = "LN_03_03_050";
			
		}else{
			params.qid = "LN_03_02_050";
		}
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				$("#tabPanel35").empty();
			},
			success: function(data) {
				$("#tabPanel35").empty(); 
				LY_TOU_PER = data.list[0].SRCH_CNT_CATE_RATE;
				TOU_PER = data.list[0].CATE_RATE + "%";
   				SIDO_NM = data.list[0].SIDO_NM;
   				SGG_NM = data.list[0].SGG_NM;
   				
   				if(params.SGG_CD.length==2){
   					SIDO_NM = SIDO_NM;
   				}else if(params.SGG_CD.length==5 && SGG_NM != '세종특별자치시'){
   					SIDO_NM = SIDO_NM + " " + SGG_NM; 
   				}
				
				if(!LY_TOU_PER){
					LY_TOU_PER ="데이터가 미존재" ;
					LY_TOU_PER_TXT = "</strong>합니다.";
				} else {
					if(LY_TOU_PER < 0){ 
						LY_TOU_PER_TXT = " 감소 "+ "</strong>했습니다. " ;
						//Math.abs(parseFloat(LY_TOU_PER));	
					}
	   				
					LY_TOU_PER = Math.abs(parseFloat(LY_TOU_PER)) + "%";
				}
				
				params.qid = "LN_03_01_051";
				$.ajax({
					url: localarea_beta.url,
					type: "POST",
					data: params,
					success: function(data) {
						$("#tabPanel35").empty();  
						
						var TOU_PER_RK = "";
			   			$.each(data.list, function (index, item) {
			   				if(index < 2){
			   					TOU_PER_RK += item.SIDO_NM + " " + item.SGG_NM + "(" + item.TOU_PER_RK + "%), "
			   				}else{
			   					TOU_PER_RK += item.SIDO_NM + " " + item.SGG_NM + "(" +  item.TOU_PER_RK + "%) "
			   				}
			   			});
						
						if(params.yearOverGlobal == "Y"){
							$("#tabPanel35").append(SIDO_NM+ "의 전체 목적지 검색건수 대비 숙박 목적지 검색건수 비율은 <strong class='fw500'>"+ TOU_PER +"</strong> 이며 조회기간 평균 " +
			   						"<strong class='fw500'>"+LY_TOU_PER + LY_TOU_PER_TXT + "</strong>했습니다. " +
			   						"숙박 목적지 유입 비율이 높은 지역은 <strong class='fw500'>" + TOU_PER_RK + "</strong> 순 입니다." );
						}else{
			   				$("#tabPanel35").append(SIDO_NM+ "의 전체 목적지 검색건수 대비 숙박 목적지 검색건수 비율은 <strong class='fw500'>"+ TOU_PER +"</strong> 이며 숙박 목적지 검색건수는 전년동기 대비 " +
			   						"<strong class='fw500'>"+LY_TOU_PER + LY_TOU_PER_TXT + "" +
			   						"숙박 목적지 유입 비율이 높은 지역은 <strong class='fw500'>" + TOU_PER_RK + "</strong> 순 입니다." );
						}

					},
					error: function(status, e) {
						console.log(JSON.stringify(status)); 
						console.log(JSON.stringify(e)); 
					}
				});
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		
	},	
	chart_init_01 : function(params){ 
 		params.qid = "LN_04_01_001";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId01 = 'chart_2001'
				}else {
					params.chartId01 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_2001 != 'undefined')
	            {
					localarea_beta.dataSetRe_2001 = data;
					chartRegParam[params.chartId01] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_2001(data, '', params.chartId01); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},  
//	chart_init_02 : function(params){
//		params.qid = "LN_04_01_002";
//		params.dnname = "관광활동 유형";
//		$.ajax({
//			url: localarea_beta.url,
//			type: "POST",
//			data: params,
//			success: function(data) {
//				if (params.chartId == null ) {
//				params.chartId02 = 'chart_2002'
//			}else {
//				params.chartId02 = params.chartId
//			}
//				if(typeof areaDataChart_beta.callBackChart_2002 != 'undefined')
//	            {
//					areaDataChart_beta.callBackChart_2002(data, '', params.chartId02); //차트 콜백함수를 불러준다.
//	            }
//			},
//			error: function(status, e) {
//				console.log(JSON.stringify(status)); 
//				console.log(JSON.stringify(e)); 
//			}
//		});
//	},
	chart_init_03 : function(params){
		params.qid = "LN_04_01_003";
		params.dnname = "관광진단 지표 현황 도표";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId2 == null ) {
					params.chartId03 = 'cntAge3'
				}else {
					params.chartId03 = params.chartId2
				}
				$("#" + params.chartId03).empty();
				if(params.chartId03 === 'cntAge3'){
					$('#cntAge3_comment').html('※ 전년동기 대비:' + params.P_BASE_YM1+" ~ "+params.P_BASE_YM2);
				} else {
					$('#cntAge3_comment').html('※ 전년동기 대비')
				}
				
				//20241017 - 이미지 변경으로 인한 이미지 수정 - 상승률, 하락률에 따른 화살표 변화 없음
			$.each(data.list, function (index, item) {
				var aaa = "ft-oran";
				var bbb = "";			
				var outtown ="<p class='ft-gray fw400'>(외지인 기준)</p>";
				var alltown ="<p class='ft-gray fw400'>(내국인 기준)</p>";
				if(item.TURSM_DNS_DIV_VAL === null) { 
					//$("#" + params.chartId03).append("<li><div class='text'><span class='title'>"+ item.TURSM_DNS_DIV_NM +"</span><span class='"+aaa+"'>"+ 0.0 +" %</span></div><div class='img-wrap'>"+bbb+"</div></li>");
					$("#" + params.chartId03).append("<li><div class='text'><span class='title'>"+ item.TURSM_DNS_DIV_NM +"</span><span class='"+aaa+"'>"+ "데이터 미존재" +"</span></div><div class='img-wrap'>"+bbb+"</div></li>");
				}else {
					if(item.TURSM_DNS_DIV_VAL=== 0){  
	                	aaa ="ft-gray";  
	                	bbb = "<img src='/images/portal/icon/icon_count_middle.svg' alt='변화 없음'>"; 
	                }else if(item.TURSM_DNS_DIV_VAL>0){
	                	aaa ="ft-oran";  
	                	/*bbb = "<img src='/images/portal/main/chart-up3.png' alt='조금 상승'>"; */
	                	bbb = "<img src='/images/portal/icon/icon_count_up.svg' alt='조금 상승'>";
	                }else if(item.TURSM_DNS_DIV_VAL>10){
	                	aaa ="ft-oran";  
	                	/*bbb = "<img src='/images/portal/main/chart-up2.png' alt='상승'>";  */
	                	bbb = "<img src='/images/portal/icon/icon_count_up.svg' alt='상승'>";
	                }else if(item.TURSM_DNS_DIV_VAL>20){
	                	aaa ="ft-oran";  
	                	/*bbb = "<img src='/images/portal/main/chart-up1.png' alt='매우 상승'>";*/  
	                	bbb = "<img src='/images/portal/icon/icon_count_up.svg' alt='매우 상승'>";  
	                }else if(item.TURSM_DNS_DIV_VAL<0){
	                	aaa ="ft-blue";  
	                	/*bbb = "<img src='/images/portal/main/chart-down3.png' alt='조금 하락'>"; */
	                	bbb = "<img src='/images/portal/icon/icon_count_down.svg' alt='조금 하락'>";
	                }else if(item.TURSM_DNS_DIV_VAL<-10){
	                	aaa ="ft-blue";  
	                	/*bbb = "<img src='/images/portal/main/chart-down2.png' alt='하락'>";  */
	                	bbb = "<img src='/images/portal/icon/icon_count_down.svg' alt='하락'>";
	                }else if(item.TURSM_DNS_DIV_VAL<-20){
	                	aaa ="ft-blue";  
	                	/*bbb = "<img src='/images/portal/main/chart-down1.png' alt='매우 하락'>";*/
	                	bbb = "<img src='/images/portal/icon/icon_count_down.svg' alt='매우 하락'>";
	                }
				 if(item.SEQ == 1 || item.SEQ == 2 || item.SEQ == 3){  
	                $("#" + params.chartId03).append("<li><div class='text'><p class='title'>"+ item.TURSM_DNS_DIV_NM +outtown+"</p><span class='"+aaa+"'>"+ Math.abs(item.TURSM_DNS_DIV_VAL).toFixed(1) +" %</span></div><div class='img-wrap'>"+bbb+"</div></li>");
				 }else{
				     $("#" + params.chartId03).append("<li><div class='text'><p class='title'>"+ item.TURSM_DNS_DIV_NM +alltown+"</p><span class='"+aaa+"'>"+ Math.abs(item.TURSM_DNS_DIV_VAL).toFixed(1) +" %</span></div><div class='img-wrap'>"+bbb+"</div></li>");
				 }
	                
				}
				    				
		       
		  	  });  
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_06 : function(params){
		params.qid = "LN_04_01_006";
 		params.dnname = "관광소비_내국인";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId06 = 'chart_2006'
				}else {
					params.chartId06 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_2006 != 'undefined')
	            {
					chartRegParam[params.chartId06] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_2006(data, '',params.chartId06); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	
	chart_init_06_001 : function(params){
		params.qid = "LN_04_01_006_01";
 		params.dnname = "관광소비_현지인";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId2 == null ) {
					params.chartId06 = 'chart_2006_01'
				}else {
					params.chartId06 = params.chartId2
				}
				if(typeof areaDataChart_beta.callBackChart_2006_01 != 'undefined')
	            {
					chartRegParam[params.chartId06] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_2006_01(data, '',params.chartId06); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	
	chart_init_06_002 : function(params){
		params.qid = "LN_04_01_006_02";
 		params.dnname = "관광소비_외지인";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId3 == null ) {
					params.chartId06 = 'chart_2006_02'
				}else {
					params.chartId06 = params.chartId3
				}
				if(typeof areaDataChart_beta.callBackChart_2006_02 != 'undefined')
	            {
					chartRegParam[params.chartId06] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_2006_02(data, '',params.chartId06); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	
	
	
	chart_init_06_1 : function(params){
		params.qid = "LN_04_01_006_001";
		params.dnname = "관광소비";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId2 == null ) {
					params.chartId061 = 'chart_2006_1'
				}else {
					params.chartId061 = params.chartId2
				}
				if(typeof areaDataChart_beta.callBackChart_2006_1 != 'undefined')
	            {
					chartRegParam[params.chartId061] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_2006_1(data, '',params.chartId061); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_08 : function(params){ 
		params.qid = "LN_04_01_008";
		params.dnname = "방문자 거주지 분포";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) { 
				if (params.chartId == null ) {
					params.chartId08 = 'chart_12022'
				}else {
					params.chartId08 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_12022 != 'undefined')
	            {
					chartRegParam[params.chartId08] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_12022(data, '', params.chartId08); //차트 콜백함수를 불러준다.
	            }  
				if(params.chartId == null){
					params.chartId08
				}
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}   
		});
	},
	chart_init_08_2 : function(params){ 
		params.qid = "LN_04_01_008";
		params.dnname = "방문자 거주지 분포";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) { 
				if (params.chartId == null ) {
					params.chartId09 = 'chart_12022_2'
				}else {
					params.chartId09 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_12022_2 != 'undefined')
	            {
					chartRegParam[params.chartId09] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_12022_2(data, '', params.chartId09); //차트 콜백함수를 불러준다.
	            }  
				if(params.chartId == null){
					params.chartId09
				}
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}   
		});
	},
	
	
	chart_init_10 : function(params){
		params.qid = "LN_04_01_010";
		params.dnname = "유입 유출";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId10 = 'chart_2010'
				}else {
					params.chartId10 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_2010 != 'undefined')
	            {
					chartRegParam[params.chartId10] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_2010(data, '', params.chartId10); //차트 콜백함수를 불러준다.
	            }
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_19_1 : function(params){
		params.qid = "LN_04_01_019_1";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.tsnsList == null){
					rmLoading('tsnsList');
				}else {
				   rmLoading(params.tsnsList)	
				}
				if (params.chartId == null ) {
					params.chartId19 = 'snsList'
				}else {
					params.chartId19 = params.chartId
				}  
				$("#" + params.chartId19).empty(); 
				if(data.list.length == 0)$("#" + params.chartId19).append("<tr><td colspan='5'>출력할 데이터가 없습니다.</td></tr>");   
    			$.each(data.list, function (index, item) {   
    				$("#" + params.chartId19).append("<tr><td>"+(index+1)+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_SCLS1+"\">"+item.KTO_SCLS1+"</td><td class=\"ellipsis keyword division-border-right\"  title=\""+item.KWRD1+"\">"+item.KWRD1+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_SCLS2+"\">"+item.KTO_SCLS2+"</td><td class=\"ellipsis keyword\" title=\""+item.KWRD2+"\">"+item.KWRD2+"</td></tr>");    	 
                      
    			});   
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_20 : function(params){
		if(params.yearOverGlobal == 'Y'){
			params.qid = "LN_03_02_019";
		}else{
			params.qid = "LN_03_01_019";
		}
		params.dnname = "AI 관광 분석_방문자";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				if (params.chartId == null ) {
					$("#tabPanel1").empty();
				}else {
					$("#"+params.chartId).empty();
				}
			},
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId20 = 'tabPanel1'
				}else {
					params.chartId20 = params.chartId
				}
				if (params.goPage2 == null) {
					params.goPage2 = 'goPage2'
				}else {
					params.goPage2 = params.goPage2
				}
				$("#" + params.chartId20).empty(); 
				$.each(data.list, function (index, item) { 
//   				$("#" + params.chartId20).append("<a href=\"#\" title=\""+item.AGEG_DIV_NM+" "+item.GEN_NM+" 방문자 수 증가율이 "+item.GROW_RATE_TOU_NUM+" %로 모든 성/연령 가운데 가장 많이 증가하였습니다.\" onclick=\"javascript:"+ params.goPage2 +"('tab1');return false;\"><span class=\"li-categori\">방문자</span>"+item.AGEG_DIV_NM+" "+item.GEN_NM+" 방문자 수 증가율이 "+item.GROW_RATE_TOU_NUM+"%로 모든 성/연령 가운데 가장 많이 증가하였습니다."); 
    		
					if(params.SGG_CD.length > 2){
	   					if(params.yearOverGlobal == 'Y'){
	   					  $("#" + params.chartId20).append("<a href=\"#\" onclick=\"javascript:"+ params.goPage2 +"('tab2')\">"+item.SIDO_NM+"의 방문자수(외지인)는 조회기간 평균 <strong class='fw500'> "+Math.abs(item.SIDO_RATE)+"%  "+item.SIDO_RATE_NM+"</strong> " +$('#sggNm').val()+"의 방문자수(외지인) 평균 증감률은 <strong class='fw500'>"+Math.abs(item.SGG_RATE)+"%  "+item.SGG_RATE_NM+"</strong>");
	   				 	}else{
							if( (typeof(item.SIDO_RATE)!=='number' && typeof(item.SGG_RATE)!=='number') 
								&& (!Boolean(item.SIDO_RATE) && !Boolean(item.SGG_RATE)) ){
								$("#" + params.chartId20).append("<a href=\"#\" onclick=\"javascript:"+ params.goPage2 +"('tab2')\">"
								+item.SIDO_NM+"의 방문자수(외지인)는 전년 동기 대비<strong class='fw500'> 데이터 미존재하고</strong> " 
								+$('#sggNm').val()+"의 방문자수(외지인) 는 <strong class='fw500'>전년 동기 대비 데이터 미존재합니다."+"</strong>" ); 
							} else {		
	   					  		$("#" + params.chartId20).append("<a href=\"#\" onclick=\"javascript:"+ params.goPage2 +"('tab2')\">"+item.SIDO_NM+"의 방문자수(외지인)는 전년 동기 대비<strong class='fw500'> "+Math.abs(item.SIDO_RATE)+"%  "+item.SIDO_RATE_NM+"</strong> " +$('#sggNm').val()+"의 방문자수(외지인) 는 <strong class='fw500'>전년 동기 대비 "+Math.abs(item.SGG_RATE)+"%  "+item.SGG_RATE_NM+"</strong>" ); 
	   					  	}
	   				 	}
   				 	}else{
   				 		if(item.SIDO_RATE > 0){
   				 			rateTxt = "증가 했습니다";
   				 		}else{
   				 			rateTxt = "감소 했습니다";
   				 		} 	
   				 		if(params.yearOverGlobal == 'Y'){
   				 			$("#" + params.chartId20).append("<a href=\"#\" onclick=\"javascript:"+ params.goPage2 +"('tab2')\">"+item.SIDO_NM+"의 방문자수(외지인)는 조회기간 평균 <strong class='fw500'>"+Math.abs(item.SIDO_RATE)+"% " + rateTxt + "</strong>");
   				 		}else{
							if( typeof(item.SIDO_RATE)!=='number' && !Boolean(item.SIDO_RATE) ){
								$("#" + params.chartId20).append("<a href=\"#\" onclick=\"javascript:"+ params.goPage2 +"('tab2')\">"+item.SIDO_NM+"의 방문자수(외지인)는 전년 동기 대비 <strong class='fw500'>데이터 미존재 합니다.</strong>");   		
							} else {
   				 				$("#" + params.chartId20).append("<a href=\"#\" onclick=\"javascript:"+ params.goPage2 +"('tab2')\">"+item.SIDO_NM+"의 방문자수(외지인)는 전년 동기 대비 <strong class='fw500'>"+Math.abs(item.SIDO_RATE)+"% " + rateTxt + "</strong>");
   				 			}				
   				 		}
   				 	} 
				});
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_21 : function(params){
		
		if(params.yearOverGlobal == 'Y'){
			params.qid = "LN_03_02_033";
		}else{
			params.qid = "LN_03_01_033";
		}
		params.dnname = "AI 관광 분석_숙박_체류시간";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				if (params.chartId2 == null ) {
					$("#tabPanel2").empty();
				}else {
					$("#"+params.chartId2).empty();
				}
			},
			success: function(data) {
				if (params.chartId2 == null ) {
					params.chartId21 = 'tabPanel2'
				}else {
					params.chartId21 = params.chartId2
				}
				if (params.goPage2 == null) {
					params.goPage2 = 'goPage2'
				}else {
					params.goPage2 = params.goPage2
				}
				$("#" + params.chartId21).empty(); 
				
				var SIDO_NM = "";
			    var DPTR_REGN_DTL_NM = "";
	   			$.each(data.list, function (index, item) { 
	   				var str_COMP_LODG_TOU_RAT = "";
	   				var str_COMP_STAY_TM = item.COMP_STAY_TM;
	   				var strLodgMark = "";
	   				var strStayMark = "";
	   				
	   				if( (typeof(item.COMP_LODG_TOU_RAT)!=='number' && typeof(item.COMP_STAY_TM)!=='number') 
	   					&& (!Boolean(item.COMP_LODG_TOU_RAT) && !Boolean(item.COMP_STAY_TM)) ){
						   strLodgMark = "<strong class='fw500'>데이터 미존재하며</strong>";
						   strStayMark = "<strong class='fw500'>데이터 미존재합니다.</strong>";
					} else {
						if (item.COMP_LODG_TOU_RAT < 0) {
	   						strLodgMark = "<strong class='fw500'>"+Math.abs(item.COMP_LODG_TOU_RAT)+"% 하락 하였으며</strong>";
		   				} else if (item.COMP_LODG_TOU_RAT > 0) {
		   					strLodgMark = "<strong class='fw500'>"+Math.abs(item.COMP_LODG_TOU_RAT)+"% 상승 하였으며</strong>";
		   				} else {
		   					strLodgMark = "<strong class='fw500'>동일하며</strong>";
		   				}
		   				
		   				if (item.COMP_STAY_TM < 0) {
		   					strStayMark = "<strong class='fw500'>"+Math.abs(item.COMP_STAY_TM)+"% 하락 하였습니다.</strong>";
		   				} else if (item.COMP_STAY_TM > 0) {
		   					strStayMark = "<strong class='fw500'>"+Math.abs(item.COMP_STAY_TM)+"% 상승 하였습니다.</strong>";
		   				} else {
		   					strStayMark = "<strong class='fw500'>동일합니다.</strong>";
		   				}
					}
					
					if(params.yearOverGlobal == 'Y'){
	   					$("#" + params.chartId21).append("<a href=\"#\" title=\"\" onclick=\"javascript:"+ params.goPage2 +"('tab3');return false;\">"+item.SGG_NM +"의  평균 숙박방문자 수는 "+strLodgMark+" 체류시간은 "+strStayMark+"");
	   				}else{
	   					$("#" + params.chartId21).append("<a href=\"#\" title=\"\" onclick=\"javascript:"+ params.goPage2 +"('tab3');return false;\">"+item.SGG_NM +"의  전년 동기 대비 숙박방문자 수는 "+strLodgMark+" 체류시간은 "+strStayMark+"");
	   				}
	   				
        		});
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_22 : function(params){
		if(params.yearOverGlobal == 'Y'){
	 		params.qid = "LN_03_02_058";
		}else{
	 		params.qid = "LN_03_01_058";
		}
		params.dnname = "AI 관광 분석_관광소비";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				if (params.chartId3 == null ) {
					$("#tabPanel3").empty();
				}else {
					$("#"+params.chartId3).empty();
				}
			},
			success: function(data) {
			
			if (params.chartId3 == null ) {
				params.chartId22 = 'tabPanel3'
			}else {
				params.chartId22 = params.chartId3
			}
			if (params.goPage2 == null) {
				params.goPage2 = 'goPage2'
			}else {
				params.goPage2 = params.goPage2
			}
			$("#" + params.chartId22).empty();
			
			if(isNull(data.list) || data.list.length == 0) {
				
			} else {
   				var yearCardAmt = data.list[0].YEAR_CARD_AMT.toLocaleString();
				var yearPer = data.list[0].YEAR_CARD_PER;
				var sppyYearPer = data.list[0].SPPY_YEAR_PER
				var totlSppyYearPer = data.list[0].TOTL_SPPY_YEAR_PER
							
					
				var SIDO_NM = "";
				
				if(data.list[0].SIDO_NM == data.list[0].SGG_NM){
					SIDO_NM = data.list[0].SIDO_NM
				}else{
					SIDO_NM = data.list[0].SIDO_NM + " " + data.list[0].SGG_NM 
				}
				
				if( (typeof(sppyYearPer)!=='number' && typeof(totlSppyYearPer)!=='number') 
					&& (!Boolean(sppyYearPer) && !Boolean(totlSppyYearPer)) ){
					if(params.SGG_CD.length > 2){
						$("#" + params.chartId22).append("<a href=\"#\" title=\""+data.list[0].SGG_NM + "\" onclick=\"javascript:"+ params.goPage2 +"('tab4');return false;\">"
							+data.list[0].SIDO_NM+" "+data.list[0].SGG_NM+"의 관광 소비 합계는 전년 동기 대비 <strong class='fw500'>데이터 미존재</strong>하며, " +
								"전국 관광 소비 합계는 <strong class='fw500'>데이터 미존재</strong>합니다.");	
					} else {
						$("#" + params.chartId22).append("<a href=\"#\" title=\""+data.list[0].SIDO_NM + "\" onclick=\"javascript:"+ params.goPage2 +"('tab4');return false;\">조회기간 "
							+data.list[0].SIDO_NM+"의 관광 소비 합계는 전년 동기 대비 <strong class='fw500'>데이터 미존재</strong>하며, " +
								"전국 관광 소비 합계는 <strong class='fw500'>데이터 미존재</strong>합니다.");		
					}
				} else {
				
					var divTxt1 = "증가"
					var divTxt2 = "증가"
						
					if(sppyYearPer<0){
						divTxt1 = "감소"
					}
					
					if(totlSppyYearPer<0){
						divTxt2 = "감소"
					}
	//   				$("#" + params.chartId22).append("<a href=\"#\" title=\"전년 동기 대비 "+item.KTO_TOB_MCLS_NM+" 소비 비율이 "+item.SIDO_RATE+"%로 모든 업종 가운데 가장 많이 증가하였습니다.\" onclick=\"javascript:"+ params.goPage2 +"('tab3');return false;\"><span class=\"li-categori\">관광소비</span>전년 동기 대비 "+item.KTO_TOB_MCLS_NM+" 소비 비율이 "+item.SIDO_RATE+"%로 모든 업종 가운데 가장 많이 증가하였습니다."); 
	   				if(params.SGG_CD.length > 2){
	   					if(params.yearOverGlobal == "Y"){
							$("#" + params.chartId22).append("<a href=\"#\" title=\""+data.list[0].SGG_NM + "\" onclick=\"javascript:"+ params.goPage2 +"('tab4');return false;\">"+data.list[0].SIDO_NM+" "+data.list[0].SGG_NM+"의 관광 소비 합계는 조회 기간 평균 <strong class='fw500'>" + Math.abs(sppyYearPer)+ "% "+ divTxt1+ "</strong>했으며, " +
									"전국 관광 소비 합계는 <strong class='fw500'>" +Math.abs(totlSppyYearPer)+ "% " +divTxt2 + "</strong>했습니다.");	 
						}else{
							$("#" + params.chartId22).append("<a href=\"#\" title=\""+data.list[0].SGG_NM + "\" onclick=\"javascript:"+ params.goPage2 +"('tab4');return false;\">"+data.list[0].SIDO_NM+" "+data.list[0].SGG_NM+"의 관광 소비 합계는 전년 동기 대비 <strong class='fw500'>" + Math.abs(sppyYearPer)+ "% "+ divTxt1+ "</strong>했으며, " +
									"전국 관광 소비 합계는 <strong class='fw500'>" + Math.abs(totlSppyYearPer)+ "% " +divTxt2 + "</strong>했습니다.");		
						}
						
	//   					if(item.SIDO_NM == '세종특별자치시'){
	//   						$("#" + params.chartId22).append("<a href=\"#\" title=\""+item.SGG_NM + "\" onclick=\"javascript:"+ params.goPage2 +"('tab3');return false;\"><span class=\"li-categori\">관광 소비</span>"+"조회 기간 "+item.SIDO_NM+"의 관광 소비 합계는 전년 동기 대비 <strong class='fw500'>"+item.SIDO_RATE+"%</strong> "+item.SIDO_RATE_NM.replace('증가하였고', '증가하였습니다.'));	
	//   					} else {
	//   						if (Math.abs(item.SGG_RATE) == 0){
	//   							$("#" + params.chartId22).append("<a href=\"#\" title=\""+item.SGG_NM + "\" onclick=\"javascript:"+ params.goPage2 +"('tab3');return false;\"><span class=\"li-categori\">관광 소비</span>"+"조회 기간 "+item.SIDO_NM+"의 관광 소비 합계는 전년 동기 대비 <strong class='fw500'>"+item.SIDO_RATE+"% "+item.SIDO_RATE_NM+"</strong> " +item.SGG_NM+"의 관광 소비 합계는 <strong class='fw500'>전년과 동일 합니다.</strong>"  );
	//   						} else {
	//   							$("#" + params.chartId22).append("<a href=\"#\" title=\""+item.SGG_NM + "\" onclick=\"javascript:"+ params.goPage2 +"('tab3');return false;\"><span class=\"li-categori\">관광 소비</span>"+"조회 기간 "+item.SIDO_NM+"의 관광 소비 합계는 전년 동기 대비 <strong class='fw500'>"+Math.abs(item.SIDO_RATE)+"% "+item.SIDO_RATE_NM+"</strong> " +item.SGG_NM+"의 관광 소비 합계는 <strong class='fw500'>전년 동기 대비 "+Math.abs(item.SGG_RATE)+"%  "+item.SGG_RATE_NM+".</strong>"  );	
	//   						}
	//   							   						
	//   					}
	   				}else{
	   					if(params.yearOverGlobal == "Y"){ 
							$("#" + params.chartId22).append("<a href=\"#\" title=\""+data.list[0].SIDO_NM + "\" onclick=\"javascript:"+ params.goPage2 +"('tab4');return false;\">조회기간 "+data.list[0].SIDO_NM+"의 관광 소비 합계는 조회 기간 평균 <strong class='fw500'>" + Math.abs(sppyYearPer)+ "% "+ divTxt1+ "</strong>했으며, " +
									"전국 관광 소비 합계는 <strong class='fw500'>" +Math.abs(totlSppyYearPer)+ "% " +divTxt2 + "</strong>했습니다.");		
						}else{ 
							$("#" + params.chartId22).append("<a href=\"#\" title=\""+data.list[0].SIDO_NM + "\" onclick=\"javascript:"+ params.goPage2 +"('tab4');return false;\">조회기간 "+data.list[0].SIDO_NM+"의 관광 소비 합계는 전년 동기 대비 <strong class='fw500'>" + Math.abs(sppyYearPer)+ "% "+ divTxt1+ "</strong>했으며, " +
									"전국 관광 소비 합계는 <strong class='fw500'>" + Math.abs(totlSppyYearPer)+ "% " +divTxt2 + "</strong>했습니다.");		
								
						}
	   				}
   				
   				}
   				
			}
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_23 : function(params){
		params.qid = "LN_04_01_010";
		params.dnname = "AI 관광 분석_연관지역";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				if (params.chartId4 == null ) {
					$("#tabPanel4").empty();
				}else {
					$("#"+params.chartId4).empty();
				}
			},
			success: function(data) {
			
			if (params.chartId4 == null ) {
				params.chartId23 = 'tabPanel4'
			}else {
				params.chartId23 = params.chartId4
			}
			if (params.goPage2 == null) {
				params.goPage2 = 'goPage2'
			}else {
				params.goPage2 = params.goPage2
			}
			$("#" + params.chartId23).empty(); 
				var SIDO_NM = "";
				 var DSTR_REGN_DTL_NM = "";
				 var DPTR_REGN_DTL_NM = "";
	   			$.each(data.list, function (index, item) {   
	   				if(index <3){
		   				if(index < 2){
		   					DPTR_REGN_DTL_NM += item.FROM_NM +", ";   
		   				}else{
		   				    DPTR_REGN_DTL_NM += item.FROM_NM;  
		   				}
	   				}
	   				
	   				
	   				if(params.SGG_CD.length == 2){
	   					if(index > 15 && index < 19){
			   				if(index < 18){
			   					DSTR_REGN_DTL_NM += item.TO_NM + " , ";   
			   					//DSTR_REGN_DTL_CD += item.TAR_SGG_CD+", ";
			   				}else{
			   					DSTR_REGN_DTL_NM += item.TO_NM ;   
			   					//DSTR_REGN_DTL_CD += item.TAR_SGG_CD;
			   				}
		   				}
	   				}
	   			    else if(params.SGG_CD.length == 5){
	   			    	if(index > 19 && index < 23){
			   				if(index < 22){
			   					DSTR_REGN_DTL_NM += item.TO_NM + " , ";   
			   					//DSTR_REGN_DTL_CD += item.TAR_SGG_CD+", ";
			   				}else{
			   					DSTR_REGN_DTL_NM += item.TO_NM ;   
			   					//DSTR_REGN_DTL_CD += item.TAR_SGG_CD;
			   				}
		   				}
	   				}
			     });

	   			if ($("#sggIntgYn").val() == "Y") {
	   				$("#" + params.chartId23).append("<a href=\"javascript:void(0);\" title=\"\" \">통합시군구는 해당 데이터를 제공하지 않습니다.");
	   			} else {
	   				$("#" + params.chartId23).html("<a href=\"#\" onclick=\"javascript:"+ params.goPage2 +"('tab7')\">주 유입 지역은  <strong class='fw500'> " + DPTR_REGN_DTL_NM+ "</strong> / 주 유출 지역은  <strong class='fw500'>" +DSTR_REGN_DTL_NM+"</strong> 입니다.")	
	   			}
				//$("#" + params.chartId23).html("<a href=\"#\" onclick=\"javascript:"+ params.goPage2 +"('tab7')\">주 유입 지역은  <strong class='fw500'> " + DPTR_REGN_DTL_NM+ "</strong> / 주 유출 지역은  <strong class='fw500'>" +DSTR_REGN_DTL_NM+"</strong> 입니다.")
			
			},		
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_24 : function(params){
		params.qid = "LN_03_01_030";
		params.dnname = "AI 관광 분석_유사지역";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				if (params.chartId5 == null ) {
					$("#tabPanel5").empty();
				}else {
					$("#"+params.chartId5).empty();
				}
			},
			success: function(data) {
			if (params.chartId5 == null ) {
				params.chartId24 = 'tabPanel5'
			}else {
				params.chartId24 = params.chartId5
			}
			if (params.goPage2 == null) {
				params.goPage2 = 'goPage2'
			}else {
				params.goPage2 = params.goPage2
			}
			$("#" + params.chartId24).empty(); 
				var SIDO_NM = "";
			    var DPTR_REGN_DTL_NM = "";
	   			$.each(data.list, function (index, item) {   
	   				SIDO_NM = item.SIDO_NM ;
	   				 if(index <2){
	   					DPTR_REGN_DTL_NM +=  item.SGG_NM +", ";   
	   				 }else{
	   					DPTR_REGN_DTL_NM +=  item.SGG_NM ;  
	   				 }	   				
	      		 });
	   			if ($("#sggIntgYn").val() == "Y") {
	   				$("#" + params.chartId24).append("<a href=\"javascript:void(0);\" title=\"\" \">통합시군구는 해당 데이터를 제공하지 않습니다.");
	   			} else {
   					$("#" + params.chartId24).append("<a href=\"#\" title=\"\" onclick=\"javascript:"+ params.goPage2 +"('tab8');return false;\">조회기간의 관광진단 지표가  "+params.SGG_NM+"와(과) 유사한 지역은  <strong class='fw500'>"+DPTR_REGN_DTL_NM+"</strong> 입니다.");	
	   			}	  
	   			
	   			
	   			 			

			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_36 : function(params){
		params.qid = "LN_03_01_036";
		params.dnname = "인기관광지_현지인";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.tpopular == null){
					rmLoading('tpopular');
				}else {
				   rmLoading(params.tpopular)	
				}
				if (params.chartId == null ) {
					params.chartId36 = 'popular1'
				}else {
					params.chartId36 = params.chartId
				}
				$("#" + params.chartId36).empty(); 
				if(data.list.length == 0)$("#" + params.chartId36).append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");  
				var ITS_BRO_ID = "";
	   			$.each(data.list, function (index, item) {   
	   				if(index == 0) ITS_BRO_ID = item.ITS_BRO_ID;
	   				$("#" + params.chartId36).append("<tr><td>"+(index+1)+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.ADDR_ROAD_NM+"\">"+item.KTO_CATE_NAME_B+"</td></tr>");
	      		 }); 
	   			params.ITS_BRO_ID = ITS_BRO_ID;
	   			//localarea_beta.chart_init_42(params);
	   	   		//paramAll.push(deepCopy(params))
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_37 : function(params){
		params.qid = "LN_03_01_037";
		params.dnname = "인기관광지_외지인";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId2 == null ) {
					params.chartId37 = 'popular2'
				}else {
					params.chartId37 = params.chartId2
				}
				$("#" + params.chartId37).empty(); 
				if(data.list.length == 0)$("#" + params.chartId37).append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");   
	   			$.each(data.list, function (index, item) {   
	   				$("#" + params.chartId37).append("<tr><td>"+(index+1)+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_NAME_B+"\">"+item.KTO_CATE_NAME_B+"</td></tr>");
	      		 }); 
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_38 : function(params){
		params.qid = "LN_03_01_038";
		params.dnname = "인기관광지_전체";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId3 == null ) {
					params.chartId38 = 'popular3'
				}else {
					params.chartId38 = params.chartId3
				}
				$("#" + params.chartId38).empty();  
				if(data.list.length == 0)$("#" + params.chartId38).append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");   
	   			$.each(data.list, function (index, item) {    
	   				$("#" + params.chartId38).append("<tr><td>"+(index+1)+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_NAME_B+"\">"+item.KTO_CATE_NAME_B+"</td></tr>");
	      		 }); 
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	
	chart_init_36_1 : function(params){
		params.qid = "LN_03_01_036";
		params.dnname = "인기관광지_현지인";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.tpopular == null){
					rmLoading('tpopular_1');
				}else {
				   rmLoading(params.tpopular)	
				}
				if (params.chartId == null ) {
					params.chartId36 = 'popular1_1'
				}else {
					params.chartId36 = params.chartId
				}
				$("#" + params.chartId36).empty(); 
				if(data.list.length == 0)$("#" + params.chartId36).append("<tr><td colspan='5'>출력할 데이터가 없습니다.</td></tr>");  
				var ITS_BRO_ID = "";
	   			$.each(data.list, function (index, item) {   
	   				if(index == 0) ITS_BRO_ID = item.ITS_BRO_ID;
	   				$("#" + params.chartId36).append("<tr><td>"+(index+1)+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_NAME_B+"</td></tr>");
	      		 }); 
	   			params.ITS_BRO_ID = ITS_BRO_ID;
	   			//localarea_beta.chart_init_42(params);
	   	   		paramAll.push(deepCopy(params))
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_37_1 : function(params){
		params.qid = "LN_03_01_037";
		params.dnname = "인기관광지_외지인";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId2 == null ) {
					params.chartId37 = 'popular2_1'
				}else {
					params.chartId37 = params.chartId2
				}
				$("#" + params.chartId37).empty(); 
				if(data.list.length == 0)$("#" + params.chartId37).append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");   
	   			$.each(data.list, function (index, item) {   
	   				$("#" + params.chartId37).append("<tr><td>"+(index+1)+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_NAME_B+"\">"+item.KTO_CATE_NAME_B+"</td></tr>");
	      		 }); 
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_38_1 : function(params){
		params.qid = "LN_03_01_038";
		params.dnname = "인기관광지_전체";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId3 == null ) {
					params.chartId38 = 'popular3_1'
				}else {
					params.chartId38 = params.chartId3
				}
				$("#" + params.chartId38).empty();  
				if(data.list.length == 0)$("#" + params.chartId38).append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");   
	   			$.each(data.list, function (index, item) {    
	   				$("#" + params.chartId38).append("<tr><td>"+(index+1)+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_NAME_B+"\">"+item.KTO_CATE_NAME_B+"</td></tr>");
	      		 }); 
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_39 : function(params){
		params.qid = "LN_03_01_039";
		params.dnname = "지역맛집_현지인";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.tareafood == null){
					rmLoading('tareafood');
				}else {
				   rmLoading(params.tareafood)	
				}
				if (params.chartId == null ) {
					params.chartId39 = 'areafood1'
				}else {
					params.chartId39 = params.chartId
				} 
				$("#" + params.chartId39).empty();  
				if(data.list.length == 0)$("#" + params.chartId39).append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");
	   			$.each(data.list, function (index, item) {     
	   				$("#" + params.chartId39).append("<tr><td class=\"ellipsis keyword\" title=\""+item.RK+"\">"+item.RK+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_NAME_C+"\">"+item.KTO_CATE_NAME_C+"</td></tr>");
	      		 }); 
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_60_1Panel : function(params){
		params.qid = "LN_03_01_037_02";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				$("#tabPanel61").empty(); 
			},
			success: function(data) {
				$("#tabPanel61").empty();
				var str = '';
				if(params.yearOverGlobal == 'Y'){
					$("#tabPanel61").hide();
//					str += "외지인 기준 조회기간 평균 가장 변동률이 높은 인기관광지는 [";
//					for(var i=0; i<3; i++) {
//						var its_bro_nm = data.list[i].ITS_BRO_NM;
//						if(i == 0) {
//							str += its_bro_nm;
//						} else {
//							str += ", " + its_bro_nm;
//						}
//					}
//					str += "] 이며,  평균 증감률은 [";
//					for(var i=0; i<3; i++) {
//						var srch_per = data.list[i].GROW_RATE_TOU_NUM;
//						var srch_per_nm = "";
//						if(srch_per >= 0) {
//							srch_per_nm = "증가";
//						}else {
//							srch_per_nm = "감소"; 
//						}	
//						
//						if(i == 0) {
//							str += Math.abs(srch_per);
//						}else {
//							str += ", " + Math.abs(srch_per);
//						}
//						str += "%p" + srch_per_nm;
//					}
//					str += "]하였습니다.";
//					$("#tabPanel61").append(str);	
				}else{
					$("#tabPanel61").show();
					if( data.list.length === 0){
						str += "외지인 기준 전년 동기 대비 가장 변동률이 높은 인기관광지의 데이터가 미존재합니다.";
					} else {
						
						let listInArray = new Array(3);
					
						str += "외지인 기준 전년 동기 대비 가장 변동률이 높은 인기관광지는 [";
						for(var i=0; i<3; i++) {
							/*var its_bro_nm = data.list[i].ITS_BRO_NM;
							if(i == 0) {
								str += its_bro_nm;
							} else {
								str += ", " + its_bro_nm;
							}*/
							
							if( typeof(data.list[i].TOU_NUM_RATE)!=='number' && !Boolean(data.list[i].TOU_NUM_RATE) ){
								listInArray[i] = "데이터 미존재";
							} else {
								listInArray[i] = data.list[i].ITS_BRO_NM;
							}						
						}
						
						let resultArray = listInArray.reduce( (ac, v) => ac.includes(v) ? ac : [...ac, v], []); // 중복 데이터 제거;
						if( resultArray.length === 1 && resultArray.toString() === '데이터 미존재' ){
							 str += resultArray.toString();
						} else {
							 str += listInArray.join(', ');
						}
						
						str += "] 입니다.";
	//					str += "] 이며, 각각 전년 동기 대비 [";
	//					for(var i=0; i<3; i++) {
	//						var srch_per = data.list[i].GROW_RATE_TOU_NUM;
	//						var srch_per_nm = "";
	//						if(srch_per >= 0) {
	//							srch_per_nm = "증가";
	//						}else {
	//							srch_per_nm = "감소"; 
	//						}	
	//						
	//						if(i == 0) {
	//							str += Math.abs(srch_per);
	//						}else {
	//							str += ", " + Math.abs(srch_per);
	//						}
	//						str += "%p" + srch_per_nm;
	//					}
	//					str += "]하였습니다.";

					}
					$("#tabPanel61").append(str);	   					
				}
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_60_2Panel : function(params){
		params.qid = "LN_03_01_040_2";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				$("#tabPanel62").empty(); 
			},
			success: function(data) {
				$("#tabPanel62").empty();
				var str = '';
				str += "내국인 관심 관광지 비율은 [";
				for(var i=0; i<3; i++) {
					var dptr_regn_nm = data.list[i].DPTR_REGN_NM;
					if(i == 0) {
						str += dptr_regn_nm;
					} else {
						str += ", " + dptr_regn_nm;
					}
				}
				if(params.yearOverGlobal == 'Y'){
					str += "] 순입니다.";
//					str += "] 순이며 각각 평균 증감률은 [";
				}else{
					str += "] 순입니다.";
//					str += "] 순이며 각각 전년 동기 대비 [";
				}
//				for(var i=0; i<3; i++) {
//					var grow_rate_tou_num = data.list[i].GROW_RATE_TOU_NUM;
//					var grow_rate_nm = "";
//       				 if(grow_rate_tou_num > 0){
//       					grow_rate_nm = "증가";
//    				 }else if(grow_rate_tou_num == 0){
//    					 grow_rate_nm = "동일" 
//    				 }else{
//    					 grow_rate_nm = "감소"; 
//    				 }	
//						
//					if(i == 0) {
//						str += Math.abs(grow_rate_tou_num);
//					} else {
//						str += ", " + Math.abs(grow_rate_tou_num);
//					}
//					str += "%p" + grow_rate_nm;
//				}
//				str += "]하였습니다.";
				$("#tabPanel62").append(str);	   					
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_60_3Panel : function(params){
		params.qid = "LN_03_01_040_3";
		params.dnname = "현지인 대비 외지인 방문율이 높은 음식 카테고리";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				$("#tabPanel63").empty(); 
			},
			success: function(data) {
				$("#tabPanel63").empty();
				$("#tabPanel63").append("현지인 대비 외지인 방문율이 높은 음식 카테고리는 " + data.list[0].CD_NM + "입니다.");	   					
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_40 : function(params){
		params.qid = "LN_03_01_040";
		params.dnname = "지역맛집_외지인";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
			
			if (params.chartId2 == null ) {
				params.chartId40 = 'areafood2'
			}else {
				params.chartId40 = params.chartId2
			}    
			$("#" + params.chartId40).empty();  
				if(data.list.length == 0)$("#" + params.chartId40).append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");
	   			$.each(data.list, function (index, item) {    
	   				$("#" + params.chartId40).append("<tr><td class=\"ellipsis keyword\" title=\""+item.RK+"\">"+item.RK+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_NAME_C+"\">"+item.KTO_CATE_NAME_C+"</td></tr>");
		      	 }); 
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_41 : function(params){
		params.qid = "LN_03_01_041";
		params.dnname = "지역맛집_전체";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId3 == null ) {
					params.chartId41 = 'areafood3'
				}else {
					params.chartId41 = params.chartId3
				} 
				$("#" + params.chartId41).empty(); 
				if(data.list.length == 0)$("#" + params.chartId41).append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");
	   			$.each(data.list, function (index, item) { 
	   				$("#" + params.chartId41).append("<tr><td class=\"ellipsis keyword\" title=\""+item.RK+"\">"+item.RK+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_NAME_C+"\">"+item.KTO_CATE_NAME_C+"</td></tr>");
		      	 }); 
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_42 : function(params){ 
		params.qid = "LN_03_01_042";
		params.dnname = "중심관광지";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend:function(){ 
				if (params.tcenterList == null){
					$("#tcenterList").parent().addClass('loading');
				}else {
					$("#"+params.tcenterList).parent().addClass('loading');
				}
	        }, 
			success: function(data) {
				if (params.tcenterList == null){
					//rmLoading('tcenterList');
					$("#tcenterList").parent().removeClass('loading');
				}else {
				   //rmLoading(params.tcenterList);	
				   $("#"+params.tcenterList).parent().removeClass('loading');
				}
				if (params.chartId == null ) {
					params.chartId42 = 'centerList'
				}else {
					params.chartId42 = params.chartId
				}
				$("#" + params.chartId42).empty(); 
				if(data.list.length == 0)$("#" + params.chartId42).append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");   
				//alert(data.list.length);
				$.each(data.list, function (index, item) {    
	   				
	   				//if (index < 5) {
	   				$("#" + params.chartId42).append(
	   						"<tr onclick='goPageArea(" 
	   							+ " \"" +item.CNTRL_POI_ID + "\""  // 중심 POI ID ( CNTRL_POI_ID )
	   							+ ", \""+  item.CNTRL_POI_X_COORD +"\""  // 중심 POI X 좌표 (CNTRL_POI_X_COORD)
		   						+ ", \""+ item.CNTRL_POI_Y_COORD + "\""  // 중심 POI Y 좌표 (CNTRL_POI_Y_COORD)
		   						+ ", \""+ item.CNTRL_SGG_CD + "\""  // 중심시군구코드( CNTRL_SGG_CD )
		   						+ ", \""+ item.RLTN_CATE_NM_LARGE + "\""  // 중심카테고리 명_대 (CNTRL_CATE_NM_LARGE) 
		   						+",\"" + item.RLTN_TAR_NM + "\""  //중심관광지명 (CNTRL_TAR_NM)
	   						+");  return false'>"
	   						//"<tr >"
	   						+"<td class=\"ellipsis keyword\">"+(index+1)+"</td>"
	   						//이름(관광지명)
	   						+"<td class=\"ellipsis keyword\" title=\""+item.RLTN_TAR_NM+"\"><a href=\"#\">"+item.RLTN_TAR_NM+"</a></td>"
	   						//+"<td class=\"ellipsis keyword\" title=\""+item.RLTN_TAR_NM+"\">"+item.RLTN_TAR_NM+"</td>"
	   						//주소
	   						//+"<td class=\"ellipsis keyword\" title=\""+item.RLTN_TAR_ADDR_ROAD_NM+"\">"+item.RLTN_TAR_ADDR_ROAD_NM+"</td>"
	   						//구분
	   						+"<td class=\"ellipsis keyword\" title=\""+item.RLTN_CATE_NM_MIDL+"\">"+item.RLTN_CATE_NM_MIDL+"</td>" 
	   						+"</tr>");	   					
	   				//}	   			 
                }); 
				if (params.tcenterList == null){
					callBackChart_center(data, ''); // 연관관광지 불러오기
				}
			},
			error: function(status, e) {
				if (params.tcenterList == null){
					$("#tcenterList").parent().removeClass('loading');
				}else {
				   $("#"+params.tcenterList).parent().removeClass('loading');
				}
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			},
			complete:function(){ 
	            //(이미지 감추기 처리) 
				if (params.tcenterList == null){
					$("#tcenterList").parent().removeClass('loading');
				}else {
				   $("#"+params.tcenterList).parent().removeClass('loading');
				}
	        }
		});
	},
	
	chart_init_43 : function(params){
 		params.qid = "LN_03_01_078";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				

				if (params.chartId6 == null ) {
					params.chartId43 = 'tabPanel6'
				}else {
					params.chartId43 = params.chartId6
				}
				if (params.goPage2 == null) {
					params.goPage2 = 'goPage2'
				}else {
					params.goPage2 = params.goPage2
				}
				$("#" + params.chartId43).empty();
				
				if(isNull(data.list) || data.list.length == 0) {
					
				}else {				
					var SIDO_NM = ""
					if(params.SGG_CD.length == 2 || params.SGG_CD == '36110'){
						SIDO_NM = data.list[0].SIDO_NM
					}else{
						SIDO_NM = data.list[0].SIDO_NM + " " + data.list[0].SGG_NM
					}
					
					$("#" + params.chartId43).append("<a href=\"#\" title=\"\" onclick=\"javascript:"+ params.goPage2 +"('tab6');return false;\"><span class=\"li-categori\">지역 관광사업</span>조회기간 중  "+SIDO_NM + " 내 관광사업체의 월 평균 개업건수와 폐업건수는 각각<strong class='fw500'> " + data.list[0].OPBIZ_CNT + "건, " + data.list[0].CLSBIZ_CNT + "건</strong>으로" +
							" 월 평균 운영중인 사업체 기준, 개업률은 <strong class='fw500'>" + data.list[0].OPBIZ_PER + "%</strong>, 폐업률은 <strong class='fw500'>" + data.list[0].CLSBIZ_PER + "%</strong> 입니다." )
				
				}
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_49 : function(params){ 
 		params.qid = "LN_02_01_004";
 		params.dnname = "방문자 성연령별 분포";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId01 = 'chart_20214'
				}else {
					params.chartId01 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_20214 != 'undefined')
	            {
					chartRegParam[params.chartId01] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20214(data, '', params.chartId01); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_04 : function(params){
 		params.qid = "LN_03_01_004";
 		params.dnname = "내비게이션 검색 유형 분포";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId04 = 'chart_04'
				}else {
					params.chartId04 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_04 != 'undefined')
	            {
					chartRegParam[params.chartId04] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_04(data, '', params.chartId04); //차트 콜백함수를 불러준다.
	            }
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_50 : function(params){
 		params.qid = "LN_04_01_009";
 		params.dnname = "방문자 수(연인원) 추이";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId01 = 'chart_20211'
				}else {
					params.chartId01 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_20211 != 'undefined')
	            {
					chartRegParam[params.chartId01] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20211(data, '', params.chartId01, params.dispYn); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	
	chart_init_40_1Panel : function(params){
		params.qid = "LN_03_01_058";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				$("#tabPanel41").empty();
				$("#tabPanel43").empty();
			},
			success: function(data) {
				$("#tabPanel41").empty();
				$("#tabPanel43").empty();
				var touDivVal = $("#touDivCd").val();
				var touDivText = touDivVal === "0" ? "<strong class='fw500'>현지인</strong>" 
								: touDivVal === "1" ? "<strong class='fw500'>외지인</strong>" 
								: "<strong class='fw500'>내국인</strong>";
				
				var yearCardAmt = data.list[0].YEAR_CARD_AMT.toLocaleString();
				var yearPer = data.list[0].YEAR_CARD_PER;
				var sppyYearPer = data.list[0].SPPY_YEAR_PER;
				var totlSppyYearPer = data.list[0].TOTL_SPPY_YEAR_PER;
				var SIDO_NM = "";
				
				if(params.SGG_CD.length == 2){
					SIDO_NM = data.list[0].SIDO_NM
				}else{
					SIDO_NM = data.list[0].SIDO_NM + " " + data.list[0].SGG_NM 
				}
				
				if(params.yearOverGlobal == "Y"){
					$("#tabPanel41").hide();
					$("#tabPanel41").html(SIDO_NM+"의 "+touDivText+" 관광 소비 합계는 총 " +
							"<strong class='fw500'>"+yearCardAmt +"천원</strong>이며, 전국 총 "+touDivText+" 관광소비의 " +
							"<strong class='fw500'>"+yearPer +"%</strong>입니다.");
				}else{
					$("#tabPanel41").show();
					$("#tabPanel41").html(SIDO_NM+"의 "+touDivText+" 관광 소비 합계는 총 " +
							"<strong class='fw500'>"+yearCardAmt +"천원</strong>이며, 전국 총 "+touDivText+" 관광소비의 " +
							"<strong class='fw500'>"+yearPer +"%</strong>입니다.");
				}
				
				var divTxt1 = "증가" + "</strong>했으며, "; 
				var divTxt2 = "증가" + "</strong>했습니다.";
				
				if( typeof(sppyYearPer)!=='number' && !Boolean(sppyYearPer) ){
					sppyYearPer = "데이터 미존재";
					divTxt1 = "" + "</strong>하고, ";
				} else {
					if(sppyYearPer<0){
						divTxt1 = "감소" + "</strong>했으며, ";
					}
					sppyYearPer = Math.abs(sppyYearPer)+ "% ";
				}
				
				if( typeof(totlSppyYearPer)!=='number' && !Boolean(totlSppyYearPer) ){
					totlSppyYearPer = "데이터 미존재";
					divTxt2 = "" + "</strong>합니다.";
				} else {	
					if(totlSppyYearPer<0){
						divTxt2 = "감소" + "</strong>했습니다.";
					}
					totlSppyYearPer = Math.abs(totlSppyYearPer)+ "% ";
				}
				
				if(params.yearOverGlobal == "Y"){
					$("#tabPanel43").html(SIDO_NM+"의 "+touDivText+" 관광 소비 합계는 조회 기간 평균 <strong class='fw500'>" + Math.abs(sppyYearPer)+ "% "+ divTxt1+ "</strong>했으며, " +
							"전국 "+touDivText+" 관광 소비 합계는 <strong class='fw500'>" +Math.abs(totlSppyYearPer)+ "% " +divTxt2 + "</strong>했습니다.")		
				}else{
					$("#tabPanel43").show();
					//$("#tabPanel43").html(SIDO_NM+"의 관광 소비 합계는 전년 동기 대비 <strong class='fw500'>" + Math.abs(sppyYearPer)+ "% "+ divTxt1+ "</strong>했으며, " +
					//		"전국 평균 관광 소비 합계는 <strong class='fw500'>" + Math.abs(totlSppyYearPer)+ "% " +divTxt2 + "</strong>했습니다.");
					$("#tabPanel43").html(SIDO_NM+"의 "+touDivText+" 관광 소비 합계는 전년 동기 대비 <strong class='fw500'>" + sppyYearPer + divTxt1+ "" +
							"전국 "+touDivText+" 관광 소비 합계는 전년 동기 대비 <strong class='fw500'>" + totlSppyYearPer +divTxt2 + "");
				}
			},
			complete: function(data) {
				//Loading bar out
				loadingStop();
			},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e));
			}
		});
	},
	
	chart_init_40_2Panel : function(params){
		if(params.yearOverGlobal == 'Y'){
			params.qid = "LN_03_02_025_999";
		}else{
			params.qid = "LN_03_01_025_999";
		}
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				$("#tabPanel42").empty(); 
			},
			success: function(data) {
				$("#tabPanel42").empty();
				var touDivVal = $("#touDivCd").val();
				var touDivText = touDivVal === "0" ? "<strong class='fw500'>현지인</strong>" 
								: touDivVal === "1" ? "<strong class='fw500'>외지인</strong>" 
								: "<strong class='fw500'>내국인</strong>";
				var cntVal = 0
				var divTxt = "많이"
				var rateR = [];
				var mclsArray = []
				var rateArray = []
   				$.each(data.list, function (index, item) {  
	   				if(index == 0 || index+1 == data.list.length){
		   				if(item.SIDO_RATE < 0){
		   					rateR[cntVal] = '감소';
		   				}else{
		   					if(cntVal == 1){
		   						divTxt = '적게'
		   					}
		   					rateR[cntVal] = '증가'; 
		   				}
		   				mclsArray[cntVal] = item.KTO_TOB_MCLS_NM;
		   				rateArray[cntVal] = item.SIDO_RATE
		   				cntVal++
		   				//$("#tabPanel32").append("전년 동기 대비 "+item.KTO_TOB_MCLS_NM+" 소비 비율이 <strong class='fw500'>"+item.SIDO_RATE+"%</strong>로 모든 업종 가운데 가장 많이 <strong class='fw500'>"+rateR+"</strong> 하였습니다."); 
	   				}
   				});
				
				if(params.yearOverGlobal == 'Y'){
					$("#tabPanel42").append("조회기간 평균 <strong class='fw500'> "+touDivText+" "+mclsArray[0]+"</strong> 증감률이 <strong class='fw500'>"+rateArray[0]+"%</strong>로 모든 업종 가운데 가장 많이 <strong class='fw500'>"+rateR[0]+"</strong>했고, " 
							 +touDivText+" "+"<strong class='fw500'>" +mclsArray[1] + "</strong> 증감률이 <strong class='fw500'>" + rateArray[1]+ "%</strong>로 모든 업종 가운데 가장 " +divTxt+ " <strong class='fw500'>" + rateR[1]+ "</strong>했습니다." ); 
				}else{
					if(data.list.length>0){
	   					$("#tabPanel42").append("전년 동기 대비 <strong class='fw500'> "+touDivText+" "+mclsArray[0]+"</strong> 소비 비율이 <strong class='fw500'>"+rateArray[0]+"%</strong>로 모든 업종 가운데 가장 많이 <strong class='fw500'>"+rateR[0]+"</strong>했고, " 
	   						+touDivText+" "+"<strong class='fw500'>" +mclsArray[1] + "</strong> 소비 비율이 <strong class='fw500'>" + rateArray[1]+ "%</strong>로 모든 업종 가운데 가장 " +divTxt+ " <strong class='fw500'>" + rateR[1]+ "</strong>했습니다." ); 
	   				} else {
						   $("#tabPanel42").append("전년 동기 대비 소비 비율 증감 <strong class='fw500'>데이터가 미존재</strong>합니다." ); 
					}		
				}
				

			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},	
	chart_init_40_4Panel : function(params){
		if(params.yearOverGlobal == 'Y'){
			params.qid = "LN_03_02_027_999";
		}else{
			params.qid = "LN_03_01_027_999";
		}
		
		var thisCd = params.SGG_CD;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				$("#tabPanel44").empty(); 
			},
			success: function(data) {
				$("#tabPanel44").empty();
				if (thisCd.length == 2) {
					$("#tabPanel44").append("선택한 "+data.list[0].SIDO_NM + "내의 시/군/구 관광 소비 비율은 세부지역을 선택하여 조회 하시면 표시됩니다."); 
					return;
				}
				var touDivVal = $("#touDivCd").val();
				var touDivText = touDivVal === "0" ? "<strong class='fw500'>현지인</strong>" 
						: touDivVal === "1" ? "<strong class='fw500'>외지인</strong>" 
						: "<strong class='fw500'>내국인</strong>";
   				var ARRV_SGG_NM = "";
   			    var DPTR_REGN_DTL_NM = "";
   			    var GROW_RATE = "";
   			    var SIDO_RATE_NM = "";
   			    let listArray = new Array(3);
   			    
   			    
   	   			$.each(data.list, function (index, item) {  
   	   			     SIDO_NM = item.SIDO_NM;
   	   				 if(index <2){
   	   			     	DPTR_REGN_DTL_NM += item.KTO_TOB_MCLS_NM+"("+item.SPPY_RATE+"%), ";   
   	   				 }else{
   	   				   	DPTR_REGN_DTL_NM += item.KTO_TOB_MCLS_NM+"("+item.SPPY_RATE+"%) "; 
   	   				 }
   	   				 if( typeof(item.GROW_RATE_TOU_NUM)!=='number' && !Boolean(item.GROW_RATE_TOU_NUM) ){
							listArray[index] = "데이터 미존재" ;
					 } else {
   	   				 
	   	   				 /*if(item.GROW_RATE_TOU_NUM > 0){
	   	   				    SPPY_RATE_NM = "증가";
	   	   				 }else{
	   	   					SPPY_RATE_NM = "감소"; 
	   	   				 }
	   	   				 if(index <2){
	   	   					GROW_RATE += " "+Math.abs(item.GROW_RATE_TOU_NUM)+"% "+SPPY_RATE_NM+", ";   
	   	     		     }else{
	   	     		    	GROW_RATE += " "+Math.abs(item.GROW_RATE_TOU_NUM)+"% "+SPPY_RATE_NM; 
	   	     			 }*/
	   	     			 if(item.GROW_RATE_TOU_NUM > 0){
	   	   				    SPPY_RATE_NM = "증가";
	   	   				 }else{
	   	   					SPPY_RATE_NM = "감소"; 
	   	   				 }
	   	     			 listArray[index] = " "+Math.abs(item.GROW_RATE_TOU_NUM)+"% "+SPPY_RATE_NM ;
   	     			 } 
   	   		  });
   	   			if(params.yearOverGlobal == "Y"){
   	   				$("#tabPanel44").append(SIDO_NM + "의 "+touDivText+" 관광 소비 비율은 <strong class='fw500'>" + DPTR_REGN_DTL_NM + "</strong> 순이며 각각 조회기간 평균 <strong class='fw500'>"+GROW_RATE+"</strong>하였습니다."); 
   	   			}else{
   	   				//$("#tabPanel44").append(SIDO_NM + "의 관광 소비 비율은 <strong class='fw500'>" + DPTR_REGN_DTL_NM + "</strong> 순이며 각각 전년 동기 대비 <strong class='fw500'>"+GROW_RATE+"</strong>하였습니다.");
   	   				let resultArray = listArray.reduce( (ac, v) => ac.includes(v) ? ac : [...ac, v], []); // 중복 데이터 제거 
   	   				
   	   				$("#tabPanel44").append(SIDO_NM + "의 의 "+touDivText+" 관광 소비 비율은 <strong class='fw500'>" + DPTR_REGN_DTL_NM + "</strong> 순이며 ");
   	   				if( resultArray.length === 1 && resultArray.toString() === '데이터 미존재' ){
						$("#tabPanel44").append("전년 동기 대비 <strong class='fw500'>데이터가 미존재</strong>합니다.");
					} else {
						$("#tabPanel44").append("각각 전년 동기 대비 <strong class='fw500'>"+listArray.join(', ')+"</strong>하였습니다.");
					}
   	   			}
   	   			
			}, 
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_40_5Panel : function(params){
 		params.qid = "LN_03_01_055";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				$("#tabPanel45").empty(); 
			},
			success: function(data) {
				
				var SIDO_NM = $("#sggNm").val()
				
				if(SIDO_NM == '세종특별자치시 세종특별자치시'){
					SIDO_NM = '세종특별자치시'
				}
				var touDivVal = $("#touDivCd").val();
				var touDivText = touDivVal === "0" ? "<strong class='fw500'>현지인</strong>" 
						: touDivVal === "1" ? "<strong class='fw500'>외지인</strong>" 
						: "<strong class='fw500'>내국인</strong>";
				var mclsList = "";
				var ageList = "";
				
				$.each(data.list, function (index, item) {
	   				if(index<2){
	   					mclsList += item.KTO_TOB_MCLS_NM + ", "
	   					ageList += item.AGED_DIV_CD + " " + item.GEN_CD + "(" +item.AGED_PER +"%), " 
	   				}else {
	   					mclsList += item.KTO_TOB_MCLS_NM
	   					ageList += item.AGED_DIV_CD + " " + item.GEN_CD + "(" +item.AGED_PER +"%)"
	   				}
	   			});
				
				
				$("#tabPanel45").html(SIDO_NM+"의 "+touDivText+" 주요 관광소비 유형은 <strong class='fw500'>"+mclsList+"</strong> 순입니다." +
						"각 관광소비 유형 별 주요 소비자는 <strong class='fw500'>"+ageList +"입니다" )
				
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_40_6Panel : function(params){
		if(params.yearOverGlobal == 'Y'){
			params.qid = "LN_03_02_056";
		}else{
			params.qid = "LN_03_01_056";
		}
 		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				$("#tabPanel46").empty(); 
			},
			success: function(data) {
				var SIDO_NM = $("#sggNm").val()
				
				if(SIDO_NM == '세종특별자치시 세종특별자치시'){
					SIDO_NM = '세종특별자치시'
				}
				var touDivVal = $("#touDivCd").val();
				var touDivText = touDivVal === "0" ? "<strong class='fw500'>현지인</strong>" 
						: touDivVal === "1" ? "<strong class='fw500'>외지인</strong>" 
						: "<strong class='fw500'>내국인</strong>";
				var txtList = "";
				let listArray = new Array(3);
										
				$.each(data.list, function (index, item) {
					var divTxt = "증가"
					if(item.CARD_PER<0){
						divTxt = "감소"
						item.CARD_AMT = Math.abs(item.CARD_AMT)
						item.CARD_PER = Math.abs(item.CARD_PER)
						
					}
					if(params.yearOverGlobal == 'Y'){
						if(index<2){
							txtList += item.CD_NM1 + "("+item.CARD_PER +"% "+divTxt+"), " 
						}else{
							txtList += item.CD_NM1 + "("+item.CARD_PER +"% "+divTxt+ ")" 
						}
					}else{
						
						if( typeof(item.CARD_PER)!=='number' && !Boolean(item.CARD_PER) ){
							listArray[index] = "(데이터가 미존재)" ;
						}
						else {
							listArray[index] = item.CD_NM1 + "("+item.CARD_PER +"% "+divTxt+", "+item.CARD_AMT.toLocaleString() +"천원 "+ divTxt + ")" ;
							/*if(index<2){
								txtList += item.CD_NM1 + "("+item.CARD_PER +"% "+divTxt+", "+item.CARD_AMT.toLocaleString() +"천원 "+ divTxt + "), " 
							}else{
								txtList += item.CD_NM1 + "("+item.CARD_PER +"% "+divTxt+", "+item.CARD_AMT.toLocaleString() +"천원 "+ divTxt + ")" 
							}*/
						}
					}
					
					
	   			});
				if(params.yearOverGlobal == 'Y'){
					$("#tabPanel46").html("조회기간 평균 "+SIDO_NM+"의 "+touDivText+" 관광소비 카테고리별 소비비중의 변동률은 " +
							"<strong class='fw500'>"+txtList+"</strong> 순입니다.")
					
				}else{
					let resultArray = listArray.reduce( (ac, v) => ac.includes(v) ? ac : [...ac, v], []); // 중복 데이터 제거
					//console.log(resultArray );
					if( resultArray.length === 1 && resultArray.toString() === '(데이터가 미존재)' ){
						$("#tabPanel46").html("전년 동기 대비 "+SIDO_NM+"의 "+touDivText+" 관광소비 카테고리별 소비비중의 변동률은 " +
							"<strong class='fw500'>"+resultArray.toString()+"</strong> 합니다.")
					} else {
						$("#tabPanel46").html("전년 동기 대비 "+SIDO_NM+"의 "+touDivText+" 관광소비 카테고리별 소비비중의 변동률은 " +
								"<strong class='fw500'>"+listArray.join(', ')+"</strong> 순입니다.")
					}
				}
				
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},	
	chart_init_51 : function(params){ 
 		params.qid = "LN_04_01_008_003";
 		params.dnname = "광소비 추이_내국인";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId51 = 'chart_20311'
				}else {
					params.chartId51 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_20311 != 'undefined')
	            {
					chartRegParam[params.chartId51] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20311(data, '', params.chartId51); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	}, 
	
	chart_init_51_01 : function(params){ 
 		params.qid = "LN_04_01_008_003_01";
 		params.dnname = "관광소비 추이_현지인";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId2 == null ) {
					params.chartId51 = 'chart_20311_02'
				}else {
					params.chartId51 = params.chartId2
				}
				if(typeof areaDataChart_beta.callBackChart_20311_02 != 'undefined')
	            {
					chartRegParam[params.chartId51] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20311_02(data, '', params.chartId51); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	}, 
	
	chart_init_51_02 : function(params){ 
 		params.qid = "LN_04_01_008_003_02";
 		params.dnname = "관광소비 추이_외지인";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId3 == null ) {
					params.chartId51 = 'chart_20311_03'
				}else {
					params.chartId51 = params.chartId3
				}
				if(typeof areaDataChart_beta.callBackChart_20311_03 != 'undefined')
	            {
					chartRegParam[params.chartId51] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20311_03(data, '', params.chartId51); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	}, 
	
	chart_init_51_1 : function(params){ 
 		params.qid = "LN_04_01_008_004";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId2 == null ) {
					params.chartId511 = 'chart_20311_1'
				}else {
					params.chartId511 = params.chartId2
				}
				if(typeof areaDataChart_beta.callBackChart_20311_1 != 'undefined')
	            {
					chartRegParam[params.chartId511] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20311_1(data, '', params.chartId511); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	}, 
	chart_init_52 : function(params){ 
 		params.qid = "LN_03_010_003";
 		params.dnname = "거리별 방문자 분포";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId01 = 'chart_20213'
				}else {
					params.chartId01 = params.chartId
				}
				if (params.SGG_CD.length == 2) {
					$('#'+ params.chartId01).empty();
					$('#'+ params.chartId01).append("<span class=\"title-explain align-center\">광역지자체 조회시 거리별 방문자 분포 데이터를 제공하지 않습니다.</span>");
				}else{
					if(typeof areaDataChart_beta.callBackChart_20213 != 'undefined')
		            {
						chartRegParam[params.chartId01] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_20213(data, '', params.chartId01); //차트 콜백함수를 불러준다.
		            }
				}
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	}, 
	chart_init_30_1Panel : function(params){
		params.qid = "LN_04_01_019_02";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				$("#tabPanel51").empty();
			},
			success: function(data) {
				$("#tabPanel51").empty();
				var str = '';
				if( typeof(data.list[0].C_RATE)!=='number' &&  !Boolean(data.list[0].C_RATE) ){
					str += data.list[0].TOU_DIV_NM + "의 SNS언급량은 조회기간 기준 전년 동기대비 데이터가 존재하지 않습니다.";
				} else {
					str += data.list[0].TOU_DIV_NM + "의 SNS언급량은 조회기간 기준 전년 동기대비 " + Math.abs(data.list[0].C_RATE) + '%';
					if(data.list[0].C_RATE > 0){
						str += "증가";
					}else if(data.list[0].C_RATE == 0){
						str += "동일"; 
					}else{
						str += "감소";
					}	
					str += "하였습니다.";
				}
				
				$("#tabPanel51").append(str);	   					
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_30_2Panel : function(params){
		params.qid = "LN_04_01_019_003_02";
 		params.dnname = "소셜미디어_전체_블로그+인스타그램+언론+커뮤니티+트위터_여행유형_트렌드 언급량";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				$("#tabPanel52").empty();
			},
			success: function(data) {
				$("#tabPanel52").empty();
				
				if(data.list.length === 0){
					$("#tabPanel52").append("최다 여행유형 키워드 데이터가 존재하지 않습니다.");
				} else {
					var str = '';
					let listArray = new Array(3);
					
					str += "최다 여행유형 키워드는 [";
					for(var i=0; i<3; i++) {
						var its_bro_nm = data.list[i].KTO_SCLS2;
						if(i == 0) {
							str += its_bro_nm;
						} else {
							str += ", " + its_bro_nm;
						}
					}
					str += "] 이며, 각각 전년 동기 대비 [";
					for(var i=0; i<3; i++) {
						var srch_per = data.list[i].C_RATE;
						var srch_per_nm = "";
						
						if( typeof(srch_per)!=='number' && !Boolean(srch_per) ){
							listArray[i] = "데이터 미존재" ;
						} else {
							if(srch_per > 0){
								srch_per_nm = "증가";
							}else if(srch_per == 0){
								srch_per_nm = "동일";
							}else{
								srch_per_nm = "감소";
							}	
							
							listArray[i] = Math.abs(srch_per)+"%"+ srch_per_nm;
						}
						
						/*var srch_per = data.list[i].C_RATE;
						var srch_per_nm = "";
						if(srch_per > 0){
							srch_per_nm = "증가";
						}else if(srch_per == 0){
							srch_per_nm = "동일" 
						}else{
							srch_per_nm = "감소"; 
						}	
						
						if(i == 0) {
							str += Math.abs(srch_per);
						} else {
							str += ", " + Math.abs(srch_per);
						}
						str += "%" + srch_per_nm;*/
					}
					
					let resultArray = listArray.reduce( (ac, v) => ac.includes(v) ? ac : [...ac, v], []); // 중복 데이터 제거 
					if( resultArray.length === 1 && resultArray.toString() === '데이터 미존재' ){
						str += resultArray.toString() + "]합니다.";
					} else {
						str += listArray.join(', ') + "]하였습니다.";
					}
					
					//str += "]하였습니다.";
					$("#tabPanel52").append(str);
				}			
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_30_3Panel : function(params){
		params.qid = "LN_04_01_019_004_02";
 		params.dnname = "소셜미디어_전체_블로그+인스타그램+언론+커뮤니티+트위터_동반유형 키워드";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				$("#tabPanel53").empty();
			},
			success: function(data) {
				$("#tabPanel53").empty();
				
				if(data.list.length === 0){
					$("#tabPanel53").append("최다 동반유형 키워드 데이터가 존재하지 않습니다.");
				} else {
				
					var str = '';
					let listArray = new Array(3);
					
					str += "최다 동반유형 키워드는 [";
					for(var i=0; i<3; i++) {
						var its_bro_nm = data.list[i].KTO_SCLS2;
						if(i == 0) {
							str += its_bro_nm;
						} else {
							str += ", " + its_bro_nm;
						}
					}
					str += "] 이며, 각각 전년 동기 대비 [";
					
					
					for(var i=0; i<3; i++) {
						var srch_per = data.list[i].C_RATE;
						var srch_per_nm = "";
						
						if( typeof(srch_per)!=='number'&&!Boolean(srch_per) ){
							listArray[i] = "데이터 미존재" ;
						} else {
							if(srch_per > 0){
								srch_per_nm = "증가";
							}else if(srch_per == 0){
								srch_per_nm = "동일";
							}else{
								srch_per_nm = "감소";
							}	
							
							listArray[i] = Math.abs(srch_per)+"%"+ srch_per_nm;
						}
						
						/*var srch_per = data.list[i].C_RATE;
						var srch_per_nm = "";
						if(srch_per > 0){
							srch_per_nm = "증가";
						}else if(srch_per == 0){
							srch_per_nm = "동일" 
						}else{
							srch_per_nm = "감소"; 
						}	
						
						if(i == 0) {
							str += Math.abs(srch_per);
						} else {
							str += ", " + Math.abs(srch_per);
						}
						str += "%" + srch_per_nm;*/
					}
					
					let resultArray = listArray.reduce( (ac, v) => ac.includes(v) ? ac : [...ac, v], []); // 중복 데이터 제거 
					if( resultArray.length === 1 && resultArray.toString() === '데이터 미존재' ){
						str += resultArray.toString() + "]합니다.";
					} else {
						str += listArray.join(', ') + "]하였습니다.";
					}
					
					//str += "]하였습니다.";
					$("#tabPanel53").append(str);
				}   					
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_53 : function(params){ 
 		params.qid = "LN_04_01_019";
 		params.dnname = "소셜미디어_전체_블로그+인스타그램+언론+커뮤니티+트위터_SNS 언급량";
 		/*if(getMonthBetween(params.BASE_YM1+'01', params.BASE_YM2+'30') >= 12) {
			params.diffYM = "MA";
		} else {
			params.diffYM = "";
		}*/
 		
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId01 = 'chart_20411'
				}else {
					params.chartId01 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_20411 != 'undefined')
	            {
					chartRegParam[params.chartId01] = $.extend({}, params, {SGG_PARAM_CODE:""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20411(data, params, params.chartId01); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	}, 
	chart_init_54 : function(params){ 
 		params.qid = "LN_02_01_007";
 		params.dnname = "전국 대비 관광소비 추이_내국인";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId01 = 'chart_20312'
				}else {
					params.chartId01 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_20312 != 'undefined')
	            {
					chartRegParam[params.chartId01] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20312(data, '', params.chartId01); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	}, 
	chart_init_55 : function(params){
		params.qid = "LN_03_012_001_001";
		params.dnname = "주요 유료관광지점 입장객 수_전체";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				rmLoading('tpchrgList1');
				if (params.tpchrgList == null){
					rmLoading('tpchrgList1');
				}else {
				   rmLoading(params.tpchrgList)	
				}
				if (params.chartId == null ) {
					params.chartId55 = 'pchrg1'
				}else {
					params.chartId55 = params.chartId
				} 
				if (params.thcol == null ) {
					params.thcol = 'thcol1'
				}else {
					params.thcol = params.thcol
				} 
				if (params.thmonth == null ) {
					params.thmonth = 'thmonth1'
				}else {
					params.thmonth = params.thmonth
				}
				$("#" + params.chartId55).empty(); 
				$("#" + params.thcol).empty(); 
				$("#" + params.thmonth).empty(); 
				$("#" + params.thcol).append("<col style=\"width:44px;\">");
				$("#" + params.thcol).append("<col style=\"width:196px;\">");
				$("#" + params.thcol).append("<col style=\"width:80px;\">");
				$("#" + params.thcol).append("<col style=\"width:80px;\">");
				$("#" + params.thcol).append("<col style=\"width:100px;\">");
				$("#" + params.thmonth).append("<th style=\"position:sticky;top:-3px;left:0px;z-index:4;\" class=\"align-middle\">순위</th>");
				$("#" + params.thmonth).append("<th style=\"position:sticky;top:-3px;left:44px;z-index:3;\" class=\"align-middle\">관광지명</th>");
				$("#" + params.thmonth).append("<th style=\"position:sticky;top:-3px;\" class=\"align-middle\">시도</th>");
				$("#" + params.thmonth).append("<th style=\"position:sticky;top:-3px;\" class=\"align-middle\">시군구</th>");
				$("#" + params.thmonth).append("<th style=\"position:sticky;top:-3px;\" class=\"align-middle\">입장객 총계</th>");
				
				/*var dScrhVal = $('#lookupDate  option:selected').val();
				if (dScrhVal==4) {
					$('#tpchrgList1table').css('width', 1300);
					$('#tpchrgList2table').css('width', 1300);
					$('#tpchrgList3table').css('width', 1300);
				} else {
					$('#tpchrgList1table').css('width', 2200);
					$('#tpchrgList2table').css('width', 2200);
					$('#tpchrgList3table').css('width', 2200);
				}
				*/
				if (data.list.length > 0){
					var date1 = data.list[0].BASE_YM; 
					$("#" + params.thcol).append("<col style=\"\">");
					$("#" + params.thmonth).append("<th style=\"position:sticky;top:-3px;\" class=\"align-middle\">"+data.list[0].BASE_YM +"</th>"); 
				}
				var loopCnt = 0;
				for (i=1; i<data.list.length; i++) {
					if (date1 == data.list[i].BASE_YM){
						break;
					}else if (date1 != data.list[i].BASE_YM && data.list[i].BASE_YM != undefined) {
						loopCnt++;
						$("#" + params.thcol).append("<col style=\"\">");
						$("#" + params.thmonth).append("<th style=\"position:sticky;top:-3px;\" class=\"align-middle\">"+data.list[i].BASE_YM +"</th>");
					}
				}
				loopCnt = (loopCnt+1)*120;
				if (loopCnt < (1300-480)) {
					$('#tpchrgList1table').css('width', 1190);	
				} else {
					$('#tpchrgList1table').css('width', loopCnt+480);
				}
				
				
				var html = "";
				var idx = 0;
				$.each(data.list, function (index, item) { 
					if(index == 0){
								html =  "<tr><td style=\"background-color:#fff;position:sticky;left:0px;z-index:2;\" class=\"ellipsis keyword\"\>"+item.RK+"</td>"+
					   				"<td style=\"background-color:#fff;position:sticky;left:44px;z-index:1;\" class=\"ellipsis keyword\" title=\""+item.TAR_ID+"\">"+item.TAR_ID+"</td>"+
					   				"<td class=\"ellipsis keyword\">"+item.SIDO_NM+"</td>"+
					   				"<td class=\"ellipsis keyword\">"+item.SGG_NM+"</td>" +
					   				"<td class=\"ellipsis keyword\">"+item.TOTAL_NUM.toLocaleString()+"</td>" +
					   				"<td class=\"ellipsis keyword\">"+ (item.ALL_TOU_NUM!='-'?parseInt(item.ALL_TOU_NUM).toLocaleString():'-') +"</td>" ;
						
					}
					else {
						 if(data.list[idx].TAR_ID == data.list[index].TAR_ID){
								if(item.ALL_TOU_NUM != '-'){ 
									html += "<td class=\"ellipsis keyword\">"+parseInt(item.ALL_TOU_NUM).toLocaleString()+"</td>"
								}else{
									 html += "<td class=\"ellipsis keyword\">"+item.ALL_TOU_NUM.toLocaleString()+"</td>"
								}
							 idx++;
						 }else{
							 	
							html += "<tr><td style=\"background-color:#fff;position:sticky;left:0px;z-index:2;\" class=\"ellipsis keyword\"\>"+item.RK+"</td>"+
							   		 	"<td style=\"background-color:#fff;position:sticky;left:44px;z-index:2;\" class=\"ellipsis keyword\" title=\""+item.TAR_ID+"\">"+item.TAR_ID+"</td>"+
							   		 	"<td class=\"ellipsis keyword\">"+item.SIDO_NM+"</td>"+
							   		 	"<td class=\"ellipsis keyword\">"+item.SGG_NM+"</td>" +
							   		 	"<td class=\"ellipsis keyword\">"+item.TOTAL_NUM.toLocaleString()+"</td>" +
							   		 	"<td class=\"ellipsis keyword\">"+ (item.ALL_TOU_NUM!='-'?parseInt(item.ALL_TOU_NUM).toLocaleString():'-') +"</td>" ; 
							 idx++; 
							 
						 }
					 }
					 
				}); 
				$("#" + params.chartId55).html(html);
				if(data.list.length < 1) {
					$("#" + params.chartId55).append("<tr><td colspan='5'>출력할 데이터가 없습니다.</td></tr>");
				}
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_56 : function(params){
		params.qid = "LN_03_012_001_002";
		params.dnname = "주요 유료관광지점 입장객 수_내국인";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId2 == null ) {
					params.chartId56 = 'pchrg2'
				}else {
					params.chartId56 = params.chartId2
				} 
				if (params.thcol2 == null ) {
					params.thcol2 = 'thcol2'
				}else {
					params.thcol2 = params.thcol2
				} 
				if (params.thmonth2 == null ) {
					params.thmonth2 = 'thmonth2'
				}else {
					params.thmonth2 = params.thmonth2
				}
				$("#" + params.chartId56).empty(); 
				$("#" + params.thcol2).empty(); 
				$("#" + params.thmonth2).empty(); 
				$("#" + params.thcol2).append("<col style=\"width:44px;\">");
				$("#" + params.thcol2).append("<col style=\"width:196px;\">");
				$("#" + params.thcol2).append("<col style=\"width:80px;\">");
				$("#" + params.thcol2).append("<col style=\"width:80px;\">");
				$("#" + params.thcol2).append("<col style=\"width:100px;\">");
				$("#" + params.thmonth2).append("<th style=\"position:sticky;top:-3px;left:0px;z-index:4;\" class=\"align-middle\">순위</th>");
				$("#" + params.thmonth2).append("<th style=\"position:sticky;top:-3px;left:44px;z-index:3;\" class=\"align-middle\">관광지명</th>");
				$("#" + params.thmonth2).append("<th style=\"position:sticky;top:-3px;\" class=\"align-middle\">시도</th>");
				$("#" + params.thmonth2).append("<th style=\"position:sticky;top:-3px;\" class=\"align-middle\">시군구</th>");
				$("#" + params.thmonth2).append("<th style=\"position:sticky;top:-3px;\" class=\"align-middle\">입장객 총계</th>");
				
				 if (data.list.length > 0){
					 var date1 = data.list[0].BASE_YM; 
					$("#" + params.thcol2).append("<col style=\"\">");
					$("#" + params.thmonth2).append("<th style=\"position:sticky;top:0px;\" class=\"align-middle\">"+data.list[0].BASE_YM +"</th>"); 
				 }
				var loopCnt = 0;
				 for (i=1; i<data.list.length; i++) {
					 if (date1 == data.list[i].BASE_YM){
						 break;
					 }else if (date1 != data.list[i].BASE_YM && data.list[i].BASE_YM != undefined) {
						loopCnt++;
						$("#" + params.thcol2).append("<col style=\"\">");
						$("#" + params.thmonth2).append("<th style=\"position:sticky;top:-3px;\" class=\"align-middle\">"+data.list[i].BASE_YM +"</th>");
					 }
				}
				loopCnt = (loopCnt+1)*120;
				if (loopCnt < (1300-480)) {
					$('#tpchrgList2table').css('width', 1190);	
				} else {
					$('#tpchrgList2table').css('width', loopCnt+480);
				}
				 var html = "";
				 var idx = 0;
				 $.each(data.list, function (index, item) {
					 if(index == 0){
						html =  "<tr><td style=\"background-color:#fff;position:sticky;left:0px;z-index:2;\" class=\"ellipsis keyword\"\>"+item.RK+"</td>"+
					   				"<td style=\"background-color:#fff;position:sticky;left:44px;z-index:1;\" class=\"ellipsis keyword\" title=\""+item.TAR_ID+"\">"+item.TAR_ID+"</td>"+
			   			 	"<td class=\"ellipsis keyword\">"+item.SIDO_NM+"</td>"+
			   			 	"<td class=\"ellipsis keyword\">"+item.SGG_NM+"</td>" +
			   			 	"<td class=\"ellipsis keyword\">"+item.TOTAL_NUM.toLocaleString()+"</td>" +
			   			 	"<td class=\"ellipsis keyword\">"+ (item.NATI_TOU_NUM!='-'?parseInt(item.NATI_TOU_NUM).toLocaleString():'-') +"</td>" ;
					 }
					 else{
						 if(data.list[idx].TAR_ID == data.list[index].TAR_ID){
							  if(item.NATI_TOU_NUM !='-'){
								  html += "<td class=\"ellipsis keyword\">"+parseInt(item.NATI_TOU_NUM).toLocaleString()+"</td>";
							  }else{
								  html += "<td class=\"ellipsis keyword\">"+item.NATI_TOU_NUM.toLocaleString()+"</td>"
							  }
							  idx++;
						 }else{
							html += "<tr><td style=\"background-color:#fff;position:sticky;left:0px;z-index:2;\" class=\"ellipsis keyword\"\>"+item.RK+"</td>"+
							   		 	"<td style=\"background-color:#fff;position:sticky;left:44px;z-index:2;\" class=\"ellipsis keyword\" title=\""+item.TAR_ID+"\">"+item.TAR_ID+"</td>"+
					   		 	"<td class=\"ellipsis keyword\">"+item.SIDO_NM+"</td>"+
					   		 	"<td class=\"ellipsis keyword\">"+item.SGG_NM+"</td>" +
					   		 	"<td class=\"ellipsis keyword\">"+item.TOTAL_NUM.toLocaleString()+"</td>" +
					   		 	"<td class=\"ellipsis keyword\">"+ (item.NATI_TOU_NUM!='-'?parseInt(item.NATI_TOU_NUM).toLocaleString():'-') +"</td>" ; 
							 idx++;
						 }
					 }
					 
				}); 
				 $("#" + params.chartId56).html(html);
				 if(data.list.length < 1) {
						$("#" + params.chartId56).append("<tr><td colspan='5'>출력할 데이터가 없습니다.</td></tr>");
				  }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_57 : function(params){ 
		params.qid = "LN_03_012_001_003";
		params.dnname = "주요 유료관광지점 입장객 수_외국인";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId3 == null ) {
					params.chartId57 = 'pchrg3'
				}else {
					params.chartId57 = params.chartId3
				} 
				if (params.thcol3 == null ) {
					params.thcol3 = 'thcol3'
				}else {
					params.thcol3 = params.thcol3
				} 
				if (params.thmonth3 == null ) {
					params.thmonth3 = 'thmonth3'
				}else {
					params.thmonth3 = params.thmonth3
				}
				$("#" + params.chartId57).empty(); 
				$("#" + params.thcol3).empty(); 
				$("#" + params.thmonth3).empty(); 
				$("#" + params.thcol3).append("<col style=\"width:44px;\">");
				$("#" + params.thcol3).append("<col style=\"width:196px;\">");
				$("#" + params.thcol3).append("<col style=\"width:80px;\">");
				$("#" + params.thcol3).append("<col style=\"width:80px;\">");
				$("#" + params.thcol3).append("<col style=\"width:100px;\">");
				$("#" + params.thmonth3).append("<th style=\"position:sticky;top:-3px;left:0px;z-index:4;\" class=\"align-middle\">순위</th>");
				$("#" + params.thmonth3).append("<th style=\"position:sticky;top:-3px;left:44px;z-index:3;\" class=\"align-middle\">관광지명</th>");
				$("#" + params.thmonth3).append("<th style=\"position:sticky;top:-3px;\" class=\"align-middle\">시도</th>");
				$("#" + params.thmonth3).append("<th style=\"position:sticky;top:-3px;\" class=\"align-middle\">시군구</th>");
				$("#" + params.thmonth3).append("<th style=\"position:sticky;top:-3px;\" class=\"align-middle\">입장객 총계</th>");
				
				 if (data.list.length > 0){
					 var date1 = data.list[0].BASE_YM; 
					 $("#" + params.thcol3).append("<col style=\"\">");
					$("#" + params.thmonth3).append("<th style=\"position:sticky;top:0px;\" class=\"align-middle\">"+data.list[0].BASE_YM +"</th>"); 
				 }
				var loopCnt = 0;
				 for (i=1; i<data.list.length; i++) {
					 if (date1 == data.list[i].BASE_YM){
						 break;
					 }else if (date1 != data.list[i].BASE_YM && data.list[i].BASE_YM != undefined) {
						loopCnt++;
						$("#" + params.thcol3).append("<col style=\"\">");
						$("#" + params.thmonth3).append("<th style=\"position:sticky;top:-3px;\" class=\"align-middle\">"+data.list[i].BASE_YM +"</th>");
					 }
				}
				loopCnt = (loopCnt+1)*120;
				if (loopCnt < (1300-480)) {
					$('#tpchrgList3table').css('width', 1190);	
				} else {
					$('#tpchrgList3table').css('width', loopCnt+480);
				}
				 var html = "";
				 var idx = 0;
				 $.each(data.list, function (index, item) {
					 if(index == 0){
						html =  "<tr><td style=\"background-color:#fff;position:sticky;left:0px;z-index:2;\" class=\"ellipsis keyword\"\>"+item.RK+"</td>"+
					   				"<td style=\"background-color:#fff;position:sticky;left:44px;z-index:1;\" class=\"ellipsis keyword\" title=\""+item.TAR_ID+"\">"+item.TAR_ID+"</td>"+
			   			 	"<td class=\"ellipsis keyword\">"+item.SIDO_NM+"</td>"+
			   			 	"<td class=\"ellipsis keyword\">"+item.SGG_NM+"</td>" +
			   			 	"<td class=\"ellipsis keyword\">"+item.TOTAL_NUM.toLocaleString()+"</td>" +
			   			 	"<td class=\"ellipsis keyword\">"+ (item.FRN_TOU_NUM!='-'?parseInt(item.FRN_TOU_NUM).toLocaleString():'-') +"</td>" ;
					 }
					 else{
						 if(data.list[idx].TAR_ID == data.list[index].TAR_ID){
							 if(item.FRN_TOU_NUM != '-') {
								 html += "<td class=\"ellipsis keyword\">"+parseInt(item.FRN_TOU_NUM).toLocaleString()+"</td>";
							 }else
								 html += "<td class=\"ellipsis keyword\">"+item.FRN_TOU_NUM.toLocaleString()+"</td>";
							 idx++;
						 }else{
							html += "<tr><td style=\"background-color:#fff;position:sticky;left:0px;z-index:2;\" class=\"ellipsis keyword\"\>"+item.RK+"</td>"+
							   		 	"<td style=\"background-color:#fff;position:sticky;left:44px;z-index:2;\" class=\"ellipsis keyword\" title=\""+item.TAR_ID+"\">"+item.TAR_ID+"</td>"+
					   		 	"<td class=\"ellipsis keyword\">"+item.SIDO_NM+"</td>"+
					   		 	"<td class=\"ellipsis keyword\">"+item.SGG_NM+"</td>" +
					   		 	"<td class=\"ellipsis keyword\">"+item.TOTAL_NUM.toLocaleString()+"</td>" +
					   		 	"<td class=\"ellipsis keyword\">"+ (item.FRN_TOU_NUM!='-'?parseInt(item.FRN_TOU_NUM).toLocaleString():'-') +"</td>" ; 
							 idx++;
						 }
					 }
					 
				}); 
				 $("#" + params.chartId57).html(html);
				 if(data.list.length < 1) { 
						$("#" + params.chartId57).append("<tr><td colspan='5'>출력할 데이터가 없습니다.</td></tr>");
				}
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_58 : function(params){ 
 		params.qid = "LN_04_01_019_001";
 		params.dnname = "소셜미디어_전체_블로그+인스타그램+언론+커뮤니티+트위터_동반유형 언급량";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId58 = 'chart_20412'
				}else {
					params.chartId58 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_20412 != 'undefined')
	            {
					chartRegParam[params.chartId58] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20412(data, '', params.chartId58); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	}, 
	chart_init_59 : function(params){ 
 		params.qid = "LN_04_01_019_002";
 		params.dnname = "소셜미디어_전체_블로그+인스타그램+언론+커뮤니티+트위터_여행유형_트렌드 언급량";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId59 = 'chart_20413'
				}else {
					params.chartId59 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_20413 != 'undefined')
	            {
					chartRegParam[params.chartId59] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20413(data, '', params.chartId59); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	}, 
	chart_init_60 : function(params){
		params.qid = "LN_04_01_019_003";
 		params.dnname = "소셜미디어_전체_블로그+인스타그램+언론+커뮤니티+트위터_동반유형 키워드";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.tsnsList == null){
					rmLoading('tkeyword1');
				}else {
				   rmLoading(params.tsnsList)	
				}
				if (params.chartId == null ) {
					params.chartId60 = 'keywordList1'
				}else {
					params.chartId60 = params.chartId
				}  
				
				chartRegParam[params.chartId60] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
				
				$("#" + params.chartId60).empty(); 
				if(data.list.length == 0)$("#" + params.chartId60).append("<tr><td colspan='5'>출력할 데이터가 없습니다.</td></tr>");   
    			$.each(data.list, function (index, item) {   
    				$("#" + params.chartId60).append("<tr><td>"+item.RK+"</td><td class=\"ellipsis keyword\">"+item.KTO_SCLS1+"</td><td class=\"ellipsis keyword\">"+item.KWRD+"</td><td class=\"ellipsis keyword\">"+item.FLQ1.toLocaleString()+"</td></tr>");    	 
                      
    			});   
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_61 : function(params){
		params.qid = "LN_04_01_019_004";
 		params.dnname = "소셜미디어_전체_블로그+인스타그램+언론+커뮤니티+트위터_여행유형_트렌드 키워드";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.tsnsList == null){
					rmLoading('tkeyword2');
				}else {
				   rmLoading(params.tsnsList)	
				}
				if (params.chartId == null ) {
					params.chartId61 = 'keywordList2'
				}else {
					params.chartId61 = params.chartId
				}  
				
				chartRegParam[params.chartId61] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
				
				$("#" + params.chartId61).empty(); 
				if(data.list.length == 0)$("#" + params.chartId61).append("<tr><td colspan='5'>출력할 데이터가 없습니다.</td></tr>");   
    			$.each(data.list, function (index, item) {   
    				$("#" + params.chartId61).append("<tr><td>"+item.RK+"</td><td class=\"ellipsis keyword\">"+item.KTO_SCLS2+"</td><td class=\"ellipsis keyword\">"+item.KWRD+"</td><td class=\"ellipsis keyword\">"+item.FLQ2.toLocaleString()+"</td></tr>");    	 
                      
    			});   
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_62 : function(params){ 
		params.qid = "LN_02_01_009";
		params.dnname = "내비게이션 목적지 유형별 검색량";
 		//params.qid = "LN_03_01_004_001";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId62 = 'chart_20511'
				}else {
					params.chartId62 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_20511 != 'undefined')
	            {
					chartRegParam[params.chartId62] = $.extend({}, params, {SGG_PARAM_CODE : ""}); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20511(data, '', params.chartId62); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	}, 
	chart_init_63 : function(params){ 
 		params.qid = "LN_02_01_011_001";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId63 = 'chart_20611'
				}else {
					params.chartId63 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_20611 != 'undefined')
	            {
					chartRegParam[params.chartId63] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20611(data, '', params.chartId63); //차트 콜백함수를 불러준다.
	            }
			},
			
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_63_1 : function(params){ 
 		params.qid = "LN_02_01_011_002";
 		params.dnname = "숙박 방문자 비율(외지인)";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId63_1 = 'chart_20611_01'
				}else {
					params.chartId63_1 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_20611_01 != 'undefined')
	            {
					chartRegParam[params.chartId63_1] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20611_01(data, '', params.chartId63_1); //차트 콜백함수를 불러준다.
	            }
			},
			
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_63_2 : function(params){ 
 		params.qid = "LN_02_01_011_003";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId63_2 = 'chart_20611_02'
				}else {
					params.chartId63_2 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_20611_02 != 'undefined')
	            {
					chartRegParam[params.chartId63_2] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20611_02(data, '', params.chartId63_2); //차트 콜백함수를 불러준다.
	            }
			},
			
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_64 : function(params){  
 		params.qid = "LN_02_01_013";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId64 = 'chart_20612'
				}else {
					params.chartId64 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_20612 != 'undefined')
	            {
					chartRegParam[params.chartId64] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20612(data, '', params.chartId64); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_64_01 : function(params){  
 		params.qid = "LN_02_01_013_01";
 		params.dnname = "숙박 방문자 비율_평균 숙박일(외지인)";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId64_01 = 'chart_20612_01'
				}else {
					params.chartId64_01 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_20612_01 != 'undefined')
	            {
					chartRegParam[params.chartId64_01] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20612_01(data, '', params.chartId64_01); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_64_02 : function(params){ 
 		params.qid = "LN_02_01_013_02";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId64_02 = 'chart_20612_02'
				}else {
					params.chartId64_02 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_20612_02 != 'undefined')
	            {
					chartRegParam[params.chartId64_02] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20612_02(data, '', params.chartId64_02); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_65 : function(params){ 
 		params.qid = "LN_02_01_011";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId65 = 'chart_20613'
				}else {
					params.chartId65 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_20613 != 'undefined')
	            {
					chartRegParam[params.chartId65] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20613(data, '', params.chartId65); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_66 : function(params){ 
 		params.qid = "LN_02_01_012";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId66 = 'chart_20614'
				}else {
					params.chartId66 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_20614 != 'undefined')
	            {
					chartRegParam[params.chartId66] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20614(data, '', params.chartId66); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_67 : function(params){ 
 		params.qid = "LN_04_01_008_010";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId67 = 'chart_20212'
				}else {
					params.chartId67 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_20212 != 'undefined')
	            {
					chartRegParam[params.chartId67] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20212(data, '', params.chartId67); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	/*
	 // 20241108 미사용 -
	 // area_data_form_beta2 영역 
	 ////////////////////////////////////////////////////////////////////////////////////////////////////////////
	 chart_init_20110_3 : function(params){ 
			params.qid = "LN_04_01_008_001";
			params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if(typeof areaDataChart_beta.callBackChart_20110_3 != 'undefined')
		            {	
						chartRegParam['chart_20110_3'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_20110_3(data, '', 'chart_20110_3'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
	    },
	    chart_init_20110_4 : function(params){ 
			params.qid = "LN_04_01_008_002";
			params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if(typeof areaDataChart_beta.callBackChart_20110_4 != 'undefined')
		            {
						chartRegParam['chart_20110_4'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_20110_4(data, '', 'chart_20110_4'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
	    },
	    chart_init_20114_1 : function(params){ 
			params.qid = "LN_03_010_001";
	 		params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if(typeof areaDataChart_beta.callBackChart_20114_1 != 'undefined')
		            {
						chartRegParam['chart_20114_1'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_20114_1(data, '', 'chart_20114_1'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
	    },
	    
	    chart_init_20114_2 : function(params){ 
	 		params.qid = "LN_03_010_002";
	 		params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if(typeof areaDataChart_beta.callBackChart_20114_2 != 'undefined')
		            {
						chartRegParam['chart_20114_2'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_20114_2(data, '', 'chart_20114_2'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
	    },
	    */
	    chart_init_20311_3 : function(params){ 
			params.qid = "LN_04_01_008_003";
	 		params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if(typeof areaDataChart_beta.callBackChart_20311 != 'undefined')
		            {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_20311_3'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_20311(data, '', 'chart_20311_3'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
	    },
	    chart_init_20311_3_01 : function(params){ 
			params.qid = "LN_04_01_008_003_01";
	 		params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if(typeof areaDataChart_beta.callBackChart_20311_01 != 'undefined')
		            {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_20311_3_01'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_20311_01(data, '', 'chart_20311_3_01'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
	    },
	    
	    chart_init_20311_3_02 : function(params){ 
			params.qid = "LN_04_01_008_003_02";
	 		params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if(typeof areaDataChart_beta.callBackChart_20311_02 != 'undefined')
		            {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_20311_3_02'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_20311_02(data, '', 'chart_20311_3_02'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
	    },
	    
	    chart_init_20311_4 : function(params){ 
	 		params.qid = "LN_04_01_008_004";
	 		params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if(typeof areaDataChart_beta.callBackChart_20311_1 != 'undefined')
		            {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_20311_4'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_20311_1(data, '', 'chart_20311_4'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
	    },
	    chart_init_2006_3 : function(params){ 
			params.qid = "LN_04_01_006";
			params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					
					if(typeof areaDataChart_beta.callBackChart_2006 != 'undefined')
		            {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_2006_3'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_2006(data, '','chart_2006_3'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
	    },
	    chart_init_2006_4 : function(params){ 
			params.qid = "LN_04_01_006_01";
			params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					
					if(typeof areaDataChart_beta.callBackChart_2006 != 'undefined')
		            {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_2006_4'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_2006_01(data, '','chart_2006_3'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
	    },
	    chart_init_2006_5 : function(params){ 
			params.qid = "LN_04_01_006_02";
			params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					
					if(typeof areaDataChart_beta.callBackChart_2006_02 != 'undefined')
		            {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_2006_5'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_2006_02(data, '','chart_2006_5'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
	    },
	    /*chart_init_2006_4 : function(params){ 
			params.qid = "LN_04_01_006_001";
			params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if(typeof areaDataChart_beta.callBackChart_2006_1 != 'undefined')
		            {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_2006_4'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_2006_1(data, '','chart_2006_4'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
	    },*/
	    
	    
	    
	/*	=============== 지역별 데이터랩 : ( 내국인/외국인 ) 관심 관광지  =============	 */
	chart_init_68 : function(params){
		params.qid = "LN_03_01_064";
		params.dnname = "내국인 관심 관광지";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.localFevTourDiv == null){
					rmLoading('localFevTourDiv');
				}else {
				   rmLoading(params.localFevTourDiv);
				}
				if (params.chartId == null ) {
					params.chartId68 = 'localFevTourTbl';
				}else {
					params.chartId68 = params.chartId;
				} 
				$("#" + params.chartId68).empty();  
				if(data.list.length == 0)$("#" + params.chartId68).append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");
				$.each(data.list, function (index, item) {
					$("#" + params.chartId68).append(	"<tr>"
							+ "<td>"+(index+1)+"</td>"
							+ "<td class=\"ellipsis keyword\" title=\""+item.TAR_NM+"\"><a href=\""+item.URL+"\" target=\"_blank\">"+item.TAR_NM+"</a></td>"
							+ "<td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_MCLS_NM+"\">"+item.KTO_CATE_MCLS_NM+"</td>"
							+ "</tr>");
				}); 
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_69 : function(params){
		params.qid = "LN_04_01_011";
		params.dnname = "향후 30일간 방문자 수 예측";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				$('#tabPanel91').empty();
				if (params.chartId == null ) {
					params.chartId71 = 'chart_71'
				}else {
					params.chartId71 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_71 != 'undefined')
	            {
					chartRegParam[params.chartId71] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_71(data, '', params.chartId71); //차트 콜백함수를 불러준다.
	            }
				
				var baseDate = data.list[0].BASE_DATE.substring(0, 4) + "-" + data.list[0].BASE_DATE.substring(4, 6) + "-" +data.list[0].BASE_DATE.substring(6, 8)
				
				$('#baseDate1282').text("(기준일 : " + baseDate + ")")
				
				var maxTouNum = 0 ;
	        	var maxTouNumDate = ''
	        	
	        	for(let i=0; i<data.list.length; i++){
	        		if(data.list[i].LRFRN_VISITR_ESTI_NUM > maxTouNum){
	        			maxTouNum = data.list[i].LRFRN_VISITR_ESTI_NUM
	        			maxTouNumDate = data.list[i].BASE_DATE.substring(4, 6)+ "월 " + data.list[i].BASE_DATE.substring(6, 8)+"일"
	        		}
	        	}
	        	
	        	//2024.02.26 고객요청으로 제거
	        	//$('#chart_71_max').text("향후 30일 중 " +maxTouNumDate + "이 방문자가 가장 많을 것으로 예측됩니다.")
	        	$('#tabPanel91').html("향후 30일 중 " +maxTouNumDate + "이 방문자가 가장 많을 것으로 예측됩니다.")
				
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_70_1 : function(params){
		params.qid = "LN_02_01_005_1";
		params.dnname = "요일/시간대 별 방문자 집중율";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				$('#tabPanel92').empty();
				var date = data.list[0].DAYWK_DIV_NM + ', ' + data.list[1].DAYWK_DIV_NM;
				$('#tabPanel92').html("요일별로는 " + date + "에 방문자가 가장 많을것으로 예측됩니다.");
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_70 : function(params){
		params.qid = "LN_02_01_005";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId72 = 'chart_72'
				}else {
					params.chartId72 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_72 != 'undefined')
				{
					chartRegParam[params.chartId72] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_72(data, '', params.chartId72); //차트 콜백함수를 불러준다.
				}
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_lang_01 : function(params){
		params.qid = "LN_03_01_060";
		params.dnname = "(영어권) 외국인 관심 관광지";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.langDiv_01 == null){
					rmLoading('langDiv_01');
				}else {
					rmLoading(params.langDiv_01);
				}
				if (params.chartId001 == null ) {
					params.chartId001 = 'langDivTbl_01';
				}else {
					params.chartId001 = params.chartId001;
				} 
				$("#" + params.chartId001).empty();
				if(data.list.length == 0){
					$("#" + params.chartId001).append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");
				}
				
				$.each(data.list, function (index, item) {
					$("#" + params.chartId001).append(	"<tr>"		
							+ "<td>"+(index+1)+"</td>"
							+ "<td class=\"ellipsis keyword\" title=\""+item.TAR_NM+"\"><a href=\""+item.URL+"\" target=\"_blank\">"+item.TAR_NM+"</a></td>"
							+ "<td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_MCLS_NM+"\">"+item.KTO_CATE_MCLS_NM+"</td>"
							+ "</tr>");
				});
			},
			error: function(status, e) {
				console.log(JSON.stringify(status));
				console.log(JSON.stringify(e));
			}
		});
	},
	chart_init_lang_02 : function(params){
		params.qid = "LN_03_01_061";
		params.dnname = "(일본어) 외국인 관심 관광지";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.langDiv_02 == null){
					rmLoading('langDiv_02');
				}else {
					rmLoading(params.langDiv_02);
				}
				if (params.chartId002 == null ) {
					params.chartId002 = 'langDivTbl_02';
				}else {
					params.chartId002 = params.chartId002;
				} 
				$("#" + params.chartId002).empty();
				if(data.list.length == 0){
					$("#" + params.chartId002).append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");
				}
				
				$.each(data.list, function (index, item) {
					$("#" + params.chartId002).append(	"<tr>"
							+ "<td>"+(index+1)+"</td>"
							+ "<td class=\"ellipsis keyword\" title=\""+item.TAR_NM+"\"><a href=\""+item.URL+"\" target=\"_blank\">"+item.TAR_NM+"</a></td>"
							+ "<td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_MCLS_NM+"\">"+item.KTO_CATE_MCLS_NM+"</td>"
							+ "</tr>");
				}); 
			},
			error: function(status, e) {
				console.log(JSON.stringify(status));
				console.log(JSON.stringify(e));
			}
		});
	},
	chart_init_lang_03 : function(params){
		params.qid = "LN_03_01_062";
		params.dnname = "(중간체) 외국인 관심 관광지";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.langDiv_03 == null){
					rmLoading('langDiv_03');
				}else {
					rmLoading(params.langDiv_03);
				}
				if (params.chartId003 == null ) {
					params.chartId003 = 'langDivTbl_03';
				}else {
					params.chartId003 = params.chartId003;
				} 
				$("#" + params.chartId003).empty();
				if(data.list.length == 0){
					$("#" + params.chartId003).append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");
				}
				
				$.each(data.list, function (index, item) {
					$("#" + params.chartId003).append(	"<tr>"
							+ "<td>"+(index+1)+"</td>"
							+ "<td class=\"ellipsis keyword\" title=\""+item.TAR_NM+"\"><a href=\""+item.URL+"\" target=\"_blank\">"+item.TAR_NM+"</a></td>"
							+ "<td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_MCLS_NM+"\">"+item.KTO_CATE_MCLS_NM+"</td>"
							+ "</tr>");
				});
			},
			error: function(status, e) {
				console.log(JSON.stringify(status));
				console.log(JSON.stringify(e));
			}
		});
	},
	chart_init_lang_04 : function(params){
		params.qid = "LN_03_01_063";
		params.dnname = "(중번체) 외국인 관심 관광지";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.langDiv_04 == null){
					rmLoading('langDiv_04');
				}else {
					rmLoading(params.langDiv_04);
				}
				if (params.chartId004 == null ) {
					params.chartId004 = 'langDivTbl_04';
				}else {
					params.chartId004 = params.chartId004;
				} 
				$("#" + params.chartId004).empty();
				if(data.list.length == 0){
					$("#" + params.chartId004).append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");
				}
				
				$.each(data.list, function (index, item) {
					$("#" + params.chartId004).append(	"<tr>"
							+ "<td>"+(index+1)+"</td>"
							+ "<td class=\"ellipsis keyword\" title=\""+item.TAR_NM+"\"><a href=\""+item.URL+"\" target=\"_blank\">"+item.TAR_NM+"</a></td>"
							+ "<td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_MCLS_NM+"\">"+item.KTO_CATE_MCLS_NM+"</td>"
							+ "</tr>");
				});
			},
			error: function(status, e) {
				console.log(JSON.stringify(status));
				console.log(JSON.stringify(e));
			}
		});
	},
	ai_chart_init_30 : function(params){
		params.qid = "LN_03_01_030";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				$("#tabPanel81").empty();  
				var SIDO_NM = "";
			    var DPTR_REGN_DTL_NM = "";
			    var subSGG_CD1 = "";
			    var subSGG_CD2 = "";
			    var subSGG_CD3 = "";
			    var subSGG_NM1 = "";
			    var subSGG_NM2 = "";
			    var subSGG_NM3 = "";
	   			$.each(data.list, function (index, item) {   
	   				SIDO_NM = item.SIDO_NM ;
	   				 if(index <2){
	   					DPTR_REGN_DTL_NM +=  item.SGG_NM +", ";   
	   				 }else{
	   					DPTR_REGN_DTL_NM +=  item.SGG_NM ;  
	   				 }	    
	   				 if(index == 0){
	   					subSGG_CD1 = item.CMPR_SGG_CD_2;
	   					dn_subSGG_CD1 = subSGG_CD1
	   					subSGG_NM1 = item.SGG_NM;
	   				 }else if(index == 1){
		   			    subSGG_CD2 = item.CMPR_SGG_CD_2;
		   			    dn_subSGG_CD2 = subSGG_CD2
		   			    subSGG_NM2 = item.SGG_NM;
	   				 }else if(index == 2){
		   			    subSGG_CD3 = item.CMPR_SGG_CD_2;
		   			    dn_subSGG_CD3 = subSGG_CD3
		   			    subSGG_NM3 = item.SGG_NM;
	   				 } 
	      		 });
	   			$("#tabPanel81").append(SIDO_NM + "와(과) 관광진단이 가장 유사한 지역은 <strong class='fw500'>"+DPTR_REGN_DTL_NM+"</strong>입니다.");  
	   			//alert(subSGG_CD1 +">>"+ subSGG_CD2 +">>"+ subSGG_CD3);
	   			params.subSGG_CD1 = subSGG_CD1; 
	   			params.subSGG_CD2 = subSGG_CD2; 
	   			params.subSGG_CD3 = subSGG_CD3;
	   			params.subSGG_NM1 = subSGG_NM1; 
	   			params.subSGG_NM2 = subSGG_NM2; 
	   			params.subSGG_NM3 = subSGG_NM3; 	   			
	   			$("#subSggNm").val(subSGG_NM1);
	   			$("#subSggNm2").val(subSGG_NM2);
	   			$("#subSggNm3").val(subSGG_NM3);

 	   			localarea_beta.ai_chart_init_15(params);
	 	   		params.dnname = "유사지역 관광진단 지표 현황";
	 			//paramAll.push(deepCopy(params));
	 			
   	   			/*localarea_beta.chart_init_16(params);
	   	   		params.dnname = "유사지역 체류유형 분포";
	 			paramAll.push(deepCopy(params));*/
   	   		    /*localarea_beta.chart_init_17(params);
	   	   		params.dnname = "유사지역 방문자수 추이";
	 			paramAll.push(deepCopy(params));*/
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_31 : function(params){
		params.qid = "LN_03_01_031";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				//$("#tabPanel84").empty(); 
				var SIDO_NM = "";
			    var DPTR_REGN_DTL_NM = "";
			    var subSGG_CD1 = "";
			    var subSGG_CD2 = "";
			    var subSGG_CD3 = "";
			    var subSGG_NM1 = "";
			    var subSGG_NM2 = "";
			    var subSGG_NM3 = "";
				var SIDO_NM = "";
			    var DPTR_REGN_DTL_NM = "";
	   			$.each(data.list, function (index, item) {   
	   				SIDO_NM = item.SIDO_NM ;
	   				 if(index <2){
	   					DPTR_REGN_DTL_NM +=  item.SGG_NM +", ";   
	   				 }else{
	   					DPTR_REGN_DTL_NM +=  item.SGG_NM ;  
	   				 }	
	   				if(index == 0){
	   					subSGG_CD1 = item.CMPR_SGG_CD_2;
	   					dn2_subSGG_CD1 = subSGG_CD1
	   					subSGG_NM1 = item.SGG_NM;
	   				 }else if(index == 1){
		   			    subSGG_CD2 = item.CMPR_SGG_CD_2;
		   			    dn2_subSGG_CD2 = subSGG_CD2
		   			    subSGG_NM2 = item.SGG_NM;
	   				 }else if(index == 2){
		   			    subSGG_CD3 = item.CMPR_SGG_CD_2;  
		   			    dn2_subSGG_CD3 = subSGG_CD3
		   			    subSGG_NM3 = item.SGG_NM;
	   				 } 
	      		 });
	   			params.subSGG_CD1 = subSGG_CD1; 
	   			params.subSGG_CD2 = subSGG_CD2; 
	   			params.subSGG_CD3 = subSGG_CD3;  
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_30_2 : function(params){
		params.qid = "LN_03_01_030";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				var SIDO_NM = "";
				var DPTR_REGN_DTL_NM = "";
				var subSGG_CD4 = "";
				var subSGG_CD5 = "";
				var subSGG_CD6 = "";
				var subSGG_NM4 = "";
				var subSGG_NM5 = "";
				var subSGG_NM6 = "";
				$.each(data.list, function (index, item) {   
					SIDO_NM = item.SIDO_NM ;
					if(index <2){
						DPTR_REGN_DTL_NM +=  item.SGG_NM +", ";   
					}else{
						DPTR_REGN_DTL_NM +=  item.SGG_NM ;  
					}	    
					if(index == 0){
						subSGG_CD4 = item.CMPR_SGG_CD_2;
						dn_subSGG_CD4 = subSGG_CD4
						subSGG_NM4 = item.SGG_NM;
					}else if(index == 1){
						subSGG_CD5 = item.CMPR_SGG_CD_2;
						dn_subSGG_CD5 = subSGG_CD5
						subSGG_NM5 = item.SGG_NM;
					}else if(index == 2){
						subSGG_CD6 = item.CMPR_SGG_CD_2;
						dn_subSGG_CD6 = subSGG_CD6
						subSGG_NM6 = item.SGG_NM;
					} 
				});
				params.subSGG_CD1 = subSGG_CD4; 
				params.subSGG_CD2 = subSGG_CD5; 
				params.subSGG_CD3 = subSGG_CD6;
				params.subSGG_NM4 = subSGG_NM4; 
				params.subSGG_NM5 = subSGG_NM5; 
				params.subSGG_NM6 = subSGG_NM6; 	   			
				$("#subSggNm4").val(subSGG_NM4);
				$("#subSggNm5").val(subSGG_NM5);
				$("#subSggNm6").val(subSGG_NM6);
				localarea_beta.ai_chart_init_15_2(params);
				params.dnname = "유사지역 관광진단 지표 현황";
				//paramAll.push(deepCopy(params));
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_31_2 : function(params){
		params.qid = "LN_03_01_030";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				var SIDO_NM = "";
				var DPTR_REGN_DTL_NM = "";
				var subSGG_CD1 = "";
				var subSGG_CD2 = "";
				var subSGG_CD3 = "";
				var subSGG_NM1 = "";
				var subSGG_NM2 = "";
				var subSGG_NM3 = "";
				var SIDO_NM = "";
				var DPTR_REGN_DTL_NM = "";
				$.each(data.list, function (index, item) {   
					SIDO_NM = item.SIDO_NM ;
					if(index <2){
						DPTR_REGN_DTL_NM +=  item.SGG_NM +", ";   
					}else{
						DPTR_REGN_DTL_NM +=  item.SGG_NM ;  
					}	
					if(index == 0){
						subSGG_CD1 = item.CMPR_SGG_CD_2;
						dn2_subSGG_CD1 = subSGG_CD1
						subSGG_NM1 = item.SGG_NM;
					}else if(index == 1){
						subSGG_CD2 = item.CMPR_SGG_CD_2;
						dn2_subSGG_CD2 = subSGG_CD2
						subSGG_NM2 = item.SGG_NM;
					}else if(index == 2){
						subSGG_CD3 = item.CMPR_SGG_CD_2;  
						dn2_subSGG_CD3 = subSGG_CD3
						subSGG_NM3 = item.SGG_NM;
					} 
				});
				params.subSGG_CD1 = subSGG_CD1; 
				params.subSGG_CD2 = subSGG_CD2; 
				params.subSGG_CD3 = subSGG_CD3;  
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_15 : function(params){

		if (params.chartId == null) {
			params.chartId15 = 'chart_15'
		} else {
			params.chartId15 = params.chartId
		}
		
		var el = document.getElementById(params.chartId15);

	    maybeDisposeChart(params.chartId15);
	    
		if (el != null) {
			el.classList.add("loading");
		}
		params.qid = "LN_03_01_015";
		params.dnname = "지역관광진단 유사지역 비교";
		paramAll.push(deepCopy(params));

		thisParam = {};
		thisParam.subSGG_CD =  params.SGG_CD;
		thisParam.subSGG_CD1 =  params.subSGG_CD1;
		thisParam.subSGG_CD2 =  params.subSGG_CD2;
		thisParam.subSGG_CD3 =  params.subSGG_CD3;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
//				if (params.chartId == null ) {
//					params.chartId15 = 'chart_15'
//				}else {
//					params.chartId15 = params.chartId
//				}
				if(typeof callBackChart.callBackChart_15 != 'undefined')
	            {
					if(params.chartId15 == "chart_15_02") {
						params.chartId15 = 'chart_15';
					}
					chartRegParam[params.chartId15] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_15(data, thisParam, params, params.chartId15); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_15_2 : function(params){
		params.chartId15 = 'chart_15_02'
		
		var el = document.getElementById(params.chartId15);
		
		maybeDisposeChart(params.chartId15);
		
		if (el != null) {
			el.classList.add("loading");
		}
		params.qid = "LN_03_01_015";
		params.dnname = "지역관광진단 유사지역 비교_비교지역설정";
		thisParam.subSGG_CD_2  =  params.SGG_CD2;
		thisParam.subSGG_CD4 =  params.subSGG_CD1;
		thisParam.subSGG_CD5 =  params.subSGG_CD2;
		thisParam.subSGG_CD6 =  params.subSGG_CD3;
		params.SGG_CD = params.SGG_CD2
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
//				if (params.chartId == null ) {
//					params.chartId15 = 'chart_15'
//				}else {
//					params.chartId15 = params.chartId
//				}
				if(typeof callBackChart.callBackChart_15 != 'undefined')
				{
					params.SGG_NM2 = $("#sggNm2").val();
					params.chartId15 = 'chart_15_02';
					chartRegParam[params.chartId15] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_15(data, thisParam, params, params.chartId15); //차트 콜백함수를 불러준다.
				}
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_38 : function(params){
 		params.qid = "LN_03_01_045";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId38 = 'chart_38'
				}else {
					params.chartId38 = params.chartId
				}
				if(typeof callBackChart.callBackChart_38 != 'undefined')
	            {
					chartRegParam[params.chartId38] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_38(data, '', params.chartId38); //차트 콜백함수를 불러준다.
	            }
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_39 : function(params){
 		params.qid = "LN_03_01_046";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId39 = 'chart_39'
				}else {
					params.chartId39 = params.chartId
				}
				if(typeof callBackChart.callBackChart_39 != 'undefined')
	            {
					chartRegParam[params.chartId39] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_39(data, '', params.chartId39); //차트 콜백함수를 불러준다.
	            }
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_63 : function(params){
 		params.qid = "LN_03_01_071";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				
				var SIDO_NM = ""
					
				if(params.SGG_NM == '세종특별자치시 세종특별자치시'){
					SIDO_NM = '세종특별자치시'
				}else{
					SIDO_NM = params.SGG_NM
				}	
				
				$("#similSggNm1").empty()
				$("#similSggNm2").empty()
				

				for(let i=0; i<data.list.length; i++){
					if(data.list[i].SIDO_NM == data.list[i].SGG_NM){
						data.list[i].SGG_NM = data.list[i].SIDO_NM 
					}else{
						data.list[i].SGG_NM = data.list[i].SIDO_NM + " " + data.list[i].SGG_NM
					}
				}
				
				params.genAgeSubSggCd = params.SGG_CD
				params.genAgeSubSggNm1 = data.list[0].SGG_NM
				params.genAgeSubSggNm2 = data.list[1].SGG_NM
				params.genAgeSubSggNm3 = data.list[2].SGG_NM
				
				localarea_beta.ai_chart_init_64(params)
				$("#similSggNm1").append(SIDO_NM)
				params.genAgeSubSggCd = data.list[0].SIMIL_SGG_CD 
				//params.SGG_NM = data.list[0].SGG_NM 
				localarea_beta.ai_chart_init_65(params)
				
				for(let i=0; i<data.list.length; i++){
					
					if(i==0){
						$("#similSggNm2").append("<li>" +
								"<input type='radio' name='similRadioList1' id=simil"+data.list[i].SIMIL_SGG_CD + " value='"+data.list[i].SIMIL_SGG_CD +"' checked>" +
								"<label for=simil"+data.list[i].SIMIL_SGG_CD+">"+data.list[i].SGG_NM + "</label>" +
						"</li>")
					}else {
						$("#similSggNm2").append("<li>" +
								"<input type='radio' name='similRadioList1' id=simil"+data.list[i].SIMIL_SGG_CD + " value= '"+data.list[i].SIMIL_SGG_CD +"'>" +
								"<label for=simil"+data.list[i].SIMIL_SGG_CD+">"+data.list[i].SGG_NM + "</label>" +
						"</li>")
					}
				}
				
				dn5_subSGG_CD1 = data.list[0].SIMIL_SGG_CD
				dn5_subSGG_CD2 = data.list[1].SIMIL_SGG_CD
				dn5_subSGG_CD3 = data.list[2].SIMIL_SGG_CD
				dn5_subSGG_NM1 = data.list[0].SGG_NM 
				dn5_subSGG_NM2 = data.list[1].SGG_NM 
				dn5_subSGG_NM3 = data.list[2].SGG_NM 
				
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	/*검색지역 방문자 구성*/
	ai_chart_init_64 : function(params){
 		params.qid = "LN_03_01_072";
 		params.dnname= "방문자 구성";
 		paramAll.push(deepCopy(params));
 		params.genAgeSubSggCd = params.SGG_CD;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				
				if (params.chartId == null && params.chartId48 == null) {
					params.chartId48 = 'chart_48'
				} else {
					params.chartId48 = params.chartId48
				}
				
				if(typeof callBackChart.callBackChart_48 != 'undefined')
		        {
					chartRegParam[params.chartId48] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_48(data, params, params.chartId48); //차트 콜백함수를 불러준다.
		        }
				
				var SIDO_NM = $("#similSggNm1").text();
				
				if(data.list[0]){
					$("#tabPanel82").html(SIDO_NM+"의 주 방문자 성/연령은 <strong class='fw500'>" + data.list[0].CD_NM + "(" + data.list[0].CD_RAT + "%)," +
							" "+data.list[1].CD_NM +"(" + data.list[1].CD_RAT + "%),"  +
							" "+data.list[2].CD_NM +"(" + data.list[2].CD_RAT + "%) </strong> 순입니다. 유사도 알고리즘 기준, " +
							SIDO_NM + "의 주 방문자 성/연령 비율과 유사한 지역은 <strong class='fw500'> " + params.genAgeSubSggNm1 + "," +
							" " +params.genAgeSubSggNm2 + ", " + params.genAgeSubSggNm3 + "</strong>입니다"  +
					"");
				} else {
					$("#tabPanel82").html(SIDO_NM+"의 주 방문자 성/연령은 <strong class='fw500'> 데이터가 존재하지 않습니다</strong>. 유사도 알고리즘 기준, " +
							SIDO_NM + "의 주 방문자 성/연령 비율과 유사한 지역은 <strong class='fw500'> " + params.genAgeSubSggNm1 + "," +
							" " +params.genAgeSubSggNm2 + ", " + params.genAgeSubSggNm3 + "</strong>입니다"  +
					"");
				}
				
			},
    		complete: function(data) {
    			paramAll.push(deepCopy(params));
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	/*유사지역 방문자 구성*/
	ai_chart_init_65 : function(params, value2){
 		params.qid = "LN_03_01_072";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null && params.chartId49 == null) {
					if(value2 == undefined) {
						params.chartId49 = 'chart_49'
					} else {
						params.chartId49 = 'chart_49_02'
					}
				}else {
					params.chartId49 = params.chartId49
				}
				if(typeof callBackChart.callBackChart_49 != 'undefined')
	            {
					params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
					if( params.genAgeSubSggCd != 'undefined' ){
						chartRegParam[params.chartId49] = $.extend({}, params, { SGG_CD2 : params.genAgeSubSggCd} ); // 조회시 사용한 매개변수 Object 에 저장	
					}else{
						chartRegParam[params.chartId49] = $.extend({}, params); // 조회시 사용한 매개변수 Object 에 저장
					}
					
					callBackChart.callBackChart_49(data, params, params.chartId49); //차트 콜백함수를 불러준다.
	            }
				
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_66 : function(params){
 		params.qid = "LN_03_01_073";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				params.similCardSggCd1 = params.SGG_CD;
				params.similCardSggCd2 = data.list[0].SGG_CD
				params.similCardSggCd3 = data.list[1].SGG_CD
				params.similCardSggCd4 = data.list[2].SGG_CD

				localarea_beta.ai_chart_init_67(params)
				
				dn6_subSGG_CD1 = data.list[0].SGG_CD; 
			    dn6_subSGG_CD2 = data.list[1].SGG_CD;
			    dn6_subSGG_CD3 = data.list[2].SGG_CD;
				
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	/*관광소비 카테고리 별 비중 유사지역 비교*/
	ai_chart_init_67 : function(params){
		if (params.chartId == null ) {
			params.chartId50 = 'chart_50'
		}else {
			params.chartId50 = params.chartId
		}
		
		var el = document.getElementById(params.chartId50);

	    maybeDisposeChart(params.chartId50);
	    
		if (el != null) {
			el.classList.add("loading");
		}
		
		//표
		$("#similCardHeadList").empty();
		$("#similCardRowList").empty();
		
 		params.qid = "LN_03_01_074";
 		params.dnname = "관광소비 업종별 비중 유사지역 비교";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId50 = 'chart_50'
				}else {
					params.chartId50 = params.chartId
				}
				
				chartTableToggle('1') //차트, 표 개별 표시로 수정으로 인해 검색시 차트 출력하도록 초기화
				
				var cardHeadList = []
				var sggList = []
				var sggCdList = []
				var sggCheck = 0;
				
				var sgg1TotalVal = 0
				var sgg2TotalVal = 0
				var sgg3TotalVal = 0
				var sgg4TotalVal = 0
				
				//차트
				for(let i=0; i<data.list.length; i++){
					
					if(params.SGG_CD.length == 2){
						if(sggCheck==0){
							sggList[sggCheck] = data.list[i].SIDO_NM
							sggCdList[sggCheck] = data.list[i].SIDO_CD
							sggCheck++
						}else {
							if(sggList[sggCheck-1] != data.list[i].SIDO_NM && data.list[i].SIDO_NM != '전국'){
								sggList[sggCheck] = data.list[i].SIDO_NM
								sggCdList[sggCheck] = data.list[i].SIDO_CD
								sggCheck++
							}
						}
					}else{
						if(sggCheck==0){
							sggList[sggCheck] = data.list[i].SIDO_NM + " " + data.list[i].SGG_NM
							sggCdList[sggCheck] = data.list[i].SGG_CD
							sggCheck++
						}else {
							if(sggList[sggCheck-1] != data.list[i].SIDO_NM + " " + data.list[i].SGG_NM && data.list[i].SGG_NM != '전국'){
								sggList[sggCheck] = data.list[i].SIDO_NM + " " + data.list[i].SGG_NM
								sggCdList[sggCheck] = data.list[i].SGG_CD
								sggCheck++
							}
						}
					}
					
					if(data.list[i].DIV_VAL == '1'){
						sgg1TotalVal += data.list[i].TURSM_DNS_DIV_VAL
					}else if(data.list[i].DIV_VAL == '2'){
						sgg2TotalVal += data.list[i].TURSM_DNS_DIV_VAL
					}else if(data.list[i].DIV_VAL == '3'){
						sgg3TotalVal += data.list[i].TURSM_DNS_DIV_VAL
					}else if(data.list[i].DIV_VAL == '4'){
						sgg4TotalVal += data.list[i].TURSM_DNS_DIV_VAL
					}
				}
				
				if(typeof callBackChart.callBackChart_50 != 'undefined')
	            {
					chartRegParam[params.chartId50] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_50(data, sggList, sggCdList, params.chartId50); //차트 콜백함수를 불러준다.
	            }
				
				var newDataArray = []
				var newHeadList = []
				
				for(let i=0; i<data.list.length; i++){
					if(data.list[i].SIDO_NM == '전국'){
						newHeadList.push({CD: data.list[i].CD
							, CD_NM : data.list[i].CD_NM
							, value : data.list[i].TURSM_DNS_DIV_VAL
						})
					}
				}
				
				newHeadList.sort(function(a, b){
					return a.CD - b.CD
				})
				
				//DB상에는 분류별로 값이 존재하지 않는 지역이 존재하므로 전국의 분류값을 받아 배열을 구성해놓는다 
				for(let i=0; i<7; i++){
					newDataArray.push({
						SGG_CD : sggCdList[0],
						SGG_NM : sggList[0],
						CD : newHeadList[i].CD,
						CD_NM : newHeadList[i].CD_NM,
						value : 0
					})
				}
				
				for(let i=0; i<7; i++){
					newDataArray.push({
						SGG_CD : sggCdList[1],
						SGG_NM : sggList[1],
						CD : newHeadList[i].CD,
						CD_NM : newHeadList[i].CD_NM,
						value : 0
					})
				}
				
				for(let i=0; i<7; i++){
					newDataArray.push({
						SGG_CD : sggCdList[2],
						SGG_NM : sggList[2],
						CD : newHeadList[i].CD,
						CD_NM : newHeadList[i].CD_NM,
						value : 0
					})
				}
				
				for(let i=0; i<7; i++){
					newDataArray.push({
						SGG_CD : sggCdList[3],
						SGG_NM : sggList[3],
						CD : newHeadList[i].CD,
						CD_NM : newHeadList[i].CD_NM,
						value : 0
					})
				}
				
				//2중 반복문을 실행해 지역코드와 분류값이 같을경우 data.list의 값을 새로 만든 배열의 밸류에 입력해준다.
				for(let i=0; i<newDataArray.length; i++){
					for(let j=0; j<data.list.length; j++){
						if(newDataArray[i].SGG_CD == data.list[j].SGG_CD && newDataArray[i].CD == data.list[j].CD){
							newDataArray[i].value = data.list[j].TURSM_DNS_DIV_VAL
						}
					}
				} 
				 
				$("#similCardHeadList").append("" +
					"<th>지역명</th>" +
					"<th>"+newHeadList[0].CD_NM+"</br>(전국대비)</th>" +
					"<th>"+newHeadList[1].CD_NM+"</br>(전국대비)</th>" +
					"<th>"+newHeadList[2].CD_NM+"</br>(전국대비)</th>" +
					"<th>"+newHeadList[3].CD_NM+"</br>(전국대비)</th>" +
					"<th>"+newHeadList[4].CD_NM.substring(0,2)+"</br>"+newHeadList[4].CD_NM.substring(2,6)+"</br>(전국대비)</th>" +
					"<th>"+newHeadList[5].CD_NM.substring(0,2)+"</br>"+newHeadList[5].CD_NM.substring(2,6)+"</br>(전국대비)</th>" +
					"<th>"+newHeadList[6].CD_NM+"</br>(전국대비)</th>"
				) 
				
				var sggTotalValArray = [sgg1TotalVal, sgg2TotalVal, sgg3TotalVal, sgg4TotalVal]
				
				var headListNum = 0
				
				for(let i=0; i<4; i++){
					var htmlText = ""
					htmlText += "<tr>"+ "<td>" + sggList[i] + "</td>"; 
					
					for(let j=0; j<newDataArray.length; j++){
						if(sggList[i] == newDataArray[j].SGG_NM){
							htmlText += "<td>"+(newDataArray[j].value/sggTotalValArray[i]*100).toFixed(1)  +"% </br>("+ (newDataArray[j].value/newHeadList[headListNum].value*100).toFixed(1) +" %)</td>"	
							
							headListNum++
								
							if(headListNum > 6){
								headListNum = 0 // 전국 데이터 배열은 6개까지 있으므로 초과시 다시 0으로 돌려놓는다
							}
						}
					}
					
					htmlText += "</tr>"
					$("#similCardRowList").append(htmlText)
				}
				$("th").addClass("ftClass");				
				$("td").addClass("ftClass");			
				$(".ftClass").css("font-size", "var(--ft-body2)");
				
				var SIDO_NM = $("#similSggNm1").text()
			
				$("#tabPanel83").html(SIDO_NM + "의 관광소비 업종별 비중은 <strong class='fw500'>" + data.list[0].CD_NM + "(" + (data.list[0].TURSM_DNS_DIV_VAL/sgg1TotalVal*100).toFixed(1) + "%)," +
						" " + data.list[1].CD_NM + "(" + (data.list[1].TURSM_DNS_DIV_VAL/sgg1TotalVal*100).toFixed(1) + "%)," +  "" +
						" " + data.list[2].CD_NM + "(" + (data.list[2].TURSM_DNS_DIV_VAL/sgg1TotalVal*100).toFixed(1) + "%)" +  "</strong> 순입니다. 유사도 알고리즘 기준," +
						" " +SIDO_NM + "의 관광소비 업종별 비중과 유사한 지역은 <strong class='fw500'>" +sggList[1] +  ", " +sggList[2] + ", " +sggList[3]+ "</strong>입니다." +
				"")
			}
			,
    		complete: function(data) {
    			paramAll.push(deepCopy(params));
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_67_2 : function(params){
		params.chartId50 = 'chart_50_02'
		
		var el = document.getElementById(params.chartId50);
		
		maybeDisposeChart(params.chartId50);
		
		if (el != null) {
			el.classList.add("loading");
		}
		
		//표
		$("#similCardHeadList2").empty();
		$("#similCardRowList2").empty();
		
		params.qid = "LN_03_01_074";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				params.chartId50 = 'chart_50_02'
				chartTableToggle('3') //차트, 표 개별 표시로 수정으로 인해 검색시 차트 출력하도록 초기화
				
				var cardHeadList = []
				var sggList = []
				var sggCdList = []
				var sggCheck = 0;
				
				var sgg1TotalVal = 0
				var sgg2TotalVal = 0
				var sgg3TotalVal = 0
				var sgg4TotalVal = 0
				
				//차트
				for(let i=0; i<data.list.length; i++){
					
					if(params.SGG_CD.length == 2){
						if(sggCheck==0){
							sggList[sggCheck] = data.list[i].SIDO_NM
							sggCdList[sggCheck] = data.list[i].SIDO_CD
							sggCheck++
						}else {
							if(sggList[sggCheck-1] != data.list[i].SIDO_NM && data.list[i].SIDO_NM != '전국'){
								sggList[sggCheck] = data.list[i].SIDO_NM
								sggCdList[sggCheck] = data.list[i].SIDO_CD
								sggCheck++
							}
						}
					}else{
						if(sggCheck==0){
							sggList[sggCheck] = data.list[i].SIDO_NM + " " + data.list[i].SGG_NM
							sggCdList[sggCheck] = data.list[i].SGG_CD
							sggCheck++
						}else {
							if(sggList[sggCheck-1] != data.list[i].SIDO_NM + " " + data.list[i].SGG_NM && data.list[i].SGG_NM != '전국'){
								sggList[sggCheck] = data.list[i].SIDO_NM + " " + data.list[i].SGG_NM
								sggCdList[sggCheck] = data.list[i].SGG_CD
								sggCheck++
							}
						}
					}
					
					if(data.list[i].DIV_VAL == '1'){
						sgg1TotalVal += data.list[i].TURSM_DNS_DIV_VAL
					}else if(data.list[i].DIV_VAL == '2'){
						sgg2TotalVal += data.list[i].TURSM_DNS_DIV_VAL
					}else if(data.list[i].DIV_VAL == '3'){
						sgg3TotalVal += data.list[i].TURSM_DNS_DIV_VAL
					}else if(data.list[i].DIV_VAL == '4'){
						sgg4TotalVal += data.list[i].TURSM_DNS_DIV_VAL
					}
				}
				
				if(typeof callBackChart.callBackChart_50 != 'undefined')
				{
					chartRegParam[params.chartId50] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_50(data, sggList, sggCdList, params.chartId50); //차트 콜백함수를 불러준다.
				}
				
				var newDataArray = []
				var newHeadList = []
				
				for(let i=0; i<data.list.length; i++){
					if(data.list[i].SIDO_NM == '전국'){
						newHeadList.push({CD: data.list[i].CD
							, CD_NM : data.list[i].CD_NM
							, value : data.list[i].TURSM_DNS_DIV_VAL
						})
					}
				}
				
				newHeadList.sort(function(a, b){
					return a.CD - b.CD
				})
				
				//DB상에는 분류별로 값이 존재하지 않는 지역이 존재하므로 전국의 분류값을 받아 배열을 구성해놓는다 
				for(let i=0; i<6; i++){
					newDataArray.push({
						SGG_CD : sggCdList[0],
						SGG_NM : sggList[0],
						CD : newHeadList[i].CD,
						CD_NM : newHeadList[i].CD_NM,
						value : 0
					})
				}
				
				for(let i=0; i<6; i++){
					newDataArray.push({
						SGG_CD : sggCdList[1],
						SGG_NM : sggList[1],
						CD : newHeadList[i].CD,
						CD_NM : newHeadList[i].CD_NM,
						value : 0
					})
				}
				
				for(let i=0; i<6; i++){
					newDataArray.push({
						SGG_CD : sggCdList[2],
						SGG_NM : sggList[2],
						CD : newHeadList[i].CD,
						CD_NM : newHeadList[i].CD_NM,
						value : 0
					})
				}
				
				for(let i=0; i<6; i++){
					newDataArray.push({
						SGG_CD : sggCdList[3],
						SGG_NM : sggList[3],
						CD : newHeadList[i].CD,
						CD_NM : newHeadList[i].CD_NM,
						value : 0
					})
				}
				
				//2중 반복문을 실행해 지역코드와 분류값이 같을경우 data.list의 값을 새로 만든 배열의 밸류에 입력해준다.
				for(let i=0; i<newDataArray.length; i++){
					for(let j=0; j<data.list.length; j++){
						if(newDataArray[i].SGG_CD == data.list[j].SGG_CD && newDataArray[i].CD == data.list[j].CD){
							newDataArray[i].value = data.list[j].TURSM_DNS_DIV_VAL
						}
					}
				}
				
				$("#similCardHeadList2").append("" +
						"<th>지역명</th>" +
						"<th>"+newHeadList[0].CD_NM+"</br>(전국대비)</th>" +
						"<th>"+newHeadList[1].CD_NM+"</br>(전국대비)</th>" +
						"<th>"+newHeadList[2].CD_NM+"</br>(전국대비)</th>" +
						"<th>"+newHeadList[3].CD_NM+"</br>(전국대비)</th>" +
						"<th>"+newHeadList[4].CD_NM+"</br>(전국대비)</th>" +
						"<th>"+newHeadList[5].CD_NM+"</br>(전국대비)</th>" 
				)					
			
				var sggTotalValArray = [sgg1TotalVal, sgg2TotalVal, sgg3TotalVal, sgg4TotalVal]
				
				var headListNum = 0
				
				for(let i=0; i<4; i++){
					var htmlText = ""
						htmlText += "<tr>"+ "<td>" + sggList[i] + "</td>"; 
					
					for(let j=0; j<newDataArray.length; j++){
						if(sggList[i] == newDataArray[j].SGG_NM){
							htmlText += "<td>"+(newDataArray[j].value/sggTotalValArray[i]*100).toFixed(1)  +"% </br>("+ (newDataArray[j].value/newHeadList[headListNum].value*100).toFixed(1) +" %)</td>"	
							
							headListNum++
							
							if(headListNum > 5){
								headListNum = 0 // 전국 데이터 배열은 6개까지 있으므로 초과시 다시 0으로 돌려놓는다
							}
						}
					}
					
					htmlText += "</tr>"
					$("#similCardRowList2").append(htmlText)
				}
			}
		,
		complete: function(data) {
			//Loading bar out
			loadingStop();	    		  	
		},				
		error: function(status, e) {
			console.log(JSON.stringify(status)); 
			console.log(JSON.stringify(e)); 
		}
		});
	},
	ai_chart_init_68 : function(params){
 		params.qid = "LN_03_01_075";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				var SIDO_NM = ""
					
				if(params.SGG_NM == '세종특별자치시 세종특별자치시'){
					SIDO_NM = '세종특별자치시'
				}else{
					SIDO_NM = params.SGG_NM
				}	
				
				$("#similNaviSggNm1").empty()
				$("#similNaviSggNm2").empty()
				
				$("#tabPanel84").empty()

				for(let i=0; i<data.list.length; i++){
					if(data.list[i].SIDO_NM == data.list[i].SGG_NM){
						data.list[i].SGG_NM = data.list[i].SIDO_NM 
					}else{
						data.list[i].SGG_NM = data.list[i].SIDO_NM + " " + data.list[i].SGG_NM
					}
				}
				
				params.genNaviSggCd = params.SGG_CD 
				params.genNaviSggNm1 = data.list[0].SGG_NM
				params.genNaviSggNm2 = data.list[1].SGG_NM
				params.genNaviSggNm3 = data.list[2].SGG_NM
				
				localarea_beta.ai_chart_init_69(params)
				$("#similNaviSggNm1").append(SIDO_NM)
				params.genNaviSggCd = data.list[0].SGG_CD 
				//params.SGG_NM = data.list[0].SGG_NM 
				localarea_beta.ai_chart_init_70(params)
				
				for(let i=0; i<data.list.length; i++){
					if(i==0){
						$("#similNaviSggNm2").append("<li>" +
								"<input type='radio' name='similNaviRadioList1' id=similNavi"+data.list[i].SGG_CD + " value='"+data.list[i].SGG_CD +"' checked>" +
								"<label for=similNavi"+data.list[i].SGG_CD+">"+data.list[i].SGG_NM + "</label>" +
						"</li>")
					}else {
						$("#similNaviSggNm2").append("<li>" +
								"<input type='radio' name='similNaviRadioList1' id=similNavi"+data.list[i].SGG_CD + " value= '"+data.list[i].SGG_CD +"'>" +
								"<label for=similNavi"+data.list[i].SGG_CD+">"+data.list[i].SGG_NM + "</label>" +
						"</li>")
					}
				}
				
				$("#tabPanel84").html(SIDO_NM+ "와(과) 내비게이션 검색 유형이 가장 유사한 지역은<strong class='fw500'>" +
						" " +data.list[0].SGG_NM+ ", " +data.list[1].SGG_NM + ", " +data.list[2].SGG_NM + "</strong>입니다" +
						"")
				
				dn7_subSGG_CD1 = data.list[0].SGG_CD
				dn7_subSGG_CD2 = data.list[1].SGG_CD
				dn7_subSGG_CD3 = data.list[2].SGG_CD
				dn7_subSGG_NM1 = data.list[0].SGG_NM 
				dn7_subSGG_NM2 = data.list[1].SGG_NM 
				dn7_subSGG_NM3 = data.list[2].SGG_NM 
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	/* 검색지역 내비게이션 검색 유형 */
	ai_chart_init_69 : function(params){
 		params.qid = "LN_03_01_076";
 		params.dnname = "내비게이션 검색 유형";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null && params.chartId51 == null) {
					params.chartId51 = 'chart_51'
				}else {
					params.chartId51 = params.chartId51
				}
				
				if(typeof callBackChart.callBackChart_51 != 'undefined')
		        {
					chartRegParam[params.chartId51] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_51(data, '', params.chartId51); //차트 콜백함수를 불러준다.
		        }
				
			},
    		complete: function(data) {
    			//paramAll.push(deepCopy(params));
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	/* 유사지역 내비게이션 검색 유형 */
	ai_chart_init_70 : function(params, value2){
 		params.qid = "LN_03_01_076";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null && params.chartId52 == null) {
					if(value2 == undefined) {
						params.chartId52 = 'chart_52'
					} else {
						params.chartId52 = 'chart_52_02'
					}
				}else {
					params.chartId52 = params.chartId52
				}
				
				
				if(typeof callBackChart.callBackChart_52 != 'undefined')
	            {
					params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
					if( params.genNaviSggCd != 'undefined' ){
						chartRegParam[params.chartId52] = $.extend({}, params, { SGG_CD2 : params.genNaviSggCd} ); // 조회시 사용한 매개변수 Object 에 저장	
					}else{
						chartRegParam[params.chartId52] = $.extend({}, params); // 조회시 사용한 매개변수 Object 에 저장
					}
					
					callBackChart.callBackChart_52(data, '', params.chartId52); //차트 콜백함수를 불러준다.
	            }
				
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	/*연관 지역 탭*/
	ai_chart_init_52 : function(params){
		if(params.yearOverGlobal == 'Y'){
			params.qid = "LN_03_02_059";
		}else{
			params.qid = "LN_03_01_059";
		}
 		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				$("#tabPanel73").empty();
			},
			success: function(data) {
				$("#tabPanel73").empty();
				var infoTxt = []
				var divTxt = [' 증가', ' 증가', ' 증가', ' 증가', ' 증가', ' 증가']
				
				var SRCH_SIDO_NM = $('#sggNm').val();
				
				if(SRCH_SIDO_NM == '세종특별자치시 세종특별자치시'){
					SRCH_SIDO_NM = '세종특별자치시'
				}
				
				let listInArray = new Array(3);
				let listOutArray = new Array(3);
				
				for(let i=0; i<data.list.length; i++){
					
					if( typeof(data.list[i].SRCH_PER)!=='number' && !Boolean(data.list[i].SRCH_PER) ){
						infoTxt[i] = "데이터 미존재";
					} else {
						
						var SIDO_NM = ''
						if($('#sggCd').val().length == 2){
							SIDO_NM = data.list[i]. SIDO_NM
						}else{
							SIDO_NM = data.list[i]. SIDO_NM + " " + data.list[i]. SGG_NM
						}
						
						if(data.list[i].SRCH_PER<0){
							divTxt[i] = ' 감소'
						}
						if(i<3){
							
							//if(i <2){
							//	infoTxt[i] = SIDO_NM + "(" + Math.abs(data.list[i].SRCH_PER)+ "%" + divTxt[i] + "), "
							//}else{
								infoTxt[i] = SIDO_NM + "(" + Math.abs(data.list[i].SRCH_PER)+ "%" + divTxt[i] + ")"
						//	}
						}else{
							//if(i <5){
							//	infoTxt[i] = SIDO_NM + "(" + Math.abs(data.list[i].SRCH_PER)+ "%" + divTxt[i] + "), "
							//}else{
								infoTxt[i] = SIDO_NM + "(" + Math.abs(data.list[i].SRCH_PER)+ "%" + divTxt[i] + ")"
							//}
						}
						
					}	
					
				}
				
				if(params.yearOverGlobal == "Y"){
					$('#tabPanel73').html(SRCH_SIDO_NM + "의 조회기간 평균 유입/유출 변동률이 가장 높은 지역은 <strong class='fw500'>(유입) " + infoTxt[0] + infoTxt[1] + infoTxt[2] + "</strong> 순이며 " +
							"<strong class='fw500'> (유출) " + infoTxt[3] + infoTxt[4] + infoTxt[5] +"</strong> 순입니다.")
				}else{
					
					let copy1 = infoTxt.slice(0, 3);
					let copy2 = infoTxt.slice(3, 6);
					let resultArray = null;
					
					$('#tabPanel73').append(SRCH_SIDO_NM + "의 전년 동기 대비 유입/유출 변동률이 가장 높은 지역은 ");
					
					if( copy1.length > 0 ){
						resultArray = copy1.reduce( (ac, v) => ac.includes(v) ? ac : [...ac, v], []); // 중복 데이터 제거 
						if( resultArray.length === 1 && resultArray.toString() === '데이터 미존재' ){
							$('#tabPanel73').append("<strong class='fw500'>(유입) " + resultArray.toString() + "</strong> 하고 " );
						} else {
							$('#tabPanel73').append("<strong class='fw500'>(유입) " + copy1.join(', ') + "</strong> 순이며 " );
						}
					}else {
						$('#tabPanel73').append("<strong class='fw500'>(유입) " + "데이터 미존재" + "</strong> 하고 " )
					}
					
					if( copy2.length > 0 ){
						resultArray = copy2.reduce( (ac, v) => ac.includes(v) ? ac : [...ac, v], []); // 중복 데이터 제거 
						if( resultArray.length === 1 && resultArray.toString() === '데이터 미존재' ){
							$('#tabPanel73').append("<strong class='fw500'> (유출) " + resultArray.toString() + "</strong> 합니다." );
						} else {
							$('#tabPanel73').append("<strong class='fw500'> (유출) " + copy2.join(', ') + "</strong> 순입니다." );
						}
					}else {
						$('#tabPanel73').append("<strong class='fw500'> (유출) " + "데이터 미존재" + "</strong> 합니다." )
					}
					
					//$('#tabPanel73').html(SRCH_SIDO_NM + "의 전년 동기 대비 유입/유출 변동률이 가장 높은 지역은 <strong class='fw500'>(유입) " + infoTxt[0] + infoTxt[1] + infoTxt[2] + "</strong> 순이며 " +
					//		"<strong class='fw500'> (유출) " + infoTxt[3] + infoTxt[4] + infoTxt[5] +"</strong> 순입니다.")
				}
			},
    		complete: function(data) {
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_10 : function(params){
		params.qid = "LN_04_01_010_999";
		params.dnname = "유입 출발지 - 유출 목적지 분포";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				if(typeof callBackChart.callBackChart_10 != 'undefined'){
					$("#tabPanel71").empty();
					$("#tabPanel72").empty();
				}
			},
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId10 = 'chart_10';
				}else {
					params.chartId10 = params.chartId;
				}
				if (params.chartId2 == null ) {
					params.chartId11 = 'chart_11';
				}else {
					params.chartId11 = params.chartId2;
				}
				if (params.chartId3 == null ) {
					params.chartId12 = 'chart_12';
				}else {
					params.chartId12 = params.chartId3;
				}
				if (params.inObjDist == null) {
					params.inObjDistId = 'inObjDist';
				}else {
					params.inObjDistId = params.inObjDist;
				}
				if (params.outObjDist == null){
					params.outObjDistId = 'outObjDist';
				}else {
					params.outObjDistId = params.outObjDist;
				}
				if(typeof callBackChart.callBackChart_10 != 'undefined')
	            {
					$("#tabPanel71").empty();
					$("#tabPanel72").empty();
					
				    var DSTR_REGN_DTL_NM = "";
				    var DPTR_REGN_DTL_NM = "";
				    var DSTR_REGN_DTL_CD = "";
				    var DPTR_REGN_DTL_CD = "";
				    
				    if(isNull(data.list) || data.list.length ==0 ) {
				    	localarea_beta.ai_chart_init_11(params);
				    	localarea_beta.ai_chart_init_12(params);				    	
				    }else {
				    	$.each(data.list, function (index, item) {
			   				if(index <3){
			   					if(index ==0){
			   						var para = {  
			   								SGG_CD  : params.SGG_CD,
			   								SGG_CD2  : item.TAR_SGG_CD, 
			        	   					SGG_NM : params.SGG_NM,
			        	   					SGG_NM2 : item.FROM_NM,
			        	   					BASE_YM1 : params.BASE_YM1, 
			          	  			        BASE_YM2 : params.BASE_YM2, 
			          	  			        tabDiv : params.tabDiv, 
			        		                srchAreaDate : params.srchAreaDate,
			        		                chartId2 : params.chartId11
			        				};	  
			   						localarea_beta.ai_chart_init_11(para); 
			   				  	    params.dnname = "유입 목적지 유형 분포";
			   						paramAll.push(deepCopy(params));
			   						var labelText = "'<span class=\"ft-blue \">"+item.FROM_NM + '</span> ▶ ' + item.TO_NM;
			   						if(params.divLoadType != "mydatalab"){
			   							document.getElementById(params.inObjDistId).innerHTML = labelText+"' <span class=\" ft-blue \">유입</span> 목적지 유형 분포";
			   						}
			   						dn_SGG_CD2_IN = item.TAR_SGG_CD // 초기 다운로드 유출 시군구 코드
			   					}
			   						
				   				if(index < 2){
				   					DPTR_REGN_DTL_NM += item.FROM_NM +", "; 
				   					DPTR_REGN_DTL_CD += item.TAR_SGG_CD+", ";
				   				}else{
				   				    DPTR_REGN_DTL_NM += item.FROM_NM;  
				   				    DPTR_REGN_DTL_CD += item.TAR_SGG_CD;
				   				}
			   				}
			      		});
						
			   			$.each(data.list, function (index, item) {
			   				if(params.SGG_CD.length == 2){
			   					if(index > 15 && index < 19){
				   					if (index == 16){
				   						var para = {  
				   								SGG_CD  : params.SGG_CD,
				   								SGG_CD2  : item.TAR_SGG_CD, 
				        	   					SGG_NM : params.SGG_NM,
				        	   					SGG_NM2 : item.TO_NM,
				        	   					BASE_YM1 : params.BASE_YM1, 
				          	  			        BASE_YM2 : params.BASE_YM2, 
				          	  			        tabDiv : params.tabDiv, 
				        		                srchAreaDate : params.srchAreaDate,
				        		                chartId3 : params.chartId12
				        				};	  
				   						localarea_beta.ai_chart_init_12(para); 
				   				  	    params.dnname = "유출 목적지 유형 분포";
				   						paramAll.push(deepCopy(params));
				   						var labelText = "'"+item.FROM_NM + ' ▶ ' + '<span class=\"ft-blue\">'+item.TO_NM +'</span>';
				   						// document.getElementById(params.outObjDistId).innerHTML = labelText+"' <span class=\" ft-blue \">유출</span> 목적지 유형 분포";
				   						if(params.divLoadType != "mydatalab"){
				   							document.getElementById(params.outObjDistId).innerHTML = labelText+"' <span class=\" ft-blue \">유출</span> 목적지 유형 분포";
				   						}
				   						dn_SGG_CD2_OUT = item.TAR_SGG_CD // 초기 다운로드 유출 시군구 코드
				   					}
					   				if(index < 18){
					   					DSTR_REGN_DTL_NM += item.TO_NM + " , ";   
					   					DSTR_REGN_DTL_CD += item.TAR_SGG_CD+", ";
					   				}else{
					   					DSTR_REGN_DTL_NM += item.TO_NM ;   
					   					DSTR_REGN_DTL_CD += item.TAR_SGG_CD;
					   				}
				   				}
			   				}
			   			    else if(params.SGG_CD.length == 5){
			   			    	if(index > 19 && index < 23){
				   					if (index == 20){

				   						var para = {  
				   								SGG_CD  : params.SGG_CD,
				   								SGG_CD2  : item.TAR_SGG_CD, 
				        	   					SGG_NM : params.SGG_NM,
				        	   					SGG_NM2 : item.TO_NM,
				        	   					BASE_YM1 : params.BASE_YM1, 
				          	  			        BASE_YM2 : params.BASE_YM2, 
				          	  			        tabDiv : params.tabDiv, 
				        		                srchAreaDate : params.srchAreaDate,
				        		                chartId3 : params.chartId12
				        				};	  
				   						localarea_beta.ai_chart_init_12(para); 
				   				  	    params.dnname = "유출 목적지 유형 분포";
				   						paramAll.push(deepCopy(params));
//				   						var labelText = "'"+item.FROM_NM + ' ▶ ' + item.TO_NM;
				   						var labelText = "'"+item.FROM_NM + ' ▶ ' + '<span class=\"ft-blue\">'+item.TO_NM +'</span>';
				   						// document.getElementById(params.outObjDistId).innerHTML = labelText+"' <span class=\" ft-blue \">유출</span> 목적지 유형 분포";
				   						if(params.divLoadType != "mydatalab"){
				   							document.getElementById(params.outObjDistId).innerHTML = labelText+"' <span class=\" ft-blue \">유출</span> 목적지 유형 분포";
				   						}
				   						
				   						dn_SGG_CD2_OUT = item.TAR_SGG_CD // 초기 다운로드 유출 시군구 코드
				   					}
					   				if(index < 22){
					   					DSTR_REGN_DTL_NM += item.TO_NM + " , ";   
					   					DSTR_REGN_DTL_CD += item.TAR_SGG_CD+", ";
					   				}else{
					   					DSTR_REGN_DTL_NM += item.TO_NM ;   
					   					DSTR_REGN_DTL_CD += item.TAR_SGG_CD;
					   				}
				   				}
			   				}
			   				
			      		});
				    }
		   			
		   			chartRegParam[params.chartId10] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
		   			callBackChart.callBackChart_10(data, '', params.chartId10, params.chartId11, params.chartId12, params.inObjDistId, params.outObjDistId, params.BASE_YM1, params.BASE_YM2, params.srchAreaDate); //차트 콜백함수를 불러준다.
					
					//2번째 카드에서 출력할 radio에 필요한 지역 코드와 지역명을 전달하며 마이데이터랩에서는 에러가 발생하므로 예외처리
					try{ 
						inOutRadioList(DPTR_REGN_DTL_NM, DPTR_REGN_DTL_CD, "in");
						inOutRadioList(DSTR_REGN_DTL_NM, DSTR_REGN_DTL_CD, "out");
					}catch(e){
						
					}
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_11 : function(params){
		params.qid = "LN_03_01_011";
		params.dnname = "유입 목적지 유형 분포";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				if (params.chartId2 == null ) {	
					$("#tabPanel71").empty();
				}
			},
			success: function(data) {
				
				var SIDO_NM = params.SGG_NM
				if(params.SGG_NM == '세종특별자치시 세종특별자치시'){
					SIDO_NM = '세종특별자치시'
				}
				
				if(params.SGG_NM2 == '세종특별자치시 세종특별자치시'){
					params.SGG_NM2 = '세종특별자치시'
				}
				
				if (params.chartId2 == null ) {
					params.chartId11 = 'chart_11'
				}else {
					params.chartId11 = params.chartId2
				}
				if(typeof callBackChart.callBackChart_11 != 'undefined')
	            {
					chartRegParam[params.chartId11] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_11(data, '', params.chartId11); //차트 콜백함수를 불러준다.
	            }
				
				var rowLength = 0;
				var dptrRegnCheck = 0;
				var dptrRegnNmList = []
				
				for(let i=0; i<data.list.length; i++){
					if(dptrRegnCheck==0){
						dptrRegnNmList[dptrRegnCheck] = data.list[i].DPTR_REGN_NM
						dptrRegnCheck++
					}else {
						if(dptrRegnNmList[dptrRegnCheck-1] != data.list[i].DPTR_REGN_NM){
							dptrRegnNmList[dptrRegnCheck] = data.list[i].DPTR_REGN_NM
							dptrRegnCheck++
						}
					}
				}
				if(params.chartId11 === 'chart_11' ) {	
					$("#tabPanel71").html(SIDO_NM + "의 1순위 유입지역은 " + params.SGG_NM2 + "이며 주 유입 카테고리는 " +
						"<strong class='fw500'>" +dptrRegnNmList[0] + ", " +dptrRegnNmList[1] + ", " +dptrRegnNmList[2] + "</strong> 순입니다.");
				}
				
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_12 : function(params){
		params.qid = "LN_03_01_012";
		params.dnname = "유출 목적지 유형 분포";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				if (params.chartId3 == null ) {
					$("#tabPanel72").empty(); 
				}
			},
			success: function(data) {
				var SIDO_NM = params.SGG_NM
				if(params.SGG_NM == '세종특별자치시 세종특별자치시'){
					SIDO_NM = '세종특별자치시'
				}
				
				if(params.SGG_NM2 == '세종특별자치시 세종특별자치시'){
					params.SGG_NM2 = '세종특별자치시'
				}
				
				if (params.chartId3 == null ) {
					params.chartId12 = 'chart_12'
				}else {
					params.chartId12 = params.chartId3
				}
				if(typeof callBackChart.callBackChart_12 != 'undefined')
	            {
					chartRegParam[params.chartId12] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_12(data, '', params.chartId12); //차트 콜백함수를 불러준다.
	            }
				
				var rowLength = 0;
				var dptrRegnCheck = 0;
				var dptrRegnNmList = []
				
				for(let i=0; i<data.list.length; i++){
					if(dptrRegnCheck==0){
						dptrRegnNmList[dptrRegnCheck] = data.list[i].DPTR_REGN_NM
						dptrRegnCheck++
					}else {
						if(dptrRegnNmList[dptrRegnCheck-1] != data.list[i].DPTR_REGN_NM){
							dptrRegnNmList[dptrRegnCheck] = data.list[i].DPTR_REGN_NM
							dptrRegnCheck++
						}
					}
				}
				
				if(params.chartId12 === 'chart_12'){
					$("#tabPanel72").html(SIDO_NM + "의 1순위 유출지역은 " + params.SGG_NM2 + "이며 주 유출 카테고리는 " +
						"<strong class='fw500'>" +dptrRegnNmList[0] + ", " +dptrRegnNmList[1] + ", " +dptrRegnNmList[2] + "</strong> 순입니다.");
				}
				
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},	
	ai_chart_init_13 : function(params){
		params.qid = "LN_03_01_013";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId13 = 'chart_13'
				}else {
					params.chartId13 = params.chartId
				}
				if(typeof callBackChart.callBackChart_13 != 'undefined')
	            {
					chartRegParam[params.chartId13] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_13(data, '', params.chartId13); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},	
	ai_chart_init_14 : function(params){
		params.qid = "LN_03_01_014";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId14 = 'chart_14'
				}else {
					params.chartId14 = params.chartId
				}
				if(typeof callBackChart.callBackChart_14 != 'undefined')
	            {
					chartRegParam[params.chartId14] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_14(data, '', params.chartId14); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},	
	ai_chart_init_58 : function(params, value2){
		if(params.yearOverYn == 'Y'){
			params.qid = "LN_03_02_065";
		}else{
			params.qid = "LN_03_01_065";
		}
		params.dnname = "전년 동기 대비 유입 증감";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				if(value2 == undefined) {
					$("#tabPanel74").empty();
				} 
			},
			success: function(data) {
				
				if (params.chartId == null ) {
					if(value2 == undefined) {
						params.chartId46 = 'chart_46'
					} else {
						params.chartId46 = 'chart_46_02'
					}
				}else {
					params.chartId46 = chart_46
				}
				
				/*if(typeof callBackChart.callBackChart_46 != 'undefined')
	            {
					chartRegParam[params.chartId46] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_46(data, params, params.chartId46); //차트 콜백함수를 불러준다.
	            }*/
				
				var textData = data
				
				if(isNull(textData.list) || textData.list.length == 0) {
					
				}else {
					textData.list.sort((a, b) => Math.abs(b.SPPY_SRCH_PER) - Math.abs(a.SPPY_SRCH_PER))
					
					var textList = []
					var divList = [' 증가', ' 증가', ' 증가']
					
					for(let i=0; i<3; i++){
						
						if( typeof(data.list[i].SPPY_SRCH_PER)!=='number' &&  !Boolean(data.list[i].SPPY_SRCH_PER) ){
							textList[i] = "데이터 미존재";
						} else {
							
							/*if(i<2){
								if(textData.list[i].SPPY_SRCH_PER<0){
									divList[i] = ' 감소'
								}
								textList[i] =  textData.list[i].MCLS_NM+ "(" + Math.abs(textData.list[i].SPPY_SRCH_PER) + "%"+ divList[i] + "), "
							}else{
							*/	
								if(textData.list[i].SPPY_SRCH_PER<0){
									divList[i] = ' 감소';
								}
								textList[i] =  textData.list[i].MCLS_NM+ "(" + Math.abs(textData.list[i].SPPY_SRCH_PER) + "%"+ divList[i] + ")";
							//}
							
						}
						
						/*if(i<2){
							if(textData.list[i].SPPY_SRCH_PER<0){
								divList[i] = ' 감소'
							}
							textList[i] =  textData.list[i].MCLS_NM+ "(" + Math.abs(textData.list[i].SPPY_SRCH_PER) + "%"+ divList[i] + "), "
						}else{
							
							if(textData.list[i].SPPY_SRCH_PER<0){
								divList[i] = ' 감소'
							}
							textList[i] =  textData.list[i].MCLS_NM+ "(" + Math.abs(textData.list[i].SPPY_SRCH_PER) + "%"+ divList[i] + ")"
						}*/
					}
					if(value2 == undefined) {
						$("#tabPanel74").empty();
						
						if(params.yearOverYn == "Y"){
							$("#mlcsInObjDist").html("<span class='ft-blue'>"+params.SGG_NM2+"</span>" + " ▶ " + params.SGG_NM + " 조회기간 평균 <span class='ft-blue'>유입</span> 증감" )
							$("#tabPanel74").html("조회기간 평균 "+params.SGG_NM2 + "에서 " + params.SGG_NM + "(으)로의 평균 유입 목적지 변동률은 <strong class='fw500'>" +
								" " + textList[0] + textList[1] + textList[2] + "</strong> 순입니다.")
						}else{
							
							$('#tabPanel74').append("전년 동기 대비 "+params.SGG_NM2 + "에서 " + params.SGG_NM + "(으)로의 유입 목적지 변동률은 ");
							
							let resultArray = textList.reduce( (ac, v) => ac.includes(v) ? ac : [...ac, v], []); // 중복 데이터 제거 
							if( resultArray.length === 1 && resultArray.toString() === '데이터 미존재' ){
								$("#mlcsInObjDist").html("<span class='ft-blue'>"+params.SGG_NM2+"</span>" + " ▶ " + params.SGG_NM + " 전년 동기 대비 <span class='ft-blue'>유입</span> 증감" );
								$('#tabPanel74').append("<strong class='fw500'>" + resultArray.toString() + "</strong> 합니다." );
								data.list = {}; // 챠트 데이터 초기화
							} else {
								$("#mlcsInObjDist").html("<span class='ft-blue'>"+params.SGG_NM2+"</span>" + " ▶ " + params.SGG_NM + " 전년 동기 대비 <span class='ft-blue'>유입</span> 증감" );
								$('#tabPanel74').append("<strong class='fw500'>" + textList.join(', ') + "</strong> 순입니다." );
							}
							
							// 챠트 그리기
							if(typeof callBackChart.callBackChart_46 != 'undefined')
				            {
								chartRegParam[params.chartId46] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
								callBackChart.callBackChart_46(data, params, params.chartId46); //차트 콜백함수를 불러준다.
				            }
							
							//$("#mlcsInObjDist").html("<span class='ft-blue'>"+params.SGG_NM2+"</span>" + " ▶ " + params.SGG_NM + " 전년 동기 대비 <span class='ft-blue'>유입</span> 증감" )
							//$("#tabPanel74").html("전년 동기 대비 "+params.SGG_NM2 + "에서 " + params.SGG_NM + "(으)로의 유입 목적지 변동률은 <strong class='fw500'>" +
							//	" " + textList[0] + textList[1] + textList[2] + "</strong> 순입니다.")
						}
					} else{ // 비교지역 설정 부분 
						if(params.yearOverYn == "Y"){
							$("#mlcsInObjDist2").html("<span class='ft-blue'>"+params.SGG_NM2+"</span>" + " ▶ " + params.SGG_NM + " 조회기간 평균 <span class='ft-blue'>유입</span> 증감" );
						}else{
							
							for(let i=0; i<3; i++){
								if( typeof(data.list[i].SPPY_SRCH_PER)!=='number' &&  !Boolean(data.list[i].SPPY_SRCH_PER) ){
									textList[i] = "데이터 미존재";
								} else {
									if(textData.list[i].SPPY_SRCH_PER<0){
										divList[i] = ' 감소'
									}
									textList[i] =  textData.list[i].MCLS_NM+ "(" + Math.abs(textData.list[i].SPPY_SRCH_PER) + "%"+ divList[i] + ")"
								}
							}
							
							let resultArray = textList.reduce( (ac, v) => ac.includes(v) ? ac : [...ac, v], []); // 중복 데이터 제거 
							if( resultArray.length === 1  && resultArray.toString() === '데이터 미존재' ){
								$("#mlcsInObjDist2").html("<span class='ft-blue'>"+params.SGG_NM2+"</span>" + " ▶ " + params.SGG_NM + " 전년 동기 대비 <span class='ft-blue'>유입</span> 증감" );
								data.list = {}; // 챠트 데이터 초기화
							} else {
								$("#mlcsInObjDist2").html("<span class='ft-blue'>"+params.SGG_NM2+"</span>" + " ▶ " + params.SGG_NM + " 전년 동기 대비 <span class='ft-blue'>유입</span> 증감" );
							}
							
							// 챠트 그리기
							if(typeof callBackChart.callBackChart_46 != 'undefined')
				            {
								chartRegParam[params.chartId46] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
								callBackChart.callBackChart_46(data, params, params.chartId46); //차트 콜백함수를 불러준다.
				            }
						}
						
					}
				}
				
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_59 : function(params, value2){
		if(params.yearOverYn == 'Y'){
			params.qid = "LN_03_02_065";
		}else{
			params.qid = "LN_03_01_065";
		}
		params.dnname = "전년 동기 대비 유입 증감";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend: function() {
				if(value2 == undefined) {
					$("#tabPanel75").empty();
				} 
			},
			success: function(data) {

				if (params.chartId == null ) {
					if(value2 == undefined) {
						params.chartId47 = 'chart_47'
					} else {
						params.chartId47 = 'chart_47_02'
					}
				}else {
					params.chartId47 = chart_47
				}
				
				/*if(typeof callBackChart.callBackChart_47 != 'undefined')
	            {
					chartRegParam[params.chartId47] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_47(data, params, params.chartId47); //차트 콜백함수를 불러준다.
	            }*/
				
				var textData = data
				
				if(isNull(textData.list) || textData.list.length == 0) {
					
				}else {					
					textData.list.sort((a, b) => Math.abs(b.SPPY_SRCH_PER) - Math.abs(a.SPPY_SRCH_PER))
					
					var textList = []
					var divList = [' 증가', ' 증가', ' 증가']
					
					for(let i=0; i<3; i++){
						
						if( typeof(data.list[i].SPPY_SRCH_PER)!=='number' && !Boolean(data.list[i].SPPY_SRCH_PER) ){
							textList[i] = "데이터 미존재";
						} else {
							
							/*if(i<2){
								if(textData.list[i].SPPY_SRCH_PER<0){
									divList[i] = ' 감소'
								}
								textList[i] =  textData.list[i].MCLS_NM+ "(" + Math.abs(textData.list[i].SPPY_SRCH_PER) + "%"+ divList[i] + "), "
							}else{
							*/	
								if(textData.list[i].SPPY_SRCH_PER<0){
									divList[i] = ' 감소'
								}
								textList[i] =  textData.list[i].MCLS_NM+ "(" + Math.abs(textData.list[i].SPPY_SRCH_PER) + "%"+ divList[i] + ")"
							//}
							
						}
						
						/*if(i<2){
							if(textData.list[i].SPPY_SRCH_PER<0){
								divList[i] = ' 감소'
							}
							textList[i] =  textData.list[i].MCLS_NM+ "(" + Math.abs(textData.list[i].SPPY_SRCH_PER) + "%"+ divList[i] + "), "
						}else{
							if(textData.list[i].SPPY_SRCH_PER<0){
								divList[i] = ' 감소'
							}
							textList[i] =  textData.list[i].MCLS_NM+ "(" + Math.abs(textData.list[i].SPPY_SRCH_PER) + "%"+ divList[i] + ")"
						}*/
					}
					if(value2 == undefined) {
										
						$("#tabPanel75").empty();
						
						if(params.yearOverYn == "Y"){
							$("#mlcsOutObjDist").html(params.SGG_NM + " ▶ " + "<span class='ft-blue'>"+params.SGG_NM2+"</span>" + " 조회기간 평균 <span class='ft-blue'>유출</span> 증감" )
							$("#tabPanel75").html("조회기간 평균 "+params.SGG_NM + "에서 " + params.SGG_NM2 + "(으)로의 평균 유출 목적지 변동률은 <strong class='fw500'>" +
									" " + textList[0] + textList[1] + textList[2] + "</strong> 순입니다.")
						}else{
							
							$('#tabPanel75').append("전년 동기 대비 "+params.SGG_NM + "에서 " + params.SGG_NM2 + "(으)로의 유출 목적지 변동률은 ");
							let resultArray = textList.reduce( (ac, v) => ac.includes(v) ? ac : [...ac, v], []); // 중복 데이터 제거 
							if( resultArray.length === 1 && resultArray.toString() === '데이터 미존재' ){
								$("#mlcsOutObjDist").html(params.SGG_NM + " ▶ " + "<span class='ft-blue'>"+params.SGG_NM2+"</span>" + " 전년 동기 대비 <span class='ft-blue'>유출</span> 증감" );
								$('#tabPanel75').append("<strong class='fw500'>" + resultArray.toString() + "</strong> 합니다." );
								data.list = {}; // 챠트 데이터 초기화
							} else {
								$("#mlcsOutObjDist").html(params.SGG_NM + " ▶ " + "<span class='ft-blue'>"+params.SGG_NM2+"</span>" + " 전년 동기 대비 <span class='ft-blue'>유출</span> 증감" );
								$('#tabPanel75').append("<strong class='fw500'>" + textList.join(', ') + "</strong> 순입니다." );
							}
							
							// 챠트 그리기
							if(typeof callBackChart.callBackChart_47 != 'undefined')
				            {
								chartRegParam[params.chartId47] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장==
								callBackChart.callBackChart_47(data, params, params.chartId47); //차트 콜백함수를 불러준다.
				            }
							
							//$("#mlcsOutObjDist").html(params.SGG_NM + " ▶ " + "<span class='ft-blue'>"+params.SGG_NM2+"</span>" + " 전년 동기 대비 <span class='ft-blue'>유출</span> 증감" )
							//$("#tabPanel75").html("전년 동기 대비 "+params.SGG_NM + "에서 " + params.SGG_NM2 + "(으)로의 유출 목적지 변동률은 <strong class='fw500'>" +
							//		" " + textList[0] + textList[1] + textList[2] + "</strong> 순입니다.")
						}
					} else { // 비교지역 설정 부분 
						if(params.yearOverYn == "Y"){
							$("#mlcsOutObjDist2").html(params.SGG_NM + " ▶ " + "<span class='ft-blue'>"+params.SGG_NM2+"</span>" + " 조회기간 평균 <span class='ft-blue'>유출</span> 증감" )
						}else{
							
							for(let i=0; i<3; i++){
								if( typeof(data.list[i].SPPY_SRCH_PER)!=='number' && !Boolean(data.list[i].SPPY_SRCH_PER) ){
									textList[i] = "데이터 미존재";
								} else {
									if(textData.list[i].SPPY_SRCH_PER<0){
										divList[i] = ' 감소'
									}
									textList[i] =  textData.list[i].MCLS_NM+ "(" + Math.abs(textData.list[i].SPPY_SRCH_PER) + "%"+ divList[i] + ")"
								}
							}
							
							let resultArray = textList.reduce( (ac, v) => ac.includes(v) ? ac : [...ac, v], []); // 중복 데이터 제거 
							if( resultArray.length === 1 && resultArray.toString() === '데이터 미존재' ){
								$("#mlcsOutObjDist2").html(params.SGG_NM + " ▶ " + "<span class='ft-blue'>"+params.SGG_NM2+"</span>" + " 전년 동기 대비 <span class='ft-blue'>유출</span> 증감"  );
								data.list = {}; // 챠트 데이터 초기화
							} else {
								$("#mlcsOutObjDist2").html(params.SGG_NM + " ▶ " + "<span class='ft-blue'>"+params.SGG_NM2+"</span>" + " 전년 동기 대비 <span class='ft-blue'>유출</span> 증감"  );
							}
							
							// 챠트 그리기
							if(typeof callBackChart.callBackChart_47 != 'undefined')
				            {
								chartRegParam[params.chartId47] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장==
								callBackChart.callBackChart_47(data, params, params.chartId47); //차트 콜백함수를 불러준다.
				            }
							
							//$("#mlcsOutObjDist2").html(params.SGG_NM + " ▶ " + "<span class='ft-blue'>"+params.SGG_NM2+"</span>" + " 전년 동기 대비 <span class='ft-blue'>유출</span> 증감" )
						}
					}
				}
			}, 
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    
				
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_60 : function(params){
 		params.qid = "LN_03_01_066";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				
				var SIDO_NM = params.SGG_NM
				if(params.SGG_NM == '세종특별자치시 세종특별자치시'){
					SIDO_NM = '세종특별자치시'
				}
				
				if(params.SGG_NM2 == '세종특별자치시 세종특별자치시'){
					params.SGG_NM2 = '세종특별자치시'
				}
				
				$("#inMclsPurposeDist").html("<span class='ft-blue'>"+params.SGG_NM2+"</span>" +  " ▶ " + params.SGG_NM + " 주 <span class='ft-blue'>유입</span> 방문 목적지")
				
				$("#inHeadList").empty();
				$("#inRowList").empty();
				
				var rowLength = 0;
				var mclsCheck = 0;
				var mclsList = []
				
				for(let i=0; i<data.list.length; i++){
					if(mclsCheck==0){
						mclsList[mclsCheck] = data.list[i].MCLS_NM
						mclsCheck++
					}else {
						if(mclsList[mclsCheck-1] != data.list[i].MCLS_NM){
							mclsList[mclsCheck] = data.list[i].MCLS_NM
							mclsCheck++
						}
					}
					
					if(data.list[i].RANK_NUM > rowLength){
						rowLength = data.list[i].RANK_NUM
					}
				}
			
				var tdList1 = [];
				var tdList2 = [];
				var tdList3 = [];
				
				for(let i=0; i<data.list.length; i++){
					if(mclsList[0] == data.list[i].MCLS_NM){
						tdList1.push(data.list[i].DSTN_NM)
					}else if(mclsList[1] == data.list[i].MCLS_NM){
						tdList2.push(data.list[i].DSTN_NM)
					}else if(mclsList[2] == data.list[i].MCLS_NM){
						tdList3.push(data.list[i].DSTN_NM)
					}
				}
				
				$("#inHeadList").append('<th class="align-middle">순위</th>');
				$("#inHeadList").append('<th class="align-middle">'+mclsList[0]+'</th>');
				$("#inHeadList").append('<th class="align-middle">'+mclsList[1]+'</th>');
				$("#inHeadList").append('<th class="align-middle">'+mclsList[2]+'</th>');
				
					
				for(let i=0; i<rowLength; i++){
					tdList1[i] === undefined ? tdList1[i] = "" : "" 
					tdList2[i] === undefined ? tdList2[i] = "" : ""
					tdList3[i] === undefined ? tdList3[i] = "" : ""

					$("#inRowList").append("<tr> " +
							"<td>"+ parseInt(i+1) +"</td>" +
						"<td title=" +tdList1[i]+ ">"+tdList1[i] +" </td>" +
						"<td title=" +tdList2[i]+ ">"+tdList2[i] +" </td>" +
						"<td title=" +tdList3[i]+ ">"+tdList3[i] +" </td>" +
						"</tr>"
					)
				}
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},	
	ai_chart_init_61 : function(params){
 		params.qid = "LN_03_01_066";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				var SIDO_NM = params.SGG_NM
				if(params.SGG_NM == '세종특별자치시 세종특별자치시'){
					SIDO_NM = '세종특별자치시'
				}
				
				if(params.SGG_NM2 == '세종특별자치시 세종특별자치시'){
					params.SGG_NM2 = '세종특별자치시'
				}
				
				$("#outMclsPurposeDist").html(params.SGG_NM +  " ▶ " + "<span class='ft-blue'>"+params.SGG_NM2+"</span>" + " 주 <span class='ft-blue'>유출</span> 방문 목적지")
				
				$("#outHeadList").empty();
				$("#outRowList").empty();
				
				var rowLength = 0;
				var mclsCheck = 0;
				var mclsList = []
				
				for(let i=0; i<data.list.length; i++){
					if(mclsCheck==0){
						mclsList[mclsCheck] = data.list[i].MCLS_NM
						mclsCheck++
					}else {
						if(mclsList[mclsCheck-1] != data.list[i].MCLS_NM){
							mclsList[mclsCheck] = data.list[i].MCLS_NM
							mclsCheck++
						}
					}
					
					if(data.list[i].RANK_NUM > rowLength){
						rowLength = data.list[i].RANK_NUM
					}
					
				}
			
				var tdList1 = [];
				var tdList2 = [];
				var tdList3 = [];
				
				for(let i=0; i<data.list.length; i++){
					if(mclsList[0] == data.list[i].MCLS_NM){
						tdList1.push(data.list[i].DSTN_NM)
					}else if(mclsList[1] == data.list[i].MCLS_NM){
						tdList2.push(data.list[i].DSTN_NM)
					}else if(mclsList[2] == data.list[i].MCLS_NM){
						tdList3.push(data.list[i].DSTN_NM)
					}
				}
				
				$("#outHeadList").append('<th class="align-middle">순위</th>');
				$("#outHeadList").append('<th class="align-middle">'+mclsList[0]+'</th>');
				$("#outHeadList").append('<th class="align-middle">'+mclsList[1]+'</th>');
				$("#outHeadList").append('<th class="align-middle">'+mclsList[2]+'</th>');
				
					
				for(let i=0; i<rowLength; i++){
					tdList1[i] === undefined ? tdList1[i] = "" : "" 
					tdList2[i] === undefined ? tdList2[i] = "" : ""
					tdList3[i] === undefined ? tdList3[i] = "" : ""

					$("#outRowList").append("<tr> " +
							"<td>"+ parseInt(i+1) +"</td>" +
						"<td title=" +tdList1[i]+ ">"+tdList1[i] +" </td>" +
						"<td title=" +tdList2[i]+ ">"+tdList2[i] +" </td>" +
						"<td title=" +tdList3[i]+ ">"+tdList3[i] +" </td>" +
						"</tr>"
					)
				}
				
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_45 : function(params){ 
 		params.qid = "LN_03_01_052";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId41 = 'chart_41'
				}else {
					params.chartId41 = params.chartId
				}
				if(typeof callBackChart.callBackChart_41 != 'undefined')
	            {
					chartRegParam[params.chartId41] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_41(data, params, params.chartId41); //차트 콜백함수를 불러준다.
	            }
			},
    	/*	complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},			*/	
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_45_01 : function(params){  
	    
 		params.qid = "LN_03_01_052_01";
	 		params.dnname = "숙박 유형별 방문자 비율(외지인)";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId41_01 = 'chart_41_01'
				}else {
					params.chartId41_01 = params.chartId
				}
				if(typeof callBackChart.callBackChart_41_01 != 'undefined')
	            { 
					chartRegParam[params.chartId41_01] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_41_01(data, params, params.chartId41_01); //차트 콜백함수를 불러준다.
	            }
			},
    /*		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},	*/			
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_45_02 : function(params){ 
 		params.qid = "LN_03_01_052_02";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId41_02 = 'chart_41_02'
				}else {
					params.chartId41_02 = params.chartId
				}
				if(typeof callBackChart.callBackChart_41_02 != 'undefined')
	            { 
					chartRegParam[params.chartId41_02] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_41_02(data, params, params.chartId41_02); //차트 콜백함수를 불러준다.
	            }
			},
    		/*complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},			*/	
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_46 : function(params){
 		params.qid = "LN_03_01_053";
		params.dnname = "숙박 목적지 유입 지역 분포";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId42 = 'chart_42'
				}else {
					params.chartId42 = params.chartId
				}
				if(typeof callBackChart.callBackChart_42 != 'undefined')
	            {
					chartRegParam[params.chartId42] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_42(data, '', params.chartId42); //차트 콜백함수를 불러준다.
	            }
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},			
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_47 : function(params){
 		params.qid = "LN_03_01_054";
		params.dnname = "숙박 목적지 검색건수";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId43 = 'chart_43'
				}else {
					params.chartId43 = params.chartId
				}
				if(typeof callBackChart.callBackChart_43 != 'undefined')
	            {
					chartRegParam[params.chartId43] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_43(data, params, params.chartId43); //차트 콜백함수를 불러준다.
	            }
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_05 : function(params){
	  	params.qid = "LN_03_01_005"; 
		params.dnname = "평균 체류시간 추이(외지인)";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId05 = 'chart_05'
				}else {
					params.chartId05 = params.chartId
				}
				if(typeof callBackChart.callBackChart_05 != 'undefined')
	            {
					chartRegParam[params.chartId05] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_05(data, params, params.chartId05); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_06 : function(params){
		params.qid = "LN_03_01_006";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId06 = 'chart_06'
				}else {
					params.chartId06 = params.chartId
				}
				if(typeof callBackChart.callBackChart_06 != 'undefined')
	            {
					chartRegParam[params.chartId06] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_06(data, '',params.chartId06); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_06_01 : function(params){
		params.qid = "LN_03_01_006_01";
		params.dnname = "숙박방문자 비율 추이(외지인)";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId06_01 = 'chart_06_01'
				}else {
					params.chartId06_01 = params.chartId
				}
				if(typeof callBackChart.callBackChart_06_01 != 'undefined')
	            {
					chartRegParam[params.chartId06_01] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_06_01(data, '',params.chartId06_01); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_06_02 : function(params){
		params.qid = "LN_03_01_006_02";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId06_02 = 'chart_06_02'
				}else {
					params.chartId06_02 = params.chartId
				}
				if(typeof callBackChart.callBackChart_06_02 != 'undefined')
	            {
					chartRegParam[params.chartId06_02] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_06_02(data, '',params.chartId06_02); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_07 : function(params){
		params.qid = "LN_03_01_007";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId07 = 'chart_07'
				}else {
					params.chartId07 = params.chartId
				}
				if(typeof callBackChart.callBackChart_07 != 'undefined')
	            {
					chartRegParam[params.chartId07] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_07(data, '', params.chartId07); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_07_01 : function(params){
		params.qid = "LN_03_01_007_01";
		params.dnname = "평균 체류시간 추이(외지인)";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId07_01 = 'chart_07_01'
				}else {
					params.chartId07_01 = params.chartId
				}
				if(typeof callBackChart.callBackChart_07_01 != 'undefined')
	            {
					chartRegParam[params.chartId07_01] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_07_01(data, '', params.chartId07_01); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_07_02 : function(params){
		params.qid = "LN_03_01_007_02";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId07_02 = 'chart_07_02'
				}else {
					params.chartId07_02 = params.chartId
				}
				if(typeof callBackChart.callBackChart_07_02 != 'undefined')
	            {
					chartRegParam[params.chartId07_02] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_07_02(data, '', params.chartId07_02); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_51 : function(params){
		var el = document.getElementById('chart_45');
	    maybeDisposeChart('chart_45');
	    
		if (el != null) {
			el.classList.add("loading");
		}
		
	 	params.qid = "LN_03_03_058";
 		params.dnname = "전국 대비 관광소비 추이_내국인";

	 	
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId45 = 'chart_45'
				}else {
					params.chartId45 = params.chartId
				}
				
				if(typeof callBackChart.callBackChart_45 != 'undefined'){
					chartRegParam[params.chartId45] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_45(data, params, params.chartId45); //차트 콜백함수를 불러준다.
	            }
				
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	
	ai_chart_init_51_01 : function(params){
		var el = document.getElementById('chart_45_01');
	    maybeDisposeChart('chart_45_01');
	    
		if (el != null) {
			el.classList.add("loading");
		}
		
	 	params.qid = "LN_03_03_058_01";
 		params.dnname = "전국 대비 관광소비 추이_현지인";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId2 == null ) {
					params.chartId45 = 'chart_45_01'
				}else {
					params.chartId45 = params.chartId
				}
				
				if(typeof callBackChart.callBackChart_45_01 != 'undefined'){
					chartRegParam[params.chartId45] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_45_01(data, params, params.chartId45); //차트 콜백함수를 불러준다.
	            }
				
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_51_02 : function(params){
		var el = document.getElementById('chart_45_02');
	    maybeDisposeChart('chart_45_02');
	    
		if (el != null) {
			el.classList.add("loading");
		}
		
	 	params.qid = "LN_03_03_058_02";
 		params.dnname = "전국 대비 관광소비 추이_외지인";

	 	
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId3 == null ) {
					params.chartId45 = 'chart_45_02'
				}else {
					params.chartId45 = params.chartId
				}
				
				if(typeof callBackChart.callBackChart_45_02 != 'undefined'){
					chartRegParam[params.chartId45] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_45_02(data, params, params.chartId45); //차트 콜백함수를 불러준다.
	            }
				
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	ai_chart_init_51_1 : function(params){
		var el = document.getElementById('chart_45_1');
	    maybeDisposeChart('chart_45_1');
	    
		if (el != null) {
			el.classList.add("loading");
		}
		
	 	params.qid = "LN_03_03_059";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId45_1 = 'chart_45_1'
				}else {
					params.chartId45_1 = params.chartId
				}
				
				if(typeof callBackChart.callBackChart_45_1 != 'undefined'){
					chartRegParam[params.chartId45_1] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_45_1(data, params, params.chartId45_1); //차트 콜백함수를 불러준다.
	            }				
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_71 : function(params) {
		params.qid = "LN_03_01_067";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId71 = 'chart_121100'
				}else {
					params.chartId71 = params.chartId
				}
				
				if(typeof areaDataChart_beta.callBackChart_121100 != 'undefined'){
					chartRegParam[params.chartId71] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_121100(data, params, params.chartId71); //차트 콜백함수를 불러준다.
	            }	
				/*	if (params.tkeyword1211 == null){
				rmLoading('tkeyword1211');
			}else {
			   rmLoading(params.tkeyword1211)	
			}
			if (params.chartId == null ) {
				params.chartId71 = 'keywordList1211'
			}else {
				params.chartId71 = params.chartId
			}  
			$("#" + params.chartId71).empty(); 
			if(data.list.length == 0) {
				$("#" + params.chartId71).append("<tr><td colspan='5'>출력할 데이터가 없습니다.</td></tr>");   
			}else {
    			$.each(data.list, function (index, item) {   
    				$("#" + params.chartId71).append("<tr><td>"+item.RK+"</td><td class=\"ellipsis keyword\">"+item.SIDO_NM+"</td><td class=\"ellipsis keyword\">"+item.RATE.toLocaleString()+"%</td></tr>");    	 
                      
    			});
			}*/
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},	 
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_72 : function(params) {
		params.qid = "LN_03_01_068";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.tkeyword1212 == null){
					rmLoading('tkeyword1212');
				}else {
				   rmLoading(params.tkeyword1212)	
				}
				if (params.chartId == null ) {
					params.chartId72 = 'keywordList1212'
				}else {
					params.chartId72 = params.chartId
				}  
				$("#" + params.chartId72).empty(); 
				if(data.list.length == 0) {
					$("#" + params.chartId72).append("<tr><td colspan='5'>출력할 데이터가 없습니다.</td></tr>");   
				}else {
	    			$.each(data.list, function (index, item) {   
	    				$("#" + params.chartId72).append("<tr><td>"+item.RK+"</td><td class=\"ellipsis keyword\">"+item.SIDO_NM+"</td><td class=\"ellipsis keyword\">"+item.RATE.toLocaleString()+"%</td></tr>");    	 
	                      
	    			});
				}
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	
	chart_init_adong_01 : function(params){
 		params.qid = "LN_07_01_001";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data){
				if(params.chartId == null){
					params.chartId01 = 'chart_20211';
				}else{
					params.chartId01 = params.chartId;
				}
				if(typeof areaDataChart_beta.callBackChart_20211 != 'undefined'){
					chartRegParam[params.chartId01] = $.extend({}, params, {SGG_PARAM_CODE : ""}); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20211(data, '', params.chartId01, params.dispYn); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status));
				console.log(JSON.stringify(e));
			}
		});
	},
	
	chart_init_adong_02 : function(params){
		params.qid = "LN_07_01_002";
		params.dnname = "방문자 거주지 분포";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data){
				if(params.chartId == null){
					params.chartId08 = 'chart_2008';
				}else{
					params.chartId08 = params.chartId;
				}
				if(typeof areaDataChart_beta.callBackChart_2008 != 'undefined'){
					localarea_beta.dataSetRe = data;
					chartRegParam[params.chartId08] = $.extend({}, params); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_2008(data, '', params.chartId08); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}   
		});
	},
	
	chart_init_adong_03 : function(params){
 		params.qid = "LN_07_01_003";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data){
				if(params.chartId == null){
					params.chartId01 = 'chart_20214';
				}else{
					params.chartId01 = params.chartId;
				}
				if(typeof areaDataChart_beta.callBackChart_20214 != 'undefined'){
					chartRegParam[params.chartId01] = $.extend({}, params, {SGG_PARAM_CODE : ""}); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20214(data, '', params.chartId01); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	
	chart_init_adong_04 : function(params){
		params.qid = "LN_07_01_004";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data){
				if(params.chartId == null){
					params.chartId51 = 'chart_20311';
				}else{
					params.chartId51 = params.chartId;
				}
				if(typeof areaDataChart_beta.callBackChart_20311 != 'undefined'){
					chartRegParam[params.chartId51] = $.extend({}, params, {SGG_PARAM_CODE : ""}); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20311_2(data, '', params.chartId51); //차트 콜백함수를 불러준다.
				}
			},
			error: function(status, e){
				console.log(JSON.stringify(status));
				console.log(JSON.stringify(e));
			}
		});
	},
	
	chart_init_adong_05 : function(params){
		params.qid = "LN_07_01_005";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data){
				if(params.chartId2 == null){
					params.chartId511 = 'chart_20311_1';
				}else{
					params.chartId511 = params.chartId2;
				}
				if(typeof areaDataChart_beta.callBackChart_20311_1 != 'undefined'){
					chartRegParam[params.chartId511] = $.extend({}, params, {SGG_PARAM_CODE : ""}); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20311_3(data, '', params.chartId511); //차트 콜백함수를 불러준다.
				}
			},
			error: function(status, e){
				console.log(JSON.stringify(status));
				console.log(JSON.stringify(e));
			}
		});
	},
	
	chart_init_adong_06 : function(params){
		params.qid = "LN_07_01_006";
		params.dnname = "관광소비";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data){
				if(params.chartId == null){
					params.chartId06 = 'chart_2006';
				}else{
					params.chartId06 = params.chartId;
				}
				if(typeof areaDataChart_beta.callBackChart_2006 != 'undefined'){
					chartRegParam[params.chartId06] = $.extend({}, params, {SGG_PARAM_CODE : ""}); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_2006(data, '',params.chartId06); //차트 콜백함수를 불러준다.
				}
			},
			error: function(status, e){
				console.log(JSON.stringify(status));
				console.log(JSON.stringify(e));
			}
		});
	},
	
	chart_init_adong_07 : function(params){
		params.qid = "LN_07_01_007";
		params.dnname = "관광소비";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data){
				if(params.chartId2 == null ){
					params.chartId061 = 'chart_2006_1';
				}else{
					params.chartId061 = params.chartId2;
				}
				if(typeof areaDataChart_beta.callBackChart_2006_1 != 'undefined'){
					chartRegParam[params.chartId061] = $.extend({}, params, {SGG_PARAM_CODE : ""}); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_2006_1(data, '', params.chartId061); //차트 콜백함수를 불러준다.
				}
			},
			error: function(status, e){
				console.log(JSON.stringify(status));
				console.log(JSON.stringify(e));
			}
		});
	},
	
	chart_init_adong_08 : function(params){
		params.qid = "LN_07_01_008";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data){
				if(params.chartId == null ){
					params.chartId04 = 'chart_04';
				}else {
					params.chartId04 = params.chartId;
				}
				if(typeof areaDataChart_beta.callBackChart_04 != 'undefined'){
					chartRegParam[params.chartId04] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_04(data, '', params.chartId04); //차트 콜백함수를 불러준다.
				}
			},
			complete: function(data) {
				//Loading bar out
				loadingStop();	 		 	
			},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	
	chart_init_adong_09 : function(params){
		params.qid = "LN_07_01_009";
		params.dnname = "인기관광지_현지인";
	
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if(params.tpopular == null){
					rmLoading('tpopular');
				}else{
					rmLoading(params.tpopular);
				}
				if(params.chartId == null){
					params.chartId36 = 'popular1';
				}else{
					params.chartId36 = params.chartId;
				}
				$("#" + params.chartId36).empty(); 
				if(data.list.length == 0)$("#" + params.chartId36).append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>"); 
				var ITS_BRO_ID = "";
				$.each(data.list, function(index, item){
					if(index == 0) ITS_BRO_ID = item.ITS_BRO_ID;
					$("#" + params.chartId36).append("<tr><td>"+(index+1)+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_NAME_B+"</td></tr>");
				}); 
				params.ITS_BRO_ID = ITS_BRO_ID;
				paramAll.push(deepCopy(params));
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_adong_10 : function(params){
		params.qid = "LN_07_01_010";
		params.dnname = "인기관광지_외지인";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data){
				if(params.chartId2 == null){
					params.chartId37 = 'popular2';
				}else{
					params.chartId37 = params.chartId2;
				}
				$("#" + params.chartId37).empty(); 
				if(data.list.length == 0)$("#" + params.chartId37).append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>"); 
				$.each(data.list, function (index, item){ 
					$("#" + params.chartId37).append("<tr><td>"+(index+1)+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_NAME_B+"\">"+item.KTO_CATE_NAME_B+"</td></tr>");
				}); 
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_adong_11 : function(params){
		params.qid = "LN_07_01_011";
		params.dnname = "인기관광지_전체";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data){
				if(params.chartId3 == null){
					params.chartId38 = 'popular3';
				}else{
					params.chartId38 = params.chartId3;
				}
				$("#" + params.chartId38).empty(); 
				if(data.list.length == 0)$("#" + params.chartId38).append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>"); 
				$.each(data.list, function (index, item) { 
					$("#" + params.chartId38).append("<tr><td>"+(index+1)+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_NAME_B+"\">"+item.KTO_CATE_NAME_B+"</td></tr>");
				}); 
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	
	chart_init_adong_12 : function(params){
		params.qid = "LN_07_01_012";
		params.dnname = "지역맛집_현지인";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if(params.tareafood == null){
					rmLoading('tareafood');
				}else {
				rmLoading(params.tareafood);
				}
				if(params.chartId == null){
					params.chartId39 = 'areafood1';
				}else {
					params.chartId39 = params.chartId;
				} 
				$("#" + params.chartId39).empty(); 
				if(data.list.length == 0)$("#" + params.chartId39).append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");
				$.each(data.list, function (index, item) { 
					$("#" + params.chartId39).append("<tr><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_NAME_C+"\">"+item.KTO_CATE_NAME_C+"</td></tr>");
				}); 
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	
	chart_init_adong_13 : function(params){
		params.qid = "LN_07_01_013";
		params.dnname = "지역맛집_외지인";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data){
			
				if(params.chartId2 == null){
					params.chartId40 = 'areafood2';
				}else{
					params.chartId40 = params.chartId2;
				} 
				$("#" + params.chartId40).empty(); 
				if(data.list.length == 0)$("#" + params.chartId40).append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");
				$.each(data.list, function (index, item) { 
					$("#" + params.chartId40).append("<tr><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_NAME_C+"\">"+item.KTO_CATE_NAME_C+"</td></tr>");
				}); 
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_adong_14 : function(params){
		params.qid = "LN_07_01_014";
		params.dnname = "지역맛집_전체";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data){
				if(params.chartId3 == null) {
					params.chartId41 = 'areafood3';
				}else{
					params.chartId41 = params.chartId3;
				}
				$("#" + params.chartId41).empty(); 
				if(data.list.length == 0)$("#" + params.chartId41).append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");
				$.each(data.list, function (index, item) { 
					$("#" + params.chartId41).append("<tr><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_NAME_C+"\">"+item.KTO_CATE_NAME_C+"</td></tr>");
				}); 
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	chart_init_type : function(params){
		//2024.03.13
		//지역별 관광유형
		params.qid = "LN_04_00_001";
		params.BASE_YR = "2018";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data){				
				$("#type1panel").empty();
				$("#hashtag1").empty();
				$("#hashtag2").empty();
				$("#type2Panel").empty();
				$("#type3Panel").empty();
				
				if(data.list.length == 0) {
					$("#single3").hide();
				}else {
					$.each(data.list, function (index, item) {
						$("#type1panel").append(item.TYPE1);
						$("#hashtag1").append("#" + item.HSTG1);
						$("#hashtag2").append("#" + item.HSTG2);
						$("#type2Panel").append(item.TYPE2);
						$("#type3Panel").append(item.TYPE3);						
					});
					
					$("#single3").show();
				} 
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	},
	// 연관광관지  데이터 조회
	chart_init_rel_paging3 : function(params){
		//params.qid = "LN_08_01_001";
		$.ajax({
			//url: page.url,
			url: "/datalab/portal/loc/getAjaxTourRelDataForm.do",  
			contentType: "application/json",
      		dataType: 'json',
			type: "POST",
			data: JSON.stringify(params),
	        beforeSend:function(){ 
	        	$("#area_table_list").parent().addClass('loading');
	        	//$("#area_kakao_map").parent().addClass('loading');
	        }, 
	        
			success: function(data) {   
				drawTableList(data.listTot); // 연관광관지 테이블 리스트 그리기				
				
				// 페이지네비게이션 로직 추가
				var pages = data.paginationInfo;
				
				//$("#area_table_list_cnt").html(pages.totalRecordCount);
				
				$("#currentPageNo").val(pages.currentPageNo); // 현재페이지
				$("#totalPages").val(pages.totalPageCount);	// 전체페이지
				$("#recordCountPerPage").val( pages.recordCountPerPage );  // 한페이지에 표시할 건수
				$("#totalCnt").val( pages.totalRecordCount );  //전체 건수
				$("#pageSize").val( pages.pageSize );  // 페이징표기 표시할 건수
				
				//fn_createPagingMap(true);
				
			},
			error: function(status, e) {
				$("#area_table_list").parent().removeClass('loading');
				//$("#area_kakao_map").parent().removeClass('loading');
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			},
			complete:function(){ 
	            //(이미지 감추기 처리) 
				$("#area_table_list").parent().removeClass('loading');
	        }
			
		});
	},
	
	
	// 연관광관지 (비교지역) 데이터 조회
	chart_init_rel_paging4 : function(params){
		//params.qid = "LN_08_01_001";
		$.ajax({
			//url: page.url,
			url: "/datalab/portal/loc/getAjaxTourRelDataForm.do",  
			contentType: "application/json",
      		dataType: 'json',
			type: "POST",
			data: JSON.stringify(params),
	        beforeSend:function(){ 
	        	$("#area_table_list2").parent().addClass('loading');
	        	//$("#area_kakao_map").parent().addClass('loading');
	        }, 
	        
			success: function(data) {
				
				map_position = data.list; 
//					if(typeof callBackChart_01_01 != 'undefined')
//		            {
//						callBackChart_01_01(data, ''); //차트 콜백함수를 불러준다.
//		            }
			 
				drawTableList2(data.listTot); // 연관광관지 테이블 리스트 그리기
				
				
				// 페이지네비게이션 로직 추가
				var pages = data.paginationInfo;
				
				//$("#area_table_list_cnt").html(pages.totalRecordCount);
				
				$("#currentPageNo").val(pages.currentPageNo); // 현재페이지
				$("#totalPages").val(pages.totalPageCount);	// 전체페이지
				$("#recordCountPerPage").val( pages.recordCountPerPage );  // 한페이지에 표시할 건수
				$("#totalCnt").val( pages.totalRecordCount );  //전체 건수
				$("#pageSize").val( pages.pageSize );  // 페이징표기 표시할 건수
				
				//fn_createPagingMap(true);
				
			},
			error: function(status, e) {
				$("#area_table_list2").parent().removeClass('loading');
				//$("#area_kakao_map").parent().removeClass('loading');
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			},
			complete:function(){ 
	            //(이미지 감추기 처리) 
				$("#area_table_list2").parent().removeClass('loading');
	        }
			
		});
	},
	
	// 20241216
	// 숙박예약결지 > 업종별 평균 판매금액 비교
	chart_init_73 : function(params){
		var chartId = 'chart_73';
		addLoading(chartId);
		params.qid = "BZM_06_01_001";
		params.dnname = "업종별 평균 판매금액 비교";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if(data != null && data.list != null && data.list.length != 0){
					if(typeof(areaDataChart_beta.callBackChart_73_1) != 'undefined'){
						chartRegParam[chartId] = $.extend({}, params);
						areaDataChart_beta.callBackChart_73_1(data, params,chartId);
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
			complete: function(){
				rmLoading(chartId);
			}
		});
	},
	// 숙박예약결제 > 업조별 판매금액 비교(최저,평균,최고)
	chart_init_74 : function(params){
		var chartId = 'chart_74';
		var srchParams = {
			qid 	 : "BZM_06_01_002",
			dnname 	 : "업종별 평균 판매금액 비교(최고, 평균, 최저)",
			SGG_CD 	 : params.SGG_CD,
			BASE_YM1 : params.BASE_YM1,
			BASE_YM2 : params.BASE_YM2,
			tabDiv   : params.tabDiv,
			tarCd	 : params.tarCd,
			srchAreaDate : params.srchAreaDate,
			srchTypeText : params.srchTypeText,
		};
		addLoading(chartId);
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: srchParams,
			success: function(data) {
				if(data != null && data.list != null && data.list.length != 0){
					if(typeof(areaDataChart_beta.callBackChart_74_1) != 'undefined'){
						chartRegParam[chartId] = $.extend({}, srchParams);
						areaDataChart_beta.callBackChart_74_1(data, srchParams, chartId);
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
			complete: function(){
				rmLoading(chartId);
			}
		});
	},
	
	chart_insight_panel : async function(params){ 
		//localarea_beta.chart_init_36_Panel(params)
		const rlt =  await localarea_beta.chart_check_prev_date(params);
		params.P_BASE_YM1 = rlt.list[0].P_START_DAY;
		params.P_BASE_YM2 = rlt.list[0].P_END_DAY;
		params.P_GAP = rlt.list[0].GAP;
		
		if(params.tabDiv == '1'){ // 종합분석 
			$("#tab1PrevInfoTxt").html("*전년동기: "+params.P_BASE_YM1+" ~ "+params.P_BASE_YM2);
			
			if(params.srchAreaDate == '1'){
				//관광진단 지표 현황
				localarea_beta.chart_init_01(params);
				//관광진단 지표 현황 도표
				localarea_beta.chart_init_03(params);
				paramAll.push(deepCopy(params));
        	}
			
			//AI 관광 분석 ( 방문자 : tab2) : LN_03_01_019
			localarea_beta.chart_init_20(params);
			paramAll.push(deepCopy(params));
			
			// ( 숙박/ 체류시간 : tab3) : LN_03_01_033
			localarea_beta.chart_init_21(params);
			paramAll.push(deepCopy(params));
			
			// 관광소비 : tab4 : LN_03_01_022 : LN_03_01_058
			localarea_beta.chart_init_22(params);
			paramAll.push(deepCopy(params));
			
			// 유입 유출 지역 : tab7 : LN_03_01_023_999
			localarea_beta.chart_init_23(params);
			paramAll.push(deepCopy(params));
			
			// 유사지역 : tab8 : LN_03_01_030
			localarea_beta.chart_init_24(params);
			paramAll.push(deepCopy(params));
			
		} else if(params.tabDiv == '2'){ // 방문자 
			$("#tabPanel26").html("*전년동기: "+params.P_BASE_YM1+" ~ "+params.P_BASE_YM2);	
			
			/*localarea_beta.chart_init_19_Panel(params);  //LN_03_01_019 
			localarea_beta.chart_init_20_Panel(params);  //LN_03_01_020_999
        	localarea_beta.chart_init_22_Panel(params);  // 전년동기 (없음)
        	localarea_beta.chart_init_23_Panel(params);  //LN_03_01_023_999
        	localarea_beta.chart_init_36_Panel(params);  // 전년동기 (없음)
*/        	
        	
        	//방문자수 추이
			localarea_beta.chart_init_50(params);
			paramAll.push(deepCopy(params));
        	
        } else if(params.tabDiv == '3'){ // 숙박/체류시간
			$("#tabPanel36").html("*전년동기: "+params.P_BASE_YM1+" ~ "+params.P_BASE_YM2);   	
			
			/*
			localarea_beta.chart_init_33_Panel(params);	// LN_03_01_033
	   	    localarea_beta.chart_init_35_Panel(params); // LN_03_01_035_999
	   	    localarea_beta.chart_init_41_Panel(params); // LN_03_01_049 >> LN_03_01_048
	   	    localarea_beta.chart_init_42_Panel(params); // LN_03_02_050
			 */	   	    
	   	    
	   	    localarea_beta.ai_chart_init_47(params); 
	 		params.dnname = "숙박 목적지 검색건수";
	  		paramAll.push(deepCopy(params));
	   	    
        } else if(params.tabDiv == '4'){ // 관광소비
			$("#tabPanel47").html("*전년동기: "+params.P_BASE_YM1+" ~ "+params.P_BASE_YM2);  
			
			localarea_beta.chart_init_40_1Panel(params);  // LN_03_01_058
        	localarea_beta.chart_init_40_2Panel(params);  // LN_03_01_025_999
        	localarea_beta.chart_init_40_4Panel(params);  // LN_03_01_027_999
        	localarea_beta.chart_init_40_5Panel(params);  // 전년동기 (없음) LN_03_01_055
        	localarea_beta.chart_init_40_6Panel(params);  // LN_03_01_056
        } else if(params.tabDiv == '5'){ // 소셜미디어
			$("#tabPanel54").html("*전년동기: "+params.P_BASE_YM1+" ~ "+params.P_BASE_YM2);  
			
			localarea_beta.chart_init_30_1Panel(params); // LN_04_01_019_02
        	localarea_beta.chart_init_30_2Panel(params); // LN_04_01_019_003_02
        	localarea_beta.chart_init_30_3Panel(params); // LN_04_01_019_004_02
        } else if(params.tabDiv == '6'){ // 인기관광지
			$("#tabPanel64").html("*전년동기: "+params.P_BASE_YM1+" ~ "+params.P_BASE_YM2);  
			
			localarea_beta.chart_init_60_1Panel(params); //  LN_03_01_037_02
        	localarea_beta.chart_init_60_2Panel(params); //  전년동기 (없음)LN_03_01_040_2
        	localarea_beta.chart_init_60_3Panel(params); //  전년동기 (없음)LN_03_01_040_3
        } else if(params.tabDiv == '7'){ // 유입유출 지역
			$("#tabPanel76").html("*전년동기: "+params.P_BASE_YM1+" ~ "+params.P_BASE_YM2);  
			
			localarea_beta.ai_chart_init_52(params); // LN_03_01_059

        }
	},
	
	
	chart_check_prev_date : function(params){ 
		
		return  new Promise( function(resolve, reject){
			params.qid = "execProc_chk_pre_data";
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				beforeSend: function() {
				},
				success: function(data) {			
					resolve( data );
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
					reject(""); 
				}
			});
		
		});
	},
	
	
	chart_init_15000 : function(params){
	
		params.qid = "LN_04_01_011_001";
		//params.DSTNC_CMPR_CD = $('#distance_15000').val();
		params.dnname = "유입도시 유형 분류(근거리기준)-지역";
		paramAll.push(deepCopy(params));
		chartRegParam['chart_15000'] =  params;
		
		// L : 근거리, H : 원거리
		let L_DSTNC_CMPR_CD ='L'
		let H_DSTNC_CMPR_CD ='H'
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			beforeSend:function(){ 
				$("#hhDiv_15000").addClass('loading');
				$("#lhDiv_15000").addClass('loading');
				$("#hlDiv_15000").addClass('loading');
				$("#llDiv_15000").addClass('loading');
				
				$("#hhDiv_16000").addClass('loading');
				$("#lhDiv_16000").addClass('loading');
				$("#hlDiv_16000").addClass('loading');
				$("#llDiv_16000").addClass('loading');
				$('#chart_15001').empty();
				$('#chart_15002').empty();				
				$('#chart_16001').empty();
				$('#chart_16002').empty();
				addLoading('chart_15001');
				addLoading('chart_15002');
				addLoading('chart_16001');
				addLoading('chart_16002');
				
				$('#hhDivTbl_15000').empty();
				$('#lhDivTbl_15000').empty();
				$('#hlDivTbl_15000').empty();
				$('#llDivTbl_15000').empty();
				
				$('#hhDivTbl_16000').empty();
				$('#lhDivTbl_16000').empty();
				$('#hlDivTbl_16000').empty();
				$('#llDivTbl_16000').empty();
				
/*				$('#hhDiv_15000').removeAttr('searchSggArrCdList from to sggCd');
				$('#lhDiv_15000').removeAttr('searchSggArrCdList from to sggCd');
				$('#hlDiv_15000').removeAttr('searchSggArrCdList from to sggCd');
				$('#llDiv_15000').removeAttr('searchSggArrCdList from to sggCd');
				$('#hhDiv_16000').removeAttr('searchSggArrCdList from to sggCd');
				$('#lhDiv_16000').removeAttr('searchSggArrCdList from to sggCd');
				$('#hlDiv_16000').removeAttr('searchSggArrCdList from to sggCd');
				$('#llDiv_16000').removeAttr('searchSggArrCdList from to sggCd');*/
				
		    },
			success: function(data) { 

				
				if( data.list <= 0 ){
					
					$('#hhDivTbl_15000').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					$('#lhDivTbl_15000').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					$('#hlDivTbl_15000').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					$('#llDivTbl_15000').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					
					$('#hhDivTbl_16000').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					$('#lhDivTbl_16000').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					$('#hlDivTbl_16000').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					$('#llDivTbl_16000').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					
					$("#chart_15001").removeClass('loading');
					$("#chart_15002").removeClass('loading');
					$("#chart_16001").removeClass('loading');
					$("#chart_16002").removeClass('loading');
					
					noDataChartMsg('chart_15001');
					noDataChartMsg('chart_15002');
					noDataChartMsg('chart_16001');
					noDataChartMsg('chart_16002');
					
					return;
				}
				
				
				const hh_list = data.list.filter((list)=> { 
					return list.DSTNC_CMPR_CD == L_DSTNC_CMPR_CD && list.OSD_VISITR_NUM_SIGN == 'H' && list.CNSM_AMT_SIGN == 'H';
				});
				$.each(hh_list, function(index, item) {
					$('#hhDivTbl_15000').append( '<tr>'+'<td>'+item.RNK+'</td>'
					+ (item.DPTR_SGG_NM =='세종특별자치시'?'<td>'+item.DPTR_SIDO_NM+'</td>':'<td>'+item.DPTR_SIDO_NM+" "+ item.DPTR_SGG_NM +'</td>')
					+'<td>'+item.OSD_VISITR_NUM.toLocaleString()+'</td>'
					+'<td>'+item.CNSM_AMT.toLocaleString()+'</td>'+'</tr>');
				});	
				if(hh_list.length===0){ 
					$('#hhDivTbl_15000').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					
					$("#chart_15001").removeClass('loading');
					$("#chart_15002").removeClass('loading');
					noDataChartMsg('chart_15001');
					noDataChartMsg('chart_15002');
					$('#hhDiv_15000').attr('searchSggArrCdList', hh_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#hhDiv_15000').attr('from',params.BASE_YM1 );
					$('#hhDiv_15000').attr('to', params.BASE_YM2 );
					$('#hhDiv_15000').attr('sggCd', params.BASE_YM2 );
				 
				}else { 
					//관광자원 유형 및 소비지출 부문 
					$('#hhDiv_15000').attr('searchSggArrCdList', hh_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#hhDiv_15000').attr('from', params.BASE_YM1 );
					$('#hhDiv_15000').attr('to', params.BASE_YM2 );
					$('#hhDiv_15000').attr('sggCd', hh_list[0].SGG_CD );

				}
				
				const h_hh_list = data.list.filter((list)=> { 
					return list.DSTNC_CMPR_CD == H_DSTNC_CMPR_CD && list.OSD_VISITR_NUM_SIGN == 'H' && list.CNSM_AMT_SIGN == 'H';
				});
				$.each(h_hh_list, function(index, item) {
					$('#hhDivTbl_16000').append( '<tr>'+'<td>'+item.RNK+'</td>'
					+ (item.DPTR_SGG_NM =='세종특별자치시'?'<td>'+item.DPTR_SIDO_NM+'</td>':'<td>'+item.DPTR_SIDO_NM+" "+ item.DPTR_SGG_NM +'</td>')
					+'<td>'+item.OSD_VISITR_NUM.toLocaleString()+'</td>'
					+'<td>'+item.CNSM_AMT.toLocaleString()+'</td>'+'</tr>');
				});
				if(h_hh_list.length===0){ 
					$('#hhDivTbl_16000').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					
					noDataChartMsg('chart_16001');
					noDataChartMsg('chart_16002');
					$("#chart_16001").removeClass('loading');
					$("#chart_16002").removeClass('loading');
					
					$('#hhDiv_16000').attr('searchSggArrCdList', h_hh_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#hhDiv_16000').attr('from', params.BASE_YM1 );
					$('#hhDiv_16000').attr('to', params.BASE_YM2 );
					$('#hhDiv_16000').attr('sggCd', params.SGG_CD );
				}else { 
					//관광자원 유형 및 소비지출 부문 
					$('#hhDiv_16000').attr('searchSggArrCdList', h_hh_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#hhDiv_16000').attr('from', params.BASE_YM1 );
					$('#hhDiv_16000').attr('to', params.BASE_YM2 );
					$('#hhDiv_16000').attr('sggCd', h_hh_list[0].SGG_CD );
					
				}
				
				
				const lh_list = data.list.filter((list)=> { 
					return list.DSTNC_CMPR_CD == L_DSTNC_CMPR_CD && list.OSD_VISITR_NUM_SIGN == 'L' && list.CNSM_AMT_SIGN == 'H';
				});
				$.each(lh_list, function(index, item) {
					$('#lhDivTbl_15000').append( '<tr>'+'<td>'+item.RNK+'</td>'
					+ (item.DPTR_SGG_NM =='세종특별자치시'?'<td>'+item.DPTR_SIDO_NM+'</td>':'<td>'+item.DPTR_SIDO_NM+" "+ item.DPTR_SGG_NM +'</td>')
					+'<td>'+item.OSD_VISITR_NUM.toLocaleString()+'</td>'
					+'<td>'+item.CNSM_AMT.toLocaleString()+'</td>'+'</tr>');
				});
				if(lh_list.length===0){ 
					$('#lhDivTbl_15000').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					
					$('#lhDiv_15000').attr('searchSggArrCdList', lh_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#lhDiv_15000').attr('from', params.BASE_YM1 );
					$('#lhDiv_15000').attr('to', params.BASE_YM2 );
					$('#lhDiv_15000').attr('sggCd', params.SGG_CD );
					
				}else { 
					//관광자원 유형 및 소비지출 부문 
					$('#lhDiv_15000').attr('searchSggArrCdList', lh_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#lhDiv_15000').attr('from', params.BASE_YM1 );
					$('#lhDiv_15000').attr('to', params.BASE_YM2 );
					$('#lhDiv_15000').attr('sggCd', lh_list[0].SGG_CD );
				}
				
				const h_lh_list = data.list.filter((list)=> { 
					return list.DSTNC_CMPR_CD == H_DSTNC_CMPR_CD && list.OSD_VISITR_NUM_SIGN == 'L' && list.CNSM_AMT_SIGN == 'H';
				});
				$.each(h_lh_list, function(index, item) {
					$('#lhDivTbl_16000').append( '<tr>'+'<td>'+item.RNK+'</td>'
					+ (item.DPTR_SGG_NM =='세종특별자치시'?'<td>'+item.DPTR_SIDO_NM+'</td>':'<td>'+item.DPTR_SIDO_NM+" "+ item.DPTR_SGG_NM +'</td>')
					+'<td>'+item.OSD_VISITR_NUM.toLocaleString()+'</td>'
					+'<td>'+item.CNSM_AMT.toLocaleString()+'</td>'+'</tr>');
				});
				if(h_lh_list.length===0){ 
					$('#lhDivTbl_16000').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					
					$('#lhDiv_16000').attr('searchSggArrCdList', h_lh_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#lhDiv_16000').attr('from', params.BASE_YM1 );
					$('#lhDiv_16000').attr('to', params.BASE_YM2 );
					$('#lhDiv_16000').attr('sggCd', params.SGG_CD );
				}else { 
					//관광자원 유형 및 소비지출 부문 
					$('#lhDiv_16000').attr('searchSggArrCdList', h_lh_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#lhDiv_16000').attr('from', params.BASE_YM1 );
					$('#lhDiv_16000').attr('to', params.BASE_YM2 );
					$('#lhDiv_16000').attr('sggCd', h_lh_list[0].SGG_CD );
				}
				
				const hl_list = data.list.filter((list)=> { 
					return list.DSTNC_CMPR_CD == L_DSTNC_CMPR_CD && list.OSD_VISITR_NUM_SIGN == 'H' && list.CNSM_AMT_SIGN == 'L';
				});
				$.each(hl_list, function(index, item) {
					$('#hlDivTbl_15000').append( '<tr>'+'<td>'+item.RNK+'</td>'
					+ (item.DPTR_SGG_NM =='세종특별자치시'?'<td>'+item.DPTR_SIDO_NM+'</td>':'<td>'+item.DPTR_SIDO_NM+" "+ item.DPTR_SGG_NM +'</td>')
					+'<td>'+item.OSD_VISITR_NUM.toLocaleString()+'</td>'
					+'<td>'+item.CNSM_AMT.toLocaleString()+'</td>'+'</tr>');
				});	
				if(hl_list.length===0){ 
					$('#hlDivTbl_15000').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					
					$('#hlDiv_15000').attr('searchSggArrCdList', hl_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#hlDiv_15000').attr('from', params.BASE_YM1 );
					$('#hlDiv_15000').attr('to', params.BASE_YM2 );
					$('#hlDiv_15000').attr('sggCd', params.SGG_CD );
				}else { 
					//관광자원 유형 및 소비지출 부문 
					$('#hlDiv_15000').attr('searchSggArrCdList', hl_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#hlDiv_15000').attr('from', params.BASE_YM1 );
					$('#hlDiv_15000').attr('to', params.BASE_YM2 );
					$('#hlDiv_15000').attr('sggCd', hl_list[0].SGG_CD );
				}
				
				const h_hl_list = data.list.filter((list)=> { 
					return list.DSTNC_CMPR_CD == H_DSTNC_CMPR_CD && list.OSD_VISITR_NUM_SIGN == 'H' && list.CNSM_AMT_SIGN == 'L';
				});
				$.each(h_hl_list, function(index, item) {
					$('#hlDivTbl_16000').append( '<tr>'+'<td>'+item.RNK+'</td>'
					+ (item.DPTR_SGG_NM =='세종특별자치시'?'<td>'+item.DPTR_SIDO_NM+'</td>':'<td>'+item.DPTR_SIDO_NM+" "+ item.DPTR_SGG_NM +'</td>')
					+'<td>'+item.OSD_VISITR_NUM.toLocaleString()+'</td>'
					+'<td>'+item.CNSM_AMT.toLocaleString()+'</td>'+'</tr>');
				});	
				if(h_hl_list.length===0){ 
					$('#hlDivTbl_16000').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					
					$('#hlDiv_16000').attr('searchSggArrCdList', h_hl_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#hlDiv_16000').attr('from', params.BASE_YM1 );
					$('#hlDiv_16000').attr('to', params.BASE_YM2 );
					$('#hlDiv_16000').attr('sggCd', params.SGG_CD );
				}else { 
					//관광자원 유형 및 소비지출 부문 
					$('#hlDiv_16000').attr('searchSggArrCdList', h_hl_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#hlDiv_16000').attr('from', params.BASE_YM1 );
					$('#hlDiv_16000').attr('to', params.BASE_YM2 );
					$('#hlDiv_16000').attr('sggCd', h_hl_list[0].SGG_CD );
				}
				
				const ll_list = data.list.filter((list)=> { 
					return list.DSTNC_CMPR_CD == L_DSTNC_CMPR_CD && list.OSD_VISITR_NUM_SIGN == 'L' && list.CNSM_AMT_SIGN == 'L';
				});
				$.each(ll_list, function(index, item) {
					$('#llDivTbl_15000').append( '<tr>'+'<td>'+item.RNK+'</td>'
					+ (item.DPTR_SGG_NM =='세종특별자치시'?'<td>'+item.DPTR_SIDO_NM+'</td>':'<td>'+item.DPTR_SIDO_NM+" "+ item.DPTR_SGG_NM +'</td>')
					+'<td>'+item.OSD_VISITR_NUM.toLocaleString()+'</td>'
					+'<td>'+item.CNSM_AMT.toLocaleString()+'</td>'+'</tr>');
				});	
				if(ll_list.length===0){ 
					$('#llDivTbl_15000').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');

					$('#llDiv_15000').attr('searchSggArrCdList', ll_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#llDiv_15000').attr('from', params.BASE_YM1 );
					$('#llDiv_15000').attr('to', params.BASE_YM2 );
					$('#llDiv_15000').attr('sggCd', params.SGG_CD );
				}else { 
					//관광자원 유형 및 소비지출 부문 
					$('#llDiv_15000').attr('searchSggArrCdList', ll_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#llDiv_15000').attr('from', params.BASE_YM1 );
					$('#llDiv_15000').attr('to', params.BASE_YM2 );
					$('#llDiv_15000').attr('sggCd', ll_list[0].SGG_CD );
				}
				
				const h_ll_list = data.list.filter((list)=> { 
					return list.DSTNC_CMPR_CD == H_DSTNC_CMPR_CD && list.OSD_VISITR_NUM_SIGN == 'L' && list.CNSM_AMT_SIGN == 'L';
				});
				$.each(h_ll_list, function(index, item) {
					$('#llDivTbl_16000').append( '<tr>'+'<td>'+item.RNK+'</td>'
					+ (item.DPTR_SGG_NM =='세종특별자치시'?'<td>'+item.DPTR_SIDO_NM+'</td>':'<td>'+item.DPTR_SIDO_NM+" "+ item.DPTR_SGG_NM +'</td>')
					+'<td>'+item.OSD_VISITR_NUM.toLocaleString()+'</td>'
					+'<td>'+item.CNSM_AMT.toLocaleString()+'</td>'+'</tr>');
				});	
				if(h_ll_list.length===0){ 
					$('#llDivTbl_16000').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					
					$('#llDiv_16000').attr('searchSggArrCdList', h_ll_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#llDiv_16000').attr('from', params.BASE_YM1 );
					$('#llDiv_16000').attr('to', params.BASE_YM2 );
					$('#llDiv_16000').attr('sggCd', params.SGG_CD );
				}else { 
					//관광자원 유형 및 소비지출 부문 
					$('#llDiv_16000').attr('searchSggArrCdList', h_ll_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#llDiv_16000').attr('from', params.BASE_YM1 );
					$('#llDiv_16000').attr('to', params.BASE_YM2 );
					$('#llDiv_16000').attr('sggCd', h_ll_list[0].SGG_CD );
				}
				
			},
			complete: function(data) {
				// 유형 선택의 값 기준으로 세팅 - 근거리 차트 
					// var distance_15000Nm = $('#distance_15000 option:selected').val();
/*					$('#tl15001').html(fnGetDispNm($('#LGroup01' ).data('value'),$('#LGroup02' ).data('value') ));
					$('#tl15002').html(fnGetDispNm($('#LGroup01' ).data('value'),$('#LGroup02' ).data('value') ));*/
		
					params.SIGN = L_DSTNC_CMPR_CD+$('#LGroup01' ).data('value')+$('#LGroup02' ).data('value');
					params.DSTNC_CMPR_CD = L_DSTNC_CMPR_CD;
					
  					params.dnname = "유입도시 유형 분류(근거리) - 유형별 방문 관광자원";
        			localarea_beta.chart_init_15001(deepCopy(params));
	  				paramAll.push(deepCopy(params));
					
        			params.dnname = "유입도시 유형 분류(근거리) - 유형별 소비 업종";
        			localarea_beta.chart_init_15002(deepCopy(params));
	  				paramAll.push(deepCopy(params));
	  				
	  			// 유형 선택의 값 기준으로 세팅 - 원거리 차트
/*					var distance_16000Nm = $('#distance_16000 option:selected').val();
					$('#tl16001').html(fnGetDispNm(distance_16000Nm.slice(0,1),distance_16000Nm.slice(1,2)));
					$('#tl16002').html(fnGetDispNm(distance_16000Nm.slice(0,1),distance_16000Nm.slice(1,2)));*/
				
					
					params.SIGN = H_DSTNC_CMPR_CD+$('#HGroup01' ).data('value')+$('#HGroup02' ).data('value');
					params.DSTNC_CMPR_CD = H_DSTNC_CMPR_CD;
					
        			params.dnname = "유입도시 유형 분류(원거리) - 유형별 방문 관광자원";
					localarea_beta.chart_init_16001(deepCopy(params));
	  				paramAll.push(deepCopy(params));
					
        			params.dnname = "유입도시 유형 분류(원거리)- 유형별 소비 업종";
					localarea_beta.chart_init_16002(deepCopy(params));
	  				paramAll.push(deepCopy(params));
				
				
    			$("#hhDiv_15000").removeClass('loading');
				$("#lhDiv_15000").removeClass('loading');
				$("#hlDiv_15000").removeClass('loading');
				$("#llDiv_15000").removeClass('loading');
				
				$("#hhDiv_16000").removeClass('loading');
				$("#lhDiv_16000").removeClass('loading');
				$("#hlDiv_16000").removeClass('loading');
				$("#llDiv_16000").removeClass('loading');
				
    		},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});		
		
	},
	chart_init_15001 : function(params){
	
		params.qid = "LN_04_01_011_002";
		params.dnname = "유입도시 유형 분류(근거리) - 유형별 방문 관광자원";
		paramAll.push(deepCopy(params));
		
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) { 
				if(params.chartId == null){
					params.chart_15001 = 'chart_15001';
				}else {
					params.chart_15001 = params.chartId;
				}
				if(typeof areaDataChart_beta.callBackChart_15001 != 'undefined')
	            { 
					chartRegParam[params.chart15001] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_15001(data, params, params.chart_15001); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
			
	},
	chart_init_15002 : function(params){
	
		params.qid = "LN_04_01_011_003";
		params.dnname = "유입도시 유형 분류(근거리) - 유형별 소비 업종";
		paramAll.push(deepCopy(params));
		
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) { 
				if(params.chartId == null){
					params.chart_15002 = 'chart_15002';
				}else {
					params.chart_15002 = params.chartId;
				}
				if(typeof areaDataChart_beta.callBackChart_15002 != 'undefined')
	            { 
					chartRegParam[params.chart15002] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_15002(data, params, params.chart_15002); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	
	},
	chart_init_16001 : function(params){
	
		params.qid = "LN_04_01_011_002";
		params.dnname = "유입도시 유형 분류(원거리) - 유형별 방문 관광자원";
		paramAll.push(deepCopy(params));
		
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) { 
				if(params.chartId == null){
					params.chart_16001 = 'chart_16001';
				}else {
					params.chart_16001 = params.chartId;
				}
				if(typeof areaDataChart_beta.callBackChart_15001 != 'undefined')
	            { 
					chartRegParam[params.chart16001] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_15001(data, params, params.chart_16001); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
			
	},
	chart_init_16002 : function(params){
	
		params.qid = "LN_04_01_011_003";
		params.dnname = "유입도시 유형 분류(원거리)- 유형별 소비 업종";
		paramAll.push(deepCopy(params));
		
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) { 
				if(params.chartId == null){
					params.chart_16002 = 'chart_16002';
				}else {
					params.chart_16002 = params.chartId;
				}
				if(typeof areaDataChart_beta.callBackChart_15002 != 'undefined')
	            { 
					chartRegParam[params.chart_16002] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_15002(data, params, params.chart_16002); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	
	},
	
	
	chart_init_15003 : function(params){
	
		let params2 = deepCopy(params);
	
	
		params2.qid = "LN_04_01_011_001";
		//params2.DSTNC_CMPR_CD = $('#distance_15003').val();
		params2.SGG_CD =  params2.SGG_CD2;
		
		params2.dnname = "유입도시 유형 분류(근거리기준) 비교 -지역";
		paramAll.push(deepCopy(params2));
		chartRegParam['chart_15003'] =  params2;

		// L : 근거리, H : 원거리
		let L_DSTNC_CMPR_CD ='L'
		let H_DSTNC_CMPR_CD ='H'		
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params2,
			beforeSend:function(){ 
				$("#hhDiv_15003").addClass('loading');
				$("#lhDiv_15003").addClass('loading');
				$("#hlDiv_15003").addClass('loading');
				$("#llDiv_15003").addClass('loading');
				$("#hhDiv_16003").addClass('loading');
				$("#lhDiv_16003").addClass('loading');
				$("#hlDiv_16003").addClass('loading');
				$("#llDiv_16003").addClass('loading');
				$('#chart_15004').empty();
				$('#chart_15005').empty();				
				$('#chart_16004').empty();
				$('#chart_16005').empty();
				addLoading('chart_15004');
				addLoading('chart_15005');
				addLoading('chart_16004');
				addLoading('chart_16005');
				
				$('#hhDivTbl_15003').empty();
				$('#lhDivTbl_15003').empty();
				$('#hlDivTbl_15003').empty();
				$('#llDivTbl_15003').empty();
				
				$('#hhDivTbl_16003').empty();
				$('#lhDivTbl_16003').empty();
				$('#hlDivTbl_16003').empty();
				$('#llDivTbl_16003').empty();
				

/*				$('#hhDiv_15003').removeAttr('searchSggArrCdList from to sggCd');
				$('#lhDiv_15003').removeAttr('searchSggArrCdList from to sggCd');
				$('#hlDiv_15003').removeAttr('searchSggArrCdList from to sggCd');
				$('#llDiv_15003').removeAttr('searchSggArrCdList from to sggCd');
				$('#hhDiv_16003').removeAttr('searchSggArrCdList from to sggCd');
				$('#lhDiv_16003').removeAttr('searchSggArrCdList from to sggCd');
				$('#hlDiv_16003').removeAttr('searchSggArrCdList from to sggCd');
				$('#llDiv_16003').removeAttr('searchSggArrCdList from to sggCd');*/
		    },
			success: function(data) { 
				
				
				if( data.list <= 0 ){
					
					$('#hhDivTbl_15003').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					$('#lhDivTbl_15003').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					$('#hlDivTbl_15003').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					$('#llDivTbl_15003').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					
					$('#hhDivTbl_16003').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					$('#lhDivTbl_16003').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					$('#hlDivTbl_16003').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					$('#llDivTbl_16003').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					
					$("#chart_15004").removeClass('loading');
					$("#chart_15005").removeClass('loading');
					$("#chart_16004").removeClass('loading');
					$("#chart_16005").removeClass('loading');
					
					noDataChartMsg('chart_15004');
					noDataChartMsg('chart_15005');
					noDataChartMsg('chart_16004');
					noDataChartMsg('chart_16005');
					
					return;
				}
				
				
				const hh_list = data.list.filter((list)=> { 
					return list.DSTNC_CMPR_CD == L_DSTNC_CMPR_CD && list.OSD_VISITR_NUM_SIGN == 'H' && list.CNSM_AMT_SIGN == 'H';
				});
				$.each(hh_list, function(index, item) {
					$('#hhDivTbl_15003').append( '<tr>'+'<td>'+item.RNK+'</td>'
					+'<td>'+item.DPTR_SIDO_NM+" "+ item.DPTR_SGG_NM +'</td>'
					+'<td>'+item.OSD_VISITR_NUM.toLocaleString()+'</td>'
					+'<td>'+item.CNSM_AMT.toLocaleString()+'</td>'+'</tr>');
				});	
				if(hh_list.length===0){ 
					$('#hhDivTbl_15003').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					noDataChartMsg('chart_15004');
					noDataChartMsg('chart_15005');
					$("#chart_15004").removeClass('loading');
					$("#chart_15005").removeClass('loading');
					
					$('#hhDiv_15003').attr('searchSggArrCdList', hh_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#hhDiv_15003').attr('from', params2.BASE_YM1 );
					$('#hhDiv_15003').attr('to', params2.BASE_YM2 );
					$('#hhDiv_15003').attr('sggCd', params2.SGG_CD );
				}else { 
					//관광자원 유형 및 소비지출 부문 
					$('#hhDiv_15003').attr('searchSggArrCdList', hh_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#hhDiv_15003').attr('from', params2.BASE_YM1 );
					$('#hhDiv_15003').attr('to', params2.BASE_YM2 );
					$('#hhDiv_15003').attr('sggCd', hh_list[0].SGG_CD );

				}
				
				const h_hh_list = data.list.filter((list)=> { 
					return list.DSTNC_CMPR_CD == H_DSTNC_CMPR_CD && list.OSD_VISITR_NUM_SIGN == 'H' && list.CNSM_AMT_SIGN == 'H';
				});
				$.each(h_hh_list, function(index, item) {
					$('#hhDivTbl_16003').append( '<tr>'+'<td>'+item.RNK+'</td>'
					+ (item.DPTR_SGG_NM =='세종특별자치시'?'<td>'+item.DPTR_SIDO_NM+'</td>':'<td>'+item.DPTR_SIDO_NM+" "+ item.DPTR_SGG_NM +'</td>')
					+'<td>'+item.OSD_VISITR_NUM.toLocaleString()+'</td>'
					+'<td>'+item.CNSM_AMT.toLocaleString()+'</td>'+'</tr>');
				});
				if(h_hh_list.length===0){ 
					$('#hhDivTbl_16003').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					noDataChartMsg('chart_16004');
					noDataChartMsg('chart_16005');
					$("#chart_16004").removeClass('loading');
					$("#chart_16005").removeClass('loading');		
					
					$('#hhDiv_16003').attr('searchSggArrCdList', h_hh_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#hhDiv_16003').attr('from', params2.BASE_YM1 );
					$('#hhDiv_16003').attr('to', params2.BASE_YM2 );
					$('#hhDiv_16003').attr('sggCd', params2.SGG_CD );		
				}else { 
					//관광자원 유형 및 소비지출 부문 
					$('#hhDiv_16003').attr('searchSggArrCdList', h_hh_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#hhDiv_16003').attr('from', params2.BASE_YM1 );
					$('#hhDiv_16003').attr('to', params2.BASE_YM2 );
					$('#hhDiv_16003').attr('sggCd', h_hh_list[0].SGG_CD );
					
				}
				
				const lh_list = data.list.filter((list)=> { 
					return list.DSTNC_CMPR_CD == L_DSTNC_CMPR_CD && list.OSD_VISITR_NUM_SIGN == 'L' && list.CNSM_AMT_SIGN == 'H';
				});
				$.each(lh_list, function(index, item) {
					$('#lhDivTbl_15003').append( '<tr>'+'<td>'+item.RNK+'</td>'
					+'<td>'+item.DPTR_SIDO_NM+" "+ item.DPTR_SGG_NM +'</td>'
					+'<td>'+item.OSD_VISITR_NUM.toLocaleString()+'</td>'
					+'<td>'+item.CNSM_AMT.toLocaleString()+'</td>'+'</tr>');
				});
				if(lh_list.length===0){ 
					$('#lhDivTbl_15003').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					
					$('#lhDiv_15003').attr('searchSggArrCdList', lh_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#lhDiv_15003').attr('from', params2.BASE_YM1 );
					$('#lhDiv_15003').attr('to', params2.BASE_YM2 );
					$('#lhDiv_15003').attr('sggCd', params2.SGG_CD );
				}else { 
					//관광자원 유형 및 소비지출 부문 
					$('#lhDiv_15003').attr('searchSggArrCdList', lh_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#lhDiv_15003').attr('from', params2.BASE_YM1 );
					$('#lhDiv_15003').attr('to', params2.BASE_YM2 );
					$('#lhDiv_15003').attr('sggCd', lh_list[0].SGG_CD );
				}
				
				const h_lh_list = data.list.filter((list)=> { 
					return list.DSTNC_CMPR_CD == H_DSTNC_CMPR_CD && list.OSD_VISITR_NUM_SIGN == 'L' && list.CNSM_AMT_SIGN == 'H';
				});
				$.each(h_lh_list, function(index, item) {
					$('#lhDivTbl_16003').append( '<tr>'+'<td>'+item.RNK+'</td>'
					+ (item.DPTR_SGG_NM =='세종특별자치시'?'<td>'+item.DPTR_SIDO_NM+'</td>':'<td>'+item.DPTR_SIDO_NM+" "+ item.DPTR_SGG_NM +'</td>')
					+'<td>'+item.OSD_VISITR_NUM.toLocaleString()+'</td>'
					+'<td>'+item.CNSM_AMT.toLocaleString()+'</td>'+'</tr>');
				});
				if(h_lh_list.length===0){ 
					$('#lhDivTbl_16003').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					
					$('#lhDiv_16003').attr('searchSggArrCdList', h_lh_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#lhDiv_16003').attr('from', params2.BASE_YM1 );
					$('#lhDiv_16003').attr('to', params2.BASE_YM2 );
					$('#lhDiv_16003').attr('sggCd',params2.SGG_CD );
				}else { 
					//관광자원 유형 및 소비지출 부문 
					$('#lhDiv_16003').attr('searchSggArrCdList', h_lh_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#lhDiv_16003').attr('from', params.BASE_YM1 );
					$('#lhDiv_16003').attr('to', params.BASE_YM2 );
					$('#lhDiv_16003').attr('sggCd', h_lh_list[0].SGG_CD );
				}
				
				const hl_list = data.list.filter((list)=> { 
					return list.DSTNC_CMPR_CD == L_DSTNC_CMPR_CD && list.OSD_VISITR_NUM_SIGN == 'H' && list.CNSM_AMT_SIGN == 'L';
				});
				$.each(hl_list, function(index, item) {
					$('#hlDivTbl_15003').append( '<tr>'+'<td>'+item.RNK+'</td>'
					+'<td>'+item.DPTR_SIDO_NM+" "+ item.DPTR_SGG_NM +'</td>'
					+'<td>'+item.OSD_VISITR_NUM.toLocaleString()+'</td>'
					+'<td>'+item.CNSM_AMT.toLocaleString()+'</td>'+'</tr>');
				});	
				if(hl_list.length===0){ 
					$('#hlDivTbl_15003').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					
					$('#hlDiv_15003').attr('searchSggArrCdList', hl_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#hlDiv_15003').attr('from', params2.BASE_YM1 );
					$('#hlDiv_15003').attr('to', params2.BASE_YM2 );
					$('#hlDiv_15003').attr('sggCd', params2.SGG_CD );
				}else { 
					//관광자원 유형 및 소비지출 부문 
					$('#hlDiv_15003').attr('searchSggArrCdList', hl_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#hlDiv_15003').attr('from', params2.BASE_YM1 );
					$('#hlDiv_15003').attr('to', params2.BASE_YM2 );
					$('#hlDiv_15003').attr('sggCd', hl_list[0].SGG_CD );
				}
				
				const h_hl_list = data.list.filter((list)=> { 
					return list.DSTNC_CMPR_CD == H_DSTNC_CMPR_CD && list.OSD_VISITR_NUM_SIGN == 'H' && list.CNSM_AMT_SIGN == 'L';
				});
				$.each(h_hl_list, function(index, item) {
					$('#hlDivTbl_16003').append( '<tr>'+'<td>'+item.RNK+'</td>'
					+ (item.DPTR_SGG_NM =='세종특별자치시'?'<td>'+item.DPTR_SIDO_NM+'</td>':'<td>'+item.DPTR_SIDO_NM+" "+ item.DPTR_SGG_NM +'</td>')
					+'<td>'+item.OSD_VISITR_NUM.toLocaleString()+'</td>'
					+'<td>'+item.CNSM_AMT.toLocaleString()+'</td>'+'</tr>');
				});	
				if(h_hl_list.length===0){ 
					$('#hlDivTbl_16003').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					
					$('#hlDiv_16003').attr('searchSggArrCdList', h_hl_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#hlDiv_16003').attr('from', params2.BASE_YM1 );
					$('#hlDiv_16003').attr('to', params2.BASE_YM2 );
					$('#hlDiv_16003').attr('sggCd', params2.SGG_CD );
				}else { 
					//관광자원 유형 및 소비지출 부문 
					$('#hlDiv_16003').attr('searchSggArrCdList', h_hl_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#hlDiv_16003').attr('from', params2.BASE_YM1 );
					$('#hlDiv_16003').attr('to', params2.BASE_YM2 );
					$('#hlDiv_16003').attr('sggCd', h_hl_list[0].SGG_CD );
				}
				
				const ll_list = data.list.filter((list)=> { 
					return list.DSTNC_CMPR_CD == L_DSTNC_CMPR_CD && list.OSD_VISITR_NUM_SIGN == 'L' && list.CNSM_AMT_SIGN == 'L';
				});
				$.each(ll_list, function(index, item) {
					$('#llDivTbl_15003').append( '<tr>'+'<td>'+item.RNK+'</td>'
					+'<td>'+item.DPTR_SIDO_NM+" "+ item.DPTR_SGG_NM +'</td>'
					+'<td>'+item.OSD_VISITR_NUM.toLocaleString()+'</td>'
					+'<td>'+item.CNSM_AMT.toLocaleString()+'</td>'+'</tr>');
				});	
				if(ll_list.length===0){ 
					$('#llDivTbl_15003').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					
					$('#llDiv_15003').attr('searchSggArrCdList', ll_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#llDiv_15003').attr('from', params2.BASE_YM1 );
					$('#llDiv_15003').attr('to', params2.BASE_YM2 );
					$('#llDiv_15003').attr('sggCd', params2.SGG_CD );
				}else { 
					//관광자원 유형 및 소비지출 부문 
					$('#llDiv_15003').attr('searchSggArrCdList', ll_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#llDiv_15003').attr('from', params2.BASE_YM1 );
					$('#llDiv_15003').attr('to', params2.BASE_YM2 );
					$('#llDiv_15003').attr('sggCd', ll_list[0].SGG_CD );
				}
				
				const h_ll_list = data.list.filter((list)=> { 
					return list.DSTNC_CMPR_CD == H_DSTNC_CMPR_CD && list.OSD_VISITR_NUM_SIGN == 'L' && list.CNSM_AMT_SIGN == 'L';
				});
				$.each(h_ll_list, function(index, item) {
					$('#llDivTbl_16003').append( '<tr>'+'<td>'+item.RNK+'</td>'
					+ (item.DPTR_SGG_NM =='세종특별자치시'?'<td>'+item.DPTR_SIDO_NM+'</td>':'<td>'+item.DPTR_SIDO_NM+" "+ item.DPTR_SGG_NM +'</td>')
					+'<td>'+item.OSD_VISITR_NUM.toLocaleString()+'</td>'
					+'<td>'+item.CNSM_AMT.toLocaleString()+'</td>'+'</tr>');
				});	
				if(h_ll_list.length===0){ 
					$('#llDivTbl_16003').append( '<tr><td colspan="4">출력할 데이터가 없습니다</td></tr>');
					
					$('#llDiv_16003').attr('searchSggArrCdList', h_ll_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#llDiv_16003').attr('from', params2.BASE_YM1 );
					$('#llDiv_16003').attr('to', params2.BASE_YM2 );
					$('#llDiv_16003').attr('sggCd', params2.SGG_CD );
				}else { 
					//관광자원 유형 및 소비지출 부문 
					$('#llDiv_16003').attr('searchSggArrCdList', h_ll_list.map( list => list.DPTR_SGG_CD ).join(','));
					$('#llDiv_16003').attr('from', params2.BASE_YM1 );
					$('#llDiv_16003').attr('to', params2.BASE_YM2 );
					$('#llDiv_16003').attr('sggCd', h_ll_list[0].SGG_CD );
				}
				
			},
			complete: function(data) {
				// 유형 선택의 값 기준으로 세팅 - 근거리 차트 
/*					var distance_15003Nm = $('#distance_15003 option:selected').val();
					$('#tl15004').html(fnGetDispNm(distance_15003Nm.slice(0,1),distance_15003Nm.slice(1,2)));
					$('#tl15005').html(fnGetDispNm(distance_15003Nm.slice(0,1),distance_15003Nm.slice(1,2)));*/
					
					params2.SIGN = L_DSTNC_CMPR_CD+$('#LGroup03' ).data('value')+$('#LGroup04' ).data('value');
					params2.DSTNC_CMPR_CD = L_DSTNC_CMPR_CD;
					
					localarea_beta.chart_init_15004(params2);
        			params2.dnname = "유입도시 유형 분류(근거리) 비교 - 유형별 방문 관광자원";
	  				paramAll.push(deepCopy(params2));
					
					localarea_beta.chart_init_15005(params2);
        			params2.dnname = "유입도시 유형 분류(근거리) 비교 - 유형별 소비 업종";
	  				paramAll.push(deepCopy(params2));
	  				
	  			// 유형 선택의 값 기준으로 세팅 - 원거리 차트
/*					var distance_16003Nm = $('#distance_16003 option:selected').val();
					$('#tl16004').html(fnGetDispNm(distance_16003Nm.slice(0,1),distance_16003Nm.slice(1,2)));
					$('#tl16005').html(fnGetDispNm(distance_16003Nm.slice(0,1),distance_16003Nm.slice(1,2)));*/

					
					params2.SIGN = H_DSTNC_CMPR_CD+$('#HGroup03' ).data('value')+$('#HGroup04' ).data('value');;
					params2.DSTNC_CMPR_CD = H_DSTNC_CMPR_CD;
					
					localarea_beta.chart_init_16004(params2);
        			params.dnname = "유입도시 유형 분류(원거리)비교 - 유형별 방문 관광자원";
	  				paramAll.push(deepCopy(params2));
					
					localarea_beta.chart_init_16005(params2);
        			params.dnname = "유입도시 유형 분류(원거리)비교- 유형별 소비 업종";
	  				paramAll.push(deepCopy(params2));
				
    			$("#hhDiv_15003").removeClass('loading');
				$("#lhDiv_15003").removeClass('loading');
				$("#hlDiv_15003").removeClass('loading');
				$("#llDiv_15003").removeClass('loading');
				
				$("#hhDiv_16003").removeClass('loading');
				$("#lhDiv_16003").removeClass('loading');
				$("#hlDiv_16003").removeClass('loading');
				$("#llDiv_16003").removeClass('loading');
				
    		},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});		
		
	},
	

	chart_init_15004 : function(params){
	
		params.qid = "LN_04_01_011_002";
		params.dnname = "유입도시 유형 분류(근거리) 비교 - 유형별 방문 관광자원";
		paramAll.push(deepCopy(params));
		
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) { 
				if(params.chartId == null){
					params.chart_15004 = 'chart_15004';
				}else {
					params.chart_15004 = params.chartId;
				}
				if(typeof areaDataChart_beta.callBackChart_15001 != 'undefined')
	            { 
					chartRegParam[params.chart15004] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_15001(data, params, params.chart_15004); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
			
	},
	chart_init_15005 : function(params){
	
		params.qid = "LN_04_01_011_003";
		params.dnname = "유입도시 유형 분류(근거리) 비교 - 유형별 소비 업종";
		paramAll.push(deepCopy(params));
		
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) { 
				if(params.chartId == null){
					params.chart_15005 = 'chart_15005';
				}else {
					params.chart_15005 = params.chartId;
				}
				if(typeof areaDataChart_beta.callBackChart_15002 != 'undefined')
	            { 
					chartRegParam[params.chart15005] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_15002(data, params, params.chart_15005); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	
	},
	
	chart_init_16004 : function(params){
	
		params.qid = "LN_04_01_011_002";
		params.dnname = "유입도시 유형 분류(원거리)비교 - 유형별 방문 관광자원";
		paramAll.push(deepCopy(params));
		
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) { 
				if(params.chartId == null){
					params.chart_16004 = 'chart_16004';
				}else {
					params.chart_16004 = params.chartId;
				}
				if(typeof areaDataChart_beta.callBackChart_15001 != 'undefined')
	            { 
					chartRegParam[params.chart16004] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_15001(data, params, params.chart_16004); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
			
	},
	chart_init_16005 : function(params){
	
		params.qid = "LN_04_01_011_003";
		params.dnname = "유입도시 유형 분류(원거리)비교- 유형별 소비 업종";
		paramAll.push(deepCopy(params));
		
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) { 
				if(params.chartId == null){
					params.chart_16005 = 'chart_16005';
				}else {
					params.chart_16005 = params.chartId;
				}
				if(typeof areaDataChart_beta.callBackChart_15002 != 'undefined')
	            { 
					chartRegParam[params.chart16005] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_15002(data, params, params.chart_16005); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	
	},	
	chart_init_52_01 : function(params){ 
 		params.qid = "LN_11_01_010";
 		params.dnname = "지역화폐 관광소비 추이";

		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId_20313 = 'chart_20313';
				}else {
					params.chartId_20313 = params.chartId;
				}
				if(typeof areaDataChart_beta.callBackChart_52_01 != 'undefined')
	            {
					chartRegParam[params.chartId_20313] = $.extend({}, params, {SGG_PARAM_CODE : ""} ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_52_01(data, '', params.chartId_20313); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	}, 
	
	
	
}
const localarea_beta = local_page_beta; 


function getDataSign(str){
	if( str.includes("증가") ){
		return str.replace('증가', '<div class="imgSign"><img class="up" alt="증가"></div>');
	} else if( str.includes("상승") ){
		return str.replace('상승', '<div class="imgSign"><img class="up" alt="증가"></div>');
	} else if( str.includes("감소") ){
		return str.replace('감소', '<div class="imgSign"><img class="down"  alt="감소"></div>');
	} else if( str.includes("하락") ){
		return str.replace('하락', '<div class="imgSign"><img class="down"  alt="감소"></div>');
	} else{
		return str.replace('동일', '<div class="imgSign"><img class="equal"  alt="동일"></div>');
	}
}

async function getData(params)
{
	const rlt =  await localarea_beta.chart_check_prev_date(params);
	params.P_BASE_YM1 = rlt.list[0].P_START_DAY;
	params.P_BASE_YM2 = rlt.list[0].P_END_DAY;
	params.P_GAP = rlt.list[0].GAP;
			     
	var SGGCD1 = params.SGG_CD;
	loadingStart(); //로딩 시작 함수	
	if (params.tabDiv == '1'){
		
		params.qid = "LN_04_01_013";
	    $.ajax(
	    {
	        url: "/visualize/getTempleteData.do",
	        type: "POST",
	        data: params,
	        success: function(data) {
				if(typeof areaDataChart_beta.callBackChart_2013  != 'undefined')
	            {
					areaDataChart_beta.callBackChart_2013(data, ''); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
	    }); 
	    /*
	    20241108 미사용 확인
	    area_data_form_beta2 영역
	    //////////////////////////////////////////////////////////////////////////////////////////////
	    NOT Found Chart_2011, Chart_2012
	    params.qid = "LN_04_01_022";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if(typeof areaDataChart_beta.callBackChart_2011_1 != 'undefined')
	            {
					areaDataChart_beta.callBackChart_2011_1(data, ''); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		params.qid = "LN_04_01_019";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if(typeof areaDataChart_beta.callBackChart_2012_1 != 'undefined')
	            {
					areaDataChart_beta.callBackChart_2012_1(data, ''); //차트 콜백함수를 불러준다.
	            }	 
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		params.qid = "LN_04_01_008_001";
		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if(typeof areaDataChart_beta.callBackChart_20110_3 != 'undefined')
	            {
					params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
					chartRegParam['chart_20110_3'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20110_3(data, '', 'chart_20110_3'); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		params.qid = "LN_04_01_008_002";
		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if(typeof areaDataChart_beta.callBackChart_20110_4 != 'undefined')
	            {
					params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
					chartRegParam['chart_20110_4'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20110_4(data, '', 'chart_20110_4'); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	    */
	    params.qid = "LN_03_01_036";
	    params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				rmLoading('tpopular_2');
				$("#popular1_2").empty(); 
				if(data.list.length == 0)$("#popular1").append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");  
				var ITS_BRO_ID = "";
	   			$.each(data.list, function (index, item) {   
	   				if(index == 0) ITS_BRO_ID = item.ITS_BRO_ID;
	   				$("#popular1_2").append("<tr><td>"+(index+1)+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.ADDR_ROAD_NM+"\">"+item.KTO_CATE_NAME_B+"</td></tr>");
	      		 }); 
	   			params.ITS_BRO_ID = ITS_BRO_ID;
	   			//localarea_beta.chart_init_42(params);
	   	   		paramAll.push(deepCopy(params))
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	
		params.qid = "LN_03_01_037";
		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				$("#popular2_2").empty();   
				if(data.list.length == 0)$("#popular2").append("<tr><td colspan='5'>출력할 데이터가 없습니다.</td></tr>");   
	   			$.each(data.list, function (index, item) {   
	   				$("#popular2_2").append("<tr><td>"+(index+1)+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_NAME_B+"\">"+item.KTO_CATE_NAME_B+"</td></tr>");
	      		 }); 
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});		

		params.qid = "LN_03_01_038";
		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				$("#popular3_2").empty();   
				if(data.list.length == 0)$("#popular3").append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");   
	   			$.each(data.list, function (index, item) {    
	   				$("#popular3_2").append("<tr><td>"+(index+1)+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_NAME_B+"\">"+item.KTO_CATE_NAME_B+"</td></tr>");
	      		 }); 
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		/*
		// 20241108
		// area_data_form_beta2 영역
		params.qid = "LN_02_01_014";
		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if(typeof areaDataChart_beta.callBackChart_20112_1 != 'undefined')
	            {
					params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
					chartRegParam['chart_20112_1'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20112_1(data, '', 'chart_20112_1'); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		
	 		params.qid = "LN_03_010_001";
	 		params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if(typeof areaDataChart_beta.callBackChart_20114_1 != 'undefined')
		            {
						chartRegParam['chart_20114_1'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_20114_1(data, '', 'chart_20114_1'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
			
	 		params.qid = "LN_03_010_002";
	 		params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if(typeof areaDataChart_beta.callBackChart_20114_2 != 'undefined')
		            {
						chartRegParam['chart_20114_2'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_20114_2(data, '', 'chart_20114_2'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
			*/
	}else if (params.tabDiv == '2'){
		params.qid = "LN_02_01_009";
		//params.qid = "LN_03_01_004_001";
		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if(typeof areaDataChart_beta.callBackChart_20511 != 'undefined')
	            {
					params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
					chartRegParam['chart_20511_2'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20511(data, '', 'chart_20511_2'); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		
		params.qid = "LN_04_01_009";
		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if(typeof areaDataChart_beta.callBackChart_20211 != 'undefined')
	            {
					params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
					chartRegParam['chart_20211_2'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20211(data, '', 'chart_20211_2', params.dispYn); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		}); 
		
	    params.qid = "LN_04_01_008";
		 params.SGG_CD = params.SGG_CD2; 
		    $.ajax(
		    {
		        url: localarea_beta.url,
		        type: "POST",
		        data: params,
		        success: function(data) {
		       	if(typeof areaDataChart_beta.callBackChart_12022_2 != 'undefined')
		           {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_12022_2'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_12022_2(data, '', 'chart_12022_2'); //차트 콜백함수를 불러준다.
		            } },
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
		    });     
	    
		   /* 
		    20241108
		    area_data_form_beta2영역
		    
		    params.qid = "LN_04_01_016";
		    params.SGG_CD = params.SGG_CD2; 
		    $.ajax(
		    {
		        url: localarea_beta.url,
		        type: "POST",
		        data: params,
		        success: function(data) {
		        	if (params.tkeyword1215 == null){
		        		rmLoading('tkeyword1215');
		        	}else {
		        	   rmLoading(params.tkeyword1215)	
		        	}
		        	if (params.chartId == null ) {
		        		params.chartId1215 = 'keywordList1215'
		        	}else {
		        		params.chartId1215 = params.chartId
		        	}  
		        	$("#" + params.chartId1215).empty(); 
		        	if(data.list == null || data.list.length == 0) {
		        		$("#" + params.chartId1215).append("<tr><td colspan='5'>출력할 데이터가 없습니다.</td></tr>");   
		        	}else {
		        		$.each(data.list, function (index, item) {
		        			var visitNm;
		        			if(item.DPTR_REGN_NM == item.DPTR_REGN_DTL_NM ) {
		        				visitNm = item.DPTR_REGN_NM
		        			}else {
		        				visitNm = item.DPTR_REGN_NM + " " + item.DPTR_REGN_DTL_NM;
		        			}
		        			
		        			$("#" + params.chartId1215).append("<tr><td>"+item.RK+"</td><td class=\"ellipsis keyword\">"+visitNm+"</td><td class=\"ellipsis keyword\">"+item.TOT_DTL_TOU_NUM_RATE.toLocaleString()+"%</td></tr>");
		        		});
		        	}
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
		    });

		params.qid = "LN_04_01_010";
		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				
				if(typeof areaDataChart_beta.callBackChart_2010 != 'undefined')
	            {
					params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
					chartRegParam['chart_2010_2'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_2010(data, '', 'chart_2010_2'); //차트 콜백함수를 불러준다.
	            }
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		
		params.qid = "LN_04_01_008_010";
		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				
				if(typeof areaDataChart_beta.callBackChart_20212 != 'undefined')
	            {
					params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
					chartRegParam['chart_20212_2'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20212(data, '', 'chart_20212_2'); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		*/
		params.qid = "LN_03_010_003";
		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				
				if(typeof areaDataChart_beta.callBackChart_20213 != 'undefined')
	            {
					chartRegParam['chart_20213_2'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20213(data, '', 'chart_20213_2'); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		params.qid = "LN_02_01_004";
		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
			
				if(typeof areaDataChart_beta.callBackChart_20214 != 'undefined')
	            {
					params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
					chartRegParam['chart_20214_2'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20214(data, '', 'chart_20214_2'); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		
 		params.qid = "LN_03_01_004";
 		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId04 = 'chart_04_2'
				}else {
					params.chartId04 = params.chartId
				}
				if(typeof areaDataChart_beta.callBackChart_04 != 'undefined')
	            {
					chartRegParam[params.chartId04] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_04(data, '', params.chartId04); //차트 콜백함수를 불러준다.
	            }
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
 		params.qid = "LN_03_01_045";
 		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId38 = 'chart_38_2'
				}else {
					params.chartId38 = params.chartId
				}
				if(typeof callBackChart.callBackChart_38 != 'undefined')
	            {
					chartRegParam[params.chartId38] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_38(data, '', params.chartId38); //차트 콜백함수를 불러준다.
	            }
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
 		/*params.qid = "LN_03_01_046";
 		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId39 = 'chart_39_2'
				}else {
					params.chartId39 = params.chartId
				}
				if(typeof callBackChart.callBackChart_39 != 'undefined')
	            {
					chartRegParam[params.chartId39] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_39(data, '', params.chartId39); //차트 콜백함수를 불러준다.
	            }
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});*/
	}else if (params.tabDiv == '3'){

		// 외지인만 표출하기에
		if($("#content").find("#chart_20611_2").length > 0 ){
			params.qid = "LN_02_01_011_001";
			params.SGG_CD = params.SGG_CD2; 
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					
					if(typeof areaDataChart_beta.callBackChart_20611 != 'undefined')
		            {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_20611_2'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_20611(data, '', 'chart_20611_2'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
		}
		
		params.qid = "LN_02_01_011_002";
		params.SGG_CD = params.SGG_CD2; 
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				
				if(typeof areaDataChart_beta.callBackChart_20611 != 'undefined')
	            {
					params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
					chartRegParam['chart_20611_21'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20611(data, '', 'chart_20611_21'); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		
		// 외지인만 표출하기에
		if($("#content").find("#chart_20611_22").length > 0 ){
			params.qid = "LN_02_01_011_003";
			params.SGG_CD = params.SGG_CD2; 
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					
					if(typeof areaDataChart_beta.callBackChart_20611 != 'undefined')
		            {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_20611_22'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_20611(data, '', 'chart_20611_22'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
		}
 		/*params.qid = "LN_03_01_052";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId41 = 'chart_41_2'
				}else {
					params.chartId41 = params.chartId
				}
				if(typeof callBackChart.callBackChart_41 != 'undefined')
	            {
					chartRegParam[params.chartId41] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_41(data, params, params.chartId41); //차트 콜백함수를 불러준다.
	            }
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});*/
		
		// 외지인만 표출하기에
		if($("#content").find("#chart_41_1").length > 0 ){
			params.qid = "LN_03_01_052";
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if (params.chartId == null ) {
						params.chartId41 = 'chart_41_1'
					}else {
						params.chartId41 = params.chartId
					}
					if(typeof callBackChart.callBackChart_41 != 'undefined')
		            {
						chartRegParam[params.chartId41] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						callBackChart.callBackChart_41(data, params, params.chartId41); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			})
		}
 		params.qid = "LN_03_01_052_01";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId41_01 = 'chart_41_2'
				}else {
					params.chartId41_01 = params.chartId
				}
				if(typeof callBackChart.callBackChart_41_01 != 'undefined')
	            { 
					chartRegParam[params.chartId41_01] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_41_01(data, params, params.chartId41_01); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		
		// 외지인만 표출하기에
		if($("#content").find("#chart_41_3").length > 0 ){
	 		params.qid = "LN_03_01_052_02";
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if (params.chartId == null ) {
						params.chartId41_02 = 'chart_41_3'
					}else {
						params.chartId41_02 = params.chartId
					}
					if(typeof callBackChart.callBackChart_41_02 != 'undefined')
		            { 
						chartRegParam[params.chartId41_02] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						callBackChart.callBackChart_41_02(data, params, params.chartId41_02); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
		}
		// 외지인만 표출하기에
		if($("#content").find("#chart_20612_1").length > 0 ){
			params.qid = "LN_02_01_013";
			params.SGG_CD = params.SGG_CD2; 
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					
					if(typeof areaDataChart_beta.callBackChart_20612 != 'undefined')
		            {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_20612_1'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_20612(data, '', 'chart_20612_1'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
		}
		params.qid = "LN_02_01_013_01";
		params.SGG_CD = params.SGG_CD2; 
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				
				if(typeof areaDataChart_beta.callBackChart_20612 != 'undefined')
	            {
					params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
					chartRegParam['chart_20612_2'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20612(data, '', 'chart_20612_2'); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		
		// 외지인만 표출하기에
		if($("#content").find("#chart_20612_3").length > 0 ){
			params.qid = "LN_02_01_013_02";
			params.SGG_CD = params.SGG_CD2; 
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					
					if(typeof areaDataChart_beta.callBackChart_20612 != 'undefined')
		            {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_20612_3'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_20612(data, '', 'chart_20612_3'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
		}
		
	  	params.qid = "LN_03_01_005"; 
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId05 = 'chart_05_2'
				}else {
					params.chartId05 = params.chartId
				}
				if(typeof callBackChart.callBackChart_05 != 'undefined')
	            {
					params.SGG_NM = $("#sggNm2").val();
					chartRegParam[params.chartId05] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_05(data, params, params.chartId05); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		/*
		20241108
		area_data_form_beta2
		
		params.qid = "LN_02_01_011";
		params.SGG_CD = params.SGG_CD2; 
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if(typeof areaDataChart_beta.callBackChart_20613 != 'undefined')
	            {
					params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
					chartRegParam['chart_20613_2'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20613(data, '', 'chart_20613_2'); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		
		params.qid = "LN_02_01_012";
		params.SGG_CD = params.SGG_CD2; 
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
			
				if(typeof areaDataChart_beta.callBackChart_20614 != 'undefined')
	            {
					params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
					chartRegParam['chart_20614_2'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20614(data, '', 'chart_20614_2'); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		*/
		// 외지인만 표출하기에
		if($("#content").find("#chart_07_1").length > 0 ){
			params.qid = "LN_03_01_007";
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if (params.chartId == null ) {
						params.chartId07 = 'chart_07_1'
					}else {
						params.chartId07 = params.chartId
					}
					if(typeof callBackChart.callBackChart_07 != 'undefined')
		            {
						chartRegParam[params.chartId07] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						callBackChart.callBackChart_07(data, '', params.chartId07); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});	
		}
		params.qid = "LN_03_01_007_01";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId07 = 'chart_07_2'
				}else {
					params.chartId07 = params.chartId
				}
				if(typeof callBackChart.callBackChart_07 != 'undefined')
	            {
					chartRegParam[params.chartId07] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_07(data, '', params.chartId07); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});	
		// 외지인만 표출하기에
		if($("#content").find("#chart_07_3").length > 0 ){
			params.qid = "LN_03_01_007_02";
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if (params.chartId == null ) {
						params.chartId07 = 'chart_07_3'
					}else {
						params.chartId07 = params.chartId
					}
					if(typeof callBackChart.callBackChart_07 != 'undefined')
		            {
						chartRegParam[params.chartId07] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						callBackChart.callBackChart_07(data, '', params.chartId07); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});	
		}
		
		// 외지인만 표출하기에
		if($("#content").find("#chart_06_1").length > 0 ){
			params.qid = "LN_03_01_006";
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if (params.chartId == null ) {
						params.chartId06 = 'chart_06_1'
					}else {
						params.chartId06 = params.chartId
					}
					if(typeof callBackChart.callBackChart_06 != 'undefined')
		            {
						chartRegParam[params.chartId06] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						callBackChart.callBackChart_06(data, '',params.chartId06); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});	
		}
		params.qid = "LN_03_01_006_01";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId06 = 'chart_06_2'
				}else {
					params.chartId06 = params.chartId
				}
				if(typeof callBackChart.callBackChart_06 != 'undefined')
	            {
					chartRegParam[params.chartId06] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_06(data, '',params.chartId06); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});	
		// 외지인만 표출하기에
		if($("#content").find("#chart_06_3").length > 0 ){
			params.qid = "LN_03_01_006_02";
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if (params.chartId == null ) {
						params.chartId06 = 'chart_06_3'
					}else {
						params.chartId06 = params.chartId
					}
					if(typeof callBackChart.callBackChart_06 != 'undefined')
		            {
						chartRegParam[params.chartId06] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						callBackChart.callBackChart_06(data, '',params.chartId06); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});	
		}
 		params.qid = "LN_03_01_053";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId42 = 'chart_42_02'
				}else {
					params.chartId42 = params.chartId
				}
				if(typeof callBackChart.callBackChart_42 != 'undefined')
	            {
					chartRegParam[params.chartId42] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_42(data, '', params.chartId42); //차트 콜백함수를 불러준다.
	            }
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
 		params.qid = "LN_03_01_054";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId43 = 'chart_43_02'
				}else {
					params.chartId43 = params.chartId
				}
				if(typeof callBackChart.callBackChart_43 != 'undefined')
	            {
					chartRegParam[params.chartId43] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_43(data, params, params.chartId43); //차트 콜백함수를 불러준다.
	            }
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});		
	}else if (params.tabDiv == '4'){
	
	 		params.qid = "LN_04_01_008_003";
	 		params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if(typeof areaDataChart_beta.callBackChart_20311 != 'undefined')
		            {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_20311_3'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_20311(data, '', 'chart_20311_3'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
			
			params.qid = "LN_04_01_008_003_01";
	 		params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if(typeof areaDataChart_beta.callBackChart_20311_01 != 'undefined')
		            {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_20311_3_01'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_20311_01(data, '', 'chart_20311_3_01'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
			
			params.qid = "LN_04_01_008_003_02";
	 		params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if(typeof areaDataChart_beta.callBackChart_20311_02 != 'undefined')
		            {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_20311_3_02'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_20311_02(data, '', 'chart_20311_3_02'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
	 		/*params.qid = "LN_04_01_008_004";
	 		params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if(typeof areaDataChart_beta.callBackChart_20311_1 != 'undefined')
		            {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_20311_4'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_20311_1(data, '', 'chart_20311_4'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});*/
			params.qid = "LN_04_01_006";
			params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					
					if(typeof areaDataChart_beta.callBackChart_2006 != 'undefined')
		            {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_2006_3'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_2006(data, '','chart_2006_3'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
			params.qid = "LN_04_01_006_01";
			params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					
					if(typeof areaDataChart_beta.callBackChart_2006_01 != 'undefined')
		            {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_2006_4'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_2006_01(data, '','chart_2006_4'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
			params.qid = "LN_04_01_006_02";
			params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					
					if(typeof areaDataChart_beta.callBackChart_2006_02 != 'undefined')
		            {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_2006_5'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_2006_02(data, '','chart_2006_5'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
			/*params.qid = "LN_04_01_006_001";
			params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if(typeof areaDataChart_beta.callBackChart_2006_1 != 'undefined')
		            {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_2006_4'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_2006_1(data, '','chart_2006_4'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});*/
			params.qid = "LN_02_01_007";
			params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if(typeof areaDataChart_beta.callBackChart_20312 != 'undefined')
		            {
						params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
						chartRegParam['chart_20312_2'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						areaDataChart_beta.callBackChart_20312(data, '', 'chart_20312_2'); //차트 콜백함수를 불러준다.
		            }
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
			
			
			if( params.touDivCd == '2'){
				//지역화폐 관광소비 추이 ( 비교지역 )
				params.qid = "LN_11_01_010";
				params.SGG_CD = params.SGG_CD2;
				$.ajax({
					url: localarea_beta.url,
					type: "POST",
					data: params,
					success: function(data) {
						if(typeof areaDataChart_beta.callBackChart_52_01 != 'undefined')
			            {
							params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
							chartRegParam['chart_20313_2'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
							areaDataChart_beta.callBackChart_52_01(data, '', 'chart_20313_2'); //차트 콜백함수를 불러준다.
			            }
					},
					error: function(status, e) {
						console.log(JSON.stringify(status)); 
						console.log(JSON.stringify(e)); 
					}
				});
			}
			
			
			var el = document.getElementById('chart_45_2');

		    maybeDisposeChart('chart_45_2');
		    
			if (el != null) {
				el.classList.add("loading");
			}
			
		 	params.qid = "LN_03_03_058";		 	
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if (params.chartId == null ) {
						params.chartId45 = 'chart_45_2'
					}else {
						params.chartId45 = params.chartId
					}
					if(typeof callBackChart.callBackChart_45 != 'undefined')
		            {
						
						chartRegParam[params.chartId45] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						callBackChart.callBackChart_45(data, '', params.chartId45); //차트 콜백함수를 불러준다.
		            }
					
				},
	    		complete: function(data) {
	    			//Loading bar out
	    			//loadingStop();	    		  	
	    		},				
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
			
			var el = document.getElementById('chart_45_3');

		    maybeDisposeChart('chart_45_3');
		    
			if (el != null) {
				el.classList.add("loading");
			}
			params.qid = "LN_03_03_058_01";		 	
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if (params.chartId == null ) {
						params.chartId45 = 'chart_45_3'
					}else {
						params.chartId45 = params.chartId
					}
					if(typeof callBackChart.callBackChart_45_01 != 'undefined')
		            {
						
						chartRegParam[params.chartId45] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						callBackChart.callBackChart_45_01(data, '', params.chartId45); //차트 콜백함수를 불러준다.
		            }
					
				},
	    		complete: function(data) {
	    			//Loading bar out
	    			//loadingStop();	    		  	
	    		},				
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
			
			var el = document.getElementById('chart_45_4');

		    maybeDisposeChart('chart_45_4');
		    
			if (el != null) {
				el.classList.add("loading");
			}
			params.qid = "LN_03_03_058_02";		 	
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if (params.chartId == null ) {
						params.chartId45 = 'chart_45_4'
					}else {
						params.chartId45 = params.chartId
					}
					if(typeof callBackChart.callBackChart_45_02 != 'undefined')
		            {
						
						chartRegParam[params.chartId45] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						callBackChart.callBackChart_45_02(data, '', params.chartId45); //차트 콜백함수를 불러준다.
		            }
					
				},
	    		complete: function(data) {
	    			//Loading bar out
	    			//loadingStop();	    		  	
	    		},				
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
			
			/*params.qid = "LN_03_03_059";		 	
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if (params.chartId == null ) {
						params.chartId45_3 = 'chart_45_3'
					}else {
						params.chartId45_3 = params.chartId
					}
					if(typeof callBackChart.callBackChart_45_3 != 'undefined')
		            {
						
						chartRegParam[params.chartId45_3] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
						callBackChart.callBackChart_45_3(data, '', params.chartId45_3); //차트 콜백함수를 불러준다.
		            }
					
				},
	    		complete: function(data) {
	    			//Loading bar out
	    			//loadingStop();	    		  	
	    		},				
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});*/
			
			// 20250513
			/*params.qid = "LN_03_01_068";
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if (params.tkeyword1212 == null){
						rmLoading('tkeyword1212002');
					}else {
					   rmLoading(params.tkeyword1212)	
					}
					if (params.chartId == null ) {
						params.chartId72 = 'keywordList1212002'
					}else {
						params.chartId72 = params.chartId
					}  
					$("#" + params.chartId72).empty(); 
					if(data.list.length == 0) {
						$("#" + params.chartId72).append("<tr><td colspan='5'>출력할 데이터가 없습니다.</td></tr>");   
					}else {
		    			$.each(data.list, function (index, item) {   
		    				$("#" + params.chartId72).append("<tr><td>"+item.RK+"</td><td class=\"ellipsis keyword\">"+item.SIDO_NM+"</td><td class=\"ellipsis keyword\">"+item.RATE.toLocaleString()+"%</td></tr>");    	 
		                      
		    			});
					}
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});*/
			
	}else if (params.tabDiv == '5'){
		params.qid = "LN_04_01_019";
		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if(typeof areaDataChart_beta.callBackChart_20411 != 'undefined')
	            {
					params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
					chartRegParam['chart_20411_2'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20411(data, params, 'chart_20411_2'); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		params.qid = "LN_04_01_019_001";
		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if(typeof areaDataChart_beta.callBackChart_20412 != 'undefined')
	            {
					params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
					chartRegParam['chart_20412_2'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20412(data, '', 'chart_20412_2'); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		params.qid = "LN_04_01_019_002";
		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if(typeof areaDataChart_beta.callBackChart_20413 != 'undefined')
	            {
					params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
					chartRegParam['chart_12093'] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_20413(data, '', 'chart_12093'); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
			params.qid = "LN_04_01_019_003";
			params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if (params.tsnsList == null){
						rmLoading('tkeyword21');
					}else {
					   rmLoading(params.tsnsList)	
					}
					
					$("#keywordList21").empty(); 
					if(data.list.length == 0)$("#keywordList21").append("<tr><td colspan='5'>출력할 데이터가 없습니다.</td></tr>");   
	    			$.each(data.list, function (index, item) {   
	    				$("#keywordList21").append("<tr><td>"+item.RK+"</td><td class=\"ellipsis keyword\">"+item.KTO_SCLS1+"</td><td class=\"ellipsis keyword\">"+item.KWRD+"</td><td class=\"ellipsis keyword\">"+item.FLQ1.toLocaleString()+"</td></tr>");    	 
	                      
	    			});   
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
			params.qid = "LN_04_01_019_004";
			params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					if (params.tsnsList == null){
						rmLoading('tkeyword22');
					}else {
					   rmLoading(params.tsnsList)	
					}
					
					$("#keywordList22").empty(); 
					if(data.list.length == 0)$("#keywordList22").append("<tr><td colspan='5'>출력할 데이터가 없습니다.</td></tr>");   
	    			$.each(data.list, function (index, item) {   
	    				$("#keywordList22").append("<tr><td>"+item.RK+"</td><td class=\"ellipsis keyword\">"+item.KTO_SCLS2+"</td><td class=\"ellipsis keyword\">"+item.KWRD+"</td><td class=\"ellipsis keyword\">"+item.FLQ2+"</td></tr>");    	 
	                      
	    			});   
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
	}else if (params.tabDiv == '6'){
			params.qid = "LN_03_012_001_001";
			params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					rmLoading('tpchrgList2');
					$("#pchrg4").empty(); 
					$("#thcol4").empty(); 
					$("#thmonth4").empty(); 
					$('#thcol4').append("<col style=\"width:3%;\">");
					$('#thcol4').append("<col style=\"width:15%;\">");
					$('#thcol4').append("<col style=\"width:8%;\">");
					$('#thcol4').append("<col style=\"width:8%;\">");
					$('#thcol4').append("<col style=\"width:6%;\">");
					$('#thmonth4').append("<th class=\"align-middle\">순위</th>");
					$('#thmonth4').append("<th class=\"align-middle\">관광지명</th>");
					$('#thmonth4').append("<th class=\"align-middle\">시도</th>");
					$('#thmonth4').append("<th class=\"align-middle\">시군구</th>");
					$('#thmonth4').append("<th class=\"align-middle\">입장객 총계</th>");
					
					 if (data.list.length > 0){
						 var date1 = data.list[0].BASE_YM; 
						 $('#thcol4').append("<col style=\"\">");
						$('#thmonth4').append("<th class=\"align-middle\">"+data.list[0].BASE_YM +"</th>"); 
					 }
					
					 for (i=1; i<data.list.length; i++) {
						 if (date1 == data.list[i].BASE_YM){
							 break;
						 }else if (date1 != data.list[i].BASE_YM && data.list[i].BASE_YM != undefined) {
							 $('#thcol4').append("<col style=\"\">");
							 $('#thmonth4').append("<th class=\"align-middle\">"+data.list[i].BASE_YM +"</th>");
						 }
					}
					 var html = "";
					 var idx = 0;
					 $.each(data.list, function (index, item) {
						 if(index == 0){
							 html = "<tr><td class=\"ellipsis keyword\"\>"+item.RK+"</td>"+
				   			 	"<td class=\"ellipsis keyword\" title=\""+item.TAR_ID+"\">"+item.TAR_ID+"</td>"+
				   			 	"<td class=\"ellipsis keyword\">"+item.SIDO_NM+"</td>"+
				   			 	"<td class=\"ellipsis keyword\">"+item.SGG_NM+"</td>" +
				   			 	"<td class=\"ellipsis keyword\">"+item.TOTAL_NUM.toLocaleString()+"</td>" +
				   			 	"<td class=\"ellipsis keyword\">"+item.ALL_TOU_NUM.toLocaleString()+"</td>" ;
						 }
						 else{
							 if(data.list[idx].TAR_ID == data.list[index].TAR_ID){
								 html += "<td class=\"ellipsis keyword\">"+item.ALL_TOU_NUM.toLocaleString()+"</td>"
								 idx++;
							 }else{
								html += "<tr><td class=\"ellipsis keyword\"\>"+item.RK+"</td>"+
						   		 	"<td class=\"ellipsis keyword\" title=\""+item.TAR_ID+"\">"+item.TAR_ID+"</td>"+
						   		 	"<td class=\"ellipsis keyword\">"+item.SIDO_NM+"</td>"+
						   		 	"<td class=\"ellipsis keyword\">"+item.SGG_NM+"</td>" +
						   		 	"<td class=\"ellipsis keyword\">"+item.TOTAL_NUM.toLocaleString()+"</td>" +
						   		 	"<td class=\"ellipsis keyword\">"+item.ALL_TOU_NUM.toLocaleString()+"</td>" ; 
								 idx++;
							 }
						 }
						 
					}); 
					 $("#pchrg4").html(html);
					 if(data.list.length < 1) {
							$("#pchrg4").append("<tr><td colspan='5'>출력할 데이터가 없습니다.</td></tr>");
					}
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
			params.qid = "LN_03_012_001_002";
			params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					$("#pchrg5").empty(); 
					$("#thcol5").empty(); 
					$("#thmonth5").empty(); 
					$('#thcol5').append("<col style=\"width:3%;\">");
					$('#thcol5').append("<col style=\"width:15%;\">");
					$('#thcol5').append("<col style=\"width:8%;\">");
					$('#thcol5').append("<col style=\"width:8%;\">");
					$('#thcol5').append("<col style=\"width:6%;\">");
					$('#thmonth5').append("<th class=\"align-middle\">순위</th>");
					$('#thmonth5').append("<th class=\"align-middle\">관광지명</th>");
					$('#thmonth5').append("<th class=\"align-middle\">시도</th>");
					$('#thmonth5').append("<th class=\"align-middle\">시군구</th>");
					$('#thmonth5').append("<th class=\"align-middle\">입장객 총계</th>");
					
					 if (data.list.length > 0){
						 var date1 = data.list[0].BASE_YM; 
						 $('#thcol5').append("<col style=\"\">");
						$('#thmonth5').append("<th class=\"align-middle\">"+data.list[0].BASE_YM +"</th>"); 
					 }
					 for (i=1; i<data.list.length; i++) {
						 if (date1 == data.list[i].BASE_YM){
							 break;
						 }else if (date1 != data.list[i].BASE_YM && data.list[i].BASE_YM != undefined) {
							 $('#thcol5').append("<col style=\"\">");
							 $('#thmonth5').append("<th class=\"align-middle\">"+data.list[i].BASE_YM +"</th>");
						 }
					}
					 var html = "";
					 var idx = 0;
					 $.each(data.list, function (index, item) {
						 if(index == 0){
							 html = "<tr><td class=\"ellipsis keyword\"\>"+item.RK+"</td>"+
				   			 	"<td class=\"ellipsis keyword\" title=\""+item.TAR_ID+"\">"+item.TAR_ID+"</td>"+
				   			 	"<td class=\"ellipsis keyword\">"+item.SIDO_NM+"</td>"+
				   			 	"<td class=\"ellipsis keyword\">"+item.SGG_NM+"</td>" +
				   			 	"<td class=\"ellipsis keyword\">"+item.TOTAL_NUM.toLocaleString()+"</td>" +
				   			 	"<td class=\"ellipsis keyword\">"+item.NATI_TOU_NUM.toLocaleString()+"</td>" ;
						 }
						 else{
							 if(data.list[idx].TAR_ID == data.list[index].TAR_ID){
								 html += "<td class=\"ellipsis keyword\">"+item.NATI_TOU_NUM.toLocaleString()+"</td>"
								 idx++;
							 }else{
								html += "<tr><td class=\"ellipsis keyword\"\>"+item.RK+"</td>"+
						   		 	"<td class=\"ellipsis keyword\" title=\""+item.TAR_ID+"\">"+item.TAR_ID+"</td>"+
						   		 	"<td class=\"ellipsis keyword\">"+item.SIDO_NM+"</td>"+
						   		 	"<td class=\"ellipsis keyword\">"+item.SGG_NM+"</td>" +
						   		 	"<td class=\"ellipsis keyword\">"+item.TOTAL_NUM.toLocaleString()+"</td>" +
						   		 	"<td class=\"ellipsis keyword\">"+item.NATI_TOU_NUM.toLocaleString()+"</td>" ; 
								 idx++;
							 }
						 }
						 
					}); 
					 $("#pchrg5").html(html);
					 if(data.list.length < 1) {
							$("#pchrg5").append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");
						}
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
			params.qid = "LN_03_012_001_003";
			params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					$("#pchrg6").empty(); 
					$("#thcol6").empty(); 
					$("#thmonth6").empty(); 
					$('#thcol6').append("<col style=\"width:3%;\">");
					$('#thcol6').append("<col style=\"width:15%;\">");
					$('#thcol6').append("<col style=\"width:8%;\">");
					$('#thcol6').append("<col style=\"width:8%;\">");
					$('#thcol6').append("<col style=\"width:6%;\">");
					$('#thmonth6').append("<th class=\"align-middle\">순위</th>");
					$('#thmonth6').append("<th class=\"align-middle\">관광지명</th>");
					$('#thmonth6').append("<th class=\"align-middle\">시도</th>");
					$('#thmonth6').append("<th class=\"align-middle\">시군구</th>");
					$('#thmonth6').append("<th class=\"align-middle\">입장객 총계</th>");
					
					 if (data.list.length > 0){
						 var date1 = data.list[0].BASE_YM; 
						 $('#thcol6').append("<col style=\"\">");
						$('#thmonth6').append("<th class=\"align-middle\">"+data.list[0].BASE_YM +"</th>"); 
					 }
					 for (i=1; i<data.list.length; i++) {
						 if (date1 == data.list[i].BASE_YM){
							 break;
						 }else if (date1 != data.list[i].BASE_YM && data.list[i].BASE_YM != undefined) {
							 $('#thcol6').append("<col style=\"\">");
							 $('#thmonth6').append("<th class=\"align-middle\">"+data.list[i].BASE_YM +"</th>");
						 }
					}
					 var html = "";
					 var idx = 0;
					 $.each(data.list, function (index, item) {
						 if(index == 0){
							 html = "<tr><td class=\"ellipsis keyword\"\>"+item.RK+"</td>"+
				   			 	"<td class=\"ellipsis keyword\" title=\""+item.TAR_ID+"\">"+item.TAR_ID+"</td>"+
				   			 	"<td class=\"ellipsis keyword\">"+item.SIDO_NM+"</td>"+
				   			 	"<td class=\"ellipsis keyword\">"+item.SGG_NM+"</td>" +
				   			 	"<td class=\"ellipsis keyword\">"+item.TOTAL_NUM.toLocaleString()+"</td>" +
				   			 	"<td class=\"ellipsis keyword\">"+item.FRN_TOU_NUM.toLocaleString()+"</td>" ;
						 }
						 else{
							 if(data.list[idx].TAR_ID == data.list[index].TAR_ID){
								 html += "<td class=\"ellipsis keyword\">"+item.FRN_TOU_NUM.toLocaleString()+"</td>"
								 idx++;
							 }else{
								html += "<tr><td class=\"ellipsis keyword\"\>"+item.RK+"</td>"+
						   		 	"<td class=\"ellipsis keyword\" title=\""+item.TAR_ID+"\">"+item.TAR_ID+"</td>"+
						   		 	"<td class=\"ellipsis keyword\">"+item.SIDO_NM+"</td>"+
						   		 	"<td class=\"ellipsis keyword\">"+item.SGG_NM+"</td>" +
						   		 	"<td class=\"ellipsis keyword\">"+item.TOTAL_NUM.toLocaleString()+"</td>" +
						   		 	"<td class=\"ellipsis keyword\">"+item.FRN_TOU_NUM.toLocaleString()+"</td>" ; 
								 idx++;
							 }
						 }
						 
					}); 
					 $("#pchrg6").html(html);
					 if(data.list.length < 1) {
							$("#pchrg6").append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");
					}
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
		
			params.qid = "LN_03_01_036";
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					$("#popular4").empty(); 
					if(data.list.length == 0)$("#popular4").append("<tr><td colspan='5'>출력할 데이터가 없습니다.</td></tr>");  
					var ITS_BRO_ID = "";
		   			$.each(data.list, function (index, item) {   
		   				if(index == 0) ITS_BRO_ID = item.ITS_BRO_ID;
		   				$("#popular4").append("<tr><td>"+(index+1)+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.ADDR_ROAD_NM+"\">"+item.KTO_CATE_NAME_B+"</td></tr>");
		      		 }); 
		   			params.ITS_BRO_ID = ITS_BRO_ID;
		   			//localarea_beta.chart_init_42(params);
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});

			params.qid = "LN_03_01_037";
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					$("#popular5").empty();   
					if(data.list.length == 0)$("#popular5").append("<tr><td colspan='5'>출력할 데이터가 없습니다.</td></tr>");   
		   			$.each(data.list, function (index, item) {   
		   				$("#popular5").append("<tr><td>"+(index+1)+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_NAME_B+"\">"+item.KTO_CATE_NAME_B+"</td></tr>");
		      		 }); 
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});

			params.qid = "LN_03_01_038";
			params.SGG_CD = params.SGG_CD2; 
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				beforeSend:function(){ 
					$("#popularDiv").parent().addClass('loading');
		        }, 
				success: function(data) {		
					$("#popularDiv").parent().removeClass('loading');
					$("#popular6").empty();   
					if(data.list.length == 0)$("#popular6").append("<tr><td colspan='5'>출력할 데이터가 없습니다.</td></tr>");   
		   			$.each(data.list, function (index, item) {    
		   				$("#popular6").append("<tr><td>"+(index+1)+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_NAME_B+"\">"+item.KTO_CATE_NAME_B+"</td></tr>");
		      		 }); 
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
	        
			params.qid = "LN_03_01_039";
			params.SGG_CD = params.SGG_CD2; 
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					$("#areafood4").empty();   
					if(data.list.length == 0)$("#areafood4").append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");
		   			$.each(data.list, function (index, item) {     
		   				$("#areafood4").append("<tr><td>"+(index+1)+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_NAME_C+"\">"+item.KTO_CATE_NAME_C+"</td></tr>");
		      		 }); 
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});

			params.qid = "LN_03_01_040";
			params.SGG_CD = params.SGG_CD2; 
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					$("#areafood5").empty();   
					if(data.list.length == 0)$("#areafood5").append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");
		   			$.each(data.list, function (index, item) {    
		   				$("#areafood5").append("<tr><td>"+(index+1)+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_NAME_C+"\">"+item.KTO_CATE_NAME_C+"</td></tr>");
			      	 }); 
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});

			params.qid = "LN_03_01_041";
			params.SGG_CD = params.SGG_CD2; 
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				beforeSend:function(){ 	
					$("#areafoodDiv").parent().addClass('loading');
				},
				success: function(data) {
					$("#areafoodDiv").parent().removeClass('loading');
					$("#areafood6").empty();   
					if(data.list.length == 0)$("#areafood6").append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");
		   			$.each(data.list, function (index, item) { 
		   				$("#areafood6").append("<tr><td>"+(index+1)+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_NAME_C+"\">"+item.KTO_CATE_NAME_C+"</td></tr>");
			      	 }); 
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
	   
			params.qid = "LN_03_01_042";
			params.SGG_CD = params.SGG_CD2; 
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				beforeSend:function(){ 
					if (params.tcenterList == null){
						$("#tcenterList2").parent().addClass('loading');
					}else {
						$("#"+params.tcenterList).parent().addClass('loading');
					}
		        }, 
				success: function(data) {
					if (params.tcenterList == null){
						//rmLoading('tcenterList');
						$("#tcenterList2").parent().removeClass('loading');
					}else {
					   //rmLoading(params.tcenterList);	
					   $("#"+params.tcenterList).parent().removeClass('loading');
					}
					$("#centerList2").empty(); 
					if(data.list.length == 0)$("#centerList2").append("<tr><td colspan='4'>출력할 데이터가 없습니다.</td></tr>");    
					$.each(data.list, function (index, item) {     
		   				//if (index < 5) {
		   				$("#centerList2").append(
		   						"<tr onclick='goPageArea2(" 
		   							+ " \"" +item.CNTRL_POI_ID + "\""  // 중심 POI ID ( CNTRL_POI_ID )
		   							+ ", \""+  item.CNTRL_POI_X_COORD +"\""  // 중심 POI X 좌표 (CNTRL_POI_X_COORD)
			   						+ ", \""+ item.CNTRL_POI_Y_COORD + "\""  // 중심 POI Y 좌표 (CNTRL_POI_Y_COORD)
			   						+ ", \""+ item.CNTRL_SGG_CD + "\""  // 중심시군구코드( CNTRL_SGG_CD )
			   						+ ", \""+ item.RLTN_CATE_NM_LARGE + "\""  // 중심카테고리 명_대 (CNTRL_CATE_NM_LARGE) 
			   						+",\"" + item.RLTN_TAR_NM + "\""  //중심관광지명 (CNTRL_TAR_NM) 
		   						+"); return false'>"
		   						//"<tr >"
		   						+"<td class=\"ellipsis keyword\">"+(index+1)+"</td>"
		   						//이름(관광지명)
		   						+"<td class=\"ellipsis keyword\" title=\""+item.RLTN_TAR_NM+"\"><a href=\"#\">"+item.RLTN_TAR_NM+"</a></td>"
		   						//+"<td class=\"ellipsis keyword\" title=\""+item.RLTN_TAR_NM+"\">"+item.RLTN_TAR_NM+"</td>"
		   						//주소
		   						//+"<td class=\"ellipsis keyword\" title=\""+item.RLTN_TAR_ADDR_ROAD_NM+"\">"+item.RLTN_TAR_ADDR_ROAD_NM+"</td>"
		   						//구분
		   						+"<td class=\"ellipsis keyword\" title=\""+item.RLTN_CATE_NM_MIDL+"\">"+item.RLTN_CATE_NM_MIDL+"</td>" 
		   						+"</tr>");	   					
		   				//}	   			 
	                }); 
					callBackChart_center2(data, '');// 연관관광지 비교지역 불러오기
				},
				error: function(status, e) {
					if (params.tcenterList == null){
						$("#tcenterList2").parent().removeClass('loading');
					}else {
					   $("#"+params.tcenterList).parent().removeClass('loading');
					}
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				},
				complete:function(){ 
		            //(이미지 감추기 처리) 
					if (params.tcenterList == null){
						$("#tcenterList2").parent().removeClass('loading');
					}else {
					   $("#"+params.tcenterList).parent().removeClass('loading');
					}
		        }
			});
			

			
			// 내국인 관심 관광지 2
			params.qid = "LN_03_01_064";
			params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				beforeSend:function(){ 
					$("#localFevTourDiv2").parent().addClass('loading');
		        }, 
				success: function(data) {
					$("#localFevTourDiv2").parent().removeClass('loading');
					$("#localFevTourTbl2").empty();
					if(data.list.length == 0){
						$("#localFevTourTbl2").append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");
					}
					$.each(data.list, function (index, item) {
						$("#localFevTourTbl2").append("<tr>"
								+ "<td class=\"ellipsis keyword\" title=\""+item.TAR_NM+"\">"+item.TAR_NM+"</td>"
								+ "<td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_MCLS_NM+"\">"+item.KTO_CATE_MCLS_NM+"</td>"
								+ "</tr>");
						}); 
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
			
			
			// 외국인 관심 관광지 2
			params.qid = "LN_03_01_060";
			params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				beforeSend:function(){ 
					$("#langDiv").parent().addClass('loading');
		        }, 
				success: function(data) {
					$("#langDiv").parent().removeClass('loading');
					$("#langDivTbl_05").empty();
					if(data.list.length == 0){
						$("#langDivTbl_05").append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");
					}
					$.each(data.list, function (index, item) {
						$("#langDivTbl_05").append("<tr>"
								+ "<td class=\"ellipsis keyword\" title=\""+item.TAR_NM+"\">"+item.TAR_NM+"</td>"
								+ "<td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_MCLS_NM+"\">"+item.KTO_CATE_MCLS_NM+"</td>"
								+ "</tr>");
						}); 
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
			
			params.qid = "LN_03_01_061";
			params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					$("#langDivTbl_06").empty();
					if(data.list.length == 0){
						$("#langDivTbl_05").append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");
					}
					$.each(data.list, function (index, item) {
						$("#langDivTbl_06").append("<tr>"
								+ "<td class=\"ellipsis keyword\" title=\""+item.TAR_NM+"\">"+item.TAR_NM+"</td>"
								+ "<td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_MCLS_NM+"\">"+item.KTO_CATE_MCLS_NM+"</td>"
								+ "</tr>");
					}); 
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
			
			params.qid = "LN_03_01_062";
			params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					$("#langDivTbl_07").empty();
					if(data.list.length == 0){
						$("#langDivTbl_07").append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");
					}
					$.each(data.list, function (index, item) {
						$("#langDivTbl_07").append("<tr>"
								+ "<td class=\"ellipsis keyword\" title=\""+item.TAR_NM+"\">"+item.TAR_NM+"</td>"
								+ "<td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_MCLS_NM+"\">"+item.KTO_CATE_MCLS_NM+"</td>"
								+ "</tr>");
					}); 
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
			
			params.qid = "LN_03_01_063";
			params.SGG_CD = params.SGG_CD2;
			$.ajax({
				url: localarea_beta.url,
				type: "POST",
				data: params,
				success: function(data) {
					$("#langDivTbl_08").empty();
					if(data.list.length == 0){
						$("#langDivTbl_08").append("<tr><td colspan='3'>출력할 데이터가 없습니다.</td></tr>");
					}
					$.each(data.list, function (index, item) {
						$("#langDivTbl_08").append("<tr>"
								+ "<td class=\"ellipsis keyword\" title=\""+item.TAR_NM+"\">"+item.TAR_NM+"</td>"
								+ "<td class=\"ellipsis keyword\" title=\""+item.KTO_CATE_MCLS_NM+"\">"+item.KTO_CATE_MCLS_NM+"</td>"
								+ "</tr>");
					}); 
				},
				error: function(status, e) {
					console.log(JSON.stringify(status)); 
					console.log(JSON.stringify(e)); 
				}
			});
	}else if(params.tabDiv == '9'){
		params.qid = "LN_04_01_011";
		params.SGG_CD = params.SGG_CD2;
		params.dnname = "향후 30일간 방문자 추이 예측";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId4 == null ) {
					params.chartId74 = 'chart_7102'
				}else {
					params.chartId05 = params.chartId4
				}
				if(typeof areaDataChart_beta.callBackChart_71 != 'undefined')
	            {
					params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
					chartRegParam[params.chartId74] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_71(data, '', params.chartId74); //차트 콜백함수를 불러준다.
	            }
				
				var baseDate = data.list[0].BASE_DATE.substring(0, 4) + "-" + data.list[0].BASE_DATE.substring(4, 6) + "-" +data.list[0].BASE_DATE.substring(6, 8)
				
				$('#baseDate128202').text("(기준일 : " + baseDate + ")")
				
				var maxTouNum = 0 ;
	        	var maxTouNumDate = ''
	        	
	        	for(let i=0; i<data.list.length; i++){
	        		if(data.list[i].LRFRN_VISITR_ESTI_NUM > maxTouNum){
	        			maxTouNum = data.list[i].LRFRN_VISITR_ESTI_NUM
	        			maxTouNumDate = data.list[i].BASE_DATE.substring(4, 6)+ "월 " + data.list[i].BASE_DATE.substring(6, 8)+"일"
	        		}
	        	}
	        	
	        	$('#chart_7102_max').text("향후 30일 중 " +maxTouNumDate + "이 방문자가 가장 많을 것으로 예측됩니다.")
				
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		
		/* 2024.01.09 고객요청으로 미표시
		params.qid = "LN_02_01_005";
		params.SGG_CD = params.SGG_CD2;
		params.dnname = "요일/시간대 별 방문자 집중율";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId4 == null ) {
					params.chartId74 = 'chart_7202'
				}else {
					params.chartId05 = params.chartId4
				}
				if(typeof areaDataChart_beta.callBackChart_72 != 'undefined')
	            {
					params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
					chartRegParam[params.chartId74] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_72(data, '', params.chartId74); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		*/
	} else if(params.tabDiv == '10'){
		params.qid = "LN_04_01_011";
		params.SGG_CD = params.SGG_CD2;
		params.dnname = "향후 90일간 방문자 수 예측";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId4 == null ) {
					params.chartId74 = 'chart_7102'
				}else {
					params.chartId05 = params.chartId4
				}
				if(typeof areaDataChart_beta.callBackChart_71 != 'undefined')
	            {
					params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
					chartRegParam[params.chartId74] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_71(data, '', params.chartId74); //차트 콜백함수를 불러준다.
	            }
				
				var baseDate = data.list[0].BASE_DATE.substring(0, 4) + "-" + data.list[0].BASE_DATE.substring(4, 6) + "-" +data.list[0].BASE_DATE.substring(6, 8)
				
				$('#baseDate128202').text("(기준일 : " + baseDate + ")")
				
				var maxTouNum = 0 ;
	        	var maxTouNumDate = ''
	        	
	        	for(let i=0; i<data.list.length; i++){
	        		if(data.list[i].LRFRN_VISITR_ESTI_NUM > maxTouNum){
	        			maxTouNum = data.list[i].LRFRN_VISITR_ESTI_NUM
	        			maxTouNumDate = data.list[i].BASE_DATE.substring(4, 6)+ "월 " + data.list[i].BASE_DATE.substring(6, 8)+"일"
	        		}
	        	}
	        	
	        	$('#chart_7102_max').text("향후 90일 중 " +maxTouNumDate + "이 방문자가 가장 많을 것으로 예측됩니다.")
				
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		
		params.qid = "LN_02_01_005";
		params.SGG_CD = params.SGG_CD2;
		params.dnname = "요일/시간대 별 방문자 집중율";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId4 == null ) {
					params.chartId74 = 'chart_7202'
				}else {
					params.chartId05 = params.chartId4
				}
				if(typeof areaDataChart_beta.callBackChart_72 != 'undefined')
	            {
					params.SGG_PARAM_CODE = 'SGG_CD2'; // SGG_CD의 필드 파라미터 설정
					chartRegParam[params.chartId74] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					areaDataChart_beta.callBackChart_72(data, '', params.chartId74); //차트 콜백함수를 불러준다.
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	} else if(params.tabDiv == '7'){
		params.qid = "LN_04_01_010_999";
		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				if (params.chartId == null ) {
					params.chartId10 = 'chart_10_02';
				}else {
					params.chartId10 = params.chartId;
				}
				if (params.chartId2 == null ) {
					params.chartId11 = 'chart_11_02';
				}else {
					params.chartId11 = params.chartId2;
				}
				if (params.chartId3 == null ) {
					params.chartId12 = 'chart_12_02';
				}else {
					params.chartId12 = params.chartId3;
				}
				if (params.inObjDist == null) {
					params.inObjDistId = 'inObjDist2';
				}else {
					params.inObjDistId = params.inObjDist;
				}
				if (params.outObjDist == null){
					params.outObjDistId = 'outObjDist2';
				}else {
					params.outObjDistId = params.outObjDist;
				}
				if(typeof callBackChart.callBackChart_10 != 'undefined')
	            { 
				    var DSTR_REGN_DTL_NM = "";
				    var DPTR_REGN_DTL_NM = "";
				    var DSTR_REGN_DTL_CD = "";
				    var DPTR_REGN_DTL_CD = "";
				    
			    	$.each(data.list, function (index, item) {
		   				if(index <3){
		   					if(index ==0){
		   						var para = {  
		   								SGG_CD  : params.SGG_CD2,
		   								SGG_CD2  : item.TAR_SGG_CD, 
		        	   					SGG_NM : item.TO_NM,
		        	   					SGG_NM2 : item.FROM_NM,
		        	   					BASE_YM1 : params.BASE_YM1, 
		          	  			        BASE_YM2 : params.BASE_YM2, 
		          	  			        tabDiv : params.tabDiv, 
		        		                srchAreaDate : params.srchAreaDate,
		        		                chartId2 : params.chartId11
		        				};	  
		   						localarea_beta.ai_chart_init_11(para); 
		   				  	    params.dnname = "유입 목적지 유형 분포";
		   						paramAll.push(deepCopy(params));
		   						var labelText = "'<span class=\"ft-blue\">"+item.FROM_NM + '</span> ▶ ' + item.TO_NM;
		   						document.getElementById(params.inObjDistId).innerHTML = labelText+"' <span class=\"ft-blue\">유입</span> 목적지 유형 분포";
		   						/*var labelText = "'<span style=\"color : ft-blue \">"+item.FROM_NM + '</span> ▶ ' + item.TO_NM;
		   						document.getElementById(params.inObjDistId).innerHTML = labelText+"' <span style=\" color : ft-blue \">유입</span> 목적지 유형 분포";*/
		   						
		   						dn_SGG_CD2_IN = item.TAR_SGG_CD // 초기 다운로드 유출 시군구 코드
		   					}
		   						
			   				if(index < 2){
			   					DPTR_REGN_DTL_NM += item.FROM_NM +", "; 
			   					DPTR_REGN_DTL_CD += item.TAR_SGG_CD+", ";
			   				}else{
			   				    DPTR_REGN_DTL_NM += item.FROM_NM;  
			   				    DPTR_REGN_DTL_CD += item.TAR_SGG_CD;
			   				}
		   				}
		      		});
		   			$.each(data.list, function (index, item) {
		   				if(params.SGG_CD.length == 2){
		   					if(index > 15 && index < 19){
			   					if (index == 16){
			   						var para = {  
			   								SGG_CD  : params.SGG_CD2,
			   								SGG_CD2  : item.TAR_SGG_CD, 
			        	   					SGG_NM : params.SGG_NM,
			        	   					SGG_NM2 : item.TO_NM,
			        	   					BASE_YM1 : params.BASE_YM1, 
			          	  			        BASE_YM2 : params.BASE_YM2, 
			          	  			        tabDiv : params.tabDiv, 
			        		                srchAreaDate : params.srchAreaDate,
			        		                chartId3 : params.chartId12
			        				};	  
			   						localarea_beta.ai_chart_init_12(para); 
			   				  	    params.dnname = "유출 목적지 유형 분포";
			   						paramAll.push(deepCopy(params));
			   						var labelText = "'"+item.FROM_NM + ' ▶ ' + '<span style="color : blue">'+item.TO_NM +'</span>';
			   						document.getElementById(params.outObjDistId).innerHTML = labelText+"' <span style=\" color : blue \">유출</span> 목적지 유형 분포";
			   						dn_SGG_CD2_OUT = item.TAR_SGG_CD // 초기 다운로드 유출 시군구 코드
			   					}
				   				if(index < 18){
				   					DSTR_REGN_DTL_NM += item.TO_NM + " , ";   
				   					DSTR_REGN_DTL_CD += item.TAR_SGG_CD+", ";
				   				}else{
				   					DSTR_REGN_DTL_NM += item.TO_NM ;   
				   					DSTR_REGN_DTL_CD += item.TAR_SGG_CD;
				   				}
			   				}
		   				}
		   			    else if(params.SGG_CD.length == 5){
		   			    	if(index > 19 && index < 23){
			   					if (index == 20){

			   						var para = {  
			   								SGG_CD  : params.SGG_CD2,
			   								SGG_CD2  : item.TAR_SGG_CD, 
			        	   					SGG_NM : item.FROM_NM,
			        	   					SGG_NM2 : item.TO_NM,
			        	   					BASE_YM1 : params.BASE_YM1, 
			          	  			        BASE_YM2 : params.BASE_YM2, 
			          	  			        tabDiv : params.tabDiv, 
			        		                srchAreaDate : params.srchAreaDate,
			        		                chartId3 : params.chartId12
			        				};	  
			   						localarea_beta.ai_chart_init_12(para); 
			   				  	    params.dnname = "유출 목적지 유형 분포";
			   						paramAll.push(deepCopy(params));
//				   						var labelText = "'"+item.FROM_NM + ' ▶ ' + item.TO_NM;
			   						var labelText = "'"+item.FROM_NM + ' ▶ ' + '<span class="ft-blue">'+item.TO_NM +'</span>';
			   						document.getElementById(params.outObjDistId).innerHTML = labelText+"' <span class=\" ft-blue \">유출</span> 목적지 유형 분포";
			   						dn_SGG_CD2_OUT = item.TAR_SGG_CD // 초기 다운로드 유출 시군구 코드
			   					}
				   				if(index < 22){
				   					DSTR_REGN_DTL_NM += item.TO_NM + " , ";   
				   					DSTR_REGN_DTL_CD += item.TAR_SGG_CD+", ";
				   				}else{
				   					DSTR_REGN_DTL_NM += item.TO_NM ;   
				   					DSTR_REGN_DTL_CD += item.TAR_SGG_CD;
				   				}
			   				}
		   				}
		   				
		      		});
				    
		   			
		   			chartRegParam[params.chartId10] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
		   			callBackChart.callBackChart_10(data, '', params.chartId10, params.chartId11, params.chartId12, params.inObjDistId, params.outObjDistId, params.BASE_YM1, params.BASE_YM2, params.srchAreaDate); //차트 콜백함수를 불러준다.
					
					//2번째 카드에서 출력할 radio에 필요한 지역 코드와 지역명을 전달하며 마이데이터랩에서는 에러가 발생하므로 예외처리
					try{ 
						inOutRadioList2(DPTR_REGN_DTL_NM, DPTR_REGN_DTL_CD, "in");
						inOutRadioList2(DSTR_REGN_DTL_NM, DSTR_REGN_DTL_CD, "out");
					}catch(e){
						
					}
	            }
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		params.qid = "LN_03_01_011";
		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				
				var SIDO_NM = params.SGG_NM
				if(params.SGG_NM == '세종특별자치시 세종특별자치시'){
					SIDO_NM = '세종특별자치시'
				}
				
				if(params.SGG_NM2 == '세종특별자치시 세종특별자치시'){
					params.SGG_NM2 = '세종특별자치시'
				}
				
				if (params.chartId2 == null ) {
					params.chartId11 = 'chart_11_02'
				}else {
					params.chartId11 = params.chartId2
				}
				if(typeof callBackChart.callBackChart_11 != 'undefined')
	            {
					chartRegParam[params.chartId11] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_11(data, '', params.chartId11); //차트 콜백함수를 불러준다.
	            }
				
				var rowLength = 0;
				var dptrRegnCheck = 0;
				var dptrRegnNmList = []
				
				for(let i=0; i<data.list.length; i++){
					if(dptrRegnCheck==0){
						dptrRegnNmList[dptrRegnCheck] = data.list[i].DPTR_REGN_NM
						dptrRegnCheck++
					}else {
						if(dptrRegnNmList[dptrRegnCheck-1] != data.list[i].DPTR_REGN_NM){
							dptrRegnNmList[dptrRegnCheck] = data.list[i].DPTR_REGN_NM
							dptrRegnCheck++
						}
					}
				}
				
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		params.qid = "LN_03_01_012";
		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				var SIDO_NM = params.SGG_NM
				if(params.SGG_NM == '세종특별자치시 세종특별자치시'){
					SIDO_NM = '세종특별자치시'
				}
				
				if(params.SGG_NM2 == '세종특별자치시 세종특별자치시'){
					params.SGG_NM2 = '세종특별자치시'
				}
				
				if (params.chartId3 == null ) {
					params.chartId12 = 'chart_12_02'
				}else {
					params.chartId12 = params.chartId3
				}
				if(typeof callBackChart.callBackChart_12 != 'undefined')
	            {
					chartRegParam[params.chartId12] = $.extend({}, params ); // 조회시 사용한 매개변수 Object 에 저장
					callBackChart.callBackChart_12(data, '', params.chartId12); //차트 콜백함수를 불러준다.
	            }
				
				var rowLength = 0;
				var dptrRegnCheck = 0;
				var dptrRegnNmList = []
				
				for(let i=0; i<data.list.length; i++){
					if(dptrRegnCheck==0){
						dptrRegnNmList[dptrRegnCheck] = data.list[i].DPTR_REGN_NM
						dptrRegnCheck++
					}else {
						if(dptrRegnNmList[dptrRegnCheck-1] != data.list[i].DPTR_REGN_NM){
							dptrRegnNmList[dptrRegnCheck] = data.list[i].DPTR_REGN_NM
							dptrRegnCheck++
						}
					}
				}
			},
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	} else if(params.tabDiv == '8'){
		params.SGG_CD = params.SGG_CD2;
		params.SGG_NM2 = $("#sggNm2").val();
    	localarea_beta.ai_chart_init_30_2(params);
    	localarea_beta.ai_chart_init_31_2(params);	
    	
 		params.qid = "LN_03_01_071";
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				
				var SIDO_NM = "";
					
				if(params.SGG_NM2 == '세종특별자치시 세종특별자치시'){
					SIDO_NM = '세종특별자치시'
				}else{
					SIDO_NM = params.SGG_NM2
				}	
				
				$("#similSggNm3").empty()
				$("#similSggNm4").empty()

				for(let i=0; i<data.list.length; i++){
					if(data.list[i].SIDO_NM == data.list[i].SGG_NM){
						data.list[i].SGG_NM = data.list[i].SIDO_NM 
					}else{
						data.list[i].SGG_NM = data.list[i].SIDO_NM + " " + data.list[i].SGG_NM
					}
				}
				
				params.genAgeSubSggCd = params.SGG_CD2
				params.genAgeSubSggNm1 = data.list[0].SGG_NM
				params.genAgeSubSggNm2 = data.list[1].SGG_NM
				params.genAgeSubSggNm3 = data.list[2].SGG_NM
				
				params.chartId48 = 'chart_48_02'
				params.chartId49 = 'chart_49_02'
				params.SGG_CD = params.SGG_CD2;
				localarea_beta.ai_chart_init_64(params)
				$("#similSggNm3").append("<span>"+SIDO_NM+"</span>")
				params.genAgeSubSggCd = data.list[0].SIMIL_SGG_CD 
				//params.SGG_NM = data.list[0].SGG_NM 
				localarea_beta.ai_chart_init_65(params)
				
				for(let i=0; i<data.list.length; i++){
					
					if(i==0){
						// $("#similSggNm4").append("<div style='width: 30%; float: left;'>" +
						$("#similSggNm4").append("<li>" +
								"<input type='radio' name='similRadioList2' id=simil"+data.list[i].SIMIL_SGG_CD + " value='"+data.list[i].SIMIL_SGG_CD +"' checked>" +
								"<label for=simil"+data.list[i].SIMIL_SGG_CD+">"+data.list[i].SGG_NM + "</label>" +
						// "</div>")
						"</li>")
					}else {
						// $("#similSggNm4").append("<div style='width: 30%; float: left; margin-left : 5px'>" +
						$("#similSggNm4").append("<li>" +
								"<input type='radio' name='similRadioList2' id=simil"+data.list[i].SIMIL_SGG_CD + " value= '"+data.list[i].SIMIL_SGG_CD +"'>" +
								"<label for=simil"+data.list[i].SIMIL_SGG_CD+">"+data.list[i].SGG_NM + "</label>" +
						// "</div>")
						"</li>")
					}
				}
				
				dn5_subSGG_CD4 = data.list[0].SIMIL_SGG_CD
				dn5_subSGG_CD5 = data.list[1].SIMIL_SGG_CD
				dn5_subSGG_CD6 = data.list[2].SIMIL_SGG_CD
				dn5_subSGG_NM4 = data.list[0].SGG_NM 
				dn5_subSGG_NM5 = data.list[1].SGG_NM 
				dn5_subSGG_NM6 = data.list[2].SGG_NM 
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		
 		params.qid = "LN_03_01_073";
 		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				params.similCardSggCd1 = params.SGG_CD;
				params.similCardSggCd2 = data.list[0].SGG_CD
				params.similCardSggCd3 = data.list[1].SGG_CD
				params.similCardSggCd4 = data.list[2].SGG_CD
				
				params.chartId50 = 'chart_50_02'
				localarea_beta.ai_chart_init_67_2(params)
				
				dn6_subSGG_CD4 = data.list[0].SGG_CD; 
			    dn6_subSGG_CD5 = data.list[1].SGG_CD;
			    dn6_subSGG_CD6 = data.list[2].SGG_CD;
				
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
		
		params.qid = "LN_03_01_075";
		params.SGG_CD = params.SGG_CD2;
		$.ajax({
			url: localarea_beta.url,
			type: "POST",
			data: params,
			success: function(data) {
				var SIDO_NM = ""
					
				if(params.SGG_NM2 == '세종특별자치시 세종특별자치시'){
					SIDO_NM = '세종특별자치시'
				}else{
					SIDO_NM = params.SGG_NM2
				}	
				
				$("#similNaviSggNm3").empty()
				$("#similNaviSggNm4").empty()
				
				for(let i=0; i<data.list.length; i++){
					if(data.list[i].SIDO_NM == data.list[i].SGG_NM){
						data.list[i].SGG_NM = data.list[i].SIDO_NM 
					}else{
						data.list[i].SGG_NM = data.list[i].SIDO_NM + " " + data.list[i].SGG_NM
					}
				}
				
				params.chartId51 = 'chart_51_02'
				params.chartId52 = 'chart_52_02'
				params.genNaviSggCd = params.SGG_CD 
				params.genNaviSggNm1 = data.list[0].SGG_NM
				params.genNaviSggNm2 = data.list[1].SGG_NM
				params.genNaviSggNm3 = data.list[2].SGG_NM
				params.SGG_CD = params.SGG_CD2;
				localarea_beta.ai_chart_init_69(params)
				$("#similNaviSggNm3").append("<span>"+SIDO_NM+"</span>")
				params.genNaviSggCd = data.list[0].SGG_CD 
				//params.SGG_NM = data.list[0].SGG_NM 
				localarea_beta.ai_chart_init_70(params)
				
				for(let i=0; i<data.list.length; i++){
					if(i==0){
						// $("#similNaviSggNm4").append("<div style='width: 30%; float: left;'>" +
						$("#similNaviSggNm4").append("<li>" +
								"<input type='radio' name='similNaviRadioList2' id=similNavi"+data.list[i].SGG_CD + " value='"+data.list[i].SGG_CD +"' checked>" +
								"<label for=similNavi"+data.list[i].SGG_CD+">"+data.list[i].SGG_NM + "</label>" +
						// "</div>")
						"</li>")
					}else {
						// $("#similNaviSggNm4").append("<div style='width: 30%; float: left; margin-left : 5px'>" +
						$("#similNaviSggNm4").append("<li>" +
								"<input type='radio' name='similNaviRadioList2' id=similNavi"+data.list[i].SGG_CD + " value= '"+data.list[i].SGG_CD +"'>" +
								"<label for=similNavi"+data.list[i].SGG_CD+">"+data.list[i].SGG_NM + "</label>" +
						// "</div>")
						"</li>")
					}
				}
				
				dn7_subSGG_CD4 = data.list[0].SGG_CD
				dn7_subSGG_CD5 = data.list[1].SGG_CD
				dn7_subSGG_CD6 = data.list[2].SGG_CD
				dn7_subSGG_NM4 = data.list[0].SGG_NM 
				dn7_subSGG_NM5 = data.list[1].SGG_NM 
				dn7_subSGG_NM6 = data.list[2].SGG_NM 
			},
    		complete: function(data) {
    			//Loading bar out
    			loadingStop();	    		  	
    		},				
			error: function(status, e) {
				console.log(JSON.stringify(status)); 
				console.log(JSON.stringify(e)); 
			}
		});
	}
	/*
    20241108
    area_data_form_beta2 영역
    ////////////////////////////////////////////////////////////////////////
    params.qid = "LN_04_01_006";
    $.ajax(
    {
        url: "/visualize/getTempleteData.do",
        type: "POST",
        data: params,
        success: function(data) {
			if(typeof areaDataChart_beta.callBackChart_2017  != 'undefined')
            {
				areaDataChart_beta.callBackChart_2017(data, ''); //차트 콜백함수를 불러준다.
            }
		},
		error: function(status, e) {
			console.log(JSON.stringify(status)); 
			console.log(JSON.stringify(e)); 
		}
    }); 
    params.qid = "LN_04_01_018";
    $.ajax(
    {
        url: "/visualize/getTempleteData.do",
        type: "POST",
        data: params,
        success: function(data) {
			if(typeof areaDataChart_beta.callBackChart_2018  != 'undefined')
            {
				areaDataChart_beta.callBackChart_2018(data, ''); //차트 콜백함수를 불러준다.
            }
		},
		complete: function(data) {
			//Loading bar out
			loadingStop();	    		  	
		},		
		error: function(status, e) {
			console.log(JSON.stringify(status)); 
			console.log(JSON.stringify(e)); 
		}
    }); 
    
    params.SGG_CD = SGGCD1; 
    params.qid = "LN_04_01_020";
    $.ajax(
    {
        url: "/visualize/getTempleteData.do",
        type: "POST",
        data: params,
        success: function(data) {
			if(typeof areaDataChart_beta.callBackChart_2019  != 'undefined')
            {
				areaDataChart_beta.callBackChart_2019(data, ''); //차트 콜백함수를 불러준다.
            }
		},
		error: function(status, e) {
			console.log(JSON.stringify(status)); 
			console.log(JSON.stringify(e)); 
		}
    });  
    */
}

function callBackChart_center(data, srchParam)
{	

	if(!loadingFlag){ /* 화면 초기 로딩 완료 후 조회 버튼 클릭시  */
		var dataItem = data.list[0];
		document.FrmSearch.locPoiId.value = dataItem.CNTRL_POI_ID; 
		document.FrmSearch.locX.value = dataItem.CNTRL_POI_X_COORD; 
		document.FrmSearch.locY.value = dataItem.CNTRL_POI_Y_COORD; 
		document.FrmSearch.locSggCd.value = dataItem.CNTRL_SGG_CD;
		document.FrmSearch.locCateNmLarge.value = dataItem.CNTRL_CATE_NM_LARGE;
		document.FrmSearch.locCntrlTarNm.value = dataItem.CNTRL_TAR_NM;
		
		$("#locCntrlTarNmField").val( dataItem.CNTRL_TAR_NM );
		$("#center_table_title").html( $("#area-select").text() );
		$("#center_table_title").attr('title', $("#area-select").text() );
		
		$("#centerList").find('tr[id='+dataItem.CNTRL_POI_ID+']').children().css( 'font-weight', 'bold');
		$("#centerList").find('tr[id='+dataItem.CNTRL_POI_ID+']').children().css( 'background-color', '#b3d4fc;');
		$("#centerList").find('tr:not([id='+dataItem.CNTRL_POI_ID+'])').children().css( 'font-weight', '');
		$("#centerList").find('tr:not([id='+dataItem.CNTRL_POI_ID+'])').children().css( 'background-color', 'white');
		
		$("#centerList").find('tr').children().css( 'text-decoration', '');
		$("#centerList").find('tr').children().find('a').css( 'background-color', '');

		
		$("#currIdx").val('');
		$("#lastIdx").val('');
		$("#cont_txt").val('');
		$("#searchCurrInx").html("0");
		$("#searchListTot").html("0");
		
		//funRltnListSrch(); //중심관광지 기준으로 연관 관광지 조회
		funRltnListSrchPaging(1); //중심관광지 기준으로 연관 관광지 조회
		
	
	} else { /* 화면 초기 로딩시 */
		
		var dataItem = data.list[0];
		var selType = $('.top-btnlist').find('a[class=on]').attr("attr-id");
		if( $('#locPoiId').val() == ""){
			
			document.FrmSearch.locPoiId.value = dataItem.CNTRL_POI_ID; 
			document.FrmSearch.locX.value = dataItem.CNTRL_POI_X_COORD; 
			document.FrmSearch.locY.value = dataItem.CNTRL_POI_Y_COORD; 
			document.FrmSearch.locSggCd.value = dataItem.CNTRL_SGG_CD;
			document.FrmSearch.locCateNmLarge.value = dataItem.CNTRL_CATE_NM_LARGE;
			document.FrmSearch.locCntrlTarNm.value = dataItem.RLTN_TAR_NM;
			$("#locCntrlTarNmField").val( dataItem.RLTN_TAR_NM );
			
		}
		$("#centerList").find('tr[id='+$('#locPoiId').val()+']').children().css( 'font-weight', 'bold');
	    $("#centerList").find('tr[id='+$('#locPoiId').val()+']').children().css( 'background-color', '#b3d4fc;');
	    $("#centerList").find('tr:not([id='+$('#locPoiId').val()+'])').children().css( 'font-weight', '');
	    $("#centerList").find('tr:not([id='+$('#locPoiId').val()+'])').children().css( 'background-color', 'white');
	    
	    //$("#centerList").find('tr').children().css( 'text-indent', '0px');
		$("#centerList").find('tr').children().css( 'text-decoration', '');
		$("#centerList").find('tr').children().find('a').css( 'background-color', '');
		
		
		$("#currIdx").val('');
		$("#lastIdx").val('');
		$("#cont_txt").val('');
		$("#searchCurrInx").html("0");
		$("#searchListTot").html("0");
	    	
		$("#centerList").find('tr[id='+$('#locPoiId').val()+']').get(0);
    	//$("html, body").animate({scrollTop : 0}, 100); 
    	
    	$("#center_table_title").html( $("#area-select").text() );
		$("#center_table_title").attr('title', $("#area-select").text() ); 
		
    	
    	funRltnListSrchPaging(1, selType);
    
		loadingFlag = false;
	}
}


function callBackChart_center2(data, srchParam)
{	
	if(!loadingFlag){ /* 화면 초기 로딩 완료 후 조회 버튼 클릭시  */
		var dataItem = data.list[0];
		document.FrmSearch.locPoiId.value = dataItem.CNTRL_POI_ID; 
		document.FrmSearch.locX.value = dataItem.CNTRL_POI_X_COORD; 
		document.FrmSearch.locY.value = dataItem.CNTRL_POI_Y_COORD; 
		document.FrmSearch.locSggCd.value = dataItem.CNTRL_SGG_CD;
		document.FrmSearch.locCateNmLarge.value = dataItem.CNTRL_CATE_NM_LARGE;
		document.FrmSearch.locCntrlTarNm.value = dataItem.CNTRL_TAR_NM;
		
		$("#locCntrlTarNmField").val( dataItem.CNTRL_TAR_NM );
		$("#center_table_title2").html( $("#area-select").text() );
		$("#center_table_title2").attr('title', $("#area-select").text() );
		
		
		$("#centerList2").find('tr[id='+dataItem.CNTRL_POI_ID+']').children().css( 'font-weight', 'bold');
		$("#centerList2").find('tr[id='+dataItem.CNTRL_POI_ID+']').children().css( 'background-color', '#b3d4fc;');
		$("#centerList2").find('tr:not([id='+dataItem.CNTRL_POI_ID+'])').children().css( 'font-weight', '');
		$("#centerList2").find('tr:not([id='+dataItem.CNTRL_POI_ID+'])').children().css( 'background-color', 'white');	
		//$("#centerList").find('tr').children().css( 'text-indent', '0px');
			
		/*$("#centerList2").find('tr').children().css( 'text-decoration', '');
		$("#centerList2").find('tr').children().find('a').css( 'background-color', '');*/
		
		
		$("#currIdx").val('');
		$("#lastIdx").val('');
		$("#cont_txt").val('');
		$("#searchCurrInx").html("0");
		$("#searchListTot").html("0");
		
		funRltnListSrchPaging2(1); //중심관광지 기준으로 연관 관광지 조회
		
	
	} else { /* 화면 초기 로딩시 */
		
		var dataItem = data.list[0];
		var selType = $('.top-btnlist').find('a[class=on]').attr("attr-id");
		if( $('#locPoiId').val() == ""){
			
			document.FrmSearch.locPoiId.value = dataItem.CNTRL_POI_ID; 
			document.FrmSearch.locX.value = dataItem.CNTRL_POI_X_COORD; 
			document.FrmSearch.locY.value = dataItem.CNTRL_POI_Y_COORD; 
			document.FrmSearch.locSggCd.value = dataItem.CNTRL_SGG_CD;
			document.FrmSearch.locCateNmLarge.value = dataItem.CNTRL_CATE_NM_LARGE;
			document.FrmSearch.locCntrlTarNm.value = dataItem.RLTN_TAR_NM;
			$("#locCntrlTarNmField").val( dataItem.RLTN_TAR_NM );
		}
		
		$("#centerList2").find('tr[id='+$('#locPoiId').val()+']').children().css( 'font-weight', 'bold');
	    $("#centerList2").find('tr[id='+$('#locPoiId').val()+']').children().css( 'background-color', '#b3d4fc;');
	    $("#centerList2").find('tr:not([id='+$('#locPoiId').val()+'])').children().css( 'font-weight', '');
	    $("#centerList2").find('tr:not([id='+$('#locPoiId').val()+'])').children().css( 'background-color', 'white');
	    
		$("#centerList2").find('tr').children().css( 'text-decoration', '');
		$("#centerList2").find('tr').children().find('a').css( 'background-color', '');
		
		
		$("#currIdx").val('');
		$("#lastIdx").val('');
		$("#cont_txt").val('');
		$("#searchCurrInx").html("0");
		$("#searchListTot").html("0");
	    	
		$("#centerList2").find('tr[id='+$('#locPoiId').val()+']').get(0);
    	//$("html, body").animate({scrollTop : 0}, 100); 
    	
   /* 	$("#center_table_title2").html( $("#area-select").text() );
		$("#center_table_title2").attr('title', $("#area-select").text() ); */
		
    	
    	funRltnListSrchPaging2(1, selType);
    
		loadingFlag = false;
	}
}


 