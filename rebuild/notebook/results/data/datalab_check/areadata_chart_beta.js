var srchData  = null; //조회된 데이터
var srchParam = null;

var chart1    = null;
var chart2    = null;
var chart3    = null;
var chart4    = null;
var chart5    = null;
var chart6    = null; 
var chart7    = null;
var chart8    = null;
var chart9    = null;
var chart10    = null;
var chart11    = null;
var chart12    = null; 
var chart171    = null; 
var chart188    = null; 
var chart19    = null; 
var chart72 = null;
var chart15 = null;
var chart48 = null;
var chart49 = null;
var chart50 = null;
var chart51 = null; 
var chart52 = null; 
var chart53 = null;
var chart54 = null;
var chart55 = null;
var chart41 = null;
var chart41_01 = null;
var chart42_02 = null;

var chart73 = null;
var chart74 = null;
var chart_20313 = null;

var customeColors  = ['#47a3e0','#f36464','#ffa16f','#ffd482','#41c1de','#d3eaa2','#dbc4ff','#00d9c6','#ddfa49','#abe0ee','#fff252'];

var callBackChart = {
	  callBackChart_2001 : function(data, param, chartId)
	{  
		chart1 = area_radar_chart5(chartId, areaDataSet_beta.dataCnvt_TSA_02_01_001(data.list));  
	}, 
	  callBackChart_2002 : function(data, param, chartId)
	{  
		 var sggCd = $('#sggCd').val().length; 
		 if(sggCd > 2){
			 chart2 =  area_bubble_chart2(chartId, areaDataSet_beta.dataCnvt_TSA_03_01_001(data.list, param)); 	 
		 }else{
			 chart2 =  area_bubble_chart_sido(chartId, areaDataSet_beta.dataCnvt_TSA_03_01_001(data.list, param));   
		 }
	}, 
	  callBackChart_2006 : function(data, param, chartId)
	{ 
		chart6 =  area_treemap_chart(chartId, areaDataSet_beta.dataCnvt_TSA_04_01_001(data.list),'천원','업종별 지출액');
	},   
     callBackChart_2006_01 : function(data, param, chartId)
	{ 
		chart6 =  area_treemap_chart(chartId, areaDataSet_beta.dataCnvt_TSA_04_01_001(data.list),'천원','업종별 지출액');
	}, 
     callBackChart_2006_02 : function(data, param, chartId)
	{ 
		chart6 =  area_treemap_chart(chartId, areaDataSet_beta.dataCnvt_TSA_04_01_001(data.list),'천원','업종별 지출액');
	}, 
	/*  callBackChart_2006_1 : function(data, param, chartId)
	{ 
		chart6 =  area_treemap_chart(chartId, areaDataSet_beta.dataCnvt_TSA_04_01_001(data.list),'천원','업종별 지출액');
	},   */
	  callBackChart_2008 : function(data, param, chartId)
	{ 
		chart8 =  area_treemap_chart(chartId, areaDataSet_beta.dataCnvt_TSA_04_01_001(data.list),'명','방문자 수');
	},   
	  callBackChart_2010 : function(data, param, chartId)
	{ 
		chart10 =  SankeyDiagramChart_areadata(chartId, areaDataSet_beta.dataCnvtDiagram(data.list),'증감률(%)');
	}, 
	  callBackChart_2011 : function(data, param, chartId)
	{  
		chart11 =  lineSeriesPivot4MainName(chartId, areaDataSet_beta.dataCnvtLine_011(data.list),'방문자수(명)',[],['#43b8e4','#ff8549'],'명', 90);
	},
	 
	  callBackChart_2011_1 : function(data, param)
	{  	       
		var barRows = areaDataSet_beta.dataCnvtBar4(data.list); //1개의 row를 4개의 row로 듑낸다.
		//chart11 = lineSeriesPivotRegion2('chart_2011', dataCnvtLineRegion(barRows, param), "", "검색량(건)", 90);  
		chart9 = lineSeriesPivotRegion8_loc('chart_2011', areaDataSet_beta.dataCnvtLineRegion3(data.list, param), "", "검색량(건)", 90);  
	},  
	
	
	  callBackChart_2012 : function(data, param,chartId)
	{  
		chart12 =  lineSeriesPivot4MainName(chartId, areaDataSet_beta.dataCnvtLine(data.list),'언급량(건)',['검색량추이' ],['#43b8e4','#ff8549'],'건', 90);
	}, 
	
	  callBackChart_2012_1 : function(data, param)
	{  	        
		//var barRows = dataCnvtBar3(data.list); //1개의 row를 4개의 row로 듑낸다.
		//chart11 = lineSeriesPivotRegion2('chart_2012', dataCnvtLineRegion(barRows, param), "", "검색량(건)", 90);	
		var barRows = areaDataSet_beta.dataCnvtBar4(data.list); //1개의 row를 4개의 row로 듑낸다.
		//chart11 = lineSeriesPivotRegion2('chart_2011', dataCnvtLineRegion(barRows, param), "", "검색량(건)", 90);  
		chart11 = lineSeriesPivotRegion8_loc('chart_2012', areaDataSet_beta.dataCnvtLineRegion3(data.list, param), "", "검색량(건)", 90);  
	}, 
	
	  callBackChart_2013 : function(data, param)
	{ 
		chart13 =  area_bubble_chart2('chart_2013', areaDataSet_beta.dataCnvt_TSA_03_01_001(data.list));     
	},   
	  callBackChart_2015 : function(data, param)
	{ 
		chart15 =  area_treemap_chart('chart_2015', areaDataSet_beta.dataCnvt_TSA_04_01_001(data.list),'명','방문자 수');
	}, 
	  callBackChart_2016 : function(data, param)
	{ 
		chart16 =  area_treemap_chart('chart_2016', areaDataSet_beta.dataCnvt_TSA_04_01_001(data.list),'명','방문자 수');
	},  
	  callBackChart_2017 : function(data, param)
	{ 
		chart17 =  area_treemap_chart('chart_2017', areaDataSet_beta.dataCnvt_TSA_04_01_001(data.list),'원','업종별 지출액');
	},  
	  callBackChart_2018 : function(data, param)
	{ 
		chart18 =  area_treemap_chart('chart_2018', areaDataSet_beta.dataCnvt_TSA_04_01_001(data.list),'원','업종별 지출액');
	},  
	  callBackChart_2019 : function(data, param)
	{    
		
		if($('#sggNm').val().indexOf("세종특별자치시") == 0 ){
			sggNm = '세종특별자치시(시도 기준)';
			if($('#sggNm').val().lastIndexOf("세종특별자치시") > 0 ){
				sggNm = '세종특별자치시(구군 기준)';
			}
		} else {
			sggNm = $('#sggNm').val();
		}
	  
		if($('#sggNm2').val().indexOf("세종특별자치시") == 0 ){
			sggNm2 = '세종특별자치시(시도 기준)';
			if($('#sggNm2').val().lastIndexOf("세종특별자치시") > 0 ){
				sggNm2 = '세종특별자치시(구군 기준)';
			}
		} else {
			sggNm2 = $('#sggNm2').val();
		}
		
		chart19 =  area_radar_chart2('chart_2019', areaDataSet_beta.dataCnvtRader2(data.list), [sggNm,sggNm2]); 
	},  
	callBackChart_2011 : function(data, param, chartId)
	{  
		chart11 =  lineSeriesPivot4MainName(chartId, areaDataSet_beta.dataCnvtLine_011(data.list),'방문자수(명)',[],['#43b8e4','#ff8549'],'명', 90);
	},
	callBackChart_20110 : function(data, param, chartId)
	{  
		var barRows = areaDataSet_beta.dataCnvtBar4(data.list);
		chart188 =  lineSeriesPivotRegion008_002(chartId, areaDataSet_beta.dataCnvtLine_008_002(data.list, param), '금액(천원)', "", "천원");
	},
	callBackChart_20110_1 : function(data, param, chartId)
	{  
		var barRows = areaDataSet_beta.dataCnvtBar4(data.list);
		chart188 =  lineSeriesPivotRegion008_002(chartId, areaDataSet_beta.dataCnvtLine_008_002(data.list, param), '금액(천원)', "", "천원");
	},	
	callBackChart_20110_3 : function(data, param, chartId)
	{  
		var barRows = areaDataSet_beta.dataCnvtBar4(data.list);
		chart188 =  lineSeriesPivotRegion008_002(chartId, areaDataSet_beta.dataCnvtLine_008_002(data.list, param), '금액(천원)', "", "천원");
	},	
	callBackChart_20110_4 : function(data, param, chartId)
	{  
		var barRows = areaDataSet_beta.dataCnvtBar4(data.list);
		chart188 =  lineSeriesPivotRegion008_002(chartId, areaDataSet_beta.dataCnvtLine_008_002(data.list, param), '금액(천원)', "", "천원");
	},	
	callBackChart_20112 : function(data, param, chartId)
	{  
		chart188 =  lineSeriesPivot4_008(chartId, areaDataSet_beta.dataCnvtLine_053_001(data.list),'방문자수(명)',[],['#43b8e4','#ff8549'],'명', 90);
	},
	callBackChart_20112_1 : function(data, param, chartId)
	{  
		chart188 =  lineSeriesPivot4_008(chartId, areaDataSet_beta.dataCnvtLine_053_001(data.list),'',[],['#43b8e4','#ff8549'],'명', 90);
	},
	callBackChart_20113_1 : function(data, param, chartId)
	{  
		var barRows = areaDataSet_beta.dataCnvtBar4(data.list);
		chart188 =  lineSeriesPivotRegion008_002(chartId, areaDataSet_beta.dataCnvtLine_010_001(data.list, param), '개업수(건)', "", "건");
	},	
	callBackChart_20113_2 : function(data, param, chartId)
	{  
		var barRows = areaDataSet_beta.dataCnvtBar4(data.list);
		chart188 =  lineSeriesPivotRegion008_002(chartId, areaDataSet_beta.dataCnvtLine_010_002(data.list, param), '폐업수(건)', "", "건");
	},
	callBackChart_20114_1 : function(data, param, chartId)
	{  
		var barRows = areaDataSet_beta.dataCnvtBar4(data.list);
		chart188 =  lineSeriesPivotRegion008_002(chartId, areaDataSet_beta.dataCnvtLine_010_001(data.list, param), '', "", "");
	},	
	callBackChart_20114_2 : function(data, param, chartId)
	{  
		var barRows = areaDataSet_beta.dataCnvtBar4(data.list);
		chart188 =  lineSeriesPivotRegion008_002(chartId, areaDataSet_beta.dataCnvtLine_010_002(data.list, param), '', "", "");
	},
	callBackChart_20212 : function(data, param, chartId)
	{  
		chart188 =  area_treemap_chart(chartId, areaDataSet_beta.dataCnvt_212_001(data.list),'명','방문자 수');
	},
	callBackChart_20214 : function(data, param, chartId)
	{   
		chart1 = area_XYChart_legend_2(chartId, areaDataSet_beta.dataCnvt_XYChart01(data.list), '남성' , '여성'); 
	},
	callBackChart_20211: function(data, param,chartId, dispYn)
	{   
		if (dispYn == 'Y') {
			if( data.list.length > 0 ){
				if (data.list[0].BASE_YM.length == 4) {
					//chart2 = lineBarSeries_AI(chartId, areaDataSet_beta.dataCnvtLineAI(data.list),false,["방문자수(명) ","증감률(%)"],["'조회기간 전년' 방문자수","방문자수","전년동기대비 방문자수 증감률(%)"], param);
					chart2 = lineBarSeries_AI_2(chartId, areaDataSet_beta.dataCnvtLineAI_4(data.list),false,["방문자수(명) ","증감률(%)"],["'조회기간 전년' 방문자수","방문자수","전년동기대비 방문자수 증감률(%)"], param);
				} else {
					chart2 = lineBarSeries_AI(chartId, areaDataSet_beta.dataCnvtLineAI(data.list),false,["방문자수(명) ","증감률(%)"],["전년동기 방문자수","방문자수","전년동기대비 방문자수 증감률(%)"], param);
				}
				/*if( !Boolean(distinctObj(data.list, 'PREV_TOU_NUM')[0]) && !Boolean(distinctObj(data.list, 'TOU_NUM_PER')[0]) ){
					chart2 = lineBarSeries_AI(chartId, areaDataSet_beta.dataCnvtLineAI(data.list),false,["방문자수(명) "],["방문자수"], param);
				} else {
					chart2 = lineBarSeries_AI(chartId, areaDataSet_beta.dataCnvtLineAI(data.list),false,["방문자수(명) ","증감률(%)"],["전년동기 방문자수","방문자수","전년동기대비 방문자수 증감률(%)"], param);
				}	*/
				
			} else {
				chart2 = lineBarSeries_AI(chartId, areaDataSet_beta.dataCnvtLineAI(data.list),false,["방문자수(명) "],["방문자수"], param);
			}
			//chart2 = lineBarSeries_AI(chartId, areaDataSet_beta.dataCnvtLineAI(data.list),false,["방문자수(명) ","증감률(%)"],["전년동기 방문자수","방문자수","방문자수 증감률(%)"], param);	
		} else {
			chart2 = lineBarSeries_AI_1(chartId, areaDataSet_beta.dataCnvtLineAI_1(data.list),false,["","증감률(%)"],["방문자수 증감률(%)"], param);
		}
		//chart2 = lineBarSeries_AI(chartId, areaDataSet_beta.dataCnvtLineAI(data.list),false,["방문자수(명) ","증감률(%)"],["전년동월 방문자수","방문자수","방문자수 증감률(%)"]);
	} ,
	callBackChart_20311: function(data, param,chartId)
	{   
		chart188 =  lineSeriesPivotRegion008_002(chartId, areaDataSet_beta.dataCnvtLine_008_003(data.list, param), '금액(천원)', "", "천원");
	} ,
	callBackChart_20311_01: function(data, param,chartId)
	{   
		chart188 =  lineSeriesPivotRegion008_002(chartId, areaDataSet_beta.dataCnvtLine_008_003(data.list, param), '금액(천원)', "", "천원");
	} ,
	callBackChart_20311_02: function(data, param,chartId)
	{   
		chart188 =  lineSeriesPivotRegion008_002(chartId, areaDataSet_beta.dataCnvtLine_008_003(data.list, param), '금액(천원)', "", "천원");
	} ,
	callBackChart_20311_03: function(data, param,chartId)
	{   
		chart188 =  lineSeriesPivotRegion008_002(chartId, areaDataSet_beta.dataCnvtLine_008_003(data.list, param), '금액(천원)', "", "천원");
	} ,
	callBackChart_20311_2: function(data, param,chartId)
	{   
		chart188 =  lineSeriesPivotRegion008_002(chartId, areaDataSet_beta.dataCnvtLine_008_003(data.list, param), '%', "", "%");
	} ,
	callBackChart_20311_3: function(data, param,chartId)
	{   
		chart188 =  lineSeriesPivotRegion008_002(chartId, areaDataSet_beta.dataCnvtLine_008_003(data.list, param), '%', "", "%");
	} ,
	callBackChart_20213: function(data, param,chartId)
	{   
		chart188 =  areadata_donut_chart(chartId, areaDataSet_beta.dataCnvt_TSA_04_01_002(data.list));
	},
	
	callBackChart_20411 : function(data, param,chartId)
	{  
		//chart12 =  lineSeriesPivot4MainName(chartId, areaDataSet_beta.dataCnvtLine1(data.list, chartId, param),'검색량(건)',['검색량추이'],['#43b8e4','#ff8549'],'건', 90);
		chart12 =  lineSeriesPivotRegion5(chartId, areaDataSet_beta.dataCnvtLine1_1(data.list, chartId, param),'검색량(건)',"",'건');
		//chart12 =  lineSeriesPivot4MainName(chartId, areaDataSet_beta.dataCnvtLine1_1(data.list, chartId, param),'검색량(건)',"",'건');
	}, 
	callBackChart_20312 : function(data, param,chartId)
	{  
		chart12 =  areadata_XYChart_legend_3(chartId, areaDataSet_beta.dataCnvt_XYChart02(data.list), '남성' , '여성'); 
	}, 
	callBackChart_20412 : function(data, param, chartId)
	{  
		chart188 =  lineSeriesPivotRegion008_003(chartId, areaDataSet_beta.dataCnvtLine_412_001(data.list, param), '언급량(건)', "", "건");
	},
	callBackChart_20413 : function(data, param, chartId)
	{  
		chart188 =  lineSeriesPivotRegion008_003(chartId, areaDataSet_beta.dataCnvtLine_413_001(data.list, param), '언급량(건)', "", "건");
	},
	callBackChart_20511 : function(data, param, chartId)
	{  
		chart188 =  lineSeriesPivotRegion008_002(chartId, areaDataSet_beta.dataCnvtLine_511_001(data.list, param), '검색량(건)', "", "건");
	},
	callBackChart_20611 : function(data, param, chartId)
	{  
		chart188 =  area_simple_group_Bar_chart_20611(chartId, areaDataSet_beta.dataCnvtLine_611_001(data.list, param), '숙박 방문자 비율', "", "%");
		//chart188 =  stackChart_1278(chartId, areaDataSet_beta.dataCnvtLine_611_001(data.list, param), '숙박 방문자 비율', "", "%");
		//chart188 =  lineSeriesPivotRegion008_002(chartId, areaDataSet_beta.dataCnvtLine_611_001(data.list, param), '방문자수(명)', "", "명");
	},
	callBackChart_20611_01 : function(data, param, chartId)
	{  
		chart188 =  area_simple_group_Bar_chart_20611(chartId, areaDataSet_beta.dataCnvtLine_611_001(data.list, param), '숙박 방문자 비율', "", "%");
		//chart188 =  stackChart_1278(chartId, areaDataSet_beta.dataCnvtLine_611_001(data.list, param), '숙박 방문자 비율', "", "%");
		//chart188 =  lineSeriesPivotRegion008_002(chartId, areaDataSet_beta.dataCnvtLine_611_001(data.list, param), '방문자수(명)', "", "명");
	},
	callBackChart_20611_02 : function(data, param, chartId)
	{  
		chart188 =  area_simple_group_Bar_chart_20611(chartId, areaDataSet_beta.dataCnvtLine_611_001(data.list, param), '숙박 방문자 비율', "", "%");
		//chart188 =  stackChart_1278(chartId, areaDataSet_beta.dataCnvtLine_611_001(data.list, param), '숙박 방문자 비율', "", "%");
		//chart188 =  lineSeriesPivotRegion008_002(chartId, areaDataSet_beta.dataCnvtLine_611_001(data.list, param), '방문자수(명)', "", "명");
	},
	callBackChart_20612 : function (data, param, chartId)
	{  	    
		chart13 =   area_simple_group_Bar_chart_20612(chartId, areaDataSet_beta.dataCnvt_13(data.list), '남성' , '여성'); 
	},
	callBackChart_20612_01 : function (data, param, chartId)
	{  	    
		chart13_01 =   area_simple_group_Bar_chart_20612(chartId, areaDataSet_beta.dataCnvt_13(data.list), '남성' , '여성'); 
	}, 
	callBackChart_20612_02 : function (data, param, chartId)
	{  	    
		chart13_02 =   area_simple_group_Bar_chart_20612(chartId, areaDataSet_beta.dataCnvt_13(data.list), '남성' , '여성'); 
	}, 
	 callBackChart_20613 : function (data, param, chartId)
	{  	   
		chart11 =  area_pie_chart5(chartId, areaDataSet_beta.dataCnvt_20613(data.list),'건', '체류 유형 분포');
	},
	 callBackChart_20614 : function (data, param, chartId)
	{ 
		 var barRows = areaDataSet_beta.dataCnvtBar4(data.list); //1개의 row를 4개의 row로 듑낸다.
		chart12 = lineSeriesPivotRegion9(chartId, areaDataSet_beta.dataCnvtLineRegion_20614(barRows, param), "","평균 체류시간(분)", null);		
	},
	callBackChart_71 : function (data, param, chartId)
	{ 
		chart71 =  lineSeriesPivot4MainName(chartId, areaDataSet_beta.dataCnvtLine_016(data.list),'집중률(%)',[],['#43b8e4','#ff8549'],'%', 100);
	}, 
	callBackChart_72 : function (data, param, chartId)
	{   
		chart72 = TimeZoneChartMonth2(chartId, areaDataSet_beta.dataCnvtTimeZone(data.list),'요일별/시간대별 방문자');
	},
	callBackChart_15: function(data, thisParam, params, chartId)
	{  	   
		//chart15 = area_radar_chart('chart_15', dataCnvt_TSA_02_01_001(data.list)); 
		if(chartId == 'chart_15_02') {
			sggNm =  params.SGG_NM2;
			sggNm1 = params.subSGG_NM4;
			sggNm2 = params.subSGG_NM5;
			sggNm3 = params.subSGG_NM6; 
		} else {
			sggNm =  params.SGG_NM;
			sggNm1 = params.subSGG_NM1;
			sggNm2 = params.subSGG_NM2;
			sggNm3 = params.subSGG_NM3; 
		}
	//	chart15 =  area_radar_chart3('chart_15', dataCnvtRader3(data.list, param), [sggNm, sggNm1,sggNm2,sggNm3]); 
		chart15 =  area_radar_chart4(chartId, areaDataSet_beta.dataCnvtRader3(data.list, thisParam, chartId), [sggNm, sggNm1,sggNm2,sggNm3]); 
	}, 
	callBackChart_38 : function(data, param, chartId)
	{  	   
		chart38 = areaAiPieChart(chartId, dataCnvtPie3(data.list), '현지인');
	},
	callBackChart_39 : function(data, param, chartId)
	{  	   
		chart39 = areaAiPieChart(chartId, dataCnvtPie3(data.list), '외지인');
	},
	callBackChart_48 : function(data, param, chartId)
	{  	  
		chart48 = areaAiSimilPieChart(chartId, dataCnvtPie4(data.list), '');
	},
	callBackChart_49 : function(data, param, chartId)
	{  	  
		chart49 = areaAiSimilPieChart(chartId, dataCnvtPie4(data.list), '');
	},
	callBackChart_50: function(data, sggList, sggCdList, chartId)
	{  	
		chart50 =  area_radar_chart6(chartId, areaDataSet_beta.dataCnvtRader4(data.list, sggCdList, sggList), [sggList[0], sggList[1] ,sggList[2], sggList[3]]); 
	},
	callBackChart_51 : function(data, param, chartId)
	{  	  
		chart51 = areaAiSimilPieChart(chartId, dataCnvtPie4(data.list), '');
	},
	callBackChart_52 : function(data, param, chartId)
	{  	  
		chart52 = areaAiSimilPieChart(chartId, dataCnvtPie4(data.list), '');
	},
	callBackChart_10 : function(data, param, chartId10, chartId11, chartId12, inObjDist, outObjDist, BASE_YM1, BASE_YM2, srchAreaDate)
	{ 
		SankeyDiagramChart2(chartId10, areaDataSet_beta.dataCnvtDiagram(data.list),'증감률(%)', chartId11, chartId12, inObjDist, outObjDist, BASE_YM1, BASE_YM2, srchAreaDate);
	}, 
	callBackChart_11 : function(data, param,chartId)
	{  	   
		chart11 = area_treemap_chart(chartId, areaDataSet_beta.dataCnvt_TSA_04_01_001(data.list),'건','유형별 검색량');
	}, 	
	callBackChart_12 : function(data, param,chartId)
	{ 
		chart12 =  area_treemap_chart(chartId, areaDataSet_beta.dataCnvt_TSA_04_01_001(data.list),'건','유형별 검색량');
	},	
	callBackChart_13 : function(data, param,chartId)
	{  	   
		chart13 = area_pie_chart(chartId, areaDataSet_beta.dataCnvt_TSA_03_01_003(data.list),'건','내비게이션 검색 유형 분포');
	}, 	
	callBackChart_14 : function(data, param,chartId)
	{ 
		chart14 = area_pie_chart(chartId, areaDataSet_beta.dataCnvt_TSA_03_01_003(data.list),'건','내비게이션 검색 유형 분포');
	},
	callBackChart_46 : function(data, param, chartId)
	{  	  
		var legendArray = [];
		
		legendArray = ["전년동기","조회기간"];
		/*if(getDayBetween(param.BASE_YM1, param.BASE_YM2) > 364){
	    	legendArray = []
	    }else{
	    	legendArray = ["전년동기","조회기간"];
	    }*/
		
		chart46 = barSeries_AI(chartId, areaDataSet_beta.dataCnvtLineAI_3(data.list), false, [""], legendArray, "", param);
	},
	callBackChart_47 : function(data, param, chartId)
	{  	  
		var legendArray = [];
		
		legendArray = ["전년동기","조회기간"];
		/*if(getDayBetween(param.BASE_YM1, param.BASE_YM2) > 364){
	    	legendArray = []
	    }else{
	    	legendArray = ["전년동기","조회기간"];
	    }*/
		
		chart47 = barSeries_AI(chartId, areaDataSet_beta.dataCnvtLineAI_3(data.list), false, [""], legendArray, "", param);
	},	
	callBackChart_04 : function(data, param,chartId)
	{   
		chart4 = area_treemap_chart(chartId, areaDataSet_beta.dataCnvt_TSA_04_01_004_ai(data.list),'건','유형별 검색량'); 
	},
	callBackChart_41 : function(data, param, chartId)
	{  	   
		chart41 = stackChart_areaai(chartId, areaDataSet_beta.dataCnvtBar01(data.list, param), '전체', param); 
	},
	callBackChart_41_01 : function(data, param, chartId)
	{  	   
		chart41_01 = stackChart_areaai(chartId, areaDataSet_beta.dataCnvtBar01(data.list, param), '외지인', param); 
	},
	callBackChart_41_02 : function(data, param, chartId)
	{  	   
		chart41_02 = stackChart_areaai(chartId, areaDataSet_beta.dataCnvtBar01(data.list, param), '외국인', param); 
	},
	callBackChart_42 : function(data, param, chartId)
	{  	   
		chart42 = area_treemap_chart(chartId, areaDataSet_beta.dataCnvt_TSA_04_01_001(data.list), '건', '검색건수');
	},
	callBackChart_43 : function(data, param, chartId)
	{  	   
		var legendArray;
		
		if(param.yearOverGlobal == 'Y'){
			legendArray = [];
		}else{
			legendArray = ["전년동기","조회기간","전년동기대비 증감률"];
		}
		//chart43 = lineBarSeries5 (chartId, areaDataSet_beta.dataCnvtBar7(data.list), false, ["","증감률(%)"], legendArray, param);
		
		if( data.list.length > 0 ){
			if( !Boolean(distinctObj(data.list, 'PREYR_PSON_NUM')[0]) && !Boolean(distinctObj(data.list, 'GROW_RATE')[0]) ){
				legendArray = ["조회기간"];
				chart43 = lineBarSeries5 (chartId, areaDataSet_beta.dataCnvtBar7(data.list), false, [""], legendArray, param, 'type');
			} else {
				legendArray = ["전년동기","조회기간","전년동기대비 증감률"];
				chart43 = lineBarSeries5 (chartId, areaDataSet_beta.dataCnvtBar7(data.list), false, ["","증감률(%)"], legendArray, param);
			}	
		}
		
	},	
	callBackChart_05 : function(data, param,chartId)
	{   
		chart5 = area_XYChart_Main2(chartId, areaDataSet_beta.dataCnvt_LN_04_01_002(data.list, param.SGG_CD) , param.SGG_NM, param.SGG_CD );    
	},
	callBackChart_06 : function(data, param ,chartId)
	{  	    
		var barRows = areaDataSet_beta.dataCnvtBar3_ai(data.list); //1개의 row를 4개의 row로 듑낸다.
		// chart6 = lineSeriesPivotRegion5(chartId, areaDataSet_beta.dataCnvtLineRegion(barRows, param), '숙박방문자 비율(%)', "", "%"); 
		chart6 = lineSeriesPivotRegion5(chartId, areaDataSet_beta.dataCnvtLineRegion_06Chart(barRows, param), '숙박방문자 비율(%)', "", "%"); 
	},
	callBackChart_06_01 : function(data, param ,chartId)
	{  	    
		var barRows = areaDataSet_beta.dataCnvtBar3_ai(data.list); //1개의 row를 4개의 row로 듑낸다.
		// chart6_01 = lineSeriesPivotRegion5(chartId, areaDataSet_beta.dataCnvtLineRegion(barRows, param), '숙박방문자 비율(%)', "", "%"); 
		chart6_01 = lineSeriesPivotRegion5(chartId, areaDataSet_beta.dataCnvtLineRegion_06Chart(barRows, param), '숙박방문자 비율(%)', "", "%"); 
	},
	callBackChart_06_02 : function(data, param ,chartId)
	{  	    
		var barRows = areaDataSet_beta.dataCnvtBar3_ai(data.list); //1개의 row를 4개의 row로 듑낸다.
		// chart6_02 = lineSeriesPivotRegion5(chartId, areaDataSet_beta.dataCnvtLineRegion(barRows, param), '숙박방문자 비율(%)', "", "%"); 
		chart6_02 = lineSeriesPivotRegion5(chartId, areaDataSet_beta.dataCnvtLineRegion_06Chart(barRows, param), '숙박방문자 비율(%)', "", "%"); 
	},
	callBackChart_07 : function(data, param,chartId)
	{   
		var barRows = areaDataSet_beta.dataCnvtBar3_ai(data.list); //1개의 row를 4개의 row로 듑낸다.
		chart7 = lineSeriesPivotRegion5(chartId, areaDataSet_beta.dataCnvtLineRegion(barRows, param), '시간(분)', "", "분");	 
	},
	callBackChart_07_01 : function(data, param,chartId)
	{   
		var barRows = areaDataSet_beta.dataCnvtBar3_ai(data.list); //1개의 row를 4개의 row로 듑낸다.
		chart7_01 = lineSeriesPivotRegion5(chartId, areaDataSet_beta.dataCnvtLineRegion(barRows, param), '시간(분)', "", "분");	 
	},
	callBackChart_07_02 : function(data, param,chartId)
	{   
		var barRows = areaDataSet_beta.dataCnvtBar3_ai(data.list); //1개의 row를 4개의 row로 듑낸다.
		chart7_02 = lineSeriesPivotRegion5(chartId, areaDataSet_beta.dataCnvtLineRegion(barRows, param), '시간(분)', "", "분");	 
	},
	callBackChart_45 : function(data, param, chartId)
	{  	  
		var sggNm = "";
		if(isNull(data.list) || data.list.length == 0) {
			rmLoading(chartId);
			noDataChartMsg(chartId);
			return;
		}else {
			data.list[0].SGG_NM;
		}
		
		chart45 = lineSeries_AI(chartId, areaDataSet_beta.dataCnvtLineAI_2(data.list, param), ["전국 관광소비", sggNm+" 관광소비"]);
	},
	callBackChart_45_01 : function(data, param, chartId)
	{  	  
		var sggNm = "";
		if(isNull(data.list) || data.list.length == 0) {
			rmLoading(chartId);
			noDataChartMsg(chartId);
			return;
		}else {
			data.list[0].SGG_NM;
		}
		
		chart45 = lineSeries_AI(chartId, areaDataSet_beta.dataCnvtLineAI_2(data.list, param), ["전국 관광소비", sggNm+" 관광소비"]);
	},
	callBackChart_45_02 : function(data, param, chartId)
	{  	  
		var sggNm = "";
		if(isNull(data.list) || data.list.length == 0) {
			rmLoading(chartId);
			noDataChartMsg(chartId);
			return;
		}else {
			data.list[0].SGG_NM;
		}
		
		chart45 = lineSeries_AI(chartId, areaDataSet_beta.dataCnvtLineAI_2(data.list, param), ["전국 관광소비", sggNm+" 관광소비"]);
	},
	
	callBackChart_45_1 : function(data, param, chartId)
	{  	  
		var sggNm = "";
		if(isNull(data.list) || data.list.length == 0) {
			rmLoading(chartId);
			noDataChartMsg(chartId);
			return;
		}else {
			data.list[0].SGG_NM;
		}
		
		chart45_1 = lineSeries_AI(chartId, areaDataSet_beta.dataCnvtLineAI_2(data.list, param), ["전국 관광소비", sggNm+" 관광소비"]);
	},
	callBackChart_45_3 : function(data, param, chartId)
	{  	  
		var sggNm = "";
		if(isNull(data.list) || data.list.length == 0) {
			rmLoading(chartId);
			noDataChartMsg(chartId);
			return;
		}else {
			data.list[0].SGG_NM;
		}
		
		chart45_3 = lineSeries_AI(chartId, areaDataSet_beta.dataCnvtLineAI_2(data.list, param), ["전국 관광소비", sggNm+" 관광소비"]);
	},
	
	
	callBackChart_45_4 : function(data, param, chartId)
	{  	  
		var sggNm = "";
		if(isNull(data.list) || data.list.length == 0) {
			rmLoading(chartId);
			noDataChartMsg(chartId);
			return;
		}else {
			data.list[0].SGG_NM;
		}
		
		chart45_4 = lineSeries_AI(chartId, areaDataSet_beta.dataCnvtLineAI_2(data.list, param), ["전국 관광소비", sggNm+" 관광소비"]);
	},
	
	
	
	callBackChart_12022 : function(data, param, chartId)
	{  
		chart53 =  area_treemap_percent_chart(chartId, areaDataSet_beta.dataCnvt_TSA_04_01_008(data.list),'%','방문자 거주지 분포');
	},   
	
	callBackChart_12022_2 : function(data, param, chartId)
	{  
		chart54 =  area_treemap_percent_chart(chartId, areaDataSet_beta.dataCnvt_TSA_04_01_008(data.list),'%','방문자 거주지 분포');
	},   
	
	callBackChart_121100 : function(data, param, chartId)
	{  
		chart55 =  area_treemap_percent_chart(chartId, areaDataSet_beta.dataCnvt_TSA_04_01_008(data.list),'%','외국인 방문 현황');
	},
	
	

	//OTA 판매금액 현황(신규) > 업종별 평균 판매금액 비교
	callBackChart_73_1 : function(data, param, chartId){
		// To chart_area.js
		chart73 = lineSeriesPivot_OTA_sales_inAreaPage(chartId, dataCnvtLine73_1(data.list, param));
	},

	//OTA 판매금액 현황(신규) > 업종별 평균 판매금액 비교(최고, 평균, 최저)
	callBackChart_74_1 : function(data, param, chartId){
		// To chart_area.js
		chart74 = lineSeriesPivot_OTA_avg_sales_inAreaPage(chartId, dataCnvtLine74_1(data.list, param));
	},
	
	
	callBackChart_15001 : function (data, param, chartId)
	{   
		function dataCnvtItem (list, unit, chartId)
		{
		    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
		
		    $.each(list, function (index, item)
		    {	
					var ele = {};
					
					ele.category   = item.KTO_CATE_MCLS_CD; 		//X축
			        ele.realName   = item.KTO_CATE_MCLS_NM; 		//X축명
			        
			        ele.type = 'column';
			        ele.lineGroupCd = item.KTO_CATE_MCLS_CD;
			        ele.lineGroup = {
						name : item.KTO_CATE_MCLS_NM,
						realName : item.KTO_CATE_MCLS_NM,
						stacked: false,
						unit : unit,
						valueGroupCd : 'RATE',
						categoryShow : false,
						pointerOrientation : 'vertical',
						order : index
					}; 
					
			        ele.valueGroupCd = 'RATE';
			        ele.valueGroup = {
							name : 'RATE',
							text : '비중',
							title : '비중',
							unit : unit,
							opssite : true
					};
			        ele.value      = item.RATE;      //Y값	
					
					
			        data.push(ele);	
				
		    });
		    
		    return data;
		}
		
		area_XYChart_type2(chartId
			//, areaDataSet_beta.dataCnvtItemCommon_2005(data.list, '%')
			, dataCnvtItem(data.list, '%')
			, { categoryLableDisabled : true, valueTextMultiline : false
				, colorListOpt : { type: 'list', customColorList : customeColors }
				, sort : true
				, sortColumnOpt : { type: 'column', key: '', sort : '' } 
				, legend : { disabled: true } 
			}
		); 
	},
	
	callBackChart_15002 : function (data, param, chartId)
	{   
		function dataCnvtItem (list, unit, chartId)
		{
		    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
		
		    $.each(list, function (index, item)
		    {	
					var ele = {};
					
					ele.category   = item.KTO_TOB_LCLS_CD; 		//X축
			        ele.realName   = item.KTO_TOB_LCLS_NM; 		//X축명
			        
			        ele.type = 'column';
			        ele.lineGroupCd = item.KTO_TOB_LCLS_CD;
			        ele.lineGroup = {
						name : item.KTO_TOB_LCLS_NM,
						realName : item.KTO_TOB_LCLS_NM,
						stacked: false,
						unit : unit,
						valueGroupCd : 'RATE',
						categoryShow : false,
						pointerOrientation : 'vertical',
						order : index
					}; 
					
			        ele.valueGroupCd = 'RATE';
			        ele.valueGroup = {
							name : 'RATE',
							text : '비중',
							title : '비중',
							unit : unit,
							opssite : true
					};
			        ele.value      = item.RATE;      //Y값	
					
					
			        data.push(ele);	
				
		    });
		    
		    return data;
		}
		
		area_XYChart_type2(chartId
			//, areaDataSet_beta.dataCnvtItemCommon_2005(data.list, '%')
			, dataCnvtItem(data.list, '%')
			, { categoryLableDisabled : true, valueTextMultiline : false
				, colorListOpt : { type: 'list', customColorList : customeColors }
				, sort : true
				, sortColumnOpt : { type: 'column', key: '', sort : '' } 
				, legend : { disabled: true } 
			}
		); 
	},
	
	callBackChart_52_01: function(data, param,chartId)
	{   
		
		function dataCnvtLine_20313(list)
		{
			    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
			
			    $.each(list, function (index, item)
			    {
			        var ele = {};
			        ele.category   = nvl(item.BASE_DATE); //X축
			        ele.realName   = nvl(item.BASE_DATE); //X축명
			        ele.value      = item.COMPT_AMT;      //Y값
			        ele.lineGroup  = nvl(item.SGG_NM);          //라인그룹 - 즉라인갯수를 결정함
			        ele.valueGroup = nvl(item.BASE_DATE);
			        data.push(ele);
			         
			    });
			    return data;
		}	
		chart_20313 =  lineSeriesPivotRegion008_002(chartId, dataCnvtLine_20313(data.list, param), '금액(천원)', "", "천원");
	} ,
	

}




