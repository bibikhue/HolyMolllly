//다시 그려줘야될 때 다시
var srchParam = null;

var chart_01 = null; // 방문자탭 > 외국인 방문자수 라인차트 
var chart_02 = null; // 방문자탭 > 국가별 외국인 방문 현황 히트맵 
var chart_03 = null; // 관광소비 > 전국대비 외국인 관광소비 추이 라인차트 
var chart_04 = null; // 관광소비 > 외국인 업종별 추이 
var chart_05 = null; // 관광소비 > 외국인 관광소비 유형 
var chart_06 = null; // 관광소비 > 외국인 관광소비 비율
var chart_07 = null; // 숙박리뷰 분석 > 감성 분석 추이
var chart_08 = null; // 숙박리뷰 분석 > 숙박유형별 감성 분석 > 감성 분석(비율)
var chart_09 = null; // 숙박리뷰 분석 > 숙박유형별 감성 분석 > 긍정 주요 키워드
var chart_11 = null; // 관광소비 > 외국인 업종별 관광소비 추이
var chart_12 = null; // 관광소비 > 외국인 관광소비 유형
var chart_13 = null; // K
var chart_14 = null; // K
var chart_15 = null; // K
var chart_16 = null; // K


var chart_4101, chart_4102, chart_4103 = null;

// 전체 외국인 방문자수 및 증감률 + 전체 외국인 관광소비액 및 증감율
var dataCnvtBar_1 = function(list){
    var data = new Array();
    
    $.each(list, function (index, item){
        var ele = {};
        ele.category  		= index; //X축
        ele.realName  		= item.BASE_YM; //X축명
        ele.value1    		= Math.round(item.TOU_NUM); //1번Y값
        ele.value2    		= Math.round(item.PREV_TOU_NUM); //2번Y값
        ele.value3    		= item.TOU_RATE; //3번Y값
        data.push(ele);
    });
    return data;
}

// 관광객 방문자수 및 증감률  + 관광객 관광소비액 및 증감률
var dataCnvtBar_2 = function(list){
	var data = new Array();
	
	$.each(list, function (index, item){
		var ele = {};
		ele.category  		= index; //X축
		ele.realName  		= item.BASE_YM; //X축명
		ele.value1    		= item.COPR_TOU_NUM_RATE; //1번Y값
		ele.value2    		= item.COPR_PREV_TOU_NUM_RATE; //2번Y값
		data.push(ele);
	});
	return data;
}

//외국인 관광객 방문비율  + 소비비율
var dataCnvtHit_1_2 = function(list){
	var data = {};
	var distinctDatas;
	
	distinctDatas =  distinctObj(list, "DPTR_REGN_NM");
	
	$.each(distinctDatas, function (i, item) {
		data[item] = {};
		$.each(list, function (j, item2) {
			if(item == item2.DPTR_REGN_NM){
				data[item][item2.DPTR_REGN_DTL_NM] = item2.DTL_TOU_NUM+','+ item2.DTL_TOU_NUM_SQRT + ','+ item2.TOU_NUM_RATE + ','+ item2.DTL_TOU_NUM_RATE;
				data[item]['count'] = item2.TOU_NUM;
				data[item]['sqrt']  = item2.TOU_NUM_SQRT;
				data[item]['rate']  = item2.TOU_NUM_RATE;
				data[item]['rate2'] = item2.DTL_TOU_NUM_RATE;
			}
		});
	});
    return data;
}

// 외국인 관광객 업종별 관광소비 추이
var dataCnvtLine = function(list)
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
}


//외국인 관광객 관광소비 유형
var dataCnvt_02_4 = function(list)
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
}

// 숙박리뷰 분석 > 감성 분석 추이
var dataCnvtLine_3_1 = function(list){
	var data = new Array();
		 
	$.each(list, function(index, item) {
		let ele = {}; 
		ele.category   = nvl(item.BASE_YM); //X축
		ele.realName   = nvl(item.BASE_YM); //X축명
		ele.value      = item.TOU_RATE; //Y값
		ele.lineGroup  = nvl(item.KWRD_DIV_NM);
		ele.valueGroup  = nvl(item.KWRD_DIV_NM);
		// ele.value      = item.TOU_NUM; //Y값
		// ele.valueGroup = nvl(item.IFLOW_NAT_NM); //컬럼묶음그룹1
		data.push(ele);
	});

	return data;
}