// 20241216
//OTA 판매금액 현황(신규) > 업종별 평균 판매금액 비교
function dataCnvtLine73_1(list, srchParam){
	var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	var tmpUprOpngSvcNm = "";
	var colors = ['#47a3e0','#00d9c6','#f36464','#41c1de','#ffa16f','#d3eaa2'];
	var TypeNm = ['호텔', '모텔', '펜션', '리조트', '게스트하우스', '캠핑장']
	var grpIdx = 0;
	var tmpUprOpngSvcNm = "";
	
	$.each(list, function(index, item) {
		// grpIdx = TypeNm.indexOf(item.ACCMDT_TYPE_NM);
		
		if (tmpUprOpngSvcNm == "") {
     	tmpUprOpngSvcNm = item.ACCMDT_TYPE_NM;
			grpIdx++;
		}
		if (tmpUprOpngSvcNm != item.ACCMDT_TYPE_NM) {
     	tmpUprOpngSvcNm = item.ACCMDT_TYPE_NM;
			grpIdx++;
		}
		
		var ele = {};
		ele.category   = item.BASE_YM;
		ele.realName   = item.BASE_YM;
		ele.sggNm      = item.SGG_NM;
		ele.value      = item.TOU_NUM;
		ele.rate 	   = item.TOU_RATE;
		ele.lineGroup  = grpIdx;
		ele.valueGroup = item.ACCMDT_TYPE_NM;
		ele.colorGroup = colors[grpIdx];
		data.push(ele);
	});
 
	return data;
}

//OTA 판매금액 현황(신규) > 업종별 평균 판매금액 비교(최고, 평균, 최저)
function dataCnvtLine74_1(list, srchParam){
	var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	var tmpUprOpngSvcNm = "";
	var tmpUprOpngSvcNm = "";
	
	$.each(list, function(index, item) {
		// 최저
		let ele = {}; 
		ele.category   = nvl(item.BASE_YM); //X축
		ele.realName   = nvl(item.BASE_YM); //X축명
		ele.value      = item.MIN_TOU_NUM; //Y값
		ele.sggNm      = item.SGG_NM;
		ele.rate       = item.MIN_TOU_RATE;
		ele.typeNm 	   = item.ACCMDT_TYPE_NM;
		ele.lineGroup  = "MIN"
		ele.valueGroup = "MIN"
		ele.colorGroup = "#47a3e0"
		data.push(ele);
		
		// 최저
		let ele2 = {}; 
		ele2.category   = nvl(item.BASE_YM); //X축
		ele2.realName   = nvl(item.BASE_YM); //X축명
		ele2.value      = item.AVG_TOU_NUM; //Y값
		ele2.sggNm      = item.SGG_NM;
		ele2.rate       = item.AVG_TOU_RATE;
		ele2.typeNm     = item.ACCMDT_TYPE_NM;
		ele2.lineGroup  = "AVERAGE";
		ele2.valueGroup = "AVERAGE";
		ele2.colorGroup = "#00d9c6";
		data.push(ele2);
		
		// 최저
		let ele3 = {}; 
		ele3.category   = nvl(item.BASE_YM); //X축
		ele3.realName   = nvl(item.BASE_YM); //X축명
		ele3.value      = item.MAX_TOU_NUM; //Y값
		ele3.sggNm      = item.SGG_NM;
		ele3.rate       = item.MAX_TOU_RATE;
		ele3.typeNm     = item.ACCMDT_TYPE_NM;
		ele3.lineGroup  = "MAX"
		ele3.valueGroup = "MAX"
		ele3.colorGroup = "#ffa16f"
		data.push(ele3);
	});
	
	return data;
}









/*function dataCnvtBar01(list, srchParam)
{
    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다 
    $.each(list, function (index, item) 
    { 
    	var upDownColor = [];
    	var upDownMark = [];
    	
    	if(item.LYD0 < 0){
    		upDownMark[0] = "%<span style='color : blue'>▼</span>"
    		upDownColor[0] = "blue"
    	}else if(item.LYD0 == 0){
    		upDownMark[0] = "%"
    		upDownColor[0] = "black"	
    	}else if(item.LYD0 > 0){
    		upDownMark[0] = "%<span style='color : red'>▲</span>"
    		upDownColor[0] = "red"	
    	}
    	
    	if(item.LYD1 < 0){
    		upDownMark[1] = "%<span style='color : blue'>▼</span>"
    		upDownColor[1] = "blue"
    	}else if(item.LYD1 == 0){
    		upDownMark[1] = "%"
    		upDownColor[1] = "black"	
    	}else if(item.LYD1 > 0){
    		upDownMark[1] = "%<span style='color : red'>▲</span>"
    		upDownColor[1] = "red"	
    	}
    	
    	if(item.LYD2 < 0){
    		upDownMark[2] = "%<span style='color : blue'>▼</span>"
    		upDownColor[2] = "blue"
    	}else if(item.LYD2 == 0){
    		upDownMark[2] = "%"
    		upDownColor[2] = "black"	
    	}else if(item.LYD2 > 0){
    		upDownMark[2] = "%<span style='color : red'>▲</span>"
    		upDownColor[2] = "red"	
    	}   	
    	
    	if(item.LYD3 < 0){
    		upDownMark[3] = "%<span style='color : blue'>▼</span>"
    		upDownColor[3] = "blue"
    	}else if(item.LYD3 == 0){
    		upDownMark[3] = "%"
    		upDownColor[3] = "black"	
    	}else if(item.LYD3 > 0){
    		upDownMark[3] = "%<span style='color : red'>▲</span>"
    		upDownColor[3] = "red"	
    	}
    	
    	if(item.LYD4 < 0){
    		upDownMark[4] = "%<span style='color : blue'>▼</span>"
    		upDownColor[4] = "blue"
    	}else if(item.LYD4 == 0){
    		upDownMark[4] = "%"
    		upDownColor[4] = "black"	
    	}else if(item.LYD4 > 0){
    		upDownMark[4] = "%<span style='color : red'>▲</span>"
    		upDownColor[4] = "red"	
    	}
    	if(item.LYD5 < 0){
    		upDownMark[5] = "%<span style='color : blue'>▼</span>"
    		upDownColor[5] = "blue"
    	}else if(item.LYD5 == 0){
    		upDownMark[5] = "%"
    		upDownColor[5] = "black"	
    	}else if(item.LYD5 > 0){
    		upDownMark[5] = "%<span style='color : red'>▲</span>"
    		upDownColor[5] = "red"	
    	}
    	
    	if(item.LYD6 < 0){
    		upDownMark[6] = "%<span style='color : blue'>▼</span>"
    		upDownColor[6] = "blue"
    	}else if(item.LYD6 == 0){
    		upDownMark[6] = "%"
    		upDownColor[6] = "black"	
    	}else if(item.LYD6 > 0){
    		upDownMark[6] = "%<span style='color : red'>▲</span>"
    		upDownColor[6] = "red"	
    	}
    	
    	if(item.LYD7 < 0){
    		upDownMark[7] = "%<span style='color : blue'>▼</span>"
    		upDownColor[7] = "blue"
    	}else if(item.LYD7 == 0){
    		upDownMark[7] = "%"
    		upDownColor[7] = "black"	
    	}else if(item.LYD7 > 0){
    		upDownMark[7] = "%<span style='color : red'>▲</span>"
    		upDownColor[7] = "red"	
    	} 
    	
    	var ele = {};
        ele.category = item.BASE_YM; //X축
        ele.value1   = item.D0;  
        ele.value2   = item.D1;
        ele.value3   = item.D2;
        ele.value4   = item.D3;
        ele.value5   = item.D4;
        ele.value6   = item.D5;
        ele.value7   = item.D6;        
        ele.value8   = item.D7;
        ele.value9 	 = item.DA;
        ele.lyvalue1 = Math.abs(item.LYD0)+upDownMark[0] ;
        ele.lyvalue2 = Math.abs(item.LYD1)+upDownMark[1];
        ele.lyvalue3 = Math.abs(item.LYD2)+upDownMark[2];
        ele.lyvalue4 = Math.abs(item.LYD3)+upDownMark[3];
        ele.lyvalue5 = Math.abs(item.LYD4)+upDownMark[4];
        ele.lyvalue6 = Math.abs(item.LYD5)+upDownMark[5];
        ele.lyvalue7 = Math.abs(item.LYD6)+upDownMark[6];
        ele.lyvalue8 = Math.abs(item.LYD7)+upDownMark[7];        
        ele.lyvalue9 = Math.abs(item.LYDA);
        data.push(ele);
    	
        var ele = {};
        ele.category = item.BASE_YM; //X축
        ele.value1   = item.D0;  
        ele.value2   = item.D1;
        ele.value3   = item.D2;
        ele.value4   = item.D3;
        ele.value5 	 = item.DA;
        ele.lyvalue1 = item.LYD0;
        ele.lyvalue2 = item.LYD1;
        ele.lyvalue3 = item.LYD2;
        ele.lyvalue4 = item.LYD3;
        ele.lyvalue5 = item.LYDA;
        data.push(ele);
    });
    return data;
}*/

function dataCnvtPie3(list)
{
    var data = new Array(); 
    
    $.each(list, function (index, item) 
    {
        var ele = {};
        ele.category = item.CD_NM; //X축
        //ele.realName = item.CD_NM; //X축명
        ele.value1   = item.CD_RAT;    //1번Y값
        ele.value2   = item.CD_RAT2;    //1번Y값
        data.push(ele);
    });

    return data;
}

function dataCnvtPie4(list)
{
    var data = new Array(); 
    
    $.each(list, function (index, item) 
    {
        var ele = {};
        ele.category = item.CD_NM; //X축
        ele.realName = item.SGG_NM; //X축명
        ele.value1   = item.CD_RAT;    //1번Y값
        ele.value2   = item.CD_RAT;    //1번Y값
        data.push(ele);
    });

    return data;
}

const areaDataChart_beta = callBackChart;