// 숙박리뷰 분석 > 숙박유형별 감성 분석 > 감성 분석(비율)
var dataCnvtPie_3_2 = function (list){
    var data = new Array(); 
    $.each(list, function (index, item){
        var ele = {};
        ele.category = item.KWRD_DIV_NM; //X축
        ele.realName = item.KWRD_DIV_NM; //X축명
        // ele.value   = item.TOU_NUM;    //1번Y값
        ele.value   = item.TOU_NUM_PER;    //1번Y값
        ele.rate  = ''; 
        data.push(ele);
    });

    return data;
}

// 숙박리뷰 분석 > 숙박유형별 감성 분석 > 긍정 + 부정 주요 키워드
function dataCnvtWordCloud(list){
	var data = new Array();
	
	$.each(list, function (index, item){
		var ele = {}; 
		ele.word  = item.KWRD_NM;
		// ele.value = item.TOU_NUM;
		ele.value = item.TOU_RATE;
		data.push(ele);
	});
	
	return data;
}


// 전체 외국인 방문자수 및 증감율 
var callBackChart_01_1 = function(data, param, chartId){
	var legendArray;
	legendArray = ["전년동기","조회기간","전년대비 증감률"]
	
	chart_01 = natLineBarSeries_1(chartId, dataCnvtBar_1(data.list), false, ["","증감률(%)"], legendArray, param, "명");
}

// 관광객 방문비율 + 관광객 소비비율
var callBackChart_01_2 = function(data, param, chartId){
	var legendArray;
	legendArray = ["전년동기","조회기간"]
	
	chart_02 = natLineBarSeries_2(chartId, dataCnvtBar_2(data.list), false, ["비율(%)"], legendArray, param, "%");
}

// 외국인 관광객 방문비율
var callBackChart_01_3 = function(data, param, chartId){
	chart_03 =  nat_treemap_percent_chart(chartId, dataCnvtHit_1_2(data.list),'%',"관광객 방문비율");
}


// 전체 외국인 관광소비액 및 증감율 
var callBackChart_02_1 = function(data, param, chartId){
	var legendArray;
	legendArray = ["전년동기","조회기간","전년대비 증감률"]
	
	chart_04 = natLineBarSeries_1(chartId, dataCnvtBar_1(data.list), false, ["","증감률(%)"], legendArray, param, "원");
}

// 외국인 관광객  소비비율
var callBackChart_02_3 = function(data, param, chartId){
	 chart_06 =  nat_treemap_percent_chart(chartId, dataCnvtHit_1_2(data.list),'%',"관광객 소비비율");
}

// 외국인 관광객 업종별 관광소비 추이
var callBackChart_02_4 = function(data, param, chartId){
	chart_11 = nat_lineSeries(chartId, dataCnvtLine(data.list, param), '비율(%)', "", "%");
}

// 외국인 관광객 관광소비 유형
var callBackChart_02_5 = function(data, param, chartId){
	
	function dataCnvtPieItem(list)
	{
	    var data = new Array(); 
	    
	    $.each(list, function (index, item) 
	    {
	        var ele = {};
	        ele.category = item.DPTR_REGN_NM; //X축
	        ele.realName = item.DPTR_REGN_NM; //X축명
	        ele.value1   = item.TOU_NUM_RATE;    //1번Y값
	        ele.value2   = item.TOU_NUM_RATE;    //1번Y값
	        ele.value3   = item.TOU_NUM_RATE;    //1번Y값
	        ele.value4   = item.TOU_NUM_RATE;    //1번Y값
	        ele.value5   = item.TOU_NUM_RATE;    //1번Y값
	        ele.value6   = item.TOU_NUM_RATE;    //1번Y값
	        ele.value7   = item.TOU_NUM_RATE;    //1번Y값
	        data.push(ele);
	    });
	
	    return data;
	}
	 
	 
	 chart_12 = nat_SimilPieChart(chartId, dataCnvtPieItem(data.list), '');
}

// 숙박리뷰 분석 > 감성 분석 추이
var callBackChart_03_1 = function(data, param, chartId){
	// chart_07 = natLineSeriesPivotResort(chartId, dataCnvtLine_3_1(data.list), '', '개');
	chart_07 = natLineSeriesPivotResort(chartId, dataCnvtLine_3_1(data.list), '', '%');
}

// 숙박리뷰 분석 > 숙박유형별 감성 분석 > 감성 분석(비율)
var callBackChart_03_2 = function(data, param,chartId){
	chart_08 =  nat_pie_chart(chartId, dataCnvtPie_3_2(data.list));
}