var chartData = {
	dataCnvtLineAI_2 : function(list){
		var data = new Array(); //reference가 공유되기 때문에 복제를 해준다		
		
		if(isNull(list) || list.length == 0) {
			data = null;
		}else {
			$.each(list, function (index, item) {
				var ele = {};
				ele.category = item.BASE_DATE; //X축
				ele.realName = item.BASE_DATE;
				ele.value1 = item.TOTL_CARD_AMT;
				ele.value2 = item.CARD_AMT;
				ele.value3 = item.CARD_PER;
				ele.sggNm = item.SGG_NM;
				data.push(ele);
			});
		}
		
		return data;
	},

	dataCnvt_LN_04_01_002 : function(list, param)
		{
		    var data = new Array(); 
		//    var rgnAddr = $('input[name=topAddr]').val();
		    var selectedSidoNm = "";
		    $.each(list, function (index, item) 
		    {
		        var ele1 = {};
		        ele1.maxX = [];
		        ele1.maxY = [];
		        
		        ele1.name0   = '전국평균'
		        ele1.x0       = 0
		        ele1.y0       = 0
		        ele1.value0   = 0;  //값
		        
		        ele1.name   = item.SIDO_NM;  //타이틀
		        if (item.SIDO_NM == '울릉군') {
		            ele1.x = item.SIDO_AVG_STAY_TM;
		            ele1.y = item.SIDO_AVG_LODG_TOU_RAT * 30;        	
		        } else {
		            ele1.x = item.SIDO_AVG_STAY_TM*60/100;
		            ele1.y = item.SIDO_AVG_LODG_TOU_RAT * 60;        	        	
		        }
		        
		        ele1.value   = 0;  //값
		        ele1.time   = Math.ceil(item.STAY_TM).toFixed(0);  //값
		        ele1.lodg   = (item.LODG_DAYS).toFixed(2);  //값  
		        ele1.sameSido = item.SAME_SIDO_NM;
		        // 선택한 시도 
		        if (item.BASE_SIDO == item.SIDO_CD )
		        { 
		            selectedSidoNm = item.SIDO_NM ;
		        	ele1.name2   = item.SIDO_NM  ;
		            if (item.SIDO_NM == '울릉군') {
		                ele1.x2 = item.SIDO_AVG_STAY_TM;
		                ele1.y2 = item.SIDO_AVG_LODG_TOU_RAT * 30;        	
		            } else {
		                ele1.x2 = item.SIDO_AVG_STAY_TM*60/100;
		                ele1.y2 = item.SIDO_AVG_LODG_TOU_RAT * 60;        	        	
		            }
		            
		            ele1.value2   = 0;  //값
		        }
		
		        ele1.maxX.sort(function(a,b){
		        	return a-b;
		        });
		        ele1.maxY.sort(function(a,b){
		        	return a-b;
		        });
		        data.push(ele1);
		    });
		    var ele1 = {};
		    ele1.name2 = selectedSidoNm;
		    data.push(ele1);
		    return data;
		},		
	dataCnvt_02 : function(list, param)
	{
	    var data = new Array(); 
	//    var rgnAddr = $('input[name=topAddr]').val();
	    var selectedSidoNm = "";
	    $.each(list, function (index, item) 
	    {
	        var ele1 = {};
	        ele1.maxX = [];
	        ele1.maxY = [];
	        
	        ele1.name0   = '전국평균'
	        ele1.x0       = 0
	        ele1.y0       = 0
	        ele1.value0   = 0;  //값
	        
	        ele1.name   = item.SIDO_NM;  //타이틀
	        ele1.x       = item.SIDO_AVG_STAY_TM;   //X축위치
	        ele1.maxX.push(Math.abs(ele1.x));
	        ele1.y       = (item.SIDO_AVG_LODG_TOU_RAT * 100);  //Y축위치
	        ele1.maxY.push(Math.abs(ele1.y));
	        ele1.value   = 0;  //값
	        // 선택한 시도
	        if (city == item.SIDO_CD )
	        {
	            selectedSidoNm = item.SIDO_NM;
	        	ele1.name2   = item.SIDO_NM;
	        	ele1.x2       = item.SGG_AVG_STAY_TM;   //X축위치
	            ele1.maxX.push(Math.abs(ele1.x2));
	            ele1.y2       = (item.SGG_AVG_LODG_TOU_RAT * 100);  //Y축위치
	            ele1.maxY.push(Math.abs(ele1.y2));
	            ele1.value2   = 0;  //값
	        }
	
	        ele1.maxX.sort(function(a,b){
	        	return a-b;
	        });
	        ele1.maxY.sort(function(a,b){
	        	return a-b;
	        });
	        data.push(ele1);
	    });
	    var ele1 = {};
	    ele1.name2 = selectedSidoNm;
	    data.push(ele1);
	    return data;
	},
	
	dataCnvtRader2 : function(list)
	{
		var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
		
	    var data = new Array();
	    $.each(list, function (index, item) 
	    { 
	        var ele = {};
	        ele.category   = item.TURSM_DNS_DIV_NM;  //축
	        ele.value1      = item.TURSM_DNS_DIV_VAL; //값
	        ele.value2      = item.TURSM_DNS_DIV_VAL2; //값
	        ele.radalGroup = item.SIDO_NM + nvl(item.SGG_NM);  //레이더그룹
	        data.push(ele);
	    }); 
	    return data;  
	},
	dataCnvtDiagram : function(list)
	{
	  var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	
	  $.each(list, function (index, item)
	  {
		  if ((index < 10 && item.TDIV == 1) || (index < 30 && item.TDIV == 2))
		  {
		      var ele = {};
		      //alert(item.FROM_DEST + item.TO_DEST + item.DEST_VAL);
		      ele.from   = item.FROM_NM; //X축 
		      ele.to      = item.TO_NM;      //Y값  
		      ele.value      = item.TOU_NUM_RATE;      //Y값   
		      data.push(ele);		  
		  }
	  });
	  //console.log("data");
	  //console.log(data);
	  return data;
	}, 
	
	
	dataCnvtWordCloud : function(list)
	{
		var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
		
		$.each(list, function (index, item){
			var ele = {}; 
			ele.word  = item.AGRT_ITEM_NM; //단어
			ele.value = item.AGRT_ITEM_VAL;//값
			
			data.push(ele);
				});
		
		return data;
	},
	
	//지역 방문객수 & 여행 소비추세
	dataCnvtLine_011 : function(list)
	{
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	
	    $.each(list, function (index, item)
	    {
	        var ele = {};
	        ele.category   = item.BASE_DATE; //X축
	        ele.realName   = item.BASE_DATE; //X축명
	        ele.value      = item.TOTL_TOU_NUM;      //Y값
	        ele.lineGroup  = '1'           //라인그룹 - 즉라인갯수를 결정함
	        ele.valueGroup = '방문자수';
	        data.push(ele);
	         
	    });
	    //console.log("data");
	    //console.log(data);
	    return data;
	},
	
	//지역 방문객수 & 여행 소비추세
	dataCnvtLine : function(list)
	{
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	
	    $.each(list, function (index, item)
	    {
	        var ele = {};
	        ele.category   = item.BASE_DATE; //X축
	        ele.realName   = item.BASE_DATE; //X축명
	        ele.value      = item.TOTL_TOU_NUM;      //Y값
	        ele.lineGroup  = '1'           //라인그룹 - 즉라인갯수를 결정함
	        ele.valueGroup = '소비액 증감률';
	        data.push(ele);
	         
	    });
	    //console.log("data");
	    //console.log(data);
	    return data;
	},
	
	dataCnvt_TSA_04_01_004 : function(list, srchParam)
	{
	  var data = new Array(); 
	  $.each(list, function (index, item) 
	  {
	      var ele = {};
	      ele.category = item.BASE_DATE;  //X축
	      ele.realName = item.BASE_DATE;  //X축명
	      ele.value   = item.TOU_NUM;   //1번Y값
	      data.push(ele);
	  });
	  return data;
	},
	dataCnvt_TSA_04_01_004_ai : function(list)
	{
		
		var data = {};
		var distinctDatas = distinctObj(list, "DPTR_REGN_NM");
		
		if(isNull(list) || list.length == 0) {
			data = null;
		}else {
			$.each(distinctDatas, function (i, item) {
				data[item] = {};
				$.each(list, function (j, item2) {
					if(item == item2.DPTR_REGN_NM){
						data[item][item2.DPTR_REGN_DTL_NM] = item2.DTL_TOU_NUM + ','+ item2.DTL_TOU_NUM_SQRT+ ','+ item2.DTL_TOU_NUM_RATE;
						data[item]['count'] = item2.TOU_NUM;
						data[item]['sqrt'] = item2.TOU_NUM_SQRT;
						data[item]['rate'] = item2.TOU_NUM_RATE;
					}
				});
			});
		}
		
	    return data;
	}, 
	dataCnvt_TSA_04_01_003 : function(list, srchParam)
	{
	  var data = new Array(); 
	  $.each(list, function (index, item) 
	  {
	      var ele = {};
	      ele.category = item.GEN_NM + item.AGEG_DIV_NM; //X축
	      ele.realName = item.AGEG_DIV_NM; //X축명
	      ele.value1   = item.TOU_NUM1;    //1번Y값
	      ele.rate1   = item.TOU_NUM1_RATE;    //1번Y값
	      ele.value2   = item.TOU_NUM2;    //2번Y값
	      ele.rate2   = item.TOU_NUM2_RATE;    //2번Y값
	      ele.toolTip  = item.GEN_NM + item.AGEG_DIV_NM; //X축명
	      data.push(ele);
	  });
	  return data;
	},
	
	dataCnvt_TSA_04_01_002 : function(list, srchParam)
	{
		//차트에 그려질 max값
		var maxs = new Array(); 
		$.each(list, function (index, item){
			maxs.push(item.TOU_NUM);
		});
		var max = Math.max.apply(null, maxs);
	    var data = new Array();
	
	    $.each(list, function (index, item) 
	    {
	        var ele = {};
	        ele.category = item.DSTNC_DIV_NM; //X축
	        ele.realName = item.DSTNC_DIV_NM; //X축명
	        ele.value    = item.TOU_NUM;      //1번Y값
	        ele.rate     = item.TOU_NUM_RATE;      //1번Y값
	        ele.value2    = max;      //1번Y값
	        data.push(ele);
	    });
	
	    return data;
	},
	
	dataCnvt_TSA_03_01_003 : function(list)
	{
	    var data = new Array(); 
	
	    $.each(list, function (index, item) 
	    {
	        var ele = {};
	        ele.category = item.KTO_TOB_MCLS_NM; //X축
	        ele.realName = item.KTO_TOB_MCLS_NM; //X축명
	        ele.value   = item.CNSM_AMT_RAT;    //1번Y값
	        data.push(ele);
	    });
	
	    return data;
	},
	
	dataCnvt_TSA_02_01_004 : function(list)
	{
	  var data = new Array(); 
	  
	  $.each(list, function (index, item) 
	  {
	      var ele = {};
	      ele.category = item.BASE_YM;  //X축
	      ele.realName = item.BASE_YM;  //X축명
	      ele.value   = item.GROW_RATE_CNSM_AMT; //1번Y값
	      data.push(ele);
	  });
	  
	  return data;
	},
	
	dataCnvt_TSA_02_01_003 : function(list)
	{
	    var data = new Array(); 
	    
	    $.each(list, function (index, item) 
	    {
	        var ele = {};
	        ele.category = item.BASE_DATE;  //X축
	        ele.realName = item.BASE_DATE;  //X축명
	        ele.value   = item.SRCH_CNT;  //1번Y값
	        data.push(ele);
	    });
	    
	    return data;
	},
	
	dataCnvt_TSA_02_01_002 : function(list)
	{
	//    var valueNames = {TOU_NUM:'방문자수(명)', STAY_TM:'체류시간(분)'};
	    var data = new Array();
	    
	    //3듑을 낸다.
	    $.each(list, function (index, item) 
	    {
	            var ele = {};
	            ele.category   = index;
	            ele.realName   = item.BASE_YM;   //X축명
	            ele.value1     = item.TOU_NUM;   //1번Y값
	            ele.value2     = item.STAY_TM;   //1번Y값
	            data.push(ele);
	    });
	    return data;
	},
	
	dataCnvt_TSA_02_01_001 : function(list)
	{
	    var data = new Array();
	    $.each(list, function (index, item) 
	    {     	 
	/*        var ele = {};
	        ele.category   = item.TURSM_DNS_DIV_NM;  //축
	        ele.value      = item.TURSM_DNS_DIV_VAL; //값 
	        ele.radalGroup = item.SIDO_NM + nvl(item.SGG_NM);  //레이더그룹
	        ele.touScleGrdCd = item.TOU_SCLE_GRD_CD; //규모 - 목록에 추가
	*/
	        var ele = {};
	        ele.category   = item.TURSM_DNS_DIV_NM;  //축
	        ele.value      = item.TURSM_DNS_DIV_VAL; //값 
	        ele.radalGroup = item.SIDO_NM + nvl(item.SGG_NM);  //레이더그룹
	        ele.touScleGrdCd = item.TOU_SCLE_GRD_CD; //규모 - 목록에 추가    	
	        data.push(ele);
	    }); 
	    return data; 
	},
	
	dataCnvtBar1 : function(list)
	{
	    var data = new Array(); 
	    $.each(list, function (index, item) 
	    {
	        var ele = {};
	        ele.category = index;           //X축
	        ele.realName = item.ITEM_DTL_NM;//X축명
	        ele.value1   = item.SRCH_CNT;   //1번Y값
	        ele.colg1    = item.BASE_DATE;   //1그룹
	        data.push(ele);
	    });
	    return data;
	},
	
	dataCnvt_TSA_03_01_001 : function(list)
	{
	    var data = new Array(); 
	//    var rgnAddr = $('input[name=topAddr]').val();
	    
	    $.each(list, function (index, item) 
	    { 
	        var ele1 = {};
	        ele1.maxX = [];
	        ele1.maxY = [];
	        
	        ele1.name0   = '전국평균'
	        ele1.x0       = 0
	        ele1.y0       = 0
	        ele1.value0   = 0;  //값
	        
	        if(item != null) {	    
		    	if (item.SIDO_CD == '36') {
		    		ele1.name   = '세종특별자치시(시도 기준)';  //타이틀
		    	} else if (item.SIDO_CD == '36110') {
		    		ele1.name   = '세종특별자치시(구군 기준)';  //타이틀
		    	} else {
		    		ele1.name   = item.SIDO_NM;  //타이틀	
		    	}
		    	
		        ele1.x       = item.SIDO_AVG_STAY_TM;   //X축위치
		        ele1.maxX.push(Math.abs(ele1.x));
		        ele1.y       = (item.SIDO_AVG_LODG_TOU_RAT * 100);  //Y축위치
		        ele1.maxY.push(Math.abs(ele1.y));
		        ele1.value   = 0;  //값
		
		    	if (item.SGG_CD == '36') {
		    		ele1.name2   = '세종특별자치시(시도 기준)';  //타이틀
		    	} else if (item.SGG_CD == '36110') {
		    		ele1.name2   = '세종특별자치시(구군 기준)';  //타이틀
		    	} else {
		    		ele1.name2   = item.SGG_NM;	
		    	}
		        
		        ele1.x2       = item.SGG_AVG_STAY_TM;   //X축위치
		        ele1.maxX.push(Math.abs(ele1.x2));
		        ele1.y2       = (item.SGG_AVG_LODG_TOU_RAT * 100);  //Y축위치
		        ele1.maxY.push(Math.abs(ele1.y2));
		        ele1.value2   = 0;  //값
		            
		        ele1.maxX.sort(function(a,b){
		        	return a-b;
		        });
		        ele1.maxY.sort(function(a,b){
		        	return a-b;
		        });
	        }
	        data.push(ele1);
	   
	    });
	
	    return data;
	},
	
	dataCnvt_TSA_03_01_001_2 : function(list)
	{
	    var data = new Array(); 
	    var rgnAddr = $('input[name=buttomAddr]').val();
	    
	    $.each(list, function (index, item) 
	    {
	        var ele1 = {};
	        ele1.name   = rgnAddr;  //타이틀
	        ele1.y       = item.SGG_AVG_STAY_TM;   //X축위치
	        ele1.x       = (item.SGG_AVG_LODG_TOU_RAT * 100);  //Y축위치
	        ele1.value   = 0;  //값
	
	        ele1.name2   = rgnAddr.split(' ')[0];
	        ele1.y2       = item.SIDO_AVG_STAY_TM;   //X축위치
	        ele1.x2       = (item.SIDO_AVG_LODG_TOU_RAT * 100);  //Y축위치
	        ele1.value2   = 0;  //값
	        data.push(ele1);
	    });
	
	    return data;
	},
	
	dataCnvt_TSA_03_01_002 : function(list)
	{
		
		
		var data = {};
		var distinctDatas = distinctObj(list, "TMAP_CATE_MCLS_NM");
		$.each(distinctDatas, function (i, item) {
			data[item] = {};
			$.each(list, function (j, item2) {
				if(item == item2.TMAP_CATE_MCLS_NM){
					data[item][item2.TMAP_CATE_SCLS_NM] = item2.SCLS_SRCH_CNT + ',' + item2.SCLS_SRCH_CNT_SQRT + ',' + item2.SCLS_SRCH_CNT_RATE;
					data[item]['count'] = item2.MCLS_SRCH_CNT;
					data[item]['sqrt'] = item2.MCLS_SRCH_CNT_SQRT;
					data[item]['rate'] = item2.MCLS_SRCH_CNT_RATE;
				}
			});
		});
		
		
	    return data;
	},
	
	dataCnvt_TSA_04_01_001 : function(list)
	{
 
		var data = {};
		var distinctDatas;
		
		if(isNull(list) || list.length == 0) {
			data = null;
		}else {
			distinctDatas =  distinctObj(list, "DPTR_REGN_NM");
			
			$.each(distinctDatas, function (i, item) {
			
				data[item] = {};
				$.each(list, function (j, item2) {
					if(item == item2.DPTR_REGN_NM){
						
						data[item][item2.DPTR_REGN_DTL_NM] = item2.DTL_TOU_NUM + ','+ item2.DTL_TOU_NUM_SQRT+ ','+ item2.DTL_TOU_NUM_RATE;
						data[item]['count'] = item2.TOU_NUM;
						data[item]['sqrt'] = item2.TOU_NUM_SQRT;
						data[item]['rate'] = item2.TOU_NUM_RATE;
					}
				});
			});
		}
		
	    return data;
	},
	
	dataCnvt_TSA_04_01_008 : function(list)
	{ 
		var data = {};
		var distinctDatas;
		
		if(isNull(list) || list.length == 0) {
			data = null;
		}else {
			distinctDatas =  distinctObj(list, "DPTR_REGN_NM");
			
			$.each(distinctDatas, function (i, item) { 
				data[item] = {}; 
				$.each(list, function (j, item2) {
					if(item == item2.DPTR_REGN_NM){   
						data[item][item2.DPTR_REGN_DTL_NM] = item2.DTL_TOU_NUM+','+ item2.DTL_TOU_NUM_SQRT + ','+ item2.TOT_DPTR_REGN_NM_RATE + ','+ item2.TOT_DTL_TOU_NUM_RATE;
						data[item]['count'] =item2.DPTR_REGN_TOU_NUM;
						data[item]['sqrt'] = item2.DTL_TOU_NUM_SQRT; 
						data[item]['rate'] = item2.TOT_DPTR_REGN_NM_RATE; 
						data[item]['rate2'] = item2.TOT_DTL_TOU_NUM_RATE;
					}
				});
			});
		}
		 
	    return data;
	}, 
	 
	dataCnvtBar3 : function(rows, headerFlag) {
		// 데이터의 크기가 없으면 그리지 않는다
		if (isNull(rows) || rows.length == 0) {
			return rows;
		}
		var tabDiv = $("#tabDiv").val(); // 탭별로 조회된 결과가 틀려짐
		var srchLrfrnCd = $("input[name='srchLrfrnCd']:checked").val(); // Tab3 방문자 거주자/유출지별로 조회된 결과가 틀려짐
	
		var keys = null;
		var labels = null;
	
			keys = [ 'TOTL_TOU_NUM' ];
			labels = [ '현지인(a)', '외지인(b)', '외국인(c)', '내국인(a+b)', '외부방문자(b+c)', '전체방문자(a+b+c)' ];
	
		let areaGubun = "1";
		if (!isNull(rows[0].SGG_NM)) {
			areaGubun = "2";
		}
		var index = 0;
		var data = new Array();
	
		 $.each(rows, function(i, row) {
				// 1개의 row를 여러개로 dup을 내야됨
				$.each(keys, function(idx, key) {
					let ele = JSON.parse(JSON.stringify(row));
					 
					ele.category = nvl(row.BASE_DATE) + "_" + nvl(row.TOU_DIV_NM) + "_" + labels[idx];
					ele.realName = labels[idx]; // X축명
	//				ele.colg1 = labels[idx];
					if (isNull(row.SGG_NM)) {
						ele.colg1 = nvl(row.SIDO_NM); // 컬럼묶음그룹1
					} else {
						ele.colg1 = nvl(row.TOU_DIV_NM); // 컬럼묶음그룹1
					}
					
					ele.colg2  = nvl(row.BASE_DATE); // 컬럼묶음그룹1
					ele.value1 = Math.round(nvl(row[key]));
					ele.value2 = Math.round(nvl(row['SPPY_' + key]));
					
					data.push(ele);
				});
			
		});
	
		return data;
	},
	
	dataCnvtLineRegion : function(list, srchParam) {
		
		//데이터의 크기가 없으면 그리지 않는다
		if (isNull(list) || list.length == 0) {
			return list;
		}
	
		var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	
		$.each(list, function(index, item) {
			let ele = {};
	
			ele.category = nvl(item.BASE_DATE); //X축
			ele.realName = nvl(item.BASE_DATE); //X축명
			ele.value = Math.round(item.value1); //Y값 
		    ele.lineGroup = nvl(item.TOU_DIV_NM) ; //컬럼묶음그룹1  
			ele.valueGroup = nvl(item.realName); //컬럼묶음그룹1
	
			data.push(ele);
		});
		
		return data;
	},
	
	dataCnvtLineRegion_06Chart : function(list, srchParam) {
		
		//데이터의 크기가 없으면 그리지 않는다
		if (isNull(list) || list.length == 0) {
			return list;
		}
	
		var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
		
		$.each(list, function(index, item) {
			let ele = {};
	
			ele.category = nvl(item.BASE_DATE); //X축
			ele.realName = nvl(item.BASE_DATE); //X축명
			ele.value = item.value1; //Y값 
		    ele.lineGroup = nvl(item.TOU_DIV_NM) ; //컬럼묶음그룹1  
			ele.valueGroup = nvl(item.realName); //컬럼묶음그룹1
	
			data.push(ele);
		});
		return data;
	},
	
	
	dataCnvtLineRegion3 : function(list, srchParam) {
		
		//데이터의 크기가 없으면 그리지 않는다
		if (isNull(list) || list.length == 0) {
			return list;
		}
	
		var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	
		$.each(list, function(index, item) {
			let ele = {};
	 
			ele.category = nvl(item.BASE_DATE); //X축
			ele.realName = nvl(item.BASE_DATE); //X축명
			ele.value =  item.TOTL_TOU_NUM; //Y값 
			ele.tooltip = nvl(item.TOU_DIV_NM) ; //Y값
		    ele.lineGroup = nvl(item.TOU_DIV_NM) ; //컬럼묶음그룹1  
			ele.valueGroup = nvl(item.realName); //컬럼묶음그룹1
			data.push(ele);
		});
		
		return data;
	},
	
	
	dataCnvtBar4 : function(rows, headerFlag) {
		// 데이터의 크기가 없으면 그리지 않는다
		if (isNull(rows) || rows.length == 0) {
			return rows;
		}
		var tabDiv = $("#tabDiv").val(); // 탭별로 조회된 결과가 틀려짐
		var srchLrfrnCd = $("input[name='srchLrfrnCd']:checked").val(); // Tab3 방문자 거주자/유출지별로 조회된 결과가 틀려짐
	
		var keys = null;
		var labels = null;
	
			keys = [ 'JURI_TOU_NUM', 'OJURI_TOU_NUM', 'FRN_TOU_NUM',
					 'JURI_OJURI_TOTL_TOU_NUM', 'EXT_TOU_NUM', 'TOTL_TOU_NUM' ];
			labels = [ '현지인(a)', '외지인(b)', '외국인(c)', '내국인(a+b)', '외부방문자(b+c)', '전체방문자(a+b+c)' ];
	
		let areaGubun = "1";
		if (!isNull(rows[0].SGG_NM)) {
			areaGubun = "2";
		}
		var index = 0;
		var data = new Array();
	
		 $.each(rows, function(i, row) {
				// 1개의 row를 여러개로 dup을 내야됨
				$.each(keys, function(idx, key) {
					let ele = JSON.parse(JSON.stringify(row));
					 
					ele.category = nvl(row.BASE_DATE) + "_" + nvl(row.TOU_DIV_NM) + "_" + labels[idx];
					ele.realName = labels[idx]; // X축명
	//				ele.colg1 = labels[idx];
					if (isNull(row.SGG_NM)) {
						ele.colg1 = nvl(row.SIDO_NM); // 컬럼묶음그룹1
					} else {
						ele.colg1 = nvl(row.TOU_DIV_NM); // 컬럼묶음그룹1
					} 
					ele.colg2  = nvl(row.BASE_DATE); // 컬럼묶음그룹1
					ele.value1 = nvl(row[key]);
					ele.value2 = Math.round(nvl(row['SPPY_' + key]));
					
					data.push(ele);
				});
			
		});
	
		return data;
	},
	dataCnvtLine_008_001 : function(list)
	{
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	
	    $.each(list, function (index, item)
	    {
	        var ele = {};
	        ele.category   = nvl(item.BASE_YM); //X축
	        ele.realName   = nvl(item.BASE_YM); //X축명
	        ele.value      = item.TOU_NUM;      //Y값
	        ele.lineGroup  = '1';          //라인그룹 - 즉라인갯수를 결정함
	        ele.valueGroup = nvl(item.BASE_YM);
	        data.push(ele);
	         
	    });
	    //console.log("data");
	    //console.log(data);
	    return data;
	},
	dataCnvtLine_008_002 : function(list)
	{
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	
	    $.each(list, function (index, item)
	    {
	        var ele = {};
	        ele.category   = nvl(item.BASE_YM); //X축
	        ele.realName   = nvl(item.BASE_YM); //X축명
	        ele.value      = item.TOU_NUM;      //Y값
	        ele.lineGroup  = nvl(item.DPTR_REGN_NM);          //라인그룹 - 즉라인갯수를 결정함
	        ele.valueGroup = nvl(item.BASE_YM);
	        data.push(ele);
	         
	    });
	    //console.log("data");
	    //console.log(data);
	    return data;
	},
	dataCnvtLine_053_001 : function(list)
	{
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	
	    $.each(list, function (index, item)
	    {
	        var ele = {};
	        ele.category   = nvl(item.BASE_DATE); //X축
	        ele.realName   = nvl(item.BASE_DATE); //X축명
	        ele.value      = item.TOTL_TOU_NUM;      //Y값
	        ele.lineGroup  = '1';          //라인그룹 - 즉라인갯수를 결정함
	        ele.valueGroup = nvl(item.BASE_DATE);
	        data.push(ele);
	         
	    });
	    //console.log("data");
	    //console.log(data);
	    return data;
	},
	dataCnvtLine_010_001 : function(list)
	{
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	
	    $.each(list, function (index, item)
	    {
	        var ele = {};
	        ele.category   = nvl(item.BASE_YEAR); //X축
	        ele.realName   = nvl(item.BASE_YEAR); //X축명
	        ele.value      = item.NUM;      //Y값
	        ele.lineGroup  = nvl(item.UPR_OPNG_SVC_NM);          //라인그룹 - 즉라인갯수를 결정함
	        ele.valueGroup = nvl(item.BASE_YEAR);
	        data.push(ele);
	         
	    });
	    //console.log("data");
	    //console.log(data);
	    return data;
	},
	dataCnvtLine_010_002 : function(list)
	{
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	
	    $.each(list, function (index, item)
	    {
	        var ele = {};
	        ele.category   = nvl(item.BASE_YEAR); //X축
	        ele.realName   = nvl(item.BASE_YEAR); //X축명
	        ele.value      = item.NUM;      //Y값
	        ele.lineGroup  = nvl(item.UPR_OPNG_SVC_NM);          //라인그룹 - 즉라인갯수를 결정함
	        ele.valueGroup = nvl(item.BASE_YEAR);
	        data.push(ele);
	         
	    });
	    //console.log("data");
	    //console.log(data);
	    return data;
	},
	dataCnvtLine_412_001 : function(list)
	{
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	
	    $.each(list, function (index, item)
	    {
	        var ele = {};
	        ele.category   = nvl(item.BASE_YM); //X축
	        ele.realName   = nvl(item.BASE_YM); //X축명
	        ele.value      = item.FLQ1;      //Y값
	        ele.lineGroup  = nvl(item.KTO_SCLS1);          //라인그룹 - 즉라인갯수를 결정함
	        ele.valueGroup = nvl(item.BASE_YM);
	        data.push(ele);
	         
	    });
	    //console.log("data");
	    //console.log(data);
	    return data;
	},
	dataCnvtLine_413_001 : function(list)
	{
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	
	    $.each(list, function (index, item)
	    {
	        var ele = {};
	        ele.category   = nvl(item.BASE_YM); //X축
	        ele.realName   = nvl(item.BASE_YM); //X축명
	        ele.value      = item.FLQ2;      //Y값
	        ele.lineGroup  = nvl(item.KTO_SCLS2);          //라인그룹 - 즉라인갯수를 결정함
	        ele.valueGroup = nvl(item.BASE_YM);
	        data.push(ele);
	         
	    });
	    //console.log("data");
	    //console.log(data);
	    return data;
	},
	dataCnvt_XYChart01 : function(list, srchParam)
	{
	  var data = new Array(); 
	  $.each(list, function (index, item) 
	  {
	      var ele = {};
	      ele.category = item.AGEG_DIV_NM;        //X축
	      ele.value1 =   item.TOU_NUM1_RATE * -1;       //X축명
	      ele.rate1 = item.TOU_NUM1_RATE;
	      ele.value2 = item.TOU_NUM2_RATE;    //1번Y값   
	      ele.rate2 = item.TOU_NUM2_RATE;
	 
	      data.push(ele);
	  });
	  return data;
	},
	dataCnvtLineAI : function(list)
	{
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	    var visitYmText= "";
	    var visitValueText = "";
	    var visitValueUpDownText = "증가";
	    var cardYmText= "";
	    var cardValueText = "";
	    var cardValueUpDownText = "증가";
	    
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	    $.each(list, function (index, item) 
	    {
	        var ele = {};
	        ele.category  		= item.BASE_YM;         //X축
	        ele.realName    = item.BASE_YM; 
	        ele.value1      = item.TOU_NUM;
	        ele.value2      = item.PREV_TOU_NUM;
	        ele.value3      = item.TOU_NUM_PER; 
	        data.push(ele);
	        
	        if (visitYmText < item.BASE_YM) {
	        	visitYmText = item.BASE_YM;	
	        }
	        
	        visitValueText = item.TOU_NUM_PER;     
	        
	        cardYmText = item.BASE_YM
	        cardValueText = item.CNSM_AMT_PER;
	    });
	    return data;
	},
	dataCnvtLineAI_1 : function(list)
	{
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	    var visitYmText= "";
	    var visitValueText = "";
	    var visitValueUpDownText = "증가";
	    var cardYmText= "";
	    var cardValueText = "";
	    var cardValueUpDownText = "증가";
	    
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	    $.each(list, function (index, item) 
	    {
	        var ele = {};
	        ele.category  		= item.BASE_YM;         //X축
	        ele.realName    = item.BASE_YM; 
	        ele.value3      = item.TOU_NUM_PER; 
	        data.push(ele);
	        
	        if (visitYmText < item.BASE_YM) {
	        	visitYmText = item.BASE_YM;	
	        }
	        
	        visitValueText = item.TOU_NUM_PER;     
	        
	        cardYmText = item.BASE_YM
	        cardValueText = item.CNSM_AMT_PER;
	    });
	//    return data;   
	    
	 /*   $.each(list, function (index, item)
	    {
	    	// 방문
	        var ele = {};
	        ele.category   = item.BASE_YM; //X축
	        ele.realName   = item.BASE_YM; //X축명
	        ele.value      = item.TOU_NUM_PER;      //Y값
	        ele.lineGroup  = '1'           //라인그룹 - 즉라인갯수를 결정함
	        ele.valueGroup = '소비액 증감률';
	        data.push(ele);
	        visitYmText = item.BASE_YM
	        visitValueText = item.GROW_RATE_TOU_NUM;
	        
	        //카드
	        var ele2 = {};
	        ele2.category   = item.BASE_YM; //X축
	        ele2.realName   = item.BASE_YM; //X축명
	        ele2.value      = item.CNSM_AMT_PER;            //Y값
	        ele2.lineGroup  = '2'           //라인그룹 - 즉라인갯수를 결정함
	        ele2.valueGroup = '방문자수 증감률';  
	        data.push(ele2);
	        cardYmText = item.BASE_YM
	        cardValueText = item.CNSM_AMT_PER;
	    });   */ 
	   /* $.each(list, function (index, item)
	    {
	    	// 방문
	        var ele = {};
	        ele.category   = index; //X축
	        						
	        ele.realName    = item.BASE_YM; 
	        ele.value1      = item.TOU_NUM;
	        ele.value2      = item.PREV_TOU_NUM;
	        ele.value3      = item.TOU_NUM_PER; 
	        ele.value4      = item.CNSM_AMT;    
	        ele.value5      = item.SPPY_CNSM_AMT;
	        ele.value6      = item.CNSM_AMT_PER; 
	        ele.lineGroup  = '1'           //라인그룹 - 즉라인갯수를 결정함
	        ele.valueGroup = '소비액 증감률';
	        data.push(ele);
	        visitYmText = item.BASE_YM
	        visitValueText = item.TOU_NUM_PER;
	        
	        //카드
	        var ele2 = {};
	        ele2.category   = item.BASE_YM; //X축
	        ele2.realName   = item.BASE_YM; //X축명
	        ele2.value      = item.GROW_RATE_CNSM_AMT;            //Y값
	        ele2.lineGroup  = '2'           //라인그룹 - 즉라인갯수를 결정함
	        ele2.valueGroup = '방문자수 증감률';  
	        data.push(ele2);
	        cardYmText = item.BASE_YM
	        cardValueText = item.CNSM_AMT_PER;
	    });*/
	/*    console.log('visitYmText', visitYmText);
	    visitValueUpDownText = Math.abs(visitValueText)+"% ";
	    cardValueUpDownText = Math.abs(cardValueText)+"% ";
	    if (visitValueText < 0) {
	    	visitValueUpDownText = visitValueUpDownText + ' 감소';
	    } else if (visitValueText > 0) {
	    	visitValueUpDownText = visitValueUpDownText + ' 증가';
	    } else if (visitValueText == 0) {
	    	visitValueUpDownText = '동일';
	    }
	    
	    if (cardValueText < 0) {
	    	cardValueUpDownText = cardValueUpDownText + '감소';
	    } else if (cardValueText > 0) {
	    	cardValueUpDownText = cardValueUpDownText+ ' 증가';
	    } else if (cardValueText == 0) {
	    	cardValueUpDownText = '전년대비 증감률이 동일';
	    }
	    
	    document.getElementById("automatedText").innerText = visitYmText.substring(2,4)+"'년 "+visitYmText.substring(4,6)+"월 지역 방문자수 전년대비 "+ visitValueUpDownText+", 관광지출액 "+cardValueUpDownText;
	*/
	    return data;
	},	
	dataCnvt_TSA_04_01_002 : function (list, srchParam)
	{
		//차트에 그려질 max값
		var maxs = new Array(); 
		$.each(list, function (index, item){
			maxs.push(item.TOU_NUM);
		});
		var max = Math.max.apply(null, maxs);
	    var data = new Array();

	    $.each(list, function (index, item) 
	    {
	        var ele = {};
	        ele.category = item.DSTNC_DIV_NM; //X축
	        ele.realName = item.DSTNC_DIV_NM; //X축명
	        ele.value    = item.TOU_NUM;      //1번Y값
	        ele.rate     = item.TOU_NUM_RATE;      //1번Y값
	        ele.value2    = max;      //1번Y값
	        data.push(ele);
	    });

	    return data;
	},	
	dataCnvtLine_008_003 : function(list)
	{
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	
	    $.each(list, function (index, item)
	    {
	        var ele = {};
	        ele.category   = nvl(item.BASE_YM); //X축
	        ele.realName   = nvl(item.BASE_YM); //X축명
	        ele.value      = item.TOU_NUM;      //Y값
	        ele.lineGroup  = nvl(item.DPTR_REGN_NM);          //라인그룹 - 즉라인갯수를 결정함
	        ele.valueGroup = nvl(item.BASE_YM);
	        data.push(ele);
	         
	    });
	    return data;
	},
	/*dataCnvt_XYChart02 : function(list, srchParam)
	{
	  var data = new Array(); 
	  $.each(list, function (index, item) 
	  {
	      var ele = {};
	      ele.category = item.AGEG_DIV_NM;        //X축
	      ele.value1 =   item.TOU_NUM1 * -1;       //X축명
	      ele.rate1 = item.TOU_NUM1_RATE;
	      ele.value2 = item.TOU_NUM2;    //1번Y값   
	      ele.rate2 = item.TOU_NUM2_RATE;
	 
	      data.push(ele);
	  });
	  return data;
	},*/
	dataCnvt_XYChart02 : function(list, srchParam)
	{
	  var data = new Array(); 
	  $.each(list, function (index, item) 
	  {
	      var ele = {};
	      ele.category = item.AGEG_DIV_NM;        //X축
	      ele.value1 =   item.TOU_NUM1 * -1;       //X축명
	      ele.rate1 = item.TOU_NUM1_RATE * -1;
	      ele.value2 = item.TOU_NUM2;    //1번Y값   
	      ele.rate2 = item.TOU_NUM2_RATE;
	 
	      data.push(ele);
	  });
	  return data;
	},
	dataCnvtLine1 : function(list, chartId, param)
	{
		//기존에 사용중인 코드의 경우 소셜미디어 탭에서 비교지역 사용시 중복데이터 및 불필요한 데이터 발생으로 인해 데이터 값에 오류가 있으므로 조회지역 차트와 비교지역 차트에서 사용될 데이터를 각각 처리 
		
	    var tempData = new Array(); //reference가 공유되기 때문에 복제를 해준다
	
	    $.each(list, function (index, item)
	    {
	        var ele = {};
	        ele.category   = item.BASE_DATE; //X축
	        ele.realName   = item.BASE_DATE; //X축명
	        ele.value      = item.TOTL_TOU_NUM;      //Y값
	        ele.divValue = item.TOU_DIV_NM
	        ele.lineGroup  = '1'           //라인그룹 - 즉라인갯수를 결정함
	        ele.valueGroup = '소비액 증감률';
	        tempData.push(ele);
	    });
	    //console.log("data");
	    //console.log(data);
	    
	    var data = new Array()
	    
	    if(chartId == 'chart_20411'){
	    	//조회지역 차트일 경우 조회 지역 값만 남긴다
	    	for(let i=0; i<tempData.length; i++){
		    	if(tempData[i].divValue.trim() == param.SGG_NM.trim()){
		    		data[data.length] = tempData[i]
		    	}
		    }
	    }else{
	    	//비교지역 차트와 마이데이터랩에서는 chartId가 다르므로 else 처리
	    	
	    	//비교지역 차트에서 중복 데이터가 발생하므로 중복 데이터 제거
	    	data = tempData.filter((item, index)=> {
	    		var tempItem = JSON.stringify(item)
	    		return index === tempData.findIndex(obj => {
	    			return JSON.stringify(obj) === tempItem;
	    		})
	    	})
	    }
	    
	    return data;
	    
	    /* //기존 데이터 정리 코드
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
		
	    $.each(list, function (index, item)
	    {
	        var ele = {};
	        ele.category   = item.BASE_DATE; //X축
	        ele.realName   = item.BASE_DATE; //X축명
	        ele.value      = item.TOTL_TOU_NUM;      //Y값
	        ele.lineGroup  = '1'           //라인그룹 - 즉라인갯수를 결정함
	        ele.valueGroup = '소비액 증감률';
	        data.push(ele);
	         
	    });
	    //console.log("data");
	    //console.log(data);
	    return data;
	    */
	},
	dataCnvtLine1_1 : function(list, chartId, param)
	{
		//기존에 사용중인 코드의 경우 소셜미디어 탭에서 비교지역 사용시 중복데이터 및 불필요한 데이터 발생으로 인해 데이터 값에 오류가 있으므로 조회지역 차트와 비교지역 차트에서 사용될 데이터를 각각 처리 
		
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	    
	    if(isNull(list) || list.length == 0) {
	    	data = null;
	    }else {
	    	$.each(list, function (index, item)
	    		    {
	    		        var ele = {};
	    		        ele.category   = nvl(item.BASE_DATE); //X축
	    		        ele.realName   = nvl(item.BASE_DATE); //X축명
	    		        ele.value      = item.TOTL_TOU_NUM;   //Y값
	    		        ele.lineGroup  = nvl(item.TOU_DIV_NM); //라인그룹 - 즉라인갯수를 결정함
	    		        ele.valueGroup = nvl(item.realName);
	    		        data.push(ele);
	    		    });
	    }
	    
	    return data;	   
	},
	dataCnvtLine_511_001 : function(list)
	{
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	
	    $.each(list, function (index, item)
	    {
	        var ele = {};
	        ele.category   = nvl(item.BASE_DATE); //X축
	        ele.realName   = nvl(item.BASE_DATE); //X축명
	        ele.value      = item.EXT_TOU_NUM;      //Y값
	        ele.lineGroup  = nvl(item.TOU_DIV_NM);          //라인그룹 - 즉라인갯수를 결정함
	        ele.valueGroup = nvl(item.BASE_DATE);
	        data.push(ele);
	         
	    });
	    //console.log("data");
	    //console.log(data);
	    return data;
	},
	dataCnvt_13 : function(list)
	{ 
	    var data = new Array();
	    
	    //3듑을 낸다.
	    $.each(list, function (index, item) 
	    {  
	            var ele = {};
	            ele.category   = index;
	            ele.realName   = item.BASE_YM;   //X축명
	            ele.value1     = item.AVG_LODG_DAYS.toFixed(2);   //1번Y값
	            ele.value2     = item.LODG_TOU_NUM_RATE.toFixed(1);   //1번Y값
	            data.push(ele);
	    });
	    return data;
	},
	dataCnvt_20613 : function(list)
	{
	    var data = new Array(); 
	
	    $.each(list, function (index, item) 
	    { 
	        var ele = {};
	        ele.category = item.LODG_NM ; //X축
	        ele.realName = item.LODG_NM ; //X축명
	        ele.value   = item.LODG_RAT;    //1번Y값
	        ele.text   = item.TOU_NUM;    //1번Y값
	        data.push(ele);
	    });
	
	    return data;
	},
	dataCnvtLineRegion_20614  : function(list, srchParam) {
		
		//데이터의 크기가 없으면 그리지 않는다
		if (isNull(list) || list.length == 0) {
			return list;
		}
	
		var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	
		$.each(list, function(index, item) {
			let ele = {};
	
			ele.category = nvl(item.BASE_DATE); //X축
			ele.realName = nvl(item.BASE_DATE); //X축명
			ele.value = Math.round(item.value1); //Y값 
		    ele.lineGroup = nvl(item.TOU_DIV_NM) ; //컬럼묶음그룹1  
			ele.valueGroup = nvl(item.realName); //컬럼묶음그룹1
	
			data.push(ele);
		});
		
		return data;
	},
	dataCnvtLine_611_001 : function(list){
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	
	    $.each(list, function (index, item){  
	        var ele = {};
	        ele.category   = nvl(item.BASE_YM); //X축
	        ele.realName   = nvl(item.BASE_YM); //X축명
	        ele.value1      = item.TOU_NUM;      //Y값(무박)
	        ele.value2      = item.LDNG_TOU_RATE; //Y값(숙박) 
	        ele.valueGroup = nvl(item.BASE_YM);
	        data.push(ele);
	        
	        
	     /*   ele.category   = nvl(item.BASE_YM); //X축
	        ele.realName   = nvl(item.BASE_YM); //X축명
	        ele.value      = item.TOU_NUM_SUM;      //Y값
	        ele.lineGroup  = nvl(item.LODG_NM);          //라인그룹 - 즉라인갯수를 결정함
	        ele.valueGroup = nvl(item.BASE_YM);
	        data.push(ele);*/
	         
	    });
	    //console.log("data");
	    //console.log(data);
	    return data;
	},
	dataCnvt_212_001 : function(list)
	{
		
		var data = {};
		var distinctDatas = distinctObj(list, "DSTN_REGN_NM");
		$.each(distinctDatas, function (i, item) {
			data[item] = {};
			$.each(list, function (j, item2) {
				if(item == item2.DSTN_REGN_NM){
					data[item][item2.DSTN_REGN_DTL_NM] = item2.DTL_VST_CNT + ','+ item2.DTL_VST_CNT_SQRT+ ','+ item2.DTL_VST_CNT_RATE;
					data[item]['count'] = item2.VST_CNT;
					data[item]['sqrt'] = item2.VST_CNT_SQRT;
					data[item]['rate'] = item2.VST_CNT_RATE;
				}
			});
		});
		
	    return data;
	},
	dataCnvtLine_016  : function(list)
	{
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	
	    $.each(list, function (index, item)
	    {
	        var ele = {};
	        ele.category   = item.BASE_DATE; //X축
	        ele.realName   = item.BASE_DATE; //X축명
	        ele.value      = item.LRFRN_VISITR_ESTI_NUM;      //Y값
	        ele.lineGroup  = '1'           //라인그룹 - 즉라인갯수를 결정함
	        ele.valueGroup = '소비액 증감률';
	        data.push(ele);
	         
	    });
	    return data;
	},
	
	dataCnvtTimeZone : function(list)
	{
	  var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	
	  $.each(list, function (index, item)
	  {
	      var ele = {};
	      ele.hour   = item.WK; //X축
	      ele.hour   = item.WK; //X축 
	      ele.weekday      = item.DAYWK_DIV_NM;      //Y값
	      ele.weekdayCd      = item.DAYWK_DIV_CD;      //Y값
	      ele.ymd      = getFormatStrDashYmd(item.PREDICT_YMD);      //Y값	      
	      ele.value      = item.VISIT_RAT.toFixed(1);      //Y값
	      ele.valueStr      = item.VISIT_RAT.toFixed(1);      //Y값
	      
	      data.push(ele);
	      
	  });
	  return data;
	} ,
	dataCnvtRader3 : function(list, params, chartId)
	{ 
		var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
		if(chartId == 'chart_15_02') {
			var sggCd =  params.subSGG_CD_2;
			var sggCd1 =  params.subSGG_CD4;
			var sggCd2 =  params.subSGG_CD5;
			var sggCd3 =  params.subSGG_CD6;
		} else {
			var sggCd =  params.subSGG_CD;
			var sggCd1 =  params.subSGG_CD1;
			var sggCd2 =  params.subSGG_CD2;
			var sggCd3 =  params.subSGG_CD3;
		}
		
	    $.each(list, function (index, item){
	    	
	    	if(item.TURSM_DNS_DIV_NM == '숙박방문자 비율'){
	    		item.TURSM_DNS_DIV_NM = '숙박방문자\n비율'
	    	}
	    	
	        var ele = {};
	        if (sggCd == item.SGGCD) {
	            ele.category   = item.TURSM_DNS_DIV_NM;  //축
	            ele.value1      = item.TURSM_DNS_DIV_VAL; //값 
	            ele.radalGroup = item.SIDO_NM + nvl(item.SGG_NM);  //레이더그룹
	            ele.touScleGrdCd = 5 //규모 - 목록에 추가        	
	        }
	        
	        if (sggCd1 == item.SGGCD) {
	        	ele.category   = item.TURSM_DNS_DIV_NM;  //축
	        	ele.value2      = item.TURSM_DNS_DIV_VAL; //값
	            ele.radalGroup =  item.SIDO_NM + nvl(item.SGG_NM);  //레이더그룹
	        }
	        
	        if (sggCd2 == item.SGGCD) {
	        	ele.category   = item.TURSM_DNS_DIV_NM;  //축
	        	ele.value3      = item.TURSM_DNS_DIV_VAL; //값
	            ele.radalGroup =  item.SIDO_NM + nvl(item.SGG_NM);  //레이더그룹
	        }
	        
	        if (sggCd3 == item.SGGCD) {
	        	ele.category   = item.TURSM_DNS_DIV_NM;  //축
	            ele.value4      = item.TURSM_DNS_DIV_VAL; //값
	            ele.radalGroup =  item.SIDO_NM + nvl(item.SGG_NM);  //레이더그룹        	
	        }
	        
	        data.push(ele);
	    }); 
	    return data;  
	},
	dataCnvtRader4: function(list, params, params2)
	{ 
		
		var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
		var sggCd =  params[0];
		var sggCd1 =  params[1];
		var sggCd2 =  params[2];
		var sggCd3 =  params[3];
		
		var sggNm =  params2[0];
		var sggNm1 =  params2[1];
		var sggNm2 =  params2[2];
		var sggNm3 =  params2[3];
		
		
		var cdList = []
		
		for(let i=0; i<27; i++){
			if(i == 0 || i == 7 || i ==14 || i ==21 || i ==28 ){
				cdList[i] = {
					CD : '1',
					CD_NM : '숙박업',
					SGG_CD : "",
					SGG_NM : "",
					SIDO_CD : "",
					SIDO_NM : "",
					TURSM_DNS_DIV_VAL : 0
				}
			}else if(i == 1 || i == 8 || i == 15 || i == 22 || i == 29){
				cdList[i] = {
						CD : '2',
						CD_NM : '여행업',
						SGG_CD : "",
						SGG_NM : "",
						SIDO_CD : "",
						SIDO_NM : "",
						TURSM_DNS_DIV_VAL : 0
					}
			}else if(i == 2 || i == 9 || i == 16 || i == 23 || i == 30){
				cdList[i] = {
						CD : '3',
						CD_NM : '운송업',
						SGG_CD : "",
						SGG_NM : "",
						SIDO_CD : "",
						SIDO_NM : "",
						TURSM_DNS_DIV_VAL : 0
					}
			}else if(i == 3 || i == 10 || i == 17 || i == 24 || i == 31){
				cdList[i] = {
						CD : '4',
						CD_NM : '쇼핑업',
						SGG_CD : "",
						SGG_NM : "",
						SIDO_CD : "",
						SIDO_NM : "",
						TURSM_DNS_DIV_VAL : 0
					}
			}else if(i == 4 || i == 11 || i ==18 || i == 25 || i == 32){
				cdList[i] = {
						CD : '5',
						CD_NM : '여가서비스업',
						SGG_CD : "",
						SGG_NM : "",
						SIDO_CD : "",
						SIDO_NM : "",
						TURSM_DNS_DIV_VAL : 0
					}
			}else if(i == 5 || i == 12 || i ==19 || i == 26 || i == 33){
				cdList[i] = {
						CD : '6',
						CD_NM : '의료웰니스업',
						SGG_CD : "",
						SGG_NM : "",
						SIDO_CD : "",
						SIDO_NM : "",
						TURSM_DNS_DIV_VAL : 0
					}
			} else if(i == 6 || i == 13 || i == 20 || i == 27 || i == 34){
				cdList[i] = {
						CD : '7',
						CD_NM : '식음료업',
						SGG_CD : "",
						SGG_NM : "",
						SIDO_CD : "",
						SIDO_NM : "",
						TURSM_DNS_DIV_VAL : 0
					}
			}
		}
		
		list = list.filter(value => value.SIDO_NM != '전국')
		
		
		for(let i=0; i<cdList.length; i++){
			if(i>=0 && i<=6){
				cdList[i].SGG_CD = sggCd
				cdList[i].SGG_NM = sggNm
			}else if(i>=6 && i<=13){
				cdList[i].SGG_CD = sggCd1
				cdList[i].SGG_NM = sggNm1
			}else if(i>=13 && i<=20){
				cdList[i].SGG_CD = sggCd2
				cdList[i].SGG_NM = sggNm2
			}else if(i>=20 && i<=27){
				cdList[i].SGG_CD = sggCd3
				cdList[i].SGG_NM = sggNm3
			}
		}
		
		
		for(let i=0; i<cdList.length; i++){
			
			for(let j=0; j<list.length; j++){
				if(cdList[i].CD == list[j].CD && cdList[i].SGG_CD == list[j].SGG_CD){
					cdList[i].TURSM_DNS_DIV_VAL = list[j].TURSM_DNS_DIV_VAL
				}
			
			}
		}
	    $.each(cdList, function (index, item) 
	    {   
	        var ele = {};
	        if (sggCd == item.SGG_CD) {
	            ele.category   = item.CD_NM;  //축
	            ele.value1      = item.TURSM_DNS_DIV_VAL; //값 
	            ele.radalGroup = item.SIDO_NM + nvl(item.SGG_NM);  //레이더그룹
	            ele.touScleGrdCd = 6 //규모 - 목록에 추가        	
	        }
	        
	        if (sggCd1 == item.SGG_CD) {
	        	ele.category   = item.CD_NM;  //축
	        	ele.value2      = item.TURSM_DNS_DIV_VAL; //값
	            ele.radalGroup =  item.SIDO_NM + nvl(item.SGG_NM);  //레이더그룹
	        }
	        
	        if (sggCd2 == item.SGG_CD) {
	        	ele.category   = item.CD_NM;  //축
	        	ele.value3      = item.TURSM_DNS_DIV_VAL; //값
	            ele.radalGroup =  item.SIDO_NM + nvl(item.SGG_NM);  //레이더그룹
	        }
	        
	        if (sggCd3 == item.SGG_CD) {
	        	ele.category   = item.CD_NM;  //축
	            ele.value4      = item.TURSM_DNS_DIV_VAL; //값
	            ele.radalGroup =  item.SIDO_NM + nvl(item.SGG_NM);  //레이더그룹        	
	        }
	        
		    data.push(ele);
	        
	    }); 
	    
	    return data;
	},
	dataCnvtDiagram : function(list)
	{
	  var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	
	  $.each(list, function (index, item)
	  {     
		  if ((index < 5 && item.TDIV == 1) || (index < 25 && item.TDIV == 2))
		  {
			  var ele = {};
		  
		      //alert(item.FROM_NM + item.TO_NM + item.TOU_NUM_RATE);
		      ele.from   = item.FROM_NM; //X축 
		      ele.to      = item.TO_NM;      //Y값  
		      ele.value      = item.TOU_NUM_RATE;      //Y값   
		      ele.value1  =  item.TAR_SGG_CD;
		      ele.tdiv  =  item.TDIV;
		      data.push(ele);
		  }
	  });
	  return data;
	}, 
	dataCnvtLineAI_3 : function(list)
	{
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	    
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	    
	    $.each(list, function (index, item) 
	    {
	    	if(item.SIDO_NM == item.SGG_NM){
	    		item.SGG_NM = "";
	    	}
	    	
	        var ele = {};
	        ele.category  		= item.MCLS_NM;         //X축
	        ele.realName    = item.MCLS_NM; 
	        ele.value1      = item.SPPY_SRCH_CNT;
	        ele.value2      = item.SRCH_CNT;
	        ele.value3		= item.TOTL_SPPY_SRCH_CNT
	        ele.value4		= item.TOTL_CNT
	        ele.value5 		= item.TOTL_SPPY_SRCH_PER
	        ele.value6 		= item.SPPY_SRCH_PER
	        //ele.value7 		= item.DIV_VAL
	        
	        data.push(ele);
	       
	    });
	
	    return data;
	},	
	dataCnvtLineAI_4 : function(list)
	{
    
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
		
	    $.each(list, function (index, item){  
	        var ele = {};
	        ele.category   = nvl(item.BASE_YM); //X축
	        ele.realName   = nvl(item.BASE_YM); //X축명
	        
	        ele.value1      = item.TOU_NUM;      //Y값(무박)
	        ele.value2      = item.TOU_NUM_PER; //Y값(숙박) 
	        ele.valueGroup = nvl(item.BASE_YM);
	        data.push(ele);
	        
	          
	    });
	    return data;
	},
	dataCnvtBar7 : function(list)
	{
	
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	    $.each(list, function (index, item) 
	    {
	        var ele = {};
	        ele.category  		= index;               		//X축
	        ele.realName  		= item.BASE_YM;     	//X축명
	        ele.value1    		= item.PSON_NUM;       //1번Y값
	        if(Boolean(item.PREYR_PSON_NUM))
	        ele.value2    		= item.PREYR_PSON_NUM;       //2번Y값
	        if(Boolean(item.GROW_RATE))
	        ele.value3    		= item.GROW_RATE;       //3번Y값
	        data.push(ele);
	    });
	    return data;
	},	
	dataCnvtBar3_ai : function(rows, headerFlag) {
		// 데이터의 크기가 없으면 그리지 않는다
		if (isNull(rows) || rows.length == 0) {
			return rows;
		}
		var tabDiv = $("#tabDiv").val(); // 탭별로 조회된 결과가 틀려짐
		var srchLrfrnCd = $("input[name='srchLrfrnCd']:checked").val(); // Tab3 방문자 거주자/유출지별로 조회된 결과가 틀려짐
	
		var keys = null;
		var labels = null;
	
			keys = [ 'JURI_TOU_NUM', 'OJURI_TOU_NUM', 'FRN_TOU_NUM',
					 'JURI_OJURI_TOTL_TOU_NUM', 'EXT_TOU_NUM', 'TOTL_TOU_NUM' ];
			labels = [ '현지인(a)', '외지인(b)', '외국인(c)', '내국인(a+b)', '외부방문자(b+c)', '전체방문자(a+b+c)' ];
	
		let areaGubun = "1";
		if (!isNull(rows[0].SGG_NM)) {
			areaGubun = "2";
		}
		var index = 0;
		var data = new Array();
	
		 $.each(rows, function(i, row) {
				// 1개의 row를 여러개로 dup을 내야됨
				$.each(keys, function(idx, key) {
					let ele = JSON.parse(JSON.stringify(row));
					 
					ele.category = nvl(row.BASE_DATE) + "_" + nvl(row.TOU_DIV_NM) + "_" + labels[idx];
					ele.realName = labels[idx]; // X축명
	//				ele.colg1 = labels[idx];
					if (isNull(row.SGG_NM)) {
						ele.colg1 = nvl(row.SIDO_NM); // 컬럼묶음그룹1
					} else {
						ele.colg1 = nvl(row.TOU_DIV_NM); // 컬럼묶음그룹1
					} 
					ele.colg2  = nvl(row.BASE_DATE); // 컬럼묶음그룹1
					ele.value1 = nvl(row[key]);
					ele.value2 = Math.round(nvl(row['SPPY_' + key]));
					
					data.push(ele);
				});
			
		});
	
		return data;
	},	
	 dataCnvtBar01 : function(list, srchParam)
	{
	    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다
	    
	    $.each(list, function (index, item){
	    	var upDownColor = [];
	    	var upDownMark = [];
	    	
	    	if(item.LYD0 < 0){
	    		upDownMark[0] = "%<span style='color : blue'>▼</span>"
	    		upDownColor[0] = "blue"
	    	}else if(item.LYD0 == 0){
	    		upDownMark[0] = "%"
	    		upDownColor[0] = "black"	
	    	}else if(item.LYD0 > 0){
	    		upDownMark[0] = "%<span style='color : red'>▲</span>"
	    		upDownColor[0] = "red"	
	    	}
	    	
	    	if(item.LYD1 < 0){
	    		upDownMark[1] = "%<span style='color : blue'>▼</span>"
	    		upDownColor[1] = "blue"
	    	}else if(item.LYD1 == 0){
	    		upDownMark[1] = "%"
	    		upDownColor[1] = "black"	
	    	}else if(item.LYD1 > 0){
	    		upDownMark[1] = "%<span style='color : red'>▲</span>"
	    		upDownColor[1] = "red"	
	    	}
	    	
	    	if(item.LYD2 < 0){
	    		upDownMark[2] = "%<span style='color : blue'>▼</span>"
	    		upDownColor[2] = "blue"
	    	}else if(item.LYD2 == 0){
	    		upDownMark[2] = "%"
	    		upDownColor[2] = "black"	
	    	}else if(item.LYD2 > 0){
	    		upDownMark[2] = "%<span style='color : red'>▲</span>"
	    		upDownColor[2] = "red"	
	    	}   	
	    	
	    	if(item.LYD3 < 0){
	    		upDownMark[3] = "%<span style='color : blue'>▼</span>"
	    		upDownColor[3] = "blue"
	    	}else if(item.LYD3 == 0){
	    		upDownMark[3] = "%"
	    		upDownColor[3] = "black"	
	    	}else if(item.LYD3 > 0){
	    		upDownMark[3] = "%<span style='color : red'>▲</span>"
	    		upDownColor[3] = "red"	
	    	}
	    	
	    	if(item.LYD4 < 0){
	    		upDownMark[4] = "%<span style='color : blue'>▼</span>"
	    		upDownColor[4] = "blue"
	    	}else if(item.LYD4 == 0){
	    		upDownMark[4] = "%"
	    		upDownColor[4] = "black"	
	    	}else if(item.LYD4 > 0){
	    		upDownMark[4] = "%<span style='color : red'>▲</span>"
	    		upDownColor[4] = "red"	
	    	}
	    	if(item.LYD5 < 0){
	    		upDownMark[5] = "%<span style='color : blue'>▼</span>"
	    		upDownColor[5] = "blue"
	    	}else if(item.LYD5 == 0){
	    		upDownMark[5] = "%"
	    		upDownColor[5] = "black"	
	    	}else if(item.LYD5 > 0){
	    		upDownMark[5] = "%<span style='color : red'>▲</span>"
	    		upDownColor[5] = "red"	
	    	}
	    	
	    	if(item.LYD6 < 0){
	    		upDownMark[6] = "%<span style='color : blue'>▼</span>"
	    		upDownColor[6] = "blue"
	    	}else if(item.LYD6 == 0){
	    		upDownMark[6] = "%"
	    		upDownColor[6] = "black"	
	    	}else if(item.LYD6 > 0){
	    		upDownMark[6] = "%<span style='color : red'>▲</span>"
	    		upDownColor[6] = "red"	
	    	}
	    	
	    	if(item.LYD7 < 0){
	    		upDownMark[7] = "%<span style='color : blue'>▼</span>"
	    		upDownColor[7] = "blue"
	    	}else if(item.LYD7 == 0){
	    		upDownMark[7] = "%"
	    		upDownColor[7] = "black"	
	    	}else if(item.LYD7 > 0){
	    		upDownMark[7] = "%<span style='color : red'>▲</span>"
	    		upDownColor[7] = "red"	
	    	} 
	    	
	    	var ele = {};
	        ele.category = item.BASE_YM; //X축
	        ele.value1   = item.D0;  
	        ele.value2   = item.D1;
	        ele.value3   = item.D2;
	        ele.value4   = item.D3;
	        ele.value5   = item.D4;
	        ele.value6   = item.D5;
	        ele.value7   = item.D6;        
	        ele.value8   = item.D7;
	        ele.value9 	 = item.DA;
	        // 지난 방문율 관련 추가.
	        // 20241116 전년동기 데이터 출력
        	if(srchParam.yearOverGlobal != "Y"){
        		ele.prevalue2 	 = item.PRE1;
        		ele.prevalue3 	 = item.PRE2;
        		ele.prevalue4 	 = item.PRE3;
        		ele.prevalue5 	 = item.PRE4;
        		ele.prevalue6 	 = item.PRE5;
        		ele.prevalue7 	 = item.PRE6;
        		ele.prevalue8 	 = item.PRE7;
        		ele.prevalue9 	 = item.PREA;
        		ele.lyvalue1 = item.LYD0==='-'? '-' : Math.abs(item.LYD0)+upDownMark[0] ;
        		ele.lyvalue2 = item.LYD1==='-'? '-' : Math.abs(item.LYD1)+upDownMark[1];
        		ele.lyvalue3 = item.LYD1==='-'? '-' : Math.abs(item.LYD2)+upDownMark[2];
        		ele.lyvalue4 = item.LYD2==='-'? '-' : Math.abs(item.LYD3)+upDownMark[3];
        		ele.lyvalue5 = item.LYD3==='-'? '-' : Math.abs(item.LYD4)+upDownMark[4];
        		ele.lyvalue6 = item.LYD4==='-'? '-' : Math.abs(item.LYD5)+upDownMark[5];
        		ele.lyvalue7 = item.LYD5==='-'? '-' : Math.abs(item.LYD6)+upDownMark[6];
        		ele.lyvalue8 = item.LYD7==='-'? '-' : Math.abs(item.LYD7)+upDownMark[7];        
        		ele.lyvalue9 = item.LYDA==='-'? '-' : Math.abs(item.LYDA);
        	}
	        data.push(ele);
	    	
	        /*var ele = {};
	        ele.category = item.BASE_YM; //X축
	        ele.value1   = item.D0;  
	        ele.value2   = item.D1;
	        ele.value3   = item.D2;
	        ele.value4   = item.D3;
	        ele.value5 	 = item.DA;
	        ele.lyvalue1 = item.LYD0;
	        ele.lyvalue2 = item.LYD1;
	        ele.lyvalue3 = item.LYD2;
	        ele.lyvalue4 = item.LYD3;
	        ele.lyvalue5 = item.LYDA;
	        data.push(ele);*/
	    });
	    return data;
	}
}
const areaDataSet_beta = chartData;