// 숙박리뷰 분석 > 숙박유형별 감성 분석 > 긍정 + 부정 주요 키워드
var callBackChart_03_3 = function(data, param,chartId){
	
	var colors = "";
    if(chartId == "chart_09"){
    	colors = "#0086D2"
    } else {
    	colors = "#EB003B"
    }
    
	chart_09 = wordCloud(chartId, dataCnvtWordCloud(data.list, param), "",colors);
}


//////////// 간편 결제 데이터 영역  ////

// 관광소비 > 업종별 관광소비 추이 라인차트
var dataCnvtLine_02_00 = function(list){
    var data = new Array(); //reference가 공유되기 때문에 복제를 해준다

    $.each(list, function (index, item){
        var ele = {};
        ele.category   = nvl(item.BASE_YM); //X축
        ele.realName   = nvl(item.BASE_YM); //X축명
        ele.value      = item.TOU_NUM;      //Y값
        ele.lineGroup  = nvl(item.DPTR_REGN_NM);          //라인그룹 - 즉라인갯수를 결정함
        ele.valueGroup = nvl(item.BASE_YM);
        data.push(ele);
    });
    
    return data;
}

function dataCnvtPieItem_02_00(list)
	{
	    var data = new Array(); 
	    
	    $.each(list, function (index, item) 
	    {
	        var ele = {};
	        ele.category = item.DPTR_REGN_NM; //X축
	        ele.realName = item.DPTR_REGN_NM; //X축명
	        ele.value1   = item.TOU_NUM_RATE;    //1번Y값
	        data.push(ele);
	    });
	
	    return data;
	}

// 관광소비(간편결제) > 간편결제 업종별 관광소비 추이
var callBackChart_02_01 = function(data, param, chartId){
	// To chart_common.js
	chart_4101 = lineSeriesPivotRegion008_002(chartId, dataCnvtLine_02_00(data.list, param), '금액(천원)', "", "천원");
}

// 관광소비(간편결제) > 간편결제 관광소비 유형
var callBackChart_02_02 = function(data, param, chartId){
	
	 chart_4102 = nat_SimilPieChart(chartId, dataCnvtPieItem_02_00(data.list), '');
}

// 관광소비(간편결제) > 간편결제 지역별 소비비율
var callBackChart_02_03 = function(data, param, chartId){
	
	 chart_4103 = nat_SimilPieChart(chartId, dataCnvtPieItem_02_00(data.list), '');
}
//////////// 간편 결제 데이터 영역  end////


function nat_lineSeries(chartId, data, axixName , titleName, unitName, doneChkMap) {
	rmLoading(chartId);
	 
    // 데이터의 크기가 없으면 그리지 않는다
    if (isNull(data) || data.length == 0) {
    	noDataChartMsg(chartId);
		if (typeof doneChkMap != 'undefined') {
			doneChkMap.set(chartId, true );
		}
// noDataChartMsg(chartId);
        return;
    } 
    data = mergeRows(data, [ 'lineGroup', 'category', 'valueGroup' ]); // 카테고리로
	// min max																	// 값을 합침
    var maxValue;
    var axsValue = 0;
    var stdValue = '1';

    if(chartId=='chart_11'){
		 maxValue = 100;
	}else {
    	// 테이터 그룹별 구성
	    $.each(data, function (index, item)
	    {
	    	if (item.value >= maxValue) {
	    		maxValue = item.value;
	    	}     	
    });	    
    var length = Math.ceil(maxValue).toString().length;

    for (var i = 1; i < length; i++) { 
    	stdValue = stdValue +'0';
    }

     maxValue = Math.ceil(maxValue / parseInt(stdValue))*stdValue;     
    }
    
	//am4core.createDeferred( function(){
		var el = document.getElementById(chartId);
		if (el != null) {
			el.style.display = "block";
			el.classList.add("loading");
		}
		
		maybeDisposeChart(chartId);
		chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	//	return chartReg[chartId];
	//}).then(function(chart){});
	//chartReg[chartId].dispatchImmediately('ready');
	
	chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
		if (typeof doneChkMap != 'undefined') {
			doneChkMap.set(chartId, true );
		}
		chartReg[chartId].zoomOutButton.dispatchImmediately('hit');
	});
	
    //chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
 
    // 공통역역
  //am4core.useTheme(am4themes_animated);
  if(!isNull(titleName)){
	  var title = chartReg[chartId].titles.create();
	  title.text = "[bold font-size: 8]" + titleName;
	  title.textAlign = "middle";
  }

    var list = new Array();
    var templist = new Array();

    // 현재선택된 년도의 rows
    $.each(data, function(index, item) {
            list.push(item);
    });
    var cData = mergeLineGroupData(list);

    chartReg[chartId].data = cData;
 
    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 20;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target) {
        return categoryAxis.tooltipDataItem.dataContext.realName;
    }) // 이벤트추가
    categoryAxis.fontSize = 12;

    var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis.tooltip.disabled = true;
    valueAxis.numberFormatter = new am4core.NumberFormatter();
	 valueAxis.numberFormatter.numberFormat = '#,###';
/*	 valueAxis.numberFormatter.bigNumberPrefixes = [
		 {number:1e+3,  suffix:' k'}
//		,{number:1e+8,  suffix:' 억'}
//		,{number:1e+12, suffix:' 조'}
	];*/
	valueAxis.fontSize = 13;
    valueAxis.tooltip.disabled = true;
    //valueAxis.min = 1;
    valueAxis.max = maxValue;    
    valueAxis.title.text = axixName;
    
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
// chartReg[chartId].cursor.maxTooltipDistance = -1;
	var lineSet = new Set([]);
    if(chartId=='chart_11'){
		lineSet = new Set(["쇼핑업","숙박업","식음료업","여가서비스업","여행업","운송업","의료웰니스업"]);
	}else{
	    // 테이터 그룹별 구성
	    $.each(data, function(index, item) { 
	        lineSet.add(item.lineGroup);
	    });
    }
    let color1 = injeColor.slice();
    let color2 = injeColor.slice();
    let color3 = injeColor.slice();
    
    var iloop = 0;
    lineSet.forEach(function(index, item) {
    	iloop++;
        var series = chartReg[chartId].series.push(new am4charts.LineSeries());
        series.dataFields.categoryX = "category";
        series.dataFields.valueY = "value" + item;
   
        var sColor = color3.shift();
        series.yAxis = valueAxis;
        series.tooltipText = item+": {valueY.value}" + " "+unitName;
        series.tooltip.label.fill = am4core.color("#000000");
        series.stroke = sColor
        series.strokeWidth = 1.5;
        series.name = item;

        /*var bullet = series.bullets.push(new am4charts.CircleBullet());
        bullet.circle.radius = 2;
        bullet.circle.strokeWidth = 1;
        bullet.circle.fill = color1.shift();*/
       
        series.tooltip.getFillFromObject = false;
        series.tooltip.background.fill = sColor;
        
        var bullet = series.bullets.push(new am4charts.Bullet());
        bullet.tooltipText = "{valueY.value}[/]";
        bullet.hoverOnFocus = true;
        
        var image = bullet.createChild(am4core.Image);
        image.href = "/images/portal/icon/bullet"+iloop+".svg"
        image.width = 10;
        image.height = 10;
        
        image.horizontalCenter = "middle";
        image.verticalCenter = "middle";
        image.filters.push(new am4core.DropShadowFilter());
    });

     // legend
	    chartReg[chartId].legend = new am4charts.Legend();
	    chartReg[chartId].legend.position = "bottom";
	    chartReg[chartId].legend.marginBottom = 0; 
	    chartReg[chartId].legend.fontSize = 14;
	    chartReg[chartId].legend.maxHeight = 100;
	    chartReg[chartId].legend.scrollable = true;

    /**
	 * 라인그룹별로값머지
	 * 
	 * @param list
	 * @returns
	 */
    function mergeLineGroupData(list) {
        // 선은 1개이기 때문에 나머지 데이터를 합침
        var objtmp = {}; // 임시작업객체

        // 구분값별로 처리 함
        $.each(list, function(index, item) {
            if (isNull(objtmp[item.category])) {
                objtmp[item.category] = JSON.parse(JSON.stringify(item)); // 첫번째는item을넣는다deepcopy
            }

            var row = objtmp[item.category]; // 종류를 가져온다.

            row['value' + item.lineGroup] = nvl(row['value' + item.lineGroup]) * 1 + nvl(item.value) * 1;
        });

        var data = new Array();

        $.each(objtmp, function(index, item) {
            data.push(item);
        });

        return data;
    }

    var label = categoryAxis.renderer.labels.template;
    label.wrap = true;
    categoryAxis.events.on("sizechanged", function(ev){
    	
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
//    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
//    	if (cellWidth < axis.renderer.labels.template.maxWidth){
//    		axis.renderer.labels.template.rotation = -30;
//    		axis.renderer.labels.horizontalCenter = "right";
//    		axis.renderer.labels.verticalCenter = "middle";
//    	}
//    	else {
//    		axis.renderer.labels.template.rotation = 0;
//    		axis.renderer.labels.horizontalCenter = "middle";
//    		axis.renderer.labels.verticalCenter = "top";    		
//    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });    
    

    
    return chartReg[chartId];
}

// 파이 차트
function nat_SimilPieChart(chartId, list, titleName, doneChkMap){   
	rmLoading(chartId);
		
	
	var el = document.getElementById(chartId);
	if (el != null) {
		el.style.display = "block";
		el.classList.add("loading");
	}
	// 데이터의 크기가 없으면 그리지 않는다
	if(isNull(list) || list.length == 0)
	{
	    rmLoading(chartId);
		if (typeof doneChkMap != 'undefined') {
			doneChkMap.set(chartId, true );
		}
		noDataChartMsg(chartId);
		return;
	}
	
	maybeDisposeChart(chartId);
	chartReg[chartId] = am4core.create(chartId, am4charts.PieChart);
	
	
	//chartReg[chartId] = am4core.create(chartId, am4charts.PieChart);
	// let	chartColorsDounut = ['#f8605f','#e4d229','#65ccb8','#53b9a0','#477cd1','#494c9e','#865cb8'];
	// let	chartColorsDounut = ['#ffa16f', '#ffd482', '#41c1de', '#d3eaa2', '#dbc4ff', '#00d9c6', '#ddfa49'];
	let chartColorsDounut = ['#b02a37', '#01559c', '#41c1de', '#d3eaa2', '#dbc4ff', '#00d9c6', '#ddfa49', '#abe0ee', '#fff252', '#e79cff', '#ffa513', '#ffccbc', '#ffb3ff', '#00ffdb', '#ff8585', '#ffc480', '#ffec91', '#4f97e7', '#9afdbe', '#00d96e', '#ff87a8', '#00dbff', '#78ff69', '#ffcf5c', '#dbff99', '#ff9bdf', '#ffaf92', '#6de4ab', '#00efff', '#a287ff'];
	var chartData = mergeRows(filterPieData(list), ['category'], false);
	$.each(chartData, function(i, item){
		item.color = am4core.color(chartColorsDounut[i]);
	});
	
	/*if(!isNull(titleName)){
		var title = chartReg[chartId].titles.create();
		title.text = "[bold font-size: 16]" + titleName;
		title.textAlign = "middle";
	}*/
		
	chartReg[chartId].data = chartData;
	var series = chartReg[chartId].series.push(new am4charts.PieSeries());
	series.dataFields.value    = "value1";
	series.dataFields.category = "category";
	series.slices.template.propertyFields.fill = "color";
	series.labels.template.disabled = true;
	series.ticks.template.disabled = true;
//	series.slices.template.tooltipText = '{category} : {value1}%({value2}%)';
	series.slices.template.tooltipHTML = //"<span>{realName}<span> </br>" +
			"<span>{category} : {value1} % </span>";
	series.slices.template.hoverOnFocus = true;
	series.hiddenState.properties.opacity    = 1;
	series.hiddenState.properties.endAngle   = -90;
	series.hiddenState.properties.startAngle = -90;
	   
	
	chartReg[chartId].legend = new am4charts.Legend(); 
	chartReg[chartId].legend.maxHeight = 200; 
// 	chartReg[chartId].legend.scrollable = true;
	chartReg[chartId].legend.fontSize = 13;
	chartReg[chartId].legend.valueLabels.template.disabled = true;
//	chartReg[chartId].legend.position = "right";  
//	chartReg[chartId].legend.horizontalCenter = "middle";
//	chartReg[chartId].legend.verticalCenter   = "middle";
	
	let marker = chartReg[chartId].legend.markers.template
	marker.width = 15;
	marker.height = 15;
	
    chartReg[chartId].events.on("appeared", function(ev){
	    rmLoading(chartId);
    	if (typeof doneChkMap != 'undefined') {
        	doneChkMap.set(chartId, true );
        }
    });
    
    return chartReg[chartId];
}