/*
유입도시 유형 분류
유입,유출지역 : 관광자원 유형
, 유입,유출지역: 소비지출 부문
 y 축 : 카테고리 
 x 축 : value
*/
function area_XYChart_type2(chartId, data, etc, doneChkMap )
{
	
	/**
	 * 라인그룹별로값머지
	 * 
	 * @param list
	 * @returns
	 */
    function mergeLineGroupData(list)
    {
        // 선은 1개이기 때문에 나머지 데이터를 합침
        var objtmp = {}; // 임시작업객체

        // 구분값별로 처리 함
        $.each(list, function (index, item)
        {
            if(isNull(objtmp[item.category]))
            {
                objtmp[item.category] = JSON.parse(JSON.stringify(item)); // 첫번째는 item을 넣는다 deepcopy
            }

            var row = objtmp[item.category]; // 종류를 가져온다.
            //row['value'+item.lineGroup]  = nvl(row['value'+item.lineGroup]) * 1 + nvl(item.value) * 1;
            
            if( item.lineGroupCd ){
            	row['valueCode_' + item.lineGroupCd] = nvl(row['valueCode_' + item.lineGroupCd]) * 1 + nvl(item.value) * 1;
            }
            if( item.lineGroup.realName ){
            	row['value_' + item.lineGroup.realName] = nvl(row['value_' + item.lineGroup.realName]) * 1 + nvl(item.value) * 1;
            } else {
				if( item.lineGroup.name ){
					row['value_' + item.lineGroup.name] = nvl(row['value_' + item.lineGroup.name]) * 1 + nvl(item.value) * 1;
				}
			}
        });

        var data = new Array();

        $.each(objtmp, function (index, item)
        {
            data.push(item);
        });
        
        //return data;
        return (etc && etc.sort)? data.sort(  (a, b) => Math.abs(b.value) - Math.abs(a.value)  ) : data;
        
    }	
	
	rmLoading(chartId);
	
    if(isNull(data) || data.length == 0)
    {
        rmLoading(chartId);
    	if (typeof doneChkMap != 'undefined') {
        	doneChkMap.set(chartId, true );
        }
		noDataChartMsg(chartId);
        return;
    } 
    
    
	var el = document.getElementById(chartId);
	if (el != null) {
		el.style.display = "block";
		el.classList.add("loading");
	}
		
	maybeDisposeChart(chartId);

    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    chartReg[chartId].padding(5, 50, 5, 10);
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = false;
    chartReg[chartId].cursor.lineY.disabled = false;
    
    
    //var lineSet = new Map();
    // 테이터 그룹별 구성
    var columnSetItems = new Map();
    var lineSetItems = new Map();
    var valueSetItems = new Map();
    
    $.each(data, function(index, item) { 
		
		if( item.type === 'column'){
        	columnSetItems.set(item.lineGroupCd, item.lineGroup);
        } 
        else if( item.type === 'line'){
        	lineSetItems.set(item.lineGroupCd, item.lineGroup);
        }
        
        if(item.valueGroupCd){
        	valueSetItems.set(item.valueGroupCd, item.valueGroup);
        }
    });
    
    if(etc && etc.sortColumnOpt){
		if( etc.sortColumnOpt['key'] === 'order' ){
			if( etc.sortColumnOpt['sort'] === 'asc' ){
				columnSetItems = new Map( [...columnSetItems.entries()].sort( (a, b) => {  
					return   a[1].order - b[1].order ; 
				}));
			} else if( etc.sortColumnOpt['sort'] === 'desc' ){
				columnSetItems = new Map( [...columnSetItems.entries()].sort( (a, b) => {  
					return   b[1].order - a[1].order ; 
				}));
			} else {
				columnSetItems = new Map( [...columnSetItems.entries()].sort( (a, b) => {  
					return   a[1].order - b[1].order ; 
				}));	
			}
		}	
	}
    
    
	
	var cData = mergeLineGroupData(data);
	
	// 제일 위에 넣고 싶은게 . 마지막  Row
	if( 
	/*	chartId === 'chart_2001'
	|| chartId === 'chart_2002' 
	||*/ 
	chartId === 'chart_2005'||chartId === 'chart_2007' || chartId === 'chart_2008'  ){
		// 카테고리 DEsc
		cData.sort( function(a,b){ 
			 if(a.category > b.category) return -1;
			 if(a.category<b.category) return 1; 
			 return 0; 
		});
	}
	if( 
		chartId === 'chart_15001'|| chartId === 'chart_15002'|| chartId === 'chart_16001'|| chartId === 'chart_16002' ||
		chartId === 'chart_15004'|| chartId === 'chart_15005'|| chartId === 'chart_16004'|| chartId === 'chart_16005'){
		// value ASC
		cData.sort( function(a,b){ 
			 if(a.value < b.value) return -1;
			 if(a.value > b.value) return 1; 
			 return 0; 
		});
	}	
	chartReg[chartId].data = cData;
	
	// Use only absolute numbers
	chartReg[chartId].numberFormatter.numberFormat = "#,##s";

	// Create axes
	var categoryAxis = chartReg[chartId].yAxes.push(new am4charts.CategoryAxis());
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.renderer.minGridDistance = 10;
	categoryAxis.renderer.inversed = false; 
	categoryAxis.tooltip.disabled = true;
	categoryAxis.fontSize = 12;//fontSize>> 
	categoryAxis.dataItems.template.text = "{realName}";
	categoryAxis.renderer.labels.template.disabled = 
		(etc && etc.categoryLableDisabled)? true :false;
	categoryAxis.renderer.cellStartLocation = 0.1;
	categoryAxis.renderer.cellEndLocation = 0.9;
	

	/*var valueAxis = chartReg[chartId].xAxes.push(new am4charts.ValueAxis()); 
	valueAxis.renderer.minGridDistance = 40;
	valueAxis.renderer.ticks.template.length = 5;
	valueAxis.renderer.ticks.template.disabled = false;
	valueAxis.renderer.ticks.template.strokeOpacity = 0.4;
	valueAxis.tooltip.disabled = true; 
	valueAxis.fontSize = 12;//fontSize>>*/  
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
	//valueAxis.strictMinMax = true; 
	
	
	   // 옵션 (ValueAxis)
    var valueAxisList = [];
    valueSetItems.forEach( function( items, mapKey) {
		
		var valueAxis = chartReg[chartId].xAxes.push(new am4charts.ValueAxis());
	    var titleText = items.title?items.title:'';
	    titleText+= items.unit?` (${items.unit})`:'';
	    //valueAxis.title.text = titleText;
	    if (!isNull(items.title)) {
	        valueAxis.title.fontSize = 11;
	    }
	    valueAxis.title.fontSize = 13;
	    valueAxis.fontSize = 13;
	    
		if( items.minValueDisabled ){
			//valueAxis.min = 0;
			if(items.minItemValue){
				valueAxis.min = items.minItemValue;
			}
		} else {
			valueAxis.min = 0;
		}
		//valueAxis.min = 0;
		if( items.maxValue ){
			valueAxis.max = items.maxValue;
			valueAxis.extraMax = 0;
		}else{
			valueAxis.extraMax = 0.1;	
		}
		
		if(items.formatTen){
		    valueAxis.numberFormatter = new am4core.NumberFormatter();
			valueAxis.numberFormatter.numberFormat = '#,##a';
			valueAxis.numberFormatter.bigNumberPrefixes = [
					 {number:1e+0,  suffix:' 천원'}
			//		 {number:1e+3,  suffix:' k'}
			//		,{number:1e+8,  suffix:' 억'}
			//		,{number:1e+12, suffix:' 조'}
			];
		}
		if(items.formatMillion){
		    valueAxis.numberFormatter = new am4core.NumberFormatter();
			valueAxis.numberFormatter.numberFormat = '#,##a';
			valueAxis.numberFormatter.bigNumberPrefixes = [
					 {number:1e+0,  suffix:' 백만원'}
			];
		}
		
		valueAxis.renderer.minWidth = 10;
	    valueAxis.tooltip.disabled = true;
		valueAxis.renderer.opposite = items.opssite? items.opssite : false;  //역표시 여부
		//valueAxis.renderer.grid.template.disabled = true;	
		valueAxis.calculateTotals = items.calculateTotals? items.calculateTotals : false;  //역표시 여부
		
		valueAxis.title.dy = valueAxis.renderer.opposite ? -30 : 30;
		
		valueAxis.valign = "middle";
		valueAxis.align = "center";
		valueAxis.layout = "absolute";
		
		//valueAxis.renderer.maxLabelPositon = 0.99;
		// X축 라벨 겹치지 않게 처리
    	var label = valueAxis.renderer.labels.template;
    	label.wrap = false;
    	label.truncate = false;
    	valueAxis.events.on("sizechanged", function(ev){
	    	var axis = ev.target;
	    	// 사이즈봐서 각도 처리
	    	
	    	// 강제로 각도 처리
	    	axis.renderer.labels.template.rotation = -30;
			axis.renderer.labels.horizontalCenter = "right";
			axis.renderer.labels.verticalCenter = "top";
			//axis.renderer.labels.template.dy = -5;
    	});	 
		
		valueAxisList[mapKey] = valueAxis;
	});    
	
	
	
	
	
	
	
	
	
	
	
	
	let colorList = injeColor.slice();
	let _index = 0;
	columnSetItems.forEach( function(items, mapKey) {
		// Create series
		var columnSeries = chartReg[chartId].series.push(new am4charts.ColumnSeries());  
		
		columnSeries.columns.template.height = am4core.percent(70); //두께
		columnSeries.columns.template.width = items.columnSize? am4core.percent(items.columnSize ): am4core.percent(100);
		//columnSeries.columns.template.tooltipText = "{name} : {" + (items.valueField ? items.valueField :"valueCode_" + mapKey)+"} " +items.unit  ;
		columnSeries.columns.template.hoverOnFocus = false;
		
		
		columnSeries.name = items.name;
		columnSeries.dataFields.valueX =  items.valueField ? items.valueField :"valueCode_" + mapKey;
		columnSeries.dataFields.categoryY = "category";
		columnSeries.xAxis  =  valueAxisList[items.valueGroupCd];
		
		columnSeries.pIndex = mapKey;
		
		var sColor = "";
    	if( etc &&  etc.colorListOpt  && ( etc.colorListOpt['type'] && etc.colorListOpt['customColorList'] ) ) {
			if( etc.colorListOpt['type'] === 'name' ){
				sColor = etc.colorListOpt['customColorList'][items.name] ;
			}else if( etc.colorListOpt['type'] === 'list' ){
				if(_index === 0){
					//console.log(chartId, etc.colorListOpt['customColorList']);
					colorList = etc.colorListOpt['customColorList'];
					//console.log(chartId, colorList);
				} 
				sColor = colorList[_index];
				_index++;
			} else {
				sColor = items.columnColor? items.columnColor : colorList.shift();
			}
			
		} else {
    		sColor = items.columnColor? items.columnColor : colorList.shift();
    	}
		columnSeries.stacked = items.stacked? items.stacked: false ;
		
		//columnSeries.stroke = sColor;
    	//columnSeries.fill = sColor;
    	
    	let columnTemplate = columnSeries.columns.template;
    	
    	let baseColor = am4core.color( '#47b5d1' );
    	
    	columnSeries.heatRules.push({
	        property: "stroke",
	        target: columnTemplate,
	        min: baseColor.brighten(0.8), //Brighter for lower values
	        max: baseColor.brighten(-0.5), //Darker for higher values
	        dataField : 'valueX',
	        minValue: 0, 
	        maxValue : 100,
	        //logarithmic: true
	 	});
    	
    	columnSeries.heatRules.push({
	        property: "fill",
	        target: columnTemplate,
	        min: baseColor.brighten(0.8),  //Brighter for lower values
	        max: baseColor.brighten(-0.5), //Darker for higher values
	        dataField : 'valueX',
	        minValue: 0, 
	        maxValue : 100,
	        //logarithmic: true
	 	});
    	
    	
    	
    	columnSeries.clustered = false; 
		columnSeries.strokeWidth = 3;
		
		columnSeries.legendSettings.labelText = items.name;
		
		columnSeries.tooltip.getFillFromObject = false;
		//columnSeries.tooltip.background.fill = sColor;
		columnSeries.tooltip.background.fill = am4core.color('#fff');
		columnSeries.tooltip.background.fillOpacity = 0.6;
		columnSeries.tooltip.label.fill = items.toolTipLabelColor? items.toolTipLabelColor : '#000';
		columnSeries.tooltip.pointerOrientation = items.pointerOrientation?items.pointerOrientation:"right";
		columnSeries.tooltip.rotation = items.rotation?items.rotation:0;
		columnSeries.columns.template.tooltipText = "{name} : {" + (items.valueField ? items.valueField :"valueCode_" + mapKey)+"} " +items.unit + "[/]"; ;
		
		
		
		var labelTemplate = columnSeries.columns.template.createChild( am4core.Label );
		if( chartId === 'chart_1005' 
			|| chartId === 'chart_2005' 
		){
			labelTemplate.text = "{valueX.value} " +items.unit;
		}
		else {
			if(etc && etc.valueTextMultiline){
				labelTemplate.text = "{name}\n{valueX.value} " +items.unit;
			}
			else{ 
				labelTemplate.text = "{name}: {valueX.value} " +items.unit; 
			}
		}
		
		labelTemplate.padding(0, 5, 0, 5);
		labelTemplate.fontSize = 14;
		labelTemplate.fontWeight = "bold";
		labelTemplate.valign = 'middle';
		labelTemplate.dx = 10;
		labelTemplate.strokeWidth = 0;
		//labelTemplate.fill = am4core.color('#666666');
		labelTemplate.interactionsEnabled = false;
		labelTemplate.nonScaling = true;
		
		
		labelTemplate.background = new am4core.RoundedRectangle();
		labelTemplate.background.cornerRadius(5, 5, 5, 5);
		
		labelTemplate.background.width = am4core.percent(100);
		labelTemplate.background.fill = am4core.color('#fff');
		
		
		
		
		
		
		columnSeries.events.on("ready", function(ev){
			ev.target.tooltip.zIndex = Infinity;
    	});
		if(  etc.toolTipSummary ){  
			
			columnSeries.tooltip.pointerOrientation = "vertical";
			columnSeries.tooltip.background.fill = "#fff";
			columnSeries.tooltip.background.fillOpacity = 0.9;
		
			//columnSeries.columns.template.showTooltipOn = "always";
			columnSeries.adapter.add("tooltipHTML", function(tooltipHTML, target){
				
				var text = "";
				
				text += "<span>"; 
				text += "<p style='font-size: 15px;'>"+ "구분 : {name}" + "</p>";
				text += "<hr/>";
				text += "<p style='font-size: 15px;'>"+target.name+": {"+ target.dataFields.valueX+"} " + items.unit  + "</p>";
				text += "<hr/>";
				text += "</span>";
				
				var totalLength = chartReg[chartId].series.length ;
				text += "<table style='width: 200px;font-size: 15px;'>";
				text += "<tbody>";
				
				
				chartReg[chartId].series.each(function(item, inx){
					//if(item.className !== 'ColumnSeries') return;
					//console.log(inx, item.dataFields )
					//console.log(target._tooltipDataItem._dataContext['value'+target.pIndex] )
					

					text += "<tr >" ;
					
					if( target.dataFields.valueX == item.dataFields.valueX ){
						// 컬럼 시리즈 중 데이터가 존재하지 않을 경우 툴팁 노출을 시키지 않기 위한 조건 처리 ( item.pIndex 는 컬럼의 PK 로 지정해 놓은 데이터: 한글일 경우 못 읽어 들임 )
						if(item.pIndex && item.tooltipDataItem.dataContext 
							&& typeof item.tooltipDataItem.dataContext['valueCode_'+item.pIndex] !== 'undefined' ) {
							 text += "<td class='chart_tooltipHtml_highlight'>"+ item.name + "</td>";
							 text += "<td class='chart_tooltipHtml_highlight'>{"+ item.dataFields.valueX + "} " + items.unit +"  </td>";
						}	
					}else {
						// 컬럼 시리즈 중 데이터가 존재하지 않을 경우 툴팁 노출을 시키지 않기 위한 조건 처리  ( item.pIndex 는 컬럼의 PK 로 지정해 놓은 데이터: 한글일 경우 못 읽어 들임 )
						if( item.pIndex &&  item.tooltipDataItem.dataContext 
							&& typeof item.tooltipDataItem.dataContext['valueCode_'+item.pIndex] !== 'undefined' ) {
							text += "<td class='chart_tooltipHtml'>"+ item.name + "</td>";
							text += "<td class='chart_tooltipHtml'>{"+ item.dataFields.valueX + "} "+ items.unit +"</td>";
						}
					}
					
					
					text += "</tr >" ;
				});
				
				text += "</tbody>";
				text += "</table>";
				
				return text;
			});
		
		} 
		
	});
	
    
    // Add Cursor
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    

    // Add legend
	chartReg[chartId].legend = new am4charts.Legend();
	chartReg[chartId].legend.fontSize = 12;
	chartReg[chartId].legend.position = "top";
	chartReg[chartId].legend.paddingBottom = 5;
	
	if( etc &&  etc.legend  ) {
		chartReg[chartId].legend.disabled = etc.legend['disabled']?true:false;
	} else {
		chartReg[chartId].legend.disabled = true;	
	}
	
    
    var markerTemplate = chartReg[chartId].legend.markers.template;//legend 사이즈
    markerTemplate.width = 9;
    markerTemplate.height = 9;		
    
   	chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
		if (typeof doneChkMap != 'undefined') {
			doneChkMap.set(chartId, true );
		}
		
		chartReg[chartId].zoomOutButton.dispatchImmediately('hit');
	});
	
	if(  etc && etc.toolTipSummary ){   
		chartReg[chartId].cursor.maxTooltipDistance = -1;
	}
   
   
    return chartReg[chartId];
} 