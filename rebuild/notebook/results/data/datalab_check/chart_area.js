am4core.addLicense("CH243833157");
/**
 * 레이더차트
 * @param chartId
 * @param list
 * @returns
 */

var unit = {"won" : "원", "person" : "명"}

function area_radar_chart(chartId, list, titleName, name, fillYn)
{
	rmLoading(chartId);
	var chart = am4core.create(chartId, am4charts.RadarChart);
	chart.data = list;
	
//	chart.padding(10, 10, 10, 10);
	
	//차트제목
//    if(!isNull(titleName))
//    {
	
	   var scleCd = "";
/*	
	   if(list.length > 0){
		   scleCd = list[0].touScleGrdCd;
		   var title = chart.titles.create();
	       title.text = "[bold font-size: 20]규모 : "+scleCd;
	       title.textAlign = "middle";
	       title.align = "left";   
	   }
*/	   
//    }
    
	var categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.dataFields.category = "category";
//	categoryAxis.renderer.minGridDistance = 60;
	categoryAxis.fontSize = 12;//fontSize>>
	categoryAxis.tooltip.disabled = true;
//	categoryAxis.renderer.labels.template.bent = true;
	
	var label = categoryAxis.renderer.labels.template;
	label.wrap = true;
	label.truncate = true;
	
	var valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
	valueAxis.renderer.gridType = "polygons";
	valueAxis.min = 0;
	valueAxis.max = 1;
	valueAxis.renderer.labels.template.disabled = true;
	valueAxis.tooltip.disabled = true;
	
	var series = chart.series.push(new am4charts.RadarSeries());
	series.name = name;
	series.strokeWidth = 4;
	series.dataFields.categoryX = "category";
	series.dataFields.valueY = "value";
//	series.tooltipText = "{valueY.value}"
	
//	if(fillYn){
//		series.fillOpacity = 0.5;
//	}else{
//		series.fillOpacity = 0;
//	}
	
	chart.cursor = new am4charts.RadarCursor();
	chart.cursor.xAxis = categoryAxis;
	chart.cursor.fullWidthLineX = true;
	chart.cursor.lineX.strokeWidth = 0;
	chart.cursor.lineX.fill = am4core.color("#8F3985");
	chart.cursor.lineX.fillOpacity = 0.1;
	chart.cursor.lineY.disabled = true;
    chart.cursor.lineX.disabled = true;
    //draggable resizing disabled
    chart.cursor.behavior = 'none';
    return chart;
} 

function area_radar_chart2(chartId, list, name, fillYn)
{
	rmLoading(chartId);
	
	//am4core.useTheme(am4themes_animated);
	
	//am4core.createDeferred( function(){
		var el = document.getElementById(chartId);
		if (el != null) {
			el.style.display = "block";
			el.classList.add("loading");
		}
	    // 데이터의 크기가 없으면 그리지 않는다
	    if(isNull(list) || list.length == 0)
	    {
	    	rmLoading(chartId);
	        noDataChartMsg(chartId);
	        return;
	    }
		
		maybeDisposeChart(chartId);
		chartReg[chartId] = am4core.create(chartId, am4charts.RadarChart);
	//	return chartReg[chartId];
	//}).then(function(chart){});
	//chartReg[chartId].dispatchImmediately('ready');
	
//	var indicator;
//	indicator = showIndicator(chartReg[chartId], indicator);
	
	chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
		//chartReg[chartId].indicator.hide(0);
		chartReg[chartId].zoomOutButton.dispatchImmediately('hit');
	});
	
	chartReg[chartId].events.on("ready", function(ev){
	});
    
	//var chart = am4core.create(chartId, am4charts.RadarChart);
	//chart.data = list;
	chartReg[chartId].data = list;
 
    
	var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.dataFields.category = "category";
//	categoryAxis.renderer.minGridDistance = 60;
	categoryAxis.fontSize = 12;//fontSize>>
	categoryAxis.tooltip.disabled = true;
//	categoryAxis.renderer.labels.template.bent = true;
	
	var label = categoryAxis.renderer.labels.template;
	label.wrap = true;
	label.truncate = true;
	
	var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
	valueAxis.renderer.gridType = "polygons";
	valueAxis.min = 0;
	valueAxis.max = 255;
	valueAxis.renderer.labels.template.disabled = true;
	valueAxis.tooltip.disabled = true;
	
	var series = chartReg[chartId].series.push(new am4charts.RadarSeries());
	series.name = name[0];
	series.strokeWidth = 4;
	series.dataFields.categoryX = "category";
	series.dataFields.valueY = "value1"; 
	series.fillOpacity = 0.5
	
	var series2 = chartReg[chartId].series.push(new am4charts.RadarSeries());
	series2.name = name[1];
	series2.strokeWidth = 4;
	series2.dataFields.categoryX = "category";
	series2.dataFields.valueY = "value2"; 
	series2.fillOpacity = 0.5
//	series.tooltipText = "{valueY.value}"
	
//	if(fillYn){
//		series.fillOpacity = 0.5;
//	}else{
//		series.fillOpacity = 0;
//	}
	
	chartReg[chartId].cursor = new am4charts.RadarCursor();
	chartReg[chartId].cursor.xAxis = categoryAxis;
	chartReg[chartId].cursor.fullWidthLineX = true;
	chartReg[chartId].cursor.lineX.strokeWidth = 0;
	chartReg[chartId].cursor.lineX.fill = am4core.color("#8F3985");
	chartReg[chartId].cursor.lineX.fillOpacity = 0.1;
	chartReg[chartId].cursor.lineY.disabled = true;
	chartReg[chartId].cursor.lineX.disabled = true;
    //draggable resizing disabled
	chartReg[chartId].cursor.behavior = 'none';
    
	chartReg[chartId].legend = new am4charts.Legend();
	chartReg[chartId].legend.fontSize = 13;
	chartReg[chartId].legend.position = "right";
	chartReg[chartId].legend.marginLeft = 20;
	chartReg[chartId].legend.contentAlign = 'center';
    return chartReg[chartId];
}


function area_radar_chart3(chartId, list,  name, fillYn)
{
	rmLoading(chartId);
	var chart = am4core.create(chartId, am4charts.RadarChart);
	chart.data = list; 
	
	var categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.dataFields.category = "category";
//	categoryAxis.renderer.minGridDistance = 60;
	categoryAxis.fontSize = 12;//fontSize>>
	categoryAxis.tooltip.disabled = true;
//	categoryAxis.renderer.labels.template.bent = true;
	
	var label = categoryAxis.renderer.labels.template;
	label.wrap = true;
	label.truncate = true;
	
	var valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
	valueAxis.renderer.gridType = "polygons";
	//valueAxis.min = -10;
	//valueAxis.max = 100;
	valueAxis.renderer.labels.template.disabled = true;
	valueAxis.tooltip.disabled = true;
	
	var series = chart.series.push(new am4charts.RadarSeries());
	series.name =  name[0];
	series.strokeWidth = 0;
	series.dataFields.categoryX = "category";
	series.dataFields.valueY = "value1";
	series.fillOpacity = 0.5; 
	
	var series2 = chart.series.push(new am4charts.RadarSeries());
	series2.name = name[1];
	series2.strokeWidth = 0;
	series2.dataFields.categoryX = "category";
	series2.dataFields.valueY = "value2"; 
	series2.fillOpacity = 0.5;
	
	
	var series3 = chart.series.push(new am4charts.RadarSeries());
	series3.name = name[2];
	series3.strokeWidth = 0;
	series3.dataFields.categoryX = "category";
	series3.dataFields.valueY = "value3"; 
	series3.fillOpacity = 0.5;
	
	
	var series4 = chart.series.push(new am4charts.RadarSeries());
	series4.name = name[2];
	series4.strokeWidth = 0;
	series4.dataFields.categoryX = "category";
	series4.dataFields.valueY = "value4"; 
	series4.fillOpacity = 0.5;
	
	chart.cursor = new am4charts.RadarCursor();
	chart.cursor.xAxis = categoryAxis;
	chart.cursor.fullWidthLineX = true;
	chart.cursor.lineX.strokeWidth = 0;
	chart.cursor.lineX.fill = am4core.color("#8F3985");
	chart.cursor.lineX.fillOpacity = 0.1;
	chart.cursor.lineY.disabled = true;
    chart.cursor.lineX.disabled = true;
    //draggable resizing disabled
    chart.cursor.behavior = 'none';
    
    chart.legend = new am4charts.Legend();
    chart.legend.position = "right";
    chart.legend.marginTop = 20;
    chart.legend.fontSize = 13;
    
    return chart;
}


function area_radar_chart4(chartId, list, name, fillYn, doneChkMap)
{
	rmLoading(chartId);
	
	//am4core.createDeferred( function(){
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
		chartReg[chartId] = am4core.create(chartId, am4charts.RadarChart);
		//return chartReg[chartId];
	//}).then(function(chart){});
	//chartReg[chartId].dispatchImmediately('ready');
	
	chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
        if (typeof doneChkMap != 'undefined') {
        	doneChkMap.set(chartId, true );
        }
    });
	
	//chartReg[chartId] = am4core.create(chartId, am4charts.RadarChart);
	chartReg[chartId].data = list; 
	
	var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.dataFields.category = "category";
//	categoryAxis.renderer.minGridDistance = 60;
	categoryAxis.fontSize = 12;//fontSize>>
	categoryAxis.tooltip.disabled = true;
//	categoryAxis.renderer.labels.template.bent = true;
	
	var label = categoryAxis.renderer.labels.template;
	label.wrap = true;
	label.truncate = true;
	
	var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
	valueAxis.renderer.gridType = "polygons";
	valueAxis.min = 0;
	//valueAxis.max = 255;
	valueAxis.renderer.labels.template.disabled = true;
	valueAxis.tooltip.disabled = true;
	
	var series = chartReg[chartId].series.push(new am4charts.RadarSeries());
	series.name =  name[0];
	series.dataFields.categoryX = "category";
	series.dataFields.valueY = "value1";
	series.fill = "#ffffff";
	series.stroke = '#ee0000';
	series.strokeWidth = 5;
	series.strokeOpacity = 0.7; 
	series.fillOpacity = 0.3; 
	
	
	var series2 = chartReg[chartId].series.push(new am4charts.RadarSeries());
	series2.name = name[1];
	series2.dataFields.categoryX = "category";
	series2.dataFields.valueY = "value2";
	series2.fill = "#ffffff";
	series2.stroke = '#00ee00';
	series2.strokeWidth = 5;
	series2.strokeOpacity = 0.7; 
	series2.fillOpacity = 0.3; 
	
	var series3 = chartReg[chartId].series.push(new am4charts.RadarSeries());
	series3.name = name[2];
	series3.dataFields.categoryX = "category";
	series3.dataFields.valueY = "value3"; 
	series3.fill = "#ffffff";
	series3.stroke = '#0000ee';
	series3.strokeWidth = 5;
	series3.strokeOpacity = 0.7; 
	series3.fillOpacity = 0.3; 
	
	var series4 = chartReg[chartId].series.push(new am4charts.RadarSeries());
	series4.name = name[3];
	series4.dataFields.categoryX = "category";
	series4.dataFields.valueY = "value4";
	series4.fill = "#ffffff";
	series4.stroke = '#333333';
	series4.strokeOpacity = 0.7; 
	series4.strokeWidth = 5;
	series4.fillOpacity = 0.3; 
	
	chartReg[chartId].cursor = new am4charts.RadarCursor();
	chartReg[chartId].cursor.xAxis = categoryAxis;
	chartReg[chartId].cursor.fullWidthLineX = true;
	chartReg[chartId].cursor.lineX.strokeWidth = 0;
	chartReg[chartId].cursor.lineX.fill = am4core.color("#8F3985");
	chartReg[chartId].cursor.lineX.fillOpacity = 0.6;
	chartReg[chartId].cursor.lineY.disabled = true;
    chartReg[chartId].cursor.lineX.disabled = true;
    //draggable resizing disabled
    chartReg[chartId].cursor.behavior = 'none';
    
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "right";
    chartReg[chartId].legend.marginTop = 20;
    chartReg[chartId].legend.fontSize = 13;
    
    return chartReg[chartId];
}

function area_radar_chart5(chartId, list, titleName, name, fillYn)
{
	rmLoading(chartId);
	chartReg[chartId] = am4core.create(chartId, am4charts.RadarChart);
	chartReg[chartId].data = list;
	
//	chart.padding(10, 10, 10, 10);
	
	//차트제목
//    if(!isNull(titleName))
//    {
	
	   var scleCd = "";
/*	
	   if(list.length > 0){
		   scleCd = list[0].touScleGrdCd;
		   var title = chart.titles.create();
	       title.text = "[bold font-size: 20]규모 : "+scleCd;
	       title.textAlign = "middle";
	       title.align = "left";   
	   }
*/	   
//    }
    
	var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.dataFields.category = "category";
//	categoryAxis.renderer.minGridDistance = 60;
	categoryAxis.fontSize = 12;//fontSize>>
	categoryAxis.tooltip.disabled = true;
//	categoryAxis.renderer.labels.template.bent = true;
	
	var label = categoryAxis.renderer.labels.template;
	label.wrap = true;
	label.truncate = true;
	
	var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
	valueAxis.renderer.gridType = "polygons";
	valueAxis.min = 0;
	valueAxis.max = 255;
	valueAxis.renderer.labels.template.disabled = true;
	valueAxis.tooltip.disabled = true;
	
	var series = chartReg[chartId].series.push(new am4charts.RadarSeries());
	series.name = name;
	series.strokeWidth = 4;
	series.dataFields.categoryX = "category";
	series.dataFields.valueY = "value";
//	series.tooltipText = "{valueY.value}"
	
//	if(fillYn){
//		series.fillOpacity = 0.5;
//	}else{
//		series.fillOpacity = 0;
//	}
	
	chartReg[chartId].cursor = new am4charts.RadarCursor();
	chartReg[chartId].cursor.xAxis = categoryAxis;
	chartReg[chartId].cursor.fullWidthLineX = true;
	chartReg[chartId].cursor.lineX.strokeWidth = 0;
	chartReg[chartId].cursor.lineX.fill = am4core.color("#8F3985");
	chartReg[chartId].cursor.lineX.fillOpacity = 0.1;
	chartReg[chartId].cursor.lineY.disabled = true;
    chartReg[chartId].cursor.lineX.disabled = true;
    //draggable resizing disabled
    chartReg[chartId].cursor.behavior = 'none';
    return chartReg[chartId];
}  

/**
 * 그룹바차트
 * @param data
 * @returns
 */
function area_simple_group_Bar_chart(chartId, data, titleName)
{
	rmLoading(chartId);
//	console.log('data:', data)
    //데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    }

    if (chartReg[chartId]) {
    	
//    	chartReg[chartId].dispose();
//    	delete chartReg[chartId];
    	chartReg[chartId].data = data;
    	return chartReg[chartId];
    }	
	
    
    // min max
    var maxValue = 0;
    var axsValue = 0;
    var stdValue = '1';
    
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
    	if (item.value1 >= maxValue) {
    		maxValue = item.value1;
    	}     	

    });	    
    var length = Math.ceil(maxValue).toString().length;

    for (var i = 1; i < length; i++) { 
    	stdValue = stdValue +'0';
    }

    maxValue = Math.ceil(maxValue / parseInt(stdValue))*stdValue;         
    
    //공통역역
//    am4core.useTheme(am4themes_animated);
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
//    chart.paddingBottom = 50;
    chartReg[chartId].tooltip.label.wrap = false;
   
  //옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.fontSize = 12;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) //이벤트추가


    //Y축에 값을 넣는다
    var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis.cursorTooltipEnabled = false;
    valueAxis.tooltip.disabled = true;
    valueAxis.title.text = '체류시간(분)'
    valueAxis.fontSize = 12;
    valueAxis.min = 0;
    valueAxis.max = 400;
    //valueAxis.max = maxValue;    
    valueAxis.numberFormatter = new am4core.NumberFormatter();
    valueAxis.numberFormatter.numberFormat = '#a';
    valueAxis.numberFormatter.bigNumberPrefixes = [
		 {number:1e+4,  suffix:'만'}
	];
    
    var valueAxis2 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis()); 
    valueAxis2.cursorTooltipEnabled = false;
    valueAxis2.fontSize = 13;
    valueAxis2.title.text = '숙박방문자 비율(%)'
    valueAxis2.min = 0;
	valueAxis2.renderer.opposite = true;
	valueAxis2.renderer.grid.template.disabled = true;
    var barSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        barSet.add(item.realName);
    });

	var columnSeries1 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
    columnSeries1.columns.template.width = am4core.percent(50); //두께
    columnSeries1.dataFields.valueY = "value1";
    columnSeries1.dataFields.categoryX = "category";
    columnSeries1.yAxis  =  valueAxis;
    columnSeries1.fill   = '#ff8549';
    columnSeries1.stroke = '#ff8549';
    columnSeries1.name = '체류시간';
    columnSeries1.tooltipText = "{valueY.value}분[/]";
    
    columnSeries1.columns.template.tooltipText = "{valueY.value}분[/]";
    columnSeries1.columns.template.hoverOnFocus = true;
          
	// 세번째 컬럼을 넣는다
    var series3 = chartReg[chartId].series.push(new am4charts.LineSeries());
    series3.dataFields.valueY = "value2";
    series3.dataFields.categoryX = "category";
    series3.stroke = '#145d74';
    series3.fill = '#145d74';
    series3.name = '숙박율(%)';
    series3.strokeWidth = 2;
//    	    series3.tensionX = 0.7;//성능(곡선)
    series3.yAxis = valueAxis2;
    
    series3.tooltipText = "{valueY} %";

    var bullet3 = series3.bullets.push(new am4charts.CircleBullet());
    bullet3.circle.radius = 3;
    bullet3.circle.strokeWidth = 2;
    bullet3.hoverOnFocus = true;
    bullet3.tooltipText = "{valueY} %" ;
//    var clist = mergeBarGroup(data);
    var clist = mergeRows(data, ['category']);
    chartReg[chartId].data = clist;
    
    //그룹핑
//    makeGroupLineX(chart, categoryAxis, clist);

    var realNameSet = new Set();
    // 차트종류
    $.each(clist, function (index, item) 
    {
        realNameSet.add(item.realName);
    });
    
	chartReg[chartId].cursor = new am4charts.XYCursor();
	chartReg[chartId].cursor.xAxis = categoryAxis;
	chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    chartReg[chartId].cursor.behavior = 'none';
    
    
    var datas = new Array(); //reference가 공유되기 때문에 복제를 해준다

    $.each(clist, function (index, item)
    {
        let ele = {};
        const yms = item.realName.split(' ');

        ele.category   = item.category;           //축
        if (yms.length >= 2) {
            ele.realName   = yms[1];
            ele.valueGroup   = yms[0];
        } else {
            ele.realName   = item.realName;
            ele.valueGroup   = item.realName;
        }
        ele.value1      = item.value1;             //값
        ele.value2      = item.value2;             //값
        ele.value3      = item.value3;             //값
        datas.push(ele);
    });
    chartReg[chartId].data = datas;

    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;
//    rangeTemplate.tick.disabled      = false;
//    rangeTemplate.tick.location      = 0;
//    rangeTemplate.tick.strokeOpacity = 0.6;
//    rangeTemplate.tick.length        = 60;
//    rangeTemplate.grid.strokeOpacity = 0.5;
//    rangeTemplate.label.tooltip      = new am4core.Tooltip();
//    rangeTemplate.label.tooltip.dy   = -10;
//    rangeTemplate.label.cloneTooltip = false;

    let bfValueGroup = "";
    let sCategory = "";
    let eCategory = "";
    $.each(datas, function (index, e){
        if (bfValueGroup == "") {
            //bfValueGroup = e.valueGroup;   2줄 나오는거 처리함 20211102
            sCategory = e.category;
        } else if (bfValueGroup != e.valueGroup) {
            var range = categoryAxis.axisRanges.create();
            range.category = sCategory;
            range.endCategory = eCategory;
            range.label.text = bfValueGroup;
            range.label.dy = 15;
            range.label.truncate = true;
//          range.label.fontWeight = "bold";
            range.label.tooltipText = bfValueGroup;

            //bfValueGroup = e.valueGroup;   2줄 나오는거 처리함 20211102
            sCategory = e.category;
        }
        eCategory = e.category;
    });

    if (bfValueGroup != "") {
        var range1 = categoryAxis.axisRanges.create();
        range1.category = sCategory;
        range1.endCategory = eCategory;
        range1.label.text = bfValueGroup;
        range1.label.dy = 15;
        range1.label.truncate = true;
//      range1.label.fontWeight = "bold";
        range1.label.tooltipText = bfValueGroup;
    }
    
//    chartReg[chartId].legend = new am4charts.Legend();
//    chartReg[chartId].legend.position = "bottom";
//    chartReg[chartId].legend.marginTop = 20;
    //차트 공통
    
    
    chartReg[chartId].events.on("ready", function(ev){
    	if (chartId == "chart_12") {
    	   	// 페인팅이 끝나면 차트 블럭을 보여줌
        	var el = document.getElementById("chart-box-chart3");
    		if (el != null){
    			el.style.display = "block";
    		}
    	}
     }); 	
    var label = categoryAxis.renderer.labels.template;
    label.wrap = true;
   categoryAxis.events.on("sizechanged", function(ev){ 
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -30;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });    
	    
	var topContainer = chartReg[chartId].chartContainer.createChild(am4core.Container);
	topContainer.layout = "absolute";
	topContainer.toBack();
	topContainer.paddingBottom = 15;
	topContainer.width = am4core.percent(100);
//	var chartTitle = topContainer.createChild(am4core.Label);
//	chartTitle.text = "|  체류시간 및 숙박비율";
//	chartTitle.fontWeight = 400;
//	chartTitle.align = "left";
	
    return chartReg[chartId];

}

function area_simple_group_Bar_chart_Notitle(chartId, data, titleName)
{
	rmLoading(chartId);
    //데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    }

    if (chartReg[chartId]) {
    	
//    	chartReg[chartId].dispose();
//    	delete chartReg[chartId];
    	//chartReg[chartId].data = data;
    	
    	chartReg[chartId].dataSource.map =  data; //.data 일 경우 데이터셋의 변경이 있으나. Live 로 변경이 안되서. dataSource.url or map 로 변경
    	chartReg[chartId].dataSource.load(); //.url 일 경우 load() 는 사용 불가
    	//return chartReg[chartId];
    }
    
    // min max
    var maxValue = 0;
    var axsValue = 0;
    var stdValue = '1';
    
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
    	if (item.value1 >= maxValue) {
    		maxValue = item.value1;
    	}     	

    });	    
    var length = Math.ceil(maxValue).toString().length;

    for (var i = 1; i < length; i++) { 
    	stdValue = stdValue +'0';
    }

    maxValue = Math.ceil(maxValue / parseInt(stdValue))*stdValue;        
    //공통역역
//    am4core.useTheme(am4themes_animated);
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
//    chartReg[chartId].paddingBottom = 50;
    chartReg[chartId].tooltip.label.wrap = false;
    var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
  //옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.fontSize = 12;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) //이벤트추가


    //Y축에 값을 넣는다
    var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis.cursorTooltipEnabled = false;
    valueAxis.tooltip.disabled = true;
    valueAxis.title.text = '체류시간(분)'
    valueAxis.fontSize = 12;
    valueAxis.min = 0;
    valueAxis.max = 200;
    //valueAxis.max = maxValue;
//    console.log('maxValue1', maxValue);
    valueAxis.numberFormatter = new am4core.NumberFormatter();
    valueAxis.numberFormatter.numberFormat = '#a';
    valueAxis.numberFormatter.bigNumberPrefixes = [
		 {number:1e+4,  suffix:'만'}
	];
    
    var valueAxis2 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis()); 
    valueAxis2.cursorTooltipEnabled = false;
    valueAxis2.fontSize = 13;
    valueAxis2.title.text = '숙박방문자 비율(%)'
    valueAxis2.min = 0;
	valueAxis2.renderer.opposite = true;
	valueAxis2.renderer.grid.template.disabled = true;
    var barSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        barSet.add(item.realName);
    });

	var columnSeries1 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
    columnSeries1.columns.template.width = am4core.percent(50); //두께
    columnSeries1.dataFields.valueY = "value1";
    columnSeries1.dataFields.categoryX = "category";
    columnSeries1.yAxis  =  valueAxis;
    columnSeries1.fill   = '#ff8549';
    columnSeries1.stroke = '#ff8549';
    columnSeries1.name = '체류시간';
    columnSeries1.tooltipText = "{valueY.value}분[/]";
    
    columnSeries1.columns.template.tooltipText = "{valueY.value}분[/]";
    columnSeries1.columns.template.hoverOnFocus = true;
	
	// 세번째 컬럼을 넣는다
    var series3 = chartReg[chartId].series.push(new am4charts.LineSeries());
    series3.dataFields.valueY = "value2";
    series3.dataFields.categoryX = "category";
    series3.stroke = '#145d74';
    series3.fill = '#145d74';
    series3.name = '숙박율(%)';
    series3.strokeWidth = 2;
//    	    series3.tensionX = 0.7;//성능(곡선)
    series3.yAxis = valueAxis2;
    
    series3.tooltipText = "{valueY} %" ;

    var bullet3 = series3.bullets.push(new am4charts.CircleBullet());
    bullet3.circle.radius = 3;
    bullet3.circle.strokeWidth = 2;
    bullet3.hoverOnFocus = true;
    bullet3.tooltipText = "{valueY} %" ;

//    var clist = mergeBarGroup(data);
    var clist = mergeRows(data, ['category']);
    chartReg[chartId].data = clist;
    
    //그룹핑
//    makeGroupLineX(chart, categoryAxis, clist);

    var realNameSet = new Set();
    // 차트종류
    $.each(clist, function (index, item) 
    {
        realNameSet.add(item.realName);
    });
    
	chartReg[chartId].cursor = new am4charts.XYCursor();
	chartReg[chartId].cursor.xAxis = categoryAxis;
	chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    chartReg[chartId].cursor.behavior = 'none';
    
    
    var datas = new Array(); //reference가 공유되기 때문에 복제를 해준다

    $.each(clist, function (index, item)
    {
        let ele = {};
        const yms = item.realName.split(' ');

        ele.category   = item.category;           //축
        if (yms.length >= 2) {
            ele.realName   = yms[1];
            ele.valueGroup   = yms[0];
        } else {
            ele.realName   = item.realName;
            ele.valueGroup   = item.realName;
        }
        ele.value1      = item.value1;             //값
        ele.value2      = item.value2;             //값
        ele.value3      = item.value3;             //값
        datas.push(ele);
    });
    chartReg[chartId].data = datas;

    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;
//    rangeTemplate.tick.disabled      = false;
//    rangeTemplate.tick.location      = 0;
//    rangeTemplate.tick.strokeOpacity = 0.6;
//    rangeTemplate.tick.length        = 60;
//    rangeTemplate.grid.strokeOpacity = 0.5;
//    rangeTemplate.label.tooltip      = new am4core.Tooltip();
//    rangeTemplate.label.tooltip.dy   = -10;
//    rangeTemplate.label.cloneTooltip = false;

    let bfValueGroup = "";
    let sCategory = "";
    let eCategory = "";
    $.each(datas, function (index, e){
        if (bfValueGroup == "") {
            //bfValueGroup = e.valueGroup;   2줄 나오는거 처리함 20211102
            sCategory = e.category;
        } else if (bfValueGroup != e.valueGroup) {
            var range = categoryAxis.axisRanges.create();
            range.category = sCategory;
            range.endCategory = eCategory;
            range.label.text = bfValueGroup;
            range.label.dy = 15;
            range.label.truncate = true;
//          range.label.fontWeight = "bold";
            range.label.tooltipText = bfValueGroup;

            //bfValueGroup = e.valueGroup;   2줄 나오는거 처리함 20211102
            sCategory = e.category;
        }
        eCategory = e.category;
    });

    if (bfValueGroup != "") {
        var range1 = categoryAxis.axisRanges.create();
        range1.category = sCategory;
        range1.endCategory = eCategory;
        range1.label.text = bfValueGroup;
        range1.label.dy = 15;
        range1.label.truncate = true;
//      range1.label.fontWeight = "bold";
        range1.label.tooltipText = bfValueGroup;
    }
    
//    chartReg[chartId].legend = new am4charts.Legend();
//    chartReg[chartId].legend.position = "bottom";
//    chartReg[chartId].legend.marginTop = 20;
    //차트 공통
    
    
    chartReg[chartId].events.on("ready", function(ev){
		indicator.hide(0);    	
    	if (chartId == "chart_12") {
    	   	// 페인팅이 끝나면 차트 블럭을 보여줌
        	var el = document.getElementById("chart-box-chart3");
    		if (el != null){
    			el.style.display = "block";
    		}
    	}
     }); 	
       
    
   categoryAxis.events.on("sizechanged", function(ev){ 
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
//    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
//    	if (cellWidth < axis.renderer.labels.template.maxWidth){
//    		axis.renderer.labels.template.rotation = -45;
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
	    
/*	var topContainer = chartReg[chartId].chartContainer.createChild(am4core.Container);
	topContainer.layout = "absolute";
	topContainer.toBack();
	topContainer.paddingBottom = 15;
	topContainer.width = am4core.percent(100);
	var chartTitle = topContainer.createChild(am4core.Label);
	chartTitle.text = "|  체류시간 및 숙박비율";
	chartTitle.fontWeight = 400;
	chartTitle.align = "left";*/
	
    return chartReg[chartId];

}


function area_simple_group_Bar_chart_Notitle2(chartId, data, titleName)
{
	rmLoading(chartId);
	
    //데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    }

    if (chartReg[chartId]) {
    	
//    	chartReg[chartId].dispose();
//    	delete chartReg[chartId];
    	chartReg[chartId].data = data;
    	return chartReg[chartId];
    }
    //공통역역
//    am4core.useTheme(am4themes_animated);
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
//    chartReg[chartId].paddingBottom = 50;
    chartReg[chartId].tooltip.label.wrap = false;
   
  //옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.fontSize = 12;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) //이벤트추가


    //Y축에 값을 넣는다
    var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis.cursorTooltipEnabled = false;
    valueAxis.tooltip.disabled = true;
    valueAxis.title.text = '평균 숙박일수(일)'
    valueAxis.fontSize = 12;
    valueAxis.numberFormatter = new am4core.NumberFormatter();
    /*valueAxis.numberFormatter.numberFormat = '#a';
    valueAxis.numberFormatter.bigNumberPrefixes = [
		 {number:1e+4,  suffix:'만'}
	];*/
    
    var valueAxis2 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis()); 
    valueAxis2.cursorTooltipEnabled = false;
    valueAxis2.fontSize = 13;
    valueAxis2.title.text = '숙박방문자 비율(%)'
	valueAxis2.renderer.opposite = true;
	valueAxis2.renderer.grid.template.disabled = true;
    var barSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        barSet.add(item.realName);
    });

	var columnSeries1 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
    columnSeries1.columns.template.width = am4core.percent(50); //두께
    columnSeries1.dataFields.valueY = "value1";
    columnSeries1.dataFields.categoryX = "category";
    columnSeries1.yAxis  =  valueAxis;
    columnSeries1.fill   = '#ff8549';
    columnSeries1.stroke = '#ff8549';
    columnSeries1.name = '평균 숙박일수';
    columnSeries1.tooltipText = "{valueY.value} 일";
    columnSeries1.columns.template.tooltipHTML = "{valueY.value} 일";
    columnSeries1.columns.template.hoverOnFocus = true;
 
    		// 세번째 컬럼을 넣는다
    var series3 = chartReg[chartId].series.push(new am4charts.LineSeries());
    series3.dataFields.valueY = "value2";
    series3.dataFields.categoryX = "category";
    series3.stroke = '#145d74';
    series3.fill = '#145d74';
    series3.name = '숙박율';
    series3.strokeWidth = 2;
//    	    series3.tensionX = 0.7;//성능(곡선)
    series3.yAxis = valueAxis2; 
    series3.tooltipText = "{valueY} %";

    var bullet3 = series3.bullets.push(new am4charts.CircleBullet());
    bullet3.circle.radius = 3;
    bullet3.circle.strokeWidth = 2;
    bullet3.tooltipText = "{valueY} %";
    bullet3.hoverOnFocus = true;

//    var clist = mergeBarGroup(data);
    var clist = mergeRows(data, ['category']);
    chartReg[chartId].data = clist;
    
    //그룹핑
//    makeGroupLineX(chart, categoryAxis, clist);

    var realNameSet = new Set();
    // 차트종류
    $.each(clist, function (index, item) 
    {
        realNameSet.add(item.realName);
    });
    
	chartReg[chartId].cursor = new am4charts.XYCursor();
	chartReg[chartId].cursor.xAxis = categoryAxis;
	chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    chartReg[chartId].cursor.behavior = 'none';
    
    
    var datas = new Array(); //reference가 공유되기 때문에 복제를 해준다

    $.each(clist, function (index, item)
    {
        let ele = {};
        const yms = item.realName.split(' ');

        ele.category   = item.category;           //축
        if (yms.length >= 2) {
            ele.realName   = yms[1];
            ele.valueGroup   = yms[0];
        } else {
            ele.realName   = item.realName;
            ele.valueGroup   = item.realName;
        }
        ele.value1      = item.value1;             //값
        ele.value2      = item.value2;             //값
        ele.value3      = item.value3;             //값
        datas.push(ele);
    });
    chartReg[chartId].data = datas;

    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;
//    rangeTemplate.tick.disabled      = false;
//    rangeTemplate.tick.location      = 0;
//    rangeTemplate.tick.strokeOpacity = 0.6;
//    rangeTemplate.tick.length        = 60;
//    rangeTemplate.grid.strokeOpacity = 0.5;
//    rangeTemplate.label.tooltip      = new am4core.Tooltip();
//    rangeTemplate.label.tooltip.dy   = -10;
//    rangeTemplate.label.cloneTooltip = false;

    let bfValueGroup = "";
    let sCategory = "";
    let eCategory = "";
    $.each(datas, function (index, e){
        if (bfValueGroup == "") {
            //bfValueGroup = e.valueGroup;   2줄 나오는거 처리함 20211102
            sCategory = e.category;
        } else if (bfValueGroup != e.valueGroup) {
            var range = categoryAxis.axisRanges.create();
            range.category = sCategory;
            range.endCategory = eCategory;
            range.label.text = bfValueGroup;
            range.label.dy = 15;
            range.label.truncate = true;
//          range.label.fontWeight = "bold";
            range.label.tooltipText = bfValueGroup;

            //bfValueGroup = e.valueGroup;   2줄 나오는거 처리함 20211102
            sCategory = e.category;
        }
        eCategory = e.category;
    });

    if (bfValueGroup != "") {
        var range1 = categoryAxis.axisRanges.create();
        range1.category = sCategory;
        range1.endCategory = eCategory;
        range1.label.text = bfValueGroup;
        range1.label.dy = 15;
        range1.label.truncate = true;
//      range1.label.fontWeight = "bold";
        range1.label.tooltipText = bfValueGroup;
    }
    
//    chartReg[chartId].legend = new am4charts.Legend();
//    chartReg[chartId].legend.position = "bottom";
//    chartReg[chartId].legend.marginTop = 20;
    //차트 공통
    
    
    chartReg[chartId].events.on("ready", function(ev){
    	if (chartId == "chart_12") {
    	   	// 페인팅이 끝나면 차트 블럭을 보여줌
        	var el = document.getElementById("chart-box-chart3");
    		if (el != null){
    			el.style.display = "block";
    		}
    	}
     }); 	
    
   categoryAxis.events.on("sizechanged", function(ev){ 
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
//    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
//    	if (cellWidth < axis.renderer.labels.template.maxWidth){
//    		axis.renderer.labels.template.rotation = -45;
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
	    
/*	var topContainer = chartReg[chartId].chartContainer.createChild(am4core.Container);
	topContainer.layout = "absolute";
	topContainer.toBack();
	topContainer.paddingBottom = 15;
	topContainer.width = am4core.percent(100);
	var chartTitle = topContainer.createChild(am4core.Label);
	chartTitle.text = "|  체류시간 및 숙박비율";
	chartTitle.fontWeight = 400;
	chartTitle.align = "left";*/
	
    return chartReg[chartId];

}

/**
 * 그룹바차트
 * @param data
 * @returns
 */
function area_simple_group_Bar_chart_loc(chartId, data, titleName)
{
	rmLoading(chartId);
	
    //데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    }

    //공통역역
//    am4core.useTheme(am4themes_animated);
    var chart = am4core.create(chartId, am4charts.XYChart);
//    chart.paddingBottom = 50;
    chart.tooltip.label.wrap = false;
   
  //옵션
    var categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.fontSize = 12;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) //이벤트추가


    //Y축에 값을 넣는다
    var valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
    valueAxis.cursorTooltipEnabled = false;
    valueAxis.tooltip.disabled = true;
   // valueAxis.title.text = '인원수(명)'
    valueAxis.fontSize = 12;
    valueAxis.numberFormatter = new am4core.NumberFormatter();
    valueAxis.numberFormatter.numberFormat = '#a';
    valueAxis.numberFormatter.bigNumberPrefixes = [
		 {number:1e+4,  suffix:'만'}
	];
    
    var valueAxis2 = chart.yAxes.push(new am4charts.ValueAxis()); 
    valueAxis2.cursorTooltipEnabled = false;
    valueAxis2.fontSize = 13;
  //  valueAxis2.title.text = '체류시간(분)'
	valueAxis2.renderer.opposite = true;
	valueAxis2.renderer.grid.template.disabled = true;
    var barSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        barSet.add(item.realName);
    });

    		var columnSeries1 = chart.series.push(new am4charts.ColumnSeries());
    	    columnSeries1.columns.template.width = am4core.percent(50); //두께
    	    columnSeries1.dataFields.valueY = "value1";
    	    columnSeries1.dataFields.categoryX = "category";
    	    columnSeries1.yAxis  =  valueAxis;
    	    columnSeries1.fill   = '#ff8549';
    	    columnSeries1.stroke = '#ff8549';
    	    columnSeries1.name = '관광수지';
    	    columnSeries1.tooltipText = "{valueY.value}[/]";
 
/*
    	    var bullet3 = series3.bullets.push(new am4charts.CircleBullet());
    	    bullet3.circle.radius = 3;
    	    bullet3.circle.strokeWidth = 2;
*/
//    var clist = mergeBarGroup(data);
	    var clist = mergeRows(data, ['category']);
	    chart.data = clist;
    
    //그룹핑
//    makeGroupLineX(chart, categoryAxis, clist);

    var realNameSet = new Set();
    // 차트종류
    $.each(clist, function (index, item) 
    {
        realNameSet.add(item.realName);
    });
    
	chart.cursor = new am4charts.XYCursor();
	chart.cursor.xAxis = categoryAxis;
	chart.cursor.lineX.disabled = true;
    chart.cursor.lineY.disabled = true;
    chart.cursor.behavior = 'none';
    
    
    var datas = new Array(); //reference가 공유되기 때문에 복제를 해준다

    $.each(clist, function (index, item)
    {
        let ele = {};
        const yms = item.realName.split(' ');

        ele.category   = item.category;           //축
        if (yms.length >= 2) {
            ele.realName   = yms[1];
            ele.valueGroup   = yms[0];
        } else {
            ele.realName   = item.realName;
            ele.valueGroup   = item.realName;
        }
        ele.value1      = item.value1;             //값
        ele.value2      = item.value2;             //값
        ele.value3      = item.value3;             //값
        datas.push(ele);
    });
    chart.data = datas;

    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;
//    rangeTemplate.tick.disabled      = false;
//    rangeTemplate.tick.location      = 0;
//    rangeTemplate.tick.strokeOpacity = 0.6;
//    rangeTemplate.tick.length        = 60;
//    rangeTemplate.grid.strokeOpacity = 0.5;
//    rangeTemplate.label.tooltip      = new am4core.Tooltip();
//    rangeTemplate.label.tooltip.dy   = -10;
//    rangeTemplate.label.cloneTooltip = false;

    let bfValueGroup = "";
    let sCategory = "";
    let eCategory = "";
    $.each(datas, function (index, e){
        if (bfValueGroup == "") {
            //bfValueGroup = e.valueGroup;   2줄 나오는거 처리함 20211102
            sCategory = e.category;
        } else if (bfValueGroup != e.valueGroup) {
            var range = categoryAxis.axisRanges.create();
            range.category = sCategory;
            range.endCategory = eCategory;
            range.label.text = bfValueGroup;
            range.label.dy = 15;
            range.label.truncate = true;
//          range.label.fontWeight = "bold";
            range.label.tooltipText = bfValueGroup;

            //bfValueGroup = e.valueGroup;   2줄 나오는거 처리함 20211102
            sCategory = e.category;
        }
        eCategory = e.category;
    });

    if (bfValueGroup != "") {
        var range1 = categoryAxis.axisRanges.create();
        range1.category = sCategory;
        range1.endCategory = eCategory;
        range1.label.text = bfValueGroup;
        range1.label.dy = 15;
        range1.label.truncate = true;
//      range1.label.fontWeight = "bold";
        range1.label.tooltipText = bfValueGroup;
    }
    
    chart.legend = new am4charts.Legend();
    chart.legend.position = "bottom";
    chart.legend.marginTop = 20;
    //차트 공통
    
    
    chart.events.on("ready", function(ev){
    	if (chartId == "chart_12") {
    	   	// 페인팅이 끝나면 차트 블럭을 보여줌
        	var el = document.getElementById("chart-box-chart3");
        	if (el != null){
        		el.style.display = "block";
        	}
    	}
     }); 	
	    
    
    return chart;

}

/**
 * 그룹바차트
 * @param data
 * @returns
 */
function area_simple_group_Bar_chart_loc_01(chartId, data, titleName, name1, name2)
{
	rmLoading(chartId);
	
    //데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    }

    //공통역역

    var chart = am4core.create(chartId, am4charts.XYChart);

    chart.tooltip.label.wrap = false;
   
  //옵션
    var categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.fontSize = 12;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    //categoryAxis.dataItems.template.text = "{realName}";
    //categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) //이벤트추가

    //Y축에 값을 넣는다
    var valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
    valueAxis.cursorTooltipEnabled = false;
    valueAxis.tooltip.disabled = true;
    valueAxis.title.text = '인원수(명)'
    valueAxis.fontSize = 12;
    valueAxis.numberFormatter = new am4core.NumberFormatter();
    valueAxis.numberFormatter.numberFormat = '#a';
    valueAxis.numberFormatter.bigNumberPrefixes = [
		 {number:1e+4,  suffix:'만'}
	];

    var barSet = new Set();
    
    let colors = ['#43b8e4','#ff8549','#d4c3ff'];
    var iloop = 0;
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        barSet.add(item.realName);
    });

	var columnSeries1 = chart.series.push(new am4charts.ColumnSeries());
    columnSeries1.columns.template.width = am4core.percent(50); //두께
    columnSeries1.dataFields.valueY = "value1";
    columnSeries1.dataFields.categoryX = "category";
    columnSeries1.yAxis  =  valueAxis;
    columnSeries1.fill   = '#d3d3d3';
    columnSeries1.stroke = '#d3d3d3';
    //columnSeries1.name = "category";
    columnSeries1.tooltipText = "{valueY.value}[/]";
    
    /*var columnSeries2 = chart.series.push(new am4charts.ColumnSeries());
    columnSeries2.columns.template.width = am4core.percent(50); //두께
    columnSeries2.dataFields.valueY = "value1";
    columnSeries2.dataFields.categoryX = "category";
    columnSeries2.yAxis  =  valueAxis;
    columnSeries2.fill   = '#ff8549';
    columnSeries2.stroke = '#ff8549';
    columnSeries2.name = '축제기간';
    columnSeries2.tooltipText = "{valueY.value}[/]";
    
    var columnSeries3 = chart.series.push(new am4charts.ColumnSeries());
    columnSeries3.columns.template.width = am4core.percent(50); //두께
    columnSeries3.dataFields.valueY = "value3";
    columnSeries3.dataFields.categoryX = "category";
    columnSeries3.yAxis  =  valueAxis;
    columnSeries3.fill   = '#d3d3d3';
    columnSeries3.stroke = '#d3d3d3';
    columnSeries3.name = '비축제기간';
    columnSeries3.tooltipText = "{valueY.value}[/]";*/

    var clist = mergeRows(data, ['category']);
    chart.data = clist;

    var realNameSet = new Set();
    // 차트종류
    $.each(clist, function (index, item) 
    {
        realNameSet.add(item.realName);
    });
    
	chart.cursor = new am4charts.XYCursor();
	chart.cursor.xAxis = categoryAxis;
	chart.cursor.lineX.disabled = true;
    chart.cursor.lineY.disabled = true;
    chart.cursor.behavior = 'none';
    
    
    var datas = new Array(); //reference가 공유되기 때문에 복제를 해준다

    $.each(clist, function (index, item)
    {
        let ele = {};

        ele.category   = item.category;           //축
        ele.realName   = item.realName;
        ele.valueGroup   = item.realName;

        ele.value1      = item.value1;             //값
        ele.value2      = item.value2;             //값
        ele.value3      = item.value3;             //값
        datas.push(ele);
    });
    chart.data = datas;

    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;
    
    let bfValueGroup = "";
    let sCategory = "";
    let eCategory = "";
    $.each(datas, function (index, e){
        if (bfValueGroup == "") {
            sCategory = e.category;
        } else if (bfValueGroup != e.valueGroup) {
            var range = categoryAxis.axisRanges.create();
            range.category = sCategory;
            range.endCategory = eCategory;
            range.label.text = bfValueGroup;
            range.label.dy = 15;
            range.label.truncate = true;
            range.label.tooltipText = bfValueGroup;

            sCategory = e.category;
        }
        eCategory = e.category;
    });

    if (bfValueGroup != "") {
        var range1 = categoryAxis.axisRanges.create();
        range1.category = sCategory;
        range1.endCategory = eCategory;
        range1.label.text = bfValueGroup;
        range1.label.dy = 15;
        range1.label.truncate = true;
        range1.label.tooltipText = bfValueGroup;
    }
    
    /*chart.legend = new am4charts.Legend();
    chart.legend.position = "bottom";
    chart.legend.marginTop = 20;*/
    //차트 공통
    
    
    chart.events.on("ready", function(ev){
    	if (chartId == "chart_12") {
    	   	// 페인팅이 끝나면 차트 블럭을 보여줌
        	var el = document.getElementById("chart-box-chart3");
        	if (el != null){
        		el.style.display = "block";
        	}
    	}
     }); 	
	    
    
    return chart;
}

function area_simple_group_Bar_chart_nat(chartId, data, titleName)
{
	rmLoading(chartId);
	
    //데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    }

    //공통역역
//    am4core.useTheme(am4themes_animated);
    var chart = am4core.create(chartId, am4charts.XYChart);
//    chart.paddingBottom = 50;
    chart.tooltip.label.wrap = false;
   
  //옵션
    var categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.fontSize = 12;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) //이벤트추가


    //Y축에 값을 넣는다
    var valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
    valueAxis.cursorTooltipEnabled = false;
    valueAxis.tooltip.disabled = true;
   // valueAxis.title.text = '인원수(명)'
    valueAxis.fontSize = 12;
    valueAxis.numberFormatter = new am4core.NumberFormatter();
    valueAxis.numberFormatter.numberFormat = '#a';
    valueAxis.numberFormatter.bigNumberPrefixes = [
		 {number:1e+4,  suffix:'만'}
	];
    
    var valueAxis2 = chart.yAxes.push(new am4charts.ValueAxis()); 
    valueAxis2.cursorTooltipEnabled = false;
    valueAxis2.fontSize = 13;
   // valueAxis2.title.text = '체류시간(분)'
	valueAxis2.renderer.opposite = true;
	valueAxis2.renderer.grid.template.disabled = true;
    var barSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        barSet.add(item.realName);
    });

    		var columnSeries1 = chart.series.push(new am4charts.ColumnSeries());
    	    columnSeries1.columns.template.width = am4core.percent(50); //두께
    	    columnSeries1.dataFields.valueY = "value1";
    	    columnSeries1.dataFields.categoryX = "category";
    	  //  columnSeries1.yAxis  =  valueAxis;
    	    columnSeries1.fill   = '#ff8549';
    	    columnSeries1.stroke = '#ff8549';
    	    columnSeries1.name = '관광수지';
    	    columnSeries1.tooltipText = "{valueY.value}명[/]";
    		 
    		// 세번째 컬럼을 넣는다
    	    var series3 = chart.series.push(new am4charts.LineSeries());
    	    series3.dataFields.valueY = "value2";
    	    series3.dataFields.categoryX = "category";
    	    series3.stroke = '#145d74';
    	    series3.fill = '#145d74';
    	  //  series3.name = '체류시간';
    	    series3.strokeWidth = 0;
//    	    series3.tensionX = 0.7;//성능(곡선)
//    	    series3.yAxis = valueAxis2;
    	    
    	    series3.tooltipText = "{valueY}분";
 

//    var clist = mergeBarGroup(data);
    var clist = mergeRows(data, ['category']);
    chart.data = clist;
    
    //그룹핑
//    makeGroupLineX(chart, categoryAxis, clist);

    var realNameSet = new Set();
    // 차트종류
    $.each(clist, function (index, item) 
    {
        realNameSet.add(item.realName);
    });
    
	chart.cursor = new am4charts.XYCursor();
	chart.cursor.xAxis = categoryAxis;
	chart.cursor.lineX.disabled = true;
    chart.cursor.lineY.disabled = true;
    chart.cursor.behavior = 'none';
    
    
    var datas = new Array(); //reference가 공유되기 때문에 복제를 해준다

    $.each(clist, function (index, item)
    {
        let ele = {};
        const yms = item.realName.split(' ');

        ele.category   = item.category;           //축
        if (yms.length >= 2) {
            ele.realName   = yms[1];
            ele.valueGroup   = yms[0];
        } else {
            ele.realName   = item.realName;
            ele.valueGroup   = item.realName;
        }
        ele.value1      = item.value1;             //값
        ele.value2      = item.value2;             //값
        ele.value3      = item.value3;             //값
        datas.push(ele);
    });
    chart.data = datas;

    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;
//    rangeTemplate.tick.disabled      = false;
//    rangeTemplate.tick.location      = 0;
//    rangeTemplate.tick.strokeOpacity = 0.6;
//    rangeTemplate.tick.length        = 60;
//    rangeTemplate.grid.strokeOpacity = 0.5;
//    rangeTemplate.label.tooltip      = new am4core.Tooltip();
//    rangeTemplate.label.tooltip.dy   = -10;
//    rangeTemplate.label.cloneTooltip = false;

    let bfValueGroup = "";
    let sCategory = "";
    let eCategory = "";
    $.each(datas, function (index, e){
        if (bfValueGroup == "") {
            //bfValueGroup = e.valueGroup;   2줄 나오는거 처리함 20211102
            sCategory = e.category;
        } else if (bfValueGroup != e.valueGroup) {
            var range = categoryAxis.axisRanges.create();
            range.category = sCategory;
            range.endCategory = eCategory;
            range.label.text = bfValueGroup;
            range.label.dy = 15;
            range.label.truncate = true;
//          range.label.fontWeight = "bold";
            range.label.tooltipText = bfValueGroup;

            //bfValueGroup = e.valueGroup;   2줄 나오는거 처리함 20211102
            sCategory = e.category;
        }
        eCategory = e.category;
    });

    if (bfValueGroup != "") {
        var range1 = categoryAxis.axisRanges.create();
        range1.category = sCategory;
        range1.endCategory = eCategory;
        range1.label.text = bfValueGroup;
        range1.label.dy = 15;
        range1.label.truncate = true;
//      range1.label.fontWeight = "bold";
        range1.label.tooltipText = bfValueGroup;
    }
    
    chart.legend = new am4charts.Legend();
    chart.legend.position = "bottom";
    chart.legend.marginTop = 20;
    //차트 공통
    
    
    chart.events.on("ready", function(ev){
    	if (chartId == "chart_12") {
    	   	// 페인팅이 끝나면 차트 블럭을 보여줌
        	var el = document.getElementById("chart-box-chart3");
        	if (el != null){
        		el.style.display = "block";
        	}
    	}
     }); 	
	    
    
    return chart;

}

/**
 * 심플바차트(우리지역상황판)
 * @param data
 * @returns
 */
function area_simple_Bar_chart(chartId, data, unit)
{
	rmLoading(chartId);

	let chart = am4core.create(chartId, am4charts.XYChart);
	
	chart.data = data;

    let categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 35;
    categoryAxis.fontSize = 12;//fontSize>>
    
	let valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
	valueAxis.tooltip.disabled = false;
	valueAxis.renderer.minWidth = 35;
	valueAxis.cursorTooltipEnabled = false;
	valueAxis.fontSize = 10;//fontSize>>
	// 차트 축 단위 설정
	valueAxis.numberFormatter = new am4core.NumberFormatter();
	valueAxis.numberFormatter.numberFormat = '#a';
	valueAxis.numberFormatter.bigNumberPrefixes = [
		 {number:1e+4,  suffix:'만'}
	];

    //createSeries
	let series = chart.series.push(new am4charts.ColumnSeries());
    series.dataFields.valueY = "value";
    series.dataFields.categoryX = 'category';
    series.stroke = am4core.color('#ffffff');
    series.name = name;
    series.columns.template.tooltipText = "{valueY}건"
    series.tooltip.fontSize = 15; //fontSize>>
    
    series.tooltip.background.strokeOpacity = 0;
    series.tooltip.label.minWidth = 40;
    series.tooltip.label.minHeight = 40;
    series.tooltip.label.textAlign = "middle";
    series.tooltip.label.textValign = "middle";
    series.tooltip.hiddenState.properties.visible = true;
    series.tooltip.pointerOrientation = "down";
    
    series.columns.template.adapter.add("fill", function(fill, target) 
    {
        return chart.colors.getIndex(target.dataItem.index);
    });

    //커서
    chart.cursor = new am4charts.XYCursor();
	chart.cursor.xAxis = categoryAxis;
	chart.cursor.lineX.disabled = true;
    chart.cursor.lineY.disabled = true;
    chart.cursor.behavior = 'none';
}

/**
 * 심플바차트(우리지역상황판)
 * @param data
 * @returns
 */
function area_simple_histogram_chart(chartId, data, unit)
{
	rmLoading(chartId);

	let chart = am4core.create(chartId, am4charts.XYChart);
	
	chart.data = data;

    let categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 35;
    categoryAxis.fontSize = 12;//fontSize>>
    
	let valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
	valueAxis.tooltip.disabled = false;
	valueAxis.cursorTooltipEnabled = false;
	valueAxis.fontSize = 10;//fontSize>>

    //createSeries
	let series = chart.series.push(new am4charts.ColumnSeries());
	series.columns.template.width = am4core.percent(100); //두께
	series.dataFields.valueY = "value";
    series.dataFields.categoryX = 'category';
    series.stroke = am4core.color('#47a3e0');
    series.fill = am4core.color('#47a3e0');
    series.name = name;
    series.columns.template.tooltipText = "{valueY}%"
    series.tooltip.fontSize = 15;
    
    series.tooltip.background.strokeOpacity = 0;
    series.tooltip.label.minWidth = 40;
    series.tooltip.label.minHeight = 40;
    series.tooltip.label.textAlign = "middle";
    series.tooltip.label.textValign = "middle";
    series.tooltip.hiddenState.properties.visible = true;
    series.tooltip.pointerOrientation = "down";
    
//    series.columns.template.adapter.add("fill", function(fill, target) 
//    {
//        return chart.colors.getIndex(target.dataItem.index);
//    });

    //커서
    chart.cursor = new am4charts.XYCursor();
	chart.cursor.xAxis = categoryAxis;
	chart.cursor.lineX.disabled = true;
    chart.cursor.lineY.disabled = true;
    chart.cursor.behavior = 'none';
}

/**
 * 심플라인차트(지역별 카드 소비금액 증감)
 * @param data
 * @returns
 */
function area_simple_Line_chart(chartId, data)
{
	rmLoading(chartId);
	let chart = am4core.create(chartId, am4charts.XYChart);
	
	chart.data = data;
	
	let categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.minGridDistance = 40;
	categoryAxis.fontSize = 12;//fontSize>>
	
	let valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
	valueAxis.tooltip.disabled = false;
	valueAxis.renderer.minWidth = 35;
	valueAxis.fontSize = 10;//fontSize>>
	valueAxis.cursorTooltipEnabled = false;
	// 차트 축 단위 설정
	valueAxis.numberFormatter = new am4core.NumberFormatter();
	valueAxis.numberFormatter.numberFormat = '#a';
	valueAxis.numberFormatter.bigNumberPrefixes = [
													{number:1e+4,  suffix:'만'}
													];
	
	//createSeries
	let series = chart.series.push(new am4charts.LineSeries());
	series.dataFields.valueY = "value";
	series.dataFields.categoryX = 'category';
	series.stroke = '#ff8549';
	series.fill = '#ff8549';
	series.strokeWidth = 3;
	series.tooltipText = "{valueY}"
	series.tooltip.fontSize = 15;
	
	let bullet = series.bullets.push(new am4charts.CircleBullet());
    bullet.circle.radius = 3;
    bullet.circle.strokeWidth = 2;
    bullet.circle.fill = '#ff8549';
  //커서
    chart.cursor = new am4charts.XYCursor();
	chart.cursor.xAxis = categoryAxis;
	chart.cursor.lineX.disabled = true;
    chart.cursor.lineY.disabled = true;
    chart.cursor.behavior = 'none';
}


/**
 * 버블차트
 * @param chartId
 * @param data
 * @returns
 */
function area_bubble_chart(chartId, data, titleName)
{
	rmLoading(chartId);
	
    //데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    }

    var chart = am4core.create(chartId, am4charts.XYChart);
    //maxX value set
    let maxX = 190 //data[0].maxX[1].toFixed(2);
    let maxY = 30 //data[0].maxY[1].toFixed(2);
	chart.data = data;
    
    var valueAxisX = chart.xAxes.push(new am4charts.ValueAxis());
    valueAxisX.renderer.minGridDistance = 10;
    valueAxisX.min = -maxX * 1.2 //-120;
    valueAxisX.max = maxX * 1.2 //120;
    valueAxisX.renderer.labels.template.disabled = true;
    valueAxisX.tooltip.disabled = true;
//    valueAxisX.fontSize = 13;//fontSize>>
    
    var valueAxisY = chart.yAxes.push(new am4charts.ValueAxis());
    valueAxisY.renderer.inside = true;
    valueAxisY.renderer.minGridDistance = 10;
    valueAxisY.min = -maxY * 1.2 //-120;
    valueAxisY.max = maxY * 1.2 //120;
    valueAxisY.renderer.labels.template.disabled = true;
    valueAxisY.fontSize = 13;//fontSize>>
    valueAxisY.tooltip.disabled = true;
    valueAxisY.focusable = false;
    
    //X축 Line bold
    var rangeX = valueAxisX.axisRanges.create();
    rangeX.value = 0;
    rangeX.tick.location = 1;
    rangeX.grid.location = 1;
    rangeX.grid.strokeOpacity = 0.5;
    rangeX.grid.strokeWidth = 2;
    
    //Y축 Line bold
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.value = 0;
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;

    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = maxY * 0.6 //90;
    rangeY.label.text = "[bold]체류형";
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 13;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -maxY * 1.2 //-120;
    rangeY.label.text = "[bold]체험형";
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 13;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = maxY * 0.6//90;
    rangeY.label.text = "[bold]휴식형";
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 13;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -maxY * 1.2//-120;
    rangeY.label.text = "[bold]경유형";
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 13;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = 0;
//    rangeY.label.text = "체류시간(분)";
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -120;
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;
//    rangeY.label.text = "숙박 관광객 비율";
    rangeY.label.align = "center";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    
    rangeY.label.tooltip = '';
    
    var series = chart.series.push(new am4charts.LineSeries());//시군구
    series.dataFields.valueX = "x";
    series.dataFields.valueY = "y";
    series.dataFields.value = "value";
    series.strokeOpacity = 0;
    series.sequencedInterpolation = true;
    series.tooltip.pointerOrientation = "vertical";
    series.name = data[0].name;
    series.fill = am4core.color("#F0F0F0");
    
    var bullet = series.bullets.push(new am4charts.CircleBullet());
    bullet.fill = am4core.color("#43b8e4");
    bullet.propertyFields.fill = "color";
    bullet.stroke = am4core.color("#ffffff");
    bullet.hiddenState.properties.opacity = 0;
//    bullet.tooltipText = "x:{valueX}, y:{valueY}";
    
    series.heatRules.push({ target: bullet.circle, min: 10, max: 15, property: "radius" });

    var series2 = chart.series.push(new am4charts.LineSeries()); //시도
    series2.dataFields.valueX = "x2";
    series2.dataFields.valueY = "y2";
    series2.dataFields.value = "value2";
    series2.strokeOpacity = 0;
    series2.sequencedInterpolation = true;
    series2.tooltip.pointerOrientation = "vertical";
    series2.name = data[0].name2;
    
    var bullet2 = series2.bullets.push(new am4charts.CircleBullet());
    bullet2.fill = am4core.color("#ff8549");
    bullet2.propertyFields.fill = "color";
    bullet2.stroke = am4core.color("#ffffff");
    bullet2.hiddenState.properties.opacity = 0;
//    bullet2.tooltipText = "x:{valueX}, y:{valueY}";

    series2.heatRules.push({ target: bullet2.circle, min: 10, max: 15, property: "radius" });

    var series3 = chart.series.push(new am4charts.LineSeries()); //전국(중앙)
    series3.dataFields.valueX = 'x0';
    series3.dataFields.valueY = 'y0';
    series3.dataFields.value = 'value0';
    series3.strokeOpacity = 0;
    series3.sequencedInterpolation = true;
    series3.tooltip.pointerOrientation = "vertical";
    series3.name = data[0].name0;
    
    var bullet3 = series3.bullets.push(new am4charts.CircleBullet());
    bullet3.fill = am4core.color("#000");
    bullet3.propertyFields.fill = "color";
    bullet3.stroke = am4core.color("#ffffff");
    bullet3.hiddenState.properties.opacity = 0;
//    bullet2.tooltipText = "x:{valueX}, y:{valueY}";

    series3.heatRules.push({ target: bullet3.circle, min: 5, max: 5, property: "radius" });
    
 // Add legend
    chart.legend = new am4charts.Legend();
    chart.legend.fontSize = 13;
    chart.legend.position = "bottom";
    chart.legend.contentAlign = 'left'
    return chart;
}

function area_bubble_chart2(chartId, data, titleName)
{
	rmLoading(chartId);
	
    //데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    }


    var maxValue = 0;
    var minValue = 0;
    var axsValue = 0;
    var stdValueX = 0;
    var stdValueY = 0;
    var stdMaxValue = 0;

    // 데이터 그룹별 구성
    $.each(data, function (index, item)
    {
    	if (item.y <= minValue) {
    		minValue = item.y;
    	}     	
    	
    	if (item.y >= maxValue) {
    		maxValue = item.y;
    	}
    	
    	if (item.y2 <= minValue) {
    		minValue = item.y2;
    	}     	
    	
    	if (item.y2 >= maxValue) {
    		maxValue = item.y2;
    	}

    });	
    if (Math.abs(maxValue) <  Math.abs(minValue)){
    	stdValueY = (Math.abs(minValue)+1) 
    } else {
    	stdValueY = (Math.abs(maxValue)+1)   	
    }
    maxValue = 0;
    minValue = 0;

    $.each(data, function (index, item)
    {
    	if (item.x <= minValue) {
    		minValue = item.x;
    	}     	
    	
    	if (item.x >= maxValue) {
    		maxValue = item.x;
    	}
    	
    	if (item.x2 <= minValue) {
    		minValue = item.x2;
    	}     	
    	
    	if (item.x2 >= maxValue) {
    		maxValue = item.x2;
    	}
    });	
    if (Math.abs(maxValue) <  Math.abs(minValue)){
    	stdValueX = (Math.abs(minValue)+1) 
    } else {
    	stdValueX = (Math.abs(maxValue)+1)   	
    }
    
    if (Math.abs(stdValueX) <  Math.abs(stdValueY)){
    	stdMaxValue = (Math.abs(stdValueY)+1) 
    } else {
    	stdMaxValue = (Math.abs(stdValueX)+1)   	
    }
        
    
    var pattern = new am4core.LinePattern();
    pattern.width = 5;
    pattern.height = 5;
    pattern.stroke = am4core.color("#ff8549");
    pattern.strokeWidth = 2;
    pattern.rotation = 45;
    pattern.fill = am4core.color("#ff8549");   
    
	//am4core.createDeferred( function(){
		var el = document.getElementById(chartId);
		if (el != null) {
			el.classList.add("loading");
		}
		
		maybeDisposeChart(chartId);
		chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	//	return chartReg[chartId];
	//}).then(function(chart){});
	//chartReg[chartId].dispatchImmediately('ready');
	
	chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
		chartReg[chartId].zoomOutButton.dispatchImmediately('hit');
	});
	chartReg[chartId].events.on("ready", function(ev){
	});
	
    //chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);	
    //maxX value set
    let maxX = 190 //data[0].maxX[1].toFixed(2);
    let maxY = 30 //data[0].maxY[1].toFixed(2);
	chartReg[chartId].data = data;
    
    var valueAxisX = chartReg[chartId].xAxes.push(new am4charts.ValueAxis());
    valueAxisX.renderer.minGridDistance = 10;
    valueAxisX.min = -stdValueX;//-maxX * 1.2 //-120;
    valueAxisX.max = stdValueX;//maxX * 1.2 //120;
    valueAxisX.renderer.labels.template.disabled = true;
    valueAxisX.tooltip.disabled = true;
//    valueAxisX.fontSize = 13;//fontSize>>
    
    var valueAxisY = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxisY.renderer.inside = true;
    valueAxisY.renderer.minGridDistance = 10;
    valueAxisY.min = -stdValueY; // -maxY * 1.2 //-120;
    valueAxisY.max = stdValueY; //maxY * 1.2 //120;
    valueAxisY.renderer.labels.template.disabled = true;
    valueAxisY.fontSize = 13;//fontSize>>
    valueAxisY.tooltip.disabled = true;
    valueAxisY.focusable = false;
    
    //X축 Line bold
    var rangeX = valueAxisX.axisRanges.create();
    rangeX.value = 0;
    rangeX.tick.location = 1;
    rangeX.grid.location = 1;
    rangeX.grid.strokeOpacity = 0.5;
    rangeX.grid.strokeWidth = 2;
    
    //Y축 Line bold
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.value = 0;
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;

    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = maxY * 0.6 //90;
    rangeY.label.text = "[bold]체류형";
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 13;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -maxY * 1.2 //-120;
    rangeY.label.text = "[bold]체험형";
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 13;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = maxY * 0.6//90;
    rangeY.label.text = "[bold]휴식형";
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 13;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -maxY * 1.2//-120;
    rangeY.label.text = "[bold]경유형";
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 13;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = 0;
//    rangeY.label.text = "체류시간(분)";
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -120;
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;
//    rangeY.label.text = "숙박 관광객 비율";
    rangeY.label.align = "center";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    
    rangeY.label.tooltip = '';
    
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = 0;
    rangeY.label.text = "평균 체류시간(긺) ▶";
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.sequencedInterpolation = true;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = 0;
    rangeY.label.text = "◀ 평균 체류시간(짧음)";
    rangeY.label.dx = 0;
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;    
    rangeY.sequencedInterpolation = true;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -stdValueY+(stdValueY*50/100);
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;
    rangeY.label.text = "▼ 평균 숙박일수(적음)";
    rangeY.label.align = "center";
    rangeY.label.verticalCenter = "bottom";
    rangeY.label.dx = 60;
    rangeY.label.dy = 60;
    rangeY.grid.strokeOpacity = 0;
    rangeY.sequencedInterpolation = true;

    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = stdValueY-(stdValueY*50/100);
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;
    rangeY.label.text = "▲ 평균 숙박일수(많음)";
    rangeY.label.align = "center";
    rangeY.label.verticalCenter = "top";
    rangeY.label.dx = 60;
    rangeY.label.dy = -60;
    rangeY.grid.strokeOpacity = 0;
    rangeY.sequencedInterpolation = true;    
/*
    var series3 = chartReg[chartId].series.push(new am4charts.LineSeries()); //전국(중앙) 
    series3.dataFields.valueX = 'x0';
    series3.dataFields.valueY = 'y0';
    series3.dataFields.value = 'value0';
    series3.strokeOpacity = 0;
    series3.sequencedInterpolation = true;
    series3.tooltip.pointerOrientation = "vertical";
    series3.name = '일반형(중심범위)';
    
    var bullet3 = series3.bullets.push(new am4charts.CircleBullet());
    bullet3.fill = am4core.color("#ffa513");
    bullet3.propertyFields.fill = "color";
    bullet3.stroke = am4core.color("#ffffff");
    bullet3.hiddenState.properties.opacity = -3;
//    bullet2.tooltipText = "x:{valueX}, y:{valueY}";

    series3.heatRules.push({ target: bullet3.circle, min: 25, max: 25, property: "radius" });    */
    
    var series = chartReg[chartId].series.push(new am4charts.LineSeries());//시군구
    series.dataFields.valueX = "x";
    series.dataFields.valueY = "y";
    series.dataFields.value = "value";
    series.strokeOpacity = 0;
    series.sequencedInterpolation = true;
    series.tooltip.pointerOrientation = "vertical";
    series.name = data[0].name;
    series.fill = am4core.color("#F0F0F0");
    
    var bullet = series.bullets.push(new am4charts.CircleBullet());
    bullet.fill = am4core.color("#43b8e4");
    bullet.propertyFields.fill = "color";
    bullet.stroke = am4core.color("#ffffff");
    bullet.hiddenState.properties.opacity = 0;
//    bullet.tooltipText = "x:{valueX}, y:{valueY}";
    
    series.heatRules.push({ target: bullet.circle, min: 10, max: 15, property: "radius" });

    var series2 = chartReg[chartId].series.push(new am4charts.LineSeries()); //시도
    series2.dataFields.valueX = "x2";
    series2.dataFields.valueY = "y2";
    series2.dataFields.value = "value2";
    series2.strokeOpacity = 0;
    series2.sequencedInterpolation = true;
    series2.tooltip.pointerOrientation = "vertical";
    series2.name = data[0].name2;  
    
    var bullet2 = series2.bullets.push(new am4charts.CircleBullet());
    bullet2.fill = am4core.color("#ff8549");
    bullet2.propertyFields.fill = "color";
    bullet2.stroke = am4core.color("#ffffff");
    bullet2.hiddenState.properties.opacity = 0;
//    bullet2.tooltipText = "x:{valueX}, y:{valueY}";
    bullet2.hoverOnFocus = true;
    bullet2.fill = pattern;
    
    series2.heatRules.push({ target: bullet2.circle, min: 10, max: 15, property: "radius" });

    
 // Add legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.fontSize = 13;
    chartReg[chartId].legend.position = "top";
    chartReg[chartId].legend.contentAlign = 'left'
    return chartReg[chartId];
}


function area_bubble_chart3(chartId, data, titleName)
{
	rmLoading(chartId);
	
    //데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    }

    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    
    

    var maxValue = 0;
    var minValue = 0;
    var axsValue = 0;
    var stdValueY = 0;

    // 데이터 그룹별 구성
    $.each(data, function (index, item)
    {
    	minValue = item.y;
    	maxValue = item.y;
    	for(var i= 0;i<4;i++){
    		
        	if (item.y <= minValue) {
        		minValue = item.y;
        	}
        	if (item.y1 <= minValue) {
        		minValue = item.y1;
        	}     	
        	if (item.y2 <= minValue) {
        		minValue = item.y2;
        	}     	
        	if (item.y3 <= minValue) {
        		minValue = item.y3;
        	}     	    	
        	
        	if (item.y >= maxValue) {
        		maxValue = item.y;
        	}
        	if (item.y1 >= maxValue) {
        		maxValue = item.y1;
        	}
        	if (item.y2 >= maxValue) {
        		maxValue = item.y2;
        	}
        	if (item.y3 >= maxValue) {
        		maxValue = item.y3;
        	}
    	}

    });	
    if (Math.abs(maxValue) <  Math.abs(minValue)){
    	stdValueY = (Math.abs(minValue)+1) 
    } else {
    	stdValueY = (Math.abs(maxValue)+1)   	
    }
    
    
    //maxX value set
    let maxX = 190 //data[0].maxX[1].toFixed(2);
    let maxY = stdValueY //data[0].maxY[1].toFixed(2);
	chartReg[chartId].data = data;
    
    var valueAxisX = chartReg[chartId].xAxes.push(new am4charts.ValueAxis());
    valueAxisX.renderer.minGridDistance = 10;
    valueAxisX.min = -maxX * 1.2 //-120;
    valueAxisX.max = maxX * 1.2 //120;
    valueAxisX.renderer.labels.template.disabled = true;
    valueAxisX.tooltip.disabled = true;
//    valueAxisX.fontSize = 12;//fontSize>>
    
    var valueAxisY = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxisY.renderer.inside = true;
    valueAxisY.renderer.minGridDistance = 10;
    valueAxisY.min = -maxY * 1.2 //-120;
    valueAxisY.max = maxY * 1.2 //120;
    valueAxisY.renderer.labels.template.disabled = true;
    valueAxisY.fontSize = 12;//fontSize>>
    valueAxisY.tooltip.disabled = true;
    valueAxisY.focusable = false;
    
    //X축 Line bold
    var rangeX = valueAxisX.axisRanges.create();
    rangeX.value = 0;
    rangeX.tick.location = 1;
    rangeX.grid.location = 1;
    rangeX.grid.strokeOpacity = 0.5;
    rangeX.grid.strokeWidth = 2;
    
    //Y축 Line bold
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.value = 0;
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;
    rangeY.sequencedInterpolation = true;

    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = stdValueY-10;
    rangeY.label.text = "[bold]체류형";
    rangeY.label.dx = -100;
    rangeY.label.fill = am4core.color("#939393");
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 18;
    rangeY.sequencedInterpolation = true;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -stdValueY+5; //-120;
    rangeY.label.text = "[bold]체험형";
    rangeY.label.dx = -100;
    rangeY.label.fill = am4core.color("#939393");
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 18;
    rangeY.sequencedInterpolation = true;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = stdValueY-10;
    rangeY.label.text = "[bold]휴식형";
    rangeY.label.dx = 100;
    rangeY.label.fill = am4core.color("#939393");
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 18;
    rangeY.sequencedInterpolation = true;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -stdValueY+5;//-120;
    rangeY.label.dx = 100;
    rangeY.label.text = "[bold]경유형";
    rangeY.label.fill = am4core.color("#939393");
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 18;
    rangeY.sequencedInterpolation = true;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = 0;
    rangeY.label.text = "평균 체류시간(긺) ▶";
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.sequencedInterpolation = true;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = 0;
    rangeY.label.text = "◀ 평균 체류시간(짧음)";
    rangeY.label.dx = 0;
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;    
    rangeY.sequencedInterpolation = true;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -stdValueY+(stdValueY*26/100);
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;
    rangeY.label.text = "▼ 평균 숙박일수(적음)";
    rangeY.label.align = "center";
    rangeY.label.verticalCenter = "bottom";
    rangeY.label.dx = 60;
    rangeY.label.dy = 60;
    rangeY.grid.strokeOpacity = 0;
    rangeY.sequencedInterpolation = true;

    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = stdValueY-(stdValueY*26/100);
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;
    rangeY.label.text = "▲ 평균 숙박일수(많음)";
    rangeY.label.align = "center";
    rangeY.label.verticalCenter = "top";
    rangeY.label.dx = 60;
    rangeY.label.dy = -60;
    rangeY.grid.strokeOpacity = 0;
    rangeY.sequencedInterpolation = true;

    
    
    
    rangeY.label.tooltip = '';
    
    

    var series = chartReg[chartId].series.push(new am4charts.LineSeries());//시군구
    series.dataFields.valueX = "x";
    series.dataFields.valueY = "y";
    series.dataFields.value = "value";
    series.strokeOpacity = 0;
    series.sequencedInterpolation = true;
    series.tooltip.pointerOrientation = "vertical";
    series.name = data[0].name;
    series.fill = am4core.color("#F0F0F0");
    
    var bullet = series.bullets.push(new am4charts.CircleBullet());
    bullet.fill = am4core.color("#4f97e7");
    bullet.propertyFields.fill = "color";
    bullet.stroke = am4core.color("#838383");
    bullet.hiddenState.properties.opacity = 0;
    bullet.tooltipText = "{name}\n평균 체류시간: {time} 분\n평균 숙박일수: {lodg} 일";
//    bullet.tooltipText = "x:{valueX}, y:{valueY}";
    
    series.heatRules.push({ target: bullet.circle, min: 6, max: 6, property: "radius" });

    var series2 = chartReg[chartId].series.push(new am4charts.LineSeries()); //시도
    series2.dataFields.valueX = "x1";
    series2.dataFields.valueY = "y1";
    series2.dataFields.value = "value1";
    series2.strokeOpacity = 0;
    series2.sequencedInterpolation = true;
    series2.tooltip.pointerOrientation = "vertical";
    series2.name = data[0].name1;
    
    var bullet2 = series2.bullets.push(new am4charts.CircleBullet());
    bullet2.fill = am4core.color("#ff8549");
    bullet2.propertyFields.fill = "color";
    bullet2.stroke = am4core.color("#838383");
    bullet2.hiddenState.properties.opacity = 0;
    bullet2.tooltipText = "{name1}\n평균 체류시간: {time1} 분\n평균 숙박일수: {lodg1} 일";
//    bullet2.tooltipText = "x:{valueX}, y:{valueY}";

    series2.heatRules.push({ target: bullet2.circle, min: 6, max: 6, property: "radius" });

    var series3 = chartReg[chartId].series.push(new am4charts.LineSeries()); //전국(중앙)
    series3.dataFields.valueX = 'x2';
    series3.dataFields.valueY = 'y2';
    series3.dataFields.value = 'value2';
    series3.strokeOpacity = 0;
    series3.sequencedInterpolation = true;
    series3.tooltip.pointerOrientation = "vertical";
    series3.name = data[0].name2;
    
    var bullet3 = series3.bullets.push(new am4charts.CircleBullet());
    bullet3.fill = am4core.color("#cc6600");
    bullet3.propertyFields.fill = "color";
    bullet3.stroke = am4core.color("#838383");
    bullet3.hiddenState.properties.opacity = 0;
    bullet3.tooltipText = "{name2}\n평균 체류시간: {time2} 분\n평균 숙박일수: {lodg2} 일";
//    bullet2.tooltipText = "x:{valueX}, y:{valueY}";

    series3.heatRules.push({ target: bullet3.circle, min: 6, max: 6, property: "radius" });
    
    var series4 = chartReg[chartId].series.push(new am4charts.LineSeries()); //전국(중앙)
    series4.dataFields.valueX = 'x3';
    series4.dataFields.valueY = 'y3';
    series4.dataFields.value = 'value3';
    series4.strokeOpacity = 0;
    series4.sequencedInterpolation = true;
    series4.tooltip.pointerOrientation = "vertical";
    series4.name  = data[0].name3;
    
    var bullet4 = series4.bullets.push(new am4charts.CircleBullet());
    bullet4.fill = am4core.color("#ddfa49");
    bullet4.propertyFields.fill = "color";
    bullet4.stroke = am4core.color("#838383");
    bullet4.hiddenState.properties.opacity = 0;
    bullet4.tooltipText = "{name3}\n평균 체류시간: {time3} 분\n평균 숙박일수: {lodg3} 일";
//    bullet2.tooltipText = "x:{valueX}, y:{valueY}";

    series4.heatRules.push({ target: bullet4.circle, min: 6, max: 6, property: "radius" });       
      
    
 // Add legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.fontSize = 13;
    chartReg[chartId].legend.position = "right";
    chartReg[chartId].legend.contentAlign = 'left'
    return chartReg[chartId];
}

function area_bubble_chart_sido(chartId, data, titleName)
{
	rmLoading(chartId);
	
    //데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    }

    var maxValue = 0;
    var minValue = 0;
    var axsValue = 0;
    var stdValueX = 0;
    var stdValueY = 0;
    var stdMaxValue = 0;

    // 데이터 그룹별 구성
    $.each(data, function (index, item)
    {
    	if (item.y <= minValue) {
    		minValue = item.y;
    	}     	
    	
    	if (item.y >= maxValue) {
    		maxValue = item.y;
    	}
    	
    	if (item.y2 <= minValue) {
    		minValue = item.y2;
    	}     	
    	
    	if (item.y2 >= maxValue) {
    		maxValue = item.y2;
    	}

    });	
    if (Math.abs(maxValue) <  Math.abs(minValue)){
    	stdValueY = (Math.abs(minValue)+1) 
    } else {
    	stdValueY = (Math.abs(maxValue)+1)   	
    }
    maxValue = 0;
    minValue = 0;

    $.each(data, function (index, item)
    {
    	if (item.x <= minValue) {
    		minValue = item.x;
    	}     	
    	
    	if (item.x >= maxValue) {
    		maxValue = item.x;
    	}
    	
    	if (item.x2 <= minValue) {
    		minValue = item.x2;
    	}     	
    	
    	if (item.x2 >= maxValue) {
    		maxValue = item.x2;
    	}
    });	
    if (Math.abs(maxValue) <  Math.abs(minValue)){
    	stdValueX = (Math.abs(minValue)+1) 
    } else {
    	stdValueX = (Math.abs(maxValue)+1)   	
    }
    
    if (Math.abs(stdValueX) <  Math.abs(stdValueY)){
    	stdMaxValue = (Math.abs(stdValueY)+1) 
    } else {
    	stdMaxValue = (Math.abs(stdValueX)+1)   	
    }
        
    
    var pattern = new am4core.LinePattern();
    pattern.width = 5;
    pattern.height = 5;
    pattern.stroke = am4core.color("#43b8e4");
    pattern.strokeWidth = 2;
    pattern.rotation = 45;
    pattern.fill = am4core.color("#43b8e4");
    
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    //maxX value set
    let maxX = 190 //data[0].maxX[1].toFixed(2);
    let maxY = 30 //data[0].maxY[1].toFixed(2);
	chartReg[chartId].data = data;
    
    var valueAxisX = chartReg[chartId].xAxes.push(new am4charts.ValueAxis());
    valueAxisX.renderer.minGridDistance = 10;
    valueAxisX.min = -stdValueX;//-maxX * 1.2 //-120;
    valueAxisX.max = stdValueX;//maxX * 1.2 //120;
    valueAxisX.renderer.labels.template.disabled = true;
    valueAxisX.tooltip.disabled = true;
//    valueAxisX.fontSize = 13;//fontSize>>
    
    var valueAxisY = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxisY.renderer.inside = true;
    valueAxisY.renderer.minGridDistance = 10;
    valueAxisY.min = -stdValueY;//-maxY * 1.2 //-120;
    valueAxisY.max = stdValueY;//maxY * 1.2 //120;
    valueAxisY.renderer.labels.template.disabled = true;
    valueAxisY.fontSize = 13;//fontSize>>
    valueAxisY.tooltip.disabled = true;
    valueAxisY.focusable = false;
    
    //X축 Line bold
    var rangeX = valueAxisX.axisRanges.create();
    rangeX.value = 0;
    rangeX.tick.location = 1;
    rangeX.grid.location = 1;
    rangeX.grid.strokeOpacity = 0.5;
    rangeX.grid.strokeWidth = 2;
    
    //Y축 Line bold
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.value = 0;
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;

    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = maxY * 0.6 //90;
    rangeY.label.text = "[bold]체류형";
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 13;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -maxY * 1.2 //-120;
    rangeY.label.text = "[bold]체험형";
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 13;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = maxY * 0.6//90;
    rangeY.label.text = "[bold]휴식형";
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 13;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -maxY * 1.2//-120;
    rangeY.label.text = "[bold]경유형";
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 13;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = 0;
//    rangeY.label.text = "체류시간(분)";
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -120;
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;
//    rangeY.label.text = "숙박 관광객 비율";
    rangeY.label.align = "center";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    
    rangeY.label.tooltip = '';

    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = 0;
    rangeY.label.text = "평균 체류시간(긺) ▶";
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.sequencedInterpolation = true;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = 0;
    rangeY.label.text = "◀ 평균 체류시간(짧음)";
    rangeY.label.dx = 0;
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;    
    rangeY.sequencedInterpolation = true;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -stdValueY+(stdValueY*50/100);
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;
    rangeY.label.text = "▼ 평균 숙박일수(적음)";
    rangeY.label.align = "center";
    rangeY.label.verticalCenter = "bottom";
    rangeY.label.dx = 60;
    rangeY.label.dy = 60;
    rangeY.grid.strokeOpacity = 0;
    rangeY.sequencedInterpolation = true;

    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = stdValueY-(stdValueY*50/100);
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;
    rangeY.label.text = "▲ 평균 숙박일수(많음)";
    rangeY.label.align = "center";
    rangeY.label.verticalCenter = "top";
    rangeY.label.dx = 60;
    rangeY.label.dy = -60;
    rangeY.grid.strokeOpacity = 0;
    rangeY.sequencedInterpolation = true;       
/*
    var series3 = chartReg[chartId].series.push(new am4charts.LineSeries()); //전국(중앙) 
    series3.dataFields.valueX = 'x0';
    series3.dataFields.valueY = 'y0';
    series3.dataFields.value = 'value0';
    series3.strokeOpacity = 0;
    series3.sequencedInterpolation = true;
    series3.tooltip.pointerOrientation = "vertical";
    series3.name = '일반형(중심범위)';
    
    var bullet3 = series3.bullets.push(new am4charts.CircleBullet());
    bullet3.fill = am4core.color("#ffa513");
    bullet3.propertyFields.fill = "color";
    bullet3.stroke = am4core.color("#ffffff");
    bullet3.hiddenState.properties.opacity = -3;
//    bullet2.tooltipText = "x:{valueX}, y:{valueY}";

    series3.heatRules.push({ target: bullet3.circle, min: 25, max: 25, property: "radius" });    
    */
    var series = chartReg[chartId].series.push(new am4charts.LineSeries());//시군구
    series.dataFields.valueX = "x";
    series.dataFields.valueY = "y";
    series.dataFields.value = "value";
    series.strokeOpacity = 0;
    series.sequencedInterpolation = true;
    series.tooltip.pointerOrientation = "vertical";
    series.name = data[0].name;
    series.fill = am4core.color("#F0F0F0");
    
    var bullet = series.bullets.push(new am4charts.CircleBullet());
    bullet.fill = am4core.color("#43b8e4");
    bullet.propertyFields.fill = "color";
    bullet.stroke = am4core.color("#ffffff");
    bullet.hiddenState.properties.opacity = 0;
//    bullet.tooltipText = "x:{valueX}, y:{valueY}";
    bullet.hoverOnFocus = true;
    bullet.fill = pattern;   
    
    series.heatRules.push({ target: bullet.circle, min: 10, max: 15, property: "radius" });

/*    var series2 = chartReg[chartId].series.push(new am4charts.LineSeries()); //시도
    series2.dataFields.valueX = "x2";
    series2.dataFields.valueY = "y2";
    series2.dataFields.value = "value2";
    series2.strokeOpacity = 0;
    series2.sequencedInterpolation = true;
    series2.tooltip.pointerOrientation = "vertical";
    series2.name = data[0].name2;
    
    var bullet2 = series2.bullets.push(new am4charts.CircleBullet());
    bullet2.fill = am4core.color("#ff8549");
    bullet2.propertyFields.fill = "color";
    bullet2.stroke = am4core.color("#ffffff");
    bullet2.hiddenState.properties.opacity = 0; 

    series2.heatRules.push({ target: bullet2.circle, min: 10, max: 15, property: "radius" });*/

    
 // Add legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.fontSize = 13;
    chartReg[chartId].legend.position = "top";
    chartReg[chartId].legend.contentAlign = 'left'
    return chartReg[chartId];
}

function area_XYChart_Main(chartId, data, unit, homeTxt)
{
	rmLoading(chartId);
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    }
    

    var maxValue = 0;
    var minValue = 0;
    var axsValue = 0;
    var stdValueX = 0;
    var stdValueY = 0;
    var stdMaxValue = 0;

    // 데이터 그룹별 구성
    $.each(data, function (index, item)
    {
    	if (item.y <= minValue) {
    		minValue = item.y;
    	}     	
    	
    	if (item.y >= maxValue) {
    		maxValue = item.y;
    	}
    	
    	if (item.y2 <= minValue) {
    		minValue = item.y2;
    	}     	
    	
    	if (item.y2 >= maxValue) {
    		maxValue = item.y2;
    	}

    });	
    if (Math.abs(maxValue) <  Math.abs(minValue)){
    	stdValueY = (Math.abs(minValue)+1) 
    } else {
    	stdValueY = (Math.abs(maxValue)+1)   	
    }
    maxValue = 0;
    minValue = 0;

    $.each(data, function (index, item)
    {
    	if (item.x <= minValue) {
    		minValue = item.x;
    	}     	
    	
    	if (item.x >= maxValue) {
    		maxValue = item.x;
    	}
    	
    	if (item.x2 <= minValue) {
    		minValue = item.x2;
    	}     	
    	
    	if (item.x2 >= maxValue) {
    		maxValue = item.x2;
    	}
    });	
    if (Math.abs(maxValue) <  Math.abs(minValue)){
    	stdValueX = (Math.abs(minValue)+1) 
    } else {
    	stdValueX = (Math.abs(maxValue)+1)   	
    }
    
    if (Math.abs(stdValueX) <  Math.abs(stdValueY)){
    	stdMaxValue = (Math.abs(stdValueY)+1) 
    } else {
    	stdMaxValue = (Math.abs(stdValueX)+1)   	
    }
        
    
    var pattern = new am4core.LinePattern();
    pattern.width = 5;
    pattern.height = 5;
    pattern.stroke = am4core.color("#43b8e4");
    pattern.strokeWidth = 2;
    pattern.rotation = 45;
    pattern.fill = am4core.color("#43b8e4");
    if (chartReg[chartId]) {
    	
//    	chartReg[chartId].dispose();
//    	delete chartReg[chartId];
    	chartReg[chartId].data = data;
//    	
//    	chartReg[chartId].invalidateData();
    	
    	// 기존 시도 시리즈를 삭제함(지역변경)
    	chartReg[chartId].series.removeIndex(1);
    	// 선택한 시도
        var series2 = chartReg[chartId].series.push(new am4charts.LineSeries()); //
        series2.dataFields.valueX = "x2";
        series2.dataFields.valueY = "y2";
        series2.dataFields.value = "value2";
        series2.strokeOpacity = 0;
        series2.sequencedInterpolation = true;
        series2.tooltip.pointerOrientation = "vertical";
//        series2.name = data[17].name2;
        series2.name = data[17].name2;
        
//        console.log(data);
        var bullet2 = series2.bullets.push(new am4charts.CircleBullet());
        bullet2.fill = am4core.color("#FF8549");
        bullet2.propertyFields.fill = am4core.color("#000000");
        bullet2.stroke = am4core.color("#626262");
        bullet2.hiddenState.properties.opacity = 0;
        bullet2.tooltipText = "{name2}\n평균 체류시간: {time} 분\n평균 숙박일수: {lodg} 일";
//        bullet2.tooltipText = "x:{valueX}, y:{valueY}";
        

        series2.heatRules.push({ target: bullet2.circle, min: 6, max: 6, property: "radius" });
    	return chartReg[chartId];
    }
    
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    // var chart = am4core.create(chartId, am4charts.XYChart);
    
    var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
    
    let maxX = 190 //data[0].maxX[1].toFixed(2);
    let maxY = 30 //data[0].maxY[1].toFixed(2);
	chartReg[chartId].data = data;
    //numberFormatter = new am4core.NumberFormatter();
    chartReg[chartId].numberFormatter.numberFormat = '#,###';
    var valueAxisX = chartReg[chartId].xAxes.push(new am4charts.ValueAxis());
    valueAxisX.renderer.minGridDistance = 10;
    valueAxisX.min = -stdValueX;//-maxX;// * 1.2 //-120;
    valueAxisX.max = stdValueX;//maxX;// * 1.2 //120;
    valueAxisX.renderer.labels.template.disabled = true;
    valueAxisX.tooltip.disabled = true;

//    valueAxisX.fontSize = 13;//fontSize>>
    
    var valueAxisY = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxisY.renderer.inside = true;
    valueAxisY.renderer.minGridDistance = 10;
    valueAxisY.min = -stdValueY;//-maxY;//-maxY * 1.2; //-120;
    valueAxisY.max = stdValueY;//maxY;//maxY * 1.2; //120;
    valueAxisY.renderer.labels.template.disabled = true;
    valueAxisY.fontSize = 13;//fontSize>>
    valueAxisY.tooltip.disabled = true;
    valueAxisY.focusable = false;

    // 좌우 정렬용
	var tleft = 40;
    //X축 Line bold
    var rangeX = valueAxisX.axisRanges.create();
    rangeX.value = 0;
    rangeX.tick.location = 1;
    rangeX.grid.location = 1;
    rangeX.grid.strokeOpacity = 0.5;
    rangeX.grid.strokeWidth = 2;
    
    //Y축 Line bold
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.value = 0;
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;

    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = maxY * 0.2; //90;
    rangeY.label.text = "[bold]체류형";
    rangeY.label.dx = -tleft;
    rangeY.label.fill = am4core.color("#939393");
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 18;
    rangeY.label.interactionsEnabled = false;
    rangeY.visible = false;

    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -16; //-120;
    rangeY.label.text = "[bold]체험형";
    rangeY.label.dx = -tleft;
    rangeY.label.fill = am4core.color("#939393");
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 18;
    rangeY.label.interactionsEnabled = false;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = 6;//90;
    rangeY.label.text = "[bold]휴식형";
    rangeY.label.dx = tleft;
    rangeY.label.fill = am4core.color("#939393");
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 18;
    rangeY.label.interactionsEnabled = false;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -16;//-120;
    rangeY.label.dx = tleft;
    rangeY.label.text = "[bold]경유형";
    rangeY.label.fill = am4core.color("#939393");
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 18;
    rangeY.label.interactionsEnabled = false;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = 0;
    rangeY.label.text = "평균 체류시간(긺) ▶";
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.interactionsEnabled = false;
    rangeY.label.dy = 5;
    rangeY.label.fill = am4core.color("#332323");
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = 0;
    rangeY.label.text = "◀ 평균 체류시간(짧음)";
    rangeY.label.dx = 0;
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;    
    rangeY.label.interactionsEnabled = false;
    rangeY.label.dy = 5;
    rangeY.label.fill = am4core.color("#332323");
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -stdValueY+(stdValueY*50/100);
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;
    rangeY.label.text = "▼ 평균 숙박일수(적음)";
    rangeY.label.align = "center";
    rangeY.label.verticalCenter = "bottom";
    rangeY.label.dx = 60;
    rangeY.label.dy = 45;
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.interactionsEnabled = false;
    rangeY.label.fill = am4core.color("#332323");

    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = stdValueY-(stdValueY*50/100);
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;
    rangeY.label.text = "▲ 평균 숙박일수(많음)";
    rangeY.label.align = "center";
    rangeY.label.verticalCenter = "top";
    rangeY.label.dx = 60;
    rangeY.label.dy = -45;
    rangeY.grid.strokeOpacity = 0;    
    rangeY.label.tooltip = '';
    rangeY.label.interactionsEnabled = false;
    rangeY.label.fill = am4core.color("#332323");
    /* 일반형 제거
	//전국(중앙)
    var series3 = chartReg[chartId].series.push(new am4charts.LineSeries()); 
    series3.dataFields.valueX = 'x0';
    series3.dataFields.valueY = 'y0';
    series3.dataFields.value = 'value0';
    series3.strokeOpacity = 0;
    series3.sequencedInterpolation = true;
    series3.tooltip.pointerOrientation = "vertical";
    series3.name = ''; //'일반형(중심범위)';//data[0].name0;
    
    
  
    var bullet3 = series3.bullets.push(new am4charts.CircleBullet());
    bullet3.fill = am4core.color("#3333FF");
    bullet3.propertyFields.fill = "color";
    bullet3.stroke = am4core.color("#ffffff");
    bullet3.hiddenState.properties.opacity = 0;
    bullet3.fillOpacity = 0.05;
    bullet3.tooltipText = "일반형(중심범위)";

    series3.heatRules.push({ target: bullet3.circle, min: 38, max: 38, property: "radius" });*/
    
	// 선택 외 시도
    var series = chartReg[chartId].series.push(new am4charts.LineSeries());
    series.dataFields.valueX = "x";
    series.dataFields.valueY = "y";
    series.dataFields.value = "value";
    series.strokeOpacity = 0;
    series.sequencedInterpolation = true;
    series.tooltip.pointerOrientation = "vertical";
    series.name = "각 시도";
    /*series.columns.template.hoverOnFocus = true;*/
    var bullet = series.bullets.push(new am4charts.CircleBullet());
    bullet.fill = am4core.color("#43b8e4");
    bullet.propertyFields.fill = "color";
    bullet.stroke = am4core.color("#838383");
    bullet.hiddenState.properties.opacity = 0;
    bullet.tooltipText = "{name}\n평균 체류시간: {time} 분\n평균 숙박일수: {lodg} 일";
    bullet.hoverOnFocus = true;
    bullet.fill = pattern;       
    series.heatRules.push({ target: bullet.circle, min: 6, max: 6, property: "radius" });

	// 선택한 시도
    var series2 = chartReg[chartId].series.push(new am4charts.LineSeries()); //
    series2.dataFields.valueX = "x2";
    series2.dataFields.valueY = "y2";
    series2.dataFields.value = "value2";
    series2.strokeOpacity = 0;
    series2.sequencedInterpolation = true;
    series2.tooltip.pointerOrientation = "vertical";
//    series2.name = data[17].name2;
    series2.name = data[17].name2;
    var bullet2 = series2.bullets.push(new am4charts.CircleBullet());
    bullet2.fill = am4core.color("#FF8549");
    bullet2.propertyFields.fill = am4core.color("#000000");
    bullet2.stroke = am4core.color("#626262");
    bullet2.hiddenState.properties.opacity = 0;
    bullet2.tooltipText = "{name2}\n평균 체류시간: {time} 분\n평균 숙박일수: {lodg} 일";
    bullet2.hoverOnFocus = true;
//    bullet2.tooltipText = "x:{valueX}, y:{valueY}";

    series2.heatRules.push({ target: bullet2.circle, min: 6, max: 6, property: "radius" });


 // Add legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.fontSize = 13;
    chartReg[chartId].legend.position = "bottom";
    chartReg[chartId].legend.contentAlign = 'left';
    
    chartReg[chartId].events.on("beforedatavalidated", function(ev){
    	series2.name = data[17].name2;
//    	console.log("1_"+data[17].name2);
    });
    
    
    chartReg[chartId].events.on("ready", function(ev){
		indicator.hide(0);
    	main.chart_init_01(); // 국내관광소비
    });

    return chartReg[chartId];
	// Themes begin
	//am4core.useTheme(am4themes_animated);
	// Themes end
	
//	var yearData = {};
//	var firstYear = 1950;
//	var lastYear = 2020;
//	
//	for (var year = firstYear; year < lastYear; year++) {
//	  var data = []
//	  yearData[year] = data;
//	
//	  for (var i = 0; i < 16; i++) {
//	    if (year == firstYear) {
//	      data.push({ x: Math.round(Math.random() * 180 - 90), y: Math.round(Math.random() * 140 - 70), radius: Math.round(Math.random() * 1000) });
//	    }
//	    else {
//	      var previous = yearData[year - 1][i];
//	      data.push({ x: previous.x + Math.round(Math.random() * 8 - 4), y: previous.y + Math.round(Math.random() * 8 - 4), radius: Math.abs(previous.radius + Math.round(Math.random() * 200 - 100)) });
//	    }
//	  }
//	}
//	
//	// Create chart instance
//	var chart = am4core.create(chartId, am4charts.XYChart);
//	//chart.cursor = new am4charts.XYCursor();
//	//chart.cursor.behavior = "zoomXY";
//	
//	// Create axes
//	var xAxis = chart.xAxes.push(new am4charts.ValueAxis());
//	xAxis.min = -100;
//	xAxis.max = 100;
//	xAxis.keepSelection = true;
//	xAxis.renderer.grid.template.above = true;
//	xAxis.hidden = true;
//	xAxis.visible = false;
//	//xAxis.isHidden = true;
//	
//	var yAxis = chart.yAxes.push(new am4charts.ValueAxis());
//	yAxis.min = -100;
//	yAxis.max = 100;
//	yAxis.keepSelection = true;
//	yAxis.renderer.grid.template.above = true;
//	yAxis.hidden = true;
//	yAxis.visible = false;
//	yAxis.showTooltipAtPosition(0);
//	//yAxis.isHidden = true;
//	
//    let maxX = 190 //data[0].maxX[1].toFixed(2);
//    let maxY = 30 //data[0].maxY[1].toFixed(2);
//    var rangeY = yAxis.axisRanges.create();
//    rangeY.label.disabled = false;
//    rangeY.value = maxY * 0.8 //90;
//    rangeY.label.text = "[bold]체류형";
//    rangeY.label.align = "right";
//    rangeY.label.verticalCenter = "bottom";
//    rangeY.grid.strokeOpacity = 0;
//    rangeY.label.fontSize = 13;
//	// Create color series
//	// top left
//	var series1 = chart.series.push(new am4charts.LineSeries());
//	series1.dataFields.valueX = "ax";
//	series1.dataFields.valueY = "ay";
//	series1.strokeOpacity = 1;
//	series1.fillOpacity = 1;
//	series1.ignoreMinMax = true;
//	series1.fill = am4core.color("#FFFFFF");
//	series1.data = [{
//	  "ax": -1000,
//	  "ay": 0
//	}, {
//	  "ax": 0,
//	  "ay": 0
//	}, {
//	  "ax": 0,
//	  "ay": 1000
//	}, {
//	  "ax": -1000,
//	  "ay": 1000
//	}]
//	
//	// bottom left
//	var series2 = chart.series.push(new am4charts.LineSeries());
//	series2.dataFields.valueX = "ax";
//	series2.dataFields.valueY = "ay";
//	series2.strokeOpacity = 1;
//	series2.ignoreMinMax = true;
//	series2.fill = am4core.color("#F0F0F0");
//	series2.fillOpacity = 1;
//	series2.data = [{
//	  "ax": -1000,
//	  "ay": 0
//	}, {
//	  "ax": 0,
//	  "ay": 0
//	}, {
//	  "ax": 0,
//	  "ay": -1000
//	}, {
//	  "ax": -1000,
//	  "ay": -1000
//	}]
//	
//	// bottom right
//	var series3 = chart.series.push(new am4charts.LineSeries());
//	series3.dataFields.valueX = "ax";
//	series3.dataFields.valueY = "ay";
//	series3.strokeOpacity = 1;
//	series3.fill = am4core.color("#FFFFFF");
//	series3.ignoreMinMax = true;
//	series3.fillOpacity = 1;
//	series3.data = [{
//	  "ax": 1000,
//	  "ay": 0
//	}, {
//	  "ax": 0,
//	  "ay": 0
//	}, {
//	  "ax": 0,
//	  "ay": -1000
//	}, {
//	  "ax": 1000,
//	  "ay": -1000
//	}]
//	
//	// top right
//	var series4 = chart.series.push(new am4charts.LineSeries());
//	series4.dataFields.valueX = "ax";
//	series4.dataFields.valueY = "ay";
//	series4.strokeOpacity = 1;
//	series4.fill = am4core.color("#F0F0F0");
//	series4.ignoreMinMax = true;
//	series4.fillOpacity = 1
//	series4.data = [{
//	  "ax": 1000,
//	  "ay": 0
//	}, {
//	  "ax": 0,
//	  "ay": 0
//	}, {
//	  "ax": 0,
//	  "ay": 1000
//	}, {
//	  "ax": 1000,
//	  "ay": 1000
//	}]
//	
//	
//	
//	// bubble series
//	
//	var series = chart.series.push(new am4charts.LineSeries());
//	series.dataFields.valueX = "x";
//	series.dataFields.valueY = "y";
//	series.dataFields.value = "radius";
//	series.strokeOpacity = 0;
//	
//	
//	var bullet = series.bullets.push(new am4core.Circle());
//	bullet.fill = am4core.color("#FF8549");
////	bullet.strokeOpacity = 1;
//	bullet.strokeWidth = 2;
////	bullet.fillOpacity = 0.5;
//	bullet.stroke = am4core.color("#ffffff");
//	bullet.hiddenState.properties.opacity = 0;
//	//bullet.tooltipText = "value:{value.value} x:{valueX.value} y:{valueY.value}";
//	
//	/*
//	bullet.events.on("over", function(event) {
//	  var target = event.target;
//	  chart.cursor.triggerMove({ x: target.pixelX, y: target.pixelY }, "hard");
//	  chart.cursor.lineX.y = target.pixelY;
//	  chart.cursor.lineY.x = target.pixelX - chart.plotContainer.pixelWidth;
//	  xAxis.tooltip.disabled = false;
//	  yAxis.tooltip.disabled = false;
//	})
//	*/
//	/*
//	bullet.events.on("out", function(event) {
//	  chart.cursor.triggerMove(event.pointer.point, "none");
//	  chart.cursor.lineX.y = 0;
//	  chart.cursor.lineY.x = 0;
//	  xAxis.tooltip.disabled = true;
//	  yAxis.tooltip.disabled = true;
//	})
//	*/
//	series.heatRules.push({ target: bullet, min: 5, max: 5, property: "radius" });
//	series.data = yearData[firstYear];
//	
//	
	/*		
	// Scrollbars
	chart.scrollbarX = new am4core.Scrollbar();
	chart.scrollbarY = new am4core.Scrollbar();
	
	
	
	
	var label = chart.plotContainer.createChild(am4core.Label)
	label.fontSize = 60;
	label.fillOpacity = 0.4;
	label.align = "center";
	label.zIndex = 1000;
	

	var sliderContainer = chart.bottomAxesContainer.createChild(am4core.Container);
	sliderContainer.width = am4core.percent(100);
	sliderContainer.layout = "horizontal";
	
	
	var playButton = sliderContainer.createChild(am4core.PlayButton);
	playButton.valign = "middle";
	playButton.events.on("toggled", function(event) {
	  if (event.target.isActive) {
	    playSlider();
	  }
	  else {
	    stopSlider();
	  }
	})

	var slider = sliderContainer.createChild(am4core.Slider);
	slider.valign = "middle";
	slider.margin(0, 0, 0, 0);
	slider.marginLeft = 30;
	slider.height = 15;
	
	slider.startGrip.events.on("drag", stop);
	
	
	var sliderAnimation = slider.animate({ property: "start", to: 1 }, 80000, am4core.ease.linear).pause();
	sliderAnimation.events.on("animationended", function() {
	  playButton.isActive = false;
	})
	
	slider.events.on("rangechanged", function() {
	  var year = firstYear + Math.round(slider.start * (lastYear - firstYear - 1));
	  var data = yearData[year];
	  for (var i = 0; i < series.data.length; i++) {
	    var dataContext = series.data[i];
	    dataContext.x = data[i].x;
	    dataContext.y = data[i].y;
	    dataContext.radius = data[i].radius;
	  }
	
	  chart.invalidateRawData();
	
	  label.text = year.toString();
	})
	
	
	function playSlider() {
	  if (slider) {
	    if (slider.start >= 1) {
	      slider.start = 0;
	      sliderAnimation.start();
	    }
	
	    sliderAnimation.setProgress(slider.start);
	
	    sliderAnimation.resume();
	    playButton.isActive = true;
	  }
	}
	
	function stopSlider() {
	  sliderAnimation.pause();
	  playButton.isActive = false;
	}
	
	setTimeout(function() {
	  playSlider()
	}, 2000);
*/

}

function area_XYChart_Main2(chartId, data, selName, sggCd){
	rmLoading(chartId);
	
    if(isNull(data) || data.length == 0){
		noDataChartMsg(chartId);
        return;
    }  

    var maxValue = 0;
    var minValue = 0;
    var axsValue = 0;
    var stdValueX = 0;
    var stdValueY = 0;
    var stdMaxValue = 0;

    // 데이터 그룹별 구성
    $.each(data, function (index, item){
    	if (item.y <= minValue) {
    		minValue = item.y;
    	}     	
    	
    	if (item.y >= maxValue) {
    		maxValue = item.y;
    	}
    });	
    
    if (Math.abs(maxValue) <  Math.abs(minValue)){
    	stdValueY = (Math.abs(minValue)+1) 
    } else {
    	stdValueY = (Math.abs(maxValue)+1)   	
    }
    maxValue = 0;
    minValue = 0;

    $.each(data, function (index, item){
    	if (item.x <= minValue) {
    		minValue = item.x;
    	}     	
    	
    	if (item.x >= maxValue) {
    		maxValue = item.x;
    	}
    });	
    
    if (Math.abs(maxValue) <  Math.abs(minValue)){
    	stdValueX = (Math.abs(minValue)+1)
    } else {
    	stdValueX = (Math.abs(maxValue)+1)
    }
    
    if (Math.abs(stdValueX) <  Math.abs(stdValueY)){
    	stdMaxValue = (Math.abs(stdValueY)+1) 
    } else {
    	stdMaxValue = (Math.abs(stdValueX)+1)   	
    }
    
    var pattern = new am4core.LinePattern();
    pattern.width = 5;
    pattern.height = 5;
    pattern.stroke = am4core.color("#43b8e4");
    pattern.strokeWidth = 2;
    pattern.rotation = 45;
    pattern.fill = am4core.color("#43b8e4");
    
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    
    let maxX = 190
    let maxY = 30
	chartReg[chartId].data = data;
    chartReg[chartId].numberFormatter.numberFormat = '#,###';
    var valueAxisX = chartReg[chartId].xAxes.push(new am4charts.ValueAxis());
    valueAxisX.renderer.minGridDistance = 10;
    valueAxisX.min = -stdValueX;
    valueAxisX.max = stdValueX;
    valueAxisX.renderer.labels.template.disabled = true;
    valueAxisX.tooltip.disabled = true;

    var valueAxisY = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxisY.renderer.inside = true;
    valueAxisY.renderer.minGridDistance = 10;
    valueAxisY.min = -stdValueY;
    valueAxisY.max = stdValueY;
    valueAxisY.renderer.labels.template.disabled = true;
    valueAxisY.fontSize = 13;
    valueAxisY.tooltip.disabled = true;
    valueAxisY.focusable = false;

	
    //X축 Line bold
    var rangeX = valueAxisX.axisRanges.create();
    rangeX.value = 0;
    rangeX.tick.location = 1;
    rangeX.grid.location = 1;
    rangeX.grid.strokeOpacity = 0.5;
    rangeX.grid.strokeWidth = 2;
    
    //Y축 Line bold
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.value = 0;
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;

    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    //rangeY.value = 0; //90;
    rangeY.label.text = "[bold]1사분면";
    rangeY.label.dx = 0;
    rangeY.label.dy = -160+18/2;
    rangeY.label.fill = am4core.color("#939393");
    rangeY.label.fillOpacity = 0.8;
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 18;
    rangeY.visible = true;
    var hoverState = rangeY.label.states.create("hover");
	hoverState.properties.fillOpacity = 0;
    
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    //rangeY.value = -stdValueY+2; //-120;
    rangeY.label.text = "[bold]4사분면";
    rangeY.label.dx = 0;
    rangeY.label.dy = 18/2;
    rangeY.label.fill = am4core.color("#939393");
    rangeY.label.fillOpacity = 0.8;
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 18;
    rangeY.visible = true;
    var hoverState = rangeY.label.states.create("hover");
	hoverState.properties.fillOpacity = 0;
	
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    //rangeY.value = 0+18;//90;
    rangeY.label.text = "[bold]2사분면";
    rangeY.label.dx = 0;
    rangeY.label.dy = -160+18/2;
    rangeY.label.fill = am4core.color("#939393");
    rangeY.label.fillOpacity = 0.8;
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 18;
    rangeY.visible = true;
    var hoverState = rangeY.label.states.create("hover");
	hoverState.properties.fillOpacity = 0;
	
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    //rangeY.value = -stdValueY+2;//-120;
    rangeY.label.dx = 0;
    rangeY.label.dy = 18/2;
    rangeY.label.text = "[bold]3사분면";
    rangeY.label.fill = am4core.color("#939393");
    rangeY.label.fillOpacity = 0.8;
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 18;
    rangeY.visible = true;
    var hoverState = rangeY.label.states.create("hover");
	hoverState.properties.fillOpacity = 0;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = 0;
    rangeY.label.text = "평균 체류시간(긺) ▶";
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.label.interactionsEnabled = false;
    rangeY.grid.strokeOpacity = 0;
    var hoverState = rangeY.label.states.create("hover");
	hoverState.properties.fillOpacity = 0;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = 0;
    rangeY.label.text = "◀ 평균 체류시간(짧음)";
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.label.interactionsEnabled = false;
    rangeY.grid.strokeOpacity = 0;    
    var hoverState = rangeY.label.states.create("hover");
	hoverState.properties.fillOpacity = 0;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.label.text = "▼ 평균 숙박일수(적음)";
    rangeY.label.align = "center";
    rangeY.label.verticalCenter = "bottom";
    rangeY.label.dx = 60;
    rangeY.label.interactionsEnabled = false;
    rangeY.grid.strokeOpacity = 0;
    var hoverState = rangeY.label.states.create("hover");
	hoverState.properties.fillOpacity = 0;

    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = stdValueY*0.75
    rangeY.label.text = "▲ 평균 숙박일수(많음)"; 
    rangeY.label.align = "center";
    rangeY.label.verticalCenter = "bottom";
    rangeY.label.dx = 60;
    rangeY.label.interactionsEnabled = false;
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.tooltip = '';
    var hoverState = rangeY.label.states.create("hover");
	hoverState.properties.fillOpacity = 0;

    var sameSido = '';
    $.each(data, function (index, item){
    	if (sameSido == '') {
    		sameSido = item.sameSido;	
    	}
    });
    
	// 선택 외 시도
    var series = chartReg[chartId].series.push(new am4charts.LineSeries());
    series.dataFields.valueX = "x";
    series.dataFields.valueY = "y";
    series.dataFields.value = "value";
    series.strokeOpacity = 0;
    series.sequencedInterpolation = true;
    series.tooltip.pointerOrientation = "vertical";
    if (sggCd.length == 2) {
    	series.name = "전국";
    } else {
    	series.name = sameSido;
    }

    var bullet = series.bullets.push(new am4charts.CircleBullet());
    bullet.fill = am4core.color("#43b8e4");
    bullet.propertyFields.fill = "color";
    bullet.stroke = am4core.color("#838383");
    bullet.hiddenState.properties.opacity = 0;
    bullet.tooltipText = "{name}\n평균 체류시간: {time} 분\n평균 숙박일수: {lodg} 일";
    bullet.hoverOnFocus = true;
    bullet.fill = pattern;
    
    
    series.heatRules.push({ target: bullet.circle, min: 6, max: 6, property: "radius" });

	// 선택한 시도
    var series2 = chartReg[chartId].series.push(new am4charts.LineSeries()); //
    series2.dataFields.valueX = "x2";
    series2.dataFields.valueY = "y2";
    series2.dataFields.value = "value2";
    series2.strokeOpacity = 0;
    series2.sequencedInterpolation = true;
    series2.tooltip.pointerOrientation = "vertical"; 
    series2.name = selName ; 
    
    var bullet2 = series2.bullets.push(new am4charts.CircleBullet());
    /*
    // 20241108 같은 색으로 해주세요 요청
    bullet2.fill = am4core.color("#43b8e4");
    bullet2.propertyFields.fill = "color";
    bullet2.stroke = am4core.color("#838383");
    */
    bullet2.fill = am4core.color("#FF8549");
    bullet2.propertyFields.fill = am4core.color("#000000");
    bullet2.stroke = am4core.color("#626262");
    bullet2.hiddenState.properties.opacity = 0;
    bullet2.tooltipText = "{name2}\n평균 체류시간: {time} 분\n평균 숙박일수: {lodg} 일";
    bullet2.hoverOnFocus = true;
    // 20241108 같은 색으로 해주세요 요청
    // bullet2.fill = pattern;
    
    series2.heatRules.push({ target: bullet2.circle, min: 6, max: 6, property: "radius" });

    chartReg[chartId].focusable = true;
    
 // Add legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.fontSize = 14;
    chartReg[chartId].legend.position = "bottom";
    chartReg[chartId].legend.contentAlign = 'left';
    
    chartReg[chartId].events.on("beforedatavalidated", function(ev){
    	series2.name = selName;
    }); 
    
    return chartReg[chartId]; 
}


function area_XYChart_Main3(chartId, data, unit, homeTxt)
{
	rmLoading(chartId);
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    }

    var maxValue = 0;
    var minValue = 0;
    var axsValue = 0;
    var stdValueX = 0;
    var stdValueY = 0;


    // 데이터 그룹별 구성
    $.each(data, function (index, item)
    {
    	if (item.fy <= minValue) {
    		minValue = item.fy;
    	}     	
    	
    	if (item.fy >= maxValue) {
    		maxValue = item.fy;
    	}
    });	
    if (Math.abs(maxValue) <  Math.abs(minValue)){
    	stdValueY = (Math.abs(minValue)+1) 
    } else {
    	stdValueY = (Math.abs(maxValue)+1)   	
    }
    maxValue = 0;
    minValue = 0;

    $.each(data, function (index, item)
    {
    	if (item.fx <= minValue) {
    		minValue = item.fx;
    	}     	
    	
    	if (item.fx >= maxValue) {
    		maxValue = item.fx;
    	}
    });	
    if (Math.abs(maxValue) <  Math.abs(minValue)){
    	stdValueX = (Math.abs(minValue)+1) 
    } else {
    	stdValueX = (Math.abs(maxValue)+1)   	
    }
    
    
/*    var pattern = new am4core.LinePattern();
    pattern.width = 5;
    pattern.height = 5;
    pattern.stroke = am4core.color("#000");
    pattern.strokeWidth = 2;
    pattern.rotation = 45;
    pattern.fill = am4core.color("#43b8e4");*/
    
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    // var chart = am4core.create(chartId, am4charts.XYChart);
    
    var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
    
    let maxX = 190 //data[0].maxX[1].toFixed(2);
    let maxY = 60 //data[0].maxY[1].toFixed(2);
	chartReg[chartId].data = data;
    //numberFormatter = new am4core.NumberFormatter();
    chartReg[chartId].numberFormatter.numberFormat = '#,###';
    var valueAxisX = chartReg[chartId].xAxes.push(new am4charts.ValueAxis());
    valueAxisX.renderer.minGridDistance = 10;
    valueAxisX.min = -stdValueX;// * 1.2 //-120;
    valueAxisX.max = stdValueX;// * 1.2 //120;
    valueAxisX.renderer.labels.template.disabled = true;
    valueAxisX.tooltip.disabled = true;

//    valueAxisX.fontSize = 13;//fontSize>>
    
    var valueAxisY = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxisY.renderer.inside = true;
    valueAxisY.renderer.minGridDistance = 10;
    valueAxisY.min = -stdValueY;//-maxY * 1.2; //-120;
    valueAxisY.max = stdValueY;//maxY * 1.2; //120;
    valueAxisY.renderer.labels.template.disabled = true;
    valueAxisY.fontSize = 13;//fontSize>>
    valueAxisY.tooltip.disabled = true;
    valueAxisY.focusable = false;

	
    //X축 Line bold
    var rangeX = valueAxisX.axisRanges.create();
    rangeX.value = 0;
    rangeX.tick.location = 1;
    rangeX.grid.location = 1;
    rangeX.grid.strokeOpacity = 0.5;
    rangeX.grid.strokeWidth = 2;
    
    //Y축 Line bold
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.value = 0;
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;

    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = stdValueY-10;
    rangeY.label.text = "[bold]체류시간이 길고 평균 숙박일수가 많은 유형";
    rangeY.label.dx = -120;
    rangeY.label.fill = am4core.color("#939393");
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 18;
    rangeY.visible = true;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -stdValueY+5; //-120;
    rangeY.label.text = "[bold]체류시간이 길고 평균 숙박일수가 적은 유형";
    rangeY.label.dx = -120;
    rangeY.label.fill = am4core.color("#939393");
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 18;
    rangeY.visible = true;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = stdValueY-10;
    rangeY.label.text = "[bold]체류시간이 짧고 평균 숙박일수가 많은 유형";
    rangeY.label.dx = 120;
    rangeY.label.fill = am4core.color("#939393");
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 18;
    rangeY.visible = true;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -stdValueY+5;//-120;
    rangeY.label.dx = 120;
    rangeY.label.text = "[bold]체류시간이 짧고 평균 숙박일수가 적은 유형";
    rangeY.label.fill = am4core.color("#939393");
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 18;
    rangeY.visible = true;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = 0;
    rangeY.label.text = "평균 체류시간(긺) ▶";
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.interactionsEnabled = false;
    rangeY.label.fill = am4core.color("#332323");
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = 0;
    rangeY.label.text = "◀ 평균 체류시간(짧음)";
    rangeY.label.dx = 0;
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;    
    rangeY.label.interactionsEnabled = false;
    rangeY.label.fill = am4core.color("#332323");
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -stdValueY+2;
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;
    rangeY.label.text = "▼ 평균 숙박일수(적음)";
    rangeY.label.align = "center";
    rangeY.label.verticalCenter = "bottom";
    rangeY.label.dx = 60;
    rangeY.label.dy = 15;
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.interactionsEnabled = false;
    rangeY.label.fill = am4core.color("#332323");
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = stdValueY-2;
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;
    rangeY.label.text = "▲ 평균 숙박일수(많음)";
    rangeY.label.align = "center";
    rangeY.label.verticalCenter = "top";
    rangeY.label.dx = 60;
    rangeY.label.dy = -15;
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.interactionsEnabled = false;
    rangeY.label.fill = am4core.color("#332323");
    
    
    rangeY.label.tooltip = '';
    /* 일반형 제거
	//전국(중앙)
    var series3 = chartReg[chartId].series.push(new am4charts.LineSeries()); 
    series3.dataFields.valueX = 'x0';
    series3.dataFields.valueY = 'y0';
    series3.dataFields.value = 'value0';
    series3.strokeOpacity = 0;
    series3.sequencedInterpolation = true;
    series3.tooltip.pointerOrientation = "vertical";
    series3.name = ''; //'일반형(중심범위)';//data[0].name0;
    
    
  
    var bullet3 = series3.bullets.push(new am4charts.CircleBullet());
    bullet3.fill = am4core.color("#3333FF");
    bullet3.propertyFields.fill = "color";
    bullet3.stroke = am4core.color("#ffffff");
    bullet3.hiddenState.properties.opacity = 0;
    bullet3.fillOpacity = 0.05;
    bullet3.tooltipText = "일반형(중심범위)";

    series3.heatRules.push({ target: bullet3.circle, min: 38, max: 38, property: "radius" });*/

    var series = chartReg[chartId].series.push(new am4charts.LineSeries());
    series.dataFields.valueX = "fx";
    series.dataFields.valueY = "fy";
    series.dataFields.value = "value";
    series.strokeOpacity = 0;
    series.sequencedInterpolation = true;
    series.tooltip.pointerOrientation = "vertical";
    series.name = "전국";
    
    var bullet = series.bullets.push(new am4charts.CircleBullet());
    bullet.fill = am4core.color("#838383");
    bullet.propertyFields.fill = "color";
    bullet.stroke = am4core.color("#ffffff");
    bullet.hiddenState.properties.opacity = 0;
    /*bullet.fill = pattern;*/     
    bullet.hoverOnFocus = true;
    bullet.tooltipText = "{fname}\n평균 체류시간: {ftime} 분\n평균 숙박일수: {flodg} 일";
    series.heatRules.push({ target: bullet.circle, min: 6, max: 6, property: "radius" });
        
    
    var randseed = getRandomRange(1, 17);
    var sCD = ['11','26','27','28','29','30','31','36','41','43','44','46','47','48','50','51','52'];
    var defaultScd = sCD[randseed-1];

    var colorSet = new am4core.ColorSet();
	function createSeries(val1, val2, name, tooltip, seriesVisible) {
		  
		// Set up series
	    var series = chartReg[chartId].series.push(new am4charts.LineSeries());
	    series.dataFields.valueX = val1;
	    series.dataFields.valueY = val2;
	    series.dataFields.value = "value";
	    series.strokeOpacity = 0;
	    series.sequencedInterpolation = true;
	    series.tooltip.pointerOrientation = "vertical";
	    series.name = name;
	    if (seriesVisible == false) {
	    	series.hide();	
	    }
	    
	    
	    var bullet = series.bullets.push(new am4charts.CircleBullet());
	    bullet.fill = colorSet.next();//am4core.color("#FF8549"); //chartReg[chartId].colors.getIndex(0); 
	    bullet.propertyFields.fill = "color";
	    bullet.stroke = am4core.color("#000000");
	    bullet.strokeWidth = 2;
	    bullet.hiddenState.properties.opacity = 0;
	    bullet.tooltipText = tooltip;    
	    /*bullet.fill = pattern;*/     
	    bullet.hoverOnFocus = true;
	    //bullet.showTooltipOn = "always";
	    /*var hoverState = bullet.states.create("hover");
	    hoverState.properties.fillOpacity = 0.1;
	    hoverState.properties.strokeOpacity = 1;
	    var hoverState = bullet.states.create("hover");    
	    // darken
	    hoverState.adapter.add("fillOpacity", function (fill, target) 
	    {
	    	parent = target;
	        if (fill instanceof am4core.Color) 
	        {
	            return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
	        }
	        return fill;
	    });*/
	    
	    series.heatRules.push({ target: bullet.circle, min: 14, max: 14, property: "radius" });
	    return series;
	}

    var valueSet = new Set();
    // 테이터 그룹별 구성
    var tempcd = '';
    
    $.each(data, function(index, item) {
    	
    	if (item.sidocd == null || item.sidocd == '')
    	{
    		return;
    	}
    	var seriesVisible = false;
    	if (defaultScd == item.sidocd) {
    		seriesVisible = true;
    	}
    	
        if (tempcd == null || tempcd == ''){
        	//createSeries("x"+item.sidocd, "y"+item.sidocd, item.sidonm, '{name'+item.sidocd+'}', seriesVisible);
        	createSeries("x"+item.sidocd, "y"+item.sidocd, item.sidonm, '{name'+item.sidocd+'}\n평균 체류시간: {time'+item.sidocd+'} 분\n평균 숙박일수: {lodg'+item.sidocd+'} 일', seriesVisible);
        	tempcd = item.sidocd;	
        }
        
        if (tempcd != item.sidocd) {
        	createSeries("x"+item.sidocd, "y"+item.sidocd, item.sidonm, '{name'+item.sidocd+'}\n평균 체류시간: {time'+item.sidocd+'} 분\n평균 숙박일수: {lodg'+item.sidocd+'} 일', seriesVisible);
        	tempcd = item.sidocd;
        }
        
    });
/*    valueSet.forEach(function(value) {
        if (isNull(value)) {
            return;
        }
    });	*/
	
/*  	createSeries("value1", "남성", "#ffae86");
	createSeries("value2", "여성", "#ffd386");
	createSeries("value3", "승무원", "#bbdfed");   */   
	
	// 선택 외 시도
/*    var series = chartReg[chartId].series.push(new am4charts.LineSeries());
    series.dataFields.valueX = "x";
    series.dataFields.valueY = "y";
    series.dataFields.value = "value";
    series.strokeOpacity = 0;
    series.sequencedInterpolation = true;
    series.tooltip.pointerOrientation = "vertical";
    //series.name = "각 시도";
    
    var bullet = series.bullets.push(new am4charts.CircleBullet());
    bullet.fill = am4core.color("#FF8549");
    bullet.propertyFields.fill = "color";
    bullet.stroke = am4core.color("#ffffff");
    bullet.hiddenState.properties.opacity = 0;
    bullet.tooltipText = "{name}";*/
       
    

/*	// 선택한 시도
    var series2 = chartReg[chartId].series.push(new am4charts.LineSeries()); //
    series2.dataFields.valueX = "x2";
    series2.dataFields.valueY = "y2";
    series2.dataFields.value = "value2";
    series2.strokeOpacity = 0;
    series2.sequencedInterpolation = true;
    series2.tooltip.pointerOrientation = "vertical";
//    series2.name = data[17].name2;
    series2.name = data[17].name2;
    var bullet2 = series2.bullets.push(new am4charts.CircleBullet());
    bullet2.fill = am4core.color("#FF8549");
    bullet2.propertyFields.fill = am4core.color("#000000");
    bullet2.stroke = am4core.color("#FFFFFF");
    bullet2.hiddenState.properties.opacity = 0;
//    bullet2.tooltipText = "x:{valueX}, y:{valueY}";

    series2.heatRules.push({ target: bullet2.circle, min: 6, max: 6, property: "radius" });

    */
 // Add legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.fontSize = 13;
    chartReg[chartId].legend.position = "bottom";
    chartReg[chartId].legend.contentAlign = 'left';
    
    chartReg[chartId].events.on("beforedatavalidated", function(ev){
    	//series2.name = data[17].name2;
//    	console.log("1_"+data[17].name2);
    });

    
    chartReg[chartId].events.on("ready", function(ev){
		indicator.hide(0);
    });

    return chartReg[chartId];


}

function area_XYChart_Main4(chartId, data, selName, sggCd)
{
	rmLoading(chartId);
	 
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    }  
    
    var pattern = new am4core.LinePattern();
    pattern.width = 5;
    pattern.height = 5;
    pattern.stroke = am4core.color("#43b8e4");
    pattern.strokeWidth = 2;
    pattern.rotation = 45;
    pattern.fill = am4core.color("#43b8e4");
    
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    // var chart = am4core.create(chartId, am4charts.XYChart);
    
    let maxX = 190 //data[0].maxX[1].toFixed(2);
    let maxY = 30 //data[0].maxY[1].toFixed(2);
	chartReg[chartId].data = data;
    //numberFormatter = new am4core.NumberFormatter();
    chartReg[chartId].numberFormatter.numberFormat = '#,###';
    var valueAxisX = chartReg[chartId].xAxes.push(new am4charts.ValueAxis());
    valueAxisX.renderer.minGridDistance = 10;
    valueAxisX.min = -80;// * 1.2 //-120;
    valueAxisX.max = 80;// * 1.2 //120;
    valueAxisX.renderer.labels.template.disabled = true;
    valueAxisX.tooltip.disabled = true;

//    valueAxisX.fontSize = 13;//fontSize>>
    
    var valueAxisY = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxisY.renderer.inside = true;
    valueAxisY.renderer.minGridDistance = 10;
    valueAxisY.min = -20;//-maxY * 1.2; //-120;
    valueAxisY.max = 20;//maxY * 1.2; //120;
    valueAxisY.renderer.labels.template.disabled = true;
    valueAxisY.fontSize = 13;//fontSize>>
    valueAxisY.tooltip.disabled = true;
    valueAxisY.focusable = false;

	
    //X축 Line bold
    var rangeX = valueAxisX.axisRanges.create();
    rangeX.value = 0;
    rangeX.tick.location = 1;
    rangeX.grid.location = 1;
    rangeX.grid.strokeOpacity = 0.5;
    rangeX.grid.strokeWidth = 2;
    
    //Y축 Line bold
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.value = 0;
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;

    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = 10; //90;
    rangeY.label.text = "[bold]체류형";
    rangeY.label.dx = -100;
    rangeY.label.fill = am4core.color("#939393");
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 18;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -16; //-120;
    rangeY.label.text = "[bold]체험형";
    rangeY.label.dx = -100;
    rangeY.label.fill = am4core.color("#939393");
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 18;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = 10;//90;
    rangeY.label.text = "[bold]휴식형";
    rangeY.label.dx = 100;
    rangeY.label.fill = am4core.color("#939393");
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 18;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -16;//-120;
    rangeY.label.dx = 100;
    rangeY.label.text = "[bold]경유형";
    rangeY.label.fill = am4core.color("#939393");
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    rangeY.label.fontSize = 18;
    rangeY.visible = false;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = 0;
    rangeY.label.text = "평균 체류시간(긺) ▶";
    rangeY.label.align = "right";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = 0;
    rangeY.label.text = "◀ 평균 체류시간(짧음)";
    rangeY.label.dx = 0;
    rangeY.label.align = "left";
    rangeY.label.verticalCenter = "bottom";
    rangeY.grid.strokeOpacity = 0;    
    
    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = -18;
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;
    rangeY.label.text = "▼ 평균 숙박일수(적음)";
    rangeY.label.align = "center";
    rangeY.label.verticalCenter = "bottom";
    rangeY.label.dx = 60;
    rangeY.label.dy = 15;
    rangeY.grid.strokeOpacity = 0;

    var rangeY = valueAxisY.axisRanges.create();
    rangeY.label.disabled = false;
    rangeY.value = 18;
    rangeY.tick.location = 1;
    rangeY.grid.location = 1;
    rangeY.grid.strokeOpacity = 0.5;
    rangeY.grid.strokeWidth = 2;
    rangeY.label.text = "▲ 평균 숙박일수(많음)";
    rangeY.label.align = "center";
    rangeY.label.verticalCenter = "top";
    rangeY.label.dx = 60;
    rangeY.label.dy = -15;
    rangeY.grid.strokeOpacity = 0;
    
    
    
    rangeY.label.tooltip = '';
    /* 일반형 제거
	//전국(중앙)
    var series3 = chartReg[chartId].series.push(new am4charts.LineSeries()); 
    series3.dataFields.valueX = 'x0';
    series3.dataFields.valueY = 'y0';
    series3.dataFields.value = 'value0';
    series3.strokeOpacity = 0;
    series3.sequencedInterpolation = true;
    series3.tooltip.pointerOrientation = "vertical";
    series3.name = ''; //'일반형(중심범위)';//data[0].name0;
    
    
  
    var bullet3 = series3.bullets.push(new am4charts.CircleBullet());
    bullet3.fill = am4core.color("#3333FF");
    bullet3.propertyFields.fill = "color";
    bullet3.stroke = am4core.color("#ffffff");
    bullet3.hiddenState.properties.opacity = 0;
    bullet3.fillOpacity = 0.05;
    bullet3.tooltipText = "일반형(중심범위)";

    series3.heatRules.push({ target: bullet3.circle, min: 38, max: 38, property: "radius" });*/
    var sameSido = '';
    $.each(data, function (index, item)
    {
    	if (sameSido == '') {
    		sameSido = item.sameSido;	
    	}
    });
    
	// 선택 외 시도
/*    var series = chartReg[chartId].series.push(new am4charts.LineSeries());
    series.dataFields.valueX = "x";
    series.dataFields.valueY = "y";
    series.dataFields.value = "value";
    series.strokeOpacity = 0;
    series.sequencedInterpolation = true;
    series.tooltip.pointerOrientation = "vertical";
    if (sggCd.length == 2) {
    	series.name = "전국 시도";
    } else {
    	series.name = sameSido;
    }

    var bullet = series.bullets.push(new am4charts.CircleBullet());
    bullet.fill = am4core.color("#43b8e4");
    bullet.propertyFields.fill = "color";
    bullet.stroke = am4core.color("#838383");
    bullet.hiddenState.properties.opacity = 0;
    bullet.tooltipText = "{name}\n평균 체류시간: {time} 분\n평균 숙박일수: {lodg} 일";
    bullet.hoverOnFocus = true;
    bullet.fill = pattern;       
    
    series.heatRules.push({ target: bullet.circle, min: 6, max: 6, property: "radius" });
*/
	// 선택한 시도
    var series2 = chartReg[chartId].series.push(new am4charts.LineSeries()); //
    series2.dataFields.valueX = "x2";
    series2.dataFields.valueY = "y2";
    series2.dataFields.value = "value2";
    series2.strokeOpacity = 0;
    series2.sequencedInterpolation = true;
    series2.tooltip.pointerOrientation = "vertical"; 
    series2.name = selName ; 
    
    var bullet2 = series2.bullets.push(new am4charts.CircleBullet());
    bullet2.fill = am4core.color("#FF8549");
    bullet2.propertyFields.fill = am4core.color("#000000");
    bullet2.stroke = am4core.color("#626262");
    bullet2.hiddenState.properties.opacity = 0;
    bullet2.tooltipText = "{name2}\n평균 체류시간: {time} 분\n평균 숙박일수: {lodg} 일";
    bullet2.hoverOnFocus = true;
    series2.heatRules.push({ target: bullet2.circle, min: 6, max: 6, property: "radius" });

    chartReg[chartId].focusable = true;
 // Add legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.fontSize = 13;
    chartReg[chartId].legend.position = "bottom";
    chartReg[chartId].legend.contentAlign = 'left';
    
    chartReg[chartId].events.on("beforedatavalidated", function(ev){
    	series2.name = selName;
//    	console.log("1_"+selName);
    }); 
    
    return chartReg[chartId]; 
}


//드릴다운 트리맵
function area_treemap_chart(chartId, data, unit, homeTxt, doneChkMap)
{
	rmLoading(chartId);

	//am4core.createDeferred( function(){
		var el = document.getElementById(chartId);
		if (el != null) {
			el.style.display = "block";
			el.classList.add("loading");
		}
		// 데이터의 크기가 없으면 그리지 않는다
		if(isNull(data) || data.length == 0)
		{
			rmLoading(chartId);
			if (typeof doneChkMap != 'undefined') {
        		doneChkMap.set(chartId, true );
        	}
			
			noDataChartMsg(chartId);
			return;
		}
		
		maybeDisposeChart(chartId);
		chartReg[chartId] = am4core.create(chartId, am4charts.TreeMap);
	//	return chartReg[chartId];
	//}).then(function(chart){});
	//chart.dispatchImmediately('ready');

	chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
		if (typeof doneChkMap != 'undefined') {
        	doneChkMap.set(chartId, true );
        }
		chartReg[chartId].zoomOutButton.dispatchImmediately('hit');
	});

    // create chart	
	//chartReg[chartId] = am4core.create(chartId, am4charts.TreeMap);	
    chartReg[chartId].preloader.disabled = true;
    var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
    
    // only one level visible initially
    chartReg[chartId].maxLevels = 1;
    // define data fields
    chartReg[chartId].dataFields.value = 'count';
    chartReg[chartId].dataFields.name = "name";
    chartReg[chartId].dataFields.children = "children";
    chartReg[chartId].homeText = homeTxt;
    
    chartReg[chartId].dataFields.color = "color";
    chartReg[chartId].colors.step = 2;

    // enable navigation
    chartReg[chartId].navigationBar = new am4charts.NavigationBar();
    chartReg[chartId].numberFormatter.numberFormat = '#,###';

    // level 0 series template
    var level0SeriesTemplate = chartReg[chartId].seriesTemplates.create("0");
    level0SeriesTemplate.strokeWidth = 3;
    level0SeriesTemplate.columns.template.column.cornerRadius(10,10,10,10);
    level0SeriesTemplate.columns.template.autoWrap = true;
    /*level0SeriesTemplate.columns.template.tooltipHTML = '{name} : {count}' + unit + '({rate}%)';*/
    level0SeriesTemplate.columns.template.tooltipHTML = '{name} : {rate}%';
    level0SeriesTemplate.columns.template.hoverOnFocus = true;
    
    /*var bullet = series.bullets.push(new am4charts.CircleBullet());
    bullet.fill = am4core.color("#43b8e4");
    bullet.propertyFields.fill = "color";
    bullet.stroke = am4core.color("#838383");
    bullet.hiddenState.properties.opacity = 0;
    bullet.tooltipText = "{name}\n평균 체류시간: {time} 분\n평균 숙박일수: {lodg} 일";
    bullet.hoverOnFocus = true;
    bullet.fill = pattern;       
    series.heatRules.push({ target: bullet.circle, min: 6, max: 6, property: "radius" });*/    
    
    // create hover state
    var columnTemplate = level0SeriesTemplate.columns.template;
    var hoverState = columnTemplate.states.create("hover");

    var parent=null;
    // darken
    hoverState.adapter.add("fill", function (fill, target) 
    {
    	parent = target;
        if (fill instanceof am4core.Color) 
        {
            return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
        }
        return fill;
    });
    
    var bullet0 = level0SeriesTemplate.bullets.push(new am4charts.LabelBullet());
    bullet0.locationX = 0.5;
    bullet0.locationY = 0.5;
    bullet0.label.text = "{name}";
    bullet0.label.fill = '#000';
    bullet0.label.fontSize = 13;//fontSize>>
    bullet0.fill = am4core.color();
//    bullet0.tooltipText = '{name} : {value}' + unit + '({rate}%)';
    bullet0.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    bullet0.label.interactionsEnabled = false;
    
    // level1 series template
    let level1SeriesTemplate = chartReg[chartId].seriesTemplates.create("1");
    level1SeriesTemplate.calculatePercent = true;
    let level1SeriesColumn = level1SeriesTemplate.columns.template;
    level1SeriesTemplate.strokeWidth = 5;
    level1SeriesColumn.column.cornerRadius(10,10,10,10);
    level1SeriesTemplate.columns.template.tooltipText = '{name} : {rate2}%';
    level1SeriesTemplate.columns.template.hoverOnFocus = true;
	 var hoverState2 = level1SeriesColumn.states.create("hover");

    // darken
    hoverState2.adapter.add("fill", function (fill, target) 
    {
        if (fill instanceof am4core.Color) 
        {
            return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
        }
        return fill;
    });

    
    var bullet1 = level1SeriesTemplate.bullets.push(new am4charts.LabelBullet());
    bullet1.locationX = 0.5;
    bullet1.locationY = 0.5;
    bullet1.label.text = "{name}";
    bullet1.label.fontSize = 13;
    bullet1.label.fill = '#000';
//    bullet1.tooltipText = '{name} : {value}' + unit + '({rate}%)';
    bullet1.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    bullet1.label.interactionsEnabled = false;
    function processData(data) 
    {
        var treeData = [];

        let cidx = 0;
        for (var brand in data) 
        {
            var brandData = { name: brand, children: [], color: chartColors[cidx], 
            		count: data[brand]['count'], sqrt: data[brand]['sqrt'], rate: data[brand]['rate'], rate2: data[brand]['rate2'] }

            for (var model in data[brand]) 
            {
            	
            	let source = data[brand][model];
            	if(typeof source === 'string'){
            		brandData.children.push({ name : model
            			, count: parseInt(source.split(',')[0])
            			, sqrt : parseInt(source.split(',')[1])
            			/*
            			, rate : parseFloat(source.split(',')[2])
            			, rate2 : parseFloat(source.split(',')[3])
            			*/
            			, rate2 : parseFloat(source.split(',')[2])
            		});
            	}
            }
            
            treeData.push(brandData);
            cidx++;
        }
        return treeData;
    }
    chartReg[chartId].data = processData(data);

    //줌버튼 설정
    chartReg[chartId].zoomOutButton.disabled = true;
//    chartReg[chartId].zoomOutButton.background.cornerRadius(5,5,5,5);
//    chartReg[chartId].zoomOutButton.background.fill = '#25283D';
//    chartReg[chartId].zoomOutButton.background.states.getKey('hover').properties.fill = '#606271';
//    chartReg[chartId].zoomOutButton.cursorOverStyle = am4core.MouseCursorStyle.pointer;
//    chartReg[chartId].zoomOutButton.icon.stroke = '#EFD9CE'
//    chartReg[chartId].zoomOutButton.icon.strokeWidth = 2;
 
	chartReg[chartId].events.on("ready", function(ev){
		indicator.hide(0);
	});    
	
	return chartReg[chartId];
    
}


//드릴다운 트리맵
function area_treemap_chart2(chartId, data, unit, homeTxt)
{
	rmLoading(chartId);
  // create chart
  var chart = am4core.create(chartId, am4charts.TreeMap);

  // only one level visible initially
  chart.maxLevels = 1;
  // define data fields
  chart.dataFields.value = 'count';
  chart.dataFields.name = "name";
  chart.dataFields.children = "children";
  chart.homeText = homeTxt;
  chart.dataFields.color = am4core.color();
  chart.colors.step = 2;

  // enable navigation
  chart.navigationBar = new am4charts.NavigationBar();

  // level 0 series template
  var level0SeriesTemplate = chart.seriesTemplates.create("0");
  level0SeriesTemplate.strokeWidth = 3;
  level0SeriesTemplate.columns.template.column.cornerRadius(10,10,10,10);
  level0SeriesTemplate.columns.template.autoWrap = true;
  level0SeriesTemplate.columns.template.tooltipHTML = '{name} : {count}' + unit + '({rate}%)';
  level0SeriesTemplate.columns.template.hoverOnFocus = true;

  // create hover state
  var columnTemplate = level0SeriesTemplate.columns.template;
  var hoverState = columnTemplate.states.create("hover");

  var parent=null;
  // darken
  hoverState.adapter.add("fill", function (fill, target) 
  {
  	parent = target;
      if (fill instanceof am4core.Color) 
      {
          return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
      }
      return fill;
  });
  
  var bullet0 = level0SeriesTemplate.bullets.push(new am4charts.LabelBullet());
  bullet0.locationX = 0.5;
  bullet0.locationY = 0.5;
  bullet0.label.text = "{name}";
  bullet0.label.fill = '#fff';
  bullet0.label.fontSize = 13;//fontSize>>
  bullet0.fill = am4core.color();
//  bullet0.tooltipText = '{name} : {value}' + unit + '({rate}%)';
  bullet0.cursorOverStyle = am4core.MouseCursorStyle.pointer;
  
  
  // level1 series template
  let level1SeriesTemplate = chart.seriesTemplates.create("1");
  level1SeriesTemplate.calculatePercent = true;
  let level1SeriesColumn = level1SeriesTemplate.columns.template;
  level1SeriesTemplate.strokeWidth = 5;
  level1SeriesColumn.column.cornerRadius(10,10,10,10);
  level1SeriesTemplate.columns.template.tooltipText = '{name} : {count}' + unit + '({rate2}%)';
  level1SeriesTemplate.columns.template.hoverOnFocus = true;

	 var hoverState2 = level1SeriesColumn.states.create("hover");

  // darken
  hoverState2.adapter.add("fill", function (fill, target) 
  {
      if (fill instanceof am4core.Color) 
      {
          return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
      }
      return fill;
  });

  
  var bullet1 = level1SeriesTemplate.bullets.push(new am4charts.LabelBullet());
  bullet1.locationX = 0.5;
  bullet1.locationY = 0.5;
  bullet1.label.text = "{name}";
  bullet1.label.fontSize = 13;
  bullet1.label.fill = '#fff';
//  bullet1.tooltipText = '{name} : {value}' + unit + '({rate}%)';
  bullet1.cursorOverStyle = am4core.MouseCursorStyle.pointer;
  
  function processData(data) 
  {
      var treeData = [];

      let cidx = 0;
      for (var brand in data) 
      {
          var brandData = { name: brand, children: [], color: chartColors[cidx], 
          		count: data[brand]['count'], sqrt: data[brand]['sqrt'], rate: data[brand]['rate'] }

          for (var model in data[brand]) 
          {
          	
          	let source = data[brand][model];
          	if(typeof source === 'string'){
          		brandData.children.push({ name : model
          			, count: parseInt(source.split(',')[0])
          			, sqrt : parseInt(source.split(',')[1])
          			, rate : parseFloat(source.split(',')[2])
          		});
          	}
                      
          } 
          treeData.push(brandData);
          cidx++;
      }
      return treeData;
  }
 
  chart.data = processData(data);

  //줌버튼 설정
  chart.zoomOutButton.disabled = true;
//  chart.zoomOutButton.background.cornerRadius(5,5,5,5);
//  chart.zoomOutButton.background.fill = '#25283D';
//  chart.zoomOutButton.background.states.getKey('hover').properties.fill = '#606271';
//  chart.zoomOutButton.cursorOverStyle = am4core.MouseCursorStyle.pointer;
//  chart.zoomOutButton.icon.stroke = '#EFD9CE'
//  chart.zoomOutButton.icon.strokeWidth = 2;
  
}


function area_treemap_chart3(chartId, data, unit, homeTxt)
{
	rmLoading(chartId);
    // create chart
	chartReg[chartId] = am4core.create(chartId, am4charts.TreeMap);
    chartReg[chartId].preloader.disabled = true;
    var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
    
    // only one level visible initially
    chartReg[chartId].maxLevels = 1;
    // define data fields
    chartReg[chartId].dataFields.value = 'count';
    chartReg[chartId].dataFields.name = "name";
    chartReg[chartId].dataFields.children = "children";
    chartReg[chartId].homeText = homeTxt;
    chartReg[chartId].dataFields.color = "color";
    chartReg[chartId].colors.step = 2;

    // enable navigation
    chartReg[chartId].navigationBar = new am4charts.NavigationBar();

    // level 0 series template
    var level0SeriesTemplate = chartReg[chartId].seriesTemplates.create("0");
    level0SeriesTemplate.strokeWidth = 3;
    level0SeriesTemplate.columns.template.column.cornerRadius(10,10,10,10);
    level0SeriesTemplate.columns.template.autoWrap = true;
    level0SeriesTemplate.columns.template.tooltipHTML = '{name} : {rate}%';
    level0SeriesTemplate.columns.template.hoverOnFocus = true;

    // create hover state
    var columnTemplate = level0SeriesTemplate.columns.template;
    var hoverState = columnTemplate.states.create("hover");

    var parent=null;
    // darken
    hoverState.adapter.add("fill", function (fill, target) 
    {
    	parent = target;
        if (fill instanceof am4core.Color) 
        {
            return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
        }
        return fill;
    });
    
    var bullet0 = level0SeriesTemplate.bullets.push(new am4charts.LabelBullet());
    bullet0.locationX = 0.5;
    bullet0.locationY = 0.5;
    bullet0.label.text = "{name}";
    bullet0.label.fill = '#000';
    bullet0.label.fontSize = 13;//fontSize>>
    bullet0.fill = am4core.color();
//    bullet0.tooltipText = '{name} : {value}' + unit + '({rate}%)';
    bullet0.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    bullet0.label.interactionsEnabled = false;
    
    // level1 series template
    let level1SeriesTemplate = chartReg[chartId].seriesTemplates.create("1");
    level1SeriesTemplate.calculatePercent = true;
    let level1SeriesColumn = level1SeriesTemplate.columns.template;
    level1SeriesTemplate.strokeWidth = 5;
    level1SeriesColumn.column.cornerRadius(10,10,10,10);
    level1SeriesTemplate.columns.template.tooltipText = '{name} : {rate}%';
    level1SeriesTemplate.columns.template.hoverOnFocus = true;

	 var hoverState2 = level1SeriesColumn.states.create("hover");

    // darken
    hoverState2.adapter.add("fill", function (fill, target) 
    {
        if (fill instanceof am4core.Color) 
        {
            return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
        }
        return fill;
    });

    
    var bullet1 = level1SeriesTemplate.bullets.push(new am4charts.LabelBullet());
    bullet1.locationX = 0.5;
    bullet1.locationY = 0.5;
    bullet1.label.text = "{name}";
    bullet1.label.fontSize = 13;
    bullet1.label.fill = '#000';
//    bullet1.tooltipText = '{name} : {value}' + unit + '({rate}%)';
    bullet1.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    bullet1.label.interactionsEnabled = false;
    function processData(data) 
    {
        var treeData = [];

        let cidx = 0;
        for (var brand in data) 
        {
            var brandData = { name: brand, children: [], color: chartColors[cidx], 
            		count: data[brand]['count'], sqrt: data[brand]['sqrt'], rate: data[brand]['rate'] }

            for (var model in data[brand]) 
            {
            	
            	let source = data[brand][model];
            	if(typeof source === 'string'){
            		brandData.children.push({ name : model
            			, count: parseInt(source.split(',')[0])
            			, sqrt : parseInt(source.split(',')[1])
            			, rate : parseFloat(source.split(',')[2])
            		});
            	}
                        
            }
            
            treeData.push(brandData);
            cidx++;
        }
        return treeData;
    }
    chartReg[chartId].data = processData(data);

    //줌버튼 설정
    chartReg[chartId].zoomOutButton.disabled = true;
//    chartReg[chartId].zoomOutButton.background.cornerRadius(5,5,5,5);
//    chartReg[chartId].zoomOutButton.background.fill = '#25283D';
//    chartReg[chartId].zoomOutButton.background.states.getKey('hover').properties.fill = '#606271';
//    chartReg[chartId].zoomOutButton.cursorOverStyle = am4core.MouseCursorStyle.pointer;
//    chartReg[chartId].zoomOutButton.icon.stroke = '#EFD9CE'
//    chartReg[chartId].zoomOutButton.icon.strokeWidth = 2;
 
	chartReg[chartId].events.on("ready", function(ev){
		indicator.hide(0);
	});    
    
}

//드릴다운 트리맵
function area_treemap_chart_nodepth(chartId, data, unit, homeTxt)
{  
	rmLoading(chartId);
    // create chart
	chartReg[chartId] = am4core.create(chartId, am4charts.TreeMap);
    chartReg[chartId].preloader.disabled = true;
    var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
    
    // only one level visible initially
    chartReg[chartId].maxLevels = 1;
    // define data fields
    chartReg[chartId].dataFields.value = 'count';
    chartReg[chartId].dataFields.name = "name";
    chartReg[chartId].dataFields.children = "children";
    chartReg[chartId].homeText = homeTxt;
    chartReg[chartId].dataFields.color = "color";
    chartReg[chartId].colors.step = 2;

    // enable navigation
    chartReg[chartId].navigationBar = new am4charts.NavigationBar();
    
    chartReg[chartId].numberFormatter.numberFormat = '#,###';

    // level 0 series template
    var level0SeriesTemplate = chartReg[chartId].seriesTemplates.create("0");
    level0SeriesTemplate.strokeWidth = 3;
    level0SeriesTemplate.columns.template.column.cornerRadius(10,10,10,10);
    level0SeriesTemplate.columns.template.autoWrap = true;
    level0SeriesTemplate.columns.template.tooltipHTML = '{name} : {count}' + unit + '({rate}%)';
    level0SeriesTemplate.columns.template.hoverOnFocus = true;
    
    // create hover state
    var columnTemplate = level0SeriesTemplate.columns.template;
    var hoverState = columnTemplate.states.create("hover");

    var parent=null;
    // darken
    hoverState.adapter.add("fill", function (fill, target) 
    {
    	parent = target;
        if (fill instanceof am4core.Color) 
        {
            return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
        }
        return fill;
    });
    
    var bullet0 = level0SeriesTemplate.bullets.push(new am4charts.LabelBullet());
    bullet0.locationX = 0.5;
    bullet0.locationY = 0.5;
    bullet0.label.text = "{name}";
    bullet0.label.fill = '#000';
    bullet0.label.fontSize = 13;//fontSize>>
    bullet0.fill = am4core.color();
//    bullet0.tooltipText = '{name} : {value}' + unit + '({rate}%)';
    bullet0.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    bullet0.label.interactionsEnabled = false;
    
    // level1 series template
    let level1SeriesTemplate = chartReg[chartId].seriesTemplates.create("1");
    level1SeriesTemplate.calculatePercent = true;
    let level1SeriesColumn = level1SeriesTemplate.columns.template;
    level1SeriesTemplate.strokeWidth = 5;
    level1SeriesColumn.column.cornerRadius(10,10,10,10);
    level1SeriesTemplate.columns.template.tooltipText = '{name} : {count}' + unit + '({rate}%)';
    level1SeriesTemplate.columns.template.hoverOnFocus = true;

	 var hoverState2 = level1SeriesColumn.states.create("hover");

    // darken
    hoverState2.adapter.add("fill", function (fill, target) 
    {
        if (fill instanceof am4core.Color) 
        {
            return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
        }
        return fill;
    });

    
    var bullet1 = level1SeriesTemplate.bullets.push(new am4charts.LabelBullet());
    bullet1.locationX = 0.5;
    bullet1.locationY = 0.5;
    bullet1.label.text = "{name}";
    bullet1.label.fontSize = 13;
    bullet1.label.fill = '#000';
//    bullet1.tooltipText = '{name} : {value}' + unit + '({rate}%)';
    bullet1.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    bullet1.label.interactionsEnabled = false;
    function processData(data) 
    {
        var treeData = [];

        let cidx = 0;
        for (var brand in data) 
        {
            var brandData = { name: brand, children: [], color: chartColors[cidx], 
            		count: data[brand]['count'], sqrt: data[brand]['sqrt'], rate: data[brand]['rate'] }
            
            brandData.children.push({ name: brand, children: [], color: chartColors[cidx], 
        		count: data[brand]['count'], sqrt: data[brand]['sqrt'], rate: data[brand]['rate'] });

            /*for (var model in data[brand]) 
            {
            	
            	let source = data[brand][model];
            	if(typeof source === 'string'){
            		brandData.children.push({ name : model
            			, count: parseInt(source.split(',')[0])
            			, sqrt : parseInt(source.split(',')[1])
            			, rate : parseFloat(source.split(',')[2])
            		});
            	}
                        
            }*/
            
            treeData.push(brandData);
            cidx++;
        }
        return treeData;
    }
    chartReg[chartId].data = processData(data);

    //줌버튼 설정
    chartReg[chartId].zoomOutButton.disabled = true;
//    chartReg[chartId].zoomOutButton.background.cornerRadius(5,5,5,5);
//    chartReg[chartId].zoomOutButton.background.fill = '#25283D';
//    chartReg[chartId].zoomOutButton.background.states.getKey('hover').properties.fill = '#606271';
//    chartReg[chartId].zoomOutButton.cursorOverStyle = am4core.MouseCursorStyle.pointer;
//    chartReg[chartId].zoomOutButton.icon.stroke = '#EFD9CE'
//    chartReg[chartId].zoomOutButton.icon.strokeWidth = 2;
 
	chartReg[chartId].events.on("ready", function(ev){
		indicator.hide(0);
	});    
    
}


/**
 * Y축 바차트
 * @param data
 * @returns
 */
function columnSeriesY(chartId, data)
{
    //데이터의 크기가 없으면 그리지 않는다
	rmLoading(chartId);
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    }

    //공통역역
    var chart = am4core.create(chartId, am4charts.XYChart);
    //옵션
    var categoryAxis = chart.yAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 20;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) //이벤트추가
    categoryAxis.fontSize = 12;//fontSize>>
    
    //Y축에 값을 넣는다
    var valueAxis = chart.xAxes.push(new am4charts.ValueAxis());
    valueAxis.tooltip.disabled = true;
    valueAxis.min = 0;
    valueAxis.fontSize = 12;//fontSize>>

    // 첫번째 컬럼을 넣는다
    var columnSeries1 = chart.series.push(new am4charts.ColumnSeries());
    columnSeries1.columns.template.width = am4core.percent(80); //두께
    columnSeries1.dataFields.categoryY = "category";
    columnSeries1.dataFields.valueX = "value1";
    columnSeries1.clustered = false;
    columnSeries1.columns.template.tooltipText = "{valueX.formatNumber('#.##')}%";
    columnSeries1.stroke= '#fff';
    columnSeries1.columns.template.adapter.add("fill", function(fill, target) 
    {
        return chart.colors.getIndex(target.dataItem.index);
    });

    chart.data = data;

    return chart;
}

//도넛차트
function area_donut_chart(chartId, data)
{
	rmLoading(chartId);
    //데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    }

    var chart = am4core.create(chartId, am4charts.RadarChart);
    
    chart.data = data; //Add data

    // Make chart not full circle
    chart.startAngle = -90;
    chart.endAngle = 180;
    chart.innerRadius = am4core.percent(20);

    //X축생성
    var categoryAxis = chart.yAxes.push(new am4charts.CategoryAxis());
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.grid.template.location = 20;
    categoryAxis.renderer.grid.template.strokeOpacity = 20;
    categoryAxis.renderer.minGridDistance = 10;
    categoryAxis.fontSize = 12;//fontSize>>
    
    categoryAxis.renderer.labels.template.horizontalCenter = "right";
    categoryAxis.renderer.labels.template.fontWeight = 500;
    categoryAxis.renderer.labels.template.adapter.add("fill", function(fill, target) 
    {
        return (target.dataItem.index >= 0) ? chart.colors.getIndex(target.dataItem.index) : fill;
    });

    var valueAxis = chart.xAxes.push(new am4charts.ValueAxis());
    valueAxis.renderer.grid.template.strokeOpacity = 0;
    valueAxis.renderer.labels.template.disabled = true;
    valueAxis.fontSize = 12;//fontSize>>
    
    // Create series
    var series1 = chart.series.push(new am4charts.RadarColumnSeries());
    series1.dataFields.valueX = "value2";
    series1.dataFields.categoryY = "category";
    series1.clustered = false;
    series1.columns.template.fill = new am4core.InterfaceColorSet().getFor("alternativeBackground");
    series1.columns.template.fillOpacity = 0.08;
    series1.columns.template.cornerRadiusTopLeft = 20;
    series1.columns.template.strokeWidth = 0;
    series1.columns.template.radarColumn.cornerRadius = 20;

    var series2 = chart.series.push(new am4charts.RadarColumnSeries());
    series2.dataFields.valueX = "value";
    series2.dataFields.categoryY = "category";
    series2.clustered = false;
    series2.columns.template.strokeWidth = 0;
    series2.columns.template.tooltipText = "[bold]{value}명({rate}%)[/]";
    series2.columns.template.radarColumn.cornerRadius = 20;

    series2.columns.template.adapter.add("fill", function(fill, target) 
    {
        return chart.colors.getIndex(target.dataItem.index);
    });
}

/**
 * Y축 스택차트
 * @param data
 * @returns
 */
function area_column_stack_chart(chartId, data , name1, name2)
{
	rmLoading(chartId);

	//데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    }

//    data = mergeRows(data, ['category']); //카테고리로 값을 합침

    //공통역역
    var chart = am4core.create(chartId, am4charts.XYChart);

    //옵션
    var categoryAxis = chart.yAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.dataFields.category = "category";
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.fontSize = 10;//fontSize>>
    categoryAxis.renderer.minGridDistance = 10;
    categoryAxis.tooltip.disabled = true;
    categoryAxis.title.text = '인원수(명)';
    categoryAxis.title.fontSize = 13;
    
    //Y축에 값을 넣는다
    var valueAxis = chart.xAxes.push(new am4charts.ValueAxis());
    valueAxis.tooltip.disabled = true;
    valueAxis.min = 0;
    valueAxis.fontSize = 12;//fontSize>>
    // 차트 축 단위 설정
    valueAxis.numberFormatter = new am4core.NumberFormatter();
    valueAxis.numberFormatter.numberFormat = '#a';
    valueAxis.numberFormatter.bigNumberPrefixes = [
    	  {number:1e+4,  suffix:'만'}
	];
    // 첫번째 컬럼을 넣는다
    var columnSeries1 = chart.series.push(new am4charts.ColumnSeries());
    columnSeries1.columns.template.width = am4core.percent(80); //두께
    columnSeries1.dataFields.categoryY = "category";
    columnSeries1.dataFields.valueX = "value1";
    columnSeries1.dataFields.rateX = "rate1";
    columnSeries1.name = name1;
    columnSeries1.stacked = true;
    columnSeries1.stroke = am4core.color("#47a3e0");
    columnSeries1.columns.template.tooltipText = "{valueX.value}명({rateX}%)";
    columnSeries1.columns.template.adapter.add("fill", function(fill, target)
    {
    	return am4core.color("#43b8e4");//남성
    });
    
    
    // 두번째 컬럼을 넣는다
    var columnSeries2 = chart.series.push(new am4charts.ColumnSeries());
    columnSeries2.columns.template.width = am4core.percent(50);
    columnSeries2.dataFields.categoryY = "category";
    columnSeries2.dataFields.valueX = "value2";
    columnSeries2.dataFields.rateX = "rate2";
    columnSeries2.name = name2;
    columnSeries2.stacked = true;
    columnSeries2.stroke = am4core.color("#f36464");
    columnSeries2.columns.template.tooltipText = "{valueX.value}명({rateX}%)";
    columnSeries2.columns.template.adapter.add("fill", function(fill, target) 
    {
        return am4core.color("#ff8549");//여성
    });
    
    //cell 색상1
    var columnTemplate = columnSeries1.columns.template;
    columnTemplate.fill = am4core.color("#5B9BD5");

    // Add legend
    chart.legend = new am4charts.Legend();
    chart.legend.position = "bottom";
    
    var markerTemplate = chart.legend.markers.template;//legend 사이즈
    markerTemplate.width = 9;
    markerTemplate.height = 9;

    chart.data = data;

    return chart;
}


function area_column_stack_chart_nat(chartId, data , name1, name2)
{
	rmLoading(chartId);

	//데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    }

//    data = mergeRows(data, ['category']); //카테고리로 값을 합침

    //공통역역
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);

    //옵션
    var categoryAxis = chartReg[chartId].yAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.dataFields.category = "category";
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.fontSize = 10;//fontSize>>
    categoryAxis.renderer.minGridDistance = 10;
    categoryAxis.tooltip.disabled = true;
    //categoryAxis.title.text = '인원수(명)';
    categoryAxis.title.fontSize = 13;
    
    //Y축에 값을 넣는다
    var valueAxis = chartReg[chartId].xAxes.push(new am4charts.ValueAxis());
    valueAxis.tooltip.disabled = true;
    valueAxis.min = 0;
    valueAxis.fontSize = 12;//fontSize>>
    // 차트 축 단위 설정
    valueAxis.numberFormatter = new am4core.NumberFormatter();
/*    valueAxis.numberFormatter.numberFormat = '#a';
    valueAxis.numberFormatter.bigNumberPrefixes = [
    	  {number:1e+4,  suffix:'만'}
	];*/
	var valueAxis2 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis2.tooltip.disabled = true;
    valueAxis2.renderer.opposite = true;
    valueAxis2.renderer.grid.template.disabled = true;
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    
    // 첫번째 컬럼을 넣는다
    var columnSeries1 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
    columnSeries1.columns.template.width = am4core.percent(80); //두께
    columnSeries1.dataFields.categoryY = "category";
    columnSeries1.dataFields.valueX = "value1";
    columnSeries1.dataFields.rateX = "rate1";
    columnSeries1.name = name1;
    columnSeries1.stacked = true;
    columnSeries1.stroke = am4core.color('#ffffff');
    columnSeries1.columns.template.tooltipText = "{valueX.value}명({rateX}%)";
    columnSeries1.columns.template.adapter.add("fill", function(fill, target)
    {
    	 return chartReg[chartId].colors.getIndex(target.dataItem.index);
    });
    
    
    // 두번째 컬럼을 넣는다
    var columnSeries2 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
    columnSeries2.columns.template.width = am4core.percent(50);
    columnSeries2.dataFields.categoryY = "category";
    columnSeries2.dataFields.valueX = "value2";
    columnSeries2.dataFields.rateX = "rate2";
    columnSeries2.name = name2;
    columnSeries2.stacked = true;
    columnSeries2.stroke = am4core.color("#f36464");
    columnSeries2.columns.template.tooltipText = "{valueX.value}명({rateX}%)";
    columnSeries2.columns.template.adapter.add("fill", function(fill, target) 
    {
        return am4core.color("#ff8549");//여성
    });
    
    //cell 색상1
    var columnTemplate = columnSeries1.columns.template;
    columnTemplate.fill = am4core.color("#5B9BD5");

    // Add legend
//    chartReg[chartId].legend = new am4charts.Legend();
//    chartReg[chartId].legend.position = "bottom";
    
//    var markerTemplate = chartReg[chartId].legend.markers.template;//legend 사이즈
//    markerTemplate.width = 9;
//    markerTemplate.height = 9;
    var label = valueAxis.renderer.labels.template;
    label.wrap = true;
    valueAxis.events.on("sizechanged", function(ev){
    	
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex); 
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -30;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });	
    
    
    chartReg[chartId].data = data;

    return chartReg[chartId];
}

function area_pie_chart(chartId, list, titleName)
{
	rmLoading(chartId);
	const pie_color = { //pie color fix
	 '숙박업':'#ff8549'
	,'여행업':'#477cd1'
	,'항공사':'#53b9a1'
	,'레저스포츠':'#e4d22a'
	,'면세점':'#47b5d1'
	,'쇼핑(면세점 제외)':'#4785d1'
	,'식음료':'#494c9e'
	,'문화서비스 및 유원시설':'#ec6504'
	,'문화서비스':'#ec6504'	
	,'카지노':'#c25800'
	,'렌터카':'#b1bc01'
	,'대중교통':'#f9bb00'
    ,'운송업':'#53b9a1'	
    ,'쇼핑업':'#4785d1'
    ,'여가서비스업':'#e4d22a'	
    ,'식음료업':'#494c9e'
    ,'온라인예약서비스업':'#c25800'
	};
		chartReg[chartId] = am4core.create(chartId, am4charts.PieChart);
	 	chartReg[chartId].innerRadius = am4core.percent(40);
	    var chartData = mergeRows(filterPieData(list), ['category'], false);
	    $.each(chartData, function(i, item){
	    		item.color = am4core.color(pie_color[item.category]);
	    });

	    chartReg[chartId].data = chartData;

	    var series = chartReg[chartId].series.push(new am4charts.PieSeries());
	    series.dataFields.value    = "value";
	    series.dataFields.category = "category";
	    series.slices.template.propertyFields.fill = "color";
	    series.labels.template.disabled = true;
	    series.ticks.template.disabled = true;
	    series.slices.template.tooltipText = '{category} : {value}%';
	    series.slices.template.hoverOnFocus = true;
	    series.hiddenState.properties.opacity    = 1;
	    series.hiddenState.properties.endAngle   = -90;
	    series.hiddenState.properties.startAngle = -90;

	    chartReg[chartId].legend = new am4charts.Legend();
	    chartReg[chartId].legend.fontSize = 13;
	    chartReg[chartId].legend.valueLabels.template.disabled = true;
	    
	    let marker = chartReg[chartId].legend.markers.template
	    marker.width = 15;
	    marker.height = 15;
	    
    return chartReg[chartId];
}


function area_pie_chart2(chartId, list, titleName)
{
	rmLoading(chartId);
	const pie_color = { //pie color fix
	 '남성':'#477cd1'
	,'여성':'#ff8549' 
	};
	 	var chart = am4core.create(chartId, am4charts.PieChart);
	 	chart.innerRadius = am4core.percent(40);
	    var chartData = mergeRows(filterPieData(list), ['category'], false);
	    $.each(chartData, function(i, item){
	    		item.color = am4core.color(pie_color[item.category]);
	    });

	    chart.data = chartData;

	    var series = chart.series.push(new am4charts.PieSeries());
	    series.dataFields.value    = "value";
	    series.dataFields.category = "category";
	    series.slices.template.propertyFields.fill = "color";
	    series.labels.template.disabled = true;
	    series.ticks.template.disabled = true;
	    series.slices.template.tooltipText = '{value}%';
	    series.slices.template.hoverOnFocus = true;
	    series.hiddenState.properties.opacity    = 1;
	    series.hiddenState.properties.endAngle   = -90;
	    series.hiddenState.properties.startAngle = -90;

	    chart.legend = new am4charts.Legend();
	    chart.legend.fontSize = 13;
	    chart.legend.valueLabels.template.disabled = true;
	    
	    let marker = chart.legend.markers.template
	    marker.width = 15;
	    marker.height = 15;
	    
    return chart;
}


function area_pie_chart3(chartId, list, titleName)
{
	rmLoading(chartId);
	const pie_color = { //pie color fix
	 '관광':'#ff8549'
	,'상용':'#477cd1'
	,'공용':'#53b9a1'
	,'기타':'#e4d22a'
	,'유학연수':'#47b5d1' 
	};
	 	var chart = am4core.create(chartId, am4charts.PieChart);
	 	chart.innerRadius = am4core.percent(40);
	    var chartData = mergeRows(filterPieData(list), ['category'], false);
 

	    chart.data = chartData;

	    var series = chart.series.push(new am4charts.PieSeries());
	    series.dataFields.value    = "value";
	    series.dataFields.category = "category";
	    series.slices.template.propertyFields.fill = "color";
	    series.labels.template.disabled = true;
	    series.ticks.template.disabled = true;
	    series.slices.template.tooltipText = '{value}%';
	    series.slices.template.hoverOnFocus = true;
	    series.hiddenState.properties.opacity    = 1;
	    series.hiddenState.properties.endAngle   = -90;
	    series.hiddenState.properties.startAngle = -90;

	    chart.legend = new am4charts.Legend();
	    chart.legend.fontSize = 13;
	    chart.legend.valueLabels.template.disabled = true;
	    
	    let marker = chart.legend.markers.template
	    marker.width = 15;
	    marker.height = 15;
	    
    return chart;
}


function area_pie_chart4(chartId, list, titleName)
{
	rmLoading(chartId);
	const pie_color = { //pie color fix
	 '숙박업':'#ff8549'
	,'여행업':'#477cd1'
	,'항공사':'#53b9a1'
	,'레저스포츠':'#e4d22a'
	,'면세점':'#47b5d1'
	,'쇼핑(면세점 제외)':'#4785d1'
	,'식음료':'#494c9e'
	,'문화서비스 및 유원시설':'#ec6504'
	,'카지노':'#c25800'
	,'렌터카':'#b1bc01'
	,'대중교통':'#f9bb00'
	};
	 	var chart = am4core.create(chartId, am4charts.PieChart);
	 	chart.innerRadius = am4core.percent(40);
	    var chartData = mergeRows(filterPieData(list), ['category'], false);
	    $.each(chartData, function(i, item){
	    	item.color = am4core.color(chartColors[i]);
	    });

	    chart.data = chartData;

	    var series = chart.series.push(new am4charts.PieSeries());
	    series.dataFields.value    = "value";
	    series.dataFields.category = "category";
	    series.slices.template.propertyFields.fill = "color";
	    series.labels.template.disabled = true;
	    series.ticks.template.disabled = true;
	    series.slices.template.tooltipText = '{category} : {value}%';
	    series.slices.template.hoverOnFocus = true;
	    series.hiddenState.properties.opacity    = 1;
	    series.hiddenState.properties.endAngle   = -90;
	    series.hiddenState.properties.startAngle = -90;

	    chart.legend = new am4charts.Legend(); 
	    chart.legend.maxHeight = 200; 
// 	    chart.legend.scrollable = true;
	    chart.legend.fontSize = 13;
	    chart.legend.valueLabels.template.disabled = true;
//	    chart.legend.position = "right";  
//	    chart.legend.horizontalCenter = "middle";
//	    chart.legend.verticalCenter   = "middle";
	    
	    let marker = chart.legend.markers.template
	    marker.width = 15;
	    marker.height = 15;
	     
	    
    return chart;
}
 

function area_pie_chart5(chartId, list, titleName, titleName1, doneChkMap)
{ 
	rmLoading(chartId);
		//데이터의 크기가 없으면 그리지 않는다
	    if(isNull(list) || list.length == 0)
	    {
	    	rmLoading(chartId);
	    	if (typeof doneChkMap != 'undefined') {
        		doneChkMap.set(chartId, true );
        	}
			noDataChartMsg(chartId);
	        return;
	    } 	
		
		//am4core.createDeferred( function(){
			var el = document.getElementById(chartId);
			if (el != null) {
				el.style.display = "block";
				el.classList.add("loading");
			}
			
			maybeDisposeChart(chartId);
			chartReg[chartId] = am4core.create(chartId, am4charts.PieChart);
		//	return chartReg[chartId];
		//}).then(function(chart){});
		//chartReg[chartId].dispatchImmediately('ready');
		
		chartReg[chartId].events.on("appeared", function(ev){
			rmLoading(chartId);
			if (typeof doneChkMap != 'undefined') {
				doneChkMap.set(chartId, true );
			}
			//chartReg[chartId].zoomOutButton.dispatchImmediately('hit');
		});
		
		chartReg[chartId].events.on("ready", function(ev){
		});
	 	
	 	//var chart = am4core.create(chartId, am4charts.PieChart);
		chartReg[chartId].innerRadius = am4core.percent(40);
	    var chartData = mergeRows(filterPieData(list), ['category'], false);
	    $.each(chartData, function(i, item){
	    		item.color = am4core.color(chartColors[i]);
	    });
	    chartReg[chartId].data = chartData;

	    var series = chartReg[chartId].series.push(new am4charts.PieSeries());
	    series.dataFields.value    = "value";
	    series.dataFields.category = "category";
	    series.slices.template.propertyFields.fill = "color"; 
	    series.slices.template.tooltipText = '{category} : {value}% \n방문자수: {text} 명';		  
	    series.slices.template.hoverOnFocus = true;
	    series.slices.template.fillOpacity = 1;
	    
	    var hs = series.slices.template.states.getKey("hover");
	    hs.properties.scale = 1;
	    hs.properties.fillOpacity = 0.5;
	    
	    
    return chartReg[chartId];
}


function area_pie_chart6(chartId, list, titleName)
{   
	rmLoading(chartId);
		//데이터의 크기가 없으면 그리지 않는다
	    if(isNull(list) || list.length == 0)
	    {
			noDataChartMsg(chartId);
	        return;
	    } 
	    chartReg[chartId] = am4core.create(chartId, am4charts.PieChart);
	 	chartReg[chartId].innerRadius = am4core.percent(0);
	    var chartData = mergeRows(filterPieData(list), ['category'], false);
	    $.each(chartData, function(i, item){
	    	item.color = am4core.color(chartColors[i]);
	    });

	    chartReg[chartId].data = chartData;

	    var series = chartReg[chartId].series.push(new am4charts.PieSeries());
	    series.dataFields.value    = "value";
	    series.dataFields.category = "category";
	    series.slices.template.propertyFields.fill = "color";
	    series.labels.template.disabled = true;
	    series.ticks.template.disabled = true;
	    series.slices.template.tooltipText = '{category} : {value}명 ({rate}%)';
	    series.slices.template.hoverOnFocus = true;
	    series.hiddenState.properties.opacity    = 1;
	    series.hiddenState.properties.endAngle   = -90;
	    series.hiddenState.properties.startAngle = -90;

	    chartReg[chartId].legend = new am4charts.Legend(); 
	    chartReg[chartId].legend.maxHeight = 200; 
// 	    chartReg[chartId].legend.scrollable = true;
	    chartReg[chartId].legend.fontSize = 13;
	    chartReg[chartId].legend.valueLabels.template.disabled = true;
//	    chartReg[chartId].legend.position = "right";  
//	    chartReg[chartId].legend.horizontalCenter = "middle";
//	    chartReg[chartId].legend.verticalCenter   = "middle";
	    
	    let marker = chartReg[chartId].legend.markers.template
	    marker.width = 15;
	    marker.height = 15;
	     
	    
    return chartReg[chartId];
}


function area_pie_chart7(chartId, list, titleName)
{   
	rmLoading(chartId);
		//데이터의 크기가 없으면 그리지 않는다
	    if(isNull(list) || list.length == 0)
	    {
			noDataChartMsg(chartId);
	        return;
	    } 
	    chartReg[chartId] = am4core.create(chartId, am4charts.PieChart);
	 	chartReg[chartId].innerRadius = am4core.percent(0);
	    var chartData = mergeRows(filterPieData(list), ['category'], false);
	    $.each(chartData, function(i, item){
	    	item.color = am4core.color(chartColors[i]);
	    });

	    chartReg[chartId].data = chartData;
	    var series = chartReg[chartId].series.push(new am4charts.PieSeries());
	    series.dataFields.value    = "value1";
	    series.dataFields.category = "category";
	    series.slices.template.propertyFields.fill = "color";
	    series.labels.template.disabled = true;
	    series.ticks.template.disabled = true;
	    series.slices.template.tooltipText = '{category} : {value1}명({value2}%)';
	    series.slices.template.hoverOnFocus = true;
	    series.hiddenState.properties.opacity    = 1;
	    series.hiddenState.properties.endAngle   = -90;
	    series.hiddenState.properties.startAngle = -90;

	    chartReg[chartId].legend = new am4charts.Legend(); 
	    chartReg[chartId].legend.maxHeight = 200; 
// 	    chartReg[chartId].legend.scrollable = true;
	    chartReg[chartId].legend.fontSize = 13;
	    chartReg[chartId].legend.valueLabels.template.disabled = true;
	    chartReg[chartId].legend.itemContainers._template.clickable = false;
	    chartReg[chartId].legend.itemContainers._template.focusable = false;
//	    chartReg[chartId].legend.position = "right";  
//	    chartReg[chartId].legend.horizontalCenter = "middle";
//	    chartReg[chartId].legend.verticalCenter   = "middle";
	    
	    let marker = chartReg[chartId].legend.markers.template
	    marker.width = 15;
	    marker.height = 15;
	     
	    
    return chartReg[chartId];
}


function area_pie_chart8(chartId, list, titleName)
{   
    if(isNull(list) || list.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    } 
    
    var templist = new Array();

    $.each(list, function (index, item)
    {
        if(item.valueGroup == '외부방문자 전년대비증감률(%)')
        {
            return;
        }

        templist.push(item);
    });

    var hid = 0;
    list = templist;

    // -----------------------년도별가공-----------------------------
    var dateGrp = []; // 데이터그룹
        dateMap = {};
    var i      = 0 ; // 그룹인덱스

    // 테이터 그룹별 구성
    $.each(list, function (index, item)
    {
        if(isNull(dateMap[item.dateGroup]))
        {
            dateGrp[i++] = item.dateGroup;
            dateMap[item.dateGroup] = new Array(); // 첫번째는 item을 넣는다
        }

        var row = dateMap[item.dateGroup]; // 종류를 가져온다.

        row.push(item);
    });

    var currDateRows = dateMap[dateGrp[dateGrp.length-1]]; // 현재날자의 데이터
    
    var pieChart = am4core.create(chartId, am4charts.PieChart); 
    pieChart.innerRadius = am4core.percent(0);  
    var chartData = mergeRows(filterPieData(currDateRows), ['valueGroup']);
    pieChart.data = chartData;
    
    $.each(chartData, function(i, item){
    	item.color = am4core.color(chartColors[i]);
    });
    
    var series = pieChart.series.push(new am4charts.PieSeries());
    series.dataFields.value    = "value";
    series.dataFields.category = "valueGroup";
    series.slices.template.propertyFields.fill = "color";
    series.slices.template.tooltipText = '{valueGroup} : {value} 건  ';
    series.slices.template.hoverOnFocus = true;
    series.labels.template.disabled = true; // 계산된값표시여부
    series.ticks.template.disabled = true;
    // this creates initial animation
    series.hiddenState.properties.opacity    = 1;
    series.hiddenState.properties.endAngle   = -90;
    series.hiddenState.properties.startAngle = -90;

    pieChart.legend = new am4charts.Legend();   
    //pieChart.legend.position = "right"; 
    pieChart.legend.maxHeight = 200; 
    pieChart.legend.fontSize = 12;
    pieChart.legend.valueLabels.template.disabled = false;   //파이차트 범례 값표시
    pieChart.legend.itemContainers._template.clickable = false;
    pieChart.legend.itemContainers._template.focusable = false;
    
    let marker = pieChart.legend.markers.template
    marker.width = 15;
    marker.height = 15;
    
    // 20241025 차트 그림 다운
    chartReg[chartId] = pieChart;
      
    return pieChart;
}
function area_pie_chart9(chartId, list, titleName)
{   
	rmLoading(chartId);
		//데이터의 크기가 없으면 그리지 않는다
	    if(isNull(list) || list.length == 0)
	    {
			noDataChartMsg(chartId);
	        return;
	    } 
	    chartReg[chartId] = am4core.create(chartId, am4charts.PieChart);
	 	chartReg[chartId].innerRadius = am4core.percent(0);
	    var chartData = mergeRows(filterPieData(list), ['category'], false);
	    $.each(chartData, function(i, item){
	    	item.color = am4core.color(chartColors[i]);
	    });

	    chartReg[chartId].data = chartData;

	    var series = chartReg[chartId].series.push(new am4charts.PieSeries());
	    series.dataFields.value    = "value";
	    series.dataFields.category = "category";
	    series.slices.template.propertyFields.fill = "color";
	    series.labels.template.disabled = true;
	    series.ticks.template.disabled = true;
	    series.slices.template.tooltipText = '{category} : {value}명 ({rate}%)';
	    series.slices.template.hoverOnFocus = true;
	    series.hiddenState.properties.opacity    = 1;
	    series.hiddenState.properties.endAngle   = -90;
	    series.hiddenState.properties.startAngle = -90;

	    chartReg[chartId].legend = new am4charts.Legend(); 
	    chartReg[chartId].legend.maxHeight = 200; 
// 	    chartReg[chartId].legend.scrollable = true;
	    chartReg[chartId].legend.fontSize = 13;
	    chartReg[chartId].legend.valueLabels.template.disabled = true;
	    chartReg[chartId].legend.itemContainers._template.clickable = false;
	    chartReg[chartId].legend.itemContainers._template.focusable = false;
	    chartReg[chartId].legend.position = "right";  
//	    chartReg[chartId].legend.horizontalCenter = "middle";
//	    chartReg[chartId].legend.verticalCenter   = "middle";
	    
	    let marker = chartReg[chartId].legend.markers.template
	    marker.width = 15;
	    marker.height = 15;
	     
	    
    return chartReg[chartId];
}
function area_pie_chart10(chartId, list, titleName)
{   
	rmLoading(chartId);
		//데이터의 크기가 없으면 그리지 않는다
	    if(isNull(list) || list.length == 0)
	    {
			noDataChartMsg(chartId);
	        return;
	    } 
	    chartReg[chartId] = am4core.create(chartId, am4charts.PieChart);
	 	chartReg[chartId].innerRadius = am4core.percent(0);
	    var chartData = mergeRows(filterPieData(list), ['category'], false);
	    $.each(chartData, function(i, item){
	    	item.color = am4core.color(chartColors[i]);
	    });

	    chartReg[chartId].data = chartData;

	    var series = chartReg[chartId].series.push(new am4charts.PieSeries());
	    series.dataFields.value    = "value";
	    series.dataFields.category = "category";
	    series.slices.template.propertyFields.fill = "color";
	    series.labels.template.disabled = true;
	    series.ticks.template.disabled = true;
	    series.slices.template.tooltipText = '{category} : {value}명 ({rate}%)';
	    series.slices.template.hoverOnFocus = true;
	    series.hiddenState.properties.opacity    = 1;
	    series.hiddenState.properties.endAngle   = -90;
	    series.hiddenState.properties.startAngle = -90;

	    chartReg[chartId].legend = new am4charts.Legend(); 
	    chartReg[chartId].legend.maxHeight = 200; 
// 	    chartReg[chartId].legend.scrollable = true;
	    chartReg[chartId].legend.fontSize = 13;
	    chartReg[chartId].legend.valueLabels.template.disabled = true;
	    chartReg[chartId].legend.itemContainers._template.clickable = false;
	    chartReg[chartId].legend.itemContainers._template.focusable = false;
	    chartReg[chartId].legend.position = "right";  
//	    chartReg[chartId].legend.horizontalCenter = "middle";
//	    chartReg[chartId].legend.verticalCenter   = "middle";
	    
	    let marker = chartReg[chartId].legend.markers.template
	    marker.width = 15;
	    marker.height = 15;
	     
	    
    return chartReg[chartId];
}

function area_XYChart(chartId, data, name1, name2)
{
	rmLoading(chartId);
	// am4core.useTheme(am4themes_animated);
	// Themes end
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    }
    if (chartReg[chartId]) {
    	
//    	chartReg[chartId].dispose();
//    	delete chartReg[chartId];
    	chartReg[chartId].data = data;
    	return chartReg[chartId];
    }
    
	// Create chart instance
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	
    chartReg[chartId].data = data;
	
	// Use only absolute numbers
    chartReg[chartId].numberFormatter.numberFormat = "#,##s";

	// Create axes
	var categoryAxis = chartReg[chartId].yAxes.push(new am4charts.CategoryAxis());
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.renderer.minGridDistance = 10;
	categoryAxis.renderer.inversed = true; 
	categoryAxis.tooltip.disabled = true;
	categoryAxis.fontSize = 12;//fontSize>> 

	var valueAxis = chartReg[chartId].xAxes.push(new am4charts.ValueAxis()); 
	valueAxis.renderer.minGridDistance = 40;
	valueAxis.renderer.ticks.template.length = 5;
	valueAxis.renderer.ticks.template.disabled = false;
	valueAxis.renderer.ticks.template.strokeOpacity = 0.4;
	valueAxis.tooltip.disabled = true; 
	valueAxis.fontSize = 12;//fontSize>>  
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
	valueAxis.strictMinMax = true;

	// Create series
	var male = chartReg[chartId].series.push(new am4charts.ColumnSeries());  
	male.columns.template.height = am4core.percent(50); //두께
	male.dataFields.valueX = "value1";
	male.name = name1;
	male.dataFields.categoryY = "category";
	male.clustered = false; 
	male.strokeWidth = 3; 
	male.columns.template.tooltipText = "남성 : {value1}명 ({rate1}%) ";  
	male.columns.template.hoverOnFocus = true;
	
	var female = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	female.columns.template.height = am4core.percent(50); //두께
	female.dataFields.valueX = "value2";
	female.name = name2;
	female.dataFields.categoryY = "category";
	female.clustered = false;
	female.stroke = '#ff8549';
	female.fill = '#ff8549';
	female.strokeWidth = 3; 
	female.columns.template.tooltipText= "여성 : {value2}명 ({rate2}%) ";  
	female.columns.template.hoverOnFocus = true;

	var topContainer = chartReg[chartId].chartContainer.createChild(am4core.Container);
	topContainer.layout = "absolute";
	topContainer.toBack();
	topContainer.paddingBottom = 15;
	topContainer.width = am4core.percent(100);
//	var chartTitle = topContainer.createChild(am4core.Label);
//	chartTitle.text = "|  성·연령별 방문객";
//	chartTitle.fontWeight = 400;
//	chartTitle.align = "left";
	
    // Add legend
	chartReg[chartId].legend = new am4charts.Legend();
	chartReg[chartId].legend.fontSize = 12;
	chartReg[chartId].legend.position = "top";
    
    var markerTemplate = chartReg[chartId].legend.markers.template;//legend 사이즈
    markerTemplate.width = 9;
    markerTemplate.height = 9;	
	
	   // X축 라벨 겹치지 않게 처리
    var label = valueAxis.renderer.labels.template;
    label.wrap = true;
    valueAxis.events.on("sizechanged", function(ev){
    	
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex); 
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -30;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });	
	
    return chartReg[chartId];
} 

function area_XYChartNoValue(chartId, data, name1, name2)
{
	rmLoading(chartId);
	// am4core.useTheme(am4themes_animated);
	// Themes end
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    }
    if (chartReg[chartId]) {
    	
//    	chartReg[chartId].dispose();
//    	delete chartReg[chartId];
    	chartReg[chartId].data = data;
    	return chartReg[chartId];
    }
    
	// Create chart instance
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	
    chartReg[chartId].data = data;
	
	// Use only absolute numbers
    chartReg[chartId].numberFormatter.numberFormat = "#,##s";

	// Create axes
	var categoryAxis = chartReg[chartId].yAxes.push(new am4charts.CategoryAxis());
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.renderer.minGridDistance = 10;
	categoryAxis.renderer.inversed = true; 
	categoryAxis.tooltip.disabled = true;
	categoryAxis.fontSize = 12;//fontSize>> 

	var valueAxis = chartReg[chartId].xAxes.push(new am4charts.ValueAxis()); 
	valueAxis.renderer.minGridDistance = 40;
	valueAxis.renderer.ticks.template.length = 5;
	valueAxis.renderer.ticks.template.disabled = false;
	valueAxis.renderer.ticks.template.strokeOpacity = 0.4;
	valueAxis.tooltip.disabled = true; 
	valueAxis.fontSize = 12;//fontSize>>  
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
	valueAxis.strictMinMax = true;

	var valueAxis2 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis2.tooltip.disabled = true;
    valueAxis2.renderer.opposite = true;
    valueAxis2.renderer.grid.template.disabled = true;
	
	// Create series
	var male = chartReg[chartId].series.push(new am4charts.ColumnSeries());  
	male.columns.template.height = am4core.percent(50); //두께
	male.dataFields.valueX = "value1";
	male.name = name1;
	male.dataFields.categoryY = "category";
	male.clustered = false; 
	male.strokeWidth = 3; 
	male.columns.template.tooltipText = "남성 : {rate1}% ";  
	male.columns.template.hoverOnFocus = true;

	var female = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	female.columns.template.height = am4core.percent(50); //두께
	female.dataFields.valueX = "value2";
	female.name = name2;
	female.dataFields.categoryY = "category";
	female.clustered = false;
	female.stroke = '#ff8549';
	female.fill = '#ff8549';
	female.strokeWidth = 3; 
	female.columns.template.tooltipText= "여성 : {rate2}% ";   
	female.columns.template.hoverOnFocus = true;

	var topContainer = chartReg[chartId].chartContainer.createChild(am4core.Container);
	topContainer.layout = "absolute";
	topContainer.toBack();
	topContainer.paddingBottom = 15;
	topContainer.width = am4core.percent(100);
//	var chartTitle = topContainer.createChild(am4core.Label);
//	chartTitle.text = "|  성·연령별 방문객";
//	chartTitle.fontWeight = 400;
//	chartTitle.align = "left";
	
    // Add legend
	chartReg[chartId].legend = new am4charts.Legend();
	chartReg[chartId].legend.fontSize = 12;
	chartReg[chartId].legend.position = "top";
    
    var markerTemplate = chartReg[chartId].legend.markers.template;//legend 사이즈
    markerTemplate.width = 9;
    markerTemplate.height = 9;	
	
	   // X축 라벨 겹치지 않게 처리
    var label = valueAxis.renderer.labels.template;
    label.wrap = true;
    valueAxis.events.on("sizechanged", function(ev){
    	
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex); 
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -30;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });	
	
    return chartReg[chartId];
} 

function area_XYChart_Notitle_NoValue(chartId, data, name1, name2)
{
	rmLoading(chartId);
	// am4core.useTheme(am4themes_animated);
	// Themes end
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    } 
    
    if (chartReg[chartId]) {
    	
//    	chartReg[chartId].dispose();
//    	delete chartReg[chartId];
    	// chartReg[chartId].data = data;
    	chartReg[chartId].dataSource.map =  data; //.data 일 경우 데이터셋의 변경이 있으나. Live 로 변경이 안되서. dataSource.url or map 로 변경
    	chartReg[chartId].dataSource.load(); //.url 일 경우 load() 는 사용 불가
    	//return chartReg[chartId];
    }
	// Create chart instance
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	
	chartReg[chartId].data = data;
	var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
	// Use only absolute numbers
	chartReg[chartId].numberFormatter.numberFormat = "#,##s";

	// Create axes
	var categoryAxis = chartReg[chartId].yAxes.push(new am4charts.CategoryAxis());
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.renderer.minGridDistance = 10;
	categoryAxis.renderer.inversed = true; 
	categoryAxis.tooltip.disabled = true;
	categoryAxis.fontSize = 12;//fontSize>> 

	var valueAxis = chartReg[chartId].xAxes.push(new am4charts.ValueAxis()); 
	valueAxis.renderer.minGridDistance = 40;
	valueAxis.renderer.ticks.template.length = 5;
	valueAxis.renderer.ticks.template.disabled = false;
	valueAxis.renderer.ticks.template.strokeOpacity = 0.4;
	valueAxis.tooltip.disabled = true; 
	valueAxis.fontSize = 12;//fontSize>>  
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
	valueAxis.strictMinMax = true; 
	
	// Create series
	var male = chartReg[chartId].series.push(new am4charts.ColumnSeries());  
	male.columns.template.height = am4core.percent(50); //두께
	male.name = name1;
	male.dataFields.valueX = "value1";
	male.dataFields.categoryY = "category";
	male.clustered = false; 
	male.strokeWidth = 3; 
	male.columns.template.tooltipText = "남성 : {rate1}% ";  
	male.columns.template.hoverOnFocus = true;
    
	var female = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	female.columns.template.height = am4core.percent(50); //두께
	female.name = name2;
	female.dataFields.valueX = "value2";
	female.dataFields.categoryY = "category";
	female.clustered = false;
	female.stroke = '#ff8549';
	female.fill = '#ff8549';
	female.strokeWidth = 3; 
	female.columns.template.tooltipText= "여성 : {rate2}% ";  
	female.columns.template.hoverOnFocus = true;
	
    // Add legend
	chartReg[chartId].legend = new am4charts.Legend();
	chartReg[chartId].legend.fontSize = 12;
	chartReg[chartId].legend.position = "top";
    
    var markerTemplate = chartReg[chartId].legend.markers.template;//legend 사이즈
    markerTemplate.width = 9;
    markerTemplate.height = 9;		
	
	// X축 라벨 겹치지 않게 처리
    var label = valueAxis.renderer.labels.template;
    label.wrap = true;
    valueAxis.events.on("sizechanged", function(ev){
    	
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex); 
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -20;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -20;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });	
    chartReg[chartId].events.on("ready", function(ev){
		indicator.hide(0);
	});    
    return chartReg[chartId];
} 

function area_XYChart_Notitle(chartId, data, name1, name2)
{
	rmLoading(chartId);
	// am4core.useTheme(am4themes_animated);
	// Themes end
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    } 
    
    if (chartReg[chartId]) {
    	
//    	chartReg[chartId].dispose();
//    	delete chartReg[chartId];
    	chartReg[chartId].data = data;
    	return chartReg[chartId];
    }
	// Create chart instance
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	
	chartReg[chartId].data = data;
	var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
	// Use only absolute numbers
	chartReg[chartId].numberFormatter.numberFormat = "#,##s";

	// Create axes
	var categoryAxis = chartReg[chartId].yAxes.push(new am4charts.CategoryAxis());
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.renderer.minGridDistance = 10;
	categoryAxis.renderer.inversed = true; 
	categoryAxis.tooltip.disabled = true;
	categoryAxis.fontSize = 12;//fontSize>> 

	var valueAxis = chartReg[chartId].xAxes.push(new am4charts.ValueAxis()); 
	valueAxis.renderer.minGridDistance = 40;
	valueAxis.renderer.ticks.template.length = 5;
	valueAxis.renderer.ticks.template.disabled = false;
	valueAxis.renderer.ticks.template.strokeOpacity = 0.4;
	valueAxis.tooltip.disabled = true; 
	valueAxis.fontSize = 12;//fontSize>>  
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
	valueAxis.strictMinMax = true; 
	
	// Create series
	var male = chartReg[chartId].series.push(new am4charts.ColumnSeries());  
	male.columns.template.height = am4core.percent(50); //두께
	male.name = name1;
	male.dataFields.valueX = "value1";
	male.dataFields.categoryY = "category";
	male.clustered = false; 
	male.strokeWidth = 3; 
	male.columns.template.tooltipText = "남성 : {value1}명 ({rate1}%) ";  
	male.columns.template.hoverOnFocus = true;
    
	var female = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	female.columns.template.height = am4core.percent(50); //두께
	female.name = name2;
	female.dataFields.valueX = "value2";
	female.dataFields.categoryY = "category";
	female.clustered = false;
	female.stroke = '#ff8549';
	female.fill = '#ff8549';
	female.strokeWidth = 3; 
	female.columns.template.tooltipText= "여성 : {value2}명 ({rate2}%) ";  
	female.columns.template.hoverOnFocus = true;
	
    // Add legend
	chartReg[chartId].legend = new am4charts.Legend();
	chartReg[chartId].legend.fontSize = 12;
	chartReg[chartId].legend.position = "top";
    
    var markerTemplate = chartReg[chartId].legend.markers.template;//legend 사이즈
    markerTemplate.width = 9;
    markerTemplate.height = 9;		
	
	// X축 라벨 겹치지 않게 처리
    var label = valueAxis.renderer.labels.template;
    label.wrap = true;
    valueAxis.events.on("sizechanged", function(ev){
    	
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex); 
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -20;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -20;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });	
    chartReg[chartId].events.on("ready", function(ev){
		indicator.hide(0);
	});    
    return chartReg[chartId];
} 

function area_XYChart_legend(chartId, data, name1, name2)
{
	rmLoading(chartId);
	// am4core.useTheme(am4themes_animated);
	// Themes end
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    } 

	//am4core.createDeferred( function(){
		var el = document.getElementById(chartId);
		if (el != null) {
			el.classList.add("loading");
		}
		
		maybeDisposeChart(chartId);
		chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	//	return chartReg[chartId];
	//}).then(function(chart){});
	//chartReg[chartId].dispatchImmediately('ready');
	
	chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
		chartReg[chartId].zoomOutButton.dispatchImmediately('hit');
	});
	
	// Create chart instance
    //chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	
	chartReg[chartId].data = data;
	
	// Use only absolute numbers
	chartReg[chartId].numberFormatter.numberFormat = "#,##s";

	// Create axes
	var categoryAxis = chartReg[chartId].yAxes.push(new am4charts.CategoryAxis());
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.renderer.minGridDistance = 10;
	categoryAxis.renderer.inversed = true; 
	categoryAxis.tooltip.disabled = true;
	categoryAxis.fontSize = 12;//fontSize>> 

	var valueAxis = chartReg[chartId].xAxes.push(new am4charts.ValueAxis()); 
	valueAxis.renderer.minGridDistance = 40;
	valueAxis.renderer.ticks.template.length = 5;
	valueAxis.renderer.ticks.template.disabled = false;
	valueAxis.renderer.ticks.template.strokeOpacity = 0.4;
	valueAxis.tooltip.disabled = true; 
	valueAxis.fontSize = 12;//fontSize>>  
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
	valueAxis.strictMinMax = true; 
	
	var valueAxis2 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis2.tooltip.disabled = true;
    valueAxis2.renderer.opposite = true;
    valueAxis2.renderer.grid.template.disabled = true;
    
	// Create series
	var male = chartReg[chartId].series.push(new am4charts.ColumnSeries());  
	male.columns.template.height = am4core.percent(50); //두께
	male.name = name1;
	male.dataFields.valueX = "value1";
	male.dataFields.categoryY = "category";
	male.clustered = false; 
	male.strokeWidth = 3; 
	male.columns.template.tooltipText = "남성 : {value1}명 ({rate1}%) ";  
	male.legendSettings.labelText = name1;
	male.columns.template.hoverOnFocus = true;

	var female = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	female.columns.template.height = am4core.percent(50); //두께
	female.name = name2;
	female.dataFields.valueX = "value2";
	female.dataFields.categoryY = "category";
	female.clustered = false;
	female.stroke = '#ff8549';
	female.fill = '#ff8549';
	female.strokeWidth = 3; 
	female.columns.template.tooltipText= "여성 : {value2}명 ({rate2}%) ";  
	female.legendSettings.labelText = name2;
	female.columns.template.hoverOnFocus = true;


    // Add legend
	chartReg[chartId].legend = new am4charts.Legend();
	chartReg[chartId].legend.fontSize = 12;
	chartReg[chartId].legend.position = "top";
    
    var markerTemplate = chartReg[chartId].legend.markers.template;//legend 사이즈
    markerTemplate.width = 9;
    markerTemplate.height = 9;		
    
	// X축 라벨 겹치지 않게 처리
    var label = valueAxis.renderer.labels.template;
    label.wrap = true;
    valueAxis.events.on("sizechanged", function(ev){
    	
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex); 
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -20;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -20;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });	 
    
    return chartReg[chartId];
} 

function area_XYChart_legend_2(chartId, data, name1, name2, doneChkMap)
{
	rmLoading(chartId);
	// am4core.useTheme(am4themes_animated);
	// Themes end
    if(isNull(data) || data.length == 0)
    {
        rmLoading(chartId);
    	if (typeof doneChkMap != 'undefined') {
        	doneChkMap.set(chartId, true );
        }
		noDataChartMsg(chartId);
        return;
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
	});
    
	// Create chart instance
    //chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	
	chartReg[chartId].data = data;
	
	// Use only absolute numbers
	chartReg[chartId].numberFormatter.numberFormat = "#,##s";

	// Create axes
	var categoryAxis = chartReg[chartId].yAxes.push(new am4charts.CategoryAxis());
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.renderer.minGridDistance = 10;
	categoryAxis.renderer.inversed = true; 
	categoryAxis.tooltip.disabled = true;
	categoryAxis.fontSize = 12;//fontSize>> 

	var valueAxis = chartReg[chartId].xAxes.push(new am4charts.ValueAxis()); 
	valueAxis.renderer.minGridDistance = 40;
	valueAxis.renderer.ticks.template.length = 5;
	valueAxis.renderer.ticks.template.disabled = false;
	valueAxis.renderer.ticks.template.strokeOpacity = 0.4;
	valueAxis.tooltip.disabled = true; 
	valueAxis.fontSize = 12;//fontSize>>  
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
	valueAxis.strictMinMax = true; 
	
	var valueAxis2 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis2.tooltip.disabled = true;
    valueAxis2.renderer.opposite = true;
    valueAxis2.renderer.grid.template.disabled = true;
    
	// Create series
	var male = chartReg[chartId].series.push(new am4charts.ColumnSeries());  
	male.columns.template.height = am4core.percent(50); //두께
	male.name = name1;
	male.dataFields.valueX = "value1";
	male.dataFields.categoryY = "category";
	male.clustered = false; 
	male.strokeWidth = 3; 
	male.columns.template.tooltipText = "남성 : {value1} % ";  
	male.legendSettings.labelText = name1;
	male.columns.template.hoverOnFocus = true;

	var female = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	female.columns.template.height = am4core.percent(50); //두께
	female.name = name2;
	female.dataFields.valueX = "value2";
	female.dataFields.categoryY = "category";
	female.clustered = false;
	female.stroke = '#ff8549';
	female.fill = '#ff8549';
	female.strokeWidth = 3; 
	female.columns.template.tooltipText= "여성 : {value2} % ";  
	female.legendSettings.labelText = name2;
	female.columns.template.hoverOnFocus = true;

    // Add legend
	chartReg[chartId].legend = new am4charts.Legend();
	chartReg[chartId].legend.fontSize = 12;
	chartReg[chartId].legend.position = "top";
    
    var markerTemplate = chartReg[chartId].legend.markers.template;//legend 사이즈
    markerTemplate.width = 9;
    markerTemplate.height = 9;		
    
	// X축 라벨 겹치지 않게 처리
    var label = valueAxis.renderer.labels.template;
    label.wrap = true;
    valueAxis.events.on("sizechanged", function(ev){
    	
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex); 
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -20;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -20;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });	 
    
    return chartReg[chartId];
} 



function area_XYChart_Notitle2(chartId, data, name1, name2)
{
	rmLoading(chartId);
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
        noDataChartMsg(chartId);
        return;
    }	
	
	// am4core.useTheme(am4themes_animated);
	// Themes end

	// Create chart instance
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	
	chartReg[chartId].data = data;
	
	// Use only absolute numbers
	chartReg[chartId].numberFormatter.numberFormat = "#,##s";

	// Create axes
	var categoryAxis = chartReg[chartId].yAxes.push(new am4charts.CategoryAxis());
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.renderer.minGridDistance = 10;
	categoryAxis.renderer.inversed = true; 
	categoryAxis.tooltip.disabled = true;
	categoryAxis.fontSize = 12;//fontSize>>  


	var valueAxis = chartReg[chartId].xAxes.push(new am4charts.ValueAxis()); 
	valueAxis.renderer.minGridDistance = 40;
	valueAxis.renderer.ticks.template.length = 5;
	valueAxis.renderer.ticks.template.disabled = false;
	valueAxis.renderer.ticks.template.strokeOpacity = 0.4;
	valueAxis.tooltip.disabled = true; 
	valueAxis.fontSize = 12;//fontSize>>  
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
	valueAxis.strictMinMax = true;
	/*	valueAxis.numberFormatter = new am4core.NumberFormatter();
	valueAxis.numberFormatter.numberFormat = '#,##a';
	valueAxis.numberFormatter.bigNumberPrefixes = [
		 {number:1e+4,  suffix:' 만'}
		,{number:1e+8,  suffix:' 억'}
		,{number:1e+12, suffix:' 조'}
	] */
	
	// Create series
	var male = chartReg[chartId].series.push(new am4charts.ColumnSeries());  
	male.columns.template.height = am4core.percent(50); //두께
	male.dataFields.valueX = "value1";
	male.dataFields.categoryY = "category";
	male.clustered = false; 
	male.strokeWidth = 3; 
	male.columns.template.tooltipText = "남성 : {value1}원 ";  
	male.columns.template.hoverOnFocus = true;

	var female = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	female.columns.template.height = am4core.percent(50); //두께
	female.dataFields.valueX = "value2";
	female.dataFields.categoryY = "category";
	female.clustered = false;
	female.stroke = '#ff8549';
	female.fill = '#ff8549';
	female.strokeWidth = 3; 
	female.columns.template.tooltipText= "여성 : {value2}원 ";  
	female.columns.template.hoverOnFocus = true;
	 
	// X축 라벨 겹치지 않게 처리
    var label = valueAxis.renderer.labels.template;
    label.wrap = true;
    valueAxis.events.on("sizechanged", function(ev){
    	
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex); 
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -30;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });	
	
    return chartReg[chartId];
} 

function XYChartNew(chartId, data, titleName){ 
	rmLoading(chartId);
    
	// am4core.useTheme(am4themes_animated);
	
	var chart = am4core.create("chartdiv", am4charts.XYChart);
    
	chart.data = data; 

	// Create axes
	var categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.grid.template.location = 0;
 
	var valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
	valueAxis.renderer.inside = true;
	valueAxis.renderer.labels.template.disabled = true;
	valueAxis.min = 0;
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
	valueAxis.strictMinMax = true;
   
 
	// Create series
	function createSeries(field, name, colorfill) {
	  
	  // Set up series
	  var series = chart.series.push(new am4charts.ColumnSeries());
	  series.name = name;
	  series.dataFields.valueY = field;
	  series.dataFields.categoryX = "category";
	  series.stroke = colorfill;
	  series.fill = colorfill;
	  series.sequencedInterpolation = true;
	  
	  // Make it stacked
	  series.stacked = true;
	  
	  // Configure columns
	  series.columns.template.width = am4core.percent(60);
	  series.columns.template.tooltipText = "[bold]{name}[/]\n[font-size:14px]{categoryX}: {valueY}";
	  
	  // Add label
	  var labelBullet = series.bullets.push(new am4charts.LabelBullet());
	  labelBullet.label.text = "{valueY}";
	  labelBullet.locationY = 0.5;
	  labelBullet.label.hideOversized = true;
	  labelBullet.hoverOnFocus = true;

	  return series;
	}

  	createSeries("value1", "남성", "#ffae86");
	createSeries("value2", "여성", "#ffd386");
	createSeries("value3", "승무원", "#bbdfed");  


	// Legend
	chart.legend = new am4charts.Legend();	
}

function simple_group_Bar_chart_Button(chartId, data, titleName, barName1, barName2, isFixed)
{
	rmLoading(chartId);
	//데이터의 크기가 없으면 그리지 않는다
	if(isNull(data) || data.length == 0)
	{
		noDataChartMsg(chartId);
		return;
	}
	
	//공통역역
//	am4core.useTheme(am4themes_animated);
	var chart = am4core.create(chartId, am4charts.XYChart);
	chart.paddingBottom = 50;
	
	if(!isNull(titleName))
	{
		var title = chart.titles.create();
		title.text = "[bold font-size: 20]" + titleName;
		title.textAlign = "middle";
	}
	
	//1
	var categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.renderer.minGridDistance = 50;//거리
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.dataFields.category = "category";
	categoryAxis.dataItems.template.text = "";
//	categoryAxis.renderer.cellStartLocation = 0.1;
//	categoryAxis.renderer.cellEndLocation = 0.9;
	
	categoryAxis.adapter.add("tooltipText", function(tooltipText, target){
		return categoryAxis.tooltipDataItem.dataContext.colg1;
	});
	
	//Y축에 값을 넣는다
	var valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
	valueAxis.cursorTooltipEnabled = false;
//	valueAxis.numberFormatter = new am4core.NumberFormatter();
//	valueAxis.numberFormatter.numberFormat = '#,##a';
//	valueAxis.numberFormatter.bigNumberPrefixes = [
//		 {number:1e+4,  suffix:' 만'}
//		,{number:1e+8,  suffix:' 억'}
//		,{number:1e+12, suffix:' 조'}
//	]
//	valueAxis.min = 0;
	
	// 버튼컨테이너추가
	 var valueSet = new Set();
	    // 테이터 그룹별 구성
	    $.each(data, function(index, item) {
	        valueSet.add(item.realName);
	    });
    var valueBtnCont = addButtoncontainer(chart, "bottom", 50);

    var buttons = new Array();
    
    valueSet.forEach(function(value) {
        if (isNull(value)) {
            return;
        }

        var button = addButton(valueBtnCont, value);

        // 1개만활성화 고정값이 있는것과 없는것 분기
        if(isFixed){
        	if (value=='외부방문자(b+c)'||value=='전체지출액(a+b+c)'||value=='숙박자수(b+c+d)') {
        		button.isActive = true;
        	} else {
        		button.isActive = false;
        	}
        }else{
        	if (buttons.length==0) {
        		button.isActive = true;
        	} else {
        		button.isActive = false;
        	}
        }

        buttons.push(button);

        // 버튼 Event생성
        button.events.on("hit", function(event) {
            if (button.isActive) {
                return;
            }

            $.each(buttons, function(index, item) {
                item.isActive = false;
            });

            button.isActive = true;

            var list = new Array();

            // 현재선택된 년도의 rows
            $.each(data, function(index, item) {
                $.each(buttons, function(idx, btn) {
                    // 버튼이 활성화되어 있을때만 추가
                    if (btn.isActive) {
                        if (item.realName == btn.label.text) {
                            list.push(item);
                        }
                    }
                });
            });

            let chartData = mergeBarGroup(list);
            chart.data = chartData;
            makeGroupLineT(chart, categoryAxis, chartData);

        });
    });
    
    var columnSeries2 = chart.series.push(new am4charts.ColumnSeries());
	columnSeries2.columns.template.width = am4core.percent(40); //두께
	columnSeries2.dataFields.categoryX = "category";
	columnSeries2.dataFields.valueY = "value2";
	columnSeries2.name = barName2;
	columnSeries2.clustered = false;
	columnSeries2.fill = '#43b8e4';
	columnSeries2.stroke = am4core.color("#43b8e4");
	columnSeries2.toBack();
	//툴팁
	columnSeries2.tooltipText = " {valueY.value}[/]";
	columnSeries2.columns.template.tooltipText= " {valueY.value}"; 
	columnSeries2.columns.template.hoverOnFocus = true;
	
	columnSeries2.columns.template.column.adapter.add('cornerRadiusTopLeft',topRadius);//좌측위둥글
	columnSeries2.columns.template.column.adapter.add('cornerRadiusTopRight',topRadius);//우측위둥글
	columnSeries2.columns.template.column.adapter.add('cornerRadiusBottomLeft',bottomRadius);//좌측아래둥글
	columnSeries2.columns.template.column.adapter.add('cornerRadiusBottomRight',bottomRadius);//우측아래둥글
	// 첫번째 컬럼을 넣는다
	var columnSeries1 = chart.series.push(new am4charts.ColumnSeries());
	columnSeries1.columns.template.width = am4core.percent(30); //두께
	columnSeries1.dataFields.categoryX = "category";
	columnSeries1.dataFields.valueY = "value1";
	columnSeries1.name = barName1;
	columnSeries1.clustered = false;
	columnSeries1.fill = '#ff8549';
	columnSeries1.stroke = am4core.color("#ff8549");
	
	//툴팁
	columnSeries1.tooltipText = " {valueY.value}[/]";
	columnSeries1.columns.template.tooltipText= " {valueY.value}"; 
	columnSeries1.columns.template.hoverOnFocus = true;
	
	//모서리 둥글게
	columnSeries1.columns.template.column.adapter.add('cornerRadiusTopLeft',topRadius);//좌측위둥글
	columnSeries1.columns.template.column.adapter.add('cornerRadiusTopRight',topRadius);//우측위둥글
	columnSeries1.columns.template.column.adapter.add('cornerRadiusBottomLeft',bottomRadius);//좌측아래둥글
	columnSeries1.columns.template.column.adapter.add('cornerRadiusBottomRight',bottomRadius);//우측아래둥글
	
	//막대edge 둥글게
	function topRadius(radius,target){
		return (target.dataItem && (target.dataItem.valueY < 0)) ? 0 : 5;
	}
	function bottomRadius(radius,target){
		return (target.dataItem && (target.dataItem.valueY > 0)) ? 0 : 5;
	}
	// 범위지정 옵션
	var rangeTemplate = categoryAxis.axisRanges.template;
	rangeTemplate.tick.disabled      = false;
	rangeTemplate.tick.location      = 0;
	rangeTemplate.tick.length        = 60;
	rangeTemplate.label.tooltip      = new am4core.Tooltip();
	rangeTemplate.label.tooltip.dy   = -10;
	rangeTemplate.label.cloneTooltip = false;
	
	
	
/*	chart.scrollbarX = new am4core.Scrollbar();
	chart.scrollbarX.parent = chart.topAxesContainer;
	chart.scrollbarX.start = 0;
	chart.mouseWheelBehavior  = "panX";
	chart.plotContainer.mouseOptions.sensitivity = 3;*/
	//-------- 스크롤 추가-------(이상훈)
	
	chart.cursor = new am4charts.XYCursor();
	chart.cursor.xAxis = categoryAxis;
	chart.cursor.fullWidthLineX = true;
	chart.cursor.lineX.strokeWidth = 0;
	chart.cursor.lineX.fill = am4core.color("#8F3985");
	chart.cursor.lineX.fillOpacity = 0.1;
	
/*	
    chart.legend = new am4charts.Legend();
    chart.legend.position = "bottom";
    chart.legend.zIndex = 100;
    chart.legend.paddingTop = 20;
    chart.legend.fontSize = 16;
	//범례 항목 순서 반전
	chart.legend.reverseOrder= true;
	
    var markerTemplate = chart.legend.markers.template;//legend 사이즈
    markerTemplate.width = 15;
    markerTemplate.height = 15;
    */
	var list = new Array();

    // 현재선택된 년도의 rows
    $.each(data, function(index, item) {
        $.each(buttons, function(idx, btn) {
            // 버튼이 활성화되어 있을때만 추가
            if (btn.isActive) {
                if (item.realName == btn.label.text) {
                    list.push(item);
                }
            }
        });
    });

    var chartData = mergeBarGroup(list);
    chart.data = chartData;
    makeGroupLineT(chart, categoryAxis, chartData);
    chart.scrollbarX.end = 14/chartData.length;
	//파일다운로드
	//fileDownLoad(chart);
	
	//차트 공통
	commonLoad(chart);
	
	return chart;
	
	/**
	 * 바그룹별로
	 * @param list
	 * @param lineGr
	 * @returns
	 */
	function mergeBarGroup(list)
	{
		// 선은 1개이기 때문에 나머지 데이터를 합침
		var objtmp = {}; //임시작업객체
		
		// 구분값별로 처리 함 
		$.each(list, function (index, item) 
				{
			if(item.colg1.indexOf("계")>0|| item.colg1 == 'Total' || isNull(item.colg2))
			{
				return;
			}else
			{
				var category = nvl(item.colg3) + nvl(item.colg2) + nvl(item.colg1);
			}
			
			if(isNull(objtmp[category]))
			{
				item.category = category; //카테고리변경
				objtmp[category] = JSON.parse(JSON.stringify(item)); //첫번째는 item을 넣는다 deepcopy
			}
			
			var row = objtmp[category]; //종류를 가져온다.
			
			row['value'+item.realName] = nvl(row['value'+item.realName]) + nvl(item.value);
				});
		
		var data = new Array();
		
		$.each(objtmp, function (index, item) 
				{
			data.push(item);
				});
		
		return data;
	}
	
}

function cnvtLin_chart(chartId, data, param){
	rmLoading(chartId);
	
	let chart = am4core.create(chartId, am4charts.XYChart);
	
	chart.data = data;

    let categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.dataFields.category = "base";
    categoryAxis.renderer.minGridDistance = 10;
    categoryAxis.fontSize = 10;//fontSize>>
    
	let valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
	valueAxis.tooltip.disabled = false;
	valueAxis.renderer.minWidth = 10;
	valueAxis.cursorTooltipEnabled = false;
	valueAxis.fontSize = 10;//fontSize>>
	// 차트 축 단위 설정
	valueAxis.numberFormatter = new am4core.NumberFormatter();
	valueAxis.numberFormatter.numberFormat = '#a'; 

    //createSeries
	let series = chart.series.push(new am4charts.LineSeries());
    series.dataFields.valueY = "itsNum";
    series.dataFields.categoryX = 'base'; 
    series.stroke = am4core.color('#ffae86');
    
}


function TimeZoneChar(chartId, data, titleName){ 
	rmLoading(chartId);
    
	// Themes begin
	 // am4core.useTheme(am4themes_animated);
	// Themes end
	var container = am4core.create(chartId, am4core.Container);
	chartReg[chartId] = container;
    container.width  = am4core.percent(100);
    container.height = am4core.percent(100);
    var chart =  container.createChild(am4charts.XYChart);
    
//	var chart = am4core.create(chartId, am4charts.XYChart);
	chart.maskBullets = false;

	var xAxis = chart.xAxes.push(new am4charts.CategoryAxis());
	var yAxis = chart.yAxes.push(new am4charts.CategoryAxis());

	xAxis.dataFields.category = "weekday";
	yAxis.dataFields.category = "hour";

	xAxis.renderer.grid.template.disabled = true;
	xAxis.renderer.minGridDistance = 40;
	xAxis.fontSize = 13;//fontSize>>

	yAxis.renderer.grid.template.disabled = true;
	yAxis.renderer.inversed = true;
	yAxis.renderer.minGridDistance = 30;
	yAxis.fontSize = 13;//fontSize>>
	yAxis.visible = false;
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
	//yAxis.strictMinMax = true;
	
	var series = chart.series.push(new am4charts.ColumnSeries());
	series.dataFields.categoryX = "weekday";
	series.dataFields.categoryY = "hour";
	series.dataFields.value = "value";
	series.sequencedInterpolation = true;
	series.defaultState.transitionDuration = 0;

	var bgColor = new am4core.InterfaceColorSet().getFor("background");

	var columnTemplate = series.columns.template;
	columnTemplate.strokeWidth = 1;
	columnTemplate.strokeOpacity = 0.2;
	columnTemplate.stroke = bgColor;
/*	columnTemplate.tooltipText = "{weekday}, {hour}: {value.workingValue.formatNumber('#,##0')} 명";*/
	columnTemplate.tooltipText = "{ymd} {weekday}\n {hour}\n 방문자 집중율: {value} % ";
	columnTemplate.width = am4core.percent(100);
	columnTemplate.height = am4core.percent(100);

	series.heatRules.push({
	  target: columnTemplate,
	  property: "fill",
	  min: am4core.color(bgColor),
	  max: chart.colors.getIndex(0)
	});

	// heat legend
	var heatLegend = chart.bottomAxesContainer.createChild(am4charts.HeatLegend);
	heatLegend.width = am4core.percent(100);
	heatLegend.series = series;
	heatLegend.valueAxis.renderer.labels.template.fontSize = 9;
	heatLegend.valueAxis.renderer.minGridDistance = 30;

	// heat legend behavior
	series.columns.template.events.on("over", function(event) {
	  handleHover(event.target);
	})

	series.columns.template.events.on("hit", function(event) {
	  handleHover(event.target);
	})

	function handleHover(column) {
	  if (!isNaN(column.dataItem.value)) {
	    heatLegend.valueAxis.showTooltipAt(column.dataItem.value)
	  }
	  else {
	    heatLegend.valueAxis.hideTooltip();
	  }
	}

	series.columns.template.events.on("out", function(event) {
	  heatLegend.valueAxis.hideTooltip();
	})
	
	chart.data = data ;
}

function TimeZoneChartMonth(chartId, data, titleName){ 
	rmLoading(chartId);
    
	// Themes begin
	 // am4core.useTheme(am4themes_animated);
	// Themes end
	var container = am4core.create(chartId, am4core.Container);
    container.width  = am4core.percent(100);
    container.height = am4core.percent(100);
    chartReg[chartId] =  container.createChild(am4charts.XYChart);
    
//	var chart = am4core.create(chartId, am4charts.XYChart);
    chartReg[chartId].maskBullets = false;

	var xAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
	var yAxis = chartReg[chartId].yAxes.push(new am4charts.CategoryAxis());

	xAxis.dataFields.category = "weekday";
	yAxis.dataFields.category = "hour";

	xAxis.renderer.grid.template.disabled = true;
	xAxis.renderer.minGridDistance = 40;
	xAxis.fontSize = 13;//fontSize>>

	yAxis.renderer.grid.template.disabled = true;
	yAxis.renderer.inversed = true;
	yAxis.renderer.minGridDistance = 30;
	yAxis.fontSize = 13;//fontSize>>
	yAxis.visible = false;
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
	//yAxis.strictMinMax = true;
	
	var series = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	series.dataFields.categoryX = "weekday";
	series.dataFields.categoryY = "hour";
	series.dataFields.value = "value";
	series.sequencedInterpolation = true;
	series.defaultState.transitionDuration = 0;

	var bgColor = new am4core.InterfaceColorSet().getFor("background");

	var columnTemplate = series.columns.template;
	columnTemplate.strokeWidth = 1;
	columnTemplate.strokeOpacity = 0.2;
	columnTemplate.stroke = bgColor;
	columnTemplate.tooltipText = "{ymd} {weekday}\n {hour}\n 방문자 집중율: {valueStr} % ";
	columnTemplate.width = am4core.percent(100);
	columnTemplate.height = am4core.percent(100);

	series.heatRules.push({
	  target: columnTemplate,
	  property: "fill",
	  min: am4core.color(bgColor),
	  max: chartReg[chartId].colors.getIndex(0)
	});

	// heat legend
	var heatLegend = chartReg[chartId].bottomAxesContainer.createChild(am4charts.HeatLegend);
	heatLegend.width = am4core.percent(100);
	heatLegend.series = series;
	heatLegend.valueAxis.renderer.labels.template.fontSize = 9;
	heatLegend.valueAxis.renderer.minGridDistance = 30;

	// heat legend behavior
	series.columns.template.events.on("over", function(event) {
	  handleHover(event.target);
	})

	series.columns.template.events.on("hit", function(event) {
	  handleHover(event.target);
	})

	function handleHover(column) {
	  if (!isNaN(column.dataItem.value)) {
	    heatLegend.valueAxis.showTooltipAt(column.dataItem.value)
	  }
	  else {
	    heatLegend.valueAxis.hideTooltip();
	  }
	}

	series.columns.template.events.on("out", function(event) {
	  heatLegend.valueAxis.hideTooltip();
	})

    var rect0 = new am4core.Rectangle();
	rect0.parent = container;
    rect0.width = 1076;
    rect0.height = 1;
    rect0.dx = 110;
    rect0.dy = 15;
	
    var rect1 = new am4core.Rectangle();
    rect1.parent = container;
    rect1.width = 1076;
    rect1.height = 1;
    rect1.dx = 110;
    rect1.dy = 73;

    var rect2 = new am4core.Rectangle();
    rect2.parent = container;
    rect2.width = 1078;
    rect2.height = 1;
    rect2.dx = 110;
    rect2.dy = 131;    
    
    var rect3 = new am4core.Rectangle();
    rect3.parent = container;
    rect3.width = 1078;
    rect3.height = 1;
    rect3.dx = 110;
    rect3.dy = 190;        
    
    var rect4 = new am4core.Rectangle();
    rect4.parent = container;
    rect4.width = 1078;
    rect4.height = 1;
    rect4.dx = 110;
    rect4.dy = 248;     

    var text0 = new am4core.Label();
    text0.parent = container;
    text0.width = 1078;
    text0.dx = 50;
    text0.dy = 15;   
    text0.text = "1주차";

    var text0_1 = new am4core.Label();
    text0_1.parent = container;
    text0_1.width = 1078;
    text0_1.dx = 50;
    text0_1.dy = 38;   
    text0_1.fontSize = 11;
    text0_1.text = "(이번 주)";    
    
    
    var text1 = new am4core.Label();
    text1.parent = container;
    text1.width = 1078;
    text1.dx = 50;
    text1.dy = 73;   
    text1.text = "2주차";
    
    var text2 = new am4core.Label();
    text2.parent = container;
    text2.width = 1078;
    text2.dx = 50;
    text2.dy = 131;   
    text2.text = "3주차";
    
    var text3 = new am4core.Label();
    text3.parent = container;
    text3.width = 1078;
    text3.dx = 50;
    text3.dy = 190;   
    text3.text = "4주차";    
    
    chartReg[chartId].data = data ;
    
    return chartReg[chartId];
}

function TimeZoneChartMonth2(chartId, data, titleName){ 
	rmLoading(chartId);
    
	// Themes begin
	 // am4core.useTheme(am4themes_animated);
	// Themes end
	var container = am4core.create(chartId, am4core.Container);
    container.width  = am4core.percent(100);
    container.height = am4core.percent(100);
    chartReg[chartId] =  container.createChild(am4charts.XYChart);
    
//	var chart = am4core.create(chartId, am4charts.XYChart);
    chartReg[chartId].maskBullets = false;

	var xAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
	var yAxis = chartReg[chartId].yAxes.push(new am4charts.CategoryAxis());

	xAxis.dataFields.category = "weekday";
	yAxis.dataFields.category = "hour";

	xAxis.renderer.grid.template.disabled = true;
	xAxis.renderer.minGridDistance = 40;
	xAxis.fontSize = 13;//fontSize>>

	yAxis.renderer.grid.template.disabled = true;
	yAxis.renderer.inversed = true;
	yAxis.renderer.minGridDistance = 30;
	yAxis.fontSize = 13;//fontSize>>
	yAxis.visible = false;
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
	//yAxis.strictMinMax = true;
	
	var series = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	series.dataFields.categoryX = "weekday";
	series.dataFields.categoryY = "hour";
	series.dataFields.value = "value";
	series.sequencedInterpolation = true;
	series.defaultState.transitionDuration = 0;

	var bgColor = new am4core.InterfaceColorSet().getFor("background");

	var columnTemplate = series.columns.template;
	columnTemplate.strokeWidth = 1;
	columnTemplate.strokeOpacity = 0.2;
	columnTemplate.stroke = bgColor;
	columnTemplate.tooltipText = "{ymd} {weekday}\n 방문자 집중율: {valueStr} % ";
	columnTemplate.width = am4core.percent(100);
	columnTemplate.height = am4core.percent(100);

	series.heatRules.push({
	  target: columnTemplate,
	  property: "fill",
	  min: am4core.color(bgColor),
	  max: chartReg[chartId].colors.getIndex(0)
	});

	// heat legend
	var heatLegend = chartReg[chartId].bottomAxesContainer.createChild(am4charts.HeatLegend);
	heatLegend.width = am4core.percent(100);
	heatLegend.series = series;
	heatLegend.valueAxis.renderer.labels.template.fontSize = 9;
	heatLegend.valueAxis.renderer.minGridDistance = 30;

	// heat legend behavior
	series.columns.template.events.on("over", function(event) {
	  handleHover(event.target);
	})

	series.columns.template.events.on("hit", function(event) {
	  handleHover(event.target);
	})

	function handleHover(column) {
	  if (!isNaN(column.dataItem.value)) {
	    heatLegend.valueAxis.showTooltipAt(column.dataItem.value)
	  }
	  else {
	    heatLegend.valueAxis.hideTooltip();
	  }
	}

	series.columns.template.events.on("out", function(event) {
	  heatLegend.valueAxis.hideTooltip();
	})

    var rect0 = new am4core.Rectangle();
	rect0.parent = container;
    rect0.width = 1021;
    rect0.height = 1;
    rect0.dx = 44;
    rect0.dy = 15;
	
    var rect1 = new am4core.Rectangle();
    rect1.parent = container;
    rect1.width = 1021;
    rect1.height = 1;
    rect1.dx = 44;
    rect1.dy = 47;

    var rect2 = new am4core.Rectangle();
    rect2.parent = container;
    rect2.width = 1021;
    rect2.height = 1;
    rect2.dx = 44;
    rect2.dy = 80;    
    
    var rect3 = new am4core.Rectangle();
    rect3.parent = container;
    rect3.width = 1021;
    rect3.height = 1;
    rect3.dx = 44;
    rect3.dy = 113;        
    
    var rect4 = new am4core.Rectangle();
    rect4.parent = container;
    rect4.width = 1021;
    rect4.height = 1;
    rect4.dx = 44;
    rect4.dy = 146	;     

    var rect5 = new am4core.Rectangle();
    rect5.parent = container;
    rect5.width = 1021;
    rect5.height = 1;
    rect5.dx = 44;
    rect5.dy = 179	;    
    
    var text0 = new am4core.Label();
    text0.parent = container;
    text0.width = 1078;
    text0.dx = 0;
    text0.dy = 14;   
    text0.text = "1주차";

    var text0_1 = new am4core.Label();
    text0_1.parent = container;
    text0_1.width = 1078;
    text0_1.dx = 0;
    text0_1.dy = 30;   
    text0_1.fontSize = 11;
    text0_1.text = "(이번 주)";    
    
    
    var text1 = new am4core.Label();
    text1.parent = container;
    text1.width = 1078;
    text1.dx = 0;
    text1.dy = 47;   
    text1.text = "2주차";
    
    var text2 = new am4core.Label();
    text2.parent = container;
    text2.width = 1078;
    text2.dx = 0;
    text2.dy = 80;   
    text2.text = "3주차";
    
    var text3 = new am4core.Label();
    text3.parent = container;
    text3.width = 1078;
    text3.dx = 0;
    text3.dy = 117;   
    text3.text = "4주차";    

    var text4 = new am4core.Label();
    text4.parent = container;
    text4.width = 1078;
    text4.dx = 0;
    text4.dy = 150;   
    text4.text = "5주차";      
    
    chartReg[chartId].data = data ;
    
    return chartReg[chartId];
}
	
function FillRangeChart(chartId, data, titleName){ 	
	rmLoading(chartId);
	//Themes begin
	// am4core.useTheme(am4themes_animated);
	//Themes end
	
	var chart = am4core.create(chartId, am4charts.XYChart);
	
	chart.data =  data;
	
	chart.dateFormatter.inputDateFormat = "yyyy";
	var dateAxis = chart.xAxes.push(new am4charts.DateAxis());
	dateAxis.renderer.minGridDistance = 2;
	dateAxis.startLocation = 0.5;
	dateAxis.endLocation = 0.5;
	dateAxis.baseInterval = {
	timeUnit: "year",
	count: 1
	}
	
	var valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
	valueAxis.tooltip.disabled = true;
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
	valueAxis.strictMinMax = true;
	
	var series = chart.series.push(new am4charts.LineSeries());
	series.dataFields.dateX = "base";
	series.name = "평균체류시간";
	series.dataFields.valueY = "cars";
	//series.tooltipHTML = "<img src='https://www.amcharts.com/lib/3/images/car.png' style='vertical-align:bottom; margin-right: 10px; width:28px; height:21px;'><span style='font-size:14px; color:#000000;'><b>{valueY.value}</b></span>";
	series.tooltipText = "[#000]{valueY.value}[/]";
	series.tooltip.background.fill = am4core.color("#FFF");
	series.tooltip.getStrokeFromObject = true;
	series.tooltip.background.strokeWidth = 3;
	series.tooltip.getFillFromObject = false;
	series.fillOpacity = 0.6;
	series.strokeWidth = 2;
	series.stacked = true;
 
	/*
	var series2 = chart.series.push(new am4charts.LineSeries());
	series2.name = "motorcycles";
	series2.dataFields.dateX = "year";
	series2.dataFields.valueY = "motorcycles";
	//series2.tooltipHTML = "<img src='https://www.amcharts.com/lib/3/images/motorcycle.png' style='vertical-align:bottom; margin-right: 10px; width:28px; height:21px;'><span style='font-size:14px; color:#000000;'><b>{valueY.value}</b></span>";
	series2.tooltipText = "[#000]{valueY.value}[/]";
	series2.tooltip.background.fill = am4core.color("#FFF");
	series2.tooltip.getFillFromObject = false;
	series2.tooltip.getStrokeFromObject = true;
	series2.tooltip.background.strokeWidth = 3;
	series2.sequencedInterpolation = true;
	series2.fillOpacity = 0.6;
	series2.stacked = true;
	series2.strokeWidth = 2;
	
	var series3 = chart.series.push(new am4charts.LineSeries());
	series3.name = "bicycles";
	series3.dataFields.dateX = "year";
	series3.dataFields.valueY = "bicycles";
	//series3.tooltipHTML = "<img src='https://www.amcharts.com/lib/3/images/bicycle.png' style='vertical-align:bottom; margin-right: 10px; width:28px; height:21px;'><span style='font-size:14px; color:#000000;'><b>{valueY.value}</b></span>";
	series3.tooltipText = "[#000]{valueY.value}[/]";
	series3.tooltip.background.fill = am4core.color("#FFF");
	series3.tooltip.getFillFromObject = false;
	series3.tooltip.getStrokeFromObject = true;
	series3.tooltip.background.strokeWidth = 3;
	series3.sequencedInterpolation = true;
	series3.fillOpacity = 0.6;
	series3.defaultState.transitionDuration = 1000;
	series3.stacked = true;
	series3.strokeWidth = 2;
	*/
	chart.cursor = new am4charts.XYCursor();
	chart.cursor.xAxis = dateAxis;
	//chart.scrollbarX = new am4core.Scrollbar();
	
	//Add a legend
	chart.legend = new am4charts.Legend();
	chart.legend.position = "bottom";
	
	//axis ranges
	var range = dateAxis.axisRanges.create(); 
	range.axisFill.fill = chart.colors.getIndex(7);
	range.axisFill.fillOpacity = 0.2;
}


function SankeyDiagramChart(chartId, data, title) {
	rmLoading(chartId);

	// Themes begin
	//am4core.useTheme(am4themes_animated);
	// Themes end
	
	chartReg[chartId] = am4core.create(chartId, am4charts.SankeyDiagram);
	chartReg[chartId].hiddenState.properties.opacity = 0; // this creates initial fade-in
	chartReg[chartId].data =  data;
	chartReg[chartId].height = am4core.percent(75);
    chartReg[chartId].valign = "middle";
    chartReg[chartId].width  = am4core.percent(75);
    chartReg[chartId].align  = "middle";
    /*    chartReg[chartId].links.dataItem = data;
    chartReg[chartId].links.tooltipText = "{from}"
//  rangeTemplate.label.tooltip      = new am4core.Tooltip(); //.text = "출발: {from} ▶  도착: {to} [ {value} %] ";
    var tts = chartReg[chartId].links.tooltip = new am4core.Tooltip(); 
    tts.tooltipText = '{value}'
*/	//
	/*  chartReg[chartId].data = [
	   { from: "대구", to: "서울", value: 10 },
	   { from: "대전", to: "서울", value: 8 }, 
	   { from: "서울", to: "부산", value: 5 },
	   { from: "서울", to: "울산", value: 2 },
	   { from: "서울", to: "제누", value: 3 }  
	 ]; */
	
//	let hoverState = chartReg[chartId].links.template.states.create("hover");
//	hoverState.properties.fillOpacity = 1;
	
	chartReg[chartId].dataFields.fromName = "from";
	chartReg[chartId].dataFields.toName = "to";
	chartReg[chartId].dataFields.value = "value";
	chartReg[chartId].fontSize = 13;
	// for right-most label to fit
 	chartReg[chartId].paddingTop = 10;
//	chartReg[chartId].paddingRight = 10;
	chartReg[chartId].paddingLeft = 10;
	/*chartReg[chartId].hoverOnFocus = true;*/
	
	// make nodes draggable
	var nodeTemplate = chartReg[chartId].nodes.template;
	nodeTemplate.inert = true;
	nodeTemplate.readerTitle = "Drag me!";
	nodeTemplate.showSystemTooltip = false;
	nodeTemplate.width = 20;
	nodeTemplate.clickable = false;
	nodeTemplate.draggable = false;	
	nodeTemplate.cursorOverStyle = am4core.MouseCursorStyle.pointer	;
	nodeTemplate.nameLabel.label.fontWeight = "bold";
	nodeTemplate.tooltipText = "{fromName} ▶ {toName} : {value}%";
	
	var linkTemplate = chartReg[chartId].links.template;
	linkTemplate.tooltipText = "{fromName} ▶ {toName} : {value}%";
	//linkTemplate.tension = 1;
	//linkTemplate.controlPointDistance = 0.1;
	//linkTemplate.fill = am4core.color("#A8C686");
	//linkTemplate.colorMode = "gradient";
	//linkTemplate.fillOpacity = 1;	
	
	
	// make nodes draggable
//	var nodeTemplate = chartReg[chartId].nodes.template;
//	nodeTemplate.readerTitle = "Click to show/hide or drag to rearrange";
//	nodeTemplate.showSystemTooltip = false;


 
//	var linkTemplate = chartReg[chartId].links.template;
//	linkTemplate.colorMode = "gradient"
//	linkTemplate.fillOpacity = 0.6;
}
function SankeyDiagramChart_areadata(chartId, data, title) {
	rmLoading(chartId);

	// Themes begin
	//am4core.useTheme(am4themes_animated);
	// Themes end
	
	//am4core.createDeferred( function(){
		var el = document.getElementById(chartId);
		if (el != null) {
			el.classList.add("loading");
		}
	    // 데이터의 크기가 없으면 그리지 않는다
	    if(isNull(data) || data.length == 0)
	    {
	    	rmLoading(chartId);
	        //noDataChartMsg(chartId);
	        //return;
	    }
		
		maybeDisposeChart(chartId);
		chartReg[chartId] = am4core.create(chartId, am4charts.SankeyDiagram);
	//	return chartReg[chartId];
	//}).then(function(chart){});
	//chartReg[chartId].dispatchImmediately('ready');
	
	chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
		//chartReg[chartId].zoomOutButton.dispatchImmediately('hit');
    });

	//chartReg[chartId] = am4core.create(chartId, am4charts.SankeyDiagram);
	chartReg[chartId].hiddenState.properties.opacity = 0; // this creates initial fade-in
	chartReg[chartId].data =  data;
	chartReg[chartId].height = am4core.percent(100);
    chartReg[chartId].valign = "middle";
    chartReg[chartId].width  = am4core.percent(87);
    chartReg[chartId].align  = "middle";
    /*    chartReg[chartId].links.dataItem = data;
    chartReg[chartId].links.tooltipText = "{from}"
//  rangeTemplate.label.tooltip      = new am4core.Tooltip(); //.text = "출발: {from} ▶  도착: {to} [ {value} %] ";
    var tts = chartReg[chartId].links.tooltip = new am4core.Tooltip(); 
    tts.tooltipText = '{value}'
*/	//
	/*  chartReg[chartId].data = [
	   { from: "대구", to: "서울", value: 10 },
	   { from: "대전", to: "서울", value: 8 }, 
	   { from: "서울", to: "부산", value: 5 },
	   { from: "서울", to: "울산", value: 2 },
	   { from: "서울", to: "제누", value: 3 }  
	 ]; */
	
//	let hoverState = chartReg[chartId].links.template.states.create("hover");
//	hoverState.properties.fillOpacity = 1;
	
	chartReg[chartId].dataFields.fromName = "from";
	chartReg[chartId].dataFields.toName = "to";
	chartReg[chartId].dataFields.value = "value";
	chartReg[chartId].fontSize = 13;
	// for right-most label to fit
 	chartReg[chartId].paddingTop = 10;
//	chartReg[chartId].paddingRight = 10;
	chartReg[chartId].paddingLeft = 10;
	/*chartReg[chartId].hoverOnFocus = true;*/
	
	// make nodes draggable
	var nodeTemplate = chartReg[chartId].nodes.template;
	nodeTemplate.inert = true;
	nodeTemplate.readerTitle = "Drag me!";
	nodeTemplate.showSystemTooltip = false;
	nodeTemplate.width = 20;
	nodeTemplate.clickable = false;
	nodeTemplate.draggable = false;	
//	nodeTemplate.cursorOverStyle = am4core.MouseCursorStyle.pointer	;
	nodeTemplate.nameLabel.label.fontWeight = "bold";
	nodeTemplate.tooltipText = "{fromName} ▶ {toName} : {value}%";
	
	
	var linkTemplate = chartReg[chartId].links.template;
	linkTemplate.tooltipText = "{fromName} ▶ {toName} : {value}%";
	//linkTemplate.tension = 1;
	//linkTemplate.controlPointDistance = 0.1;
	//linkTemplate.fill = am4core.color("#A8C686");
	//linkTemplate.colorMode = "gradient";
	//linkTemplate.fillOpacity = 1;	
	
	
	// make nodes draggable
//	var nodeTemplate = chartReg[chartId].nodes.template;
//	nodeTemplate.readerTitle = "Click to show/hide or drag to rearrange";
//	nodeTemplate.showSystemTooltip = false;


 
//	var linkTemplate = chartReg[chartId].links.template;
//	linkTemplate.colorMode = "gradient"
//	linkTemplate.fillOpacity = 0.6;
}

function SankeyDiagramChart2(chartId, data, title, chartId11, chartId12, inObjDist, outObjDist, BASE_YM1, BASE_YM2, srchAreaDate, doneChkMap) {
	rmLoading(chartId);

	// Themes begin
	//am4core.useTheme(am4themes_animated);
	// Themes end
	
	//am4core.createDeferred( function(){
		var el = document.getElementById(chartId);
		if (el != null) {
			el.style.display = "block";
			el.classList.add("loading");
		}
		
	    // 데이터의 크기가 없으면 그리지 않는다
	    if(isNull(data) || data.length == 0)
	    {
	    	rmLoading(chartId);
	    	if (typeof doneChkMap != 'undefined') {
        		doneChkMap.set(chartId, true );
        	}
	    	noDataChartMsg(chartId);
	        return;
	    }
		
		maybeDisposeChart(chartId);
		chartReg[chartId] = am4core.create(chartId, am4charts.SankeyDiagram);
	//	return chartReg[chartId];
	//}).then(function(chart){});
	//chartReg[chartId].dispatchImmediately('ready');
	
    chartReg[chartId].events.on("appeared", function(ev){
    	rmLoading(chartId);
        if (typeof doneChkMap != 'undefined') {
        	doneChkMap.set(chartId, true );
        }
    });
	
	//chartReg[chartId] = am4core.create(chartId, am4charts.SankeyDiagram);
	chartReg[chartId].hiddenState.properties.opacity = 0; // this creates initial fade-in
	chartReg[chartId].numberFormatter.numberFormat = '#.#0';
	
	chartReg[chartId].data =  data;
	chartReg[chartId].height = am4core.percent(90);
    chartReg[chartId].valign = "middle";
    chartReg[chartId].width  = am4core.percent(90);
    chartReg[chartId].align  = "middle";
 
	
//	let hoverState = chartReg[chartId].links.template.states.create("hit");
//	hoverState.properties.fillOpacity = 0.6;   
	
	chartReg[chartId].dataFields.fromName = "from";
	chartReg[chartId].dataFields.toName = "to";
	chartReg[chartId].dataFields.value = "value";
	chartReg[chartId].dataFields.value1 = "value1";
	chartReg[chartId].dataFields.tdiv = "tdiv";
	chartReg[chartId].fontSize = 13;
	// for right-most label to fit
	chartReg[chartId].paddingTop = 10;
	chartReg[chartId].paddingRight = 10;
	chartReg[chartId].paddingLeft = 10;
	
	
	// make nodes draggable
	var nodeTemplate = chartReg[chartId].nodes.template;
	nodeTemplate.inert = true; 
	nodeTemplate.width = 20;
	nodeTemplate.showSystemTooltip = false;
	nodeTemplate.clickable = false;
	nodeTemplate.draggable = false;	
	nodeTemplate.cursorOverStyle = am4core.MouseCursorStyle.pointer ;
	nodeTemplate.nameLabel.label.fontWeight = "bold";
	nodeTemplate.tooltipText = "{fromName} ▶ {toName} : {value}%";
	
	var linkTemplate = chartReg[chartId].links.template;
	linkTemplate.tooltipText = "{fromName} ▶ {toName} : {value}%";
	//linkTemplate.tension = 1;
	//linkTemplate.controlPointDistance = 0.1;
	//linkTemplate.fill = am4core.color("#A8C686");
	//linkTemplate.colorMode = "gradient";
	//linkTemplate.fillOpacity = 1;	
	
/*    var hs = nodeTemplate.states.create("hover");*/  
	nodeTemplate.events.on("hit", function (event)
     { 
		if (event.target.dataItem.dataContext.tdiv == '1') {
			chartReg[chartId].data =  data;
			var labelText = "'<span style=\"color : blue \">"+event.target.dataItem.dataContext.from + '</span> ▶ ' + event.target.dataItem.dataContext.to;
			getTarget(event.target.dataItem.dataContext.value1, labelText, event.target.dataItem.dataContext.from, chartId, chartId11, chartId12, inObjDist, outObjDist, BASE_YM1, BASE_YM2, srchAreaDate);	
		} else {
			chartReg[chartId].data =  data;
			var labelText = "'"+event.target.dataItem.dataContext.from + ' ▶ ' + '<span style="color : blue">' +event.target.dataItem.dataContext.to + '</span>';
			getTargetTo(event.target.dataItem.dataContext.value1, labelText, event.target.dataItem.dataContext.to, chartId, chartId11, chartId12, inObjDist, outObjDist, BASE_YM1, BASE_YM2, srchAreaDate);
		}
	 
     });
     
     return chartReg[chartId];
}

function area_radar_chart6(chartId, list,  name, fillYn, doneChkMap)
{
	rmLoading(chartId);
	chartReg[chartId] = am4core.create(chartId, am4charts.RadarChart);
	chartReg[chartId].data = list; 
	
	var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.dataFields.category = "category";
//	categoryAxis.renderer.minGridDistance = 60;
	categoryAxis.fontSize = 12;//fontSize>>
	categoryAxis.tooltip.disabled = true;
//	categoryAxis.renderer.labels.template.bent = true;
	
	var label = categoryAxis.renderer.labels.template;
	label.wrap = true;
	label.truncate = true;
	
	var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
	valueAxis.renderer.gridType = "polygons";
	valueAxis.min = 0;
	//valueAxis.max = 255;
	valueAxis.renderer.labels.template.disabled = true;
	valueAxis.tooltip.disabled = true;
	
	var series = chartReg[chartId].series.push(new am4charts.RadarSeries());
	series.name =  name[0];
	series.dataFields.categoryX = "category";
	series.dataFields.valueY = "value1";
	series.dataFields.radalGroup = "radalGroup"
	series.fill = "#ffffff";
	series.stroke = '#ee0000';
	series.strokeWidth = 5;
	series.strokeOpacity = 0.7; 
	series.fillOpacity = 0.3; 
	series.tooltipText = "{category} : {valueY.value}원"
	
	
	var series2 = chartReg[chartId].series.push(new am4charts.RadarSeries());
	series2.name = name[1];
	series2.dataFields.categoryX = "category";
	series2.dataFields.valueY = "value2";
	series2.fill = "#ffffff";
	series2.stroke = '#00ee00';
	series2.strokeWidth = 5;
	series2.strokeOpacity = 0.7; 
	series2.fillOpacity = 0.3; 
	//series2.tooltipText = "{category} : {valueY.value}"

	
	var series3 = chartReg[chartId].series.push(new am4charts.RadarSeries());
	series3.name = name[2];
	series3.dataFields.categoryX = "category";
	series3.dataFields.valueY = "value3"; 
	series3.fill = "#ffffff";
	series3.stroke = '#0000ee';
	series3.strokeWidth = 5;
	series3.strokeOpacity = 0.7; 
	series3.fillOpacity = 0.3; 
	//series3.tooltipText = "{category} : {valueY.value}"
	
	var series4 = chartReg[chartId].series.push(new am4charts.RadarSeries());
	series4.name = name[3];
	series4.dataFields.categoryX = "category";
	series4.dataFields.valueY = "value4";
	series4.fill = "#ffffff";
	series4.stroke = '#333333';
	series4.strokeOpacity = 0.7; 
	series4.strokeWidth = 5;
	series4.fillOpacity = 0.3; 
	series4.tooltipText = "{category} : {valueY.value}원"
	
	chartReg[chartId].cursor = new am4charts.RadarCursor();
	chartReg[chartId].cursor.xAxis = categoryAxis;
	chartReg[chartId].cursor.fullWidthLineX = true;
	chartReg[chartId].cursor.lineX.strokeWidth = 0;
	chartReg[chartId].cursor.lineX.fill = am4core.color("#8F3985");
	chartReg[chartId].cursor.lineX.fillOpacity = 0.6;
	chartReg[chartId].cursor.lineY.disabled = true;
    chartReg[chartId].cursor.lineX.disabled = true;
    //draggable resizing disabled
    chartReg[chartId].cursor.behavior = 'none';
    
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "right";
    chartReg[chartId].legend.marginTop = 20;  
    chartReg[chartId].legend.fontSize = 13; 
       
    chartReg[chartId].paddingLeft =30;
    chartReg[chartId].events.on("appeared", function(ev){
        if (typeof doneChkMap != 'undefined') {
        	doneChkMap.set(chartId, true );
        }
    });
    
    return chartReg[chartId];
}

function area_treemap_chart4(chartId, data, unit, homeTxt)
{
	rmLoading(chartId);
    // create chart
	chartReg[chartId] = am4core.create(chartId, am4charts.TreeMap);
    chartReg[chartId].preloader.disabled = true;
    var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
    
    // only one level visible initially
    chartReg[chartId].maxLevels = 1;
    // define data fields
    chartReg[chartId].dataFields.value = 'count';
    chartReg[chartId].dataFields.name = "name";
    chartReg[chartId].dataFields.children = "children";
    chartReg[chartId].homeText = homeTxt;
    
    chartReg[chartId].dataFields.color = "color";
    chartReg[chartId].colors.step = 2;

    // enable navigation
    chartReg[chartId].navigationBar = new am4charts.NavigationBar();
    chartReg[chartId].numberFormatter.numberFormat = '#,###';

    // level 0 series template
    var level0SeriesTemplate = chartReg[chartId].seriesTemplates.create("0");
    level0SeriesTemplate.strokeWidth = 3;
    level0SeriesTemplate.columns.template.column.cornerRadius(10,10,10,10);
    level0SeriesTemplate.columns.template.autoWrap = true;
    
    //level0SeriesTemplate.columns.template.tooltipHTML = '{name} : {count}' + unit + '({rate}%) </br> 결제건수 : {cnt}건 </br> 건당 결제금액 : {countAvg}원';
    level0SeriesTemplate.columns.template.tooltipHTML = '{name} : {count}' + unit + '({rate}%)';
    level0SeriesTemplate.columns.template.hoverOnFocus = true;
    
    /*var bullet = series.bullets.push(new am4charts.CircleBullet());
    bullet.fill = am4core.color("#43b8e4");
    bullet.propertyFields.fill = "color";
    bullet.stroke = am4core.color("#838383");
    bullet.hiddenState.properties.opacity = 0;
    bullet.tooltipText = "{name}\n평균 무박 체류시간: {time} 분\n평균 숙박일수: {lodg} 일";
    bullet.hoverOnFocus = true;
    bullet.fill = pattern;       
    series.heatRules.push({ target: bullet.circle, min: 6, max: 6, property: "radius" });*/    
    
    // create hover state
    var columnTemplate = level0SeriesTemplate.columns.template;
    var hoverState = columnTemplate.states.create("hover");

    var parent=null;
    // darken
    hoverState.adapter.add("fill", function (fill, target) 
    {
    	parent = target;
        if (fill instanceof am4core.Color) 
        {
            return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
        }
        return fill;
    });
    
    var bullet0 = level0SeriesTemplate.bullets.push(new am4charts.LabelBullet());
    bullet0.locationX = 0.5;
    bullet0.locationY = 0.5;
    bullet0.label.text = "{name}";
    bullet0.label.fill = '#000';
    bullet0.label.fontSize = 13;//fontSize>>
    bullet0.fill = am4core.color();
//    bullet0.tooltipText = '{name} : {value}' + unit + '({rate}%)';
    bullet0.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    bullet0.label.interactionsEnabled = false;
    
    // level1 series template
    let level1SeriesTemplate = chartReg[chartId].seriesTemplates.create("1");
    level1SeriesTemplate.calculatePercent = true;
    let level1SeriesColumn = level1SeriesTemplate.columns.template;
    level1SeriesTemplate.strokeWidth = 5;
    level1SeriesColumn.column.cornerRadius(10,10,10,10);
    level1SeriesTemplate.columns.template.tooltipHTML = '{name} : {count}' + unit + '({rate}%)';
    //level1SeriesTemplate.columns.template.tooltipHTML = '{name} : {count}' + unit + '({rate}%) </br> 결제건수 : {cnt}건 </br> 건당 결제금액 : {countAvg}원';
    
    
    level1SeriesTemplate.columns.template.hoverOnFocus = true;
	 var hoverState2 = level1SeriesColumn.states.create("hover");

    // darken
    hoverState2.adapter.add("fill", function (fill, target) 
    {
        if (fill instanceof am4core.Color) 
        {
            return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
        }
        return fill;
    });

    
    var bullet1 = level1SeriesTemplate.bullets.push(new am4charts.LabelBullet());
    bullet1.locationX = 0.5;
    bullet1.locationY = 0.5;
    bullet1.label.text = "{name}";
    bullet1.label.fontSize = 13;
    bullet1.label.fill = '#000';
//    bullet1.tooltipText = '{name} : {value}' + unit + '({rate}%)';
    bullet1.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    bullet1.label.interactionsEnabled = false;
    function processData(data) 
    {
        var treeData = [];

        let cidx = 0;
        for (var brand in data) 
        {
            var brandData = { name: brand, children: [], color: chartColors[cidx], 
            		count: data[brand]['count'], sqrt: data[brand]['sqrt'], rate: data[brand]['rate'], cnt: data[brand]['cnt'], countAvg: parseInt((data[brand]['count']*1000)/data[brand]['cnt'])}

            for (var model in data[brand]) 
            {
            	
            	let source = data[brand][model];
            	if(typeof source === 'string'){
            		brandData.children.push({ name : model
            			, count: parseInt(source.split(',')[0])
            			, sqrt : parseInt(source.split(',')[1])
            			, rate : parseFloat(source.split(',')[2])
            			, cnt : parseInt(source.split(',')[3])
            			, countAvg : parseInt((source.split(',')[0]*1000) / parseInt(source.split(',')[3]))
            		});
            	}
                        
            }
            
            treeData.push(brandData);
            cidx++;
        }
        return treeData;
    }
    chartReg[chartId].data = processData(data);

    //줌버튼 설정
    chartReg[chartId].zoomOutButton.disabled = true;
//    chartReg[chartId].zoomOutButton.background.cornerRadius(5,5,5,5);
//    chartReg[chartId].zoomOutButton.background.fill = '#25283D';
//    chartReg[chartId].zoomOutButton.background.states.getKey('hover').properties.fill = '#606271';
//    chartReg[chartId].zoomOutButton.cursorOverStyle = am4core.MouseCursorStyle.pointer;
//    chartReg[chartId].zoomOutButton.icon.stroke = '#EFD9CE'
//    chartReg[chartId].zoomOutButton.icon.strokeWidth = 2;
 
	chartReg[chartId].events.on("ready", function(ev){
		indicator.hide(0);
	});    
    
}

function area_XYChart_legend_3(chartId, data, name1, name2)
{
	rmLoading(chartId);
	// am4core.useTheme(am4themes_animated);
	// Themes end
    if(isNull(data) || data.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    } 
	// Create chart instance
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	
	chartReg[chartId].data = data;
	
	// Use only absolute numbers
	chartReg[chartId].numberFormatter.numberFormat = "#,##s";

	// Create axes
	var categoryAxis = chartReg[chartId].yAxes.push(new am4charts.CategoryAxis());
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.renderer.minGridDistance = 10;
	categoryAxis.renderer.inversed = true; 
	categoryAxis.tooltip.disabled = true;
	categoryAxis.fontSize = 12;//fontSize>> 

	var valueAxis = chartReg[chartId].xAxes.push(new am4charts.ValueAxis()); 
	valueAxis.renderer.minGridDistance = 40;
	valueAxis.renderer.ticks.template.length = 5;
	valueAxis.renderer.ticks.template.disabled = false;
	valueAxis.renderer.ticks.template.strokeOpacity = 0.4;
	valueAxis.tooltip.disabled = true; 
	valueAxis.fontSize = 12;//fontSize>>  
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
	valueAxis.strictMinMax = true; 
	
	var valueAxis2 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis2.tooltip.disabled = true;
    valueAxis2.renderer.opposite = true;
    valueAxis2.renderer.grid.template.disabled = true;
    
	// Create series
    var male = chartReg[chartId].series.push(new am4charts.ColumnSeries());  
	male.columns.template.height = am4core.percent(50); //두께
	male.name = name1;
	male.dataFields.valueX = "rate1";
	male.dataFields.categoryY = "category";
	male.clustered = false; 
	male.strokeWidth = 3; 
	male.columns.template.tooltipText = "남성 : {rate1}%";  
	male.legendSettings.labelText = name1;
	male.columns.template.hoverOnFocus = true;

	var female = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	female.columns.template.height = am4core.percent(50); //두께
	female.name = name2;
	female.dataFields.valueX = "rate2";
	female.dataFields.categoryY = "category";
	female.clustered = false;
	female.stroke = '#ff8549';
	female.fill = '#ff8549';
	female.strokeWidth = 3; 
	female.columns.template.tooltipText= "여성 : {rate2}%";  
	female.legendSettings.labelText = name2;
	female.columns.template.hoverOnFocus = true;

    // Add legend
	chartReg[chartId].legend = new am4charts.Legend();
	chartReg[chartId].legend.fontSize = 12;
	chartReg[chartId].legend.position = "top";
    
    var markerTemplate = chartReg[chartId].legend.markers.template;//legend 사이즈
    markerTemplate.width = 9;
    markerTemplate.height = 9;		
    
	// X축 라벨 겹치지 않게 처리
    var label = valueAxis.renderer.labels.template;
    label.wrap = true;
    valueAxis.events.on("sizechanged", function(ev){
    	
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex); 
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -20;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -20;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });	 
    
    return chartReg[chartId];
} 

function stackChart_areaai(chartId, data, titleName, param){    
	
	//데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0){
    	rmLoading(chartId);
		if (typeof doneChkMap != 'undefined') {
			doneChkMap.set(chartId, true );
		}
		noDataChartMsg(chartId);
        return;
    }
	
	var maxValue = 0;
	var axsValue = 0;
	var stdValue = 0;
	// 테이터 그룹별 구성
	$.each(data, function (index, item)
	{
		stdValue++
	});	    
	var length = Math.ceil(maxValue).toString().length;
	for (var i = 1; i < length; i++) { 
	   	stdValue = stdValue;
	}
	
	for(let i=0; i<data.length; i++){ 
		/*var tempMaxValue = parseFloat(data[i].value1)+parseFloat(data[i].value2)+parseFloat(data[i].value3)+parseFloat(data[i].value4)+parseFloat(data[i].value5)+parseFloat(data[i].value6)+parseFloat(data[i].value7)+parseFloat(data[i].value8);*/
		var tempMaxValue = parseFloat(data[i].value2)+parseFloat(data[i].value3)+parseFloat(data[i].value4)+parseFloat(data[i].value5)+parseFloat(data[i].value6)+parseFloat(data[i].value7)+parseFloat(data[i].value8);
		if(tempMaxValue > maxValue){
			/*maxValue = tempMaxValue;*/
			maxValue = 100;
		} 
		else {
			maxValue = 100;
		}
	}
	
	// 20241105
	var el = document.getElementById(chartId);
	if (el != null) {
		el.style.display = "block";
	}
	maybeDisposeChart(chartId);
	
	var chart = am4core.create(chartId, am4charts.XYChart);
    
	chart.data = data; 
	
	var categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.dataFields.category = "category"; 
	categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.renderer.minGridDistance = 20;
	categoryAxis.dataItems.template.text = "{category}";
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target) {
        return categoryAxis.tooltipDataItem.dataContext.realName;
    }) // 이벤트추가
    categoryAxis.fontSize = 12;
	
	var valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
	valueAxis.min = 0;
	valueAxis.max = 100;
	valueAxis.title.text = '숙박일수(일)'
	valueAxis.fontSize = 13;
	//valueAxis.max = 100;
	valueAxis.calculateTotals = true;
	//valueAxis.renderer.minWidth = 50;
	
	 var label = categoryAxis.renderer.labels.template;
	    label.wrap = true;
	    categoryAxis.events.on("sizechanged", function(ev){
	    	
	    	var axis = ev.target; 
	    	// 강제로 각도 처리
	    	axis.renderer.labels.template.rotation = -30;
			axis.renderer.labels.horizontalCenter = "right";
			axis.renderer.labels.verticalCenter = "middle";
	    });    

	var series2 = chart.series.push(new am4charts.ColumnSeries());
	series2.columns.template.width = am4core.percent(50);
	if(param.yearOverGlobal != "Y"){
		series2.columns.template.tooltipHTML = "<span>{category}</span>" +
		"<table style='text-align: center'>" +
		"<tr><td>숙박기간 구분 &nbsp</td> <td>방문율(%) &nbsp</td> <td>전년방문율(%) &nbsp</td> <td>전년대비(%p)</td></tr>" +
		"<tr><td>전체</td> <td>{value9}</td> <td>{prevalue9}</td> <td>-</td></tr>" +
		/*"<tr><td>무박</td> <td>{value1}</td> <td>{lyvalue1}</td></tr>" +*/
		"<tr><td>1박</td> <td>{value2}</td> <td>{prevalue2}</td> <td>{lyvalue2}</td></tr>" +
		"<tr><td>2박</td> <td>{value3}</td> <td>{prevalue3}</td> <td>{lyvalue3}</td></tr>" +
		"<tr><td>3박</td> <td>{value4}</td> <td>{prevalue4}</td> <td>{lyvalue4}</td></tr>" +
		"<tr><td>4박</td> <td>{value5}</td> <td>{prevalue5}</td> <td>{lyvalue5}</td></tr>" +
		"<tr><td>5박</td> <td>{value6}</td> <td>{prevalue6}</td> <td>{lyvalue6}</td></tr>" +
		"<tr><td>6박</td> <td>{value7}</td> <td>{prevalue7}</td> <td>{lyvalue7}</td></tr>" +
		"<tr><td>7박이상</td> <td>{value8}</td> <td>{prevalue8}</td> <td>{lyvalue8}</td></tr>" +
		"</table>"
	}else{
		series2.columns.template.tooltipHTML = "<span>{category}</span>" +
		"<table style='text-align: center'>" +
		"<tr><td>숙박기간 구분 &nbsp</td> <td>방문율(%) &nbsp</td></tr>" +
		"<tr><td>전체</td> <td>{value9}</td></tr>" +
		/*"<tr><td>무박</td> <td>{value1}</td> </tr>" +*/
		"<tr><td>1박</td> <td>{value2}</td> <td>{prevalue2}</td></tr>" +
		"<tr><td>2박</td> <td>{value3}</td> <td>{prevalue3}</td></tr>" +
		"<tr><td>3박</td> <td>{value4}</td> <td>{prevalue4}</td></tr>" +
		"<tr><td>4박</td> <td>{value5}</td> <td>{prevalue5}</td></tr>" +
		"<tr><td>5박</td> <td>{value6}</td> <td>{prevalue6}</td></tr>" +
		"<tr><td>6박</td> <td>{value7}</td> <td>{prevalue7}</td></tr>" +
		"<tr><td>7박이상</td> <td>{value8}</td> <td>{prevalue8}</td></tr>" +
		"</table>"
	};

	series2.name = "1박";
	series2.dataFields.categoryX = "category";
	series2.dataFields.valueY = "value2";
	series2.dataItems.template.locations.categoryX = 0.5;
	series2.stacked = true;
	series2.tooltip.pointerOrientation = "vertical";
	series2.stroke = '#ddfa49';
	series2.fill = '#ddfa49';  
		
	var series3 = chart.series.push(new am4charts.ColumnSeries());
	series3.columns.template.width = am4core.percent(50);
	if(param.yearOverGlobal != "Y"){
		series3.columns.template.tooltipHTML = "<span>{category}</span>" +
		"<table style='text-align: center'>" +
		"<tr><td>숙박기간 구분 &nbsp</td> <td>방문율(%) &nbsp</td> <td>전년방문율(%) &nbsp</td> <td>전년대비(%p)</td></tr>" +
		"<tr><td>전체</td> <td>{value9}</td> <td>{prevalue9}</td> <td>-</td></tr>" +
		/*"<tr><td>무박</td> <td>{value1}</td> <td>{lyvalue1}</td></tr>" +*/
		"<tr><td>1박</td> <td>{value2}</td> <td>{prevalue2}</td> <td>{lyvalue2}</td></tr>" +
		"<tr><td>2박</td> <td>{value3}</td> <td>{prevalue3}</td> <td>{lyvalue3}</td></tr>" +
		"<tr><td>3박</td> <td>{value4}</td> <td>{prevalue4}</td> <td>{lyvalue4}</td></tr>" +
		"<tr><td>4박</td> <td>{value5}</td> <td>{prevalue5}</td> <td>{lyvalue5}</td></tr>" +
		"<tr><td>5박</td> <td>{value6}</td> <td>{prevalue6}</td> <td>{lyvalue6}</td></tr>" +
		"<tr><td>6박</td> <td>{value7}</td> <td>{prevalue7}</td> <td>{lyvalue7}</td></tr>" +
		"<tr><td>7박이상</td> <td>{value8}</td> <td>{prevalue8}</td> <td>{lyvalue8}</td></tr>" +
		"</table>"
	}else{
		series3.columns.template.tooltipHTML = "<span>{category}</span>" +
		"<table style='text-align: center'>" +
		"<tr><td>숙박기간 구분 &nbsp</td> <td>방문율(%) &nbsp</td></tr>" +
		"<tr><td>전체</td> <td>{value9}</td></tr>" +
		/*"<tr><td>무박</td> <td>{value1}</td> </tr>" +*/
		"<tr><td>1박</td> <td>{value2}</td> <td>{prevalue2}</td></tr>" +
		"<tr><td>2박</td> <td>{value3}</td> <td>{prevalue3}</td></tr>" +
		"<tr><td>3박</td> <td>{value4}</td> <td>{prevalue4}</td></tr>" +
		"<tr><td>4박</td> <td>{value5}</td> <td>{prevalue5}</td></tr>" +
		"<tr><td>5박</td> <td>{value6}</td> <td>{prevalue6}</td></tr>" +
		"<tr><td>6박</td> <td>{value7}</td> <td>{prevalue7}</td></tr>" +
		"<tr><td>7박이상</td> <td>{value8}</td> <td>{prevalue8}</td></tr>" +
		"</table>"
	};
	
	series3.name = "2박";
	series3.dataFields.categoryX = "category";
	series3.dataFields.valueY = "value3";
	series3.dataItems.template.locations.categoryX = 0.5;
	series3.stacked = true;
	series3.tooltip.pointerOrientation = "vertical";
	series3.stroke = '#00d9c6';
	series3.fill = '#00d9c6';
	  
	var series4 = chart.series.push(new am4charts.ColumnSeries());
	series4.columns.template.width = am4core.percent(50);
	if(param.yearOverGlobal != "Y"){
		series4.columns.template.tooltipHTML = "<span>{category}</span>" +
		"<table style='text-align: center'>" +
		"<tr><td>숙박기간 구분 &nbsp</td> <td>방문율(%) &nbsp</td> <td>전년방문율(%) &nbsp</td> <td>전년대비(%p)</td></tr>" +
		"<tr><td>전체</td> <td>{value9}</td> <td>{prevalue9}</td> <td>-</td></tr>" +
		/*"<tr><td>무박</td> <td>{value1}</td> <td>{lyvalue1}</td></tr>" +*/
		"<tr><td>1박</td> <td>{value2}</td> <td>{prevalue2}</td> <td>{lyvalue2}</td></tr>" +
		"<tr><td>2박</td> <td>{value3}</td> <td>{prevalue3}</td> <td>{lyvalue3}</td></tr>" +
		"<tr><td>3박</td> <td>{value4}</td> <td>{prevalue4}</td> <td>{lyvalue4}</td></tr>" +
		"<tr><td>4박</td> <td>{value5}</td> <td>{prevalue5}</td> <td>{lyvalue5}</td></tr>" +
		"<tr><td>5박</td> <td>{value6}</td> <td>{prevalue6}</td> <td>{lyvalue6}</td></tr>" +
		"<tr><td>6박</td> <td>{value7}</td> <td>{prevalue7}</td> <td>{lyvalue7}</td></tr>" +
		"<tr><td>7박이상</td> <td>{value8}</td> <td>{prevalue8}</td> <td>{lyvalue8}</td></tr>" +
		"</table>"
	}else{
		series4.columns.template.tooltipHTML = "<span>{category}</span>" +
		"<table style='text-align: center'>" +
		"<tr><td>숙박기간 구분 &nbsp</td> <td>방문율(%) &nbsp</td></tr>" +
		"<tr><td>전체</td> <td>{value9}</td></tr>" +
		/*"<tr><td>무박</td> <td>{value1}</td> </tr>" +*/
		"<tr><td>1박</td> <td>{value2}</td> <td>{prevalue2}</td></tr>" +
		"<tr><td>2박</td> <td>{value3}</td> <td>{prevalue3}</td></tr>" +
		"<tr><td>3박</td> <td>{value4}</td> <td>{prevalue4}</td></tr>" +
		"<tr><td>4박</td> <td>{value5}</td> <td>{prevalue5}</td></tr>" +
		"<tr><td>5박</td> <td>{value6}</td> <td>{prevalue6}</td></tr>" +
		"<tr><td>6박</td> <td>{value7}</td> <td>{prevalue7}</td></tr>" +
		"<tr><td>7박이상</td> <td>{value8}</td> <td>{prevalue8}</td></tr>" +
		"</table>"
	};
	
	series4.name = "3박";
	series4.dataFields.categoryX = "category";
	series4.dataFields.valueY = "value4";
	series4.dataItems.template.locations.categoryX = 0.5;
	series4.stacked = true;
	series4.tooltip.pointerOrientation = "vertical";
	series4.stroke = '#dbc4ff';
	series4.fill = '#dbc4ff';
	
	var series5 = chart.series.push(new am4charts.ColumnSeries());
	series5.columns.template.width = am4core.percent(50);
	if(param.yearOverGlobal != "Y"){
		series5.columns.template.tooltipHTML = "<span>{category}</span>" +
		"<table style='text-align: center'>" +
		"<tr><td>숙박기간 구분 &nbsp</td> <td>방문율(%) &nbsp</td> <td>전년방문율(%) &nbsp</td> <td>전년대비(%p)</td></tr>" +
		"<tr><td>전체</td> <td>{value9}</td> <td>{prevalue9}</td> <td>-</td></tr>" +
		/*"<tr><td>무박</td> <td>{value1}</td> <td>{lyvalue1}</td></tr>" +*/
		"<tr><td>1박</td> <td>{value2}</td> <td>{prevalue2}</td> <td>{lyvalue2}</td></tr>" +
		"<tr><td>2박</td> <td>{value3}</td> <td>{prevalue3}</td> <td>{lyvalue3}</td></tr>" +
		"<tr><td>3박</td> <td>{value4}</td> <td>{prevalue4}</td> <td>{lyvalue4}</td></tr>" +
		"<tr><td>4박</td> <td>{value5}</td> <td>{prevalue5}</td> <td>{lyvalue5}</td></tr>" +
		"<tr><td>5박</td> <td>{value6}</td> <td>{prevalue6}</td> <td>{lyvalue6}</td></tr>" +
		"<tr><td>6박</td> <td>{value7}</td> <td>{prevalue7}</td> <td>{lyvalue7}</td></tr>" +
		"<tr><td>7박이상</td> <td>{value8}</td> <td>{prevalue8}</td> <td>{lyvalue8}</td></tr>" +
		"</table>"
	}else{
		series5.columns.template.tooltipHTML = "<span>{category}</span>" +
		"<table style='text-align: center'>" +
		"<tr><td>숙박기간 구분 &nbsp</td> <td>방문율(%) &nbsp</td></tr>" +
		"<tr><td>전체</td> <td>{value9}</td></tr>" +
		/*"<tr><td>무박</td> <td>{value1}</td> </tr>" +*/
		"<tr><td>1박</td> <td>{value2}</td> <td>{prevalue2}</td></tr>" +
		"<tr><td>2박</td> <td>{value3}</td> <td>{prevalue3}</td></tr>" +
		"<tr><td>3박</td> <td>{value4}</td> <td>{prevalue4}</td></tr>" +
		"<tr><td>4박</td> <td>{value5}</td> <td>{prevalue5}</td></tr>" +
		"<tr><td>5박</td> <td>{value6}</td> <td>{prevalue6}</td></tr>" +
		"<tr><td>6박</td> <td>{value7}</td> <td>{prevalue7}</td></tr>" +
		"<tr><td>7박이상</td> <td>{value8}</td> <td>{prevalue8}</td></tr>" +
		"</table>"
	};

	series5.name = "4박";
	series5.dataFields.categoryX = "category";
	series5.dataFields.valueY = "value5";
	series5.dataItems.template.locations.categoryX = 0.5;
	series5.stacked = true;
	series5.tooltip.pointerOrientation = "vertical";
	series5.stroke = '#d3eaa2';
	series5.fill = '#d3eaa2';
	
	var series6 = chart.series.push(new am4charts.ColumnSeries());
	series6.columns.template.width = am4core.percent(50);
	if(param.yearOverGlobal != "Y"){
		series6.columns.template.tooltipHTML = "<span>{category}</span>" +
		"<table style='text-align: center'>" +
		"<tr><td>숙박기간 구분 &nbsp</td> <td>방문율(%) &nbsp</td> <td>전년방문율(%) &nbsp</td> <td>전년대비(%p)</td></tr>" +
		"<tr><td>전체</td> <td>{value9}</td> <td>{prevalue9}</td> <td>-</td></tr>" +
		/*"<tr><td>무박</td> <td>{value1}</td> <td>{lyvalue1}</td></tr>" +*/
		"<tr><td>1박</td> <td>{value2}</td> <td>{prevalue2}</td> <td>{lyvalue2}</td></tr>" +
		"<tr><td>2박</td> <td>{value3}</td> <td>{prevalue3}</td> <td>{lyvalue3}</td></tr>" +
		"<tr><td>3박</td> <td>{value4}</td> <td>{prevalue4}</td> <td>{lyvalue4}</td></tr>" +
		"<tr><td>4박</td> <td>{value5}</td> <td>{prevalue5}</td> <td>{lyvalue5}</td></tr>" +
		"<tr><td>5박</td> <td>{value6}</td> <td>{prevalue6}</td> <td>{lyvalue6}</td></tr>" +
		"<tr><td>6박</td> <td>{value7}</td> <td>{prevalue7}</td> <td>{lyvalue7}</td></tr>" +
		"<tr><td>7박이상</td> <td>{value8}</td> <td>{prevalue8}</td> <td>{lyvalue8}</td></tr>" +
		"</table>"
	}else{
		series6.columns.template.tooltipHTML = "<span>{category}</span>" +
		"<table style='text-align: center'>" +
		"<tr><td>숙박기간 구분 &nbsp</td> <td>방문율(%) &nbsp</td></tr>" +
		"<tr><td>전체</td> <td>{value9}</td></tr>" +
		/*"<tr><td>무박</td> <td>{value1}</td> </tr>" +*/
		"<tr><td>1박</td> <td>{value2}</td> <td>{prevalue2}</td></tr>" +
		"<tr><td>2박</td> <td>{value3}</td> <td>{prevalue3}</td></tr>" +
		"<tr><td>3박</td> <td>{value4}</td> <td>{prevalue4}</td></tr>" +
		"<tr><td>4박</td> <td>{value5}</td> <td>{prevalue5}</td></tr>" +
		"<tr><td>5박</td> <td>{value6}</td> <td>{prevalue6}</td></tr>" +
		"<tr><td>6박</td> <td>{value7}</td> <td>{prevalue7}</td></tr>" +
		"<tr><td>7박이상</td> <td>{value8}</td> <td>{prevalue8}</td></tr>" +
		"</table>"
	};

	series6.name = "5박";
	series6.dataFields.categoryX = "category";
	series6.dataFields.valueY = "value6";
	series6.dataItems.template.locations.categoryX = 0.5;
	series6.stacked = true;
	series6.tooltip.pointerOrientation = "vertical";
	series6.stroke = '#41c1de';
	series6.fill = '#41c1de';
	
	var series7 = chart.series.push(new am4charts.ColumnSeries());
	series7.columns.template.width = am4core.percent(50);
	if(param.yearOverGlobal != "Y"){
		series7.columns.template.tooltipHTML = "<span>{category}</span>" +
		"<table style='text-align: center'>" +
		"<tr><td>숙박기간 구분 &nbsp</td> <td>방문율(%) &nbsp</td> <td>전년방문율(%) &nbsp</td> <td>전년대비(%p)</td></tr>" +
		"<tr><td>전체</td> <td>{value9}</td> <td>{prevalue9}</td> <td>-</td></tr>" +
		/*"<tr><td>무박</td> <td>{value1}</td> <td>{lyvalue1}</td></tr>" +*/
		"<tr><td>1박</td> <td>{value2}</td> <td>{prevalue2}</td> <td>{lyvalue2}</td></tr>" +
		"<tr><td>2박</td> <td>{value3}</td> <td>{prevalue3}</td> <td>{lyvalue3}</td></tr>" +
		"<tr><td>3박</td> <td>{value4}</td> <td>{prevalue4}</td> <td>{lyvalue4}</td></tr>" +
		"<tr><td>4박</td> <td>{value5}</td> <td>{prevalue5}</td> <td>{lyvalue5}</td></tr>" +
		"<tr><td>5박</td> <td>{value6}</td> <td>{prevalue6}</td> <td>{lyvalue6}</td></tr>" +
		"<tr><td>6박</td> <td>{value7}</td> <td>{prevalue7}</td> <td>{lyvalue7}</td></tr>" +
		"<tr><td>7박이상</td> <td>{value8}</td> <td>{prevalue8}</td> <td>{lyvalue8}</td></tr>" +
		"</table>"
	}else{
		series7.columns.template.tooltipHTML = "<span>{category}</span>" +
		"<table style='text-align: center'>" +
		"<tr><td>숙박기간 구분 &nbsp</td> <td>방문율(%) &nbsp</td></tr>" +
		"<tr><td>전체</td> <td>{value9}</td></tr>" +
		/*"<tr><td>무박</td> <td>{value1}</td> </tr>" +*/
		"<tr><td>1박</td> <td>{value2}</td> <td>{prevalue2}</td></tr>" +
		"<tr><td>2박</td> <td>{value3}</td> <td>{prevalue3}</td></tr>" +
		"<tr><td>3박</td> <td>{value4}</td> <td>{prevalue4}</td></tr>" +
		"<tr><td>4박</td> <td>{value5}</td> <td>{prevalue5}</td></tr>" +
		"<tr><td>5박</td> <td>{value6}</td> <td>{prevalue6}</td></tr>" +
		"<tr><td>6박</td> <td>{value7}</td> <td>{prevalue7}</td></tr>" +
		"<tr><td>7박이상</td> <td>{value8}</td> <td>{prevalue8}</td></tr>" +
		"</table>"
	};

	series7.name = "6박";
	series7.dataFields.categoryX = "category";
	series7.dataFields.valueY = "value7";
	series7.dataItems.template.locations.categoryX = 0.5;
	series7.stacked = true;
	series7.tooltip.pointerOrientation = "vertical";
	series7.stroke = '#ffd482';
	series7.fill = '#ffd482';
	
	var series8 = chart.series.push(new am4charts.ColumnSeries());
	series8.columns.template.width = am4core.percent(50);
	if(param.yearOverGlobal != "Y"){
		series8.columns.template.tooltipHTML = "<span>{category}</span>" +
		"<table style='text-align: center'>" +
		"<tr><td>숙박기간 구분 &nbsp</td> <td>방문율(%) &nbsp</td> <td>전년방문율(%) &nbsp</td> <td>전년대비(%p)</td></tr>" +
		"<tr><td>전체</td> <td>{value9}</td> <td>{prevalue9}</td> <td>-</td></tr>" +
		/*"<tr><td>무박</td> <td>{value1}</td> <td>{lyvalue1}</td></tr>" +*/
		"<tr><td>1박</td> <td>{value2}</td> <td>{prevalue2}</td> <td>{lyvalue2}</td></tr>" +
		"<tr><td>2박</td> <td>{value3}</td> <td>{prevalue3}</td> <td>{lyvalue3}</td></tr>" +
		"<tr><td>3박</td> <td>{value4}</td> <td>{prevalue4}</td> <td>{lyvalue4}</td></tr>" +
		"<tr><td>4박</td> <td>{value5}</td> <td>{prevalue5}</td> <td>{lyvalue5}</td></tr>" +
		"<tr><td>5박</td> <td>{value6}</td> <td>{prevalue6}</td> <td>{lyvalue6}</td></tr>" +
		"<tr><td>6박</td> <td>{value7}</td> <td>{prevalue7}</td> <td>{lyvalue7}</td></tr>" +
		"<tr><td>7박이상</td> <td>{value8}</td> <td>{prevalue8}</td> <td>{lyvalue8}</td></tr>" +
		"</table>"
	}else{
		series8.columns.template.tooltipHTML = "<span>{category}</span>" +
		"<table style='text-align: center'>" +
		"<tr><td>숙박기간 구분 &nbsp</td> <td>방문율(%) &nbsp</td></tr>" +
		"<tr><td>전체</td> <td>{value9}</td></tr>" +
		/*"<tr><td>무박</td> <td>{value1}</td> </tr>" +*/
		"<tr><td>1박</td> <td>{value2}</td> <td>{prevalue2}</td> </tr>" +
		"<tr><td>2박</td> <td>{value3}</td> <td>{prevalue3}</td> </tr>" +
		"<tr><td>3박</td> <td>{value4}</td> <td>{prevalue4}</td> </tr>" +
		"<tr><td>4박</td> <td>{value5}</td> <td>{prevalue5}</td> </tr>" +
		"<tr><td>5박</td> <td>{value6}</td> <td>{prevalue6}</td> </tr>" +
		"<tr><td>6박</td> <td>{value7}</td> <td>{prevalue7}</td> </tr>" +
		"<tr><td>7박이상</td> <td>{value8}</td> <td>{prevalue8}</td> </tr>" +
		"</table>"
	};

	series8.name = "7박";
	series8.dataFields.categoryX = "category";
	series8.dataFields.valueY = "value8";
	series8.dataItems.template.locations.categoryX = 0.5;
	series8.stacked = true;
	series8.tooltip.pointerOrientation = "vertical";
	series8.stroke = '#ffa16f';
	series8.fill = '#ffa16f';
	
	// Legend
	chart.legend = new am4charts.Legend();	
	var markerTemplate = chart.legend.markers.template;// legend 사이즈
	markerTemplate.width = 10;
	markerTemplate.height = 10;
	chart.legend.fontSize = 14;
	// fileDownLoad(chart);
 
	
	chartReg[chartId] = chart;
	
	return chartReg[chartId];
}

function stackChart_contIntro_01(chartId, data, titleName, param){ 
	var maxValue = 0;
	var axsValue = 0;
	var stdValue = 0;
	  // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    { 
        noDataChartMsg(chartId);
        return;
    }
	
	// 테이터 그룹별 구성
	$.each(data, function (index, item){
		stdValue++
	});
	
	var length = Math.ceil(maxValue).toString().length;
	
	for (var i = 1; i < length; i++) {
		stdValue = stdValue;
	}
	
	for(let i=0; i<data.length; i++){
		var tempMaxValue = parseFloat(data[i].value1) + parseFloat(data[i].value2) + parseFloat(data[i].value3) + parseFloat(data[i].value4) + parseFloat(data[i].value5);
		if(tempMaxValue > maxValue){
			maxValue = tempMaxValue;
		}
	}
	
	var chart = am4core.create(chartId, am4charts.XYChart);
	
	chart.data = data;
	var categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.grid.template.location = 0; 
    categoryAxis.fontSize = 13;
    categoryAxis.renderer.minGridDistance = 30;
    
	var valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
	valueAxis.min = 0;
	valueAxis.max = maxValue;
	valueAxis.calculateTotals = true;
	valueAxis.fontSize = 13;
	
	var series1 = chart.series.push(new am4charts.ColumnSeries());
	series1.columns.template.width = am4core.percent(80);
	series1.columns.template.tooltipText = "학사 : {value1} 개";
	series1.name = "학사";
	series1.dataFields.categoryX = "category";
	series1.dataFields.valueY = "value1";
	series1.dataItems.template.locations.categoryX = 0.5;
	series1.stacked = true;
	series1.tooltip.pointerOrientation = "vertical";
	series1.stroke = '#78c0dc';
	series1.fill = '#78c0dc';
	
	var series2 = chart.series.push(new am4charts.ColumnSeries());
	series2.columns.template.width = am4core.percent(80);
	series2.columns.template.tooltipText = "석사 : {value2} 개";
	series2.name = "석사";
	series2.dataFields.categoryX = "category";
	series2.dataFields.valueY = "value2";
	series2.dataItems.template.locations.categoryX = 0.5;
	series2.stacked = true;
	series2.tooltip.pointerOrientation = "vertical";
	series2.stroke = '#ffae86';
	series2.fill = '#ffae86';
	
	var series3 = chart.series.push(new am4charts.ColumnSeries());
	series3.columns.template.width = am4core.percent(80);
	series3.columns.template.tooltipText = "박사 : {value3} 개";
	series3.name = "박사";
	series3.dataFields.categoryX = "category";
	series3.dataFields.valueY = "value3";
	series3.dataItems.template.locations.categoryX = 0.5;
	series3.stacked = true;
	series3.tooltip.pointerOrientation = "vertical";
	series3.stroke = '#ffd386';
	series3.fill = '#ffd386';
	
	var series4 = chart.series.push(new am4charts.ColumnSeries());
	series4.columns.template.width = am4core.percent(80);
	series4.columns.template.tooltipText = "어학원 : {value4} 개";
	series4.name = "어학원";
	series4.dataFields.categoryX = "category";
	series4.dataFields.valueY = "value4";
	series4.dataItems.template.locations.categoryX = 0.5;
	series4.stacked = true;
	series4.tooltip.pointerOrientation = "vertical";
	series4.stroke = '#bbdfed';
	series4.fill = '#bbdfed';
	
	var series5 = chart.series.push(new am4charts.ColumnSeries());
	series5.columns.template.width = am4core.percent(80);
	series5.columns.template.tooltipText = "학당 : {value5} 개";
	series5.name = "학당";
	series5.dataFields.categoryX = "category";
	series5.dataFields.valueY = "value5";
	series5.dataItems.template.locations.categoryX = 0.5;
	series5.stacked = true;
	series5.tooltip.pointerOrientation = "vertical";
	series5.stroke = '#b8ced5';
	series5.fill = '#b8ced5';
	
	// Legend
	chart.legend = new am4charts.Legend();
	
	var markerTemplate = chart.legend.markers.template;// legend 사이즈
	
	markerTemplate.width = 13;
	markerTemplate.height = 13;
	chart.legend.fontSize = 13;
	chartReg[chartId] = chart;
	
	
	return chartReg[chartId];
	
	
	
}

function stackChart_contIntro_02(chartId, data, titleName, param){
	var maxValue = 0;
	var axsValue = 0;
	var stdValue = 0;
	if(isNull(data) || data.length == 0)
	    { 
	        noDataChartMsg(chartId);
	        return;
	  }
	// 테이터 그룹별 구성
	$.each(data, function (index, item){
		stdValue++
	});
	
	var length = Math.ceil(maxValue).toString().length;
	
	for (var i = 1; i < length; i++) {
		stdValue = stdValue;
	}
	
	for(let i=0; i<data.length; i++){
		var tempMaxValue = parseFloat(data[i].value1) + parseFloat(data[i].value2) + parseFloat(data[i].value3) + parseFloat(data[i].value4);
		if(tempMaxValue > maxValue){
			maxValue = tempMaxValue;
		}
	}
	
	var chart = am4core.create(chartId, am4charts.XYChart);
	
	chart.data = data;
	var categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.renderer.minGridDistance = 30;
    categoryAxis.fontSize = 13;
    
	var valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
	valueAxis.min = 0;
	valueAxis.max = maxValue;
	valueAxis.fontSize = 13;
	
	var series1 = chart.series.push(new am4charts.ColumnSeries());
	series1.columns.template.width = am4core.percent(80);
	series1.columns.template.tooltipText = "교환학생 : {value1} 명";
	series1.name = "교환학생";
	series1.dataFields.categoryX = "category";
	series1.dataFields.valueY = "value1";
	series1.dataItems.template.locations.categoryX = 0.5;
	series1.stacked = true;
	series1.tooltip.pointerOrientation = "vertical";
	series1.stroke = '#78c0dc';
	series1.fill = '#78c0dc';
	
	var series2 = chart.series.push(new am4charts.ColumnSeries());
	series2.columns.template.width = am4core.percent(80);
	series2.columns.template.tooltipText = "학사 : {value2} 명";
	series2.name = "학사";
	series2.dataFields.categoryX = "category";
	series2.dataFields.valueY = "value2";
	series2.dataItems.template.locations.categoryX = 0.5;
	series2.stacked = true;
	series2.tooltip.pointerOrientation = "vertical";
	series2.stroke = '#ffae86';
	series2.fill = '#ffae86';
	
	var series3 = chart.series.push(new am4charts.ColumnSeries());
	series3.columns.template.width = am4core.percent(80);
	series3.columns.template.tooltipText = "석사 : {value3} 명";
	series3.name = "석사";
	series3.dataFields.categoryX = "category";
	series3.dataFields.valueY = "value3";
	series3.dataItems.template.locations.categoryX = 0.5;
	series3.stacked = true;
	series3.tooltip.pointerOrientation = "vertical";
	series3.stroke = '#ffd386';
	series3.fill = '#ffd386';
	
	var series4 = chart.series.push(new am4charts.ColumnSeries());
	series4.columns.template.width = am4core.percent(80);
	series4.columns.template.tooltipText = "박사 : {value4} 명";
	series4.name = "박사";
	series4.dataFields.categoryX = "category";
	series4.dataFields.valueY = "value4";
	series4.dataItems.template.locations.categoryX = 0.5;
	series4.stacked = true;
	series4.tooltip.pointerOrientation = "vertical";
	series4.stroke = '#bbdfed';
	series4.fill = '#bbdfed';
	
	// Legend
	chart.legend = new am4charts.Legend();
	
	var markerTemplate = chart.legend.markers.template;// legend 사이즈
	
	markerTemplate.width = 10;
	markerTemplate.height = 10;
	chart.legend.fontSize = 14;
	chartReg[chartId] = chart
	
	return chartReg[chartId];
}

function lineSeries_AI(chartId, data, names){

	rmLoading(chartId);
	
	// 데이터의 크기가 없으면 그리지 않는다
	if(isNull(data) || data.length == 0){
		noDataChartMsg(chartId);
		return;
	}
	// 공통역역
	
	chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	chartReg[chartId].paddingBottom = 0;
	chartReg[chartId].tooltip.label.wrap = false;
	chartReg[chartId].numberFormatter.numberFormat = '#,###';
	
	var indicator;
	indicator = showIndicator(chartReg[chartId], indicator)
	// ---------------------------------------------값별
	// 버튼------------------------------------------------------------
	
	// min max
	var maxValue = 0;
	var axsValue = 0;
	var stdValue = '1';
	
	var maxValue2 = 0;
	var axsValue2 = 0;
	var stdValue2 = '1';
	
	// 테이터 그룹별 구성
	$.each(data, function (index, item){
		// 외 나머지
		if (Math.abs(item.value1) >= maxValue) {
			maxValue = Math.abs(item.value1);
		}
		if (Math.abs(item.value2) >= maxValue) {
			maxValue2 = Math.abs(item.value2);
		}
	});
	
	var length = Math.ceil(maxValue).toString().length;
	var length2 = Math.ceil(maxValue2).toString().length;
	
	for (var i = 1; i < length; i++) {
		stdValue = stdValue +'0';
	}
	
	for (var i = 1; i < length2; i++) {
		stdValue2 = stdValue2 +'0';
	}
	
	var valueSet = new Set();
	
	// 테이터 그룹별 구성
	$.each(data, function (index, item){
		valueSet.add(item.valueGroup);
	});
	
	// 버튼컨테이너추가
	var valueBtnCont = addButtoncontainer(chartReg[chartId], "top");
	
	var buttons = new Array();
	
	// 옵션
	var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.fontSize = 12;
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.minGridDistance = 30;
	categoryAxis.dataItems.template.text = "{realName}";
	categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가
	
	// Y축에 값을 넣는다
	var valueAxis1 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
	valueAxis1.tooltip.disabled = true;
	valueAxis1.min = 0;
	valueAxis1.title.text = "전국 소비금액(백만원)"
	
	// 차트 축 단위 설정
	valueAxis1.numberFormatter = new am4core.NumberFormatter();
	
	var valueAxis2 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
	valueAxis2.tooltip.disabled = true;
	valueAxis2.renderer.opposite = true;
	valueAxis2.renderer.grid.template.disabled = true;
	valueAxis2.min = 0;
	valueAxis2.title.text = "지역 소비금액(백만원)"
	
	var series1 = chartReg[chartId].series.push(new am4charts.LineSeries());
	series1.dataFields.valueY = "value1";
	series1.dataFields.categoryX = "category";
	series1.fill = '#ff8549';
	series1.stroke = '#ff8549';
	series1.name = names.shift();
	series1.strokeWidth = 2;
	series1.yAxis = valueAxis1;
	
	var bullet1 = series1.bullets.push(new am4charts.CircleBullet());
	bullet1.circle.radius = 3;
	bullet1.circle.strokeWidth = 2;
	bullet1.hoverOnFocus = true;
	
	// 세번째 컬럼을 넣는다
	var series3 = chartReg[chartId].series.push(new am4charts.LineSeries());
	series3.dataFields.valueY = "value2";
	series3.dataFields.categoryX = "category";
	series3.fill = '#145d74';
	series3.stroke = '#145d74';
	series3.name = names.shift();
	series3.tooltipHTML = "<span>{category}</span> </br>" +
	"<span>{sidoNm} {sggNm} 관광소비액 : {value2}백만원</span></br>" +
	"<span>(전국 관광소비 대비 {value3}%)</span></br>" +
	"<span>전국 관광 소비액 : {value1}백만원</span></br>";
	series3.strokeWidth = 2;
	series3.yAxis = valueAxis2;
	
	var bullet3 = series3.bullets.push(new am4charts.CircleBullet());
	bullet3.circle.radius = 3;
	bullet3.circle.strokeWidth = 2;
	bullet3.hoverOnFocus = true;	
	
	// Add Cursor
	chartReg[chartId].cursor = new am4charts.XYCursor();
	chartReg[chartId].cursor.lineX.disabled = true;
	chartReg[chartId].cursor.lineY.disabled = true;
	// Add legend
	chartReg[chartId].legend = new am4charts.Legend();
	chartReg[chartId].legend.position = "bottom";
	chartReg[chartId].legend.marginTop = 0;
	chartReg[chartId].legend.marginBottom = 0;
	chartReg[chartId].legend.fontSize = 12;
	
	var chart_data = mergeRows(data, ['category']);
	
	if(typeof cbDataChanged != 'undefined' && cbDataChanged != null){
		cbDataChanged(chart_data);
	}
	
	var datas = new Array(); // reference가 공유되기 때문에 복제를 해준다
	
	$.each(chart_data, function (index, item){
		let ele = {};
		const yms = (item.realName).split(' ');
	
		ele.category = item.category; //축
		if (yms.length >= 2) {
			ele.realName = yms[1];
			ele.valueGroup = yms[0];
		} else {
			ele.realName = item.realName;
			ele.valueGroup = item.realName;
		}
		ele.value1 = item.value1; // 값
		ele.value2 = item.value2; // 값
		ele.value3= item.value3;
		ele.sggNm= item.sggNm;
		datas.push(ele);
	});
	
	chartReg[chartId].data = datas;
	
	// 범위지정 옵션
	var rangeTemplate = categoryAxis.axisRanges.template;
	
	let bfValueGroup = "";
	let sCategory = "";
	let eCategory = "";
	$.each(datas, function (index, e){
		if (bfValueGroup == "") {
			sCategory = e.category;
		} else if (bfValueGroup != e.valueGroup) {
			var range = categoryAxis.axisRanges.create();
			range.category = sCategory;
			range.endCategory = eCategory;
			range.label.text = bfValueGroup;
			range.label.dy = 15;
			range.label.truncate = true;
			range.label.tooltipText = bfValueGroup;
	
			sCategory = e.category;
		}
		eCategory = e.category;
	});
	
	if (bfValueGroup != "") {
		var range1 = categoryAxis.axisRanges.create();
		range1.category = sCategory;
		range1.endCategory = eCategory;
		range1.label.text = bfValueGroup;
		range1.label.dy = 15;
		range1.label.truncate = true;
		range1.label.tooltipText = bfValueGroup;
	}
	
	// X축 라벨 겹치지 않게 처리
	var label = valueAxis2.renderer.labels.template;
	label.wrap = true;
	
	categoryAxis.events.on("sizechanged", function(ev){
		var axis = ev.target;
		// 사이즈봐서 각도 처리
		var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
		
		if(cellWidth < axis.renderer.labels.template.maxWidth){
			axis.renderer.labels.template.rotation = -30;
			axis.renderer.labels.horizontalCenter = "right";
			axis.renderer.labels.verticalCenter = "middle";
		}
		else{
			axis.renderer.labels.template.rotation = 0;
			axis.renderer.labels.horizontalCenter = "middle";
			axis.renderer.labels.verticalCenter = "top";
		}
		// 강제로 각도 처리
		axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
	});
	
	chartReg[chartId].events.on("ready", function(ev){
	
		indicator.hide(0);
		// 페인팅이 끝나면 차트 블럭을 보여줌
		var el = document.getElementById("chart-box-chart1");
		
		if (el != null) {
			el.style.display = "block";
		}
		
		var el = document.getElementById("chart-box-chart2");
		
		if (el != null) {
			el.style.display = "block";
		}
		if (typeof main !== 'undefined'){
			main.chart_init_04(); // 관광수입, 관광지출, 관광수지 차트
			main.chart_init_18(); // 업종별 소비금액 라인차트
		}
	});
	
	return chartReg[chartId];
}

function barSeries_AI(chartId, data, limit, titles, names, legendAlign, param)
{
	
	rmLoading(chartId);

    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
        noDataChartMsg(chartId);
        return;
    }

//    data = mergeRows(data, ['category']); // 카테고리로 값을 합침

    // 공통역역
// am4core.useTheme(am4themes_animated);
    
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    chartReg[chartId].paddingBottom = 0;
    chartReg[chartId].tooltip.label.wrap = false;
    chartReg[chartId].numberFormatter.numberFormat = '#,###';
// chartReg[chartId].svgContainer.autoResize = true;
// chartReg[chartId].svgContainer.measure();
    var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
    // ---------------------------------------------값별
	// 버튼------------------------------------------------------------
    
    
    // min max
    var maxValue = 0;
    var axsValue = 0;
    var stdValue = '1';
    
    for(let i=0; i<data.length; i++){
    	if(data[i].value1 > maxValue){
    		maxValue = data[i].value1
    	}
    	if(data[i].value2 > maxValue){
    		maxValue = data[i].value2
    	}
    }
    
    
    var valueSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        valueSet.add(item.valueGroup);
    });

    // 버튼컨테이너추가
    var valueBtnCont = addButtoncontainer(chartReg[chartId], "top");

    var buttons = new Array();
    
    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.fontSize = 12;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가


    // Y축에 값을 넣는다
    var valueAxis1 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis1.tooltip.disabled = true;
    valueAxis1.min = 0;
    valueAxis1.max = maxValue;
    if (!isNull(titles) && titles.length >= 1 && !isNull(titles[0])) {
        valueAxis1.title.text = titles[0];
    }
    
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
//    valueAxis1.strictMinMax = true;
 // 차트 축 단위 설정
    valueAxis1.numberFormatter = new am4core.NumberFormatter();
//    valueAxis1.numberFormatter.numberFormat = '#a';
//    valueAxis1.numberFormatter.bigNumberPrefixes = [
//		 {number:1e+4,  suffix:'만'}
//	];
    

// let names = ['현재기준','전년동기','증감률'];
// let color = ['#ff6867','#477cd1','#53b9a1'];
    
    var yearOver = ""
    	
    if(getDayBetween(param.BASE_YM1, param.BASE_YM2) > 364){
    	yearOver = "Y"
    }
    
    
    if(param.yearOverYn != "Y"){ 
    	var columnSeries1 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
        columnSeries1.columns.template.width = am4core.percent(80); // 두께
        columnSeries1.dataFields.valueY = "value1";
        columnSeries1.dataFields.categoryX = "category";
        columnSeries1.yAxis  =  valueAxis1;
        columnSeries1.fill   = '#4785d1';
        columnSeries1.stroke = '#4785d1';
        columnSeries1.name = names.shift();
        //columnSeries1.tooltipText = "{valueY.value}[/]";
//        columnSeries1.columns.template.tooltipText= " {valueY.value}"; 
        /*columnSeries1.columns.template.tooltipHTML = " <h3>합계</h3>" +
        		"<span>전년동기 : {value3}건</span> </br>" +
        		"<span>조회기간 : {value4}건</span> </br>" +
        		"<span>증감률 : {value5}% </span> </br></br>" +
        		"<h3>{category} </h3> " +
        		"<span>전년동기  {value1}건 </span> </br>"  +
        		"<span>조회기간 {value2}건  </span> </br>" +
        		"<span>증감률 : {value6}%</span>" ; */
        
    	columnSeries1.columns.template.hoverOnFocus = true;
    }
    // 첫번째 컬럼을 넣는다 
    
    
	
	
	
	
	// 두번째 컬럼을 넣는다 
	var columnSeries2 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries2.dataFields.valueY = "value2";
	columnSeries2.dataFields.categoryX = "category";
	columnSeries2.yAxis = valueAxis1;
	columnSeries2.name = names.shift();
	//columnSeries2.tooltipText = "{valueY.value}[/]";
	columnSeries2.fill = '#47b5d1';
	columnSeries2.stroke = '#47b5d1';    
//	columnSeries2.columns.template.tooltipText= " {valueY.value}";
	/*columnSeries2.columns.template.tooltipHTML = " <h3>합계</h3> </br>" +
	"<span>전년동기 : {value3}건</span> </br>" +
	"<span>조회기간 : {value4}건</span> </br>" +
	"<span>증감률 : {value5}% </span> </br></br>" +
	"<h3>{category} </h3> </br>" +
	"<span>전년동기  {value1}건: </span> </br>"  +
	"<span>조회기간 {value2}건:  </span> </br>" +
	"<span>증감률 : {value6}%</span>" ; */
	columnSeries2.columns.template.hoverOnFocus = true;
	if(param.yearOverYn == "Y"){
		columnSeries2.columns.template.tooltipHTML = " <h3>합계</h3>" +
		"<span>조회기간 : {value4}건</span> </br>" +
		"<span>평균 증감률 : {value5}%</span> </br>" +
		"<h3>{category} </h3> " +
		"<span>조회기간 : {value2}건  </span> </br>" +
		"<span>평균 증감률 : {value6}%</span> </br>"
	}else {
		columnSeries2.columns.template.tooltipHTML = " <h3>합계</h3>" +
		"<span>전년동기 : {value3}건</span> </br>" +
		"<span>조회기간 : {value4}건</span> </br>" +
		"<span>증감률 : {value5}% </span> </br></br>" +
		"<h3>{category} </h3> " +
		"<span>전년동기  {value1}건 </span> </br>"  +
		"<span>조회기간 {value2}건  </span> </br>" +
		"<span>증감률 : {value6}%</span>" ; 
	}
	
    // Add Cursor
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    // Add legend
    if(param.yearOverYn != 'Y'){
    	chartReg[chartId].legend = new am4charts.Legend();
        chartReg[chartId].legend.position = "bottom";
        chartReg[chartId].legend.marginTop = 0;
        chartReg[chartId].legend.marginBottom = 0;
        chartReg[chartId].legend.fontSize = 12;
        if (!isNull(legendAlign)) {
            chartReg[chartId].legend.contentAlign = legendAlign;
        }
    }
    

    var chart_data = mergeRows(data, ['category']);

    if(typeof cbDataChanged != 'undefined' && cbDataChanged != null)
    {
        cbDataChanged(chart_data);
    }

    var datas = new Array(); // reference가 공유되기 때문에 복제를 해준다

    $.each(chart_data, function (index, item)
    {
        let ele = {};

        ele.category   = item.category;           //축
        ele.realName   = item.realName;
        ele.valueGroup   = item.realName;

        ele.value1      = item.value1;             // 값
        ele.value2      = item.value2;             // 값
        ele.value3      = item.value3;             // 값
        ele.value4      = item.value4;             // 값
        ele.value5      = item.value5;             // 값
        ele.value6      = item.value6;             // 값
        
        datas.push(ele);
    });
    chartReg[chartId].data = datas;

    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;
// rangeTemplate.tick.disabled = false;
// rangeTemplate.tick.location = 0;
// rangeTemplate.tick.strokeOpacity = 0.6;
// rangeTemplate.tick.length = 60;
// rangeTemplate.grid.strokeOpacity = 0.5;
// rangeTemplate.label.tooltip = new am4core.Tooltip();
// rangeTemplate.label.tooltip.dy = -10;
// rangeTemplate.label.cloneTooltip = false;

    let bfValueGroup = "";
    let sCategory = "";
    let eCategory = "";
    $.each(datas, function (index, e){
        if (bfValueGroup == "") {
            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        } else if (bfValueGroup != e.valueGroup) {
            var range = categoryAxis.axisRanges.create();
            range.category = sCategory;
            range.endCategory = eCategory;
            range.label.text = bfValueGroup;
            range.label.dy = 15;
            range.label.truncate = true;
// range.label.fontWeight = "bold";
            range.label.tooltipText = bfValueGroup;

            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        }
        eCategory = e.category;
    });

    if (bfValueGroup != "") {
        var range1 = categoryAxis.axisRanges.create();
        range1.category = sCategory;
        range1.endCategory = eCategory;
        range1.label.text = bfValueGroup;
        range1.label.dy = 15;
        range1.label.truncate = true;
// range1.label.fontWeight = "bold";
        range1.label.tooltipText = bfValueGroup;
    }

	   // X축 라벨 겹치지 않게 처리
    var label = valueAxis1.renderer.labels.template;
    label.wrap = true;
    categoryAxis.events.on("sizechanged", function(ev){ 
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -30;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });        

    chartReg[chartId].events.on("ready", function(ev){

    	indicator.hide(0);
    	// 페인팅이 끝나면 차트 블럭을 보여줌
    	var el = document.getElementById("chart-box-chart1");
    	if (el != null) {
    		el.style.display = "block";
    	}
    	var el = document.getElementById("chart-box-chart2");
    	if (el != null) {
    		el.style.display = "block";
    	}
    	if (typeof main !== 'undefined'){
        	main.chart_init_04(); // 관광수입, 관광지출, 관광수지 차트
        	main.chart_init_18(); // 업종별 소비금액 라인차트        		
    	} 

    });       
    // 파일다운로드
// fileDownLoad(chart);

//    chartReg[chartId].events.on("ready", function(ev){
//    	// 페인팅이 끝나면 차트 블럭을 보여줌
//    	var el = document.getElementById("chart-box-chart1");
//    	if (el != null) {
//    		el.style.display = "block";
//    	}
//    	var el = document.getElementById("chart-box-chart2");
//    	
//    	if (el != null) {
//    		el.style.display = "block";
//    	}
//		main.chart_init_02(); // 방한 외래관광객 3
//		main.chart_init_03(); // 국민 해외관광객 4
//    });       
    
    return chartReg[chartId];    
}

function barSeries_AI2(chartId, data, limit, titles, names, legendAlign, legendLength)
{
	rmLoading(chartId);

    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
        noDataChartMsg(chartId);
        return;
    }

//    data = mergeRows(data, ['category']); // 카테고리로 값을 합침

    // 공통역역
// am4core.useTheme(am4themes_animated);
    
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    chartReg[chartId].paddingBottom = 0;
    chartReg[chartId].tooltip.label.wrap = false;
    chartReg[chartId].numberFormatter.numberFormat = '#,###';
// chartReg[chartId].svgContainer.autoResize = true;
// chartReg[chartId].svgContainer.measure();
    var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
    // ---------------------------------------------값별
	// 버튼------------------------------------------------------------
    
    
    // min max
    var maxValue = 0;
    var axsValue = 0;
    var stdValue = '1';
     
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
    	// 비율
    	if (Math.abs(item.value3) >= maxValue) {
    		maxValue = Math.abs(item.value3);
    	}     	

    	// 외 나머지
    		

    	
    });	    
    var length = Math.ceil(maxValue).toString().length;


    for (var i = 1; i < length; i++) { 
    	stdValue = stdValue +'0';
    }
    
    maxValue = Math.ceil(maxValue / parseInt(stdValue))*stdValue;     
    
    var valueSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        valueSet.add(item.valueGroup);
    });

    // 버튼컨테이너추가
    var valueBtnCont = addButtoncontainer(chartReg[chartId], "top");

    var buttons = new Array();
    
    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.fontSize = 12;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    //categoryAxis.dataItems.template.text = "{realName}";
    //categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가


    // Y축에 값을 넣는다
    var valueAxis1 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis1.tooltip.disabled = true;
    valueAxis1.min = 0;
    //valueAxis1.max = 0;
    if (!isNull(titles) && titles.length >= 1 && !isNull(titles[0])) {
        valueAxis1.title.text = titles[0];
        
    }
    
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
//    valueAxis1.strictMinMax = true;
 // 차트 축 단위 설정
    valueAxis1.numberFormatter = new am4core.NumberFormatter();
//    valueAxis1.numberFormatter.numberFormat = '#a';
//    valueAxis1.numberFormatter.bigNumberPrefixes = [
//		 {number:1e+4,  suffix:'만'}
//	];
    

// let names = ['현재기준','전년동기','증감률'];
// let color = ['#ff6867','#477cd1','#53b9a1'];
    
    var toolTipText = ""
    	
    for(let i=0 ; i<legendLength; i++){
    	if(i==0){
    		toolTipText += " <span>{realName} : {value}% {divVal}</span> </br>"
    	}else if(i<legendLength-1){
    		toolTipText += " <span>{realName"+(i+1)+"} : {value"+(i+1)+"}% {divVal"+(i+1)+"}</span> </br>"
    	}else{
    		toolTipText += " <span>{realName"+(i+1)+"} : {value"+(i+1)+"}% {divVal"+(i+1)+"}</span>"
    	}
    }	
    
    // 첫번째 컬럼을 넣는다 
    var columnSeries1 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
    columnSeries1.columns.template.width = am4core.percent(80); // 두께
    columnSeries1.dataFields.valueY = "value";
    columnSeries1.dataFields.categoryX = "category";
    columnSeries1.dataFields.divVal = "divVal";
    columnSeries1.dataFields.realName = "realName";
    
    columnSeries1.yAxis  =  valueAxis1;
    columnSeries1.fill   = '#4785d1';
    columnSeries1.stroke = '#4785d1';
    columnSeries1.name = names.shift();
    //columnSeries1.tooltipText = "{valueY.value}[/]";
//    columnSeries1.columns.template.tooltipText= " {valueY.value}"; 
    /*columnSeries1.columns.template.tooltipHTML= " <span>{realName} : {value}% {divVal}</span> </br>" +
    		"<span>{realName2} : {value2}% {divVal2}</span> </br>" +
    		"<span>{realName3} : {value3}% {divVal3}</span> </br>" +
    		"<span>{realName4} : {value4}% {divVal4}</span> </br>" +
    		"<span>{realName5} : {value5}% {divVal5}</span> </br>" +
    		"<span>{realName6} : {value6}% {divVal6}</span> </br>"; */
    
    columnSeries1.columns.template.tooltipHTML= toolTipText
    
	columnSeries1.columns.template.hoverOnFocus = true;
    
	// 두번째 컬럼을 넣는다 
	var columnSeries2 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries2.dataFields.valueY = "value2";
	columnSeries2.dataFields.categoryX = "category";
	columnSeries2.yAxis = valueAxis1;
	columnSeries2.name = names.shift()
	columnSeries2.fill = '#21b5d1';
	columnSeries2.stroke = '#21b5d1';    
	columnSeries2.columns.template.hoverOnFocus = true;
    
	
	if(legendLength >= 3){
		var columnSeries3 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
		columnSeries3.dataFields.valueY = "value3";
		columnSeries3.dataFields.categoryX = "category";
		columnSeries3.yAxis = valueAxis1;
		columnSeries3.name = names.shift();
		columnSeries3.fill = '#865cb8';
		columnSeries3.stroke = '#865cb8';
		//columnSeries3.columns.template.tooltipHTML= " {realName} : {value}% {divVal}"; 
		columnSeries3.columns.template.hoverOnFocus = true;
	}
	
	if(legendLength >= 4){
		var columnSeries4 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
		columnSeries4.dataFields.valueY = "value4";
		columnSeries4.dataFields.categoryX = "category";
		columnSeries4.yAxis = valueAxis1;
		columnSeries4.name = names.shift();
		columnSeries4.fill = '#7ea35d';
		columnSeries4.stroke = '#7ea35d'; 
		//columnSeries4.columns.template.tooltipHTML= " {realName} : {value}% {divVal}"; 
		columnSeries4.columns.template.hoverOnFocus = true;
	}
	
	if(legendLength >= 5){
		var columnSeries5 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
		columnSeries5.dataFields.valueY = "value5";
		columnSeries5.dataFields.categoryX = "category";
		columnSeries5.yAxis = valueAxis1;
		columnSeries5.name = names.shift();
		columnSeries5.fill = '#e4d22a';
		columnSeries5.stroke = '#e4d22a'; 
		//columnSeries5.columns.template.tooltipHTML= " {realName} : {value}% {divVal}"; 
		columnSeries5.columns.template.hoverOnFocus = true;
	}
	
	if(legendLength >= 6){
		var columnSeries6 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
		columnSeries6.dataFields.valueY = "value6";
		columnSeries6.dataFields.categoryX = "category";
		columnSeries6.yAxis = valueAxis1;
		columnSeries6.name = names.shift();
		//columnSeries2.tooltipText = "{valueY.value}[/]";
		columnSeries6.fill = '#f556c4';
		columnSeries6.stroke = '#f556c4';   
		columnSeries6.columns.template.hoverOnFocus = true;
	}
	
    // Add Cursor
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    // Add legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "bottom";
    chartReg[chartId].legend.marginTop = 0;
    chartReg[chartId].legend.marginBottom = 0;
    chartReg[chartId].legend.fontSize = 12;
    if (!isNull(legendAlign)) {
        chartReg[chartId].legend.contentAlign = legendAlign;
    }

    var chart_data = mergeRows(data, ['category']);

    if(typeof cbDataChanged != 'undefined' && cbDataChanged != null)
    {
        cbDataChanged(chart_data);
    }

    var datas = new Array(); // reference가 공유되기 때문에 복제를 해준다

    
    $.each(chart_data, function (index, item)
    {
        let ele = {};

        ele.category   = item.category;           //축
        ele.realName   = item.realName;
        ele.valueGroup   = item.realName;

        ele.category2 = item.category2
        ele.category3 = item.category3
        ele.category4 = item.category4
        ele.category5 = item.category5
        ele.category6 = item.category6
        
        ele.realName2 = item.realName2
        ele.realName3 = item.realName3
        ele.realName4 = item.realName4
        ele.realName5 = item.realName5
        ele.realName6 = item.realName6
        
        ele.value      = item.value;             // 값
        ele.value2      = item.value2;             // 값
        ele.value3      = item.value3;             // 값
        ele.value4      = item.value4;             // 값
        ele.value5      = item.value5;             // 값
        ele.value6      = item.value6;             // 값
        
        ele.divVal      = item.divVal;             // 값
        ele.divVal2     = item.divVal2;             // 값
        ele.divVal3      = item.divVal3;             // 값
        ele.divVal4      = item.divVal4;             // 값
        ele.divVal5      = item.divVal5;             // 값
        ele.divVal6      = item.divVal6;             // 값
        
        
        datas.push(ele);
    });
    chartReg[chartId].data = datas;

    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;
// rangeTemplate.tick.disabled = false;
// rangeTemplate.tick.location = 0;
// rangeTemplate.tick.strokeOpacity = 0.6;
// rangeTemplate.tick.length = 60;
// rangeTemplate.grid.strokeOpacity = 0.5;
// rangeTemplate.label.tooltip = new am4core.Tooltip();
// rangeTemplate.label.tooltip.dy = -10;
// rangeTemplate.label.cloneTooltip = false;

    let bfValueGroup = "";
    let sCategory = "";
    let eCategory = "";
    $.each(datas, function (index, e){
        if (bfValueGroup == "") {
            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        } else if (bfValueGroup != e.valueGroup) {
            var range = categoryAxis.axisRanges.create();
            range.category = sCategory;
            range.endCategory = eCategory;
            range.label.text = bfValueGroup;
            range.label.dy = 15;
            range.label.truncate = true;
// range.label.fontWeight = "bold";
            range.label.tooltipText = bfValueGroup;

            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        }
        eCategory = e.category;
    });

    if (bfValueGroup != "") {
        var range1 = categoryAxis.axisRanges.create();
        range1.category = sCategory;
        range1.endCategory = eCategory;
        range1.label.text = bfValueGroup;
        range1.label.dy = 15;
        range1.label.truncate = true;
// range1.label.fontWeight = "bold";
        range1.label.tooltipText = bfValueGroup;
    }

	   // X축 라벨 겹치지 않게 처리
    var label = valueAxis1.renderer.labels.template;
    label.wrap = true;
    categoryAxis.events.on("sizechanged", function(ev){ 
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -30;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });        

    chartReg[chartId].events.on("ready", function(ev){

    	indicator.hide(0);
    	// 페인팅이 끝나면 차트 블럭을 보여줌
    	var el = document.getElementById("chart-box-chart1");
    	if (el != null) {
    		el.style.display = "block";
    	}
    	var el = document.getElementById("chart-box-chart2");
    	if (el != null) {
    		el.style.display = "block";
    	}
    	if (typeof main !== 'undefined'){
        	main.chart_init_04(); // 관광수입, 관광지출, 관광수지 차트
        	main.chart_init_18(); // 업종별 소비금액 라인차트        		
    	} 

    });       
    // 파일다운로드
// fileDownLoad(chart);

//    chartReg[chartId].events.on("ready", function(ev){
//    	// 페인팅이 끝나면 차트 블럭을 보여줌
//    	var el = document.getElementById("chart-box-chart1");
//    	if (el != null) {
//    		el.style.display = "block";
//    	}
//    	var el = document.getElementById("chart-box-chart2");
//    	
//    	if (el != null) {
//    		el.style.display = "block";
//    	}
//		main.chart_init_02(); // 방한 외래관광객 3
//		main.chart_init_03(); // 국민 해외관광객 4
//    });       
    
    return chartReg[chartId];    
}

function barSeries_AI3(chartId, data, limit, titles, names, param)
{
	
	rmLoading(chartId);

    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
        noDataChartMsg(chartId);
        return;
    }

//    data = mergeRows(data, ['category']); // 카테고리로 값을 합침

    // 공통역역
// am4core.useTheme(am4themes_animated);
    
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    chartReg[chartId].paddingBottom = 0;
    chartReg[chartId].tooltip.label.wrap = false;
    chartReg[chartId].numberFormatter.numberFormat = '#,###';
// chartReg[chartId].svgContainer.autoResize = true;
// chartReg[chartId].svgContainer.measure();
    var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
    // ---------------------------------------------값별
	// 버튼------------------------------------------------------------
    
    
    // min max
    var maxValue = 0;
    var axsValue = 0;
    var stdValue = '1';
     
    // 테이터 그룹별 구성
    /*$.each(data, function (index, item)
    {
    	// 비율
    	if (Math.abs(item.value3) >= maxValue) {
    		maxValue = Math.abs(item.value3);
    	}     	

    	// 외 나머지
    		

    	
    });	    
    var length = Math.ceil(maxValue).toString().length;


    for (var i = 1; i < length; i++) { 
    	stdValue = stdValue +'0';
    }
    
    maxValue = Math.ceil(maxValue / parseInt(stdValue))*stdValue;     
    */
    
    for(let i=0; i<data.length; i++){
    	if(data[i].value1 > maxValue){
    		maxValue = data[i].value1
    	}
    	if(data[i].value2 > maxValue){
    		maxValue = data[i].value2
    	}
    }
    
    var valueSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        valueSet.add(item.valueGroup);
    });

    // 버튼컨테이너추가
    var valueBtnCont = addButtoncontainer(chartReg[chartId], "top");

    var buttons = new Array();
    
    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.fontSize = 12;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    //categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가


    // Y축에 값을 넣는다
    var valueAxis1 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis1.tooltip.disabled = true;
    valueAxis1.min = 0;
    valueAxis1.max = maxValue;
    if (!isNull(titles) && titles.length >= 1 && !isNull(titles[0])) {
        valueAxis1.title.text = titles[0];
    }
    
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
//    valueAxis1.strictMinMax = true;
 // 차트 축 단위 설정
    valueAxis1.numberFormatter = new am4core.NumberFormatter();
//    valueAxis1.numberFormatter.numberFormat = '#a';
//    valueAxis1.numberFormatter.bigNumberPrefixes = [
//		 {number:1e+4,  suffix:'만'}
//	];
    

// let names = ['현재기준','전년동기','증감률'];
// let color = ['#ff6867','#477cd1','#53b9a1'];
    
    var columnSeries1;
    
    // 첫번째 컬럼을 넣는다 
    if(param.yearOverGlobal == 'Y'){
    	
    }else{
    	columnSeries1 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
    	columnSeries1.columns.template.width = am4core.percent(80); // 두께
        columnSeries1.dataFields.valueY = "value1";
        columnSeries1.dataFields.categoryX = "category";
        columnSeries1.yAxis  =  valueAxis1;
        columnSeries1.fill   = '#4785d1';
        columnSeries1.stroke = '#4785d1';
        columnSeries1.name = names.shift();
    	columnSeries1.columns.template.hoverOnFocus = true;
    }
    
	// 두번째 컬럼을 넣는다 
	var columnSeries2 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries2.dataFields.valueY = "value2";
	columnSeries2.dataFields.categoryX = "category";
	columnSeries2.yAxis = valueAxis1;
	columnSeries2.name = names.shift();
	//columnSeries2.tooltipText = "{valueY.value}[/]";
	columnSeries2.fill = '#ec6504';
	columnSeries2.stroke = '#ec6504';    
//	columnSeries2.columns.template.tooltipText= " {valueY.value}";
	/*columnSeries2.columns.template.tooltipHTML = " <h3>합계</h3> </br>" +
	"<span>전년동기 : {value3}건</span> </br>" +
	"<span>조회기간 : {value4}건</span> </br>" +
	"<span>증감률 : {value5}% </span> </br></br>" +
	"<h3>{category} </h3> </br>" +
	"<span>전년동기  {value1}건: </span> </br>"  +
	"<span>조회기간 {value2}건:  </span> </br>" +
	"<span>증감률 : {value6}%</span>" ; */
	if(param.yearOverGlobal == 'Y'){
		columnSeries2.columns.template.tooltipHTML = " " +
		"<span>{category} 사업체 수 : {value2}</span> </br>"  +
		"<span>{category} 조회기간 평균 사업체 수 증감률 : {value6}% </span>" ; 
	}else{
		columnSeries2.columns.template.tooltipHTML = " " +
		"<span>{category} 사업체 수 : {value2}</span> </br>"  +
		"<span>{category} 전년 동기 사업체 수 : {value1} </span> </br>" +
		"<span>{category} 전년 동기 대비 사업체 수 증감률 : {value6}% </span>" ; 
		
	}
	
	columnSeries2.columns.template.hoverOnFocus = true;
    
	
    // Add Cursor
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    // Add legend
    if(param.yearOverGlobal != 'Y'){
    	chartReg[chartId].legend = new am4charts.Legend();
        chartReg[chartId].legend.position = "bottom";
        chartReg[chartId].legend.marginTop = 0;
        chartReg[chartId].legend.marginBottom = 0;
        chartReg[chartId].legend.fontSize = 12;
    }
    
    /*if (!isNull(legendAlign)) {
        chartReg[chartId].legend.contentAlign = legendAlign;
    }*/

    var chart_data = mergeRows(data, ['category']);

    if(typeof cbDataChanged != 'undefined' && cbDataChanged != null)
    {
        cbDataChanged(chart_data);
    }

    var datas = new Array(); // reference가 공유되기 때문에 복제를 해준다

    $.each(chart_data, function (index, item)
    {
        let ele = {};

        ele.category   = item.category;           //축
        ele.realName   = item.realName;
        ele.valueGroup   = item.realName;

        ele.value1      = item.value1;             // 값
        ele.value2      = item.value2;             // 값
        ele.value3      = item.value3;             // 값
        ele.value4      = item.value4;             // 값
        ele.value5      = item.value5;             // 값
        ele.value6      = item.value6;             // 값
        
        datas.push(ele);
    });
    chartReg[chartId].data = datas;

    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;
// rangeTemplate.tick.disabled = false;
// rangeTemplate.tick.location = 0;
// rangeTemplate.tick.strokeOpacity = 0.6;
// rangeTemplate.tick.length = 60;
// rangeTemplate.grid.strokeOpacity = 0.5;
// rangeTemplate.label.tooltip = new am4core.Tooltip();
// rangeTemplate.label.tooltip.dy = -10;
// rangeTemplate.label.cloneTooltip = false;

    let bfValueGroup = "";
    let sCategory = "";
    let eCategory = "";
    $.each(datas, function (index, e){
        if (bfValueGroup == "") {
            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        } else if (bfValueGroup != e.valueGroup) {
            var range = categoryAxis.axisRanges.create();
            range.category = sCategory;
            range.endCategory = eCategory;
            range.label.text = bfValueGroup;
            range.label.dy = 15;
            range.label.truncate = true;
// range.label.fontWeight = "bold";
            range.label.tooltipText = bfValueGroup;

            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        }
        eCategory = e.category;
    });

    if (bfValueGroup != "") {
        var range1 = categoryAxis.axisRanges.create();
        range1.category = sCategory;
        range1.endCategory = eCategory;
        range1.label.text = bfValueGroup;
        range1.label.dy = 15;
        range1.label.truncate = true;
// range1.label.fontWeight = "bold";
        range1.label.tooltipText = bfValueGroup;
    }

	   // X축 라벨 겹치지 않게 처리
    var label = valueAxis1.renderer.labels.template;
    label.wrap = true;
    categoryAxis.events.on("sizechanged", function(ev){ 
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -30;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });        

    chartReg[chartId].events.on("ready", function(ev){

    	indicator.hide(0);
    	// 페인팅이 끝나면 차트 블럭을 보여줌
    	var el = document.getElementById("chart-box-chart1");
    	if (el != null) {
    		el.style.display = "block";
    	}
    	var el = document.getElementById("chart-box-chart2");
    	if (el != null) {
    		el.style.display = "block";
    	}
    	if (typeof main !== 'undefined'){
        	main.chart_init_04(); // 관광수입, 관광지출, 관광수지 차트
        	main.chart_init_18(); // 업종별 소비금액 라인차트        		
    	} 

    });       
    // 파일다운로드
// fileDownLoad(chart);

//    chartReg[chartId].events.on("ready", function(ev){
//    	// 페인팅이 끝나면 차트 블럭을 보여줌
//    	var el = document.getElementById("chart-box-chart1");
//    	if (el != null) {
//    		el.style.display = "block";
//    	}
//    	var el = document.getElementById("chart-box-chart2");
//    	
//    	if (el != null) {
//    		el.style.display = "block";
//    	}
//		main.chart_init_02(); // 방한 외래관광객 3
//		main.chart_init_03(); // 국민 해외관광객 4
//    });       
    
    return chartReg[chartId];    
}

function areaAiSimilPieChart(chartId, list, titleName, doneChkMap){   
	rmLoading(chartId);
	
//	//데이터의 크기가 없으면 그리지 않는다
//	if(isNull(list) || list.length == 0)
//    {
//		noDataChartMsg(chartId);
//	    return;
//	}
	
	//am4core.createDeferred( function(){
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
	//	return chartReg[chartId];
	//}).then(function(chart){});
	//chartReg[chartId].dispatchImmediately('ready');
	
	
	//chartReg[chartId] = am4core.create(chartId, am4charts.PieChart);
	var chartData = mergeRows(filterPieData(list), ['category'], false);
	$.each(chartData, function(i, item){
		item.color = am4core.color(chartColors[i]);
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
	series.slices.template.tooltipHTML = "<span>{realName}<span> </br>" +
			"<span>{category} : {value1}% </span>";
	series.slices.template.hoverOnFocus = true;
	series.hiddenState.properties.opacity    = 1;
	series.hiddenState.properties.endAngle   = -90;
	series.hiddenState.properties.startAngle = -90;
	   
	/*
	chartReg[chartId].legend = new am4charts.Legend(); 
	chartReg[chartId].legend.maxHeight = 200; 
// 	chartReg[chartId].legend.scrollable = true;
	chartReg[chartId].legend.fontSize = 13;
	chartReg[chartId].legend.valueLabels.template.disabled = true;
//	chartReg[chartId].legend.position = "right";  
//	chartReg[chartId].legend.horizontalCenter = "middle";
//	chartReg[chartId].legend.verticalCenter   = "middle";
	*/
	/* let marker = chartReg[chartId].legend.markers.template
	marker.width = 15;
	marker.height = 15;*/
	
    chartReg[chartId].events.on("appeared", function(ev){
	    rmLoading(chartId);
    	if (typeof doneChkMap != 'undefined') {
        	doneChkMap.set(chartId, true );
        }
    });
    
    return chartReg[chartId];
}

function areaAiVendPieChart(chartId, list, legendAlign){   

	rmLoading(chartId);
	//데이터의 크기가 없으면 그리지 않는다
		if(isNull(list) || list.length == 0)
    {
		noDataChartMsg(chartId);
	    return;
	}
	    
	chartReg[chartId] = am4core.create(chartId, am4charts.PieChart);
	var chartData = mergeRows(filterPieData(list), ['realName'], false);
	$.each(chartData, function(i, item){
		item.color = am4core.color(chartColors[i]);
	});
	
	chartReg[chartId].data = chartData;
	chartReg[chartId].innerRadius = am4core.percent(40);
	
	var series = chartReg[chartId].series.push(new am4charts.PieSeries());
	series.scale = '0.8'
	series.dataFields.value    = "value1";
	series.dataFields.category = "realName";
	series.dataFields.realName = "category";
	
	series.slices.template.propertyFields.fill = "color";
	series.labels.template.disabled = true;
	series.ticks.template.disabled = true;
//	series.slices.template.tooltipText = '{category} : {value1}%({value2}%)';
	series.slices.template.tooltipHTML = "<span>{category} 관광사업체 수 : {value1}개 </span> </br>" +
			"<span>{realName} 관광사업체 수 : {value3}개<span> </br>" +
			"<span>{realName} 내 비율 : {value2}%";
	series.slices.template.hoverOnFocus = true;
	series.hiddenState.properties.opacity    = 1;
	series.hiddenState.properties.endAngle   = -90;
	series.hiddenState.properties.startAngle = -90;
	   
	chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "bottom";
    chartReg[chartId].legend.marginTop = 0;
    chartReg[chartId].legend.marginBottom = 30;
    chartReg[chartId].legend.fontSize = 12;
    chartReg[chartId].legend.itemContainers._template.clickable = false;
    chartReg[chartId].legend.itemContainers._template.focusable = false;
    
    if (!isNull(legendAlign)) {
        //chartReg[chartId].legend.contentAlign = legendAlign;
    }
    
	/* let marker = chartReg[chartId].legend.markers.template
	marker.width = 15;
	marker.height = 15;*/
	
    return chartReg[chartId];
}

function lineSeriesPivotRegion9_loc(chartId, data, axixTitle, titleName, pHeight, param) {
	
	rmLoading(chartId);
	//am4core.useTheme(am4themes_animated);

	if (typeof chartReg[chartId] !== 'undefined'){
		chartReg[chartId].dispose();
	}
    // min max
    var maxValue = 0;
    var axsValue = 0;
    var stdValue = '1';
    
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
    // 데이터의 크기가 없으면 그리지 않는다
    if (isNull(data) || data.length == 0) {
// noDataChartMsg(chartId);
        return;
    } 
    data = mergeRows(data, [ 'lineGroup', 'category', 'valueGroup' ]); // 카테고리로
																		// 값을 합침
    
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    if (pHeight != null) {
    	chartReg[chartId].height = am4core.percent(pHeight);	
    }
    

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
       // if (item.valueGroup == "외부방문자(b+c)" || item.valueGroup == "전체지출액(a+b+c)" || item.valueGroup == '전체') {
            list.push(item);
      //  }
    });
    var cData = mergeLineGroupData(list);
    // var cData = data;
    chartReg[chartId].data = cData;
 
    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 20;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.tooltip.disabled = true
//    categoryAxis.adapter.add("tooltipText", function(tooltipText, target) {
//        return categoryAxis.tooltipDataItem.dataContext.realName;
//    }) // 이벤트추가
    categoryAxis.fontSize = 12;

    var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis.tooltip.disabled = true;
    valueAxis.numberFormatter = new am4core.NumberFormatter();
/*	 valueAxis.numberFormatter.numberFormat = '#,##a';
	 valueAxis.numberFormatter.bigNumberPrefixes = [
		 {number:1e+3,  suffix:' k'}
//		,{number:1e+8,  suffix:' 억'}
//		,{number:1e+12, suffix:' 조'}
	];*/
	valueAxis.fontSize = 12;
    valueAxis.tooltip.disabled = true;
//    valueAxis.min = 0;
//    valueAxis.max = maxValue;    
//    if (!isNull(axixTitle)) {
//        valueAxis.title.text = axixTitle;
//        valueAxis.title.fontSize = 13;
//    }
    valueAxis.title.text = axixTitle;
    
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
// chartReg[chartId].cursor.maxTooltipDistance = -1;
    
    var lineSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function(index, item) { 
        lineSet.add(item.lineGroup);
    });
    
    
    let color1 = injeColor.slice();
    let color2 = injeColor.slice();
    let color3 = injeColor.slice();
    var iloop = 0;
    lineSet.forEach(function(index, item) {
    	iloop++;
        var series = chartReg[chartId].series.push(new am4charts.LineSeries());
        // series.dataFields.dateX = "date";
        series.dataFields.categoryX = "category";
        series.dataFields.valueY = "value" + item;
        series.dataFields.sppyAmt = "value2" + item;
        series.dataFields.sppyPer = "value3" + item;
        
        
        series.yAxis = valueAxis;
       
        if(param.yearOverGlobal != 'Y' ){
        	series.tooltipHTML = item+":<span> {valueY.value}천원 </span>" +
    		"<span>전년동기 : {sppyAmt}천원 </span>" +
    		"<span>증감률 : {sppyPer}% </span>" +
    		"" ;
        }else{
        	series.tooltipHTML = item+":<span> {valueY.value}천원 </span>" +
    		"" ;
        }
        	
       
        series.tooltip.label.fill = am4core.color("#000000");
        series.stroke = color2.shift();
        series.strokeWidth = 2;
        series.name = item;
        
        /*var bullet = series.bullets.push(new am4charts.CircleBullet());
        bullet.circle.radius = 2;
        bullet.circle.strokeWidth = 1;
        bullet.circle.fill = color1.shift();
        bullet.tooltipText = item+": {valueY.value}";
        bullet.hoverOnFocus = true;*/
        
        series.tooltip.getFillFromObject = false;
        series.tooltip.background.fill = color3.shift();
        
        var bullet = series.bullets.push(new am4charts.Bullet());
        bullet.tooltipText = item+": {valueY.value}";
        bullet.hoverOnFocus = true;
        
        var image = bullet.createChild(am4core.Image);
        image.href = "/images/portal/icon/bullet"+iloop+".svg"
        image.width = 20;
        image.height = 20;
        
        image.horizontalCenter = "middle";
        image.verticalCenter = "middle";
        image.filters.push(new am4core.DropShadowFilter());
    });

    
      // legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "bottom";
    chartReg[chartId].legend.marginBottom = 0; 
    chartReg[chartId].legend.fontSize = 14;
        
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
            row['value2' + item.lineGroup] = nvl(row['value2' + item.lineGroup]) * 1 + nvl(item.value2) * 1;
            row['value3' + item.lineGroup] = nvl(row['value3' + item.lineGroup]) * 1 + nvl(item.value3) * 1;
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
    
    
    chartReg[chartId].events.on("ready", function(ev){
    	valueAxis.start = 0;
    	valueAxis.end = 1;
    }); 	
    // 파일다운로드
    //fileDownLoad(chart);

    // 차트 공통
    // commonLoad(chart);

    return chartReg[chartId];
}
function lineBarSeries6(chartId, data, limit, titles, names, valueTitle, valueTitle2)
{
//	console.log('data', data);
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
        noDataChartMsg(chartId);
        return;
    }

    var pattern = new am4core.LinePattern();
    pattern.width = 5;
    pattern.height = 5;
    pattern.stroke = am4core.color("#43b8e4");
    pattern.strokeWidth = 2;
    pattern.rotation = 45;
    pattern.fill = am4core.color("#43b8e4");
    //data = mergeRows(data, ['category']); // 카테고리로 값을 합침

    // 공통역역
// am4core.useTheme(am4themes_animated);
    
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
    chartReg[chartId].paddingBottom = 50;
    chartReg[chartId].tooltip.label.wrap = false;
// chartReg[chartId]svgContainer.autoResize = true;
// chartReg[chartId].svgContainer.measure();
 
    // ---------------------------------------------값별
	// 버튼------------------------------------------------------------
    var valueSet = new Set();

    // min max
    var maxValue = 0;
    var axsValue = 0;
    var stdValue = 0;
    
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
    	if (item.value1 >= maxValue) {
    		maxValue = item.value1;
    	} 
    	if (item.value2 >= maxValue) {
    		maxValue = item.value2;
    	} 
    	
        valueSet.add(item.valueGroup);
    });
    
    // 최대값(y축 최대길이)
    axsValue = (parseInt(maxValue / stdValue)+1)*stdValue;
	
    // 버튼컨테이너추가
    var valueBtnCont = addButtoncontainer(chartReg[chartId], "top");

    var buttons = new Array();

    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.fontSize = 12;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가
    //categoryAxis.adapter.add("tooltipText", null) // 이벤트추가

    // Y축에 값을 넣는다
    var valueAxis1 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis1.tooltip.disabled = true;
    valueAxis1.min = 0;
    if (!isNull(titles) && titles.length >= 1 && !isNull(titles[0])) {
        //valueAxis1.title.text = titles[0];
    }
//    valueAxis1.strictMinMax = true;
//    valueAxis.min = -100;
    valueAxis1.max = axsValue;
    
    if(!isNull(valueTitle)){
    	valueAxis1.title.text =valueTitle
    }
    
    
 // 차트 축 단위 설정
//    valueAxis1.numberFormatter = new am4core.NumberFormatter();
//    valueAxis1.numberFormatter.numberFormat = '#a';
//    valueAxis1.numberFormatter.bigNumberPrefixes = [
//		 {number:1e+4,  suffix:'만'}
//	];
    var valueAxis2 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis2.tooltip.disabled = true;
    valueAxis2.renderer.opposite = true;
    valueAxis2.renderer.grid.template.disabled = true;
    if(limit){
    	valueAxis2.min = 0;
    	valueAxis2.max = 500;
    }
    if (!isNull(titles) && titles.length >= 2 && !isNull(titles[1])) {
        //valueAxis2.title.text = titles[1];
    }
    
    if(!isNull(valueTitle2)){
    	valueAxis2.title.text =valueTitle2
    }
// let names = ['현재기준','전년동기','증감률'];
// let color = ['#ff6867','#477cd1','#53b9a1'];
    // 첫번째 컬럼을 넣는다
    var ymDiv = ""
    if(data[0].category.length == 4){
    	ymDiv = '년'
    }	
    var columnSeries1 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
    columnSeries1.columns.template.width = am4core.percent(80); // 두께
    columnSeries1.dataFields.valueY = "value1";
    columnSeries1.dataFields.categoryX = "category";
    columnSeries1.yAxis  =  valueAxis1;
    columnSeries1.fill   = '#41b8e4';
    columnSeries1.stroke = '#41b8e4';
    //columnSeries1.tooltipText = "{valueY.value}[/]";
    columnSeries1.tooltipHTML = "{category}"+ ymDiv +" </br>" +
    		"<span>"+names[0] +" : {value1}건 </span> </br>" +
    		"<span>"+names[1] +": {value2}건 </span> </br>" +
    		"<span>"+names[2] +" : {value3}% </span> </br>" +
    		"<span>"+names[3] +" : {value4}%</span>" +
    		"";
    columnSeries1.name = names.shift();
    
    //columnSeries1.hoverOnFocus = true;
//    columnSeries1.fill = pattern;   
//    columnSeries1.columns.template.tooltipHTML = "{valueY.value}";

    //columnSeries1.columns.template.hoverOnFocus = true;
    
    	// 두번째 컬럼을 넣는다
   	var columnSeries2 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
   	columnSeries2.dataFields.valueY = "value2";
    columnSeries2.dataFields.categoryX = "category";
    columnSeries2.yAxis = valueAxis1;
    columnSeries2.name = names.shift();
    //columnSeries2.tooltipText = "{valueY.value}[/]";
    columnSeries2.fill = '#145d74';
    columnSeries2.stroke = '#145d74';
    //columnSeries2.columns.template.tooltipHTML = "{valueY.value}";
    //columnSeries2.columns.template.hoverOnFocus = true;
        
    

    // 세번째 컬럼을 넣는다
    var series3 = chartReg[chartId].series.push(new am4charts.LineSeries());
    // series3.dataFields.dateX = "date";
    series3.dataFields.valueY = "value3";
    series3.dataFields.categoryX = "category";
    series3.fill = '#ff8549';
    series3.stroke = '#ff8549';
    series3.name = names.shift();
    //series3.tooltipText = "{valueY.value}[/]";
    series3.strokeWidth = 2;
// series3.tensionX = 0.7; //성능(곡선)
    series3.yAxis = valueAxis2;

    var bullet3 = series3.bullets.push(new am4charts.CircleBullet());
    bullet3.circle.radius = 3;
    bullet3.circle.strokeWidth = 2;
    //bullet3.tooltipText = "{valueY.value}[/]";
    //bullet3.hoverOnFocus = true;
    
    var series4 = chartReg[chartId].series.push(new am4charts.LineSeries());
    // series3.dataFields.dateX = "date";
    series4.dataFields.valueY = "value4";
    series4.dataFields.categoryX = "category";
    series4.fill = '#f71579';
    series4.stroke = '#f71579';
    series4.name = names.shift();
    //series3.tooltipText = "{valueY.value}[/]";
    series4.strokeWidth = 2;
// series3.tensionX = 0.7; //성능(곡선)
    series4.yAxis = valueAxis2;

    var bullet4 = series4.bullets.push(new am4charts.CircleBullet());
    bullet4.circle.radius = 3;
    bullet4.circle.strokeWidth = 2;
    //bullet3.tooltipText = "{valueY.value}[/]";
    //bullet3.hoverOnFocus = true;
    
    // Add Cursor
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    // Add legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "bottom";
    chartReg[chartId].legend.marginTop = 10;
    chartReg[chartId].legend.marginBottom = -20;
    
    var chart_data = mergeRows(data, ['category']);

    if(typeof cbDataChanged != 'undefined' && cbDataChanged != null)
    {
        cbDataChanged(chart_data);
    }

    var datas = new Array(); // reference가 공유되기 때문에 복제를 해준다

    $.each(chart_data, function (index, item)
    {
        let ele = {};
        const yms = item.realName.split(' ');

        ele.category   = item.category;           // 축
        if (yms.length >= 2) {
            ele.realName   = yms[1];
            ele.valueGroup   = yms[0];
        } else {
            ele.realName   = item.realName;
            ele.valueGroup   = item.realName;
        }
        ele.realName   = item.realName;
        ele.valueGroup   = item.realName;
        ele.value1      = item.value1;             // 값
        ele.value2      = item.value2;             // 값
        ele.value3      = item.value3;             // 값
        ele.value4      = item.value4;             // 값
        
        datas.push(ele);
    });
    
    chartReg[chartId].data = datas;

    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;
// rangeTemplate.tick.disabled = false;
// rangeTemplate.tick.location = 0;
// rangeTemplate.tick.strokeOpacity = 0.6;
// rangeTemplate.tick.length = 60;
// rangeTemplate.grid.strokeOpacity = 0.5;
// rangeTemplate.label.tooltip = new am4core.Tooltip();
// rangeTemplate.label.tooltip.dy = -10;
// rangeTemplate.label.cloneTooltip = false;

    let bfValueGroup = "";
    let sCategory = "";
    let eCategory = "";
    $.each(datas, function (index, e){
        if (bfValueGroup == "") {
            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        } else if (bfValueGroup != e.valueGroup) {
            var range = categoryAxis.axisRanges.create();
            range.category = sCategory;
            range.endCategory = eCategory;
            range.label.text = bfValueGroup;
            range.label.dy = 15;
            range.label.truncate = true;
// range.label.fontWeight = "bold";
            range.label.tooltipText = bfValueGroup;

            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        }
        eCategory = e.category;
    });

    if (bfValueGroup != "") {
        var range1 = categoryAxis.axisRanges.create();
        range1.category = sCategory;
        range1.endCategory = eCategory;
        range1.label.text = bfValueGroup;
        range1.label.dy = 15;
        range1.label.truncate = true;
// range1.label.fontWeight = "bold";
        range1.label.tooltipText = bfValueGroup;
    }

	   // X축 라벨 겹치지 않게 처리
    var label = valueAxis2.renderer.labels.template;
    label.wrap = true;
    categoryAxis.events.on("sizechanged", function(ev){ 
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -30;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });            
    
    // 파일다운로드
// fileDownLoad(chart);
    chartReg[chartId].events.on("ready", function(ev){
    	indicator.hide(0);
    	if (chartId == "chart_03") {
    	   	// 페인팅이 끝나면 차트 블럭을 보여줌
        	var el = document.getElementById("chart-box-chart6");
        	if (el != null) {
        		el.style.display = "block";
        	}
        	var el = document.getElementById("chart-box-chart7");
        	if (el != null) {
        		el.style.display = "block";
        	}
//    		main.chart_init_08(main.param); // 체류형
//    		main.chart_init_12(main.param); // 체류형 확장  		
    	}
     }); 
    
    return chartReg[chartId];
}
function lineBarSeries5(chartId, data, limit, titles, names, param, type)
{
//	console.log('data', data);
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
        noDataChartMsg(chartId);
        return;
    }

    var pattern = new am4core.LinePattern();
    pattern.width = 5;
    pattern.height = 5;
    pattern.stroke = am4core.color("#43b8e4");
    pattern.strokeWidth = 2;
    pattern.rotation = 45;
    pattern.fill = am4core.color("#43b8e4");
    //data = mergeRows(data, ['category']); // 카테고리로 값을 합침

    // 공통역역
// am4core.useTheme(am4themes_animated);
    
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
    chartReg[chartId].paddingBottom = 50;
    chartReg[chartId].tooltip.label.wrap = false;
// chartReg[chartId]svgContainer.autoResize = true;
// chartReg[chartId].svgContainer.measure();
 
    // ---------------------------------------------값별
	// 버튼------------------------------------------------------------
    var valueSet = new Set();

 // min max
    var maxValue = 0;
    var axsValue = 0;
    var stdValue = '1';
    
    var maxValue2 = 0;
    var axsValue2 = 0;
    var stdValue2 = '1';    
    
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
    	// 비율
    	if (Math.abs(item.value3) >= maxValue) {
    		maxValue = Math.abs(item.value3);
    	}     	

    	// 외 나머지
    	if (Math.abs(item.value1) >= maxValue) {
    		maxValue2 = Math.abs(item.value1);
    	}     	
    	
    	if (Math.abs(item.value2) >= maxValue) {
    		maxValue2 = Math.abs(item.value2);
    	}       	

    	
    });	    
    var length = Math.ceil(maxValue).toString().length;
    var length2 = Math.ceil(maxValue2).toString().length;

    for (var i = 1; i < length; i++) { 
    	stdValue = stdValue +'0';
    }

    for (var i = 1; i < length2; i++) { 
    	stdValue2 = stdValue2 +'0';
    }
    
    maxValue = Math.ceil(maxValue / parseInt(stdValue))*stdValue;     
    maxValue2 = Math.ceil(maxValue2 / parseInt(stdValue2))*stdValue2;
	
    // 버튼컨테이너추가
    var valueBtnCont = addButtoncontainer(chartReg[chartId], "top");

    var buttons = new Array();

    var maxValue1 = 0;
    
    for(let i=0; i<data.length; i++){
    	if(data[i].value1 > maxValue1){
    		maxValue1 = data[i].value1
    	}
    	if(data[i].value2 > maxValue1){
    		maxValue1 = data[i].value2
    	}
    }

    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.fontSize = 12;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가
//    categoryAxis.adapter.add("tooltipText", null) // 이벤트추가

    // Y축에 값을 넣는다
    var valueAxis1 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis1.tooltip.disabled = true;
    valueAxis1.min = 0;
    valueAxis1.fontSize = 13;
    valueAxis1.max = maxValue1;
    if (!isNull(titles) && titles.length >= 1 && !isNull(titles[0])) {
        valueAxis1.title.text = titles[0];
    }
//    valueAxis1.strictMinMax = true;
//    valueAxis.min = -100;
    //valueAxis1.max = axsValue;
//    valueAxis1.max = maxValue2+maxValue2*30/100;
//    valueAxis1.max = 7650
    
    if( type ){
		var columnSeries1 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
        columnSeries1.columns.template.width = am4core.percent(80); // 두께
        columnSeries1.dataFields.valueY = "value1";
        columnSeries1.dataFields.categoryX = "category";
        columnSeries1.yAxis  =  valueAxis1;
        columnSeries1.fill = '#145d74';
	    columnSeries1.stroke = '#145d74';
        columnSeries1.name = names.shift();
        columnSeries1.tooltipText = "{realName}\n조회기간: {value1}건";
        //columnSeries1.fill = pattern;
	} else {
    
	 // 차트 축 단위 설정
	//    valueAxis1.numberFormatter = new am4core.NumberFormatter();
	//    valueAxis1.numberFormatter.numberFormat = '#a';
	//    valueAxis1.numberFormatter.bigNumberPrefixes = [
	//		 {number:1e+4,  suffix:'만'}
	//	];
	    if(param.yearOverGlobal != 'Y'){
	    	var valueAxis2 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
	        valueAxis2.tooltip.disabled = true;
	        valueAxis2.fontSize =13;
	        valueAxis2.renderer.opposite = true;
	        valueAxis2.renderer.grid.template.disabled = true;
	        /*if(limit){
	        	valueAxis2.min = 0;
	        	valueAxis2.max = 500;
	        }*/
	        if (!isNull(titles) && titles.length >= 2 && !isNull(titles[1])) {
	            valueAxis2.title.text = titles[1];
	        }
	        valueAxis2.min = -maxValue;
	        valueAxis2.max = maxValue;
	    }
	    
	// let names = ['현재기준','전년동기','증감률'];
	// let color = ['#ff6867','#477cd1','#53b9a1'];
	    // 첫번째 컬럼을 넣는다
    
	    if(param.yearOverGlobal != "Y"){
	        var columnSeries1 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	        columnSeries1.columns.template.width = am4core.percent(80); // 두께
	        columnSeries1.dataFields.valueY = "value2";
	        columnSeries1.dataFields.categoryX = "category";
	        columnSeries1.yAxis  =  valueAxis1;
	        columnSeries1.fill   = '#43b8e4';
	        columnSeries1.stroke = '#43b8e4';
	        columnSeries1.name = names.shift();
	        //columnSeries1.tooltipText = "{valueY.value}[/]";
	        columnSeries1.fill = pattern;   
	    }
	    
	    if(!limit){
	    	// 두번째 컬럼을 넣는다
	    	var columnSeries2 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	    	columnSeries2.dataFields.valueY = "value1";
	    	columnSeries2.dataFields.categoryX = "category";
	    	columnSeries2.yAxis = valueAxis1;
	    	
	    	//columnSeries2.tooltipText = "{valueY.value}[/]";
	    	columnSeries2.fill = '#145d74';
	    	columnSeries2.stroke = '#145d74';
	    	//columnSeries2.columns.template.tooltipHTML = "{valueY.value}";
	    	//columnSeries2.columns.template.hoverOnFocus = true;
	    	if(param.yearOverGlobal != 'Y'){
	    		columnSeries2.tooltipText = "{realName}\n조회기간: {value1}건\n 전년동기 : {value2}건\n전년 대비 증감률 : {value3} %";
	    		columnSeries2.name = names.shift();
	    	}else{
	    		columnSeries2.tooltipText = "{realName}\n조회기간: {value1}건";
	    	}
	    	
	    }
	    
	
	    // 세번째 컬럼을 넣는다
	    if(param.yearOverGlobal != "Y"){
	    	var series3 = chartReg[chartId].series.push(new am4charts.LineSeries());
	        // series3.dataFields.dateX = "date";
	        series3.dataFields.valueY = "value3";
	        series3.dataFields.categoryX = "category";
	        series3.fill = '#ff8549';
	        series3.stroke = '#ff8549';
	        series3.name = names.shift();
	        //series3.tooltipText = "{valueY.value}[/]";
	        series3.strokeWidth = 2;
	    // series3.tensionX = 0.7; //성능(곡선)
	        series3.yAxis = valueAxis2;
	
	        var bullet3 = series3.bullets.push(new am4charts.CircleBullet());
	        bullet3.circle.radius = 3;
	        bullet3.circle.strokeWidth = 2;
	        //bullet3.tooltipText = "{valueY.value}[/]";
	        //bullet3.hoverOnFocus = true;
	    }
    
    }
    
    // Add Cursor
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;  
    
    // Add legend
    if(param.yearOverGlobal != 'Y'){
        chartReg[chartId].legend = new am4charts.Legend();
        chartReg[chartId].legend.position = "bottom";
        chartReg[chartId].legend.marginTop = 20; 
        chartReg[chartId].legend.fontSize = 14;
    }
    /*if (!isNull(legendAlign)) {
        chartReg[chartId].legend.contentAlign = legendAlign;
    }*/

    var chart_data = mergeRows(data, ['category']);

    if(typeof cbDataChanged != 'undefined' && cbDataChanged != null)
    {
        cbDataChanged(chart_data);
    }

    var datas = new Array(); // reference가 공유되기 때문에 복제를 해준다

    $.each(chart_data, function (index, item)
    {
        let ele = {};
        const yms = item.realName.split(' ');

        ele.category   = item.category;           // 축
        if (yms.length >= 2) {
            ele.realName   = yms[1];
            ele.valueGroup   = yms[0];
        } else {
            ele.realName   = item.realName;
            ele.valueGroup   = item.realName;
        }
        ele.realName   = item.realName;
        ele.valueGroup   = item.realName;
        ele.value1      = item.value1;             // 값
        ele.value2      = item.value2;             // 값
        ele.value3      = item.value3;             // 값
        datas.push(ele);
    });
    chartReg[chartId].data = datas;

    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;
// rangeTemplate.tick.disabled = false;
// rangeTemplate.tick.location = 0;
// rangeTemplate.tick.strokeOpacity = 0.6;
// rangeTemplate.tick.length = 60;
// rangeTemplate.grid.strokeOpacity = 0.5;
// rangeTemplate.label.tooltip = new am4core.Tooltip();
// rangeTemplate.label.tooltip.dy = -10;
// rangeTemplate.label.cloneTooltip = false;

    let bfValueGroup = "";
    let sCategory = "";
    let eCategory = "";
    $.each(datas, function (index, e){
        if (bfValueGroup == "") {
            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        } else if (bfValueGroup != e.valueGroup) {
            var range = categoryAxis.axisRanges.create();
            range.category = sCategory;
            range.endCategory = eCategory;
            range.label.text = bfValueGroup;
            range.label.dy = 15; 
            range.label.fontSize = 12; 
            range.label.truncate = true;
// range.label.fontWeight = "bold";
            range.label.tooltipText = bfValueGroup;

            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        }
        eCategory = e.category;
    });

    if (bfValueGroup != "") {
        var range1 = categoryAxis.axisRanges.create();
        range1.category = sCategory;
        range1.endCategory = eCategory;
        range1.label.text = bfValueGroup;
        range1.label.dy = 15;
        range1.label.fontSize=12;
        range1.label.truncate = true; 
// range1.label.fontWeight = "bold";
        range1.label.tooltipText = bfValueGroup;
    }

	   // X축 라벨 겹치지 않게 처리
    if(param.yearOverGlobal != 'Y'){
    	if(valueAxis2){
    		var label = valueAxis2.renderer.labels.template;
        	label.wrap = true;
        }
        categoryAxis.events.on("sizechanged", function(ev){ 
        	var axis = ev.target;
        	// 사이즈봐서 각도 처리
        	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
        	if (cellWidth < axis.renderer.labels.template.maxWidth){
        		axis.renderer.labels.template.rotation = -30;
        		axis.renderer.labels.horizontalCenter = "right";
        		axis.renderer.labels.verticalCenter = "middle";
        	}
        	else {
        		axis.renderer.labels.template.rotation = 0;
        		axis.renderer.labels.horizontalCenter = "middle";
        		axis.renderer.labels.verticalCenter = "top";    		
        	}
        	// 강제로 각도 처리
        	axis.renderer.labels.template.rotation = -30;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
        });  
    }
              
    
    // 파일다운로드
// fileDownLoad(chart);
    chartReg[chartId].events.on("ready", function(ev){
    	indicator.hide(0);
    	if (chartId == "chart_03") {
    	   	// 페인팅이 끝나면 차트 블럭을 보여줌
        	var el = document.getElementById("chart-box-chart6");
        	if (el != null) {
        		el.style.display = "block";
        	}
        	var el = document.getElementById("chart-box-chart7");
        	if (el != null) {
        		el.style.display = "block";
        	}
//    		main.chart_init_08(main.param); // 체류형
//    		main.chart_init_12(main.param); // 체류형 확장  		
    	}
     }); 
    
    return chartReg[chartId];
}


function areaAiPieChart(chartId, list, titleName){   
	rmLoading(chartId);
		//데이터의 크기가 없으면 그리지 않는다
	    if(isNull(list) || list.length == 0)
	    {
			noDataChartMsg(chartId);
	        return;
	    }
	    
		var container     = am4core.create(chartId, am4core.Container);
	    container.width   = am4core.percent(100);
	    container.height  = am4core.percent(100);
	    /*container.tooltip = new am4core.Tooltip();
	    container.tooltip.background.fill     = am4core.color("#000000");
	    container.tooltip.background.stroke   = am4core.color("#3e99ec"); 
	    container.tooltip.fontSize            = "0.9em";*/
	    container.tooltip.getFillFromObject   = false;
	    container.tooltip.getStrokeFromObject = false;
	    container.layout = "horizontal";
	    
	    //chartReg[chartId] = am4core.create(chartId, am4charts.PieChart);
	    chartReg[chartId] = container.createChild(am4charts.PieChart);
	 	chartReg[chartId].innerRadius = am4core.percent(40);
	    var chartData = mergeRows(filterPieData(list), ['category'], false);
		$.each(chartData, function(i, item){
	    	item.color = am4core.color(chartColors[i]);
	    });


		if(!isNull(titleName)){
			var title = chartReg[chartId].titles.create();
			title.text = "[bold font-size: 16]" + titleName;
			title.textAlign = "middle";
			
		}
		
		
	    chartReg[chartId].data = chartData;
	    var series = chartReg[chartId].series.push(new am4charts.PieSeries());
	    chartReg[chartId].pie1 = series;
	    series.dataFields.value    = "value1";
//	    series.dataFields.category = "category";
	    series.slices.template.propertyFields.fill = "color";
	    series.labels.template.disabled = true;
	    series.ticks.template.disabled = true;
	    series.slices.template.tooltipHTML = '{category} ({value1}%)';
	    series.slices.template.hoverOnFocus = true;
	    series.hiddenState.properties.opacity    = 1;
	    series.hiddenState.properties.endAngle   = -90;
	    series.hiddenState.properties.startAngle = -90;
	    
	    /*차트 클릭 이벤트*/
	    /*
	    if(titleName == '외부방문자'){
	    	series.slices.template.events.on("hit", function(ev){
	    		
		    	let eventSeries = ev.target.dataItem.component;
		    	let targetValue = ev.target._dataItem._dataContext.category
   	          	
   	          	var params = {  
		    		qid : "LN_03_01_047",	
   	  				SGG_CD  : $('#sggCd').val(),   
   	  	            BASE_YM1 : $('#srchBgngYear').val(),
   	  	            BASE_YM2 : $('#srchEndYear').val(),
   	  	            MCLS_NM : targetValue,
   	  				srchAreaDate : "1" 
   	  			}
   	          	
		    	$.ajax({
					url: "/visualize/getTempleteData.do",
					type: "POST",
					data: params,
					success: function(data) {
						
						if (params.tpopular == null){
							rmLoading('tpopular');
						}else {
						   rmLoading(params.tpopular)	
						}
						
						$("#popular").empty(); 
						if(data.list.length == 0)$("#popular").append("<tr><td colspan='5'>출력할 데이터가 없습니다.</td></tr>");  
						var ITS_BRO_ID = "";
			   			$.each(data.list, function (index, item) {   
			   				if(index == 0) ITS_BRO_ID = item.ITS_BRO_ID;
			   				$("#popular").append("<tr><td>"+(index+1)+"</td><td class=\"ellipsis keyword\" title=\""+item.ITS_BRO_NM+"\">"+item.ITS_BRO_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.ADDR_ROAD_NM+"\">"+item.ADDR_ROAD_NM+"</td><td class=\"ellipsis keyword\" title=\""+item.ADDR_ROAD_NM+"\">"+item.KTO_CATE_SCLS_NM+"</td></tr>");
			      		}); 
					},
					error: function(status, e) {
						console.log(JSON.stringify(status)); 
						console.log(JSON.stringify(e)); 
					}
				});
   	          	
		    })
	    }
	    */
	    chartReg[chartId].legend = new am4charts.Legend(); 
	    chartReg[chartId].legend.maxHeight = 200; 
// 	    chartReg[chartId].legend.scrollable = true;
	    chartReg[chartId].legend.fontSize = 10;
	    chartReg[chartId].legend.valueLabels.template.disabled = true;
	    chartReg[chartId].legend.itemContainers._template.clickable = false;
	    chartReg[chartId].legend.itemContainers._template.focusable = false;
	    chartReg[chartId].legend.position = "bottom";  
//	    chartReg[chartId].legend.horizontalCenter = "middle";
//	    chartReg[chartId].legend.verticalCenter   = "middle";
	    
	    let marker = chartReg[chartId].legend.markers.template
	    marker.width = 15;
	    marker.height = 15;
	    chartReg[chartId].legend.disabled = true;
	    /*
	    chartReg[chartId].legend = new am4charts.Legend(); 
	    chartReg[chartId].legend.maxHeight = 200; 
// 	    chartReg[chartId].legend.scrollable = true;
	    chartReg[chartId].legend.fontSize = 13;
	    chartReg[chartId].legend.valueLabels.template.disabled = true;
//	    chartReg[chartId].legend.position = "right";  
//	    chartReg[chartId].legend.horizontalCenter = "middle";
//	    chartReg[chartId].legend.verticalCenter   = "middle";
	    */
	   /* let marker = chartReg[chartId].legend.markers.template
	    marker.width = 15;
	    marker.height = 15;*/
	    
/*	    chartReg[chartId].legend = new am4charts.Legend();
	    chartReg[chartId].legend.position = "bottom";
	    chartReg[chartId].legend.marginTop = 0;
	    chartReg[chartId].legend.marginBottom = 10;
	    chartReg[chartId].legend.fontSize = 5;
*/	

	/* 외지인 파이 챠트 추가 */ 
	let pie2 = container.createChild(am4charts.PieChart);
	pie2.innerRadius = am4core.percent(40);

	pie2.data = chartData;
		
	var title2 = pie2.titles.create();
	title2.text = "[bold font-size: 16]외지인";
	title2.textAlign = "middle";
	
	var series2 = pie2.series.push(new am4charts.PieSeries());
	chartReg[chartId].pie2 = series2;
	series2.dataFields.value    = "value2";
    series2.slices.template.propertyFields.fill = "color";
    series2.labels.template.disabled = true;
    series2.ticks.template.disabled = true;
    series2.slices.template.tooltipHTML = '{category} ({value2}%)';
    series2.slices.template.hoverOnFocus = true;
    series2.hiddenState.properties.opacity    = 1;
    series2.hiddenState.properties.endAngle   = -90;
    series2.hiddenState.properties.startAngle = -90;
	
			
    let html=""
    chartReg[chartId].events.on("ready", function(ev){
		
		chartReg[chartId].customeLegend = document.getElementById(chartId+'_legend');
		
		chartReg[chartId].customeLegend.innerHTML = "";	
		series.dataItems.each( function(row, i){
			//console.log( row , i)
			let color = row.dataContext.color;
			html = '<div class="custome-legend-item" id="'+chartId+'_legnend-item-'+i+'" ' 
				+ ' onclick="toggleSlice(\''+chartId+'\', ' +i+');" '
				+ ' onmouseover="hoverSilce(\''+chartId+'\', ' +i+');" '
				+ ' onmouseout="blurSlice(\''+chartId+'\', ' +i+');" ' 
				+ ' style="color :' + color +   '\" >'
				+'<div class="custome-legend-marker" style="background: ' + color + ' \" ></div>'
				+'<div class="custome-legend-value" >'+ row.dataContext.category +'</div>'
 				
				+"</div>"
			//console.log( html );
			chartReg[chartId].customeLegend.innerHTML += html
			
		})
	})
    
     //pie2.legend = legend;
     // chartReg[chartId].legend.disabled = true;
    
    return chartReg[chartId];
}

// CUSTOME LEGEND 관련 이벤트 
function toggleSlice(chartId, item){
	
	var series = chartReg[chartId].pie1;
	var slice = series.dataItems.getIndex(item);
	slice.isHover = true;
	if(slice.visible){
		slice.hide();
		$('#'+chartId+'_legnend-item-'+item).addClass('disabled2')
	}else{
		slice.show();
		$('#'+chartId+'_legnend-item-'+item).removeClass('disabled2')
	}
	
	var series2 = chartReg[chartId].pie2;
	var slice2 = series2.dataItems.getIndex(item);
	slice2.isHover = true;
	if(slice2.visible){
		slice2.hide();
		
	}else{
		slice2.show();
	}
	
}
function hoverSilce(chartId, item){
	var series = chartReg[chartId].pie1;
	var slice = series.slices.getIndex(item);
	slice.isHover = true;
	
	var series2 = chartReg[chartId].pie2;
	var slice2 = series2.slices.getIndex(item);
	slice2.isHover = true;
}
function blurSlice(chartId, item){
	var series = chartReg[chartId].pie1;
	var slice = series.slices.getIndex(item);
	slice.isHover = false;
	
	var series2 = chartReg[chartId].pie2;
	var slice2 = series2.slices.getIndex(item);
	slice2.isHover = false;
}


//관광산업 및 기업동향
function tursmInstCorpKoreaMapChartAll(chartId, list, srchParam)
{
	
	rmLoading(chartId);
	am4core.options.onlyShowOnViewport = false;
	var tourIdCnt = 0;
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(list) || list.length == 0)
    {
        // 컨테이너 내부에 차트생성 
        var chart = am4core.create(chartId, am4maps.MapChart); 
        //chart.height = am4core.percent(80);
        chart.valign = "middle";
        //chart.width  = am4core.percent(80);
        chart.align  = "middle"; 
		chart.geodataSource.url = "/js/visualize/amChart/geodata/korea/00000.geojson";
        //chart.geodata    = am4geodata_southKoreaLow; // 한국지도
        chart.projection = new am4maps.projections.Miller(); // 투사도

        // Create map polygon series
        var polygonSeries  = chart.series.push(new am4maps.MapPolygonSeries());
        // 위치를 20px만큼 위로 올림
        polygonSeries.dy   = -20;
        polygonSeries.dx   = -20;

        // Make map load polygon data (state shapes and names) from GeoJSON
        polygonSeries.useGeodata = true;
        polygonSeries.calculateVisualCenter = true;
    	
        return chart;
    }

    // 컨테이너 생성 
    var container     = am4core.create(chartId, am4core.Container);
    container.width   = am4core.percent(90);
    container.height  = am4core.percent(90);

    // 컨테이너 내부에 차트생성 
    if (chartReg[chartId] != null)
    {
    	//chartReg[chartId].dispose();
    }
    chartReg[chartId] = container.createChild(am4maps.MapChart);
    //var chart = am4core.create(chartId, am4maps.MapChart); 
    chartReg[chartId].svgContainer.autoResize = false;
    chartReg[chartId].height = am4core.percent(80);
    chartReg[chartId].valign = "middle";
    chartReg[chartId].width  = am4core.percent(80);
    chartReg[chartId].align  = "middle";
	//console.log("srchParam.SIDO_CD:"+srchParam.SIDO_CD);
    //chartReg[chartId].geodata    = am4geodata_southKoreaLow; // 한국지도
	var geoUrl = "/js/visualize/amChart/geodata/korea/00000.geojson";
	if (srchParam.SIDO_CD != "" && !(srchParam.SIDO_CD === undefined)) {
		geoUrl = "/js/visualize/amChart/geodata/korea/"+srchParam.SIDO_CD + "000.geojson";
	}
	
	//console.log("geoUrl:"+geoUrl);
    chartReg[chartId].geodataSource.url = geoUrl;
    chartReg[chartId].geodataSource.load();
    chartReg[chartId].projection = new am4maps.projections.Miller(); // 투사도
	

    // Create map polygon series
    var polygonSeries  = chartReg[chartId].series.push(new am4maps.MapPolygonSeries());
    // 위치를 20px만큼 위로 올림
    polygonSeries.dy   = 0;
    polygonSeries.dx   = -60;
    // Make map load polygon data (state shapes and names) from GeoJSON
    polygonSeries.useGeodata = true;
    
    // Configure series tooltip
    var polygonTemplate = polygonSeries.mapPolygons.template;
    polygonTemplate.nonScalingStroke = true;
    polygonTemplate.strokeWidth = 0.5;
    polygonTemplate.tooltipHTML = "<h3>{label} ({baseYear}년 기준) </h3>" +
    		"<span>관광 사업체 수 : {oprCorpoNum}개 </span> </br>" +
    		"<span>관광사업체 종사자 수 : {labrrNum}명</span> </br>" +
    		"<span>관광사업체 합계 매출액 : {salesAmt}천원</span> </br>" +
    		"<span>관광사업체 휴폐업율 : {clsCorpoNum}% </span> </br>" +
    		"";
    polygonTemplate.horizontalCenter = "middle";  
    polygonTemplate.verticalCenter = "middle";
    polygonTemplate.fill = "#239f0f"; //일반지역 
    polygonTemplate.propertyFields.fill = "fill"; // 
    polygonTemplate.hoverOnFocus = true;
    // polygonTemplate.tooltipPosition = 'fixed';
    
    // Create hover state and set alternative fill color
    var hs = polygonTemplate.states.create("hover");

    hs.propertyFields.fill = "hoverColor";// 오버시 색상
    hs.properties.scale = 1;// 오버시 확대

    chartReg[chartId].seriesContainer.draggable = false;
    chartReg[chartId].seriesContainer.resizeable = false;
    chartReg[chartId].chartContainer.wheelable = false;
    
    chartReg[chartId].seriesContainer.events.disableType("doublehit");
    chartReg[chartId].chartContainer.background.events.disableType("doublehit");
    var data = list;
    
    // Data 입히기
    polygonSeries.data = data;    
	var chartCityData = data;   
    var popupDia;
    var curSggCd = "";
    polygonSeries.mapPolygons.template.events.on("hit", function (event)
    {
    	if (typeof event.target.dataItem.dataContext.label !== 'undefined')
    	{
	    	var popupLabel     = event.target.dataItem.dataContext.label;
	    	var popupBaseYear  = event.target.dataItem.dataContext.baseYear;
	    	var popupSidoCd    = event.target.dataItem.dataContext.sidoCd;
	    	var popupSidoNm    = event.target.dataItem.dataContext.sidoNm;
	    	var popupSggCd     = event.target.dataItem.dataContext.sggCd;
	    	var popupSggNm     = event.target.dataItem.dataContext.sidoNm + " " + event.target.dataItem.dataContext.sggNm;
	    	var popupAdtPoplNum    = event.target.dataItem.dataContext.adtPoplNum;
	    	var popupSalesAmt      = event.target.dataItem.dataContext.salesAmt;
	    	var popupOnpByTotlCnsmAmt  = event.target.dataItem.dataContext.onpByTotlCnsmAmt;
	    	var popupOnpByRegnInCnsmAmt  = event.target.dataItem.dataContext.onpByRegnInCnsmAmt;
	    	var popupLodgPsonNum  = event.target.dataItem.dataContext.lodgPsonNum;
	    	var popupThdyPsonNum  = event.target.dataItem.dataContext.thdyPsonNum;
	    	var popupTursmRpmScleLodgPsonNum  = event.target.dataItem.dataContext.tursmRpmScleLodgPsonNum;
	    	var popupTursmRpmScleThdyPsonNum  = event.target.dataItem.dataContext.tursmRpmScleThdyPsonNum;
	    	var popupOnpByRegnInCnsmAmt  = event.target.dataItem.dataContext.onpByRegnInCnsmAmt;
	    	
   			
	    	
    	}
        
    });
    polygonSeries.mapPolygons.template.events.on("doublehit", function (event)
    {
    	if (typeof event.target.dataItem.dataContext.label !== 'undefined')
    	{
    		var popupSggCd     = event.target.dataItem.dataContext.sggCd;
    		//$('#SGG_CD').val(popupSggCd)
    		//funSrch()
	    	//var popupBaseYear  = event.target.dataItem.dataContext.baseYear;
	    	//var popupSggCd     = event.target.dataItem.dataContext.sggCd;
    	    //goUrl('/datalab/portal/loc/getPoplDcrsFormView.do?sggCd='+popupSggCd+'&baseYear='+popupBaseYear,'10106010000002022082909',3);
    	}
    });
    
    /*polygonSeries.popups.template.events.on("closed", function(event)
    {
    	let popup = event.target;
   		if (curSggCd == popup.sggCd ) {
    		curSggCd = "";
   		}
    });
    
    polygonSeries.mapPolygons.template.events.on("out", function(event)
    {
    	$.each(chartReg[chartId].popups.values, function(index, item) {
        	let popup = item;
    		console.log("index:"+index)
    		if (curSggCd != popup.sggCd) {
            	popup.close();
    		}
		});    	
    });*/    
    /*polygonSeries.mapPolygons.template.events.on("hit", function (event)
    {
    	if (curSggCd != "") {
    		return;
    	}
    	if (typeof event.target.dataItem.dataContext.label !== 'undefined')
    	{
    		curSggCd = event.target.dataItem.dataContext.sggCd;
    	}
    });*/
    
	chartReg[chartId].chartContainer.wheelable = false;
    return chartReg[chartId];
}
function barSeries_Inst(chartId, data, limit, valueTitle, names, toolTipValue)
{
	
	rmLoading(chartId);

    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
        noDataChartMsg(chartId);
        return;
    }

//    data = mergeRows(data, ['category']); // 카테고리로 값을 합침

    // 공통역역
// am4core.useTheme(am4themes_animated);
    
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    chartReg[chartId].paddingBottom = 0;
    chartReg[chartId].tooltip.label.wrap = false;
    chartReg[chartId].numberFormatter.numberFormat = '#,###';
// chartReg[chartId].svgContainer.autoResize = true;
// chartReg[chartId].svgContainer.measure();
    var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
    // ---------------------------------------------값별
	// 버튼------------------------------------------------------------
    
    
    // min max
    var minValue = 0;
    var maxValue = 0;
    var axsValue = 0;
    var stdValue = '1';
     
    for(let i=0; i<data.length; i++){
    	if(data[i].value1 > maxValue){
    		maxValue = data[i].value1
    	}
    	if(data[i].value2 > maxValue){
    		maxValue = data[i].value2
    	}
    }
    
    var valueSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        valueSet.add(item.valueGroup);
    });

    // 버튼컨테이너추가
    var valueBtnCont = addButtoncontainer(chartReg[chartId], "top");

    var buttons = new Array();
    
    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.fontSize = 12;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가


    // Y축에 값을 넣는다
    var valueAxis1 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis1.tooltip.disabled = true;
    valueAxis1.min = 0;
    valueAxis1.max = maxValue;
    /*if (!isNull(titles) && titles.length >= 1 && !isNull(titles[0])) {
        valueAxis1.title.text = titles[0];
    }*/
    valueAxis1.title.text = valueTitle
    
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
    //valueAxis1.strictMinMax = true;
 // 차트 축 단위 설정
    valueAxis1.numberFormatter = new am4core.NumberFormatter();
//    valueAxis1.numberFormatter.numberFormat = '#a';
//    valueAxis1.numberFormatter.bigNumberPrefixes = [
//		 {number:1e+4,  suffix:'만'}
//	];
    

// let names = ['현재기준','전년동기','증감률'];
// let color = ['#ff6867','#477cd1','#53b9a1'];
    
    // 첫번째 컬럼을 넣는다 
    var columnSeries1 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
    columnSeries1.columns.template.width = am4core.percent(80); // 두께
    columnSeries1.dataFields.valueY = "value1";
    columnSeries1.dataFields.categoryX = "category";
    columnSeries1.yAxis  =  valueAxis1;
    columnSeries1.fill   = '#43b8e4';
    columnSeries1.stroke = '#43b8e4';
    columnSeries1.name = names.shift();
    //columnSeries1.tooltipText = "{valueY.value}[/]";
//    columnSeries1.columns.template.tooltipText= " {valueY.value}"; 
    columnSeries1.columns.template.tooltipHTML = "<span>" + toolTipValue[0] + " : {value1}" + toolTipValue[2] + "  </span> </br>" +
    		"<span>" + toolTipValue[1] + " : {value2}" + toolTipValue[2] + "</span>" ; 
    
	columnSeries1.columns.template.hoverOnFocus = true;
    
	// 두번째 컬럼을 넣는다 
	var columnSeries2 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries2.dataFields.valueY = "value2";
	columnSeries2.dataFields.categoryX = "category";
	columnSeries2.yAxis = valueAxis1;
	columnSeries2.name = names.shift();
	//columnSeries2.tooltipText = "{valueY.value}[/]";
	columnSeries2.fill = '#ff8549';
	columnSeries2.stroke = '#ff8549';    
//	columnSeries2.columns.template.tooltipText= " {valueY.value}";
	/*columnSeries2.columns.template.tooltipHTML = " <h3>합계</h3> </br>" +
	"<span>전년동기 : {value3}건</span> </br>" +
	"<span>조회기간 : {value4}건</span> </br>" +
	"<span>증감률 : {value5}% </span> </br></br>" +
	"<h3>{category} </h3> </br>" +
	"<span>전년동기  {value1}건: </span> </br>"  +
	"<span>조회기간 {value2}건:  </span> </br>" +
	"<span>증감률 : {value6}%</span>" ; */
	columnSeries2.columns.template.hoverOnFocus = true;
    
	
    // Add Cursor
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    // Add legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "bottom";
    chartReg[chartId].legend.marginTop = 0;
    chartReg[chartId].legend.marginBottom = 0;
    chartReg[chartId].legend.fontSize = 12;

    var chart_data = mergeRows(data, ['category']);

    if(typeof cbDataChanged != 'undefined' && cbDataChanged != null)
    {
        cbDataChanged(chart_data);
    }

    var datas = new Array(); // reference가 공유되기 때문에 복제를 해준다

    $.each(chart_data, function (index, item)
    {
        let ele = {};

        ele.category   = item.category;           //축
        ele.realName   = item.realName;
        ele.valueGroup   = item.realName;

        ele.value1      = item.value1;             // 값
        ele.value2      = item.value2;             // 값
        
        datas.push(ele);
    });
    chartReg[chartId].data = datas;

    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;
// rangeTemplate.tick.disabled = false;
// rangeTemplate.tick.location = 0;
// rangeTemplate.tick.strokeOpacity = 0.6;
// rangeTemplate.tick.length = 60;
// rangeTemplate.grid.strokeOpacity = 0.5;
// rangeTemplate.label.tooltip = new am4core.Tooltip();
// rangeTemplate.label.tooltip.dy = -10;
// rangeTemplate.label.cloneTooltip = false;

    let bfValueGroup = "";
    let sCategory = "";
    let eCategory = "";
    $.each(datas, function (index, e){
        if (bfValueGroup == "") {
            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        } else if (bfValueGroup != e.valueGroup) {
            var range = categoryAxis.axisRanges.create();
            range.category = sCategory;
            range.endCategory = eCategory;
            range.label.text = bfValueGroup;
            range.label.dy = 15;
            range.label.truncate = true;
// range.label.fontWeight = "bold";
            range.label.tooltipText = bfValueGroup;

            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        }
        eCategory = e.category;
    });

    if (bfValueGroup != "") {
        var range1 = categoryAxis.axisRanges.create();
        range1.category = sCategory;
        range1.endCategory = eCategory;
        range1.label.text = bfValueGroup;
        range1.label.dy = 15;
        range1.label.truncate = true;
// range1.label.fontWeight = "bold";
        range1.label.tooltipText = bfValueGroup;
    }

	   // X축 라벨 겹치지 않게 처리
    var label = valueAxis1.renderer.labels.template;
    label.wrap = true;
    categoryAxis.events.on("sizechanged", function(ev){ 
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -30;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });        

    chartReg[chartId].events.on("ready", function(ev){

    	indicator.hide(0);
    	// 페인팅이 끝나면 차트 블럭을 보여줌
    	var el = document.getElementById("chart-box-chart1");
    	if (el != null) {
    		el.style.display = "block";
    	}
    	var el = document.getElementById("chart-box-chart2");
    	if (el != null) {
    		el.style.display = "block";
    	}
    	if (typeof main !== 'undefined'){
        	main.chart_init_04(); // 관광수입, 관광지출, 관광수지 차트
        	main.chart_init_18(); // 업종별 소비금액 라인차트        		
    	} 

    });       
    // 파일다운로드
// fileDownLoad(chart);

//    chartReg[chartId].events.on("ready", function(ev){
//    	// 페인팅이 끝나면 차트 블럭을 보여줌
//    	var el = document.getElementById("chart-box-chart1");
//    	if (el != null) {
//    		el.style.display = "block";
//    	}
//    	var el = document.getElementById("chart-box-chart2");
//    	
//    	if (el != null) {
//    		el.style.display = "block";
//    	}
//		main.chart_init_02(); // 방한 외래관광객 3
//		main.chart_init_03(); // 국민 해외관광객 4
//    });       
    
    return chartReg[chartId];    
}
function barSeries_Inst2(chartId, chartInfoId, data, limit, titles, names, legendAlign)
{
	rmLoading(chartId);
	$("#"+ chartInfoId).css('display', 'none');
	$("#"+ chartInfoId).html("");
	
    // 데이터의 크기가 없으면 그리지 않는다
//    if(isNull(data) || data.length == 0)
//    {
//        noDataChartMsg(chartId);
//        return;
//    }

//    data = mergeRows(data, ['category']); // 카테고리로 값을 합침

    // 공통역역
// am4core.useTheme(am4themes_animated);
    
	//am4core.createDeferred( function(){
		var el = document.getElementById(chartId);
		if (el != null) {
			el.style.display = "block";
			el.classList.add("loading");
		}
	    // 데이터의 크기가 없으면 그리지 않는다
	    if(isNull(data) || data.length == 0)
	    {
	    	rmLoading(chartId);
	        noDataChartMsg(chartId);
	        return;
	    }
		
		maybeDisposeChart(chartId);
		chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	//	return chartReg[chartId];
	//}).then(function(chart){});
	//chartReg[chartId].dispatchImmediately('ready');
    
	//chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    chartReg[chartId].paddingBottom = 0;
    chartReg[chartId].tooltip.label.wrap = false;
    chartReg[chartId].numberFormatter.numberFormat = '#,###';
    
// chartReg[chartId].svgContainer.autoResize = true;
// chartReg[chartId].svgContainer.measure();
    var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
    // ---------------------------------------------값별
	// 버튼------------------------------------------------------------
    
    
    // min max
    /*var maxValue = 0;
    var axsValue = 0;
    var stdValue = '1';
     
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
    	// 비율
    	if (Math.abs(item.value3) >= maxValue) {
    		maxValue = Math.abs(item.value3);
    	}     	

    	// 외 나머지
    		

    	
    });	    
    var length = Math.ceil(maxValue).toString().length;


    for (var i = 1; i < length; i++) { 
    	stdValue = stdValue +'0';
    }
    
    maxValue = Math.ceil(maxValue / parseInt(stdValue))*stdValue;     */
    
    /* max */

    var max1 = [];
    var max2 = [];
    var maxValue = 0;
    
    for(let i=0; i<data.length; i++){
    	if(i==0){
    		max1[1] = data[i].value1;
    		max1[2] = data[i].value2;
    		max1[3] = data[i].value3;
    		max1[4] = data[i].value4;
    		max1[5] = data[i].value5;
    		max1[6] = data[i].value6;
    		max1[7] = data[i].value7;
    		max1[8] = data[i].value8;
    		max1[9] = data[i].value9;
    		max1[10] = data[i].value10;
    		max1[11] = data[i].value11;
    		max1[12] = data[i].value12;
    		max1[13] = data[i].value13;
    		max1[14] = data[i].value14;
    		max1[15] = data[i].value15;
    		max1[16] = data[i].value16;
    		max1[17] = data[i].value17;
    		max1[18] = data[i].value18;
    		max1[19] = data[i].value19;
    		max1[20] = data[i].value20;
    		max1[21] = data[i].value21;
    	}else{
    		max2[1] = data[i].value1;
    		max2[2] = data[i].value2;
    		max2[3] = data[i].value3;
    		max2[4] = data[i].value4;
    		max2[5] = data[i].value5;
    		max2[6] = data[i].value6;
    		max2[7] = data[i].value7;
    		max2[8] = data[i].value8;
    		max2[9] = data[i].value9;
    		max2[10] = data[i].value10;
    		max2[11] = data[i].value11;
    		max2[12] = data[i].value12;
    		max2[13] = data[i].value13;
    		max2[14] = data[i].value14;
    		max2[15] = data[i].value15;
    		max2[16] = data[i].value16;
    		max2[17] = data[i].value17;
    		max2[18] = data[i].value18;
    		max2[19] = data[i].value19;
    		max2[20] = data[i].value20;
    		max2[21] = data[i].value21;
    	}
    }
    
    for(let i=0; i<max1.length; i++){
    	if(max1[i]> maxValue){
    		maxValue = max1[i]
    	}
    }
    
    for(let i=0; i<max2.length; i++){
    	if(max2[i]> maxValue){
    		maxValue = max2[i]
    	}
    }
    
    
    var valueSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        valueSet.add(item.valueGroup);
    });

    // 버튼컨테이너추가
    var valueBtnCont = addButtoncontainer(chartReg[chartId], "top");

    var buttons = new Array();
    
    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.fontSize = 12;
    categoryAxis.dataFields.category = "category";
    //categoryAxis.renderer.minGridDistance = 30;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가


    // Y축에 값을 넣는다
    var valueAxis1 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis1.tooltip.disabled = true;
    valueAxis1.min = 0;
    //valueAxis1.max = 0;
    if (!isNull(titles) && titles.length >= 1 && !isNull(titles[0])) {
        valueAxis1.title.text = titles[0];
    }
    valueAxis1.title.text = '사업체 수(개)'
    valueAxis1.max = maxValue
    
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
    //valueAxis1.strictMinMax = true;
 // 차트 축 단위 설정
    valueAxis1.numberFormatter = new am4core.NumberFormatter();
//    valueAxis1.numberFormatter.numberFormat = '#a';
//    valueAxis1.numberFormatter.bigNumberPrefixes = [
//		 {number:1e+4,  suffix:'만'}
//	];
    
    

// let names = ['현재기준','전년동기','증감률'];
// let color = ['#ff6867','#477cd1','#53b9a1'];
    
    // 첫번째 컬럼을 넣는다 
    var columnSeries1 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
    
    columnSeries1.columns.template.tooltipHTML = "<h3>{category}</h3>" +
	    "<table style='border-spacing: 5px; border-collapse : seperate'>" +
		"<tr><td><span>"+legendAlign[0]+" : {value1}개 </span></td>  <td><span style='margin-left: 50px'> "+legendAlign[1] +" : {value2}개</span></td></tr>" +
		"<tr><td><span>"+legendAlign[2]+" : {value3}개 </span></td>  <td><span style='margin-left: 50px'> "+legendAlign[3] +" : {value4}개</span></td></tr>" +
		"<tr><td><span>"+legendAlign[4]+" : {value5}개</span> </td>  <td><span style='margin-left: 50px'> "+legendAlign[5] +" : {value6}개</span></td></tr>" +
		"<tr><td><span>"+legendAlign[6]+" : {value7}개 </span></td>  <td><span style='margin-left: 50px'> "+legendAlign[7] +" : {value8}개</span></td></tr>" +
		"<tr><td><span>"+legendAlign[8]+" : {value9}개 </span></td>  <td><span style='margin-left: 50px'> "+legendAlign[9] +" : {value10}개</td></tr>" +
		"<tr><td><span>"+legendAlign[10]+" : {value11}개 </span></td>  <td><span style='margin-left: 50px'> "+legendAlign[11] +" : {value12}개</span></td></tr>" +
		"<tr><td><span>"+legendAlign[12]+" : {value13}개 </span></td>  <td><span style='margin-left: 50px'> "+legendAlign[13] +" : {value14}개</span></td></tr>" +
		"<tr><td><span>"+legendAlign[14]+" : {value15}개 </span></td>  <td><span style='margin-left: 50px'> "+legendAlign[15] +" : {value16}개</span></td></tr>" +
		"<tr><td><span>"+legendAlign[16]+" : {value17}개 </span></td>  <td><span style='margin-left: 50px'> "+legendAlign[17] +" : {value18}개</span></td></tr>" +
		"<tr><td><span>"+legendAlign[18]+" : {value19}개 </span></td>  <td><span style='margin-left: 50px'> "+legendAlign[19] +" : {value20}개</span></td></tr>" +
		"<tr><td><span>"+legendAlign[20]+" : {value21}개 </span></td></tr>" +
		"</table>"; 

    columnSeries1.columns.template.tooltipFormat = 
    	//"<button type='button' class='info-btn' style='' >i</button>" +
    	"<h3>{category}</h3>" +
    	"<table style='border-spacing: 5px; border-collapse : seperate'>" +
	    	"<tr>" +
	    		"<td><span>"+legendAlign[0]+" : {value1}개 </span></td>" +
	    		"<td><span style='margin-left: 50px'> "+legendAlign[1] +" : {value2}개</span></td>" +
	    	"</tr>" +
	    	"<tr>" +
	    		"<td><span>"+legendAlign[2]+" : {value3}개 </span></td>" +
	    		"<td><span style='margin-left: 50px'> "+legendAlign[3] +" : {value4}개</span></td>" +
	    	"</tr>" +
	    	"<tr>" +
	    		"<td><span>"+legendAlign[4]+" : {value5}개</span> </td>" +
	    		"<td><span style='margin-left: 50px'> "+legendAlign[5] +" : {value6}개</span></td>" +
	    	"</tr>" +
	    	"<tr>" +
	    		"<td><span>"+legendAlign[6]+" : {value7}개 </span></td>" +
	    		"<td><span style='margin-left: 50px'> "+legendAlign[7] +" : {value8}개</span></td>" +
	    	"</tr>" +
	    	"<tr>" +
	    		"<td><span>"+legendAlign[8]+" : {value9}개 </span></td>" +
	    		"<td><span style='margin-left: 50px'> "+legendAlign[9] +" : {value10}개</td>" +
	    	"</tr>" +
	    	"<tr>" +
	    		"<td><span>"+legendAlign[10]+" : {value11}개 </span></td>" +
	    		"<td><span style='margin-left: 50px'> "+legendAlign[11] +" : {value12}개</span></td>" +
	    	"</tr>" +
	    	"<tr>" +
	    		"<td><span>"+legendAlign[12]+" : {value13}개 </span></td>" +
	    		"<td><span style='margin-left: 50px'> "+legendAlign[13] +" : {value14}개</span></td>" +
	    	"</tr>" +
	    	"<tr>" +
	    		"<td><span>"+legendAlign[14]+" : {value15}개 </span></td>" +
	    		"<td><span style='margin-left: 50px'> "+legendAlign[15] +" : {value16}개</span></td>" +
	    	"</tr>" +
	    	"<tr>" +
	    		"<td><span>"+legendAlign[16]+" : {value17}개 </span></td>" +
	    		"<td><span style='margin-left: 50px'> "+legendAlign[17] +" : {value18}개</span></td>" +
	    	"</tr>" +
	    	"<tr>" +
	    		"<td><span>"+legendAlign[18]+" : {value19}개 </span></td>" +
	    		"<td><span style='margin-left: 50px'> "+legendAlign[19] +" : {value20}개</span></td>" +
	    	"</tr>" +
	    	"<tr>" +
	    		"<td><span>"+legendAlign[20]+" : {value21}개 </span></td>" +
	    	"</tr>" +
    	"</table>"; 
    
    columnSeries1.columns.template.width = am4core.percent(80); // 두께
	columnSeries1.dataFields.valueY = "value1";
    columnSeries1.dataFields.categoryX = "category";
    columnSeries1.yAxis  =  valueAxis1;
    columnSeries1.fill   = '#ffa16f';
    columnSeries1.stroke = '#ffa16f';
    columnSeries1.name = names.shift();
    columnSeries1.pField = "value1";
/*    columnSeries1.columns.template.tooltipHTML = "<span>개인 사업자 수 : {value1}개  </span> </br>" +
    		"<span>법인 사업자 수 : {value2}개</span>" ; 
*/    
	columnSeries1.columns.template.hoverOnFocus = true;
	columnSeries1.tooltipContainer.visible = false ;
//	columnSeries1.tooltip.adapter.add("dy", function (dy, ev) {
//    	return ev.pixelY-450; 
//    });
	
	// 두번째 컬럼을 넣는다 
	var columnSeries2 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries2.dataFields.valueY = "value2";
	columnSeries2.dataFields.categoryX = "category";
	columnSeries2.yAxis = valueAxis1;
	columnSeries2.name = names.shift();
	columnSeries2.fill = '#ffd482';
	columnSeries2.stroke = '#ffd482';    
	columnSeries2.columns.template.hoverOnFocus = true;
	columnSeries2.pField = "value2";
    
	var columnSeries3 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries3.dataFields.valueY = "value3";
	columnSeries3.dataFields.categoryX = "category";
	columnSeries3.yAxis = valueAxis1;
	columnSeries3.name = names.shift();
	columnSeries3.fill = '#41c1de';
	columnSeries3.stroke = '#41c1de';    
	columnSeries3.columns.template.hoverOnFocus = true;
	columnSeries3.pField = "value3";
	
	var columnSeries4 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries4.dataFields.valueY = "value4";
	columnSeries4.dataFields.categoryX = "category";
	columnSeries4.yAxis = valueAxis1;
	columnSeries4.name = names.shift();
	columnSeries4.fill = '#d3eaa2';
	columnSeries4.stroke = '#d3eaa2';    
	columnSeries4.columns.template.hoverOnFocus = true;
	columnSeries4.pField = "value4";
	
	var columnSeries5 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries5.dataFields.valueY = "value5";
	columnSeries5.dataFields.categoryX = "category";
	columnSeries5.yAxis = valueAxis1;
	columnSeries5.name = names.shift();
	columnSeries5.fill = '#dbc4ff';
	columnSeries5.stroke = '#dbc4ff';    
	columnSeries5.columns.template.hoverOnFocus = true;
	columnSeries5.pField = "value5";
	
	var columnSeries6 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries6.dataFields.valueY = "value6";
	columnSeries6.dataFields.categoryX = "category";
	columnSeries6.yAxis = valueAxis1;
	columnSeries6.name = names.shift();
	columnSeries6.fill = '#00d9c6';
	columnSeries6.stroke = '#00d9c6';    
	columnSeries6.columns.template.hoverOnFocus = true;
	columnSeries6.pField = "value6";
	
	var columnSeries7 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries7.dataFields.valueY = "value7";
	columnSeries7.dataFields.categoryX = "category";
	columnSeries7.yAxis = valueAxis1;
	columnSeries7.name = names.shift();
	columnSeries7.fill = '#ddfa49';
	columnSeries7.stroke = '#ddfa49';    
	columnSeries7.columns.template.hoverOnFocus = true;
	columnSeries7.pField = "value7";
	
	var columnSeries8 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries8.dataFields.valueY = "value8";
	columnSeries8.dataFields.categoryX = "category";
	columnSeries8.yAxis = valueAxis1;
	columnSeries8.name = names.shift();
	columnSeries8.fill = '#abe0ee';
	columnSeries8.stroke = '#abe0ee';    
	columnSeries8.columns.template.hoverOnFocus = true;
	columnSeries8.pField = "value8";
	
	var columnSeries9 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries9.dataFields.valueY = "value9";
	columnSeries9.dataFields.categoryX = "category";
	columnSeries9.yAxis = valueAxis1;
	columnSeries9.name = names.shift();
	columnSeries9.fill = '#fff252';
	columnSeries9.stroke = '#fff252';    
	columnSeries9.columns.template.hoverOnFocus = true;
	columnSeries9.pField = "value9";
	
	var columnSeries10 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries10.dataFields.valueY = "value10";
	columnSeries10.dataFields.categoryX = "category";
	columnSeries10.yAxis = valueAxis1;
	columnSeries10.name = names.shift();
	columnSeries10.fill = '#e79cff';
	columnSeries10.stroke = '#e79cff';    
	columnSeries10.columns.template.hoverOnFocus = true;
	columnSeries10.pField = "value10";
	
	var columnSeries11 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries11.dataFields.valueY = "value11";
	columnSeries11.dataFields.categoryX = "category";
	columnSeries11.yAxis = valueAxis1;
	columnSeries11.name = names.shift();
	columnSeries11.fill = '#ffa513';
	columnSeries11.stroke = '#ffa513';    
	columnSeries11.columns.template.hoverOnFocus = true;
	columnSeries11.pField = "value11";
	
	var columnSeries12 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries12.dataFields.valueY = "value12";
	columnSeries12.dataFields.categoryX = "category";
	columnSeries12.yAxis = valueAxis1;
	columnSeries12.name = names.shift();
	columnSeries12.fill = '#ffccbc';
	columnSeries12.stroke = '#ffccbc';    
	columnSeries12.columns.template.hoverOnFocus = true;
	columnSeries12.pField = "value12";
	
	var columnSeries13 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries13.dataFields.valueY = "value13";
	columnSeries13.dataFields.categoryX = "category";
	columnSeries13.yAxis = valueAxis1;
	columnSeries13.name = names.shift();
	columnSeries13.fill = '#ffb3ff';
	columnSeries13.stroke = '#ffb3ff';    
	columnSeries13.columns.template.hoverOnFocus = true;
	columnSeries13.pField = "value13";
	
	var columnSeries14 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries14.dataFields.valueY = "value14";
	columnSeries14.dataFields.categoryX = "category";
	columnSeries14.yAxis = valueAxis1;
	columnSeries14.name = names.shift();
	columnSeries14.fill = '#00ffdb';
	columnSeries14.stroke = '#00ffdb';    
	columnSeries14.columns.template.hoverOnFocus = true;
	columnSeries14.pField = "value14";
	
	var columnSeries15 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries15.dataFields.valueY = "value15";
	columnSeries15.dataFields.categoryX = "category";
	columnSeries15.yAxis = valueAxis1;
	columnSeries15.name = names.shift();
	columnSeries15.fill = '#ff8585';
	columnSeries15.stroke = '#ff8585';    
	columnSeries15.columns.template.hoverOnFocus = true;
	columnSeries15.pField = "value15";
	
	var columnSeries16 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries16.dataFields.valueY = "value16";
	columnSeries16.dataFields.categoryX = "category";
	columnSeries16.yAxis = valueAxis1;
	columnSeries16.name = names.shift();
	columnSeries16.fill = '#47b5d1';
	columnSeries16.stroke = '#47b5d1';    
	columnSeries16.columns.template.hoverOnFocus = true;
	columnSeries16.pField = "value16";
	
	var columnSeries17 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries17.dataFields.valueY = "value17";
	columnSeries17.dataFields.categoryX = "category";
	columnSeries17.yAxis = valueAxis1;
	columnSeries17.name = names.shift();
	columnSeries17.fill = '#ffc480';
	columnSeries17.stroke = '#ffc480';    
	columnSeries17.columns.template.hoverOnFocus = true;
	columnSeries17.pField = "value17";
	
	var columnSeries18 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries18.dataFields.valueY = "value18";
	columnSeries18.dataFields.categoryX = "category";
	columnSeries18.yAxis = valueAxis1;
	columnSeries18.name = names.shift();
	columnSeries18.fill = '#ffec91';
	columnSeries18.stroke = '#ffec91';    
	columnSeries18.columns.template.hoverOnFocus = true;
	columnSeries18.pField = "value18";
	
	var columnSeries19 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries19.dataFields.valueY = "value19";
	columnSeries19.dataFields.categoryX = "category";
	columnSeries19.yAxis = valueAxis1;
	columnSeries19.name = names.shift();
	columnSeries19.fill = '#47b5d1';
	columnSeries19.stroke = '#47b5d1';    
	columnSeries19.columns.template.hoverOnFocus = true;
	columnSeries19.pField = "value19";
	
	var columnSeries20 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries20.dataFields.valueY = "value20";
	columnSeries20.dataFields.categoryX = "category";
	columnSeries20.yAxis = valueAxis1;
	columnSeries20.name = names.shift();
	columnSeries20.fill = '#4f97e7';
	columnSeries20.stroke = '#4f97e7';    
	columnSeries20.columns.template.hoverOnFocus = true;
	columnSeries20.pField = "value20";
	
	var columnSeries21 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	columnSeries21.dataFields.valueY = "value21";
	columnSeries21.dataFields.categoryX = "category";
	columnSeries21.yAxis = valueAxis1;
	columnSeries21.name = names.shift();
	columnSeries21.fill = '#9afdbe';
	columnSeries21.stroke = '#9afdbe';    
	columnSeries21.columns.template.hoverOnFocus = true;
	columnSeries21.pField = "value21";
	
	chartReg[chartId].series.each(function(series){
		//series.legendSettings.valueText = "[bold]{valueY.close}[/bold]";
		//series.legendSettings.itemValueText = "[bold]{valueY}[/bold]";
	});
	
    // Add Cursor
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    // Add legend
    /*chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "right";
    chartReg[chartId].legend.scrollable = true
    chartReg[chartId].legend.marginTop = 0;
    chartReg[chartId].legend.marginBottom = 0;
    chartReg[chartId].legend.fontSize = 12;*/
    
    // Custom Legend ToolTip
    chartReg[chartId].cursor.events.on('hidden', function(ev){
    	//console.log('hiden');
    	$("#"+ chartInfoId).css('display', 'none');
    });
    chartReg[chartId].cursor.events.on('cursorpositionchanged', function(ev){ 
    	
    	if( typeof chartReg[chartId].series !== 'undefined' ){
    	
	    	var html = "";
	    	chartReg[chartId].series.each(function(series){
	    		
		    	var dataItem = categoryAxis.getSeriesDataItem( series, categoryAxis.toAxisPosition( chartReg[chartId].cursor.xPosition), true);
		    	var fieldNm = series.pField;
		    	
		    	if( typeof dataItem != "undefined" ){
			    	if( typeof series.columns.template.tooltipFormat != 'undefined' ){
			    		html = series.columns.template.tooltipFormat;
			    		//console.log('barSeries_Inst2 (htmlFormat) >> ', html );
			    		
			    		html = html.replace( "{category}", dataItem['categoryX'] );
			    		html = html.replace( "{"+fieldNm+"}", chartReg[chartId].numberFormatter.format( dataItem['valueY'] ) );
			    		//html = html.replace( "{color"+inx+"}", series.fill );
			    	} else {
			    		html = html.replace( "{"+fieldNm+"}", chartReg[chartId].numberFormatter.format( dataItem['valueY'] ) );
			    		//html = html.replace( "{color"+inx+"}", series.fill );
			    	}

		    	}
		    	//console.log( fieldNm, html, dataItem['valueY'], dataItem['categoryX'], series.name );
		    	//console.log( dataItem );
	
	    	});
	    	//console.log( "barSeries_Inst2 (replace All htmll) >> ", html );
	
	    	$("#"+ chartInfoId).css('display', 'block');
	    	$("#"+ chartInfoId).html(html);
	    	
    	}
    });
    // Custom Legend ToolTip ( End )
    
    var legendContainer = am4core.create("legendDiv_05", am4core.Container);
    
	legendContainer.width = am4core.percent(100);
	legendContainer.height = am4core.percent(100);
	
	chartReg[chartId].legend = new am4charts.Legend();
	chartReg[chartId].legend.fontSize = 10
	chartReg[chartId].legend.parent = legendContainer;
	chartReg[chartId].legend.markers.template.scale = 1;
	chartReg[chartId].legend.labels.template.wrap = true;
	
//    chartReg[chartId].legend.events.on("maxsizechanged", resizeLegend);
//	function resizeLegend(ev){
//		document.getElementById("legendDiv_05").style.height= chartReg[chartId].legend.contentHeight+"px"; 
//	}
    
    if (!isNull(legendAlign)) {
        chartReg[chartId].legend.contentAlign = legendAlign;
    }

    var chart_data = mergeRows(data, ['category']);

    if(typeof cbDataChanged != 'undefined' && cbDataChanged != null)
    {
        cbDataChanged(chart_data);
    }

    var datas = new Array(); // reference가 공유되기 때문에 복제를 해준다

    $.each(chart_data, function (index, item)
    {
        let ele = {};

        ele.category   = item.category;           //축
        ele.realName   = item.realName;
        ele.valueGroup   = item.realName;

        ele.value1      = item.value1;
        ele.value2      = item.value2;
        ele.value3      = item.value3;
        ele.value4      = item.value4;
        ele.value5      = item.value5;
        ele.value6      = item.value6;
        ele.value7      = item.value7;
        ele.value8      = item.value8;
        ele.value9      = item.value9;
        ele.value10      = item.value10;
        ele.value11      = item.value11;
        ele.value12      = item.value12;
        ele.value13      = item.value13;
        ele.value14      = item.value14;
        ele.value15     = item.value15;
        ele.value16     = item.value16;
        ele.value17     = item.value17;
        ele.value18     = item.value18;
        ele.value19      = item.value19;
        ele.value20      = item.value20;
        ele.value21      = item.value21;
        
        datas.push(ele);
    });
    
    
    chartReg[chartId].data = datas;

    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;
// rangeTemplate.tick.disabled = false;
// rangeTemplate.tick.location = 0;
// rangeTemplate.tick.strokeOpacity = 0.6;
// rangeTemplate.tick.length = 60;
// rangeTemplate.grid.strokeOpacity = 0.5;
// rangeTemplate.label.tooltip = new am4core.Tooltip();
// rangeTemplate.label.tooltip.dy = -10;
// rangeTemplate.label.cloneTooltip = false;

    let bfValueGroup = "";
    let sCategory = "";
    let eCategory = "";
    $.each(datas, function (index, e){
        if (bfValueGroup == "") {
            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        } else if (bfValueGroup != e.valueGroup) {
            var range = categoryAxis.axisRanges.create();
            range.category = sCategory;
            range.endCategory = eCategory;
            range.label.text = bfValueGroup;
            range.label.dy = 15;
            range.label.truncate = true;
// range.label.fontWeight = "bold";
            range.label.tooltipText = bfValueGroup;

            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        }
        eCategory = e.category;
    });

    if (bfValueGroup != "") {
        var range1 = categoryAxis.axisRanges.create();
        range1.category = sCategory;
        range1.endCategory = eCategory;
        range1.label.text = bfValueGroup;
        range1.label.dy = 15;
        range1.label.truncate = true;
// range1.label.fontWeight = "bold";
        range1.label.tooltipText = bfValueGroup;
    }

	   // X축 라벨 겹치지 않게 처리
    var label = valueAxis1.renderer.labels.template;
    label.wrap = true;
    categoryAxis.events.on("sizechanged", function(ev){ 
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -30;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });        

    chartReg[chartId].events.on("ready", function(ev){

    	indicator.hide(0);
    	// 페인팅이 끝나면 차트 블럭을 보여줌
    	var el = document.getElementById("chart-box-chart1");
    	if (el != null) {
    		el.style.display = "block";
    	}
    	var el = document.getElementById("chart-box-chart2");
    	if (el != null) {
    		el.style.display = "block";
    	}
    	if (typeof main !== 'undefined'){
        	main.chart_init_04(); // 관광수입, 관광지출, 관광수지 차트
        	main.chart_init_18(); // 업종별 소비금액 라인차트        		
    	} 

    });       
    // 파일다운로드
// fileDownLoad(chart);

//    chartReg[chartId].events.on("ready", function(ev){
//    	// 페인팅이 끝나면 차트 블럭을 보여줌
//    	var el = document.getElementById("chart-box-chart1");
//    	if (el != null) {
//    		el.style.display = "block";
//    	}
//    	var el = document.getElementById("chart-box-chart2");
//    	
//    	if (el != null) {
//    		el.style.display = "block";
//    	}
//		main.chart_init_02(); // 방한 외래관광객 3
//		main.chart_init_03(); // 국민 해외관광객 4
//    });       
    
    chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
	});
    
    return chartReg[chartId];    
}
function area_treemap_chart_5(chartId, data, unit, homeTxt)
{
	rmLoading(chartId);
    // create chart
	chartReg[chartId] = am4core.create(chartId, am4charts.TreeMap);
    chartReg[chartId].preloader.disabled = true;
    var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
    
    // only one level visible initially
    chartReg[chartId].maxLevels = 1;
    // define data fields
    chartReg[chartId].dataFields.value = 'count';
    chartReg[chartId].dataFields.name = "name";
    chartReg[chartId].dataFields.children = "children";
    chartReg[chartId].homeText = homeTxt;
    
    chartReg[chartId].dataFields.color = "color";
    chartReg[chartId].colors.step = 2;

    // enable navigation
    chartReg[chartId].navigationBar = new am4charts.NavigationBar();
    chartReg[chartId].numberFormatter.numberFormat = '#,###';

    // level 0 series template
    var level0SeriesTemplate = chartReg[chartId].seriesTemplates.create("0");
    level0SeriesTemplate.strokeWidth = 3;
    level0SeriesTemplate.columns.template.column.cornerRadius(10,10,10,10);
    level0SeriesTemplate.columns.template.autoWrap = true;
    level0SeriesTemplate.columns.template.tooltipHTML = '{name} : {count}개' + unit;
    level0SeriesTemplate.columns.template.hoverOnFocus = true;
    
    /*var bullet = series.bullets.push(new am4charts.CircleBullet());
    bullet.fill = am4core.color("#43b8e4");
    bullet.propertyFields.fill = "color";
    bullet.stroke = am4core.color("#838383");
    bullet.hiddenState.properties.opacity = 0;
    bullet.tooltipText = "{name}\n평균 체류시간: {time} 분\n평균 숙박일수: {lodg} 일";
    bullet.hoverOnFocus = true;
    bullet.fill = pattern;       
    series.heatRules.push({ target: bullet.circle, min: 6, max: 6, property: "radius" });*/    
    
    // create hover state
    var columnTemplate = level0SeriesTemplate.columns.template;
    var hoverState = columnTemplate.states.create("hover");

    var parent=null;
    // darken
    hoverState.adapter.add("fill", function (fill, target) 
    {
    	parent = target;
        if (fill instanceof am4core.Color) 
        {
            return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
        }
        return fill;
    });
    
    var bullet0 = level0SeriesTemplate.bullets.push(new am4charts.LabelBullet());
    bullet0.locationX = 0.5;
    bullet0.locationY = 0.5;
    bullet0.label.text = "{name}";
    bullet0.label.fill = '#000';
    bullet0.label.fontSize = 13;//fontSize>>
    bullet0.fill = am4core.color();
//    bullet0.tooltipText = '{name} : {value}' + unit + '({rate}%)';
    bullet0.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    bullet0.label.interactionsEnabled = false;
    
    // level1 series template
    let level1SeriesTemplate = chartReg[chartId].seriesTemplates.create("1");
    level1SeriesTemplate.calculatePercent = true;
    let level1SeriesColumn = level1SeriesTemplate.columns.template;
    level1SeriesTemplate.strokeWidth = 5;
    level1SeriesColumn.column.cornerRadius(10,10,10,10);
    level1SeriesTemplate.columns.template.tooltipText = '{name} : {count}개' + unit;
    level1SeriesTemplate.columns.template.hoverOnFocus = true;
	 var hoverState2 = level1SeriesColumn.states.create("hover");

    // darken
    hoverState2.adapter.add("fill", function (fill, target) 
    {
        if (fill instanceof am4core.Color) 
        {
            return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
        }
        return fill;
    });

    
    var bullet1 = level1SeriesTemplate.bullets.push(new am4charts.LabelBullet());
    bullet1.locationX = 0.5;
    bullet1.locationY = 0.5;
    bullet1.label.text = "{name}";
    bullet1.label.fontSize = 13;
    bullet1.label.fill = '#000';
//    bullet1.tooltipText = '{name} : {value}' + unit + '({rate}%)';
    bullet1.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    bullet1.label.interactionsEnabled = false;
    function processData(data) 
    {
        var treeData = [];

        let cidx = 0;
        for (var brand in data) 
        {
            var brandData = { name: brand, children: [], color: chartColors[cidx], 
            		count: data[brand]['count'], sqrt: data[brand]['sqrt'], rate: data[brand]['rate'] }

            for (var model in data[brand]) 
            {
            	
            	let source = data[brand][model];
            	if(typeof source === 'string'){
            		brandData.children.push({ name : model
            			, count: parseInt(source.split(',')[0])
            			, sqrt : parseInt(source.split(',')[1])
            			, rate : parseFloat(source.split(',')[2])
            		});
            	}
                        
            }
            
            treeData.push(brandData);
            cidx++;
        }
        return treeData;
    }
    chartReg[chartId].data = processData(data);

    //줌버튼 설정
    chartReg[chartId].zoomOutButton.disabled = true;
//    chartReg[chartId].zoomOutButton.background.cornerRadius(5,5,5,5);
//    chartReg[chartId].zoomOutButton.background.fill = '#25283D';
//    chartReg[chartId].zoomOutButton.background.states.getKey('hover').properties.fill = '#606271';
//    chartReg[chartId].zoomOutButton.cursorOverStyle = am4core.MouseCursorStyle.pointer;
//    chartReg[chartId].zoomOutButton.icon.stroke = '#EFD9CE'
//    chartReg[chartId].zoomOutButton.icon.strokeWidth = 2;
 
	chartReg[chartId].events.on("ready", function(ev){
		indicator.hide(0);
	});    
    
}

function lineSeries_Inst(chartId, chartInfoId, data, names, divVal)
{

	rmLoading(chartId);
	$("#"+ chartInfoId).css('display', 'none');
	$("#"+ chartInfoId).html("");
	
    // 데이터의 크기가 없으면 그리지 않는다
//    if(isNull(data) || data.length == 0)
//    {
//        noDataChartMsg(chartId);
//        return;
//    }

//    data = mergeRows(data, ['category']); // 카테고리로 값을 합침

    // 공통역역
// am4core.useTheme(am4themes_animated);

	//am4core.createDeferred( function(){
		var el = document.getElementById(chartId);
		if (el != null) {
			el.style.display = "block";
			el.classList.add("loading");
		}
	    // 데이터의 크기가 없으면 그리지 않는다
	    if(isNull(data) || data.length == 0)
	    {
	    	rmLoading(chartId);
	        noDataChartMsg(chartId);
	        return;
	    }
		
		maybeDisposeChart(chartId);
		chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	//	return chartReg[chartId];
	//}).then(function(chart){});
	//chartReg[chartId].dispatchImmediately('ready');
	
    //chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    chartReg[chartId].paddingBottom = 0;
    chartReg[chartId].tooltip.label.wrap = false;
    chartReg[chartId].numberFormatter.numberFormat = '#,###';
    
    
// chartReg[chartId].svgContainer.autoResize = true;
// chartReg[chartId].svgContainer.measure();
    var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
    // ---------------------------------------------값별
	// 버튼------------------------------------------------------------
    
    
    // min max
    var maxValue = 0;
    var axsValue = 0;
    var stdValue = '1';
    
    var maxValue2 = 0;
    var axsValue2 = 0;
    var stdValue2 = '1';    
    
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
    	/*// 비율
    	if (Math.abs(item.value) >= maxValue) {
    		maxValue = Math.abs(item.value3);
    	}     	*/

    	// 외 나머지
    	if (Math.abs(item.value1) >= maxValue) {
    		maxValue = Math.abs(item.value1);
    	}     	
    	
    	if (Math.abs(item.value2) >= maxValue) {
    		maxValue2 = Math.abs(item.value2);
    	}       	

    	
    });	    
    var length = Math.ceil(maxValue).toString().length;
    var length2 = Math.ceil(maxValue2).toString().length;

    for (var i = 1; i < length; i++) { 
    	stdValue = stdValue +'0';
    }

    for (var i = 1; i < length2; i++) { 
    	stdValue2 = stdValue2 +'0';
    }
    
    //maxValue = Math.ceil(maxValue / parseInt(stdValue))*stdValue;     
    //maxValue2 = Math.ceil(maxValue2 / parseInt(stdValue2))*stdValue2;
    
    var valueSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        valueSet.add(item.valueGroup);
    });

    // 버튼컨테이너추가
    var valueBtnCont = addButtoncontainer(chartReg[chartId], "top");

    var buttons = new Array();
    
    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.fontSize = 12;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가


    // Y축에 값을 넣는다
    var valueAxis1 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis1.tooltip.disabled = true;
    valueAxis1.min = 0;
    if(divVal == '명'){
    	valueAxis1.title.text = "종사자 수(명)"
    }else if(divVal == '천원'){
    	valueAxis1.title.text = "매출액(천원)"
    }
    
    //valueAxis1.max = maxValue2+maxValue2*30/100;
    //valueAxis1.max = 
    
    /*if (!isNull(titles) && titles.length >= 1 && !isNull(titles[0])) {
        valueAxis1.title.text = titles[0];
    }*/
    
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
//    valueAxis1.strictMinMax = true;
 // 차트 축 단위 설정
    valueAxis1.numberFormatter = new am4core.NumberFormatter();
//    valueAxis1.numberFormatter.numberFormat = '#a';
//    valueAxis1.numberFormatter.bigNumberPrefixes = [
//		 {number:1e+4,  suffix:'만'}
//	];
    
    var ymDiv = ""
    if(data[0].category.length == 4){
    	ymDiv = '년'
    }	
    
    var htmlCount = 0;
	let colorList = injeColor.slice();
	
    for(let i=0; i<names.length; i++){
    	var colorVal = colorList.shift();
    	var series1 = chartReg[chartId].series.push(new am4charts.LineSeries());
        // series3.dataFields.dateX = "date";
    	if(htmlCount == 0){
    		
    		series1.tooltipHTML = "<h3>{category}"+ymDiv+ " :</h3><table style='border-spacing: 5px; border-collapse : seperate'>" +
        	"<tr><td><span>"+names[0]+" : {value1}"+divVal +"</span></td>  <td><span style='margin-left: 50px'> "+names[1] +" : {value2}"+divVal+"</span></td></tr>" +
        	"<tr><td><span>"+names[2]+" : {value3}"+divVal +" </span></td>  <td><span style='margin-left: 50px'> "+names[3] +" : {value4}"+divVal+"</span></td></tr>" +
        	"<tr><td><span>"+names[4]+" : {value5}"+divVal +"</span> </td>  <td><span style='margin-left: 50px'> "+names[5] +" : {value6}"+divVal+"</span></td></tr>" +
        	"<tr><td><span>"+names[6]+" : {value7}"+divVal +" </span></td>  <td><span style='margin-left: 50px'> "+names[7] +" : {value8}"+divVal+"</span></td></tr>" +
        	"<tr><td><span>"+names[8]+" : {value9}"+divVal +" </span></td>  <td><span style='margin-left: 50px'> "+names[9] +" : {value10}"+divVal+"</td></tr>" +
        	"<tr><td><span>"+names[10]+" : {value11}"+divVal +" </span></td>  <td><span style='margin-left: 50px'> "+names[11] +" : {value12}"+divVal+"</span></td></tr>" +
        	"<tr><td><span>"+names[12]+" : {value13}"+divVal +" </span></td>  <td><span style='margin-left: 50px'> "+names[13] +" : {value14}"+divVal+"</span></td></tr>" +
        	"<tr><td><span>"+names[14]+" : {value15}"+divVal +" </span></td>  <td><span style='margin-left: 50px'> "+names[15] +" : {value16}"+divVal+"</span></td></tr>" +
        	"<tr><td><span>"+names[16]+" : {value17}"+divVal +" </span></td>  <td><span style='margin-left: 50px'> "+names[17] +" : {value18}"+divVal+"</span></td></tr>" +
        	"<tr><td><span>"+names[18]+" : {value19}"+divVal +" </span></td>  <td><span style='margin-left: 50px'> "+names[19] +" : {value20}"+divVal+"</span></td></tr>" +
        	"<tr><td><span>"+names[20]+" : {value21}"+divVal +" </span></td></tr>" +
        	"</table>"; 
    		series1.tooltipFormat = 
    			//"<button type='button' class='info-btn' style='' >i</button>" +
	    		"<h3>{category}" + ymDiv + " :</h3>" +
	    		"<table style='border-spacing: 5px; border-collapse : seperate'>" +
		        	"<tr>" +
			        	"<td><span style=''>"+names[0]+" : {value1}"+divVal +"</span></td>" +
			        	"<td><span style='margin-left: 50px;'> "+names[1] +" : {value2}"+divVal+"</span></td>" +
		        	"</tr>" +
		        	"<tr>" +
		        		"<td><span style=''>"+names[2]+" : {value3}"+divVal +" </span></td>" +
		        		"<td><span style='margin-left: 50px;'> "+names[3] +" : {value4}"+divVal+"</span></td>" +
		        	"</tr>" +
		        	"<tr>" +
		        		"<td><span style=''>"+names[4]+" : {value5}"+divVal +"</span> </td>" +
		        		"<td><span style='margin-left: 50px;'> "+names[5] +" : {value6}"+divVal+"</span></td>" +
		        	"</tr>" +
		        	"<tr>" +
		        		"<td><span style=''>"+names[6]+" : {value7}"+divVal +" </span></td>" +
		        		"<td><span style='margin-left: 50px;'> "+names[7] +" : {value8}"+divVal+"</span></td>" +
		        	"</tr>" +
		        	"<tr>" +
		        		"<td><span style=''>"+names[8]+" : {value9}"+divVal +" </span></td>" +
		        		"<td><span style='margin-left: 50px;'> "+names[9] +" : {value10}"+divVal+"</td>" +
		        	"</tr>" +
		        	"<tr>" +
		        		"<td><span style=''>"+names[10]+" : {value11}"+divVal +" </span></td>" +
		        		"<td><span style='margin-left: 50px;'> "+names[11] +" : {value12}"+divVal+"</span></td>" +
		        	"</tr>" +
		        	"<tr>" +
		        		"<td><span style=''>"+names[12]+" : {value13}"+divVal +" </span></td>" +
		        		"<td><span style='margin-left: 50px;'> "+names[13] +" : {value14}"+divVal+"</span></td>" +
		        	"</tr>" +
		        	"<tr>" +
		        		"<td><span style=''>"+names[14]+" : {value15}"+divVal +" </span></td>" +
		        		"<td><span style='margin-left: 50px;'> "+names[15] +" : {value16}"+divVal+"</span></td>" +
		        	"</tr>" +
		        	"<tr>" +
		        		"<td><span style=''>"+names[16]+" : {value17}"+divVal +" </span></td>" +
		        		"<td><span style='margin-left: 50px;'> "+names[17] +" : {value18}"+divVal+"</span></td>" +
		        	"</tr>" +
		        	"<tr>" +
		        		"<td><span style=''>"+names[18]+" : {value19}"+divVal +" </span></td>" +
		        		"<td><span style='margin-left: 50px;'> "+names[19] +" : {value20}"+divVal+"</span></td>" +
		        	"</tr>" +
		        	"<tr>" +
		        		"<td><span style=''>"+names[20]+" : {value21}"+divVal +" </span></td>" +
		        	"</tr>" +
	        	"</table>";
    		htmlCount++;
    	}
        series1.dataFields.valueY = "value"+(i+1);
        series1.dataFields.categoryX = "category";
        series1.fill = colorVal;
        series1.stroke = colorVal;
        series1.name = names[i];
        series1.pIndex = (i+1);
        series1.tooltipContainer.visible = false ;
        
        series1.strokeWidth = 2;
        series1.yAxis = valueAxis1;
        
        // 지역별 관광산업 현황 [인력정보 : 관광업종별 종사자 수 추이 ]
//        if( chartId == "chart_06" || chartId == "chart_07" ){
//	        series1.tooltip.adapter.add("dy", function (dy, ev) {
//	        	return ev.pixelY-360; 
//	        });
//        }
        //개인사업체 매출 현황 [관광업종별 매출액 추이]
//        if( chartId == "chart_28" || chartId == "chart_29"){
//	        series1.tooltip.adapter.add("dy", function (dy, ev) {
//	        	return ev.pixelY-385; 
//	        });
//        }
        
        var bullet1 = series1.bullets.push(new am4charts.CircleBullet());
        bullet1.circle.radius = 3;
        bullet1.circle.strokeWidth = 2;
        bullet1.hoverOnFocus = true;
        
    }
    
    
    
    
    
    // Add Cursor
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;

    chartReg[chartId].cursor.events.on('hidden', function(ev){
    	//console.log('hiden');
    	$("#"+ chartInfoId).css('display', 'none');
    });
    
    chartReg[chartId].cursor.events.on('cursorpositionchanged', function(ev){ 
    	
    	if( typeof chartReg[chartId].series !== 'undefined' ){
    	
	    	var html = "";
	    	chartReg[chartId].series.each(function(items){
		    	
	    		var dataItem = categoryAxis.getSeriesDataItem( items, categoryAxis.toAxisPosition( chartReg[chartId].cursor.xPosition), true);
		    	var fieldNm = "value" + items.pIndex;
		    	
		    	if( typeof dataItem != "undefined" ){
		    		
			    	if( typeof items.tooltipFormat != "undefined" ){
			    		html = items.tooltipFormat;
			    		//console.log('lineSeries_Inst (htmlFormat) >> ', html );
			    		
			    		html = html.replace( "{category}", dataItem['categoryX'] );
			    		html = html.replace( "{"+fieldNm+"}", 
			    				chartReg[chartId].numberFormatter.format( dataItem['valueY'] )
			    		);
			    		//html = html.replace( "{color"+items.pIndex+"}", items.fill );
			    	}else{
			    		html = html.replace( "{"+fieldNm+"}", 
			    				chartReg[chartId].numberFormatter.format( dataItem['valueY'] )
			    		);
			    		//html = html.replace( "{color"+items.pIndex+"}", items.fill );
			    		
			    	}
		    	}
		    	//console.log( fieldNm, html, dataItem['valueY'], dataItem['categoryX'], items.name );
		    	//console.log( dataItem );
		    	
		    	//updateValueHtml( dataItem, items.name);
	    	});
	    	//console.log( "lineSeries_Inst (replace All htmll) >> ", html );
	 
	    	$("#"+ chartInfoId).css('display', 'block');
	    	$("#"+ chartInfoId).html(html);
	    	
    	}
    });
    
//    function updateValueHtml(dataItem, key){
//    	chartReg[chartId].series.each(function(series){
//    		var label = chartReg[chartId].map.getKey(key);
//    		label.text= [dataItem['valueY']];
//    		
//    		console.log( 'label', label );
//    	});
//    	
//    }
    
    
    
    // Add legend
    /* 범례 우측 */
    /*chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "right";
    chartReg[chartId].legend.scrollable = true;
    chartReg[chartId].legend.marginTop = 0;
    chartReg[chartId].legend.fontSize = 12;
    */
    
    /* 범례 하단 */
    /*chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "bottom";
    chartReg[chartId].legend.maxColumns = 9;
    chartReg[chartId].legend.marginBottom = -50;
    chartReg[chartId].legend.fontSize = 12;*/
    var legendContainer;
    if(chartId == "chart_06"){
    	legendContainer = am4core.create("legendDiv_06", am4core.Container);
    }else if(chartId == "chart_07"){
    	legendContainer = am4core.create("legendDiv_07", am4core.Container);
    }else if(chartId == "chart_14"){
    	legendContainer = am4core.create("legendDiv_14", am4core.Container);
    }else if(chartId == "chart_15"){
    	legendContainer = am4core.create("legendDiv_15", am4core.Container);
    }else if(chartId == "chart_28"){
    	legendContainer = am4core.create("legendDiv_28", am4core.Container);
    }else if(chartId == "chart_29"){
    	legendContainer = am4core.create("legendDiv_29", am4core.Container);
    } 
    
     
	legendContainer.width = am4core.percent(100);
	legendContainer.height = am4core.percent(100);
	
	chartReg[chartId].legend = new am4charts.Legend();
	chartReg[chartId].legend.fontSize = 10
	chartReg[chartId].legend.parent = legendContainer;
    
    /*
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "absolute";
    chartReg[chartId].legend.marginTop = 0;
    
    chartReg[chartId].legend.fontSize = 12;
    chartReg[chartId].legend.minX = 600;
    chartReg[chartId].legend.minY = -5000;
    
    chartReg[chartId].legend.contentAlign = "right";
    
    chartReg[chartId].legend.maxColumns = 3;
    */
    
    /*if (!isNull(legendAlign)) {
        chartReg[chartId].legend.contentAlign = legendAlign;
    }*/

    var chart_data = mergeRows(data, ['category']);

    if(typeof cbDataChanged != 'undefined' && cbDataChanged != null)
    {
        cbDataChanged(chart_data);
    }

    var datas = new Array(); // reference가 공유되기 때문에 복제를 해준다

    var valueAxisMax = 0;
    
    $.each(chart_data, function (index, item)
    {
        let ele = {};
        const yms = item.realName.split(' ');

        ele.category   = item.category;           //축
        if (yms.length >= 2) {
            ele.realName   = yms[1];
            ele.valueGroup   = yms[0];
        } else {
            ele.realName   = item.realName;
            ele.valueGroup   = item.realName;
        }
        ele.value1      = item.value1;             // 값
        ele.value2      = item.value2;             // 값
        ele.value3 		= item.value3;
        ele.value4      = item.value4;             // 값
        ele.value5      = item.value5;             // 값
        ele.value6 		= item.value6;
        ele.value7      = item.value7;             // 값
        ele.value8      = item.value8;             // 값
        ele.value9 		= item.value9;
        ele.value10      = item.value10;             // 값
        ele.value11      = item.value11;             // 값
        ele.value12 		= item.value12;
        ele.value13      = item.value13;             // 값
        ele.value14      = item.value14;             // 값
        ele.value15 		= item.value15;
        ele.value16      = item.value16;             // 값
        ele.value17      = item.value17;             // 값
        ele.value18 		= item.value18;
        ele.value19      = item.value19;             // 값
        ele.value20      = item.value20;             // 값
        ele.value21 		= item.value21;
        
        if(item.value1>valueAxisMax){
    		valueAxisMax = item.value1 
    	}
        if(item.value2>valueAxisMax){
    		valueAxisMax = item.value2 
    	}
        if(item.value3>valueAxisMax){
    		valueAxisMax = item.value3 
    	}
        if(item.value4>valueAxisMax){
    		valueAxisMax = item.value4 
    	}
        if(item.value5>valueAxisMax){
    		valueAxisMax = item.value5 
    	}
        if(item.value6>valueAxisMax){
    		valueAxisMax = item.value6 
    	}
        if(item.value7>valueAxisMax){
    		valueAxisMax = item.value7 
    	}
        if(item.value8>valueAxisMax){
    		valueAxisMax = item.value8 
    	}
        if(item.value9>valueAxisMax){
    		valueAxisMax = item.value9 
    	}
        if(item.value10>valueAxisMax){
    		valueAxisMax = item.value10 
    	}
        if(item.value11>valueAxisMax){
    		valueAxisMax = item.value11 
    	}
        if(item.value12>valueAxisMax){
    		valueAxisMax = item.value12 
    	}
        if(item.value13>valueAxisMax){
    		valueAxisMax = item.value13 
    	}
        if(item.value14>valueAxisMax){
    		valueAxisMax = item.value14 
    	}
        if(item.value15>valueAxisMax){
    		valueAxisMax = item.value15 
    	}
        if(item.value16>valueAxisMax){
    		valueAxisMax = item.value16 
    	}
        if(item.value17>valueAxisMax){
    		valueAxisMax = item.value17 
    	}
        if(item.value18>valueAxisMax){
    		valueAxisMax = item.value18 
    	}
        if(item.value19>valueAxisMax){
    		valueAxisMax = item.value19 
    	}
        if(item.value20>valueAxisMax){
    		valueAxisMax = item.value20 
    	}
        if(item.value21>valueAxisMax){
    		valueAxisMax = item.value21 
    	}
        
        ele.sidoNm 		= item.sidoNm;
        ele.sggNm 		= item.sggNm;
        datas.push(ele);
    });
    chartReg[chartId].data = datas;

    valueAxis1.min = 0
//    valueAxis1.max = valueAxisMax
    
    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;
// rangeTemplate.tick.disabled = false;
// rangeTemplate.tick.location = 0;
// rangeTemplate.tick.strokeOpacity = 0.6;
// rangeTemplate.tick.length = 60;
// rangeTemplate.grid.strokeOpacity = 0.5;
// rangeTemplate.label.tooltip = new am4core.Tooltip();
// rangeTemplate.label.tooltip.dy = -10;
// rangeTemplate.label.cloneTooltip = false;

    let bfValueGroup = "";
    let sCategory = "";
    let eCategory = "";
    $.each(datas, function (index, e){
        if (bfValueGroup == "") {
            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        } else if (bfValueGroup != e.valueGroup) {
            var range = categoryAxis.axisRanges.create();
            range.category = sCategory;
            range.endCategory = eCategory;
            range.label.text = bfValueGroup;
            range.label.dy = 15;
            range.label.truncate = true;
// range.label.fontWeight = "bold";
            range.label.tooltipText = bfValueGroup;

            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        }
        eCategory = e.category;
    });

    if (bfValueGroup != "") {
        var range1 = categoryAxis.axisRanges.create();
        range1.category = sCategory;
        range1.endCategory = eCategory;
        range1.label.text = bfValueGroup;
        range1.label.dy = 15;
        range1.label.truncate = true;
// range1.label.fontWeight = "bold";
        range1.label.tooltipText = bfValueGroup;
    }

	   // X축 라벨 겹치지 않게 처리
    /*var label = valueAxis2.renderer.labels.template;
    label.wrap = true;
    categoryAxis.events.on("sizechanged", function(ev){ 
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -30;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });   */     

    chartReg[chartId].events.on("ready", function(ev){

    	indicator.hide(0);
    	// 페인팅이 끝나면 차트 블럭을 보여줌
    	var el = document.getElementById("chart-box-chart1");
    	if (el != null) {
    		el.style.display = "block";
    	}
    	var el = document.getElementById("chart-box-chart2");
    	if (el != null) {
    		el.style.display = "block";
    	}
    	if (typeof main !== 'undefined'){
        	main.chart_init_04(); // 관광수입, 관광지출, 관광수지 차트
        	main.chart_init_18(); // 업종별 소비금액 라인차트        		
    	} 

    });       
    // 파일다운로드
// fileDownLoad(chart);

//    chartReg[chartId].events.on("ready", function(ev){
//    	// 페인팅이 끝나면 차트 블럭을 보여줌
//    	var el = document.getElementById("chart-box-chart1");
//    	if (el != null) {
//    		el.style.display = "block";
//    	}
//    	var el = document.getElementById("chart-box-chart2");
//    	
//    	if (el != null) {
//    		el.style.display = "block";
//    	}
//		main.chart_init_02(); // 방한 외래관광객 3
//		main.chart_init_03(); // 국민 해외관광객 4
//    });       
    
    // X축 라벨 겹치지 않게 처리
    var label = valueAxis1.renderer.labels.template;
    label.wrap = true;
    categoryAxis.events.on("sizechanged", function(ev){ 
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -30;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });
    
	chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
		chartReg[chartId].zoomOutButton.dispatch('hit');
		//chartReg[chartId].events.enableType("cursorpositionchanged");
	});
    
    return chartReg[chartId];
}

function lineSeries_Inst2(chartId, chartInfoId, data, names, divVal)
{

	rmLoading(chartId);
	$("#"+chartInfoId).css('display', 'none');
	$("#"+chartInfoId).html("");

    // 데이터의 크기가 없으면 그리지 않는다
//    if(isNull(data) || data.length == 0)
//    {
//        noDataChartMsg(chartId);
//        return;
//    }

//    data = mergeRows(data, ['category']); // 카테고리로 값을 합침

    // 공통역역
// am4core.useTheme(am4themes_animated);
    
	//am4core.createDeferred( function(){
		var el = document.getElementById(chartId);
		if (el != null) {
			el.style.display = "block";
			el.classList.add("loading");
		}
	    // 데이터의 크기가 없으면 그리지 않는다
	    if(isNull(data) || data.length == 0)
	    {
	    	rmLoading(chartId);
	        noDataChartMsg(chartId);
	        return;
	    }
		
		maybeDisposeChart(chartId);
		chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	//	return chartReg[chartId];
	//}).then(function(chart){});
	//chartReg[chartId].dispatchImmediately('ready');
	
    //chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    chartReg[chartId].paddingBottom = 0;
    chartReg[chartId].tooltip.label.wrap = false;
    chartReg[chartId].numberFormatter.numberFormat = '#,###';
    
    
// chartReg[chartId].svgContainer.autoResize = true;
// chartReg[chartId].svgContainer.measure();
    var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
    // ---------------------------------------------값별
	// 버튼------------------------------------------------------------
    
    
    // min max
    var maxValue = 0;
    var axsValue = 0;
    var stdValue = '1';
    
    var maxValue2 = 0;
    var axsValue2 = 0;
    var stdValue2 = '1';    
    
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
    	/*// 비율
    	if (Math.abs(item.value) >= maxValue) {
    		maxValue = Math.abs(item.value3);
    	}     	*/

    	// 외 나머지
    	if (Math.abs(item.value1) >= maxValue) {
    		maxValue = Math.abs(item.value1);
    	}     	
    	
    	if (Math.abs(item.value2) >= maxValue) {
    		maxValue2 = Math.abs(item.value2);
    	}       	

    	
    });	    
    var length = Math.ceil(maxValue).toString().length;
    var length2 = Math.ceil(maxValue2).toString().length;

    for (var i = 1; i < length; i++) { 
    	stdValue = stdValue +'0';
    }

    for (var i = 1; i < length2; i++) { 
    	stdValue2 = stdValue2 +'0';
    }
    
    //maxValue = Math.ceil(maxValue / parseInt(stdValue))*stdValue;     
    //maxValue2 = Math.ceil(maxValue2 / parseInt(stdValue2))*stdValue2;
    
    var valueSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        valueSet.add(item.valueGroup);
    });

    // 버튼컨테이너추가
    var valueBtnCont = addButtoncontainer(chartReg[chartId], "top");

    var buttons = new Array();
    
    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.fontSize = 12;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가


    // Y축에 값을 넣는다
    var valueAxis1 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis1.tooltip.disabled = true;
    valueAxis1.min = 0;
    if(divVal == '명'){
    	valueAxis1.title.text = "종사자 수(명)"
    }else if(divVal == '원'){
    	valueAxis1.title.text = "매출액(원)"
    }
    
    //valueAxis1.max = maxValue2+maxValue2*30/100;
    //valueAxis1.max = 
    
    /*if (!isNull(titles) && titles.length >= 1 && !isNull(titles[0])) {
        valueAxis1.title.text = titles[0];
    }*/
    
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
//    valueAxis1.strictMinMax = true;
 // 차트 축 단위 설정
    valueAxis1.numberFormatter = new am4core.NumberFormatter();
//    valueAxis1.numberFormatter.numberFormat = '#a';
//    valueAxis1.numberFormatter.bigNumberPrefixes = [
//		 {number:1e+4,  suffix:'만'}
//	];
    
    var evenCheck = 0 // tr 한개에 2개의 td를 넣는다
	
    var htmlTxtArray = ""
    
	for(let i=0; i<names.length; i++){
		if(names[i] != ''){
			if(i+1 != names.length){
				if(evenCheck == 0){
					htmlTxtArray += "<tr><td><span>"+names[i]+" : {value"+(i+1)+"}"+divVal +"</span></td> "
					evenCheck++
				}else{
					htmlTxtArray += "<td><span style='margin-left: 50px'> "+names[i] +" : {value"+(i+1)+"}"+divVal+"</span></td></tr>"
					evenCheck = 0
				}
			}else{
				if(i%2 > 0){
					htmlTxtArray += "<td><span style='margin-left: 50px'>"+names[i]+" : {value"+(i+1)+"}"+divVal +" </span></td>"
				}else{
					htmlTxtArray += "<td><span style='margin-left: 50px'> "+names[i] +" : {value"+(i+1)+"}"+divVal+"</span></td></tr>"
				}
				
			}
		}
	}
    
    var htmlCount = 0
	
	let colorList = injeColor.slice();
    
    for(let i=0; i<names.length; i++){
    	var colorVal = colorList.shift();
    	var series1 = chartReg[chartId].series.push(new am4charts.LineSeries());
        
    	/*series1.tooltipHTML = "<h3>{category}년 :</h3><table style='border-spacing: 5px; border-collapse : seperate'>" +
    	"<tr><td><span>신용등급 "+names[0]+" 사업체 수 : {value1}"+divVal +"</span></td>  <td><span style='margin-left: 50px'>신용등급 "+names[1] +" 사업체 수 : {value2}"+divVal+"</span></td></tr>" +
    	"<tr><td><span>신용등급 "+names[2]+" 사업체 수 : {value3}"+divVal +" </span></td>  <td><span style='margin-left: 50px'>신용등급 "+names[3] +" 사업체 수 : {value4}"+divVal+"</span></td></tr>" +
    	"<tr><td><span>신용등급 "+names[4]+" 사업체 수 : {value5}"+divVal +"</span> </td>  <td><span style='margin-left: 50px'>신용등급 "+names[5] +" 사업체 수 : {value6}"+divVal+"</span></td></tr>" +
    	"<tr><td><span>신용등급 "+names[6]+" 사업체 수 : {value7}"+divVal +" </span></td>  <td><span style='margin-left: 50px'>신용등급 "+names[7] +" 사업체 수 : {value8}"+divVal+"</span></td></tr>" +
    	"<tr><td><span>신용등급 "+names[8]+" 사업체 수 : {value9}"+divVal +" </span></td>  <td><span style='margin-left: 50px'>신용등급 "+names[9] +" 사업체 수 : {value10}"+divVal+"</td></tr>" +
    	"<tr><td><span>신용등급 "+names[10]+" 사업체 수 : {value11}"+divVal +" </span></td>  <td><span style='margin-left: 50px'>신용등급 "+names[11] +" 사업체 수 : {value12}"+divVal+"</span></td></tr>" +
    	"<tr><td><span>신용등급 "+names[12]+" 사업체 수 : {value13}"+divVal +" </span></td>  <td><span style='margin-left: 50px'>신용등급 "+names[13] +" 사업체 수 : {value14}"+divVal+"</span></td></tr>" +
    	"<tr><td><span>신용등급 "+names[14]+" 사업체 수 : {value15}"+divVal +" </span></td>  <td><span style='margin-left: 50px'>신용등급 "+names[15] +" 사업체 수 : {value16}"+divVal+"</span></td></tr>" +
    	"<tr><td><span>신용등급 "+names[16]+" 사업체 수 : {value17}"+divVal +" </span></td>  <td><span style='margin-left: 50px'>신용등급 "+names[17] +" 사업체 수 : {value18}"+divVal+"</span></td></tr>" +
    	"<tr><td><span>신용등급 "+names[18]+" 사업체 수 : {value19}"+divVal +" </span></td>  <td><span style='margin-left: 50px'>신용등급 "+names[19] +" 사업체 수 : {value20}"+divVal+"</span></td></tr>" +
    	"<tr><td><span>신용등급 "+names[20]+" 사업체 수 : {value21}"+divVal +" </span></td></tr>" +
    	"</table>"; */
    	
    	if(htmlCount == 0){
            series1.tooltipHTML = "<h3>{category}년 :</h3>" +
    		"<table style='border-spacing: 5px; border-collapse : seperate'>" +
        	htmlTxtArray +
        	"</table>"; 
            series1.tooltipFormat = 
            	//"<button type='button' class='info-btn' style='' >i</button>" +
            	"<h3>{category}년 :</h3>" +
            	"<table style='border-spacing: 5px; border-collapse : seperate'>" +
            		htmlTxtArray +
            	"</table>"; 
            htmlCount++
    	}
    	
        series1.dataFields.valueY = "value"+(i+1);
        series1.dataFields.categoryX = "category";
        series1.fill = colorVal;
        series1.stroke = colorVal;
        series1.name = names[i];
        series1.pIndex = (i+1);
        series1.tooltipContainer.visible = false ;
        
        series1.strokeWidth = 2;
    // series3.tensionX = 0.7; //성능(곡선)
        series1.yAxis = valueAxis1;
        
//        series1.tooltip.adapter.add("dy", function (dy, ev) {
//        	return ev.pixelY-410; 
//        });
        
        var bullet1 = series1.bullets.push(new am4charts.CircleBullet());
        bullet1.circle.radius = 3;
        bullet1.circle.strokeWidth = 2;
        bullet1.hoverOnFocus = true;
    }
    
    
    // Add Cursor
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    
    // Add TollTip Custom 
    chartReg[chartId].cursor.events.on('hidden', function(ev){
    	//console.log('hiden');
    	$("#"+chartInfoId).css('display', 'none');
    });
    chartReg[chartId].cursor.events.on('cursorpositionchanged', function(ev){ 
    	
    	if( typeof chartReg[chartId].series !== 'undefined' ){
	    	
    		var html = ""
	    	chartReg[chartId].series.each(function(items){
		    	
	    		var dataItem = categoryAxis.getSeriesDataItem( items, categoryAxis.toAxisPosition( chartReg[chartId].cursor.xPosition), true);
		    	var fieldNm = "value" + items.pIndex;
		    	
		    	if( typeof dataItem != "undefined" ){
			    	
			    	if( typeof items.tooltipFormat != 'undefined'  ){
			    		html = items.tooltipFormat;
			    		//console.log('lineSeries_Inst2 (htmlFormat) >> ', html );
			    		
			    		html = html.replace( "{category}", dataItem['categoryX'] );
			    		html = html.replace( "{"+fieldNm+"}", 
			    				chartReg[chartId].numberFormatter.format( dataItem['valueY'] )
			    		);
			    		//html = html.replace( "{color"+items.pIndex+"}", items.fill );
			    	} else {
			    		html = html.replace( "{"+fieldNm+"}", 
			    				chartReg[chartId].numberFormatter.format( dataItem['valueY'] )
			    		);
			    		//html = html.replace( "{color"+items.pIndex+"}", items.fill );
			    	}
		    	
		    	}
		    	//console.log( items.pIndex, html, dataItem['valueY'], dataItem['categoryX'], items.name );
		    	//console.log( dataItem );
		    	
	    	});
	    	//console.log( "lineSeries_Inst2 (replace All htmll) >> ", html );
	    	
	    	$("#"+chartInfoId).css('display', 'block');
	    	$("#"+chartInfoId).html(html);
	    	
    	}
    });
    
    
    
    // Add legend
    /* 범례 우측 */
    /*chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "right";
    chartReg[chartId].legend.scrollable = true;
    chartReg[chartId].legend.marginTop = 0;
    chartReg[chartId].legend.fontSize = 12;*/
    
    var legendContainer;
    
    if(chartId == 'chart_24'){
    	legendContainer = am4core.create("legendDiv_24", am4core.Container);
    }else if(charId = 'chart_31'){
    	legendContainer = am4core.create("legendDiv_31", am4core.Container);
    }
    
    legendContainer.width = am4core.percent(100);
	legendContainer.height = am4core.percent(100);
	
	chartReg[chartId].legend = new am4charts.Legend();
	chartReg[chartId].legend.fontSize = 12
	chartReg[chartId].legend.parent = legendContainer;
    
    /* 범례 하단 */
    /*chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "bottom";
    chartReg[chartId].legend.maxColumns = 9;
    chartReg[chartId].legend.marginBottom = -50;
    chartReg[chartId].legend.fontSize = 12;*/
    
    
    
    /*
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "absolute";
    chartReg[chartId].legend.marginTop = 0;
    
    chartReg[chartId].legend.fontSize = 12;
    chartReg[chartId].legend.minX = 600;
    chartReg[chartId].legend.minY = -5000;
    
    chartReg[chartId].legend.contentAlign = "right";
    
    chartReg[chartId].legend.maxColumns = 3;
    */
    
    /*if (!isNull(legendAlign)) {
        chartReg[chartId].legend.contentAlign = legendAlign;
    }*/

    var chart_data = mergeRows(data, ['category']);

    if(typeof cbDataChanged != 'undefined' && cbDataChanged != null)
    {
        cbDataChanged(chart_data);
    }

    var datas = new Array(); // reference가 공유되기 때문에 복제를 해준다

    var valueAxisMax = 0;
    
    $.each(chart_data, function (index, item)
    {
        let ele = {};
        const yms = item.realName.split(' ');

        ele.category   = item.category;           //축
        if (yms.length >= 2) {
            ele.realName   = yms[1];
            ele.valueGroup   = yms[0];
        } else {
            ele.realName   = item.realName;
            ele.valueGroup   = item.realName;
        }
        ele.value1      = item.value1;             // 값
        ele.value2      = item.value2;             // 값
        ele.value3 		= item.value3;
        ele.value4      = item.value4;             // 값
        ele.value5      = item.value5;             // 값
        ele.value6 		= item.value6;
        ele.value7      = item.value7;             // 값
        ele.value8      = item.value8;             // 값
        ele.value9 		= item.value9;
        ele.value10      = item.value10;             // 값
        ele.value11      = item.value11;             // 값
        ele.value12 		= item.value12;
        ele.value13      = item.value13;             // 값
        ele.value14      = item.value14;             // 값
        ele.value15 		= item.value15;
        ele.value16      = item.value16;             // 값
        ele.value17      = item.value17;             // 값
        ele.value18 		= item.value18;
        ele.value19      = item.value19;             // 값
        ele.value20      = item.value20;             // 값
        ele.value21 		= item.value21;
        ele.value22 		= item.value22;
        
        if(item.value1>valueAxisMax){
    		valueAxisMax = item.value1 
    	}
        if(item.value2>valueAxisMax){
    		valueAxisMax = item.value2 
    	}
        if(item.value3>valueAxisMax){
    		valueAxisMax = item.value3 
    	}
        if(item.value4>valueAxisMax){
    		valueAxisMax = item.value4 
    	}
        if(item.value5>valueAxisMax){
    		valueAxisMax = item.value5 
    	}
        if(item.value6>valueAxisMax){
    		valueAxisMax = item.value6 
    	}
        if(item.value7>valueAxisMax){
    		valueAxisMax = item.value7 
    	}
        if(item.value8>valueAxisMax){
    		valueAxisMax = item.value8 
    	}
        if(item.value9>valueAxisMax){
    		valueAxisMax = item.value9 
    	}
        if(item.value10>valueAxisMax){
    		valueAxisMax = item.value10 
    	}
        if(item.value11>valueAxisMax){
    		valueAxisMax = item.value11 
    	}
        if(item.value12>valueAxisMax){
    		valueAxisMax = item.value12 
    	}
        if(item.value13>valueAxisMax){
    		valueAxisMax = item.value13 
    	}
        if(item.value14>valueAxisMax){
    		valueAxisMax = item.value14 
    	}
        if(item.value15>valueAxisMax){
    		valueAxisMax = item.value15 
    	}
        if(item.value16>valueAxisMax){
    		valueAxisMax = item.value16 
    	}
        if(item.value17>valueAxisMax){
    		valueAxisMax = item.value17 
    	}
        if(item.value18>valueAxisMax){
    		valueAxisMax = item.value18 
    	}
        if(item.value19>valueAxisMax){
    		valueAxisMax = item.value19 
    	}
        if(item.value20>valueAxisMax){
    		valueAxisMax = item.value20 
    	}
        if(item.value21>valueAxisMax){
    		valueAxisMax = item.value21 
    	}
        if(item.value22>valueAxisMax){
    		valueAxisMax = item.value22 
    	}
        
        ele.sidoNm 		= item.sidoNm;
        ele.sggNm 		= item.sggNm;
        datas.push(ele);
    });
    chartReg[chartId].data = datas;

    valueAxis1.min = 0 
    valueAxis1.max = valueAxisMax
    
    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;
// rangeTemplate.tick.disabled = false;
// rangeTemplate.tick.location = 0;
// rangeTemplate.tick.strokeOpacity = 0.6;
// rangeTemplate.tick.length = 60;
// rangeTemplate.grid.strokeOpacity = 0.5;
// rangeTemplate.label.tooltip = new am4core.Tooltip();
// rangeTemplate.label.tooltip.dy = -10;
// rangeTemplate.label.cloneTooltip = false;

    let bfValueGroup = "";
    let sCategory = "";
    let eCategory = "";
    $.each(datas, function (index, e){
        if (bfValueGroup == "") {
            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        } else if (bfValueGroup != e.valueGroup) {
            var range = categoryAxis.axisRanges.create();
            range.category = sCategory;
            range.endCategory = eCategory;
            range.label.text = bfValueGroup;
            range.label.dy = 15;
            range.label.truncate = true;
// range.label.fontWeight = "bold";
            range.label.tooltipText = bfValueGroup;

            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        }
        eCategory = e.category;
    });

    if (bfValueGroup != "") {
        var range1 = categoryAxis.axisRanges.create();
        range1.category = sCategory;
        range1.endCategory = eCategory;
        range1.label.text = bfValueGroup;
        range1.label.dy = 15;
        range1.label.truncate = true;
// range1.label.fontWeight = "bold";
        range1.label.tooltipText = bfValueGroup;
    }

	   // X축 라벨 겹치지 않게 처리
    /*var label = valueAxis2.renderer.labels.template;
    label.wrap = true;
    categoryAxis.events.on("sizechanged", function(ev){ 
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -30;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });   */     

    chartReg[chartId].events.on("ready", function(ev){

    	indicator.hide(0);
    	// 페인팅이 끝나면 차트 블럭을 보여줌
    	var el = document.getElementById("chart-box-chart1");
    	if (el != null) {
    		el.style.display = "block";
    	}
    	var el = document.getElementById("chart-box-chart2");
    	if (el != null) {
    		el.style.display = "block";
    	}
    	if (typeof main !== 'undefined'){
        	main.chart_init_04(); // 관광수입, 관광지출, 관광수지 차트
        	main.chart_init_18(); // 업종별 소비금액 라인차트        		
    	} 

    });       
    // 파일다운로드
// fileDownLoad(chart);

//    chartReg[chartId].events.on("ready", function(ev){
//    	// 페인팅이 끝나면 차트 블럭을 보여줌
//    	var el = document.getElementById("chart-box-chart1");
//    	if (el != null) {
//    		el.style.display = "block";
//    	}
//    	var el = document.getElementById("chart-box-chart2");
//    	
//    	if (el != null) {
//    		el.style.display = "block";
//    	}
//		main.chart_init_02(); // 방한 외래관광객 3
//		main.chart_init_03(); // 국민 해외관광객 4
//    });       
    
	chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
	});
	
    return chartReg[chartId];
}

function lineSeries_Inst3(chartId, chartInfoId, data, names, divVal)
{

	rmLoading(chartId);
	$("#"+chartInfoId).css('display', 'none');
	$("#"+chartInfoId).html("");

    // 데이터의 크기가 없으면 그리지 않는다
//    if(isNull(data) || data.length == 0)
//    {
//        noDataChartMsg(chartId);
//        return;
//    }

//    data = mergeRows(data, ['category']); // 카테고리로 값을 합침

    // 공통역역
// am4core.useTheme(am4themes_animated);
    
	//am4core.createDeferred( function(){
		var el = document.getElementById(chartId);
		if (el != null) {
			el.style.display = "block";
			el.classList.add("loading");
		}
	    // 데이터의 크기가 없으면 그리지 않는다
	    if(isNull(data) || data.length == 0)
	    {
	    	rmLoading(chartId);
	        noDataChartMsg(chartId);
	        return;
	    }
		
		maybeDisposeChart(chartId);
		chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	//	return chartReg[chartId];
	//}).then(function(chart){});
	//chartReg[chartId].dispatchImmediately('ready');
	
    //chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    chartReg[chartId].paddingBottom = 0;
    chartReg[chartId].tooltip.label.wrap = false;
    chartReg[chartId].numberFormatter.numberFormat = '#,###';
    
    
// chartReg[chartId].svgContainer.autoResize = true;
// chartReg[chartId].svgContainer.measure();
    var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
    // ---------------------------------------------값별
	// 버튼------------------------------------------------------------
    
    
    // min max
    var maxValue = 0;
    var axsValue = 0;
    var stdValue = '1';
    
    var maxValue2 = 0;
    var axsValue2 = 0;
    var stdValue2 = '1';    
    
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
    	/*// 비율
    	if (Math.abs(item.value) >= maxValue) {
    		maxValue = Math.abs(item.value3);
    	}     	*/

    	// 외 나머지
    	if (Math.abs(item.value1) >= maxValue) {
    		maxValue = Math.abs(item.value1);
    	}     	
    	
    	if (Math.abs(item.value2) >= maxValue) {
    		maxValue2 = Math.abs(item.value2);
    	}       	

    	
    });	    
    var length = Math.ceil(maxValue).toString().length;
    var length2 = Math.ceil(maxValue2).toString().length;

    for (var i = 1; i < length; i++) { 
    	stdValue = stdValue +'0';
    }

    for (var i = 1; i < length2; i++) { 
    	stdValue2 = stdValue2 +'0';
    }
    
    //maxValue = Math.ceil(maxValue / parseInt(stdValue))*stdValue;     
    //maxValue2 = Math.ceil(maxValue2 / parseInt(stdValue2))*stdValue2;
    
    var valueSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        valueSet.add(item.valueGroup);
    });

    // 버튼컨테이너추가
    var valueBtnCont = addButtoncontainer(chartReg[chartId], "top");

    var buttons = new Array();
    
    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.fontSize = 12;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가


    // Y축에 값을 넣는다
    var valueAxis1 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis1.tooltip.disabled = true;
    valueAxis1.min = 0;
    if(divVal == '명'){
    	valueAxis1.title.text = "종사자 수(명)"
    }else if(divVal == '천원'){
    	valueAxis1.title.text = "매출액(천원)"
    }
    
    //valueAxis1.max = maxValue2+maxValue2*30/100;
    //valueAxis1.max = 
    
    /*if (!isNull(titles) && titles.length >= 1 && !isNull(titles[0])) {
        valueAxis1.title.text = titles[0];
    }*/
    
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
    valueAxis1.min = 0
 // 차트 축 단위 설정
    valueAxis1.numberFormatter = new am4core.NumberFormatter();
//    valueAxis1.numberFormatter.numberFormat = '#a';
//    valueAxis1.numberFormatter.bigNumberPrefixes = [
//		 {number:1e+4,  suffix:'만'}
//	];
    
    var chart_data = mergeRows(data, ['category']);

    if(typeof cbDataChanged != 'undefined' && cbDataChanged != null)
    {
        cbDataChanged(chart_data);
    }

    var datas = new Array(); // reference가 공유되기 때문에 복제를 해준다
    
    var valueAxisMax = 0;
    
    $.each(chart_data, function (index, item)
    {
        let ele = {};
        const yms = item.realName.split(' ');

        ele.category   = item.category;           //축
        if (yms.length >= 2) {
            ele.realName   = yms[1];
            ele.valueGroup   = yms[0];
        } else {
            ele.realName   = item.realName;
            ele.valueGroup   = item.realName;
        }
        if(item.value1 != 0){
        	ele.value1      = item.value1;             // 값
        	if(item.value1>valueAxisMax){
        		valueAxisMax = item.value1 
        	}
        }
        if(item.value2 != 0){
        	ele.value2      = item.value2;             // 값
        	if(item.value2>valueAxisMax){
        		valueAxisMax = item.value2 
        	}
        }
        if(item.value3 != 0){
        	ele.value3 		= item.value3;
        	if(item.value3>valueAxisMax){
        		valueAxisMax = item.value3 
        	}
        }
        if(item.value4 != 0){
        	ele.value4      = item.value4;             // 값
        	if(item.value4>valueAxisMax){
        		valueAxisMax = item.value4 
        	}
        }
        if(item.value5 != 0){
        	ele.value5      = item.value5;             // 값
        	if(item.value5>valueAxisMax){
        		valueAxisMax = item.value5 
        	}
        }
        if(item.value6 != 0){
        	ele.value6 		= item.value6;
        	if(item.value6>valueAxisMax){
        		valueAxisMax = item.value6 
        	}
        }
        if(item.value7 != 0){
        	ele.value7      = item.value7;             // 값
        	if(item.value7>valueAxisMax){
        		valueAxisMax = item.value7
        	}
        }
        if(item.value8 != 0){
        	ele.value8      = item.value8;             // 값
        	if(item.value8>valueAxisMax){
        		valueAxisMax = item.value8 
        	}
        }
        if(item.value9 != 0){
        	ele.value9 		= item.value9;
        	if(item.value9>valueAxisMax){
        		valueAxisMax = item.value9 
        	}
        }
        if(item.value10 != 0){
        	ele.value10      = item.value10;             // 값
        	if(item.value10>valueAxisMax){
        		valueAxisMax = item.value10 
        	}
        }
        if(item.value11 != 0){
        	ele.value11      = item.value11;             // 값
        	if(item.value11>valueAxisMax){
        		valueAxisMax = item.value11 
        	}
        }
        if(item.value12 != 0){
        	ele.value12 	= item.value12;
        	if(item.value12>valueAxisMax){
        		valueAxisMax = item.value12 
        	}
        }
        if(item.value13 != 0){
        	ele.value13      = item.value13;             // 값
        	if(item.value13>valueAxisMax){
        		valueAxisMax = item.value13 
        	}
        }
        if(item.value14 != 0){
        	ele.value14      = item.value14;             // 값
        	if(item.value14>valueAxisMax){
        		valueAxisMax = item.value14 
        	}
        }
        if(item.value15 != 0){
        	ele.value15 	= item.value15;
        	if(item.value15>valueAxisMax){
        		valueAxisMax = item.value15 
        	}
        }
        if(item.value16 != 0){
        	ele.value16      = item.value16;             // 값
        	if(item.value16>valueAxisMax){
        		valueAxisMax = item.value16 
        	}
        }
        if(item.value17 != 0){
        	ele.value17      = item.value17;             // 값
        	if(item.value17>valueAxisMax){
        		valueAxisMax = item.value17 
        	}
        }
        if(item.value18 != 0){
        	ele.value18 	= item.value18;
        	if(item.value18>valueAxisMax){
        		valueAxisMax = item.value18 
        	}
        }
        if(item.value19 != 0){
        	ele.value19      = item.value19;             // 값
        	if(item.value19>valueAxisMax){
        		valueAxisMax = item.value19
        	}
        }
        if(item.value20 != 0){
        	ele.value20      = item.value20;             // 값
        	if(item.value20>valueAxisMax){
        		valueAxisMax = item.value20 
        	}
        }
        if(item.value21 != 0){
            ele.value21 	= item.value21;
            if(item.value21>valueAxisMax){
        		valueAxisMax = item.value21 
        	}
        }
        
        
        
        ele.sidoNm 		= item.sidoNm;
        ele.sggNm 		= item.sggNm;
        datas.push(ele);
    });
    
    valueAxis1.max = valueAxisMax
    chartReg[chartId].data = datas;
    
    var ymDiv = ""
    if(data[0].category.length == 4){
    	ymDiv = '년'
    }	
    
    var names2 = new Array();
    

	datas[0].value1 != undefined ? names2.push('관광 건설업') : names2.push('')
	datas[0].value2 != undefined ? names2.push('관광단체') : names2.push('')
	datas[0].value3!= undefined ? names2.push('관광 보험 및 금융서비스업') : names2.push('')
	datas[0].value4 != undefined ? names2.push('관광 비인증 쇼핑업') : names2.push('')
	datas[0].value5 != undefined ? names2.push('관광 숙박업') : names2.push('')
	datas[0].value6 != undefined ? names2.push('관광 연구 개발업') : names2.push('')
	datas[0].value7 != undefined ? names2.push('관광 음식점 및 주점업') : names2.push('')
	datas[0].value8 != undefined ? names2.push('국제회의업a') : names2.push('')
	datas[0].value9 != undefined ? names2.push('레저장비업') : names2.push('')
	datas[0].value10 != undefined ? names2.push('문화') : names2.push('')
	datas[0].value11 != undefined ? names2.push('부분관광 기타 서비스업') : names2.push('')
	datas[0].value12 != undefined ? names2.push('부분관광 운송업') : names2.push('')
	datas[0].value13 != undefined ? names2.push('부분관광 음식점 및 주점업') : names2.push('')
	datas[0].value14 != undefined ? names2.push('여행사 및 여행보조 서비스업') : names2.push('')
	datas[0].value15 != undefined ? names2.push('관광 공공기관') : names2.push('')
	datas[0].value16 != undefined ? names2.push('관광 및 레저용품 소매업') : names2.push('')
	datas[0].value17 != undefined ? names2.push('관광 인증 쇼핑업') : names2.push('')
	datas[0].value18 != undefined ? names2.push('관광 교육서비스업') : names2.push('')
	datas[0].value19 != undefined ? names2.push('관광 운수업') : names2.push('')
	datas[0].value20 != undefined ? names2.push('관광 쇼핑업(도매업 제외)') : names2.push('')
	datas[0].value21 != undefined ? names2.push('카지노업a') : names2.push('')
							
	var htmlTxtArray = ""
		
	var evenCheck = 0 // tr 한개에 2개의 td를 넣는다
	
	for(let i=0; i<names2.length; i++){
		if(names2[i] != ''){
			if(i+1 != names2.length){
				if(evenCheck == 0){
					htmlTxtArray += "<tr><td><span>"+names2[i]+" : {value"+(i+1)+"}"+divVal +"</span></td> "
					evenCheck++
				}else{
					htmlTxtArray += "<td><span style='margin-left: 50px'> "+names2[i] +" : {value"+(i+1)+"}"+divVal+"</span></td></tr>"
					evenCheck = 0
				}
			}else{
				if(i%2 > 0){
					htmlTxtArray += "<tr><td><span>"+names2[i]+" : {value"+(i+1)+"}"+divVal +" </span></td></tr>"
				}else{
					htmlTxtArray += "<td><span style='margin-left: 50px'> "+names2[i] +" : {value"+(i+1)+"}"+divVal+"</span></td></tr>"
				}
				
			}
		}
	}
			
	var htmlCount = 0
	
	let colorList = injeColor.slice();
	
	for(let i=0; i<names2.length; i++){
		if(names2[i] != ''){
			var series = chartReg[chartId].series.push(new am4charts.LineSeries());
		    var colorVal = colorList.shift();
		    if(htmlCount == 0){ //한 개 라인에서 전체 데이터를 툴팁으로 출력하므로 다른 라인에서 중복출력되지 않도록 방지
		    	series.tooltipHTML = "<h3>{category}"+ymDiv+ " :</h3>" +
		    			"<table style='border-spacing: 5px; border-collapse : seperate'; background-color : blue>" +
		    			htmlTxtArray
		    			"</table>";
		    	series.tooltipFormat = 
		    		//"<button type='button' class='info-btn' style='' >i</button>" +
		    		"<h3>{category}년 :</h3>" +
		    		"<table style='border-spacing: 5px; border-collapse : seperate'>" +
		    			htmlTxtArray +
		    		"</table>"; 
		    	htmlCount++
		    }
		     
		    series.dataFields.valueY = "value"+(i+1);
		    series.dataFields.categoryX = "category";
		    series.fill = colorVal;
		    series.stroke = colorVal;
		    series.name = names2[i];
		    series.pIndex = (i+1);
		    series.tooltipContainer.visible = false ;
		    
		    /*series1.tooltipHTML = "<span>{category}</span> </br>" +
		    		"<span>{sidoNm} {sggNm} 관광소비액 : {value1}백만원</span></br>" +
		    		"<span>(전국 관광소비 대비 {value3}%)</span></br>" +
		    		"<span>전국 관광 소비액 : {value2}백만원</span></br>";*/
		    
		    series.strokeWidth = 2;
		// series3.tensionX = 0.7; //성능(곡선)
		    series.yAxis = valueAxis1;
		    
		    var bullet = series.bullets.push(new am4charts.CircleBullet());
		    bullet.circle.radius = 3;
		    bullet.circle.strokeWidth = 2;
		    bullet.hoverOnFocus = true;
		    
//		    series.tooltip.adapter.add("dy", function (dy, ev) {
//	        	return ev.pixelY-320; 
//	        });
		    
		}
		
	}
	
    
 
    
    
    
    
    // Add Cursor
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    
    // Add TollTip Custom 
    chartReg[chartId].cursor.events.on('hidden', function(ev){
    	//console.log('hiden');
    	$("#"+chartInfoId).css('display', 'none');
    });
    chartReg[chartId].cursor.events.on('cursorpositionchanged', function(ev){ 
    	
    	if( typeof chartReg[chartId].series !== 'undefined' ){
	    	
    		var html = ""
	    	chartReg[chartId].series.each(function(items){
	    		
		    	var dataItem = categoryAxis.getSeriesDataItem( items, categoryAxis.toAxisPosition( chartReg[chartId].cursor.xPosition), true);
		    	var fieldNm = "value" + items.pIndex;
		    	
		    	if( typeof dataItem != "undefined" ){
		    		if( typeof items.tooltipFormat != 'undefined' ){
			    		html = items.tooltipFormat;
			    		//console.log('lineSeries_Inst3 (htmlFormat) >> ', html );
			    		
			    		html = html.replace( "{category}", dataItem['categoryX'] );
			    		html = html.replace( "{"+fieldNm+"}", 
			    				chartReg[chartId].numberFormatter.format( dataItem['valueY'] )
			    		);
			    		//html = html.replace( "{color"+items.pIndex+"}", items.fill );
			    	} else {
			    		html = html.replace( "{"+fieldNm+"}", 
			    				chartReg[chartId].numberFormatter.format( dataItem['valueY'] )
			    		);
			    		//html = html.replace( "{color"+items.pIndex+"}", items.fill );
			    	}
		    	}
		    	//console.log( fieldNm, html, dataItem['valueY'], dataItem['categoryX'], items.name );
		    	//console.log( dataItem );
	    	});
	    	//console.log( "lineSeries_Inst3 (replace All htmll) >> ", html );
	    	
	    	$("#"+chartInfoId).css('display', 'block');
	    	$("#"+chartInfoId).html(html);
	    	
    	}
    });
    
    // Add legend
    /* 범례 우측 */
    /*chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "right";
    chartReg[chartId].legend.scrollable = true;
    chartReg[chartId].legend.marginTop = 0;
    chartReg[chartId].legend.fontSize = 12;
    */
    
    /* 범례 하단 */
    /*chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "bottom";
    chartReg[chartId].legend.maxColumns = 9;
    chartReg[chartId].legend.marginBottom = -50;
    chartReg[chartId].legend.fontSize = 12;*/
    var legendContainer;
    if(chartId == "chart_06"){
    	legendContainer = am4core.create("legendDiv_06", am4core.Container);
    }else if(chartId == "chart_07"){
    	legendContainer = am4core.create("legendDiv_07", am4core.Container);
    }else if(chartId == "chart_14"){
    	legendContainer = am4core.create("legendDiv_14", am4core.Container);
    }else if(chartId == "chart_15"){
    	legendContainer = am4core.create("legendDiv_15", am4core.Container);
    }else if(chartId == "chart_28"){
    	legendContainer = am4core.create("legendDiv_28", am4core.Container);
    }else if(chartId == "chart_29"){
    	legendContainer = am4core.create("legendDiv_29", am4core.Container);
    } 
    
     
	legendContainer.width = am4core.percent(100);
	legendContainer.height = am4core.percent(100);
	
	chartReg[chartId].legend = new am4charts.Legend();
	chartReg[chartId].legend.fontSize = 10
	chartReg[chartId].legend.parent = legendContainer;
    
    /*
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "absolute";
    chartReg[chartId].legend.marginTop = 0;
    
    chartReg[chartId].legend.fontSize = 12;
    chartReg[chartId].legend.minX = 600;
    chartReg[chartId].legend.minY = -5000;
    
    chartReg[chartId].legend.contentAlign = "right";
    
    chartReg[chartId].legend.maxColumns = 3;
    */
    
    /*if (!isNull(legendAlign)) {
        chartReg[chartId].legend.contentAlign = legendAlign;
    }*/


    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;
// rangeTemplate.tick.disabled = false;
// rangeTemplate.tick.location = 0;
// rangeTemplate.tick.strokeOpacity = 0.6;
// rangeTemplate.tick.length = 60;
// rangeTemplate.grid.strokeOpacity = 0.5;
// rangeTemplate.label.tooltip = new am4core.Tooltip();
// rangeTemplate.label.tooltip.dy = -10;
// rangeTemplate.label.cloneTooltip = false;

    let bfValueGroup = "";
    let sCategory = "";
    let eCategory = "";
    $.each(datas, function (index, e){
        if (bfValueGroup == "") {
            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        } else if (bfValueGroup != e.valueGroup) {
            var range = categoryAxis.axisRanges.create();
            range.category = sCategory;
            range.endCategory = eCategory;
            range.label.text = bfValueGroup;
            range.label.dy = 15;
            range.label.truncate = true;
// range.label.fontWeight = "bold";
            range.label.tooltipText = bfValueGroup;

            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        }
        eCategory = e.category;
    });

    if (bfValueGroup != "") {
        var range1 = categoryAxis.axisRanges.create();
        range1.category = sCategory;
        range1.endCategory = eCategory;
        range1.label.text = bfValueGroup;
        range1.label.dy = 15;
        range1.label.truncate = true;
// range1.label.fontWeight = "bold";
        range1.label.tooltipText = bfValueGroup;
    }

	   // X축 라벨 겹치지 않게 처리
    /*var label = valueAxis2.renderer.labels.template;
    label.wrap = true;
    categoryAxis.events.on("sizechanged", function(ev){ 
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -30;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });   */     

    chartReg[chartId].events.on("ready", function(ev){

    	indicator.hide(0);
    	// 페인팅이 끝나면 차트 블럭을 보여줌
    	var el = document.getElementById("chart-box-chart1");
    	if (el != null) {
    		el.style.display = "block";
    	}
    	var el = document.getElementById("chart-box-chart2");
    	if (el != null) {
    		el.style.display = "block";
    	}
    	if (typeof main !== 'undefined'){
        	main.chart_init_04(); // 관광수입, 관광지출, 관광수지 차트
        	main.chart_init_18(); // 업종별 소비금액 라인차트        		
    	} 

    });       
    // 파일다운로드
// fileDownLoad(chart);

//    chartReg[chartId].events.on("ready", function(ev){
//    	// 페인팅이 끝나면 차트 블럭을 보여줌
//    	var el = document.getElementById("chart-box-chart1");
//    	if (el != null) {
//    		el.style.display = "block";
//    	}
//    	var el = document.getElementById("chart-box-chart2");
//    	
//    	if (el != null) {
//    		el.style.display = "block";
//    	}
//		main.chart_init_02(); // 방한 외래관광객 3
//		main.chart_init_03(); // 국민 해외관광객 4
//    });       
    
	chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
	});
	
    return chartReg[chartId];
}

function stackChart_Inst(chartId, data, divVal, titleName){ 
    
	// am4core.useTheme(am4themes_animated);
	/*var maxValue = 0;
	var axsValue = 0;
	var stdValue = 0;
	// 테이터 그룹별 구성
	$.each(data, function (index, item)
	{
		maxValue += parseFloat(item.value2)
		maxValue += parseFloat(item.value3)
		maxValue += parseFloat(item.value4)
		stdValue++
//		if(( item.value1+item.value2+item.value3+item.value4) >= maxValue) {
//	    	maxValue = item.value1+item.value2+item.value3+item.value4;
//	    }     	
	});	    
	var length = Math.ceil(maxValue).toString().length;
	for (var i = 1; i < length; i++) { 
	   	stdValue = stdValue;
	}
	//maxValue = Math.ceil(maxValue / parseInt(stdValue))*stdValue;  	
	
	maxValue = (maxValue/stdValue)+5 */
	
	var maxValue = 0;
	
	for(let i=0; i<data.length; i++){
		if(parseFloat(data[i].value1) + parseFloat(data[i].value2) > maxValue){
			maxValue = parseFloat(data[i].value1) + parseFloat(data[i].value2)
		}
	}
	
	var chart = am4core.create(chartId, am4charts.XYChart);
    
	chart.data = data; 
	var categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.renderer.minGridDistance = 30;

	var valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
	valueAxis.min = 0;
	valueAxis.max = maxValue;	
	//valueAxis.strictMinMax = true;
	valueAxis.calculateTotals = true;
	valueAxis.renderer.minWidth = 50;
	valueAxis.title.text = "종사자 수(명)"
	  
	var series1 = chart.series.push(new am4charts.ColumnSeries());
	series1.columns.template.width = am4core.percent(80);
	series1.columns.template.tooltipHTML = "<h3>{category}년</h3>" +
			"<span>개인사업자 " +divVal[0]+ " 종업원 수 : {value1}"+divVal[1]+"  <span></br>" +
			"<span>법인사업자 " +divVal[0]+ " 종업원 수 : {value2}"+divVal[1]+" </span>" +
			""; 
	;
	series1.name = "개인사업자";
	series1.dataFields.categoryX = "category";
	series1.dataFields.valueY = "value1";
//	series1.dataFields.valueYShow = "totalPercent";
	series1.dataItems.template.locations.categoryX = 0.5;
	series1.stacked = true;
	series1.tooltip.pointerOrientation = "vertical";
	series1.stroke = '#43b8e4';
	series1.fill = '#43b8e4';  
		
	var series2 = chart.series.push(new am4charts.ColumnSeries());
	series2.columns.template.width = am4core.percent(80);
	series2.columns.template.tooltipHTML = "<h3>{category}년</h3>" +
			"<span>개인사업자 " +divVal[0]+ " 종업원 수 : {value1}"+divVal[1]+"  <span></br>" +
			"<span>법인사업자 " +divVal[0]+ " 종업원 수 : {value2}"+divVal[1]+" </span>" +
			""; 
	;
	series2.name = "법인사업자";
	series2.dataFields.categoryX = "category";
	series2.dataFields.valueY = "value2";
//	series2.dataFields.valueYShow = "totalPercent";
	series2.dataItems.template.locations.categoryX = 0.5;
	series2.stacked = true;
	series2.tooltip.pointerOrientation = "vertical";
	series2.stroke = '#ff8549';
	series2.fill = '#ff8549'; 
	  
	// Legend
	chart.legend = new am4charts.Legend();	
	var markerTemplate = chart.legend.markers.template;// legend 사이즈
	markerTemplate.width = 10;
	markerTemplate.height = 10;
	chart.legend.fontSize = 14;
	// fileDownLoad(chart);
		
	chartReg[chartId] = chart
	
	return chartReg[chartId];
}
function barSeries_Inst3(chartId, data, divVal, legend, valueTitles){ 
    
	// am4core.useTheme(am4themes_animated);
	/*var maxValue = 0;
	var axsValue = 0;
	var stdValue = 0;
	// 테이터 그룹별 구성
	$.each(data, function (index, item)
	{
		maxValue += parseFloat(item.value2)
		maxValue += parseFloat(item.value3)
		maxValue += parseFloat(item.value4)
		stdValue++
//		if(( item.value1+item.value2+item.value3+item.value4) >= maxValue) {
//	    	maxValue = item.value1+item.value2+item.value3+item.value4;
//	    }     	
	});	    
	var length = Math.ceil(maxValue).toString().length;
	for (var i = 1; i < length; i++) { 
	   	stdValue = stdValue;
	}
	//maxValue = Math.ceil(maxValue / parseInt(stdValue))*stdValue;  	
	
	maxValue = (maxValue/stdValue)+5 */
	
	
	var chart = am4core.create(chartId, am4charts.XYChart);
    
	chart.data = data; 
	var categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.renderer.minGridDistance = 30;
    
	var valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
	valueAxis.min = 0;
	//valueAxis.max = maxValue;	
	//valueAxis.strictMinMax = true;
	valueAxis.calculateTotals = true;
	valueAxis.renderer.minWidth = 50;
	valueAxis.title.text = valueTitles[0]
	  
	var series1 = chart.series.push(new am4charts.ColumnSeries());
	series1.columns.template.width = am4core.percent(80);
	series1.columns.template.tooltipHTML = "<h3>{category}년</h3>" +
			"<span>"+legend+" "+ divVal +" "+valueTitles[1]+"  : {value1}"+valueTitles[2]+"  <span></br>" +
			""; 
	;
	series1.name = legend;
	series1.dataFields.categoryX = "category";
	series1.dataFields.valueY = "value1";
//	series1.dataFields.valueYShow = "totalPercent";
	series1.dataItems.template.locations.categoryX = 0.5;
	series1.stacked = true;
	series1.tooltip.pointerOrientation = "vertical";
	series1.stroke = '#43b8e4';
	series1.fill = '#43b8e4';  
	
	  
	// Legend
	chart.legend = new am4charts.Legend();	
	var markerTemplate = chart.legend.markers.template;// legend 사이즈
	markerTemplate.width = 10;
	markerTemplate.height = 10;
	chart.legend.fontSize = 14;
	// fileDownLoad(chart);
		
	chartReg[chartId] = chart
	
	return chartReg[chartId];
}

function lineBarSeries7(chartId, data, limit, titles, names, legendAlign)
{
//	console.log('data', data);
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
        noDataChartMsg(chartId);
        return;
    }

    var pattern = new am4core.LinePattern();
    pattern.width = 5;
    pattern.height = 5;
    pattern.stroke = am4core.color("#43b8e4");
    pattern.strokeWidth = 2;
    pattern.rotation = 45;
    pattern.fill = am4core.color("#43b8e4");
    //data = mergeRows(data, ['category']); // 카테고리로 값을 합침

    // 공통역역
// am4core.useTheme(am4themes_animated);
    
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
    chartReg[chartId].paddingBottom = 50;
    chartReg[chartId].tooltip.label.wrap = false;
// chartReg[chartId]svgContainer.autoResize = true;
// chartReg[chartId].svgContainer.measure();
 
    // ---------------------------------------------값별
	// 버튼------------------------------------------------------------
    var valueSet = new Set();

    // min max
    var maxValue = 0;
    var axsValue = 0;
    var stdValue = 0;
    
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
    	if (item.value1 >= maxValue) {
    		maxValue = item.value1;
    	} 
    	if (item.value2 >= maxValue) {
    		maxValue = item.value2;
    	} 
    	
        valueSet.add(item.valueGroup);
    });
    
    // 최대값(y축 최대길이)
    axsValue = (parseInt(maxValue / stdValue)+1)*stdValue;
	
    // 버튼컨테이너추가
    var valueBtnCont = addButtoncontainer(chartReg[chartId], "top");

    var buttons = new Array();

    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.fontSize = 12;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가
//    categoryAxis.adapter.add("tooltipText", null) // 이벤트추가

    // Y축에 값을 넣는다
    var valueAxis1 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis1.tooltip.disabled = true;
    valueAxis1.min = 0;
    if (!isNull(titles) && titles.length >= 1 && !isNull(titles[0])) {
        valueAxis1.title.text = titles[0];
    }
//    valueAxis1.strictMinMax = true;
//    valueAxis.min = -100;
    valueAxis1.max = axsValue;
    
    
 // 차트 축 단위 설정
//    valueAxis1.numberFormatter = new am4core.NumberFormatter();
//    valueAxis1.numberFormatter.numberFormat = '#a';
//    valueAxis1.numberFormatter.bigNumberPrefixes = [
//		 {number:1e+4,  suffix:'만'}
//	];
    var valueAxis2 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis2.tooltip.disabled = true;
    valueAxis2.renderer.opposite = true;
    valueAxis2.renderer.grid.template.disabled = true;
    if(limit){
    	valueAxis2.min = 0;
    	valueAxis2.max = 500;
    }
    if (!isNull(titles) && titles.length >= 2 && !isNull(titles[1])) {
        valueAxis2.title.text = titles[1];
    }
// let names = ['현재기준','전년동기','증감률'];
// let color = ['#ff6867','#477cd1','#53b9a1'];
    // 첫번째 컬럼을 넣는다
    var ymDiv = ""
    if(data[0].realName.length == 4){
    	ymDiv = '년'
    }	
    var columnSeries1 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
    columnSeries1.columns.template.width = am4core.percent(80); // 두께
    columnSeries1.dataFields.valueY = "value1";
    columnSeries1.dataFields.categoryX = "category";
    columnSeries1.yAxis  =  valueAxis1;
    columnSeries1.fill   = '#43b8e4';
    columnSeries1.stroke = '#43b8e4';
    columnSeries1.name = names.shift();
    columnSeries1.tooltipHTML = "<h3>{realName}"+ ymDiv + " : </h3>" +
    		"관광매출액 : {value1}천원 </br>" +
    		"관광매출액 전년대비 증감률 : {value2}% </br>" +
    		"";
    //columnSeries1.tooltipText = "{valueY.value}[/]";
    //columnSeries1.hoverOnFocus = true;
//    columnSeries1.columns.template.tooltipHTML = "{valueY.value}";

    //columnSeries1.tooltipText = "{realName}\n올해 : {value1}건\n 전년동기 : {value2}건\n전년 대비 증감률 : {value3} %";
	//series2.columns.template.tooltipText = "{name}: {valueY}명\n{valueY.totalPercent.formatNumber('#.00')}%";

    //columnSeries1.columns.template.hoverOnFocus = true;
  
   
    var series1 = chartReg[chartId].series.push(new am4charts.LineSeries());
    // series1.dataFields.dateX = "date";
    series1.dataFields.valueY = "value2";
    series1.dataFields.categoryX = "category";
    series1.fill = '#ff8549';
    series1.stroke = '#ff8549';
    series1.name = names.shift();
    //series1.tooltipText = "{valueY.value}[/]";'
    
    series1.strokeWidth = 2;
// series1.tensionX = 0.7; //성능(곡선)
    series1.yAxis = valueAxis2;

    var bullet1 = series1.bullets.push(new am4charts.CircleBullet());
    bullet1.circle.radius = 3;
    bullet1.circle.strokeWidth = 2;
    //bullet3.tooltipText = "{valueY.value}[/]";
    //bullet3.hoverOnFocus = true;
    
    // Add Cursor
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    // Add legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "bottom";
    chartReg[chartId].legend.marginTop = 20;
    if (!isNull(legendAlign)) {
        chartReg[chartId].legend.contentAlign = legendAlign;
    }

    var chart_data = mergeRows(data, ['category']);

    if(typeof cbDataChanged != 'undefined' && cbDataChanged != null)
    {
        cbDataChanged(chart_data);
    }

    var datas = new Array(); // reference가 공유되기 때문에 복제를 해준다

    $.each(chart_data, function (index, item)
    {
        let ele = {};
        const yms = item.realName.split(' ');

        ele.category   = item.category;           // 축
        if (yms.length >= 2) {
            ele.realName   = yms[1];
            ele.valueGroup   = yms[0];
        } else {
            ele.realName   = item.realName;
            ele.valueGroup   = item.realName;
        }
        ele.realName   = item.realName;
        ele.valueGroup   = item.realName;
        ele.value1      = item.value1;             // 값
        ele.value2      = item.value2;             // 값
        datas.push(ele);
    });
    chartReg[chartId].data = datas;

    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;
// rangeTemplate.tick.disabled = false;
// rangeTemplate.tick.location = 0;
// rangeTemplate.tick.strokeOpacity = 0.6;
// rangeTemplate.tick.length = 60;
// rangeTemplate.grid.strokeOpacity = 0.5;
// rangeTemplate.label.tooltip = new am4core.Tooltip();
// rangeTemplate.label.tooltip.dy = -10;
// rangeTemplate.label.cloneTooltip = false;

    let bfValueGroup = "";
    let sCategory = "";
    let eCategory = "";
    $.each(datas, function (index, e){
        if (bfValueGroup == "") {
            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        } else if (bfValueGroup != e.valueGroup) {
            var range = categoryAxis.axisRanges.create();
            range.category = sCategory;
            range.endCategory = eCategory;
            range.label.text = bfValueGroup;
            range.label.dy = 15;
            range.label.truncate = true;
// range.label.fontWeight = "bold";
            range.label.tooltipText = bfValueGroup;

            //bfValueGroup = e.valueGroup;
            sCategory = e.category;
        }
        eCategory = e.category;
    });

    if (bfValueGroup != "") {
        var range1 = categoryAxis.axisRanges.create();
        range1.category = sCategory;
        range1.endCategory = eCategory;
        range1.label.text = bfValueGroup;
        range1.label.dy = 15;
        range1.label.truncate = true;
// range1.label.fontWeight = "bold";
        range1.label.tooltipText = bfValueGroup;
    }

	   // X축 라벨 겹치지 않게 처리
    var label = valueAxis2.renderer.labels.template;
    label.wrap = true;
    categoryAxis.events.on("sizechanged", function(ev){ 
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -30;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });            
    
    // 파일다운로드
// fileDownLoad(chart);
    chartReg[chartId].events.on("ready", function(ev){
    	indicator.hide(0);
    	if (chartId == "chart_03") {
    	   	// 페인팅이 끝나면 차트 블럭을 보여줌
        	var el = document.getElementById("chart-box-chart6");
        	if (el != null) {
        		el.style.display = "block";
        	}
        	var el = document.getElementById("chart-box-chart7");
        	if (el != null) {
        		el.style.display = "block";
        	}
//    		main.chart_init_08(main.param); // 체류형
//    		main.chart_init_12(main.param); // 체류형 확장  		
    	}
     }); 
    
    return chartReg[chartId];
}

function barSeriesPivotInst(chartId, data, axixTitle, titleName, pHeight) {
	rmLoading(chartId);
	//am4core.useTheme(am4themes_animated);

	if (typeof chartReg[chartId] !== 'undefined'){
		chartReg[chartId].dispose();
	}
    // min max
    var maxValue = 0;
    var axsValue = 0;
    var stdValue = '1';
    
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
    // 데이터의 크기가 없으면 그리지 않는다
    if (isNull(data) || data.length == 0) {
// noDataChartMsg(chartId);
        return;
    } 
    
    data = mergeRows(data, [ 'lineGroup', 'category', 'valueGroup' ]); // 카테고리로
	
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    if (pHeight != null) {
    	chartReg[chartId].height = am4core.percent(pHeight);	
    }
    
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
       // if (item.valueGroup == "외부방문자(b+c)" || item.valueGroup == "전체지출액(a+b+c)" || item.valueGroup == '전체') {
            list.push(item);
      //  }
    });
    var cData = mergeLineGroupData(list);
    // var cData = data;
    chartReg[chartId].data = cData;
 
    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 20;
    categoryAxis.dataItems.template.text = "{realName}";
//    categoryAxis.adapter.add("tooltipText", function(tooltipText, target) {
//        return categoryAxis.tooltipDataItem.dataContext.realName;
//    }) // 이벤트추가
    categoryAxis.fontSize = 12;

    var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis.tooltip.disabled = true;
    valueAxis.numberFormatter = new am4core.NumberFormatter();
/*	 valueAxis.numberFormatter.numberFormat = '#,##a';
	 valueAxis.numberFormatter.bigNumberPrefixes = [
		 {number:1e+3,  suffix:' k'}
//		,{number:1e+8,  suffix:' 억'}
//		,{number:1e+12, suffix:' 조'}
	];*/
	valueAxis.fontSize = 12;
    valueAxis.tooltip.disabled = true;
//    valueAxis.min = 0;
//    valueAxis.max = maxValue;    
//    if (!isNull(axixTitle)) {
//        valueAxis.title.text = axixTitle;
//        valueAxis.title.fontSize = 13;
//    }
    valueAxis.title.text = axixTitle;
    
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
// chartReg[chartId].cursor.maxTooltipDistance = -1;
    
    var lineSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function(index, item) { 
        lineSet.add(item.lineGroup);
    });
    
    let color1 = injeColor.slice();
    let color2 = injeColor.slice();
    let color3 = injeColor.slice();
    var iloop = 0;
    
    lineSet.forEach(function(index, item) {
    	iloop++;
    	
        var series = chartReg[chartId].series.push(new am4charts.ColumnSeries());
        // series.dataFields.dateX = "date";
        series.dataFields.categoryX = "category";
        series.dataFields.valueY = "value" + item;
        
        var colorVal = color2.shift()
        
        series.yAxis = valueAxis;
        series.fill = colorVal
        series.stroke = colorVal
        series.name = item;
        if(iloop == 1){
        	//series.tooltipHTML='zzzz'
        }
        
        /*series.tooltip.label.fill = am4core.color("#000000");
        series.stroke = color2.shift();
        
        
        series.tooltip.getFillFromObject = false;
        series.tooltip.background.fill = color3.shift();
        */
       
    });
    
      // legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "bottom";
    chartReg[chartId].legend.marginBottom = 0; 
    chartReg[chartId].legend.fontSize = 14;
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
    
    
    chartReg[chartId].events.on("ready", function(ev){
    	valueAxis.start = 0;
    	valueAxis.end = 1;
    }); 	
    // 파일다운로드
    //fileDownLoad(chart);

    // 차트 공통
    // commonLoad(chart);

    return chartReg[chartId];
}

function tursmInstPieChart(chartId, list, legendAlign, txt, unit){   
	
	rmLoading(chartId);
	//데이터의 크기가 없으면 그리지 않는다
//	if(isNull(list) || list.length == 0)
//    {
//		noDataChartMsg(chartId);
//	    return;
//	}
	
	//am4core.createDeferred( function(){
		var el = document.getElementById(chartId);
		if (el != null) {
			el.style.display = "block";
			el.classList.add("loading");
		}
	    // 데이터의 크기가 없으면 그리지 않는다
	    if(isNull(list) || list.length == 0)
	    {
	    	rmLoading(chartId);
	        noDataChartMsg(chartId);
	        return;
	    }
		
		maybeDisposeChart(chartId);
		chartReg[chartId] = am4core.create(chartId, am4charts.PieChart);
	//	return chartReg[chartId];
	//}).then(function(chart){});
	//chartReg[chartId].dispatchImmediately('ready');
	    
	//chartReg[chartId] = am4core.create(chartId, am4charts.PieChart);
	var chartData = mergeRows(filterPieData(list), ['realName'], false);
	$.each(chartData, function(i, item){
		item.color = am4core.color(chartColors[i]);
	});
	
	chartReg[chartId].data = chartData;
	//console.log( " chartReg[" + chartId +"] chartData  >> ", chartData);
	chartReg[chartId].innerRadius = am4core.percent(40);
	
	var series = chartReg[chartId].series.push(new am4charts.PieSeries());
	series.scale = '0.8'
	series.dataFields.value    = "value1";
	series.dataFields.category = "realName";
	series.dataFields.realName = "category";
	
	// Custom Legend 
	series.events.on("datavalidated", function(ev){
		
		//console.log( " chartReg[" + chartId +"] series datavalidated call");
		
		ev.target.slices.each(function(slice){
//			console.log( " chartReg[" + chartId +"] series  datavalidated foreach");
//			console.log( slice.dataItem );
//			console.log( slice.dataItem.value );
			if( (slice.dataItem.realName).toString().includes('제외 전체 산업') ){
			//if( slice.dataItem.index == 1 ){	
				slice.dataItem.legendDataItem.hide();
				slice.dataItem.legendDataItem.dispose();
//				slice.dataItem.legendDataItem.component.contentHeight = 0;
//				slice.dataItem.legendDataItem.component.contentWidth = 0;
				
				/*if (typeof slice.dataItem.legendDataItem !== 'undefined'){
					slice.dataItem.legendDataItem.dispose();
				}*/
			}
			
		});
		
	});
	// (End) Custom Legend
	
	series.slices.template.propertyFields.fill = "color";
	series.labels.template.disabled = true;
	series.ticks.template.disabled = true;
//	series.slices.template.tooltipText = '{category} : {value1}%({value2}%)';
	
	if(list[0].value2 != 0){
		series.slices.template.tooltipHTML = "<span> 전체 산업 "   + txt + " : {value3}"+ unit +" </span> </br>" +
		"<span> {category} "   + txt + " : {value1}"+unit +" </span> </br>" +
		"<span>전체 산업 대비 {category} " + txt + " 비율 : {value2}% </span>";
		series.slices.template.hoverOnFocus = true;
		series.hiddenState.properties.opacity    = 1;
		series.hiddenState.properties.endAngle   = -90;
		series.hiddenState.properties.startAngle = -90;
	}else{
		series.slices.template.tooltipHTML = "<span> 전체 산업 "   + txt + " : {value3}"+ unit +" </span> </br>" +
		"<span> {category} "   + txt + " : {value1}"+unit +" </span> </br>" +
		"";
		series.slices.template.hoverOnFocus = true;
		series.hiddenState.properties.opacity    = 1;
		series.hiddenState.properties.endAngle   = -90;
		series.hiddenState.properties.startAngle = -90;
	}
	
	   
	chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "bottom";
    chartReg[chartId].legend.marginTop = 0;
    chartReg[chartId].legend.marginBottom = 30;
    //chartReg[chartId].legend.paddingLeft = 110;
    chartReg[chartId].legend.fontSize = 12;
    chartReg[chartId].legend.valueLabels.template.disabled = true;
    chartReg[chartId].legend.itemContainers._template.clickable = false;
    chartReg[chartId].legend.itemContainers._template.focusable = false;
    
    if (!isNull(legendAlign)) {
        //chartReg[chartId].legend.contentAlign = legendAlign;
    }
    
	/* let marker = chartReg[chartId].legend.markers.template
	marker.width = 15;
	marker.height = 15;*/
	
	chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
		
		series.dispatchImmediately('datavalidated');
		//chartReg[chartId].zoomOutButton.dispatchImmediately('hit');
	});
    
    return chartReg[chartId];
}

function lineSeries_Inst999(chartId, data, axixTitle, titleName, pHeight) { // 피봇 라인 차트 일반 라인 차트 전환
	rmLoading(chartId);
	//am4core.useTheme(am4themes_animated);

	if (typeof chartReg[chartId] !== 'undefined'){
		chartReg[chartId].dispose();
	}
    // min max
    var maxValue = 0;
    var axsValue = 0;
    var stdValue = '1';
    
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
    // 데이터의 크기가 없으면 그리지 않는다
    if (isNull(data) || data.length == 0) {
// noDataChartMsg(chartId);
        return;
    } 
    data = mergeRows(data, [ 'lineGroup', 'category', 'valueGroup' ]); // 카테고리로
																		// 값을 합침
    
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    if (pHeight != null) {
    	chartReg[chartId].height = am4core.percent(pHeight);	
    }
    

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
       // if (item.valueGroup == "외부방문자(b+c)" || item.valueGroup == "전체지출액(a+b+c)" || item.valueGroup == '전체') {
            list.push(item);
      //  }
    });
    var cData = mergeLineGroupData(list);
    // var cData = data;
    chartReg[chartId].data = cData;
 
    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 20;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.tooltip.disabled = true
//    categoryAxis.adapter.add("tooltipText", function(tooltipText, target) {
//        return categoryAxis.tooltipDataItem.dataContext.realName;
//    }) // 이벤트추가
    categoryAxis.fontSize = 12;

    var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis.tooltip.disabled = true;
    valueAxis.numberFormatter = new am4core.NumberFormatter();
/*	 valueAxis.numberFormatter.numberFormat = '#,##a';
	 valueAxis.numberFormatter.bigNumberPrefixes = [
		 {number:1e+3,  suffix:' k'}
//		,{number:1e+8,  suffix:' 억'}
//		,{number:1e+12, suffix:' 조'}
	];*/
	valueAxis.fontSize = 12;
    valueAxis.tooltip.disabled = true;
//    valueAxis.min = 0;
//    valueAxis.max = maxValue;    
//    if (!isNull(axixTitle)) {
//        valueAxis.title.text = axixTitle;
//        valueAxis.title.fontSize = 13;
//    }
    valueAxis.title.text = axixTitle;
    
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
// chartReg[chartId].cursor.maxTooltipDistance = -1;
    
    var lineSet = new Set();
    var lineSet2 = new Set();
    // 테이터 그룹별 구성
    $.each(data, function(index, item) { 
        lineSet.add(item.lineGroup);
        lineSet2.add(item.category)
    });
    
    
    let color1 = injeColor.slice();
    let color2 = injeColor.slice();
    let color3 = injeColor.slice();
    var iloop = 0;
    lineSet.forEach(function(index, item) {
    	
    	iloop++;
        var series = chartReg[chartId].series.push(new am4charts.LineSeries());
        // series.dataFields.dateX = "date";
        series.dataFields.categoryX = "category";
        series.dataFields.valueY = "value" + item;
        
        
        series.yAxis = valueAxis;
        series.tooltipHTML = item+":<span> {valueY.value}원 </span>" +
		"" ;
        series.tooltip.label.fill = am4core.color("#000000");
        series.stroke = color2.shift();
        series.strokeWidth = 2;
        series.name = item;
        
        /*var bullet = series.bullets.push(new am4charts.CircleBullet());
        bullet.circle.radius = 2;
        bullet.circle.strokeWidth = 1;
        bullet.circle.fill = color1.shift();
        bullet.tooltipText = item+": {valueY.value}";
        bullet.hoverOnFocus = true;*/
        
        series.tooltip.getFillFromObject = false;
        series.tooltip.background.fill = color3.shift();
        
        var bullet = series.bullets.push(new am4charts.Bullet());
        bullet.tooltipText = item+": {valueY.value}";
        bullet.hoverOnFocus = true;
        
        var image = bullet.createChild(am4core.Image);
        image.href = "/images/portal/icon/bullet"+iloop+".svg"
        image.width = 20;
        image.height = 20;
        
        image.horizontalCenter = "middle";
        image.verticalCenter = "middle";
        image.filters.push(new am4core.DropShadowFilter());
    });

    
      // legend
//    chartReg[chartId].legend = new am4charts.Legend();
//    chartReg[chartId].legend.position = "bottom";
//    chartReg[chartId].legend.marginBottom = 0; 
//    chartReg[chartId].legend.fontSize = 14;
    
    var legendContainer;
    if(chartId == "chart_06"){
    	legendContainer = am4core.create("legendDiv_06", am4core.Container);
    }else if(chartId == "chart_07"){
    	legendContainer = am4core.create("legendDiv_07", am4core.Container);
    }else if(chartId == "chart_14"){
    	legendContainer = am4core.create("legendDiv_14", am4core.Container);
    }else if(chartId == "chart_15"){
    	legendContainer = am4core.create("legendDiv_15", am4core.Container);
    }else if(chartId == "chart_28"){
    	legendContainer = am4core.create("legendDiv_28", am4core.Container);
    }else if(chartId == "chart_29"){
    	legendContainer = am4core.create("legendDiv_29", am4core.Container);
    } 
    
     
	legendContainer.width = am4core.percent(100);
	legendContainer.height = am4core.percent(100);
	
	chartReg[chartId].legend = new am4charts.Legend();
	chartReg[chartId].legend.fontSize = 10
	chartReg[chartId].legend.parent = legendContainer;
    
    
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
            row['value2' + item.lineGroup] = nvl(row['value2' + item.lineGroup]) * 1 + nvl(item.value2) * 1;
            row['value3' + item.lineGroup] = nvl(row['value3' + item.lineGroup]) * 1 + nvl(item.value3) * 1;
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
    
    
    chartReg[chartId].events.on("ready", function(ev){
    	valueAxis.start = 0;
    	valueAxis.end = 1;
    }); 	
    // 파일다운로드
    //fileDownLoad(chart);

    // 차트 공통
    // commonLoad(chart);

    return chartReg[chartId];
}

/*
 * 메뉴명 : 지역별 분석 > 지역별 현황 > 방문자기준 지역방문현황
 * 화면명 : 관광소비
 * 내   용 : 관광소비 추이 
 * 수정일 : 2024.03.20
 */
function stackChart_areavisit(chartId, data, titleName, param){
	// am4core.useTheme(am4themes_animated);
	var maxValue = 0;
	var axsValue = 0;
	var stdValue = 0;
	var visitNm = "";
	var localNm = "";	
	
	// 테이터 그룹별 구성
	$.each(data, function (index, item)
	{
		stdValue++		
	});
	
	var length = Math.ceil(maxValue).toString().length;
	for (var i = 1; i < length; i++) { 
	   	stdValue = stdValue;
	}
	
	for(let i=0; i<data.length; i++){
		var tempMaxValue = parseFloat(data[i].value2)+parseFloat(data[i].value3);
		if(tempMaxValue > maxValue){
			maxValue = tempMaxValue;
		}
	}	
	
	var chart = am4core.create(chartId, am4charts.XYChart);
    
	chart.data = data; 
	var categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.grid.template.location = 0;
	var valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
	valueAxis.numberFormatter = new am4core.NumberFormatter();
	valueAxis.numberFormatter.numberFormat = '#,##a';
	valueAxis.numberFormatter.bigNumberPrefixes = [
		{number:1e+3,  suffix:' k'}
		];
	valueAxis.min = 0;
	valueAxis.max = 100;
	valueAxis.calculateTotals = true;
	valueAxis.renderer.minWidth = 50;

	var series2 = chart.series.push(new am4charts.ColumnSeries());

	if(param.touDivCd == 3) {
		//외국인 선택시 localDvcdNm
		//series2.name = data[0].value1 + "인";
		series2.name = param.localDvcdNm + "인";
		visitNm = param.localDvcdNm + "인";
		localNm = "전체 외국인";
	}else {
		//내국인 선택시
		//series2.name = data[0].value1 + " 거주자";
		series2.name = param.localDvcdNm + " 거주자";
		visitNm = param.localDvcdNm + " 거주자";
		localNm = "전체 내국인";
	}
	
	// 방문자 거주지
	series2.columns.template.width = am4core.percent(80);	
	series2.columns.template.tooltipHTML = "<span>{category}</span>" +
	"<table style='text-align: center'>" +
	"<tr><td>" + localNm + "</td> <td>&nbsp{lyvalue2}" + "%" + "</td></tr>" +  //지역비율
	"<tr><td>" + visitNm + "</td> <td>&nbsp{lyvalue1}" + "%" + "</td></tr>" + //전체비율
	//"<tr><td>" + localNm + "</td> <td>&nbsp{value3}" + "천원" +"</td></tr>" +  //지역절대값
	//"<tr><td>" + visitNm + "</td> <td>&nbsp{value2}" + "천원" + "</td></tr>" + //전체절대값
	"</table>";	
	
	series2.dataFields.categoryX = "category";
	series2.dataFields.valueY = "lyvalue4";
	series2.dataItems.template.locations.categoryX = 0.5;
	series2.stacked = true;
	series2.tooltip.pointerOrientation = "vertical";
	series2.stroke = '#bbdfed';
	series2.fill = '#bbdfed';
	
	// 전체 외지인
	var series3 = chart.series.push(new am4charts.ColumnSeries());
	series3.columns.template.width = am4core.percent(80);
	series3.columns.template.tooltipHTML = "<span>{category}</span>" +
	"<table style='text-align: center'>" +
	"<tr><td>" + localNm + "</td> <td>&nbsp{lyvalue2}" + "%" + "</td></tr>" +
	"<tr><td>" + visitNm + "</td> <td>&nbsp{lyvalue1}" + "%" + "</td></tr>" +
//	"<tr><td>" + localNm + "</td> <td>&nbsp{value3}" + "천원" +"</td></tr>" +  //지역절대값
//	"<tr><td>" + visitNm + "</td> <td>&nbsp{value2}" + "천원" + "</td></tr>" + //전체절대값
	"</table>";
	
	series3.name = localNm;
	series3.dataFields.categoryX = "category";
	series3.dataFields.valueY = "lyvalue3";
	series3.dataItems.template.locations.categoryX = 0.5;
	series3.stacked = true;
	series3.tooltip.pointerOrientation = "vertical";
	series3.stroke = '#ffae86';
	series3.fill = '#ffae86';	
		
	// Legend
	chart.legend = new am4charts.Legend();	
	var markerTemplate = chart.legend.markers.template;// legend 사이즈
	markerTemplate.width = 10;
	markerTemplate.height = 10;
	chart.legend.fontSize = 14;
		
	chartReg[chartId] = chart
	
	return chartReg[chartId];
}

/*
 * 방문자기준 지역방문현황 - 방문 추이 외국인
 * */
function lineSeriesPivotRegion_areavisit(chartId, data, axixName , titleName, unitName, doneChkMap) {
	rmLoading(chartId);
	 
    // 데이터의 크기가 없으면 그리지 않는다
    if (isNull(data) || data.length == 0) {
    	rmLoading(chartId);
		if (typeof doneChkMap != 'undefined') {
			doneChkMap.set(chartId, true );
		}

        return;
    } 
    data = mergeRows(data, [ 'lineGroup', 'category']); // 카테고리로
																		// 값을 합침
    
    // min max
    var maxValue = 0;
    var axsValue = 0;
    var stdValue = '1';
    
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

		var el = document.getElementById(chartId);
		if (el != null) {
			el.style.display = "block";
			el.classList.add("loading");
		}
		
		maybeDisposeChart(chartId);
		chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
		chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
		if (typeof doneChkMap != 'undefined') {
			doneChkMap.set(chartId, true );
		}
		chartReg[chartId].zoomOutButton.dispatchImmediately('hit');
	});
 
    // 공통역역
  //am4core.useTheme(am4themes_animated);
  if(!isNull(titleName)){
	  var title = chartReg[chartId].titles.create();
	  title.text = "[bold font-size: 8]" + titleName;
	  title.textAlign = "middle";
  }

    var list = new Array();
    var templist = new Array();
    var ratelist = new Array();

    // 현재선택된 년도의 rows
    $.each(data, function(index, item) {
       // if (item.valueGroup == "외부방문자(b+c)" || item.valueGroup == "전체지출액(a+b+c)" || item.valueGroup == '전체') {
            list.push(item);
      //  }
    });
    var cData = mergeLineGroupData(list);
    // var cData = data;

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
	valueAxis.numberFormatter.bigNumberPrefixes = [
		 {number:1e+3,  suffix:' k'}
	];
	//valueAxis.fontSize = 13;	    
    //valueAxis.title.text = axixName;
    
    /*
     * 오른촉 x축에 표출 항목 추가 start
     */
    var valueAxis2 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
	valueAxis2.tooltip.disabled = true;
	valueAxis2.renderer.opposite = true;
	valueAxis2.renderer.grid.template.disabled = true;
	valueAxis2.min = 0;
    
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    
    var lineSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function(index, item) {
    	lineSet.add(item.lineGroup);    	
    });
    
    let color1 = injeColor.slice();
    let color2 = injeColor.slice();
    let color3 = injeColor.slice();
    
    //var iloop = 0;
    
    lineSet.forEach(function(index, item) {
    	//iloop++;
    	
    	var sColor = color3.shift();
    	var series = null;
    	var series3 = null;
    	
        if(item.indexOf("전체") == -1) {
        	/*
             * 오른촉 x축에 표출 항목 추가 start
             */
        	series3 = chartReg[chartId].series.push(new am4charts.LineSeries());
        	
        	series3.dataFields.categoryX = "category";
        	series3.dataFields.valueY = "value" + item;
        	series3.dataFields.rate = "value2" + item;
        	series3.yAxis = valueAxis2;
        	series3.tooltipText = item +": {valueY.value}" + " " + unitName + "({rate}%)";
            series3.tooltip.label.fill = am4core.color("#000000");
                    	
        	series3.fill = '#145d74';
        	series3.stroke = '#145d74';
        	series3.strokeWidth = 2;
        	series3.name = item;
        	
        	valueAxis2.title.text = item;
        	        	
        	var bullet3 = series3.bullets.push(new am4charts.CircleBullet());
        	bullet3.circle.radius = 3;
        	bullet3.circle.strokeWidth = 2;
        	bullet3.hoverOnFocus = true;
        } else {
        	series = chartReg[chartId].series.push(new am4charts.LineSeries());
        	
            series.dataFields.categoryX = "category";
            series.dataFields.valueY = "value" + item;
            series.dataFields.rate = "value2" + item;
            series.yAxis = valueAxis;
            series.tooltipText = item +": {valueY.value}" + " " + unitName + "({rate}%)";
            series.tooltip.label.fill = am4core.color("#000000");
                        
            series.fill = '#ff8549';
        	series.stroke = '#ff8549';
        	series.strokeWidth = 2;
        	series.name = item;
        	
        	valueAxis.title.text = item;
           
            series.tooltip.getFillFromObject = false;
            series.tooltip.background.fill = sColor;
            
            var bullet = series.bullets.push(new am4charts.CircleBullet());
            bullet.circle.radius = 3;
        	bullet.circle.strokeWidth = 2;
            bullet.hoverOnFocus = true;
            
            /*
            var image = bullet.createChild(am4core.Image);
            image.href = "/images/portal/icon/bullet"+iloop+".svg";
            image.width = 10;
            image.height = 10;
            
            image.horizontalCenter = "middle";
            image.verticalCenter = "middle";
            image.filters.push(new am4core.DropShadowFilter());
            */
        }        
    });
    

      // legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "bottom";
    chartReg[chartId].legend.marginBottom = 0; 
    chartReg[chartId].legend.fontSize = 14;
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
            row['value2' + item.lineGroup] = nvl(row['value2' + item.lineGroup]) * 1 + nvl(item.rate) * 1;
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

    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });    
    
    return chartReg[chartId];
}

function koreaMapChart_lodg(chartId, list,title,irdsRate)
{
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(list) || list.length == 0)
    {
        // 컨테이너 생성 
//        var container     = am4core.create(chartId, am4core.Container);
//        container.width   = am4core.percent(100);
//        container.height  = am4core.percent(100);

        // 컨테이너 내부에 차트생성 
        var chart = am4core.create(chartId, am4maps.MapChart); 
//        chart.height = am4core.percent(60);
        chart.valign = "middle";
//        chart.width  = am4core.percent(60);
        chart.align  = "middle"; 
        chart.geodata    = am4geodata_southKoreaLow; // 한국지도
        chart.projection = new am4maps.projections.Miller(); // 투사도

        // Create map polygon series
        var polygonSeries  = chart.series.push(new am4maps.MapPolygonSeries());
        // 위치를 20px만큼 위로 올림
        polygonSeries.dy   = -20;
        polygonSeries.dx   = -20;

        // Make map load polygon data (state shapes and names) from GeoJSON
        polygonSeries.useGeodata = true;
        polygonSeries.calculateVisualCenter = true;
    	
        return chart;
    }
    
    let excludeIds = [];
	excludeIds = excludeIdSidoSet( excludeIds, list ); // 제외 지역 처리 관련 공통 모듈 호출
    
    var bIrdsRate = true;
    if (typeof(irdsRate) != "boolean") {
    	if (typeof(irdsRate) == "undefined" || irdsRate.toLowerCase() == "true") {
        	bIrdsRate = true;
    	} else {
        	bIrdsRate = false;
    	}
    }  else {
    	bIrdsRate = irdsRate;
    }
    // 컨테이너 생성 
    var container     = am4core.create(chartId, am4core.Container);
    container.width   = am4core.percent(100);
    container.height  = am4core.percent(100);

    // 컨테이너 내부에 차트생성 
    var chart = container.createChild(am4maps.MapChart);
//    var chart = am4core.create(chartId, am4maps.MapChart); 
    chart.svgContainer.autoResize = false;
    //chart.height = am4core.percent(80);
    chart.valign = "middle";
    //chart.width  = am4core.percent(80);
    chart.align  = "middle"; 
    chart.geodata    = am4geodata_southKoreaLow; // 한국지도
    chart.projection = new am4maps.projections.Miller(); // 투사도
    
    // Create map polygon series
    var polygonSeries  = chart.series.push(new am4maps.MapPolygonSeries());
    // 위치를 20px만큼 위로 올림
    polygonSeries.dy   = -20;
    polygonSeries.dx   = -60;

    
    // Make map load polygon data (state shapes and names) from GeoJSON
    polygonSeries.useGeodata = true;
    polygonSeries.calculateVisualCenter = true;
    polygonSeries.exclude = excludeIds;
    
    // Set min/max fill color for each area
    polygonSeries.heatRules.push(
    {
        property: "fill",
        target: polygonSeries.mapPolygons.template,
        min: chart.colors.getIndex(0).brighten(1.5),
        max: chart.colors.getIndex(60).brighten(-0.7),
        logarithmic: true
    });
 
    // Configure series tooltip
    var polygonTemplate = polygonSeries.mapPolygons.template;
    polygonTemplate.nonScalingStroke = true;
    polygonTemplate.strokeWidth = 0.5;
    polygonTemplate.hoverOnFocus = true;
    polygonTemplate.tooltipPosition = 'fixed';
    
    chart.seriesContainer.draggable = false;
    chart.seriesContainer.resizeable = false;
    chart.chartContainer.wheelable = false;
    
    chart.seriesContainer.events.disableType("doublehit");
    chart.chartContainer.background.events.disableType("doublehit");

    var data = list; 
    // Data 입히기
    polygonSeries.data = data;
    
	var chartWorldMapData = data;
    // -------------------------------------------------------차트생성---------------------------------------------------    
	
	var imageSeriesKorMap = chart.series.push(new am4maps.MapImageSeries());
	imageSeriesKorMap.data = chartWorldMapData;
	imageSeriesKorMap.dataFields.value = "value";
	
	var imageTemplateKorMap = imageSeriesKorMap.mapImages.template;
	imageTemplateKorMap.nonScaling = true
	var rectInfo = imageTemplateKorMap.createChild(am4core.RoundedRectangle);
	rectInfo.verticalCenter = "middle";
	rectInfo.horizontalCenter = "middle";
	rectInfo.width = 6.5;
	rectInfo.height = 6.5;
	rectInfo.dx = -60;
	rectInfo.nonScalingStroke = true;
	rectInfo.cornerRadiusBottomLeft = 1;
	rectInfo.cornerRadiusBottomRight = 1;
	rectInfo.cornerRadiusTopLeft = 1;
	rectInfo.cornerRadiusTopRight = 1;
	rectInfo.fillOpacity = 0.7;
	rectInfo.fill =  am4core.color("#FFFFFF");
	rectInfo.stroke =  am4core.color("#939393");
	//rectInfo.strokeOpacity = 1;
	rectInfo.clickable = true;
	rectInfo.focusable = true; 

    // Create hover state and set alternative fill color
    var hs = polygonTemplate.states.create("hover");
// hs.properties.fill = am4core.color("#3c5bdc");//오버시 색상 
    polygonTemplate.adapter.add('tooltipText',function(text,target){
    	if(target.dataItem.value){
    		return '{label}';
    	}
    });
    
    polygonTemplate.hoverOnFocus = true;

	function localValuechang(ev){
		// 나중에 한곳에서 처리하도록 고쳐야 함.
		var localCode = ev.target.dataItem.dataContext.id.substr(3,2);
		var sidoNm = ev.target.dataItem.dataContext.sidoNm;
		citychanged = 1;		
		if (localCode == '50') {
			localCode  = '36';
		}
		if (localCode == '49') {
			localCode  = '50';
		}
		city = localCode;
		
		var tabDiv = getTabDivState();
		if ($('#tab1').hasClass('on') == true) {
    		tabDiv  = "1";
    	}
    	if ($('#tab2').hasClass('on') == true) {
    		tabDiv  = "2";
    	}
    	if ($('#tab3').hasClass('on') == true) {
    		tabDiv  = "3";
    	}		
    	$("#sggCd").val(localCode);
    	$("#sggNm").val(sidoNm);
		$("a[name=area-select1]").html(sidoNm);
		$("a[name=area-select2]").html(sidoNm);
		$("a[name=area-select3]").html(sidoNm);
		$("#area-select").text(sidoNm);
		funSrch(tabDiv);
		
	}	
	var evt_target;
	rectInfo.events.on("hit", function (ev)
    {
		if (evt_target != null){
			evt_target.strokeWidth = 1;
			evt_target.stroke =  am4core.color("#939393");			
		}
		
		evt_target = ev.target;
		
		ev.target.strokeWidth = 3;
		ev.target.stroke =  am4core.color("#3939FF");
		localValuechang(ev);
    });	
	polygonTemplate.events.on("hit", function (ev)
    {
		if (evt_target != null){
			evt_target.strokeWidth = 1;
			evt_target.stroke =  am4core.color("#939393");			
		}
		
		evt_target = ev.target;
		
		ev.target.strokeWidth = 3;
		ev.target.stroke =  am4core.color("#3939FF");
		localValuechang(ev);
    });	
	
	var label = imageTemplateKorMap.createChild(am4core.Label);
	label.text = "{label}";
	label.fontSize = 14;
	label.fontWeight = "500";
	label.fill = am4core.color("#505050");
//	label.verticalCenter = "bottom";
	label.hoverable = true;
	label.dy = bIrdsRate?-27:-17;
	label.dx = -60;
	label.horizontalCenter = "middle";
	label.nonScaling = true;
	label.interactionsEnabled = false;
	
	label.events.on("hit", function (ev)
    {    	
//		localValuechang(ev);
    });		
	var label2 = imageTemplateKorMap.createChild(am4core.Label);
	label2.text = "{value}";
	label2.fontSize = 11;
	label2.dy = bIrdsRate?2:12;
	label2.dx = -60;
	label2.fill = am4core.color("#505050");
	label2.verticalCenter = "middle";
	label2.horizontalCenter = "middle";
	label2.nonScaling = true;
	label2.events.on("hit", function (ev)
    {    	
//		localValuechang(ev);
    });
	label.dy = bIrdsRate?-27:-17;
	label.dx = -60;
	label.horizontalCenter = "middle";
	label.nonScaling = true;
	label.interactionsEnabled = false;
	
	label.events.on("hit", function (ev)
    {    	
//		localValuechang(ev);
    });		
	
	var label2 = imageTemplateKorMap.createChild(am4core.Label);
	label2.text = "{value}";
	label2.fontSize = 11;
	label2.dy = bIrdsRate?2:12;
	label2.dx = -60;
	label2.fill = am4core.color("#505050");
	label2.verticalCenter = "middle";
	label2.horizontalCenter = "middle";
	label2.nonScaling = true;
	label2.events.on("hit", function (ev)
    {    	
//		localValuechang(ev);
    });	
	label2.interactionsEnabled = false;
	if (bIrdsRate) {
	    var label3 = imageTemplateKorMap.createChild(am4core.Label);
		label3.text = "({mark}{per} %)";
		label3.fontSize = 11;
		label3.dy = 10;
		label3.dx = -60;
		label3.propertyFields.fill = "color"; //am4core.color("#FF0000");
		label3.horizontalCenter = "middle";
		//label3.stroke = am4core.color("#FF0000");
		label3.nonScaling = true;
		label3.events.on("hit", function (ev)
	    {    	
//			localValuechang(ev);
	    });	
		label3.interactionsEnabled = false;
	}
	
	label2.interactionsEnabled = false;
	if (bIrdsRate) {
	    var label3 = imageTemplateKorMap.createChild(am4core.Label);
		label3.text = "({mark}{per} %)";
		label3.fontSize = 11;
		label3.dy = 10;
		label3.dx = -60;
		label3.propertyFields.fill = "color"; //am4core.color("#FF0000");
		label3.horizontalCenter = "middle";
		//label3.stroke = am4core.color("#FF0000");
		label3.nonScaling = true;
		label3.events.on("hit", function (ev)
	    {    	
//			localValuechang(ev);
	    });	
		label3.interactionsEnabled = false;
	}
	var hoverState = rectInfo.states.create("hover");
	hoverState.properties.fillOpacity = 1;
	imageSeriesKorMap.heatRules.push({
	  target: rectInfo,
	  property: "scale",
	  min: 10,
	  max: 10,
	  dataField: "value"
	})
	
	
	// 전남광주통합특별시 사이즈 키움
	rectInfo.adapter.add("pixelWidth", function(pixelWidth, target) {
		if( target.dataItem && target.dataItem.dataContext){
			return target.dataItem.dataContext.id==='KR-12'? pixelWidth+1 : pixelWidth;
		}
		return pixelWidth;
	})
	
	
	// +Top -Bottom
	imageTemplateKorMap.adapter.add("latitude", function(latitude, target) {
		var polygon = polygonSeries.getPolygonById(target.dataItem.dataContext.id);
		if(polygon){
			
			// tmps = target.dataItem.dataContext.id.substr(3,2);
			let tmps = "";
			if(target.dataItem.dataContext.id){
				tmps = target.dataItem.dataContext.id.substr(3,2);
			}
			
			var addlat; 
		    switch(tmps){
		        case '11' : addlat = 0.1;     break; // 서울
		        case '12' : addlat = 0;     break; // 전남광주통합
		        case '26' : addlat = 0.2;     break; // 부산
		        case '27' : addlat = 0.2;     break; // 대구
		        case '28' : addlat = 0;   break; // 인천
		        case '29' : addlat = 0.08;   break; // 광주
		        case '30' : addlat = 0.1;   break; // 대전
		        case '31' : addlat = 0.5;     break; // 울산
		        case '41' : addlat = 0.7;  break; // 경기
		        case '43' : addlat = 0.33;  break; // 충북
		        case '44' : addlat = -0.1;  break; // 충남
		        case '46' : addlat = -0.24;   break; // 전남
		        case '47' : addlat = 0.4; break; // 경북
		        case '48' : addlat = -0.1; break; // 경남
		        case '50' : addlat = 0.2;      break; // 제주
		        case '36' : addlat = 0.48;    break; // 세종
		        case '51' : addlat = 0.5;   break; // 강원
		        case '52' : addlat = 0.12;   break; // 전북
		        default : 0;
		    } 
			
			return polygon.visualLatitude+addlat;
		}
		return latitude;
	})

	// -Left +Right	
	imageTemplateKorMap.adapter.add("longitude", function(longitude, target) {
		var polygon = polygonSeries.getPolygonById(target.dataItem.dataContext.id);
		if(polygon){
			// tmps = target.dataItem.dataContext.id.substr(3,2);
			
			let tmps = "";
			if(target.dataItem.dataContext.id){
				tmps = target.dataItem.dataContext.id.substr(3,2);
			}
			
		    switch(tmps){
		        case '11' : addlot = 0.5;     break; // 서울
		        case '12' : addlot = 0;     break; // 전남광주통합
		        case '26' : addlot = 0.3;     break; // 부산
		        case '27' : addlot = 0.2;     break; // 대구
		        case '28' : addlot = -0.5;   break; // 인천
		        case '29' : addlot = 0.4;   break; // 광주
		        case '30' : addlot = 0.5;   break; // 대전
		        case '31' : addlot = 0.35;     break; // 울산
		        
		        case '41' : addlot = 0;  break; // 경기
		        case '43' : addlot = 0.33;  break; // 충북
		        case '44' : addlot = -0.2;  break; // 충남
		        case '46' : addlot = -0.5;   break; // 전남
		        case '47' : addlot = 0.3; break; // 경북
		        case '48' : addlot = 0; break; // 경남
		        case '49' : addlot = 0.2;      break; // 제주
		        case '50' : addlot = 0;    break; // 세종
		        case '51' : addlot = 0;   break; // 강원
		        case '52' : addlot = 0.1;   break; // 전북
		        default : 0;
		    } 			
			
			
			return polygon.visualLongitude+addlot;
		}
		return longitude;
	})
	// 차트 페인팅이 끝남
    chart.events.on("ready", function(ev){
    	//alert(2);
    });
    return chart;
}

//숙박업체 현황과 관광사업체 인허가 현황의 차트 id 중복으로 인해 개별 함수로 분리 
function tursmCnselPie3(chartId, list)
{ 
	rmLoading(chartId);
	//데이터의 크기가 없으면 그리지 않는다
    if(isNull(list) || list.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    } 	
    chartReg[chartId] = am4core.create(chartId, am4charts.PieChart);
    chartReg[chartId].innerRadius = am4core.percent(40);
    var chartData = mergeRows(filterPieData(list), ['category'], false);
    $.each(chartData, function(i, item){
    		item.color = am4core.color(chartColors[i]);
    });
    chartReg[chartId].data = chartData;

    var series = chartReg[chartId].series.push(new am4charts.PieSeries());
    series.dataFields.value    = "value";
    series.dataFields.category = "category";
    series.slices.template.propertyFields.fill = "color"; 
    series.fontSize = "11";
    if (chartId == 'chart_1003')
    	{
    	series.slices.template.tooltipText = '{category} : {value}% \n숙박객실 수 : {text}개';
    	}else {
    series.slices.template.tooltipText = '{category} : {value}% \n사업체 수 : {text}개';
    	}
    
    //series.slices.template.tooltipText = '{category} : {value}% \n사업체 수 : {text}개';
    series.slices.template.hoverOnFocus = true;
    series.slices.template.fillOpacity = 1;
    series.labels.template.text= '{category} : {text}개 ({value}%)'
    series.labels.template.fontSize = '12'	
   
    var hs = series.slices.template.states.getKey("hover");
    hs.properties.scale = 1;
    hs.properties.fillOpacity = 0.5;
    
    
   return chartReg[chartId];
}

function lineSeriesPivot4_lodg(chartId, data, title)
{
	rmLoading(chartId);
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
        noDataChartMsg(chartId);
        return;
    }

    data = mergeRows(data, ['lineGroup', 'category', 'valueGroup']); // 카테고리로
																		// 값을 합침

    // 공통역역
// am4core.useTheme(am4themes_animated);//성능
    
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    var cData = mergeLineGroupData(data);

    chartReg[chartId].data = cData;
    var params = {};

    // ---------------------------------------------값별
	// 버튼------------------------------------------------------------
    var valueSet = new Set();
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        valueSet.add(item.valueGroup);
    });
    var cindex = 0
    // 버튼컨테이너추가
//    var valueBtnCont = addButtoncontainer(chartReg[chartId], "bottom", -10);
//    var valueBtnCont2 = addButtoncontainer(chartReg[chartId], "bottom", 0);
    if (chartId == 'chart_2002'){
    var buttonContainer = am4core.create("buttondiv1", am4core.Container);
    }else if (chartId == 'chart_1002'){
    var buttonContainer = am4core.create("buttondiv3", am4core.Container);
    }
    buttonContainer.layout = "horizontal";
    buttonContainer.width = am4core.percent(70);
    buttonContainer.height = am4core.percent(40); 
    
    var buttons = new Array();
	/* 버튼이 콤보박스로 수정됨에 따라 버튼 미생성
	var buttonAll = addButton(buttonContainer, "전체");
    // 1개만활성화 고정값이 있는것과 없는것 분기 
	if (buttons.length==0) {
		buttonAll.isActive = true;
	} else {
		buttonAll.isActive = false;
	} 
    buttons.push(buttonAll);
    // 버튼 Event생성
    buttonAll.events.on("hit", function(event) {
        if (buttonAll.isActive) {
            return;
        }

        $.each(buttons, function(index, item) {
            item.isActive = false;
        });

        buttonAll.isActive = true;

        var list = new Array();

        // 현재선택된 년도의 rows
        $.each(data, function(index, item) {
            $.each(buttons, function(idx, btn) {
                if (item.valueGroup == btn.label.text) {
                    list.push(item);
                }
            });
        });

        var chartData = mergeLineGroupData(list);

        //chartReg[chartId].data = chartData; 

        if (typeof cbDataChanged != 'undefined') {
            cbDataChanged(chartData);
        }
        if (chartId == 'chart_2002'){
       	 params = {
       			BASE_YM2 : $('#srchEndYear1').val() + $('#srchEndMm1').val(),
               	SGG_CD   	: $('#sggCd').val(), 
               	SGG_NM   	: $('#sggNm').val(), 
               	selectOpng : event.target.group.textContent
               	};
       }else if (chartId == 'chart_1002'){
       	 params = {
       			BASE_YM2 : $('#srchEndYear3').val() + $('#srchEndMm3').val(),
               	SGG_CD   	: $('#sggCd').val(), 
               	SGG_NM   	: $('#sggNm').val(), 
               	selectOpng : event.target.group.textContent
               	};
       }
        if (params.SGG_CD.length == 2){
        	if (params.SGG_CD == '98'){
        		if (chartId == 'chart_2002'){
        			local.chart_init_2001(params);	
        		}else if (chartId == 'chart_1002'){
        			local.chart_init_1001(params);	
        		}
        	}else {
        		if (chartId == 'chart_2002'){
        			local.chart_init_2001_2(params);	
        		}else if (chartId == 'chart_1002'){
        			local.chart_init_1001_2(params);
        		}
//        		local.chart_init_1001_2(params);	
        	}
        }else{
        	if (chartId == 'chart_2002'){
    			local.chart_init_2001_3(params);	
    		}else if (chartId == 'chart_1002'){
    			local.chart_init_1001_3(params);
    		}
        }
    });
    
    */
    cindex++;
    valueSet.forEach(function(value) {
    	return; // 버튼이 콤보박스로 수정됨에 따라 버튼 미생성
        if (isNull(value)) {
            return;
        }
//        if(cindex  <= 4){
        	var button = addButton(buttonContainer, value);
//        } else {
//        	var button = addButton(valueBtnCont2, value);	
//        }
        cindex++;
        
 
        // 1개만활성화 고정값이 있는것과 없는것 분기 
        	if (buttons.length==0) {
        		button.isActive = true;
        	} else {
        		button.isActive = false;
        	} 
        	
        buttons.push(button);

        // 버튼 Event생성
        button.events.on("hit", function(event) {
            if (button.isActive) {
                return;
            }

            $.each(buttons, function(index, item) {
                item.isActive = false;
            });

            button.isActive = true;

            var list = new Array();

            // 현재선택된 년도의 rows
            $.each(data, function(index, item) {
                $.each(buttons, function(idx, btn) {
                    // 버튼이 활성화되어 있을때만 추가
                    if (btn.isActive) {
                        if (item.valueGroup == btn.label.text) {
                            list.push(item);
                        }
                    }
                });
            });

            var chartData = mergeLineGroupData(list);

            //chartReg[chartId].data = chartData;

            if (typeof cbDataChanged != 'undefined') {
                cbDataChanged(chartData);
            }
            if (chartId == 'chart_2002'){
              	 params = {
              			BASE_YM2 : $('#srchEndYear1').val() + $('#srchEndMm1').val(),
                      	SGG_CD   	: $('#sggCd').val(), 
                      	SGG_NM   	: $('#sggNm').val(), 
                      	selectOpng : event.target.group.textContent
                      	};
              }else if (chartId == 'chart_1002'){
              	 params = {
              			BASE_YM2 : $('#srchEndYear3').val() + $('#srchEndMm3').val(),
                      	SGG_CD   	: $('#sggCd').val(), 
                      	SGG_NM   	: $('#sggNm').val(), 
                      	selectOpng : event.target.group.textContent
                      	};
              }
            if (params.SGG_CD.length == 2){
            	if (params.SGG_CD == '98'){
            		if (chartId == 'chart_2002'){
            			local.chart_init_2001(params);	
            		}else if (chartId == 'chart_1002'){
            			local.chart_init_1001(params);	
            		}
            	}else {
            		if (chartId == 'chart_2002'){
            			local.chart_init_2001_2(params);	
            		}else if (chartId == 'chart_1002'){
            			local.chart_init_1001_2(params);
            		}
//            		local.chart_init_1001_2(params);	
            	}
            }else{
            	if (chartId == 'chart_2002'){
        			local.chart_init_2001_3(params);	
        		}else if (chartId == 'chart_1002'){
        			local.chart_init_1001_3(params);
        		}
            } 
        });
    });    

    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 10;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.fontSize = 11;
    //categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가
    categoryAxis.tooltip.disabled = true;

        
    
    var axsValue = 0;
    var maxValue = 0;
    // 테이터 그룹별 구성
    $.each(data, function (index, item)   {
    	if (item.value >= maxValue) maxValue = item.value;
    });	    
    maxValue += 10;

    var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    //valueAxis.title.text = '%'
    if (!isNull(title)) {
    	valueAxis.title.text     = title;
        valueAxis.title.fontSize = 12;
    }
    valueAxis.title.fontSize = 12;
    valueAxis.fontSize = 12;
    valueAxis.tooltip.disabled = true;
    valueAxis.min = 0;
    valueAxis.max = maxValue;
	valueAxis.renderer.minWidth = 10;

    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    chartReg[chartId].cursor.maxTooltipDistance = -1;
    
    var lineSet  = new Set();
    var nameSet  = new Set();
    var colorSet = new Set();
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        lineSet.add(item.lineGroup);
        nameSet.add(item.valueGroup);
        colorSet.add(item.colorGroup);
    });
    var names = [...nameSet]; 
    var colors = [...colorSet]; 
    lineSet.forEach(function (index, item)
    {  
        var series = chartReg[chartId].series.push(new am4charts.ColumnSeries());
        series.dataFields.categoryX = "category";
        series.dataFields.valueY = "value" + item;
        series.yAxis = valueAxis;
        series.name = names[index-1];
        series.legendSettings.labelText = names[index-1];
        series.stroke = colors[index-1];
        series.fill = colors[index-1];
        series.stacked = true;
        series.columns.template.width = am4core.percent(60);
        //series.tooltipText = "{name}: {valueY.value}";
        series.tooltipHTML = "{category} : {value}" //+ item
        
        series.adapter.add("tooltipText",function(text, target) {
        	return
        	var tooltipData = target.tooltipDataItem.dataContext;
		    var stm  = [];
		    var line = 0;
	    	stm[line++] = "[bold]"+tooltipData.category.substr(0,4)+". "+tooltipData.category.substr(4,2)+"[/]\n";
			$.each(data, function (index, item)
		    {
				if (item.category == tooltipData.category) {
			    	//stm[line++] = "[value"+item+"]"+ names[item-1] + " : {value"+item+".formatNumber('#,##0')}\n[/]";
			    	stm[line++] = item.valueGroup + " : "+item.value.toLocaleString()+"\n";
				}
            });
    	    /*lineSet.forEach(function (item) {
			    stm[line++] = "[value"+item+"]"+ names[item-1] + " : {value"+item+".formatNumber('#,##0')}\n[/]";
    	    });*/
        	return stm.join(' ');
        });
        series.strokeWidth = 2;


//        var bullet = series.bullets.push(new am4charts.CircleBullet());
//        bullet.circle.radius = 3;
//        bullet.circle.strokeWidth = 2;
//        bullet.circle.fill = colors[index-1];
        //bullet.tooltipText = "{name}: {valueY.value}";
//        bullet.hoverOnFocus = true;
    });


    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;

  // legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.fontSize = 12;
    chartReg[chartId].legend.Top    = -20;
    chartReg[chartId].legend.marginTop    = 0;
    chartReg[chartId].legend.paadingTop   = 0;
    chartReg[chartId].legend.marginBottom = 0;
    chartReg[chartId].legend.paadingBottom = 0;
    
    chartReg[chartId].legend.maxWidth  = 400;
    
    chartReg[chartId].legend.itemContainers.template.height = 18;
    chartReg[chartId].legend.itemContainers.template.valign = "middle";
    chartReg[chartId].legend.itemContainers.template.paaddingTop = 1;
    chartReg[chartId].legend.itemContainers.template.paadingBottom = 1;
    chartReg[chartId].legend.position = "right";
/*    chartReg[chartId].legend.valign   = "top";*/
      chartReg[chartId].legend.valign   = "none";
    
 // v
    var marketTemplate = chartReg[chartId].legend.markers.template;
    marketTemplate.width  = 10; 
    marketTemplate.height  = 10; 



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
                objtmp[item.category] = JSON.parse(JSON.stringify(item)); // 첫번째는
																			// item을
																			// 넣는다
																			// deepcopy
            }

            var row = objtmp[item.category]; // 종류를 가져온다.

            row['value'+item.lineGroup]  = nvl(row['value'+item.lineGroup]) * 1 + nvl(item.value) * 1;
        });

        var data = new Array();

        $.each(objtmp, function (index, item)
        {
            data.push(item);
        });
        return data;
    }
    
 // X축 라벨 겹치지 않게 처리
    var label = valueAxis.renderer.labels.template;
    label.wrap = true;
    categoryAxis.events.on("sizechanged", function(ev){ 
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -30;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    }); 

    return chartReg[chartId];
}

/*
 * 메뉴명 : 지역별 변황 > 테마관광 > 캠핑관광분석
 * 화면명 : 캠핑장 영업현황
 * 내용 : 시군구 별 캠핑장 수 히트맵
 */
async function mapSido3_bzm(chartId, list, sidoCd, titleName, unit, combineYn)
{
	rmLoading(chartId);  
	if (typeof chartReg[chartId] !== 'undefined'){  
		chartReg[chartId].dispose();
	} 
	// 데이터의 크기가 없으면 그리지 않는다
    if(isNull(list) || list.length == 0)
    {
        noDataChartMsg(chartId);
        return;
    } 
 
 	let url = '';

    /*switch(sidoCd){
        case '11' : url = "/js/visualize/amChart/geodata/korea/Seoul.geojson";     break; // 서울
        case '26' : url = "/js/visualize/amChart/geodata/korea/Busan.geojson";     break; // 부산
        case '27' : url = "/js/visualize/amChart/geodata/korea/Daegu.geojson";     break; // 대구
        case '28' : url = "/js/visualize/amChart/geodata/korea/Incheon.geojson";   break; // 인천
        case '29' : url = "/js/visualize/amChart/geodata/korea/Gwangju.geojson";   break; // 광주
        case '30' : url = "/js/visualize/amChart/geodata/korea/Daejeon.geojson";   break; // 대전
        case '31' : url = "/js/visualize/amChart/geodata/korea/Ulsan.geojson";     break; // 울산
        case '36' : url = "/js/visualize/amChart/geodata/korea/Sejong.geojson";    break; // 세종
        //case '41' : url = "/js/visualize/amChart/geodata/korea/Gyeonggi"+((combineYn)?'_combined':'')+".geojson";  break; // 경기
        case '41' : url = "/js/visualize/amChart/geodata/korea/" + ((combineYn)?'Gyeonggi_combined':'41000')+".geojson";  break; // 경기
        case '43' : url = "/js/visualize/amChart/geodata/korea/Chungbuk"+((combineYn)?'_combined':'')+".geojson";  break; // 충북
        case '44' : url = "/js/visualize/amChart/geodata/korea/Chungnam"+((combineYn)?'_combined':'')+".geojson";  break; // 충남
        case '46' : url = "/js/visualize/amChart/geodata/korea/Jeonnam.geojson";   break; // 전남
        case '47' : url = "/js/visualize/amChart/geodata/korea/Gyeongbuk"+((combineYn)?'_combined':'')+".geojson"; break; // 경북
        case '48' : url = "/js/visualize/amChart/geodata/korea/Gyeongnam"+((combineYn)?'_combined':'')+".geojson"; break; // 경남
        case '50' : url = "/js/visualize/amChart/geodata/korea/Jeju.geojson";      break; // 제주
        case '51' : url = "/js/visualize/amChart/geodata/korea/Gangwon.geojson";   break; // 강원
        case '52' : url = "/js/visualize/amChart/geodata/korea/Jeonbuk"+((combineYn)?'_combined':'')+".geojson";   break; // 전북
        default : return;
    }*/
    
    // URL 경로 변경 
	let urlPrefix = '/js/visualize/amChart/geodata/bySexAge/sgg_level/';
    
    urlPrefix += (  sidoCd.length === 2 ? "combine/" : ((combineYn === 'Y') ? "combine/" : "standard/" ) );
    url = urlPrefix + sidoCd + ".geojson";
    
 	let geoJSON = await fetchDataGeo( url );
 	 	
 
    //am4core.useTheme(am4themes_animated);
    
    var container    = am4core.create(chartId, am4core.Container);
    container.width  = am4core.percent(100);
    container.height = am4core.percent(100);
    container.tooltip = new am4core.Tooltip();
    container.tooltip.fill     = am4core.color("#000000");
    container.tooltip.background.fill     = am4core.color("#000000");
    container.tooltip.background.stroke   = am4core.color("#3e99ec");
    container.tooltip.fontSize            = 9;
    container.tooltip.getFillFromObject   = false;
    container.tooltip.getStrokeFromObject = false;

    // -------------------------------------------------------차트생성---------------------------------------------------
    chartReg[chartId] = container.createChild(am4maps.MapChart);
    chartReg[chartId].height = am4core.percent(100);
    chartReg[chartId].valign = "middle";
    chartReg[chartId].align = 'middle';

	let excludeIds = [];
 	// 제외 지역 처리 관련 공통 모듈 호출
	excludeIds = excludeIdSet( sidoCd, excludeIds, list ); // 제외 지역 처리 관련 공통 모듈 호출
    chartReg[chartId].geodata = geoJSON;

 
    let polygonSeries  = chartReg[chartId].series.push(new am4maps.MapPolygonSeries());

    
    chartReg[chartId].projection = new am4maps.projections.Miller(); // 투사도

 // Make map load polygon data (state shapes and names) from GeoJSON
    //polygonSeries.geodataSource.url = url;
    //polygonSeries.geodataSource.load();
    polygonSeries.dy  = -20;

    let heatColor = ['#f8605f','#e4d229','#65ccb8','#53b9a0','#477cd1'];
    // #64ea62 #ef6136
    // Set min/max fill color for each area
    polygonSeries.heatRules.push(
    {
        property: "fill",
        target: polygonSeries.mapPolygons.template,
        min: chartReg[chartId].colors.getIndex(0).brighten(3.5),
        max: chartReg[chartId].colors.getIndex(0).brighten(-0.3),
        logarithmic: true
    });
 
    polygonSeries.useGeodata = true; //false;
    polygonSeries.exclude = excludeIds;

    // Configure series tooltip
    var polygonTemplate = polygonSeries.mapPolygons.template; 
    //polygonTemplate.tooltipText = "{label} : {value}" + unit;
    polygonTemplate.nonScalingStroke = true;
    polygonTemplate.strokeWidth = 0.5;
    
    polygonTemplate.adapter.add('tooltipText', function(text, target){
    	if(target.dataItem.value){
    		return '{label} : {value}' + unit;
    	}else{
    		if(target.dataItem.dataContext.SIG_KOR_NM){
    			return '{SIG_KOR_NM} : 0 건';
    		}
    	}
    });
    /* 방식 2
    polygonTemplate.events.on( 'over', function(ev){
    	console.log( ev.target );
    	if( typeof ev.target.dataItem.dataContext.value === 'undefined'   ){
    		ev.target.tooltipText = 
    			ev.target.dataItem.dataContext.SIG_KOR_NM +" : 0"  + unit;
    	}
    });
    */

    // Create hover state and set alternative fill color
    var hs = polygonTemplate.states.create("hover");
    hs.properties.fill = am4core.color("#3c5bdc");// 오버시 색상
 
 
    var data = list; 
    
    // Data 입히기
    polygonSeries.data = data;
	var chartWorldMapData = data;
    // -------------------------------------------------------차트생성---------------------------------------------------    
 
	var imageSeriesKorMap = chartReg[chartId].series.push(new am4maps.MapImageSeries());
	imageSeriesKorMap.data = chartWorldMapData;
	imageSeriesKorMap.dataFields.value = "value";
 
 
    return chartReg[chartId];
}

/*
 * 메뉴명 : 지역별 변황 > 테마관광 > 캠핑관광분석
 * 화면명 : 캠핑장 개/폐업 현황
 * 내용 : 캠핑장 업종별 추이
 */
function lineSeriesPivot4_lodg2(chartId, data, title)
{
	rmLoading(chartId);
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
        noDataChartMsg(chartId);
        return;
    }

    data = mergeRows(data, ['lineGroup', 'category', 'valueGroup']); // 카테고리로
																		// 값을 합침

    // 공통역역
// am4core.useTheme(am4themes_animated);//성능
    
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    var cData = mergeLineGroupData(data);

    chartReg[chartId].data = cData;


    // ---------------------------------------------값별
	// 버튼------------------------------------------------------------
    var valueSet = new Set();
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        valueSet.add(item.valueGroup);
    });
    var cindex = 0
    // 버튼컨테이너추가
//    var valueBtnCont = addButtoncontainer(chartReg[chartId], "bottom", -10);
//    var valueBtnCont2 = addButtoncontainer(chartReg[chartId], "bottom", 0);
//    var buttonContainer = am4core.create("buttondiv2", am4core.Container);
//    buttonContainer.layout = "horizontal";
//    buttonContainer.width = am4core.percent(70);
//    buttonContainer.height = am4core.percent(40); 

    var buttons = new Array();
    cindex++;
    valueSet.forEach(function(value) {
    	return; // 버튼이 콤보박스로 수정됨에 따라 버튼 미생성
        if (isNull(value)) {
            return;
        }
//        if(cindex  <= 4){
        	var button = addButton(buttonContainer, value);
//        } else {
//        	var button = addButton(valueBtnCont2, value);	
//        }
        cindex++;
        
 
        // 1개만활성화 고정값이 있는것과 없는것 분기 
        	if (buttons.length==0) {
        		button.isActive = true;
        	} else {
        		button.isActive = false;
        	} 
        	
        buttons.push(button);

        // 버튼 Event생성
        button.events.on("hit", function(event) {
        	var params = {
        			BASE_YM1 : $('#srchBgngYear2').val() + $('#srchBgngMm2').val(),
                  	BASE_YM2 : $('#srchEndYear2').val() + $('#srchEndMm2').val(),
                  	itemDiv     : $('#opClsType').val(),
                	SGG_CD   	: $('#sggCd').val(), 
                	SGG_NM   	: $('#sggNm').val(), 
                	selectOpng : event.target.group.textContent
                	};
            if (button.isActive) {
                return;
            }

            $.each(buttons, function(index, item) {
                item.isActive = false;
            });

            button.isActive = true;

            var list = new Array();

            // 현재선택된 년도의 rows
            $.each(data, function(index, item) {
                $.each(buttons, function(idx, btn) {
                    // 버튼이 활성화되어 있을때만 추가
                    if (btn.isActive) {
                        if (item.valueGroup == btn.label.text) {
                            list.push(item);
                        }
                    }
                });
            });

            var chartData = mergeLineGroupData(list);

            chartReg[chartId].data = chartData;

            if (typeof cbDataChanged != 'undefined') {
                cbDataChanged(chartData);
            }
            if (params.SGG_CD.length == 2){
            	if (params.SGG_CD == '98'){
            	local.chart_init_3001(params);	
            	}else {
            		local.chart_init_3001_2(params);	
            	}
            }else{
            	local.chart_init_3001_3(params);
            }
        });
    });    

    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 10;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.fontSize = 11;
    //categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가
    categoryAxis.tooltip.disabled = true;

    var axsValue = 0;
    var maxValue = 0;
    // 테이터 그룹별 구성
    $.each(data, function (index, item)   {
    	if (item.value >= maxValue) maxValue = item.value;
    });	    
    maxValue += 10;

    var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    //valueAxis.title.text = '%'
    if (!isNull(title)) {
    	valueAxis.title.text     = title;
        valueAxis.title.fontSize = 12;
    }
    valueAxis.title.fontSize = 12;
    valueAxis.fontSize = 12;
    valueAxis.tooltip.disabled = true;
    valueAxis.min = 0;
    valueAxis.max = maxValue;
	valueAxis.renderer.minWidth = 10;

    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    chartReg[chartId].cursor.maxTooltipDistance = -1;
    
    var lineSet  = new Set();
    var nameSet  = new Set();
    var colorSet = new Set();
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        lineSet.add(item.lineGroup);
        nameSet.add(item.valueGroup);
        colorSet.add(item.colorGroup);
    });
    var names = [...nameSet]; 
    var colors = [...colorSet]; 
    lineSet.forEach(function (index, item)
    {  
        var series = chartReg[chartId].series.push(new am4charts.LineSeries());
        series.dataFields.categoryX = "category";
        series.dataFields.valueY = "value" + item;
        series.yAxis = valueAxis;
        series.name = names[index-1];
        series.legendSettings.labelText = names[index-1];
        series.stroke = colors[index-1];
        series.fill = colors[index-1];
        //series.tooltipText = "{name}: {valueY.value}";
        
        series.adapter.add("tooltipText",function(text, target) {
        	var tooltipData = target.tooltipDataItem.dataContext;
		    var stm  = [];
		    var line = 0;
	    	stm[line++] = "[bold]"+tooltipData.category.substr(0,4)+". "+tooltipData.category.substr(4,2)+"[/]\n";
			$.each(data, function (index, item)
		    {
				if (item.category == tooltipData.category) {
			    	//stm[line++] = "[value"+item+"]"+ names[item-1] + " : {value"+item+".formatNumber('#,##0')}\n[/]";
			    	stm[line++] = item.valueGroup + " : "+item.value.toLocaleString()+"\n";
				}
            });
    	    /*lineSet.forEach(function (item) {
			    stm[line++] = "[value"+item+"]"+ names[item-1] + " : {value"+item+".formatNumber('#,##0')}\n[/]";
    	    });*/
        	return stm.join(' ');
        });
        series.strokeWidth = 2;


        var bullet = series.bullets.push(new am4charts.CircleBullet());
        bullet.circle.radius = 3;
        bullet.circle.strokeWidth = 2;
        bullet.circle.fill = colors[index-1];
//        bullet.tooltipText = "{name}: {valueY.value}";
        bullet.hoverOnFocus = true;
    });


    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;

  // legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.fontSize = 12;
    chartReg[chartId].legend.Top    = -20;
    chartReg[chartId].legend.marginTop    = 0;
    chartReg[chartId].legend.paadingTop   = 0;
    chartReg[chartId].legend.marginBottom = 0;
    chartReg[chartId].legend.paadingBottom = 0;
    
    chartReg[chartId].legend.maxWidth  = 400;
    
    chartReg[chartId].legend.itemContainers.template.height = 18;
    chartReg[chartId].legend.itemContainers.template.valign = "middle";
    chartReg[chartId].legend.itemContainers.template.paaddingTop = 1;
    chartReg[chartId].legend.itemContainers.template.paadingBottom = 1;
    chartReg[chartId].legend.position = "right";
/*    chartReg[chartId].legend.valign   = "top";*/
      chartReg[chartId].legend.valign   = "none";
    
 // v
    var marketTemplate = chartReg[chartId].legend.markers.template;
    marketTemplate.width  = 10; 
    marketTemplate.height  = 10; 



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
                objtmp[item.category] = JSON.parse(JSON.stringify(item)); // 첫번째는
																			// item을
																			// 넣는다
																			// deepcopy
            }

            var row = objtmp[item.category]; // 종류를 가져온다.

            row['value'+item.lineGroup]  = nvl(row['value'+item.lineGroup]) * 1 + nvl(item.value) * 1;
        });

        var data = new Array();

        $.each(objtmp, function (index, item)
        {
            data.push(item);
        });
        return data;
    }
    
 // X축 라벨 겹치지 않게 처리
    var label = valueAxis.renderer.labels.template;
    label.wrap = true;
    categoryAxis.events.on("sizechanged", function(ev){ 
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -30;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    }); 

    return chartReg[chartId];
}

/*
 * 메뉴명 : 지역별 변황 > 테마관광 > 캠핑관광분석
 * 화면명 : 캠핑장 목적지 검색 추이
 * 내용 : 검색건수 히트맵
 */
function mapSouthKorea4(chartId, list, titleName, unit)
{
	rmLoading(chartId);
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(list) || list.length == 0)
    {
		noDataChartMsg(chartId);
        return;
    }
//    chart.svgContainer.autoResize = true;
//    chart.svgContainer.measure();
//    am4core.options.defferedDelay = 0;
    var templist = new Array();

    $.each(list, function (index, item)
    {
        if(item.valueGroup == '외부방문자 전년대비증감률(%)')
        {
            return;
        }

        templist.push(item);
    });

    var hid = 0;
    list = templist;

    // -----------------------년도별가공-----------------------------
    var dateGrp = []; // 데이터그룹
        dateMap = {};
    var i      = 0 ; // 그룹인덱스

    // 테이터 그룹별 구성
    $.each(list, function (index, item)
    {
        if(isNull(dateMap[item.dateGroup]))
        {
            dateGrp[i++] = item.dateGroup;
            dateMap[item.dateGroup] = new Array(); // 첫번째는 item을 넣는다
        }

        var row = dateMap[item.dateGroup]; // 종류를 가져온다.

        row.push(item);
    });

    var currDateRows = dateMap[dateGrp[dateGrp.length-1]]; // 현재날자의 데이터

    // am4core.useTheme(am4themes_animated);
    
	let excludeIds = [];
    excludeIds = excludeIdSidoSet( excludeIds, list ); // 제외 지역 처리 관련 공통 모듈 호출
    
    var container     = am4core.create(chartId, am4core.Container);
    container.width   = am4core.percent(100);
    container.height  = am4core.percent(100);
    container.tooltip = new am4core.Tooltip();
    container.tooltip.background.fill     = am4core.color("#000000");
    container.tooltip.background.stroke   = am4core.color("#3e99ec"); 
    container.tooltip.fontSize            = "0.9em";
    container.tooltip.getFillFromObject   = false;
    container.tooltip.getStrokeFromObject = false; 
    // -------------------------------------------------------차트생성---------------------------------------------------
    chartReg[chartId] = container.createChild(am4maps.MapChart); 
    chartReg[chartId].height = am4core.percent(90);
    chartReg[chartId].valign = "middle";
    chartReg[chartId].width  = am4core.percent(95);
    chartReg[chartId].align  = "middle"; 
    chartReg[chartId].geodata    = am4geodata_southKoreaLow; // 한국지도
    chartReg[chartId].projection = new am4maps.projections.Miller(); // 투사도
    chartReg[chartId].numberFormatter.numberFormat = '#,###';
    // Create map polygon series
    var polygonSeries  = chartReg[chartId].series.push(new am4maps.MapPolygonSeries()); 
    //polygonSeries.exclude = ["AQ"]; // Antarctica is excluded in non-globe
									// projection
    polygonSeries.exclude = excludeIds;
									
    polygonSeries.useGeodata = true;
    polygonSeries.strokeWidth = 0.5;
    polygonSeries.calculateVisualCenter = true;
    polygonSeries.tooltip.getFillFromObject = false;
    polygonSeries.tooltip.background.fill = am4core.color("#FFFFFF");
    polygonSeries.tooltip.animationDuration = 0;
    polygonSeries.tooltip.showInViewport = false;
    polygonSeries.tooltip.getStrokeFromObject = false;
    polygonSeries.tooltip.getFillFromObject = false;
	
    polygonSeries.tooltip.background.fillOpacity = 1;
	polygonSeries.tooltip.background.stroke = am4core.color("#58ACFA");
	polygonSeries.tooltip.background.strokeWidth = 2;

	polygonSeries.tooltip.background.fill = am4core.color("#FFFFFF");
	polygonSeries.tooltip.label.fill = am4core.color("#000000");
	polygonSeries.tooltip.background.filters.clear();         
    
    // Set min/max fill color for each area
    polygonSeries.heatRules.push(
    {
        property: "fill",
        target: polygonSeries.mapPolygons.template,
        min: chartReg[chartId].colors.getIndex(0).brighten(1.5),
        max: chartReg[chartId].colors.getIndex(60).brighten(-0.7), 
        logarithmic: true
        
    });

    // Make map load polygon data (state shapes and names) from GeoJSON
    polygonSeries.useGeodata = true; 

    // Configure series tooltip
    var polygonTemplate = polygonSeries.mapPolygons.template;
// polygonTemplate.tooltipText = "{label} : {value}" + nvl(list[0].valueUnit);
    polygonTemplate.nonScalingStroke = true;
    polygonTemplate.strokeWidth = 0.5;
    polygonTemplate.hoverOnFocus = true;
    polygonTemplate.tooltipPosition = 'fixed';
    
    // Create hover state and set alternative fill color
    var hs = polygonTemplate.states.create("hover");
// hs.properties.fill = am4core.color("#3c5bdc");//오버시 색상 
    polygonTemplate.adapter.add('tooltipText',function(text,target){
    	if(target.dataItem.value){
    		return '{label} : {value}' + unit;
    	}
    	else{
    		if(target.dataItem.dataContext.name){
    			return '{name} : No Data.';
    		}
    	}
    	
    });

    
    var chartData = mergeRows(filterPieData(currDateRows), ['valueGroup']);
     
    $.each(chartData, function(i, item){
    	item.color = am4core.color(chartColors[i]); 
    });
 
 
    // --------------------------------------------- 지도클릭
	// -----------------------------------------------------------
    polygonSeries.mapPolygons.template.events.on("hit", function (event)
    {    	
        // dateMap[$(this).val()]
        var   id = event.target.dataItem.dataContext.id;
        var  ymd = event.target.dataItem.dataContext.dateGroup;
        var rows = new Array();
        hid = id;
        
        $.each(filterPieData(dateMap[ymd]), function (index, item)
        {
            if(item.id == id)
            {
                rows.push(item);
            }
        });
        
        var chartData = mergeRows(rows, ['valueGroup']);
        
        $.each(chartData, function(i, item){
        	item.color = am4core.color(chartColors[i]);
        });
        
        pieChart.data = chartData;

        pieTitle.text = "[bold font-size: 16]" + event.target.dataItem.dataContext.label;
    });

  
    
    // zoom 
    chartReg[chartId].seriesContainer.draggable = false;
    chartReg[chartId].seriesContainer.resizeable = false;
    chartReg[chartId].chartContainer.wheelable = false;
    
    chartReg[chartId].seriesContainer.events.disableType("doublehit");
    chartReg[chartId].chartContainer.background.events.disableType("doublehit");

    var data = list; 

    // Data 입히기
    polygonSeries.data = data;
	var chartWorldMapData = data;
    // -------------------------------------------------------차트생성---------------------------------------------------    
	
	var imageSeriesKorMap = chartReg[chartId].series.push(new am4maps.MapImageSeries());
	imageSeriesKorMap.data = chartWorldMapData;
	imageSeriesKorMap.dataFields.value = "value";
	
	var imageTemplateKorMap = imageSeriesKorMap.mapImages.template;
	imageTemplateKorMap.nonScaling = true
	var rectInfo = imageTemplateKorMap.createChild(am4core.RoundedRectangle);
	rectInfo.verticalCenter = "middle";
	rectInfo.horizontalCenter = "middle";
	rectInfo.width = 6.5;
	rectInfo.height = 6.5;
	rectInfo.dx = -60;
	rectInfo.nonScalingStroke = true;
	rectInfo.cornerRadiusBottomLeft = 1;
	rectInfo.cornerRadiusBottomRight = 1;
	rectInfo.cornerRadiusTopLeft = 1;
	rectInfo.cornerRadiusTopRight = 1;
	//rectInfo.fillOpacity = 1;
	rectInfo.fill =  am4core.color("#FFFFFF");
	rectInfo.stroke =  am4core.color("#939393");
	//rectInfo.strokeOpacity = 1;
	rectInfo.clickable = true;
	
	//챠트 하단에 라벨 컨테이너 추가
	var lblContainer = addLabelContainer(container, data, chartId);
	
    return chartReg[chartId];
}

/*
 * 메뉴명 : 지역별 변황 > 테마관광 > 캠핑관광분석
 * 화면명 : 캠핑장 목적지 검색 추이
 * 내용 : 지역별 검색건수 추이
 */
function lineSeriesPivotRegion3(chartId, data, titleName, unit) {
	rmLoading(chartId);
 
    // 데이터의 크기가 없으면 그리지 않는다
    if (isNull(data) || data.length == 0) {
        noDataChartMsg(chartId);
        return;
    } 
    data = mergeRows(data, [ 'lineGroup', 'category', 'valueGroup' ]); // 카테고리로
			 
    
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
 
    // 공통역역
  am4core.useTheme(am4themes_animated);
  if(!isNull(titleName)){
	  var title = chartReg[chartId].titles.create();
	  title.text = "[bold font-size: 8]" + titleName;
	  title.textAlign = "middle";
  }

    var list = new Array();
    var templist = new Array();

    // 현재선택된 년도의 rows
    $.each(data, function(index, item) {
        if (item.valueGroup == "외부방문자(b+c)" || item.valueGroup == "전체지출액(a+b+c)" || item.valueGroup == '전체' 
        	|| item.valueGroup == '호텔' || item.valueGroup == '골프장' || item.valueGroup == '총소비' ) { 
            list.push(item);
        }
    });
    var cData = mergeLineGroupData(list);
    // var cData = data;

    chartReg[chartId].data = cData;
    
    // 버튼------------------------------------------------------------
    var valueSet = new Set();

    // 테이터 그룹별 구성
    var cindex = 0
    $.each(data, function(index, item) {
        valueSet.add(item.valueGroup);
    });

    // 버튼컨테이너추가
    var valueBtnCont = addButtoncontainer(chartReg[chartId], "bottom", 20);
    //var valueBtnCont2 = addButtoncontainer(chartReg[chartId], "bottom", 20);

    var buttons = new Array();

    valueSet.forEach(function(value) {
        if (isNull(value)) {
            return;
        }
        if(cindex  <= 10){
        	var button = addButton(valueBtnCont, value);
        } else {
        	var button = addButton(valueBtnCont2, value);	
        }
        cindex++;
        
 
        // 1개만활성화 고정값이 있는것과 없는것 분기 
        	if (buttons.length==0) {
        		button.isActive = true;
        	} else {
        		button.isActive = false;
        	} 
        	
        buttons.push(button);

        // 버튼 Event생성
        button.events.on("hit", function(event) {
            if (button.isActive) {
                return;
            }

            $.each(buttons, function(index, item) {
                item.isActive = false;
            });

            button.isActive = true;

            var list = new Array();

            // 현재선택된 년도의 rows
            $.each(data, function(index, item) {
                $.each(buttons, function(idx, btn) {
                    // 버튼이 활성화되어 있을때만 추가
                    if (btn.isActive) {
                        if (item.valueGroup == btn.label.text) {
                            list.push(item);
                        }
                    }
                });
            });

            var chartData = mergeLineGroupData(list);

            chartReg[chartId].data = chartData;

            if (typeof cbDataChanged != 'undefined') {
                cbDataChanged(chartData);
            }
        });
    });    
    valueBtnCont.width = 200;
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
	valueAxis.numberFormatter.numberFormat = '#,##a';
	valueAxis.numberFormatter.bigNumberPrefixes = [
		 {number:1e+3,  suffix:' k'}
	];
	valueAxis.fontSize = 12;
    valueAxis.tooltip.disabled = true;
    
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    
    var lineSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function(index, item) { 
        lineSet.add(item.lineGroup);
    });
    
    let color1 = injeColor.slice();
    let color2 = injeColor.slice();
    let color3 = injeColor.slice();
    
    var iloop = 0;
    lineSet.forEach(function(index, item) {
    	iloop++;
        var series = chartReg[chartId].series.push(new am4charts.LineSeries());
        // series.dataFields.dateX = "date";
        series.dataFields.categoryX = "category";
        series.dataFields.valueY = "value" + item; 
 
        series.yAxis = valueAxis;
        series.tooltipText = item + " : {valueY.value} " + unit;
        series.tooltip.label.fill = am4core.color("#000000");
        series.stroke = color2.shift();
        series.strokeWidth = 1.5;
        series.name = item;
        
        series.tooltip.getFillFromObject = false;
        series.tooltip.background.fill = color3.shift();
        

        var bullet = series.bullets.push(new am4charts.Bullet());
        bullet.tooltipText = item + " : {valueY.value} " + unit;
        bullet.hoverOnFocus = true;
        
        var image = bullet.createChild(am4core.Image);
        image.href = "/images/portal/icon/bullet"+iloop+".svg"
        image.width = 20;
        image.height = 20;
        
        image.horizontalCenter = "middle";
        image.verticalCenter = "middle";
        image.filters.push(new am4core.DropShadowFilter());
    });

      // legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "bottom";
    chartReg[chartId].legend.marginBottom = 0; 
    chartReg[chartId].legend.fontSize = 14;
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
    	
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });    

    return chartReg[chartId];
}

/*
 * 캠핑관광 현황 > 캠핑장 목적지 검색 추이 : 지역별 검색건수 추이
 * */
function lineSeriesPivotRegion_areacamp(chartId, data, axixName , titleName, unitName, doneChkMap) {
	rmLoading(chartId);
	 
    // 데이터의 크기가 없으면 그리지 않는다
    if (isNull(data) || data.length == 0) {
    	rmLoading(chartId);
		if (typeof doneChkMap != 'undefined') {
			doneChkMap.set(chartId, true );
		}

        noDataChartMsg(chartId);
        return;
    } 
    data = mergeRows(data, [ 'lineGroup', 'category']); // 카테고리로
																		// 값을 합침
    
    // min max
    var maxValue = 0;
    var axsValue = 0;
    var stdValue = '1';
    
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

		var el = document.getElementById(chartId);
		if (el != null) {
			el.style.display = "block";
			el.classList.add("loading");
		}
		
		maybeDisposeChart(chartId);
		chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
		chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
		if (typeof doneChkMap != 'undefined') {
			doneChkMap.set(chartId, true );
		}
		chartReg[chartId].zoomOutButton.dispatchImmediately('hit');
	});
 
    // 공통역역
  //am4core.useTheme(am4themes_animated);
  if(!isNull(titleName)){
	  var title = chartReg[chartId].titles.create();
	  title.text = "[bold font-size: 8]" + titleName;
	  title.textAlign = "middle";
  }

    var list = new Array();
    var templist = new Array();
    var ratelist = new Array();

    // 현재선택된 년도의 rows
    $.each(data, function(index, item) {
       // if (item.valueGroup == "외부방문자(b+c)" || item.valueGroup == "전체지출액(a+b+c)" || item.valueGroup == '전체') {
            list.push(item);
      //  }
    });
    var cData = mergeLineGroupData(list);
    // var cData = data;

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
	valueAxis.numberFormatter.bigNumberPrefixes = [
		 {number:1e+3,  suffix:' k'}
	];
	valueAxis.fontSize = 13;
    valueAxis.tooltip.disabled = true;    
    valueAxis.title.text = axixName;
    
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    
    var lineSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function(index, item) {
    	lineSet.add(item.lineGroup);    	
    });
    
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
        series.tooltipText = item +": {valueY.value}" + " " + unitName;
        series.tooltip.label.fill = am4core.color("#000000");
        series.stroke = sColor;
        series.strokeWidth = 1.5;
        series.name = item;
       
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

    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });    
    
    return chartReg[chartId];
}

/*
 * 인구감소지역현황 > 지역별 관광/비관광 소비 현황 : 소비
 * */
function lineSeriesPivot4Main_spend1(chartId, data, title)
{
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
        noDataChartMsg(chartId);
        return;
    }

    data = mergeRows(data, ['lineGroup', 'category', 'valueGroup']); // 카테고리로
																		// 값을 합침

    // 공통역역
    // am4core.useTheme(am4themes_animated);//성능
    
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    var cData = mergeLineGroupData(data);

    chartReg[chartId].data = cData;

    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.fontSize = 13;
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName + "년";}) // 이벤트추가
    var axsValue = 0;
    var maxValue = 0;
    // 테이터 그룹별 구성
    $.each(data, function (index, item)   {
    	if (item.value >= maxValue) 
    		maxValue = item.value + (item.value / 2);
    });	    
    maxValue += 10;
    //maxValue = Math.ceil(maxValue / parseInt(stdValue))*stdValue;    
    var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    if (!isNull(title)) {
        valueAxis.title.text = title;
        valueAxis.title.fontSize = 13;
    }
    valueAxis.title.fontSize = 11;
    valueAxis.fontSize = 11;
    valueAxis.min = 0;
    valueAxis.max = maxValue;
	valueAxis.renderer.minWidth = 20;
	valueAxis.numberFormatter = new am4core.NumberFormatter();
	valueAxis.numberFormatter.numberFormat = '#,##a';
	valueAxis.numberFormatter.bigNumberPrefixes = [
//		 {number:1e+3,  suffix:' k'}
		{number:1e+8,  suffix:' 억'}
//		,{number:1e+12, suffix:' 조'}
	];
	//valueAxis.renderer.maxWidth = 100;

    valueAxis.tooltip.disabled = true;
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;

   // chartReg[chartId].cursor.maxTooltipDistance = -1;
    let numberFormatter = new am4core.NumberFormatter();
        numberFormatter = valueAxis.numberFormatter;
    
    var lineSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        lineSet.add(item.lineGroup);
    });
    let names1 = ['관광','비관광'];
    let names2 = ['역내 소비비율','역외 소비비율'];
    let colors = ['#47a3e0','#f36464'];
    lineSet.forEach(function (index, item)
    {
    	let names = "";
    	let colors = "";
    	let tooltipNm = "";
    	switch(item) {
    	case "1":
    		names = "관광";
    		tooltipNm ="관광";
    		colors = "#47a3e0";
    		break;
    	case "2":
    		names = "지역 내 소비비율";
    		tooltipNm ="지역 내 소비금액"
    		colors = "#47a3e0";
    		break;
    	case "3":
    		names = "비관광";
    		tooltipNm ="비관광";
    		colors = "#f36464";
    		break;
    	case "4":
    		names = "지역 외 소비비율";
    		tooltipNm = "지역 외 소비금액"
    		colors = "#f36464";
    		break;
		default:
			break;
    	}
    	
    	
        var series = chartReg[chartId].series.push(new am4charts.ColumnSeries());
        series.dataFields.categoryX = "category";
        series.dataFields.valueY = "value" + item;
        series.dataFields.rate = "value2" + item;
        series.dataFields.label = item.label;
        series.yAxis = valueAxis;
        series.name = names;
        series.legendSettings.labelText = names;
        series.stroke = colors;
        series.fill = colors;        
        series.strokeWidth = 2;
        //series.tooltipText = names + ' : {valueY.value.formatNumber("' + numberFormatter  + '")}[/]';
        series.tooltipText = tooltipNm + " : " + "{valueY.value}" + "억";
    	    	
    	var bullet = series.bullets.push(new am4charts.LabelBullet());
    	bullet.interactionsEnabled = false;
    	bullet.label.text = "{rate}" + "%";
    	bullet.label.fontsize = "12";
    	bullet.label.truncate = false;
    	bullet.label.fill = am4core.color("#000");
        bullet.tooltipText = "{valueY.value}";
    	bullet.align = "center";
    	bullet.dy    = -10;
    	/*
    	bullet.label.adapter.add('text', function(text, target){
			console.log( text );
			const regex = /\{(\w+)\}/;
			const match = text.match( regex );
			console.log( match[1] );
			
			let  rate = target.dataItem.dataContext[target.dataItem.component.dataFields.rate] ;
		
			if( rate.toString().length  > 2 && rate.toString().length  <= 3 ){
				target.fontsize = 10;
				target.truncate = false;
			}
			
			return text ;
		});
		*/
		
    });

    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;

    // legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.marginBottom = 0; 
    chartReg[chartId].legend.fontSize = 12;
    var markerTemplate = chartReg[chartId].legend.markers.template;//legend 사이즈
    markerTemplate.width = 9;
    markerTemplate.height = 9;
   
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

            row['value'+item.lineGroup]  = nvl(row['value'+item.lineGroup]) * 1 + nvl(item.value) * 1;
            row['value2'+item.lineGroup]  = nvl(row['value2'+item.lineGroup]) * 1 + nvl(item.rate) * 1;
        });

        var data = new Array();

        $.each(objtmp, function (index, item)
        {
            data.push(item);
        });
        return data;
    }

    return chartReg[chartId];

}

/*
 * 인구감소지역현황 > 지역별 관광/비관광 소비 현황 : 지역주민 1인당 지역 내, 외 소비액(추정)
 * */
function lineSeriesPivot4Main_spend2(chartId, data, title)
{
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
        noDataChartMsg(chartId);
        return;
    }

    data = mergeRows(data, ['lineGroup', 'category', 'valueGroup']); // 카테고리로  값을 합침

    // 공통역역
    // am4core.useTheme(am4themes_animated);//성능
    
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    var cData = mergeLineGroupData(data);

    chartReg[chartId].data = cData;


    // ---------------------------------------------값별
	// 버튼------------------------------------------------------------
    var valueSet = new Set();
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        valueSet.add(item.valueGroup);
    });


    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.fontSize = 13;
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName + "년";}) // 이벤트추가

    var axsValue = 0;
    var maxValue = 0;
    // 테이터 그룹별 구성
    $.each(data, function (index, item)   {
    	if (item.value >= maxValue) maxValue = item.value;
    });	    
    maxValue += 100;
    
    var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    //valueAxis.title.text = '%'
    if (!isNull(title)) {
        valueAxis.title.text     = title;
        valueAxis.title.fontSize = 11;
    }
    valueAxis.title.fontSize = 12;
    valueAxis.fontSize = 13;
    valueAxis.tooltip.disabled = true;    
    valueAxis.min = 0;
    valueAxis.max = maxValue;
	valueAxis.renderer.minGridDistance = 30;
	
	valueAxis.numberFormatter = new am4core.NumberFormatter();
	valueAxis.numberFormatter.numberFormat = '#,##a';
	valueAxis.numberFormatter.bigNumberPrefixes = [
//		 {number:1e+3,  suffix:' 천원'}
	{number:1e+6, suffix:' 백만'}
//		,{number:1e+8,  suffix:' 억'}		
//		,{number:1e+12, suffix:' 조'}
	];
	
	chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    
    var lineSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        lineSet.add(item.lineGroup);
    });
    let names = ['지역주민 1인당 지역 내 소비액','지역주민 1인당 지역 외 소비액'];
    let colors = ['#47a3e0','#f36464'];
    lineSet.forEach(function (index, item)
    {
        var series = chartReg[chartId].series.push(new am4charts.LineSeries());
        series.dataFields.categoryX = "category";
        series.dataFields.valueY = "value" + item;
        series.yAxis = valueAxis;
        series.name = names[index-1];
        series.legendSettings.labelText = names[index-1];
        series.stroke = colors[index-1];
        series.fill = colors[index-1];
        series.tooltipText = names[index-1] + " : " + "{valueY.value}" + "천원";
        series.strokeWidth = 2;

        var bullet = series.bullets.push(new am4charts.CircleBullet());
        bullet.circle.radius = 3;
        bullet.circle.strokeWidth = 2;
        bullet.circle.fill = colors[index-1];
        bullet.tooltipText = "{valueY.value}";
        bullet.hoverOnFocus = true;
    });


    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;

    // legend
    chartReg[chartId].legend = new am4charts.Legend();
    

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

            row['value'+item.lineGroup]  = nvl(row['value'+item.lineGroup]) * 1 + nvl(item.value) * 1;
        });

        var data = new Array();

        $.each(objtmp, function (index, item)
        {
            data.push(item);
        });
        return data;
    }

    return chartReg[chartId];
}

/*
 * 지역별 분석 > 지역별 현황 > 자동화 리포트 : 활성화 지수
 */
function lineSeriesPivot4Main_acti_pdf(chartId, data, title, doneChkMap)
{
	rmLoading(chartId);
	
	var el = document.getElementById(chartId);
	if (el != null) {
		el.style.display = "block";
		el.classList.add("loading");
	}
	
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
    	rmLoading(chartId);
    	
    	if (typeof doneChkMap != 'undefined') {
    		doneChkMap.set(chartId, true );
    	}
    	
        noDataChartMsg(chartId);
        return;
    }

    data = mergeRows(data, ['lineGroup', 'category', 'valueGroup']); // 카테고리로
																		// 값을 합침

    // 공통역역
// am4core.useTheme(am4themes_animated);//성능
    
    maybeDisposeChart(chartId);
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    
    chartReg[chartId].events.on("appeared", function(ev){
    	rmLoading(chartId);
        if (typeof doneChkMap != 'undefined') {
        	doneChkMap.set(chartId, true );
        }
    });
    
    var cData = mergeLineGroupData(data);

    chartReg[chartId].data = cData;


    // ---------------------------------------------값별
	// 버튼------------------------------------------------------------
    var valueSet = new Set();
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        valueSet.add(item.valueGroup);
    });


    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 10;

    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가

    var maxValue = 0;
    $.each(data, function (index, item)   {
    	if (item.value >= maxValue) maxValue = item.value;
    });	    
    maxValue += 2;
    //maxValue = Math.ceil(maxValue / parseInt(stdValue))*stdValue;    

    var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    if (!isNull(title)) {
        valueAxis.title.fontSize = 11;
    }
    valueAxis.min = 0;
	valueAxis.max = 100;
    //valueAxix.stricMinMax = ture;
	//valueAxis.renderer.minGridDistance = 10;
	//valueAxis.renderer.maxWidth = 10;
	
    valueAxis.tooltip.disabled = true;
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
// chartReg[chartId].cursor.maxTooltipDistance = -1;
    
    var lineSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        lineSet.add(item.lineGroup);
    });
    let names = ['관광활성화 지수'];
    let colors = ['#47a3e0'];
    var iloop = 0;
    lineSet.forEach(function (index, item)
    {
    	iloop++;
        var series = chartReg[chartId].series.push(new am4charts.LineSeries());
        series.dataFields.categoryX = "category";
        series.dataFields.valueY = "value" + item;
        series.yAxis = valueAxis;
        series.name = names[index-1];
        series.legendSettings.labelText = names[index-1];
        series.stroke = colors[index-1];
        series.fill = colors[index-1];
        series.tooltipText = "관광활성화 지수 :" +"{valueY.value}";
        series.strokeWidth = 2;

        /*var bullet = series.bullets.push(new am4charts.CircleBullet());
        bullet.circle.radius = 3;
        bullet.circle.strokeWidth = 2;
        bullet.circle.fill = colors[index-1];*/
        
        var bullet = series.bullets.push(new am4charts.Bullet());
        bullet.tooltipText = "{valueY.value}%";
        bullet.hoverOnFocus = true;
        
        var image = bullet.createChild(am4core.Image);
        image.href = "/images/portal/icon/bullet"+iloop+".svg"
        image.width = 20;
        image.height = 20;
        
        image.horizontalCenter = "middle";
        image.verticalCenter = "middle";
        image.filters.push(new am4core.DropShadowFilter());
    });

    categoryAxis.events.on("sizechanged", function(ev){
    	
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -30;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });
    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;

  // legend
//    chartReg[chartId].legend = new am4charts.Legend();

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
                objtmp[item.category] = JSON.parse(JSON.stringify(item)); // 첫번째는
																			// item을
																			// 넣는다
																			// deepcopy
            }

            var row = objtmp[item.category]; // 종류를 가져온다.

            row['value'+item.lineGroup]  = nvl(row['value'+item.lineGroup]) * 1 + nvl(item.value) * 1;
        });

        var data = new Array();

        $.each(objtmp, function (index, item)
        {
            data.push(item);
        });

        return data;
    }

    // 파일다운로드
    //fileDownLoad(chart);

    // 차트 공통
// commonLoad(chart);

    return chartReg[chartId];
}

/*
 * 지역별 분석 > 지역별 현황 > 자동화 리포트 : 인구감소지역
 */
function lineSeriesPivotResort_acti_pdf(chartId, data, titleName, unit, doneChkMap) {
	 
	rmLoading(chartId);
	
	var el = document.getElementById(chartId);
	if (el != null) {
		el.style.display = "block";
		el.classList.add("loading");
	}
	
    // 데이터의 크기가 없으면 그리지 않는다
    if (isNull(data) || data.length == 0) {
    	rmLoading(chartId);
    	if (typeof doneChkMap != 'undefined') {
    		doneChkMap.set(chartId, true );
    	}
    	
        noDataChartMsg(chartId);
        return;
    }
 
    data = mergeRows(data, [ 'lineGroup', 'category', 'valueGroup' ]); // 카테고리로
	// 값을 합침
    
    maybeDisposeChart(chartId);
	chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	chartReg[chartId].events.on("appeared", function(ev){
    	rmLoading(chartId);
        if (typeof doneChkMap != 'undefined') {
        	doneChkMap.set(chartId, true );
        }
    });
	
	chartReg[chartId].width = am4core.percent(100);
	chartReg[chartId].numberFormatter.numberFormat = '#,###';
	// 공통역역
//	am4core.useTheme(am4themes_animated);
	if(!isNull(titleName)){
		var title = chartReg[chartId].titles.create();
		title.text = "[bold font-size: 8]" + titleName;
		title.textAlign = "middle";
	}

	var list = new Array();
	var templist = new Array();
	
	// 현재선택된 년도의 rows
	$.each(data, function(index, item) {
		if (item.valueGroup == "외부방문자(b+c)" || item.valueGroup == "전체지출액(a+b+c)" || item.valueGroup == '전체'  
			|| item.valueGroup == "숙박자수(b+c+d)"  || item.valueGroup == "1일"   || item.valueGroup == "총소비") {
			list.push(item);
		}
	});
	var cData = mergeLineGroupData(list);
// var cData = data;
	
	chartReg[chartId].data = cData;
	
	var valueSet = new Set();
	
	// 테이터 그룹별 구성
	$.each(data, function(index, item) {
	if(item.valueGroup == "외부방문자의 전년대비증감률(%)"){
	return
	}
	valueSet.add(item.valueGroup);
	});
	// 버튼컨테이너추가
    var cindex = 0
    // 버튼컨테이너추가
//    var valueBtnCont = addButtoncontainer(chartReg[chartId], "bottom", 20);
//    var valueBtnCont2 = addButtoncontainer(chartReg[chartId], "bottom", 20);

    var buttons = new Array();

    valueSet.forEach(function(value) {
        if (isNull(value)) {
            return;
        }
		
		var list = new Array();
		// 현재선택된 년도의 rows
		$.each(data, function(index, item) {
//			$.each(buttons, function(idx, btn) {
				// 버튼이 활성화되어 있을때만 추가
//				if (btn.isActive) {
//					if (item.valueGroup == btn.label.text) {
						list.push(item);
//					}
//				}
//			});
		});
		var chartData = mergeLineGroupData(list);
		
		chartReg[chartId].data = chartData;
		
//		});
	});    
	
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
	valueAxis.numberFormatter.numberFormat = '#,##a';
	valueAxis.numberFormatter.bigNumberPrefixes = [
	{number:1e+3,  suffix:' k'}
	//,{number:1e+8,  suffix:' 억'}
	//,{number:1e+12, suffix:' 조'}
	];
	valueAxis.fontSize = 12;
	valueAxis.tooltip.disabled = true;
	valueAxis.min = 0;
	valueAxis.max = 100;
	
	chartReg[chartId].cursor = new am4charts.XYCursor();
	chartReg[chartId].cursor.lineX.disabled = true;
	chartReg[chartId].cursor.lineY.disabled = true;
	//chartReg[chartId].cursor.maxTooltipDistance = -1;
	
	var lineSet = new Set();
	
	// 테이터 그룹별 구성
	$.each(data, function(index, item) { 
	lineSet.add(item.lineGroup);
	});
	
	let color1 = injeColor.slice();
	let color2 = injeColor.slice();
	let color3 = injeColor.slice();
	
	var iloop = 0;
	lineSet.forEach(function(index, item) {
		iloop++;
		var series = chartReg[chartId].series.push(new am4charts.LineSeries());
		// series.dataFields.dateX = "date";
		series.dataFields.categoryX = "category";
		series.dataFields.valueY = "value" + item;
		
		series.yAxis = valueAxis;
		series.tooltipText = item + " : {valueY.value} " + unit;
		series.tooltip.label.fill = am4core.color("#000000");
		series.stroke = color2.shift();
		series.strokeWidth = 2;
		series.name = item;
		
		/*var bullet = series.bullets.push(new am4charts.CircleBullet());
		bullet.circle.radius = 2;
		bullet.circle.strokeWidth = 2;
		bullet.circle.fill = color1.shift();
		bullet.tooltipText = item + " : {valueY.value} " + unit;
	    bullet.hoverOnFocus = true;*/
		
		series.tooltip.getFillFromObject = false;
		series.tooltip.background.fill = color3.shift();
		
		var bullet = series.bullets.push(new am4charts.Bullet());
        bullet.tooltipText = item + " : {valueY.value} " + unit;
        bullet.hoverOnFocus = true;
        
        var image = bullet.createChild(am4core.Image);
        if (iloop >26)
        	{
        	iloop = 0;
        	iloop++;
        	}
        image.href = "/images/portal/icon/bullet"+iloop+".svg"
        image.width = 10;
        image.height = 10;
        
        image.horizontalCenter = "middle";
        image.verticalCenter = "middle";
        image.filters.push(new am4core.DropShadowFilter());
		
	});
	
	// legend
	var legendContainer = am4core.create("legenddiv", am4core.Container);
	legendContainer.width = am4core.percent(100);
	legendContainer.height = am4core.percent(100);
	
	chartReg[chartId].legend = new am4charts.Legend();
	chartReg[chartId].legend.parent = legendContainer;
	/*chartReg[chartId].legend.position = "right";
	chartReg[chartId].legend.maxWidth = 300;*/
	/*chartReg[chartId].legend.valign = "top";
	chartReg[chartId].legend.marginBottom = 0; 
	chartReg[chartId].legend.fontSize = 12;
	chartReg[chartId].legend.equalWidths = false;
	chartReg[chartId].legend.valueWidth = 0;
	chartReg[chartId].legend.maxHeight = 10;*/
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
	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
	if (cellWidth < axis.renderer.labels.template.maxWidth){
	axis.renderer.labels.template.rotation = -30;
	axis.renderer.labels.horizontalCenter = "right";
	axis.renderer.labels.verticalCenter = "middle";
	}
	else {
	axis.renderer.labels.template.rotation = 0;
	axis.renderer.labels.horizontalCenter = "middle";
	axis.renderer.labels.verticalCenter = "top";    		
	}
	// 강제로 각도 처리
	axis.renderer.labels.template.rotation = -30;
	axis.renderer.labels.horizontalCenter = "right";
	axis.renderer.labels.verticalCenter = "middle";
	});
	// 파일다운로드
	//fileDownLoad(chartReg[chartId]);
	
	// 차트 공통
	// commonLoad(chart);

    return chartReg[chartId];
}

/*
 * 자동화 리포트 > 인구감소지역 
 * - 주민 1인당 지역 내 소비 대체에 필요한 관광객 수 
 */
function lineSeriesPivot4Main_popl1_pdf(chartId, data, title, doneChkMap)
{
	var el = document.getElementById(chartId);
	if (el != null) {
		el.style.display = "block";
		el.classList.add("loading");
	}
	
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
    	rmLoading(chartId);
    	
    	if (typeof doneChkMap != 'undefined') {
    		doneChkMap.set(chartId, true );
    	}
    	
        noDataChartMsg(chartId);
        return;
    }

    data = mergeRows(data, ['lineGroup', 'category', 'valueGroup']); // 카테고리로 값을 합침

    // 공통역역
    // am4core.useTheme(am4themes_animated);//성능
    maybeDisposeChart(chartId);
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    
    chartReg[chartId].events.on("appeared", function(ev){
    	rmLoading(chartId);
        if (typeof doneChkMap != 'undefined') {
        	doneChkMap.set(chartId, true );
        }
    });
    
    var cData = mergeLineGroupData(data);

    chartReg[chartId].data = cData;

    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.fontSize = 13;
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가
    var axsValue = 0;
    var maxValue = 0;
    // 테이터 그룹별 구성
    $.each(data, function (index, item)   {
    	if (item.value >= maxValue) maxValue = item.value;
    });	    
    maxValue += 10;
    //maxValue = Math.ceil(maxValue / parseInt(stdValue))*stdValue;    
    var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    if (!isNull(title)) {
        valueAxis.title.text = title;
        valueAxis.title.fontSize = 13;
    }
    valueAxis.title.fontSize = 11;
    valueAxis.fontSize = 11;
    valueAxis.min = 0;
    valueAxis.max = maxValue;
	valueAxis.renderer.minWidth = 20;
	//valueAxis.renderer.maxWidth = 100;

    valueAxis.tooltip.disabled = true;
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;

    //chartReg[chartId].cursor.maxTooltipDistance = -1;
    
    var lineSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        lineSet.add(item.lineGroup);
    });
    let names = ['숙박','당일'];
    let colors = ['#47a3e0','#f36464'];
    lineSet.forEach(function (index, item)
    { 
        var series = chartReg[chartId].series.push(new am4charts.ColumnSeries());
        series.dataFields.categoryX = "category";
        series.dataFields.valueY = "value" + item;
        //series.dataFields.label  =  item.label;
        series.yAxis = valueAxis;
        series.name = names[index-1];
        series.legendSettings.labelText = names[index-1];
        series.stroke = colors[index-1];
        series.fill = colors[index-1];
        series.tooltip.disabled = true; 
	 	var stm  = [];
		var line = 0;
		stm[line++] = "[bold]{label} \n";
		stm[line++] = "관광대체 소비규모 :  {onpByTursmRpmCnsmScleAmtDisp} 명 \n";
		stm[line++] = "국내숙박 :  {lodgPsonNumDisp} 명 \n";
		stm[line++] = "국내당일 :  {thdyPsonNumDisp} 명 \n"; 
        series.strokeWidth = 2;
    	var bullet = series.bullets.push(new am4charts.LabelBullet());
    	bullet.interactionsEnabled = false;
    	bullet.label.text = "{valueY.value}";
    	bullet.label.fill = am4core.color("#000");
    	bullet.align = "center";
    	bullet.dy    = -10;
    	
	    //bullet.locationY  = 0.5;   	    	
    	//bullet.label.background.fill = am4core.color("#fff");
    	//bullet.label.fillOpacity = 0.8;
        series.columns.template.events.on("hit", function(event) {
        	chartReg[chartId].closeAllPopups();
   	    	if (typeof event.target.dataItem.dataContext.label !== 'undefined') {
            	var popupLabel     = event.target.dataItem.dataContext.label;
            	var popupOnpByTursmRpmCnsmScleAmt  = event.target.dataItem.dataContext.onpByTursmRpmCnsmScleAmt;
            	var popupLodgPsonNum  = event.target.dataItem.dataContext.lodgPsonNum;
            	var popupThdyPsonNum  = event.target.dataItem.dataContext.thdyPsonNum;
                var posX = event.target.realX;
                var posY = event.target.realY;
            	var popupDia = chartReg[chartId].openPopup(
    				"<div class=\"align-left\">"     
            			+"<span>관광대체 소비규모 : "+Math.round(popupOnpByTursmRpmCnsmScleAmt/1000).toLocaleString()+"천원</span><br>"
            			+"<span>국내숙박 : "+popupLodgPsonNum.toLocaleString()+"명</span><br>"
            			+"<span>국내당일 : "+popupThdyPsonNum.toLocaleString()+"명</span>"
                     +"</div>"); 
            	var addX = 0;
            	var addY = 0;
            	//if (event.svgPoint.x >= 900)
            	if (posX  >= 200)
            	{
            		addX = -300;
            	}
            	if (posY >= 150)
            	{
            		addY = -100;
            	}
            	popupDia.left   = posX + 80 +addX;
            	popupDia.top    = posY + addY;
            	popupDia.title  = popupLabel;
        	}
        });
    });

    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;

    // legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.marginBottom = 0; 
    chartReg[chartId].legend.fontSize = 12;
    var markerTemplate = chartReg[chartId].legend.markers.template;//legend 사이즈
    markerTemplate.width = 9;
    markerTemplate.height = 9; 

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

            row['value'+item.lineGroup]  = nvl(row['value'+item.lineGroup]) * 1 + nvl(item.value) * 1;
        });

        var data = new Array();

        $.each(objtmp, function (index, item)
        {
            data.push(item);
        });
        return data;
    }    

    return chartReg[chartId];
}

/*
 * 자동화 리포트 > 인구감소지역
 *  - 주민등록 인구 대비 방문자 수(KT) 
 */
function lineSeriesPivot4Main_popl2_pdf(chartId, data, title, doneChkMap)
{
	var el = document.getElementById(chartId);
	if (el != null) {
		el.style.display = "block";
		el.classList.add("loading");
	}	
	
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
    	rmLoading(chartId);
    	
    	if (typeof doneChkMap != 'undefined') {
    		doneChkMap.set(chartId, true );
    	}
    	
        noDataChartMsg(chartId);
        return;
    }

    data = mergeRows(data, ['lineGroup', 'category', 'valueGroup']); // 카테고리로
																		// 값을 합침

    // 공통역역
    // am4core.useTheme(am4themes_animated);//성능
    maybeDisposeChart(chartId);
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    
    chartReg[chartId].events.on("appeared", function(ev){
    	rmLoading(chartId);
        if (typeof doneChkMap != 'undefined') {
        	doneChkMap.set(chartId, true );
        }
    });
    
    var cData = mergeLineGroupData(data);

    chartReg[chartId].data = cData;

    // ---------------------------------------------값별
	// 버튼------------------------------------------------------------
    var valueSet = new Set();
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        valueSet.add(item.valueGroup);
    });

    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.fontSize = 13;
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가

    var axsValue = 0;
    var maxValue = 0;
    // 테이터 그룹별 구성
    $.each(data, function (index, item)   {
    	if (item.value >= maxValue) maxValue = item.value;
    });	    
    maxValue += 100;
    
    var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    //valueAxis.title.text = '%'
    if (!isNull(title)) {
        valueAxis.title.text     = title;
        valueAxis.title.fontSize = 11;
    }
    valueAxis.title.fontSize = 12;
    valueAxis.fontSize = 13;
    valueAxis.tooltip.disabled = true;
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    valueAxis.min = 0;
    valueAxis.max = maxValue;
	valueAxis.renderer.minGridDistance = 30;
	//valueAxis.renderer.maxWidth = 100;
	// chartReg[chartId].cursor.maxTooltipDistance = -1;
    
    var lineSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        lineSet.add(item.lineGroup);
    });
    let names = ['현지인 방문자 수','외지인 방문자 수'];
    let colors = ['#47a3e0','#f36464'];
    lineSet.forEach(function (index, item)
    {
        var series = chartReg[chartId].series.push(new am4charts.LineSeries());
        series.dataFields.categoryX = "category";
        series.dataFields.valueY = "value" + item;
        series.yAxis = valueAxis;
        series.name = names[index-1];
        series.legendSettings.labelText = names[index-1];
        series.stroke = colors[index-1];
        series.fill = colors[index-1];
        series.tooltipText = "{valueY.value}";
        series.strokeWidth = 2;

        var bullet = series.bullets.push(new am4charts.CircleBullet());
        bullet.circle.radius = 3;
        bullet.circle.strokeWidth = 2;
        bullet.circle.fill = colors[index-1];
        bullet.tooltipText = "{valueY.value}";
        bullet.hoverOnFocus = true;
    });

    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;

    // legend
    chartReg[chartId].legend = new am4charts.Legend();    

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

            row['value'+item.lineGroup]  = nvl(row['value'+item.lineGroup]) * 1 + nvl(item.value) * 1;
        });

        var data = new Array();

        $.each(objtmp, function (index, item)
        {
            data.push(item);
        });
        return data;
    }
    
    return chartReg[chartId];
}

/*
 * 자동화 리포트 > 인구감소지역
 *  - 고령화,유소년 비율 
 *  - 전입전출이동규모 
 */
function lineSeriesPivot4Main_popl3_pdf(chartId, data, title, doneChkMap)
{
	var el = document.getElementById(chartId);
	if (el != null) {
		el.style.display = "block";
		el.classList.add("loading");
	}
	
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
    	rmLoading(chartId);
    	
    	if (typeof doneChkMap != 'undefined') {
    		doneChkMap.set(chartId, true );
    	}
    	
        noDataChartMsg(chartId);
        return;
    }

    data = mergeRows(data, ['lineGroup', 'category', 'valueGroup']); // 카테고리로 값을 합침 

    // 공통역역
    // am4core.useTheme(am4themes_animated);//성능    
    maybeDisposeChart(chartId);
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    
    chartReg[chartId].events.on("appeared", function(ev){
    	rmLoading(chartId);
        if (typeof doneChkMap != 'undefined') {
        	doneChkMap.set(chartId, true );
        }
    });
    
    var cData = mergeLineGroupData(data);

    chartReg[chartId].data = cData;


    // ---------------------------------------------값별
	// 버튼------------------------------------------------------------
    var valueSet = new Set();
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        valueSet.add(item.valueGroup);
    });

    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.fontSize = 13;
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가

    var axsValue = 0;
    var maxValue = 0;
    // 테이터 그룹별 구성
    $.each(data, function (index, item)   {
    	if (item.value >= maxValue) maxValue = item.value;
    });	    
    maxValue += 10;

    var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    //valueAxis.title.text = '%'
    if (!isNull(title)) {
    	valueAxis.title.text    = '비율 (%)';
        valueAxis.title.fontSize = 11;
    }
    valueAxis.title.fontSize = 13;
    valueAxis.fontSize = 13;
    valueAxis.tooltip.disabled = true;
    valueAxis.min = 0;
    valueAxis.max = maxValue;
	valueAxis.renderer.minWidth = 20;
	//valueAxis.renderer.maxWidth = 100;

    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    // chartReg[chartId].cursor.maxTooltipDistance = -1;
    
    var lineSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        lineSet.add(item.lineGroup);
    });
    let names = ['고령화 비율','유소년 비율'];
    let colors = ['#47a3e0','#f36464'];
    lineSet.forEach(function (index, item)
    {
        var series = chartReg[chartId].series.push(new am4charts.LineSeries());
        series.dataFields.categoryX = "category";
        series.dataFields.valueY = "value" + item;
        series.yAxis = valueAxis;
        series.name = names[index-1];
        series.legendSettings.labelText = names[index-1];
        series.stroke = colors[index-1];
        series.fill = colors[index-1];
        series.tooltipText = "{valueY.value}%";
        series.strokeWidth = 2;

        var bullet = series.bullets.push(new am4charts.CircleBullet());
        bullet.circle.radius = 3;
        bullet.circle.strokeWidth = 2;
        bullet.circle.fill = colors[index-1];
        bullet.tooltipText = "{valueY.value}%";
        bullet.hoverOnFocus = true;
    });

    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;

    // legend
    chartReg[chartId].legend = new am4charts.Legend();
    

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

            row['value'+item.lineGroup]  = nvl(row['value'+item.lineGroup]) * 1 + nvl(item.value) * 1;
        });

        var data = new Array();

        $.each(objtmp, function (index, item)
        {
            data.push(item);
        });
        return data;
    }

    return chartReg[chartId];
}

/*
 * 자동화 리포트 > 인구감소지역
 *  - 인구밀도
 *  - 청년 순 이동률
 *  - 조출생률 
 *  - 재정자립도 
 *  - 재정자주도 
 *  - 사망률
 */
function lineSeriesPivot4Main_popl4_pdf(chartId, data, title, doneChkMap)
{
	var el = document.getElementById(chartId);
	if (el != null) {
		el.style.display = "block";
		el.classList.add("loading");
	}
	
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
    	rmLoading(chartId);
    	
    	if (typeof doneChkMap != 'undefined') {
    		doneChkMap.set(chartId, true );
    	}
    	
        noDataChartMsg(chartId);
        return;
    }

    data = mergeRows(data, ['lineGroup', 'category', 'valueGroup']); // 카테고리로 값을 합침

    // 공통역역
    // am4core.useTheme(am4themes_animated);//성능
    maybeDisposeChart(chartId);
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    
    chartReg[chartId].events.on("appeared", function(ev){
    	rmLoading(chartId);
        if (typeof doneChkMap != 'undefined') {
        	doneChkMap.set(chartId, true );
        }
    });
    
    var cData = mergeLineGroupData(data);

    chartReg[chartId].data = cData;

    // ---------------------------------------------값별
	// 버튼------------------------------------------------------------
    var valueSet = new Set();
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        valueSet.add(item.valueGroup);
    });


    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 1;

    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가

    var maxValue = 0;
    var minValue = 0;
    $.each(data, function (index, item)   {
        if (item.value > 0) {
        	if (item.value >= maxValue) maxValue = item.value;
        } else {
        	if (item.value <= minValue) minValue = item.value;
        }
    });
    if (maxValue <= 0 ) {
        maxValue = 1;
    } else {
        maxValue += maxValue;
    } 
   	minValue += minValue;
    
    //maxValue = Math.ceil(maxValue / parseInt(stdValue))*stdValue;    

    var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    if (!isNull(title)) {
        valueAxis.title.text     = title;
        valueAxis.title.fontSize = 13;
    }
    valueAxis.min = minValue;
    valueAxis.max = maxValue;
    //valueAxix.stricMinMax = ture;
	//valueAxis.renderer.minGridDistance = 10;
	//valueAxis.renderer.maxWidth = 10;
	
    valueAxis.tooltip.disabled = true;
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    // chartReg[chartId].cursor.maxTooltipDistance = -1;
    
    var lineSet = new Set();
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        lineSet.add(item.lineGroup);
    });
    
    let names = new Array();
   
    if (data[0].valueGroup  != undefined && data[0].valueGroup != null) {
        names.push(data[0].valueGroup);
    }
    let colors = ['#47a3e0'];
    let bulletIdx = 0;
    
    if (data[0].bullet != undefined && data[0].bullet != null ) {
    	bulletIdx = data[0].bullet - 1; 
    } 
    var iloop = bulletIdx;
    lineSet.forEach(function (index, item)
    {
    	iloop++;
        var series = chartReg[chartId].series.push(new am4charts.LineSeries());
        series.dataFields.categoryX = "category";
        series.dataFields.valueY = "value" + item;
        series.yAxis = valueAxis;
        series.name = names[index-1];
        series.legendSettings.labelText = names[index-1];
        series.stroke = colors[index-1];
        series.fill = colors[index-1];
        if (data[index-1] != undefined && data[index-1].tooltipText != undefined && data[index-1].tooltipText != null ) {
        	series.tooltipText = "{valueY.value}"+data[index-1].tooltipText;
        } else {
        	series.tooltipText = "{valueY.value}";
        }
        series.strokeWidth = 2;

        /*var bullet = series.bullets.push(new am4charts.CircleBullet());
        bullet.circle.radius = 3;
        bullet.circle.strokeWidth = 2;
        bullet.circle.fill = colors[index-1];*/
        
        var bullet = series.bullets.push(new am4charts.Bullet());
        if (data[index-1] != undefined && data[index-1].tooltipText != undefined && data[index-1].tooltipText != null ) {
        	bullet.tooltipText = "{valueY.value}"+data.tooltipText;
        } else {
        	bullet.tooltipText = "{valueY.value}";
        }
        bullet.hoverOnFocus = true;
        
        var image = bullet.createChild(am4core.Image);
        image.href = "/images/portal/icon/bullet"+iloop+".svg"
        image.width = 20;
        image.height = 20;
        
        image.horizontalCenter = "middle";
        image.verticalCenter = "middle";
        image.filters.push(new am4core.DropShadowFilter());
    });

    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;

    // legend
    chartReg[chartId].legend = new am4charts.Legend();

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

            row['value'+item.lineGroup]  = nvl(row['value'+item.lineGroup]) * 1 + nvl(item.value) * 1;
        });

        var data = new Array();

        $.each(objtmp, function (index, item)
        {
            data.push(item);
        });

        return data;
    }

    return chartReg[chartId];
}

/*
 * 자동화 리포트 > 인구감소지역
 *  - 주민등록 인구 연령별 분포 추이 
 */
function stackChart_popl_pdf(chartId, data, title, doneChkMap)
{ 
	var el = document.getElementById(chartId);
	if (el != null) {
		el.style.display = "block";
		el.classList.add("loading");
	}
	
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
    	rmLoading(chartId);
    	
    	if (typeof doneChkMap != 'undefined') {
    		doneChkMap.set(chartId, true );
    	}
    	
        noDataChartMsg(chartId);
        return;
    }
	// am4core.useTheme(am4themes_animated);
    maybeDisposeChart(chartId);
	chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    
    chartReg[chartId].events.on("appeared", function(ev){
    	rmLoading(chartId);
        if (typeof doneChkMap != 'undefined') {
        	doneChkMap.set(chartId, true );
        }
    });
	
	chartReg[chartId].data = data; 

	// Create axes
	var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.renderer.minGridDistance = 10;
	categoryAxis.fontSize = 11;
	
    var maxValue = 0;
    // 테이터 그룹별 구성
    $.each(data, function (index, item)   {
    	var value = item.value1 + item.value2 + item.value3 + item.value4 + item.value5 + item.value6 + item.value7 + + item.value8;
    	
    	if (value >= maxValue) maxValue = value;
    });
    maxValue += Math.ceil(maxValue / 8); 
	var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
	
    if (!isNull(title)) {
        valueAxis.title.text     = title;
        valueAxis.title.fontSize = 13;
    }
	valueAxis.min = 0;
	valueAxis.max = maxValue;
	valueAxis.tooltip.disabled = true; 
	valueAxis.fontSize = 11;// fontSize>>
	
	
    let bulletIdx = 0;
    
    if (data[0].bullet != undefined && data[0].bullet != null ) {
    	bulletIdx = data[0].bullet - 1; 
    } 
    var iloop = bulletIdx;
	// Create series
	function createSeries(seriesType,field, name, colorfill) {
	  // Set up series
	  var series; 
	  if (seriesType == "line") {
		  series = chartReg[chartId].series.push(new am4charts.LineSeries());
		  series.strokeWidth = 2;
		  
		  
	  } else {
		  series = chartReg[chartId].series.push(new am4charts.ColumnSeries());
		  series.stacked = true;
		  series.stroke = colorfill;
		  series.columns.template.width = am4core.percent(60);
	  }
	  series.name = name;
	  series.dataFields.valueY = field;
	  series.dataFields.categoryX = "category";
	  series.fill = colorfill;
	  series.sequencedInterpolation = true;
	  
	  // Make it stacked
	  
	  // Configure columns
	  var stm  = [];
	  var line = 0;
	  stm[line++] = "[bold]{category} 년 \n";
	  stm[line++] = "10세이하 : {valueDisp1} 명 \n";
	  stm[line++] = "10세      : {valueDisp2} 명 \n";
	  stm[line++] = "20세      : {valueDisp3} 명 \n";
	  stm[line++] = "30세      : {valueDisp4} 명 \n";
	  stm[line++] = "40세      : {valueDisp5} 명 \n";
	  stm[line++] = "50세      : {valueDisp6} 명 \n";
	  stm[line++] = "60세      : {valueDisp7} 명 \n";
	  stm[line++] = "70세이상 : {valueDisp8} 명 \n";
	  stm[line++] = "총인구수  : {valueDispTot} 명" ;
	  if (seriesType != "line") {
		  series.columns.template.tooltipText = stm.join(' ');
		  series.columns.template.hoverOnFocus = true;
	  } else {
		  var bullet = series.bullets.push(new am4charts.Bullet());
          bullet.tooltipText = "총인구수: {valueY.value} 명";
          bullet.hoverOnFocus = true;
          var image = bullet.createChild(am4core.Image);
          image.href = "/images/portal/icon/bullet"+iloop+".svg"
          image.width = 10;
          image.height = 10;
          image.horizontalCenter = "middle";
          image.verticalCenter = "middle";
          image.filters.push(new am4core.DropShadowFilter());
	  }
	  
	  return series;
	}
	
	createSeries("column","value1", "10대이하", "#78c0dc");
	createSeries("column","value2", "10대", "#ffae86");
	createSeries("column","value3", "20대", "#ffd386");
	createSeries("column","value4", "30대", "#bbdfed");
	createSeries("column","value5", "40대", "#d4c3ff");
	createSeries("column","value6", "50대", "#9f9f9f");
	createSeries("column","value7", "60대", "#b8ced5");
	createSeries("column","value8", "70대 이상", "#a2f3ee");
	createSeries("line","valueDispTot", "총인구수", "#ffae86");

	// Legend
	chartReg[chartId].legend = new am4charts.Legend();	
	var markerTemplate = chartReg[chartId].legend.markers.template;//legend 사이즈
    markerTemplate.width = 10;
    markerTemplate.height = 10;
    chartReg[chartId].legend.fontSize = 11;
    
    return chartReg[chartId];
}

/*
 * 캠핑관광 현황 차트  
 */
function lineSeriesPivot4_lodg_camp(chartId, data, title)
{
	rmLoading(chartId);
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
        noDataChartMsg(chartId);
        return;
    }

    data = mergeRows(data, ['lineGroup', 'category', 'valueGroup']); // 카테고리로
																		// 값을 합침

    // 공통역역
// am4core.useTheme(am4themes_animated);//성능
    
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
    var cData = mergeLineGroupData(data);

    chartReg[chartId].data = cData;
    var params = {};

    // ---------------------------------------------값별
	// 버튼------------------------------------------------------------
    var valueSet = new Set();
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        valueSet.add(item.valueGroup);
    });
    var cindex = 0
    // 버튼컨테이너추가
//    var valueBtnCont = addButtoncontainer(chartReg[chartId], "bottom", -10);
//    var valueBtnCont2 = addButtoncontainer(chartReg[chartId], "bottom", 0);
    /*
    if (chartId == 'chart_2002'){
    var buttonContainer = am4core.create("buttondiv1", am4core.Container);
    }else if (chartId == 'chart_1002'){
    var buttonContainer = am4core.create("buttondiv3", am4core.Container);
    }
    buttonContainer.layout = "horizontal";
    buttonContainer.width = am4core.percent(70);
    buttonContainer.height = am4core.percent(40); 
    */
    var buttons = new Array();
	
    cindex++;
    valueSet.forEach(function(value) {
    	return; // 버튼이 콤보박스로 수정됨에 따라 버튼 미생성
        if (isNull(value)) {
            return;
        }
//        if(cindex  <= 4){
        	var button = addButton(buttonContainer, value);
//        } else {
//        	var button = addButton(valueBtnCont2, value);	
//        }
        cindex++;
        
 
        // 1개만활성화 고정값이 있는것과 없는것 분기 
        	if (buttons.length==0) {
        		button.isActive = true;
        	} else {
        		button.isActive = false;
        	} 
        	
        buttons.push(button);

        // 버튼 Event생성
        button.events.on("hit", function(event) {
            if (button.isActive) {
                return;
            }

            $.each(buttons, function(index, item) {
                item.isActive = false;
            });

            button.isActive = true;

            var list = new Array();

            // 현재선택된 년도의 rows
            $.each(data, function(index, item) {
                $.each(buttons, function(idx, btn) {
                    // 버튼이 활성화되어 있을때만 추가
                    if (btn.isActive) {
                        if (item.valueGroup == btn.label.text) {
                            list.push(item);
                        }
                    }
                });
            });

            var chartData = mergeLineGroupData(list);

            //chartReg[chartId].data = chartData;

            if (typeof cbDataChanged != 'undefined') {
                cbDataChanged(chartData);
            }
            if (chartId == 'chart_2002'){
              	 params = {
              			BASE_YM2 : $('#srchEndYear1').val() + $('#srchEndMm1').val(),
                      	SGG_CD   	: $('#sggCd').val(), 
                      	SGG_NM   	: $('#sggNm').val(), 
                      	selectOpng : event.target.group.textContent
                      	};
              }else if (chartId == 'chart_1002'){
              	 params = {
              			BASE_YM2 : $('#srchEndYear3').val() + $('#srchEndMm3').val(),
                      	SGG_CD   	: $('#sggCd').val(), 
                      	SGG_NM   	: $('#sggNm').val(), 
                      	selectOpng : event.target.group.textContent
                      	};
              }
            if (params.SGG_CD.length == 2){
            	if (params.SGG_CD == '98'){
            		if (chartId == 'chart_2002'){
            			local.chart_init_2001(params);	
            		}else if (chartId == 'chart_1002'){
            			local.chart_init_1001(params);	
            		}
            	}else {
            		if (chartId == 'chart_2002'){
            			local.chart_init_2001_2(params);	
            		}else if (chartId == 'chart_1002'){
            			local.chart_init_1001_2(params);
            		}
//            		local.chart_init_1001_2(params);	
            	}
            }else{
            	if (chartId == 'chart_2002'){
        			local.chart_init_2001_3(params);	
        		}else if (chartId == 'chart_1002'){
        			local.chart_init_1001_3(params);
        		}
            } 
        });
    });    

    // 옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 10;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.fontSize = 11;
    //categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가
    categoryAxis.tooltip.disabled = true;

        
    
    var axsValue = 0;
    var maxValue = 0;
    // 테이터 그룹별 구성
    $.each(data, function (index, item)   {
    	if (item.value >= maxValue) maxValue = item.value;
    });	    
    maxValue += 10;

    var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    //valueAxis.title.text = '%'
    if (!isNull(title)) {
    	valueAxis.title.text     = title;
        valueAxis.title.fontSize = 12;
    }
    valueAxis.title.fontSize = 12;
    valueAxis.fontSize = 12;
    valueAxis.tooltip.disabled = true;
    valueAxis.min = 0;
    valueAxis.max = maxValue;
	valueAxis.renderer.minWidth = 10;

    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    chartReg[chartId].cursor.maxTooltipDistance = -1;
    
    var lineSet  = new Set();
    var nameSet  = new Set();
    var colorSet = new Set();
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        lineSet.add(item.lineGroup);
        nameSet.add(item.valueGroup);
        colorSet.add(item.colorGroup);
    });
    var names = [...nameSet]; 
    var colors = [...colorSet]; 
    lineSet.forEach(function (index, item)
    {  
        var series = chartReg[chartId].series.push(new am4charts.ColumnSeries());
        series.dataFields.categoryX = "category";
        series.dataFields.valueY = "value" + item;
        series.yAxis = valueAxis;
        series.name = names[index-1];
        series.legendSettings.labelText = names[index-1];
        series.stroke = colors[index-1];
        series.fill = colors[index-1];
        series.stacked = true;
        series.columns.template.width = am4core.percent(60);

        series.tooltipHTML = "{category} : {value}" //+ item
        
        series.adapter.add("tooltipText",function(text, target) {
        	return
        	var tooltipData = target.tooltipDataItem.dataContext;
		    var stm  = [];
		    var line = 0;
	    	stm[line++] = "[bold]"+tooltipData.category.substr(0,4)+". "+tooltipData.category.substr(4,2)+"[/]\n";
			$.each(data, function (index, item)
		    {
				if (item.category == tooltipData.category) {
			
			    	stm[line++] = item.valueGroup + " : "+item.value.toLocaleString()+"\n";
				}
            });
    	    
        	return stm.join(' ');
        });
        series.strokeWidth = 2;
    });


    // 범위지정 옵션
    var rangeTemplate = categoryAxis.axisRanges.template;

  // legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.fontSize = 12;
    chartReg[chartId].legend.Top    = -20;
    chartReg[chartId].legend.marginTop    = 0;
    chartReg[chartId].legend.paadingTop   = 0;
    chartReg[chartId].legend.marginBottom = 0;
    chartReg[chartId].legend.paadingBottom = 0;
    
    chartReg[chartId].legend.maxWidth  = 400;
    
    chartReg[chartId].legend.itemContainers.template.height = 18;
    chartReg[chartId].legend.itemContainers.template.valign = "middle";
    chartReg[chartId].legend.itemContainers.template.paaddingTop = 1;
    chartReg[chartId].legend.itemContainers.template.paadingBottom = 1;
    chartReg[chartId].legend.position = "right";
/*    chartReg[chartId].legend.valign   = "top";*/
      chartReg[chartId].legend.valign   = "none";
    
 // v
    var marketTemplate = chartReg[chartId].legend.markers.template;
    marketTemplate.width  = 10; 
    marketTemplate.height  = 10; 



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
                objtmp[item.category] = JSON.parse(JSON.stringify(item)); // 첫번째는
																			// item을
																			// 넣는다
																			// deepcopy
            }

            var row = objtmp[item.category]; // 종류를 가져온다.

            row['value'+item.lineGroup]  = nvl(row['value'+item.lineGroup]) * 1 + nvl(item.value) * 1;
        });

        var data = new Array();

        $.each(objtmp, function (index, item)
        {
            data.push(item);
        });
        return data;
    }
    
 // X축 라벨 겹치지 않게 처리
    var label = valueAxis.renderer.labels.template;
    label.wrap = true;
    categoryAxis.events.on("sizechanged", function(ev){ 
    	var axis = ev.target;
    	// 사이즈봐서 각도 처리
    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
    	if (cellWidth < axis.renderer.labels.template.maxWidth){
    		axis.renderer.labels.template.rotation = -30;
    		axis.renderer.labels.horizontalCenter = "right";
    		axis.renderer.labels.verticalCenter = "middle";
    	}
    	else {
    		axis.renderer.labels.template.rotation = 0;
    		axis.renderer.labels.horizontalCenter = "middle";
    		axis.renderer.labels.verticalCenter = "top";    		
    	}
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    }); 

    return chartReg[chartId];
}

/*
 * 메뉴명 : 국가별 분석 > 방한여행 현황 > 방한항공 운항현황
 * 화면명 : 방한항공 운항
 * 내   용 : 출발 국가별 방한항공 운항현황 히트맵 
 * 수정일 : 2024.01.10
 */
function mapWorldMainAir(chartId, list, titleName)
{ 
	var srchCmltYn = '';
	var tabDiv = '';
   
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(list) || list.length == 0)
    {
    	noDataChartMsg(chartId);
        return;
    }
    
    // -----------------------년도별가공-----------------------------
    var dateGrp = []; // 데이터그룹
    var dateMap = {};
    var i      = 0 ; // 그룹인덱스

    // 테이터 그룹별 구성
    $.each(list, function (index, item)
    {
        if(isNull(dateMap[item.dateGroup]))
        {
            dateGrp[i++] = item.dateGroup;
            dateMap[item.dateGroup] = new Array(); // 첫번째는 item을 넣는다
        }
        var row = dateMap[item.dateGroup]; // 종류를 가져온다.

        row.push(item);
    });

    var currDateRows = dateMap[dateGrp[dateGrp.length-1]]; // 현재날자의 데이터

// am4core.useTheme(am4themes_animated); 
    var container    = am4core.create(chartId, am4core.Container);
    container.width  = am4core.percent(100);
    container.height = am4core.percent(100);
    container.tooltip = new am4core.Tooltip();
    container.tooltip.background.fill     = am4core.color("#000000");
    container.tooltip.background.stroke   = am4core.color("#3e99ec");
    container.tooltip.fontSize            = "0.9em";
    container.tooltip.getFillFromObject   = false;
    container.tooltip.getStrokeFromObject = false; 
    // -------------------------------------------------------차트생성---------------------------------------------------
    chartReg[chartId] = container.createChild(am4maps.MapChart);
    chartReg[chartId].height = am4core.percent(95);
    chartReg[chartId].valign = "middle";
    
    // ----------------------------------------------------지도데이터생성------------------------------------------------
    chartReg[chartId].geodata    = am4geodata_worldLow; // 세계지도
    chartReg[chartId].projection = new am4maps.projections.Miller(); // 투사도
    chartReg[chartId].panBehavior = "move";

    // when map is globe, beackground is made visible
    chartReg[chartId].backgroundSeries.mapPolygons.template.polygon.fill = am4core.color("#ffffff");
    chartReg[chartId].backgroundSeries.hidden = true;
    chartReg[chartId].deltaLongitude = -8;

    var polygonSeries  = chartReg[chartId].series.push(new am4maps.MapPolygonSeries());
    polygonSeries.exclude = ["AQ", "GL"]; // Antarctica is excluded in non-globe
									// projection
    polygonSeries.useGeodata = true;
    polygonSeries.strokeWidth = 0.5;
    polygonSeries.calculateVisualCenter = true;
    polygonSeries.tooltip.getFillFromObject = false;
    polygonSeries.tooltip.background.fill = am4core.color("#FFFFFF");
    polygonSeries.tooltip.animationDuration = 0;
    polygonSeries.tooltip.showInViewport = false;
    polygonSeries.tooltip.getStrokeFromObject = false;
    polygonSeries.tooltip.getFillFromObject = false;
	
    polygonSeries.tooltip.background.fillOpacity = 1;
	polygonSeries.tooltip.background.stroke = am4core.color("#58ACFA");
	polygonSeries.tooltip.background.strokeWidth = 2;

	polygonSeries.tooltip.background.fill = am4core.color("#FFFFFF");
	polygonSeries.tooltip.label.fill = am4core.color("#000000");
	polygonSeries.tooltip.background.filters.clear();
    
    // 히트룰로색깔을칠해줌
    polygonSeries.heatRules.push(
    {
        property: "fill",
        target: polygonSeries.mapPolygons.template,
        min: chartReg[chartId].colors.getIndex(0).brighten(1.5),
        max: chartReg[chartId].colors.getIndex(60).brighten(-0.7),
        logarithmic: true
    });

    // 툴팁
    var polygonTemplate = polygonSeries.mapPolygons.template;
    
//    polygonTemplate.tooltipText = "{label}" + "\n" + "{label2} : {value}";
    polygonTemplate.nonScalingStroke = true;
    polygonTemplate.strokeWidth = 0.5;
    polygonTemplate.hoverOnFocus = true;
    
    var hs = polygonTemplate.states.create("hover");
 // hs.properties.fill = am4core.color("#3c5bdc");//오버시 색상 
    polygonTemplate.adapter.add('tooltipText',function(text,target){    	
    	if(target.dataItem.value){
     		return '{label} \n {label2} : {value}';
     	}
     	else{
     		if(target.dataItem.dataContext.name){
     			return '{name} : No Data.';
     		}
     	}
     	
    });

    // zoom
    chartReg[chartId].minZoomLevel = 1;
    chartReg[chartId].maxZoomLevel = 2;
    chartReg[chartId].seriesContainer.draggable = false; // 드래그로 이동 여부
    chartReg[chartId].seriesContainer.resizeable = false;
    chartReg[chartId].chartContainer.wheelable = false; // 마우스휠 확대/축소 여부

    chartReg[chartId].seriesContainer.events.disableType("doublehit");
    chartReg[chartId].chartContainer.background.events.disableType("doublehit");
    
    var data = list; 

    // Data 입히기
    polygonSeries.data = data;
	var chartWorldMapData = data;
    // -------------------------------------------------------차트생성---------------------------------------------------    

	
	chartReg[chartId].deltaLongitude = -155; // 월드맵 지도 위치 로테이트
	
	return chartReg[chartId];
}

/*
 * 메뉴명 : 국가별 분석 > 방한여행 현황 > 방한항공 운항현황
 * 화면명 : 방한항공 운항
 * 내   용 : 방한항공 이용객 추이 > 방한항공 외국인 및 내국인/기타 추정 탑승객 비중
 * 수정일 : 2024.03.08
 */
function stackChart_air(chartId, data, titleName){	
	//데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0) {
		noDataChartMsg(chartId);
        return;
    }
    
	//am4core.useTheme(am4themes_animated);
	var maxValue = 100;
	var axsValue = 0;
    var stdValue = '1';
    
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
    	if (( item.value2+item.value3+item.value4) >= maxValue) {
    		maxValue = item.value2+item.value3+item.value4;
    	}     	

    });	    
    var length = Math.ceil(maxValue).toString().length;

    for (var i = 1; i < length; i++) { 
    	stdValue = stdValue;
    }

    maxValue = Math.ceil(maxValue / parseInt(stdValue))*stdValue;
    maxValue = maxValue * 1.1;
    maxValue = 100;
	
	var chart = am4core.create(chartId, am4charts.XYChart);
    
	chart.data = data; 

	var categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.renderer.grid.template.location = 0;
//	categoryAxis.fontSize = 12;
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.minGridDistance = 30;

	var valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
	valueAxis.min = 0;
	valueAxis.max = maxValue;	
//		valueAxis.strictMinMax = true;
	valueAxis.calculateTotals = true;
	//valueAxis.renderer.minWidth = 50;
	
	var series2 = chart.series.push(new am4charts.ColumnSeries());
	series2.columns.template.width = am4core.percent(60);
	//series2.columns.template.tooltipText = "{name}: {valueY}명\n{valueY.totalPercent.formatNumber('#.0')}%";
	series2.columns.template.tooltipText = "{name}: {valueY.totalPercent.formatNumber('#.0')}%";
	series2.name = "외국인 탑승률";
	series2.dataFields.categoryX = "category";
	series2.dataFields.valueY = "value2";
	series2.dataFields.valueYShow = "totalPercent";
	series2.dataItems.template.locations.categoryX = 0.5;
	series2.stacked = true;
	series2.tooltip.pointerOrientation = "vertical";
	series2.stroke = '#bbdfed';
	series2.fill = '#bbdfed';
	
	var bullet2 = series2.bullets.push(new am4charts.LabelBullet());
	bullet2.interactionsEnabled = false;
	bullet2.label.text = "{valueY.totalPercent.formatNumber('#.0')}%";
	bullet2.locationY = 0.5;	
	  
	var series3 = chart.series.push(new am4charts.ColumnSeries());
	series3.columns.template.width = am4core.percent(60);
	//series3.columns.template.tooltipText = "{name}: {valueY}명\n{valueY.totalPercent.formatNumber('#.0')}%";
	series3.columns.template.tooltipText = "{name}: {valueY.totalPercent.formatNumber('#.0')}%";
	series3.name = "내국인/기타 탑승률";
	series3.dataFields.categoryX = "category";
	series3.dataFields.valueY = "value3";
	series3.dataFields.valueYShow = "totalPercent";
	series3.dataItems.template.locations.categoryX = 0.5;
	series3.stacked = true;
	series3.tooltip.pointerOrientation = "vertical";	
	series3.stroke = '#ffae86';
	series3.fill = '#ffae86';
	  
	var bullet3 = series3.bullets.push(new am4charts.LabelBullet());
	bullet3.interactionsEnabled = false;
	bullet3.label.text = "{valueY.totalPercent.formatNumber('#.0')}%";
	bullet3.locationY = 0.5;

	// Legend
	chart.legend = new am4charts.Legend();
	var markerTemplate = chart.legend.markers.template;// legend 사이즈
	markerTemplate.width = 10;
	markerTemplate.height = 10;
	chart.legend.fontSize = 14;
	
	chartReg[chartId] = chart
	
//	chartReg[chartId].events.on("appeared", function(ev){
//		rmLoading(chartId);
//	});
	
	return chartReg[chartId];		
}

/*
 * 메뉴명 : 국가별 분석 > 방한여행 현황 > 방한항공 운항현황
 * 화면명 : 방한외래객 탑승현황
 * 내   용 : 출발 국가별 입국현황 
 * 수정일 : 2024.01.16
 */
function stackChart_KeySet2(chartId, callBackId, data, valueSet, titleName )
{ 
	var ColorCode = ['#78c0dc','#ffae86','#ffd386','#bbdfed','#d4c3ff','#9f9f9f','#b8ced5','#a2f3ee','#bca9ef','#31d8c6'
		,'#e5fa5b','#6a96e4','#ffce64','#c375ff','#ffa92d','acff74','cd8a7a','#ba3736','#7688a5','#42cca5','#743e00','#9ae5f9'
		,'#345d90','#8185e8','#cbad97','#bc9d42','#c6ee42','#8f6b00','#ff8092','#d018e9'];
	let colors = ColorCode.slice();
	
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
        noDataChartMsg(chartId);
        return;
    }	
    
    // data
    var chartData = [];
    var lineSeriesData = [];
    var count = 0;
    for( var item in data){
    	
    	var set = data[item];
    	
    	// add data of one tarData to temp array
    	var tempArray = [];
    	
    	tempArray.push(set);

    	am4core.array.each(tempArray, function(item){
    		chartData.push(item);
    	})
    } // for end
	

	// am4core.useTheme(am4themes_animated);
    var maxValue = 0;
    var axsValue = 0;
    var stdValue = '1';
    
    // 테이터 그룹별 구성
    $.each(chartData, function (index, item)
    {
    	if (( item.valueMax) >= maxValue) {
    		maxValue = item.valueTot;
    	}
    });
    
    var length = Math.ceil(maxValue).toString().length;

    for (var i = 1; i < length; i++) { 
    	stdValue = stdValue;
    }

    maxValue = Math.ceil(maxValue / parseInt(stdValue))*stdValue;
	
    //am4core.createDeferred( function(){
		var el = document.getElementById(chartId);
		if (el != null) {
			el.style.display = "block";
			el.classList.add("loading");
		}
	    // 데이터의 크기가 없으면 그리지 않는다
	    if(isNull(data) || data.length == 0)
	    {
	    	rmLoading(chartId);
	        noDataChartMsg(chartId);
	        return;
	    }
		
		maybeDisposeChart(chartId);
		chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	//	return chartReg[chartId];
	//}).then(function(chart){});
    //chartReg[chartId].dispatchImmediately('ready');
    
    //chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
//    chartReg[chartId].paddingRight= 50;
	//chartReg[chartId].data = data;
    chartReg[chartId].data = chartData;
	
	
	// Create axes
	var categoryAxis = chartReg[chartId].yAxes.push(new am4charts.CategoryAxis());
	categoryAxis.dataFields.category = "category";
//	categoryAxis.dataItems.template.text = "출발 {category}별 입국현황";
	categoryAxis.dataItems.template.text = "";
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.renderer.labels.template.disable = false;
	
	var valueAxis = chartReg[chartId].xAxes.push(new am4charts.ValueAxis());
	valueAxis.min = 0;
	valueAxis.max = maxValue;
	
	valueAxis.strictMinMax = true;
	valueAxis.calculateTotals = false;
	valueAxis.renderer.minWidth = 50;
	//valueAxis.fontSize = 12;
	
//	var valueAxis2 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis()); 
//    valueAxis2.cursorTooltipEnabled = false;
//    valueAxis2.fontSize = 13;
//    valueAxis2.title.text = ''
//	valueAxis2.renderer.opposite = true;
//	valueAxis2.renderer.grid.template.disabled = true;	
	
	// Create series
	function createSeries(name, keyCode, colorfill) {
	
		// Create series
		var series = chartReg[chartId].series.push(new am4charts.ColumnSeries());
		series.columns.template.width = am4core.percent(80);
		series.columns.template.tooltipText = "{name} \n {valueX}명 ({valueRate}%)";
		series.name = name;		
		//series.yAxis  =  valueAxis;
		series.dataFields.categoryY = "category";
		series.dataFields.categoryNm = "categoryNm_" + keyCode;
//		series.dataFields.valueX = "value_" + keyCode;
		series.dataFields.valueX = "valueRate_" + keyCode;
		series.dataFields.valueRate = "valueRate_" + keyCode;
		//series.dataFields.valueXShow = "totalPercent";
		series.dataItems.template.locations.categoryY = 0.5;
		series.stacked = true;
		series.tooltip.pointerOrientation = "vertical";
		//series.stroke = '#78c0dc';
		//series.fill = '#78c0dc';
		series.stroke = colorfill;
		series.fill = colorfill;
		  
//		var valueAxis2 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis()); 
//	    valueAxis2.cursorTooltipEnabled = false;
//	    valueAxis2.fontSize = 13;
//	    valueAxis2.title.text = ''
//		valueAxis2.renderer.opposite = true;
//		valueAxis2.renderer.grid.template.disabled = true;	
		
		var bullet = series.bullets.push(new am4charts.LabelBullet());
		bullet.interactionsEnabled = false;
		bullet.label.truncate = false;
		bullet.label.hideOversized= false;
		bullet.label.text = "[bold]{categoryNm}[/]\n{valueRate}%";
		bullet.locationX = 0.5;
		bullet.locationY = 0.5;
		
		return series;
	}	
	
    $.each(valueSet, function(index, item){
    	createSeries(item, item, colors.shift());
    });	
	
    var rangeTemplate = valueAxis.axisRanges.template;
    rangeTemplate.tick.disabled      = false;
    rangeTemplate.tick.location      = 0;
    rangeTemplate.tick.strokeOpacity = 0.6;
    rangeTemplate.tick.length        = 60;
    rangeTemplate.grid.strokeOpacity = 0.5;
	
    // Legend
    chartReg[chartId].legend = new am4charts.Legend();	
	var markerTemplate = chartReg[chartId].legend.markers.template;// legend 사이즈
		markerTemplate.width = 10;
		markerTemplate.height = 10;
		markerTemplate.height = 10;
	chartReg[chartId].legend.fontSize = 14;	
	chartReg[chartId].legend.disabled = true;
	
    chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
	});
	
	return chartReg[chartId];
}

/* 메뉴명 : 국가별 분석 > 방한여행 현황 > 방한항공 운항현황
 * 화면명 : 방한항공 운항
 * 내   용 : 방한항공 이용객 추이, 탑승률 라인차트 추가 
 * 수정일 : 2024.01.19
 */
function stackChart_air_line(chartId, data, titleName){	
	//데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0) {
		noDataChartMsg(chartId);
        return;
    }
    
	//am4core.useTheme(am4themes_animated);
	var maxValue = 0;
	var axsValue = 0;
    var stdValue = '1';
    
    var maxValue2 = 0;
    var axsValue2 = 0;
    var stdValue2 = '1';
    
    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
    	if (( item.value2+item.value3+item.value4) >= maxValue) {
    		maxValue = item.value2+item.value3+item.value4;
    	}
    	
    	if (Math.abs(item.value1) >= maxValue2) {
    		maxValue2 = Math.abs(item.value1);
    	}

    });	    
    var length = Math.ceil(maxValue).toString().length;
    var length2 = Math.ceil(maxValue2).toString().length;

    for (var i = 1; i < length; i++) { 
    	stdValue = stdValue;
    }
    
    for (var i = 1; i < length2; i++) { 
    	stdValue2 = stdValue2 +'0';
    }

    maxValue = Math.ceil(maxValue / parseInt(stdValue))*stdValue;
    maxValue = maxValue * 1.1;
    
    maxValue2 = Math.ceil(maxValue2 / parseInt(stdValue2))*stdValue2;
	
	var chart = am4core.create(chartId, am4charts.XYChart);
    
	chart.data = data; 

	var categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.grid.template.location = 0;

	var valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
	valueAxis.min = 0;
	valueAxis.max = maxValue;	
//		valueAxis.strictMinMax = true;
	valueAxis.calculateTotals = true;
	//valueAxis.renderer.minWidth = 50;
	
	var valueAxis2 = chart.yAxes.push(new am4charts.ValueAxis());
    valueAxis2.tooltip.disabled = true;
    valueAxis2.renderer.opposite = true;
    valueAxis2.renderer.grid.template.disabled = true;
    valueAxis2.title.text = "탑승률(%)";
    valueAxis2.min = -maxValue2;
    valueAxis2.max = maxValue2;
	
	var series1 = chart.series.push(new am4charts.ColumnSeries());
	series1.columns.template.width = am4core.percent(70);
	series1.columns.template.tooltipText = "{name}: {valueY}%";
	series1.name = "탑승률";
	series1.dataFields.categoryX = "category";
	series1.dataFields.valueY = "value1";
//	series1.dataFields.valueYShow = "totalPercent";
	series1.dataItems.template.locations.categoryX = 0.5;
	series1.stacked = true;
	series1.tooltip.pointerOrientation = "vertical";
	series1.stroke = '#fffff';
	series1.fill = '#fffff';	
	  
	var bullet1 = series1.bullets.push(new am4charts.LabelBullet());
	bullet1.interactionsEnabled = false;
	bullet1.label.text = "{value1}%";	
	bullet1.locationY = 0.5;
	bullet1.align = "center";
	bullet1.label.fill = am4core.color("#000");
	
	bullet1.dy    = -160;
	
	var series5 = chart.series.push(new am4charts.LineSeries());
	series5.dataFields.valueY = "value1";
	series5.dataFields.categoryX = "category";
	series5.fill = '#145d74';
    series5.stroke = '#145d74';
    series5.name = "탑승률2";
    series5.tooltipText = "{valueY.value}[/] %";
    series5.strokeWidth = 2;
    series5.yAxis = valueAxis2;
        
    var bullet5 = series5.bullets.push(new am4charts.CircleBullet());
    bullet5.circle.radius = 3;
    bullet5.circle.strokeWidth = 2;
    bullet5.tooltipText = "{valueY.value}[/] %";
    bullet5.hoverOnFocus = true;
	
	var series2 = chart.series.push(new am4charts.ColumnSeries());
	series2.columns.template.width = am4core.percent(70);
	series2.columns.template.tooltipText = "{name}: {valueY}명\n{valueY.totalPercent.formatNumber('#.0')}%";
	series2.name = "외국인탑승객수(추정)";
	series2.dataFields.categoryX = "category";
	series2.dataFields.valueY = "value2";
//		series2.dataFields.valueYShow = "totalPercent";
	series2.dataItems.template.locations.categoryX = 0.5;
	series2.stacked = true;
	series2.tooltip.pointerOrientation = "vertical";
	series2.stroke = '#bbdfed';
	series2.fill = '#bbdfed';
	
	var bullet2 = series2.bullets.push(new am4charts.LabelBullet());
	bullet2.interactionsEnabled = false;
	bullet2.label.text = "{valueY.totalPercent.formatNumber('#.0')}%";
	bullet2.locationY = 0.5;	
	  
	var series3 = chart.series.push(new am4charts.ColumnSeries());
	series3.columns.template.width = am4core.percent(70);
	series3.columns.template.tooltipText = "{name}: {valueY}명\n{valueY.totalPercent.formatNumber('#.0')}%";
	series3.name = "내국인/기타 탑승객수(추정)";
	series3.dataFields.categoryX = "category";
	series3.dataFields.valueY = "value3";
//		series3.dataFields.valueYShow = "totalPercent";
	series3.dataItems.template.locations.categoryX = 0.5;
	series3.stacked = true;
	series3.tooltip.pointerOrientation = "vertical";	
	series3.stroke = '#ffae86';
	series3.fill = '#ffae86';
	  
	var bullet3 = series3.bullets.push(new am4charts.LabelBullet());
	bullet3.interactionsEnabled = false;
	bullet3.label.text = "{valueY.totalPercent.formatNumber('#.0')}%";
	bullet3.locationY = 0.5;	
	  
	var series4 = chart.series.push(new am4charts.ColumnSeries());
	series4.columns.template.width = am4core.percent(70);
	series4.columns.template.tooltipText = "{name}: {valueY}명\n{valueY.totalPercent.formatNumber('#.0')}%";
	series4.name = "환승객수";
	series4.dataFields.categoryX = "category";
	series4.dataFields.valueY = "value4";
//		series4.dataFields.valueYShow = "totalPercent";
	series4.dataItems.template.locations.categoryX = 0.5;
	series4.stacked = true;
	series4.tooltip.pointerOrientation = "vertical";
	series4.stroke = '#ffd386';
	series4.fill = '#ffd386';
	
	var bullet4 = series4.bullets.push(new am4charts.LabelBullet());
	bullet4.interactionsEnabled = false;
	bullet4.label.text = "{valueY.totalPercent.formatNumber('#.0')}%";
	bullet4.locationY = 0.5;    

	// Legend
	chart.legend = new am4charts.Legend();
	var markerTemplate = chart.legend.markers.template;// legend 사이즈
	markerTemplate.width = 10;
	markerTemplate.height = 10;
	chart.legend.fontSize = 14;
	
	return chartReg[chartId];		
}

/*
 * 메뉴명 : 국가별 분석 > 방한여행 현황 > 방한항공 운항현황
 * 화면명 : 방한외래객 탑승현황
 * 내   용 : 도시별 입국현황 
 * 수정일 : 2024.01.24
 */
function stackChart_popl_air(chartId, callbackId, data, valueSet, title){ 
	var ColorCode = ['#78c0dc','#ffae86','#ffd386','#bbdfed','#d4c3ff','#9f9f9f','#b8ced5','#a2f3ee','#bca9ef','#31d8c6'
		,'#e5fa5b','#6a96e4','#ffce64','#c375ff','#ffa92d','acff74','cd8a7a','#ba3736','#7688a5','#42cca5','#743e00','#9ae5f9'
		,'#345d90','#8185e8','#cbad97','#bc9d42','#c6ee42','#8f6b00','#ff8092','#d018e9'];
	let colors = ColorCode.slice();
	
	// 데이터의 크기가 없으면 그리지 않는다
	if(isNull(data) || data.length == 0){
		noDataChartMsg(chartId);
		return;
	}
	
	var el = document.getElementById(chartId);
	if(el != null){
		el.style.display = "block";
		el.classList.add("loading");
	}
	// 데이터의 크기가 없으면 그리지 않는다
	if(isNull(data) || data.length == 0){
		rmLoading(chartId);
		noDataChartMsg(chartId);
		return;
	}
	
	var maxValue = 100;
		
	maybeDisposeChart(chartId);
	chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	
	// data
	var chartData = [];
	var lineSeriesData = [];
	var count = 0;
	for(var item in data){
		var tarData = data[item];
		// add data of one tar(관광지) to temp array
		var tempArray = [];
		
		tempArray.push(tarData);
		am4core.array.each(tempArray, function(item){
			chartData.push(item);
		})
	
	} // for end
	chartReg[chartId].data = chartData; 

	// Create axes
	var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.renderer.minGridDistance = 10;
	categoryAxis.dataItems.template.text = "{category}";
	categoryAxis.fontSize = 11;
	
//	var maxValue = 100;	
	
	var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
	
	if(!isNull(title)){
		valueAxis.title.text     = title;
		valueAxis.title.fontSize = 13;
	}
	valueAxis.min = 0;
	valueAxis.max = maxValue;
	valueAxis.tooltip.disabled = true; 
	valueAxis.fontSize = 11;// fontSize>>
	// Min Max 값을 자동으로 잡아준다.(=줌버튼이 사라짐)
	
	let bulletIdx = 0;
	
	if (data[0].bullet != undefined && data[0].bullet != null ) {
		bulletIdx = data[0].bullet - 1; 
	} 
	var iloop = bulletIdx;
	
	// Create series
	function createSeries(seriesType, name, keyCode, colorfill) {
		// Set up series
		var series; 
		if (seriesType == "line") {
			series = chartReg[chartId].series.push(new am4charts.LineSeries());
			series.strokeWidth = 2;
		} else {
			series = chartReg[chartId].series.push(new am4charts.ColumnSeries());
			series.stacked = true;
			series.stroke = colorfill;
			series.columns.template.width = am4core.percent(60);
		}
		series.name = name;
		
		series.dataFields.categoryX = "category";
		series.dataFields.value = "valueRate_" + keyCode; // 비율
		series.dataFields.valueY = "valueRate_" + keyCode; // 비율
		series.dataFields.valueCnt = "value_" + keyCode; // 건수
		series.dataFields.disp = "categoryNm_" + keyCode; //구분
		
		series.fill = colorfill;
		series.sequencedInterpolation = true;
		
		// Make it stacked
	
		// Configure columns
		var stm  = [];
		var line = 0;
		stm[line++] = "[bold]{category} 년 \n";
		if(seriesType != "line") {
			series.columns.template.tooltipText= "[bold]{disp} [/]: {valueCnt}명 ({valueY.value} %)"; 
			series.columns.template.hoverOnFocus = true;
			
			var bullet = series.bullets.push(new am4charts.LabelBullet());
			var label = bullet.label;
			label.text= "{disp} : {value} %";
			bullet.locationY = 0.5;
			label.fontSize= 13;  
			
			series.columns.template.events.on("sizechanged", function(ev){
				if(ev.target.dataItem.bullets && ev.target.dataItem.bullets){
					var height = ev.target.pixelHeight;
					
					ev.target.dataItem.bullets.each(function(id, bullet){
						if(height > 7){
							bullet.locationY = 0.5;
							bullet.dy = 0;
							bullet.show();
						}else{
							bullet.locationY = 0.5;
//							bullet.locationX = 0.6;
//							bullet.dx = 50;
							bullet.hide();
						}
					});
				}
			});
		}else{
			var bullet = series.bullets.push(new am4charts.Bullet());
			bullet.tooltipText = "총인구수: {valueY.value} 명";
			bullet.hoverOnFocus = true;
			var image = bullet.createChild(am4core.Image);
			image.href = "/images/portal/icon/bullet"+iloop+".svg"
			image.width = 10;
			image.height = 10;
			image.horizontalCenter = "middle";
			image.verticalCenter = "middle";
			image.filters.push(new am4core.DropShadowFilter());
		}
		return series;
	}
	// 테이터 그룹별 구성
	var filter = data.filter(item => item.category == '남성')
	
	$.each(valueSet, function (index, item)   {
		if(callbackId == "callBackChart_c_0005" || callbackId == "callBackChart_c_0006" ){
			createSeries("column", item[1], item[0], colors.shift()); 
		}else{
			createSeries("column", item, item, colors.shift());
		}
	});
	
	// Legend
	chartReg[chartId].legend = new am4charts.Legend();	
	var markerTemplate = chartReg[chartId].legend.markers.template;//legend 사이즈
	markerTemplate.width = 10;
	markerTemplate.height = 10;
	chartReg[chartId].legend.fontSize = 11;
	
	chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
	});
	
	return chartReg[chartId];
}

/*
* 메뉴명 : 국가별 분석 > 방한여행 현황 > 방한항공 운항현황
* 화면명 : 방한외래객 탑승현황
* 내   용 : 출발 국가별 입국현황 
* 수정일 : 2024.02.29
*/
function lineSeriesPivot4_Air(chartId, data, title, param)
{
	rmLoading(chartId);
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
        noDataChartMsg(chartId);
        return;
    }
    
    var allData = data;
    var tmpData = new Array(); //reference가 공유되기 때문에 복제를 해준다;
    
	$.each(allData, function(index, item) {        
        var ele = {};
        ele.category    =  item.valueGroup; //X축
        ele.realName    =  item.valueGroup; //X축명
        ele.value       =  item.value;      //Y값
        ele.valueNum    =  item.value2;     //X 상세 값
        ele.lineGroup   =  item.lineGroup;
        ele.valueGroup  =  item.valueGroup;
        ele.colorGroup  =  item.colorGroup;
        tmpData.push(ele);
        
    });
	
    data    = mergeRows(tmpData, ['lineGroup', 'category', 'valueGroup']); // 카테고리로
																		// 값을 합침

// 공통역역
// am4core.useTheme(am4themes_animated);//성능
    
    chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
  
    reloadChart(data);
    /**
	 * 라인그룹별로값머지
	 * 
	 * @param list
	 * @returns
	 */
    function reloadChart(list)
    {
        var chartData = mergeLineGroupData(list);
        chartReg[chartId].data = chartData;
    	chartReg[chartId].xAxes.clear();
    	// 옵션
	    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
	    categoryAxis.renderer.grid.template.location = 0;
	    categoryAxis.renderer.maxLabelPosition = 0.99;
	    categoryAxis.renderer.labels.template.dy = -10;
	    categoryAxis.dataFields.category = "category";
	    categoryAxis.renderer.minGridDistance = 5;
	    categoryAxis.dataItems.template.text = "{realName}";
	    categoryAxis.fontSize = 10;
	    //categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가
	    categoryAxis.tooltip.disabled = true;
	    var axsValue = 0;
	    var maxValue = 0;
	    // 테이터 그룹별 구성
	    $.each(list, function (index, item)   {
	    	if (item.value >= maxValue) maxValue = item.value;
	    });	    
	    maxValue += 10;
	    maxValue = 100;
	    
    	chartReg[chartId].yAxes.clear();	  
	    var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
	    //valueAxis.title.text = '%'
	    if (!isNull(title)) {
	    	valueAxis.title.text     = title;
	        valueAxis.title.fontSize = 12;
	    }
	    valueAxis.title.fontSize = 12;
	    valueAxis.fontSize = 12;
	    valueAxis.tooltip.disabled = true;
		valueAxis.extraMax = 0.1;
	    valueAxis.min = 0;
	    //valueAxis.max = maxValue;
		valueAxis.renderer.minWidth = 10;
	
	    chartReg[chartId].cursor = new am4charts.XYCursor();
	    chartReg[chartId].cursor.lineX.disabled = true;
	    chartReg[chartId].cursor.lineY.disabled = true;
	    chartReg[chartId].cursor.maxTooltipDistance = -1;
	    
	    var lineSet  = new Set();
	    var nameSet  = new Set();
	    var colorSet = new Set();
	    var toltipvalueAraaSet = new Set();
	    
	    // 테이터 그룹별 구성
		$.each(list, function (index, item)
	    {
	        lineSet.add(item.lineGroup);
	        nameSet.add(item.valueGroup);
	        colorSet.add(item.colorGroup);
	        //valueSet.add(item.valueGroup + ": " + item.value.toLocaleString() + "\n");
	    });
	    var names = [...nameSet];
	    var colors = [...colorSet];
    	chartReg[chartId].series.clear();
    	var itemIdx= 0;
	    lineSet.forEach(function (index, item)
	    {  
	    	itemIdx++;
	        var series = chartReg[chartId].series.push(new am4charts.ColumnSeries());
	        series.dataFields.categoryX = "category";
	        series.dataFields.valueY = "value" + item;
	        series.yAxis = valueAxis;
	        series.name = names[itemIdx-1];
//	        series.legendSettings.labelText = names[index];
	        series.stroke = colors[itemIdx-1];
            series.columns.template.width = am4core.percent(60);
	    	series.yAxis = valueAxis;
	        series.fill = colors[itemIdx-1];
	        series.strokeWidth = 2;
		    series.stacked = true;
			series.stroke = colors[itemIdx-1];
	        
		    //series.tooltipText = stm.join(' ');
	        series.adapter.add("tooltipText",function(text, target) {
	        	var data = target.tooltipDataItem.dataContext;
    		    var stm  = [];
    			var line = 0;
		    	/*stm[line++] = "[bold]{category}[/]\n";*/
    			$.each(list, function (index, item)
			    {
    				if (item.category == data.category) {
    			    	//stm[line++] = "[value"+item+"]"+ names[item-1] + " : {value"+item+".formatNumber('#,##0')}\n[/]";
    			    	stm[line++] = item.valueGroup + " : " + item.valueNum.toLocaleString() + "명 (" + item.value.toLocaleString()+" %)\n";
    				}
                });
	    	    /*lineSet.forEach(function (item) {
    			    stm[line++] = "[value"+item+"]"+ names[item-1] + " : {value"+item+".formatNumber('#,##0')}\n[/]";
	    	    });*/
	        	return stm.join(' ');
	        });
	        
	        series.hoverOnFocurs = true;
	        /*var bullet = series.bullets.push(new am4charts.CircleBullet());
	        bullet.circle.radius = 3;
	        bullet.circle.strokeWidth = 2;
	        bullet.circle.fill = colors[index-1];
	        bullet.tooltipText = "{name}: {valueY.value}";*/
	        
	    });
	    var label = categoryAxis.renderer.labels.template;
	    label.wrap = true;
	    label.maxWidth = 90;
	    label.textAlign = "middle";
	    categoryAxis.events.on("sizechanged", function(ev){
	    	var axis = ev.target;
	    	// 사이즈봐서 각도 처리
	    	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
	    	//axis.renderer.labels.template.maxWidth = cellWidth;
	    	if (cellWidth < axis.renderer.labels.template.maxWidth){
	    		axis.renderer.labels.template.rotation = -45;
	    		axis.renderer.labels.horizontalCenter = "right";
	    		axis.renderer.labels.verticalCenter = "middle";
	    	}
	    	else {
	    		axis.renderer.labels.template.rotation = -45;
	    		axis.renderer.labels.horizontalCenter = "middle";
	    		axis.renderer.labels.verticalCenter = "middle";    		
	    	}
	    	// 강제로 각도 처리
	    	axis.renderer.labels.template.rotation = -45;
			axis.renderer.labels.horizontalCenter = "right";
			axis.renderer.labels.verticalCenter = "middle";
	    });		    
	}
	
  // legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.fontSize = 12;
    chartReg[chartId].legend.Top    = -20;
    chartReg[chartId].legend.marginTop    = 0;
    chartReg[chartId].legend.paadingTop   = 0;
    chartReg[chartId].legend.marginBottom = 0;
    chartReg[chartId].legend.paadingBottom = 0;
    
    chartReg[chartId].legend.maxWidth  = 400;
    
    chartReg[chartId].legend.itemContainers.template.height = 18;
    chartReg[chartId].legend.itemContainers.template.valign = "middle";
    chartReg[chartId].legend.itemContainers.template.paadingTop = 1;
    chartReg[chartId].legend.itemContainers.template.paadingBottom = 1;
    chartReg[chartId].legend.position = "right";
/*    chartReg[chartId].legend.valign   = "top";*/
      chartReg[chartId].legend.valign   = "none";
    
 // v
    var marketTemplate = chartReg[chartId].legend.markers.template;
    marketTemplate.width  = 10; 
    marketTemplate.height  = 10;    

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
                objtmp[item.category] = JSON.parse(JSON.stringify(item)); // 첫번째는
																			// item을
																			// 넣는다
																			// deepcopy
            }

            var row = objtmp[item.category]; // 종류를 가져온다.

            row['value'+item.lineGroup]  = nvl(row['value'+item.lineGroup]) * 1 + nvl(item.value) * 1;
        });

        var data = new Array();

        $.each(objtmp, function (index, item)
        {
            data.push(item);
        });

        return data;
    }

    return chartReg[chartId];
}

/*
 * 메뉴명 : 국가별 분석 > 방한여행 현황 > 방한항공 운항현황
 * 화면명 : 방한항공 운항
 * 내   용 : 방한항공 외국인 및 내국인/기타 추정 탑승객 추이 
 * 수정일 : 2024.03.08
 */
function lineSeriesPivotRegion_air(chartId, data, axixName , titleName, unitName, doneChkMap) {
	rmLoading(chartId);
	 
    // 데이터의 크기가 없으면 그리지 않는다
    if (isNull(data) || data.length == 0) {    	
    	noDataChartMsg(chartId);
		if (typeof doneChkMap != 'undefined') {
			doneChkMap.set(chartId, true );
		}

        return;
    } 
    data = mergeRows(data, [ 'lineGroup', 'category']); // 카테고리로
																		// 값을 합침
    
    // min max
    var maxValue = 0;
    var axsValue = 0;
    var stdValue = '1';
    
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

		var el = document.getElementById(chartId);
		if (el != null) {
			el.style.display = "block";
			el.classList.add("loading");
		}
		
		maybeDisposeChart(chartId);
		chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
		chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
		if (typeof doneChkMap != 'undefined') {
			doneChkMap.set(chartId, true );
		}
		chartReg[chartId].zoomOutButton.dispatchImmediately('hit');
	});
 
    // 공통역역
  //am4core.useTheme(am4themes_animated);
//  if(!isNull(titleName)){
//	  var title = chartReg[chartId].titles.create();
//	  title.text = "[bold font-size: 8]" + titleName;
//	  title.textAlign = "middle";
//  }

    var list = new Array();
    var templist = new Array();
    var ratelist = new Array();

    // 현재선택된 년도의 rows
    $.each(data, function(index, item) {
       // if (item.valueGroup == "외부방문자(b+c)" || item.valueGroup == "전체지출액(a+b+c)" || item.valueGroup == '전체') {
            list.push(item);
      //  }
    });
    var cData = mergeLineGroupData(list);
    // var cData = data;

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
//	valueAxis.numberFormatter.bigNumberPrefixes = [
//		 {number:1e+3,  suffix:' k'}
//	];
	//valueAxis.fontSize = 13;	    
    //valueAxis.title.text = axixName;
    
    /*
     * 오른촉 x축에 표출 항목 추가 start
     */
//    var valueAxis2 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
//	valueAxis2.tooltip.disabled = true;
//	valueAxis2.renderer.opposite = true;
//	valueAxis2.renderer.grid.template.disabled = true;
//	valueAxis2.min = 0;
    
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    
    var lineSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function(index, item) {
    	lineSet.add(item.lineGroup);    	
    });
    
    let color1 = injeColor.slice();
    let color2 = injeColor.slice();
    let color3 = injeColor.slice();
    
    //var iloop = 0;
    
    lineSet.forEach(function(index, item) {
    	//iloop++;
    	
    	var sColor = color3.shift();
    	var series = null;
    	var series3 = null;
    	
    	var itemName = "외국인 탑승객 수";
    	series = chartReg[chartId].series.push(new am4charts.LineSeries());    	
    	
    	if(item.indexOf("외국인") == -1) {
        	series.fill = '#ffae86';
        	series.stroke = '#ffae86';
        	series.tooltip.background.fill = '#ffae86';
        	itemName = "내국인/기타 탑승객 수 추정치";
        }else {        	
        	series.fill = '#bbdfed';
        	series.stroke = '#00CCFF';
        	series.tooltip.background.fill = '#bbdfed';
        }
    	
        series.dataFields.categoryX = "category";
        series.dataFields.valueY = "value" + item;
        series.yAxis = valueAxis;
        series.tooltipText = itemName +": {valueY.value}" + " " + unitName;
        series.tooltip.label.fill = am4core.color("#000000");
    	
    	series.strokeWidth = 3;
    	series.name = itemName;
    	
    	valueAxis.title.text = titleName;
       
//        series.tooltip.getFillFromObject = false;
//        series.tooltip.background.fill = sColor;
        
        var bullet = series.bullets.push(new am4charts.CircleBullet());
        bullet.circle.radius = 3;
    	bullet.circle.strokeWidth = 2;
        bullet.hoverOnFocus = true;
    	    	
//        if(item.indexOf("외국인") == -1) {
//        	/*
//             * 오른촉 x축에 표출 항목 추가 start
//             */        	
//        	var itemName = "내국인/기타 탑승객 수 추정치";
//        	series3 = chartReg[chartId].series.push(new am4charts.LineSeries());
//        	
//        	series3.dataFields.categoryX = "category";
//        	series3.dataFields.valueY = "value" + item;
//        	series3.yAxis = valueAxis2;
//        	series3.tooltipText = itemName +": {valueY.value}" + " " + unitName;
//            series3.tooltip.label.fill = am4core.color("#000000");
//                    	
//            series3.fill = '#ff8549';
//        	series3.stroke = '#ff8549';
//        	series3.strokeWidth = 2;
//        	series3.name = itemName;
//        	
//        	valueAxis2.title.text = itemName + "(" + unitName + ")";
//        	        	
//        	var bullet3 = series3.bullets.push(new am4charts.CircleBullet());
//        	bullet3.circle.radius = 3;
//        	bullet3.circle.strokeWidth = 2;
//        	bullet3.hoverOnFocus = true;
//        } else {
//        	var itemName = "외국인 탑승객 수";
//        	series = chartReg[chartId].series.push(new am4charts.LineSeries());
//        	
//            series.dataFields.categoryX = "category";
//            series.dataFields.valueY = "value" + item;
//            series.yAxis = valueAxis;
//            series.tooltipText = itemName +": {valueY.value}" + " " + unitName;
//            series.tooltip.label.fill = am4core.color("#000000");
//                        
//            
//        	series.fill = '#145d74';
//        	series.stroke = '#145d74';
//        	series.strokeWidth = 2;
//        	series.name = itemName;
//        	
//        	valueAxis.title.text = itemName + "(" + unitName + ")";
//           
//            series.tooltip.getFillFromObject = false;
//            series.tooltip.background.fill = sColor;
//            
//            var bullet = series.bullets.push(new am4charts.CircleBullet());
//            bullet.circle.radius = 3;
//        	bullet.circle.strokeWidth = 2;
//            bullet.hoverOnFocus = true;
//        }        
    });
    

      // legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "bottom";
    chartReg[chartId].legend.marginBottom = 0; 
    chartReg[chartId].legend.fontSize = 14;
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
//            row['value2' + item.lineGroup] = nvl(row['value2' + item.lineGroup]) *1;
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

    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });    
    
    return chartReg[chartId];
}

/*
 * 메뉴명 : 지역별 분석 > 지역별 현황 > 방문자기준 지역방문현황
 * 화면명 : 관광소비
 * 내   용 : 관광소비 업종별 구분 차트 > 절대값에서 비율로 변경 
 * 수정일 : 2024.03.15
 */
function area_treemap_chart_visit(chartId, data, unit, homeTxt, doneChkMap)
{
	//rmLoading(chartId);

	//am4core.createDeferred( function(){
		var el = document.getElementById(chartId);
		if (el != null) {
			el.style.display = "block";
			el.classList.add("loading");
		}
		// 데이터의 크기가 없으면 그리지 않는다
		if(isNull(data) || data.length == 0)
		{
			rmLoading(chartId);
			if (typeof doneChkMap != 'undefined') {
        		doneChkMap.set(chartId, true );
        	}
			noDataChartMsg(chartId);
			return;
		}
		
		maybeDisposeChart(chartId);
		chartReg[chartId] = am4core.create(chartId, am4charts.TreeMap);
	//	return chartReg[chartId];
	//}).then(function(chart){});
	//chart.dispatchImmediately('ready');

	chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
		if (typeof doneChkMap != 'undefined') {
        	doneChkMap.set(chartId, true );
        }
		chartReg[chartId].zoomOutButton.dispatchImmediately('hit');
	});

    // create chart	
	//chartReg[chartId] = am4core.create(chartId, am4charts.TreeMap);	
    chartReg[chartId].preloader.disabled = true;
    var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
    
    // only one level visible initially
    chartReg[chartId].maxLevels = 1;
    // define data fields
    chartReg[chartId].dataFields.value = 'count';
    chartReg[chartId].dataFields.name = "name";
    chartReg[chartId].dataFields.children = "children";
    chartReg[chartId].homeText = homeTxt;
    
    chartReg[chartId].dataFields.color = "color";
    chartReg[chartId].colors.step = 2;

    // enable navigation
    chartReg[chartId].navigationBar = new am4charts.NavigationBar();
    chartReg[chartId].numberFormatter.numberFormat = '#,###';

    // level 0 series template
    var level0SeriesTemplate = chartReg[chartId].seriesTemplates.create("0");
    level0SeriesTemplate.strokeWidth = 3;
    level0SeriesTemplate.columns.template.column.cornerRadius(10,10,10,10);
    level0SeriesTemplate.columns.template.autoWrap = true;
//    level0SeriesTemplate.columns.template.tooltipHTML = '{name} : {count}' + unit + '({rate}%)'; // 절대값
    level0SeriesTemplate.columns.template.tooltipHTML = '{name} : {rate}%'; // 비율
    level0SeriesTemplate.columns.template.hoverOnFocus = true;
    
    // create hover state
    var columnTemplate = level0SeriesTemplate.columns.template;
    var hoverState = columnTemplate.states.create("hover");

    var parent=null;
    // darken
    hoverState.adapter.add("fill", function (fill, target) 
    {
    	parent = target;
        if (fill instanceof am4core.Color) 
        {
            return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
        }
        return fill;
    });
    
    var bullet0 = level0SeriesTemplate.bullets.push(new am4charts.LabelBullet());
    bullet0.locationX = 0.5;
    bullet0.locationY = 0.5;
    bullet0.label.text = "{name}";
    bullet0.label.fill = '#000';
    bullet0.label.fontSize = 13;//fontSize>>
    bullet0.fill = am4core.color();
//    bullet0.tooltipText = '{name} : {value}' + unit + '({rate}%)';
    bullet0.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    bullet0.label.interactionsEnabled = false;
    
    // level1 series template
    let level1SeriesTemplate = chartReg[chartId].seriesTemplates.create("1");
    level1SeriesTemplate.calculatePercent = true;
    let level1SeriesColumn = level1SeriesTemplate.columns.template;
    level1SeriesTemplate.strokeWidth = 5;
    level1SeriesColumn.column.cornerRadius(10,10,10,10);
    level1SeriesTemplate.columns.template.tooltipText = '{name} : {rate}%'; //비율
//    level1SeriesTemplate.columns.template.tooltipText = '{name} : {count}' + unit + '({rate}%)'; //절대값
    level1SeriesTemplate.columns.template.hoverOnFocus = true;
	 var hoverState2 = level1SeriesColumn.states.create("hover");

    // darken
    hoverState2.adapter.add("fill", function (fill, target) 
    {
        if (fill instanceof am4core.Color) 
        {
            return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
        }
        return fill;
    });

    
    var bullet1 = level1SeriesTemplate.bullets.push(new am4charts.LabelBullet());
    bullet1.locationX = 0.5;
    bullet1.locationY = 0.5;
    bullet1.label.text = "{name}";
    bullet1.label.fontSize = 13;
    bullet1.label.fill = '#000';
//    bullet1.tooltipText = '{name} : {value}' + unit + '({rate}%)';
    bullet1.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    bullet1.label.interactionsEnabled = false;
    function processData(data) 
    {
        var treeData = [];

        let cidx = 0;
        for (var brand in data) 
        {
            var brandData = { name: brand, children: [], color: chartColors[cidx], 
            		count: data[brand]['count'], sqrt: data[brand]['sqrt'], rate: data[brand]['rate'] }

            for (var model in data[brand]) 
            {
            	
            	let source = data[brand][model];
            	if(typeof source === 'string'){
            		brandData.children.push({ name : model
            			, count: parseInt(source.split(',')[0])
            			, sqrt : parseInt(source.split(',')[1])
            			, rate : parseFloat(source.split(',')[2])
            		});
            	}
                        
            }
            
            treeData.push(brandData);
            cidx++;
        }
        return treeData;
    }
    chartReg[chartId].data = processData(data);

    //줌버튼 설정
    chartReg[chartId].zoomOutButton.disabled = true;
//    chartReg[chartId].zoomOutButton.background.cornerRadius(5,5,5,5);
//    chartReg[chartId].zoomOutButton.background.fill = '#25283D';
//    chartReg[chartId].zoomOutButton.background.states.getKey('hover').properties.fill = '#606271';
//    chartReg[chartId].zoomOutButton.cursorOverStyle = am4core.MouseCursorStyle.pointer;
//    chartReg[chartId].zoomOutButton.icon.stroke = '#EFD9CE'
//    chartReg[chartId].zoomOutButton.icon.strokeWidth = 2;
 
	chartReg[chartId].events.on("ready", function(ev){
		indicator.hide(0);
	});    
	
	return chartReg[chartId];
    
}

/*
 * 메뉴명 : 지역별 분석> 지역별 현황> 방문자기준 지역방문현황
 * 화면명 : 지역 관광소비 > 전국 관광소비 현황 map
 * 내   용 : 전국 표현값을 비율로 변경 > 절대값으로 재변경 > 비율로 재변경 
 * 수정일 : 2024.03.19
 */
function mapSouthKorea_visit(chartId, list, titleName, unit)
{
	//rmLoading(chartId);
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(list) || list.length == 0)
    {
        return;
    }
//    chart.svgContainer.autoResize = true;
//    chart.svgContainer.measure();
//    am4core.options.defferedDelay = 0;
    var templist = new Array();

    $.each(list, function (index, item)
    {
        templist.push(item);
    });

    var hid = 0;
    list = templist;

    // -----------------------년도별가공-----------------------------
    var dateGrp = []; // 데이터그룹
        dateMap = {};
    var i      = 0 ; // 그룹인덱스

    // 테이터 그룹별 구성
    $.each(list, function (index, item)
    {
        if(isNull(dateMap[item.dateGroup]))
        {
            dateGrp[i++] = item.dateGroup;
            dateMap[item.dateGroup] = new Array(); // 첫번째는 item을 넣는다
        }

        var row = dateMap[item.dateGroup]; // 종류를 가져온다.

        row.push(item);
    });

    var currDateRows = dateMap[dateGrp[dateGrp.length-1]]; // 현재날자의 데이터

	let excludeIds = [];
	excludeIds = excludeIdSidoSet( excludeIds, list ); // 제외 지역 처리 관련 공통 모듈 호출

    // am4core.useTheme(am4themes_animated);
    
    var container     = am4core.create(chartId, am4core.Container);
    container.width   = am4core.percent(100);
    container.height  = am4core.percent(100);
    container.tooltip = new am4core.Tooltip();
    container.tooltip.background.fill     = am4core.color("#000000");
    container.tooltip.background.stroke   = am4core.color("#3e99ec"); 
    container.tooltip.fontSize            = "0.9em";
    container.tooltip.getFillFromObject   = false;
    container.tooltip.getStrokeFromObject = false; 
    // -------------------------------------------------------차트생성---------------------------------------------------
    chartReg[chartId] = container.createChild(am4maps.MapChart); 
    chartReg[chartId].height = am4core.percent(95);
    chartReg[chartId].valign = "middle";
    chartReg[chartId].width  = am4core.percent(95);
    chartReg[chartId].align  = "middle"; 
    chartReg[chartId].geodata    = am4geodata_southKoreaLow; // 한국지도
    chartReg[chartId].projection = new am4maps.projections.Miller(); // 투사도
    chartReg[chartId].numberFormatter.numberFormat = '#,###';
    // Create map polygon series
    var polygonSeries  = chartReg[chartId].series.push(new am4maps.MapPolygonSeries()); 
    polygonSeries.exclude = ["AQ"]; // Antarctica is excluded in non-globe
									// projection
    polygonSeries.useGeodata = true;
    polygonSeries.strokeWidth = 0.5;
    polygonSeries.calculateVisualCenter = true;
    polygonSeries.tooltip.getFillFromObject = false;
    polygonSeries.tooltip.background.fill = am4core.color("#FFFFFF");
    polygonSeries.tooltip.animationDuration = 0;
    polygonSeries.tooltip.showInViewport = false;
    polygonSeries.tooltip.getStrokeFromObject = false;
    polygonSeries.tooltip.getFillFromObject = false;
	
    polygonSeries.tooltip.background.fillOpacity = 1;
	polygonSeries.tooltip.background.stroke = am4core.color("#58ACFA");
	polygonSeries.tooltip.background.strokeWidth = 2;

	polygonSeries.tooltip.background.fill = am4core.color("#FFFFFF");
	polygonSeries.tooltip.label.fill = am4core.color("#000000");
	polygonSeries.tooltip.background.filters.clear();         
    
    // Set min/max fill color for each area
    polygonSeries.heatRules.push(
    {
        property: "fill",
        target: polygonSeries.mapPolygons.template,
        min: chartReg[chartId].colors.getIndex(0).brighten(1.5),
        max: chartReg[chartId].colors.getIndex(60).brighten(-0.7), 
        logarithmic: true
        
    });

    // Make map load polygon data (state shapes and names) from GeoJSON
    polygonSeries.useGeodata = true; 
    polygonSeries.exclude = excludeIds;

    // Configure series tooltip
    var polygonTemplate = polygonSeries.mapPolygons.template;
// polygonTemplate.tooltipText = "{label} : {value}" + nvl(list[0].valueUnit);
    polygonTemplate.nonScalingStroke = true;
    polygonTemplate.strokeWidth = 0.5;
    polygonTemplate.hoverOnFocus = true;
    polygonTemplate.tooltipPosition = 'fixed';
    
    // Create hover state and set alternative fill color
    var hs = polygonTemplate.states.create("hover");
// hs.properties.fill = am4core.color("#3c5bdc");//오버시 색상 
    polygonTemplate.adapter.add('tooltipText',function(text,target){
    	if(target.dataItem.value){
    		 return '{label} : {rate}' + '%'; //비율
    		//return '{label} : {value}' + unit; //절대값
    	}
    	else{
    		if(target.dataItem.dataContext.name){
    			return '{name} : No Data.';
    		}
    	}
    });
    
    var chartData = mergeRows(filterPieData(currDateRows), ['id']);
     
    $.each(chartData, function(i, item){
    	item.color = am4core.color(chartColors[i]); 
    });
    
    // zoom 
    chartReg[chartId].seriesContainer.draggable = false;
    chartReg[chartId].seriesContainer.resizeable = false;
    chartReg[chartId].chartContainer.wheelable = false;
    
    chartReg[chartId].seriesContainer.events.disableType("doublehit");
    chartReg[chartId].chartContainer.background.events.disableType("doublehit");

    var data = list; 

    // Data 입히기
    polygonSeries.data = data;
	var chartWorldMapData = data;
    // -------------------------------------------------------차트생성---------------------------------------------------    
	
	var imageSeriesKorMap = chartReg[chartId].series.push(new am4maps.MapImageSeries());
	imageSeriesKorMap.data = chartWorldMapData;
	imageSeriesKorMap.dataFields.value = "value";
	
	var imageTemplateKorMap = imageSeriesKorMap.mapImages.template;
	imageTemplateKorMap.nonScaling = true
//	console.log(imageTemplateKorMap);
	var rectInfo = imageTemplateKorMap.createChild(am4core.RoundedRectangle);
	rectInfo.verticalCenter = "middle";
	rectInfo.horizontalCenter = "middle";
	rectInfo.width = 6.5;
	rectInfo.height = 6.5;
	rectInfo.dx = -60;
	rectInfo.nonScalingStroke = true;
	rectInfo.cornerRadiusBottomLeft = 1;
	rectInfo.cornerRadiusBottomRight = 1;
	rectInfo.cornerRadiusTopLeft = 1;
	rectInfo.cornerRadiusTopRight = 1;
	//rectInfo.fillOpacity = 1;
	rectInfo.fill =  am4core.color("#FFFFFF");
	rectInfo.stroke =  am4core.color("#939393");
	//rectInfo.strokeOpacity = 1;
	rectInfo.clickable = true;
    
    return chartReg[chartId];
}

/*
 * 메뉴명 : 지역별 변황 > 지역별 현황 > 방문자기준 지역방문현황
 * 화면명 : 방문자
 * 내용 : 전국 관광소비 현황 히트맵
 * 수정일 : 2024.03.21
 */
function mapSouthKorea_areavisit(chartId, list, titleName, unit)
{
	var el = document.getElementById(chartId);
	if (el != null) {
		el.style.display = "block";
		el.classList.add("loading");
	}
	//rmLoading(chartId);
    // 데이터의 크기가 없으면 그리지 않는다
    if(isNull(list) || list.length == 0)
    {
    	noDataChartMsg(chartId);
        return;
    }
//    chart.svgContainer.autoResize = true;
//    chart.svgContainer.measure();
//    am4core.options.defferedDelay = 0;
    var templist = new Array();

    $.each(list, function (index, item)
    {
        if(item.valueGroup == '외부방문자 전년대비증감률(%)')
        {
            return;
        }

        templist.push(item);
    });

    var hid = 0;
    list = templist;

    // -----------------------년도별가공-----------------------------
    var dateGrp = []; // 데이터그룹
        dateMap = {};
    var i      = 0 ; // 그룹인덱스

    // 테이터 그룹별 구성
    $.each(list, function (index, item)
    {
        if(isNull(dateMap[item.dateGroup]))
        {
            dateGrp[i++] = item.dateGroup;
            dateMap[item.dateGroup] = new Array(); // 첫번째는 item을 넣는다
        }

        var row = dateMap[item.dateGroup]; // 종류를 가져온다.

        row.push(item);
    });

    var currDateRows = dateMap[dateGrp[dateGrp.length-1]]; // 현재날자의 데이터

	let excludeIds = [];
	excludeIds = excludeIdSidoSet( excludeIds, list ); // 제외 지역 처리 관련 공통 모듈 호출


    // am4core.useTheme(am4themes_animated);
    
    var container     = am4core.create(chartId, am4core.Container);
    container.width   = am4core.percent(100);
    container.height  = am4core.percent(100);
    container.tooltip = new am4core.Tooltip();
    container.tooltip.background.fill     = am4core.color("#000000");
    container.tooltip.background.stroke   = am4core.color("#3e99ec"); 
    container.tooltip.fontSize            = "0.9em";
    container.tooltip.getFillFromObject   = false;
    container.tooltip.getStrokeFromObject = false; 
    // -------------------------------------------------------차트생성---------------------------------------------------
    chartReg[chartId] = container.createChild(am4maps.MapChart); 
    chartReg[chartId].height = am4core.percent(95);
    chartReg[chartId].valign = "middle";
    chartReg[chartId].width  = am4core.percent(95);
    chartReg[chartId].align  = "middle"; 
    chartReg[chartId].geodata    = am4geodata_southKoreaLow; // 한국지도
    chartReg[chartId].projection = new am4maps.projections.Miller(); // 투사도
    chartReg[chartId].numberFormatter.numberFormat = '#,###';
    // Create map polygon series
    var polygonSeries  = chartReg[chartId].series.push(new am4maps.MapPolygonSeries()); 
    polygonSeries.exclude = ["AQ"]; // Antarctica is excluded in non-globe
									// projection
    polygonSeries.useGeodata = true;
    polygonSeries.exclude = excludeIds;
    polygonSeries.strokeWidth = 0.5;
    polygonSeries.calculateVisualCenter = true;
    polygonSeries.tooltip.getFillFromObject = false;
    polygonSeries.tooltip.background.fill = am4core.color("#FFFFFF");
    polygonSeries.tooltip.animationDuration = 0;
    polygonSeries.tooltip.showInViewport = false;
    polygonSeries.tooltip.getStrokeFromObject = false;
    polygonSeries.tooltip.getFillFromObject = false;
	
    polygonSeries.tooltip.background.fillOpacity = 1;
	polygonSeries.tooltip.background.stroke = am4core.color("#58ACFA");
	polygonSeries.tooltip.background.strokeWidth = 2;

	polygonSeries.tooltip.background.fill = am4core.color("#FFFFFF");
	polygonSeries.tooltip.label.fill = am4core.color("#000000");
	polygonSeries.tooltip.background.filters.clear();         
    
    // Set min/max fill color for each area
    polygonSeries.heatRules.push(
    {
        property: "fill",
        target: polygonSeries.mapPolygons.template,
        min: chartReg[chartId].colors.getIndex(0).brighten(1.5),
        max: chartReg[chartId].colors.getIndex(60).brighten(-0.7), 
        logarithmic: true
        
    });

    // Make map load polygon data (state shapes and names) from GeoJSON
    polygonSeries.useGeodata = true; 

    // Configure series tooltip
    var polygonTemplate = polygonSeries.mapPolygons.template;
// polygonTemplate.tooltipText = "{label} : {value}" + nvl(list[0].valueUnit);
    polygonTemplate.nonScalingStroke = true;
    polygonTemplate.strokeWidth = 0.5;
    polygonTemplate.hoverOnFocus = true;
    polygonTemplate.tooltipPosition = 'fixed';
    
    // Create hover state and set alternative fill color
    var hs = polygonTemplate.states.create("hover");
// hs.properties.fill = am4core.color("#3c5bdc");//오버시 색상 
    polygonTemplate.adapter.add('tooltipText',function(text,target){
    	if(target.dataItem.value){
    		return '{label} : {value}' + unit;
    	}
    	else{
    		if(target.dataItem.dataContext.name){
    			return '{name} : No Data.';
    		}
    	}
    	
    });

    
    var chartData = mergeRows(filterPieData(currDateRows), ['valueGroup']);
     
    $.each(chartData, function(i, item){
    	item.color = am4core.color(chartColors[i]); 
    });
    
    // zoom 
    chartReg[chartId].seriesContainer.draggable = false;
    chartReg[chartId].seriesContainer.resizeable = false;
    chartReg[chartId].chartContainer.wheelable = false;
    
    chartReg[chartId].seriesContainer.events.disableType("doublehit");
    chartReg[chartId].chartContainer.background.events.disableType("doublehit");

    var data = list; 

    // Data 입히기
    polygonSeries.data = data;
	var chartWorldMapData = data;
    // -------------------------------------------------------차트생성---------------------------------------------------    
	
	var imageSeriesKorMap = chartReg[chartId].series.push(new am4maps.MapImageSeries());
	imageSeriesKorMap.data = chartWorldMapData;
	imageSeriesKorMap.dataFields.value = "value";
	
	var imageTemplateKorMap = imageSeriesKorMap.mapImages.template;
	imageTemplateKorMap.nonScaling = true
//	console.log(imageTemplateKorMap);
	var rectInfo = imageTemplateKorMap.createChild(am4core.RoundedRectangle);
	rectInfo.verticalCenter = "middle";
	rectInfo.horizontalCenter = "middle";
	rectInfo.width = 6.5;
	rectInfo.height = 6.5;
	rectInfo.dx = -60;
	rectInfo.nonScalingStroke = true;
	rectInfo.cornerRadiusBottomLeft = 1;
	rectInfo.cornerRadiusBottomRight = 1;
	rectInfo.cornerRadiusTopLeft = 1;
	rectInfo.cornerRadiusTopRight = 1;
	//rectInfo.fillOpacity = 1;
	rectInfo.fill =  am4core.color("#FFFFFF");
	rectInfo.stroke =  am4core.color("#939393");
	//rectInfo.strokeOpacity = 1;
	rectInfo.clickable = true;
    
    return chartReg[chartId];
}

/* 메뉴명 : 지역별 변황 > 지역별 현황 > 방문자기준 지역방문현황
 * 화면명 : 관광소비
 * 내용 : 관광소비 추이 차트 변경에 따른 추가
 * 수정일 : 2024.04.24 
 */
function area_simple_group_Bar_chart_visit(chartId, data, titleName, param)
{
	var visitNm = "";
	var localNm = "";
	
	rmLoading(chartId);
	
    //데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
    	noDataChartMsg(chartId);
        return;
    }

    if (chartReg[chartId]) {
    	chartReg[chartId].data = data;
    }

    //공통역역
	var el = document.getElementById(chartId);
	if (el != null) {
		el.style.display = "block";
		el.classList.add("loading");
	}
	
	if(param.touDivCd == 3) {
		//외국인 선택시 localDvcdNm		
		visitNm = param.localDvcdNm + "인";
		localNm = "전체 외국인";
	}else {
		//내국인 선택시
		visitNm = param.localDvcdNm + " 거주자";
		localNm = "전체 내국인";
	}
		
	maybeDisposeChart(chartId);
	chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);

//    chartReg[chartId].paddingBottom = 50;
    chartReg[chartId].tooltip.label.wrap = false;
    chartReg[chartId].width = 1130;
//    chartReg[chartId].height = 278;
   
  //옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
//    categoryAxis.fontSize = 15;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;    
//    categoryAxis.dataItems.template.text = "{category}";
    
//    categoryAxis.adapter.add("tooltipText", function(tooltipText, target)
//    		{ 
//    			return categoryAxis.tooltipDataItem.dataContext.realName;
//			});//이벤트추가

    //Y축에 값을 넣는다
    var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis.cursorTooltipEnabled = false;
    valueAxis.tooltip.disabled = true;
    valueAxis.title.text = '전체 내국인(단위 : 천원)'
    valueAxis.title.disabled = false;
    valueAxis.fontSize = 15;
    valueAxis.numberFormatter = new am4core.NumberFormatter();
    valueAxis.min = 0;
    
    var valueAxis2 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());  
    valueAxis2.cursorTooltipEnabled = false;
    valueAxis2.fontSize = 15;
    valueAxis2.title.text = param.localDvcdNm + ' 거주자(%)'
    valueAxis2.title.disabled = false;
	valueAxis2.renderer.opposite = true;
	valueAxis2.renderer.grid.template.disabled = true;
	valueAxis2.min = 0; 
    
	var barSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    {
        barSet.add(item.realName);
    });

	var columnSeries1 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
    columnSeries1.columns.template.width = am4core.percent(80); //두께
//    columnSeries1.columns.template.height = am4core.percent(120);
    columnSeries1.dataFields.valueY = "value3";
    columnSeries1.dataFields.categoryX = "category";
    columnSeries1.yAxis  =  valueAxis;
    columnSeries1.fill   = '#47b5d1';
    columnSeries1.stroke = '#47b5d1';
    columnSeries1.name = localNm;
    //columnSeries1.tooltipText = "{valueY} %";
    columnSeries1.columns.template.tooltipHTML = "<span>{category}</span>" +
	"<table style='text-align: center'>" +
	"<tr><td>" + localNm + "</td> <td>&nbsp{value3}" + "천원" + "</td></tr>" +  //지역비율
	"<tr><td>" + visitNm + "</td> <td>&nbsp{value2}" + "%" + "</td></tr>" + //전체비율
	"</table>";
    columnSeries1.columns.template.hoverOnFocus = true;
 
	// 세번째 컬럼을 넣는다
    var series3 = chartReg[chartId].series.push(new am4charts.LineSeries());
    series3.dataFields.valueY = "value2";
    series3.dataFields.categoryX = "category";
    series3.stroke = '#ffae86';
    series3.fill = '#ffae86';
    series3.name = visitNm;
    series3.strokeWidth = 2;
    series3.yAxis = valueAxis2;
    series3.tooltipText = "";
    series3.yAxis.visible = true;
//    series3.columns.template.tooltipHTML = "<span>{category}</span>" +
//	"<table style='text-align: center'>" +
//	"<tr><td>" + localNm + "</td> <td>&nbsp{value1}" + "%" + "</td></tr>" +  //지역비율
//	"<tr><td>" + visitNm + "</td> <td>&nbsp{value2}" + "%" + "</td></tr>" + //전체비율
//	"</table>";

    var bullet3 = series3.bullets.push(new am4charts.CircleBullet());
    bullet3.circle.radius = 3;
    bullet3.circle.strokeWidth = 2;
    bullet3.tooltipText = "{valueY} %";
    bullet3.hoverOnFocus = true;

    var clist = mergeRows(data, ['category']);
    chartReg[chartId].data = clist;    
    
	chartReg[chartId].cursor = new am4charts.XYCursor();
	chartReg[chartId].cursor.xAxis = categoryAxis;
	chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    chartReg[chartId].cursor.behavior = 'none';
 
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "bottom";
    chartReg[chartId].legend.marginTop = 20;
    //차트 공통
    
   categoryAxis.events.on("sizechanged", function(ev){ 
    	var axis = ev.target;    	
    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    }); 

    return chartReg[chartId];
}

//트리맵 툴팁 중 비율 제거된 버전(2024.05.14)
function area_treemap_nonePercent_chart(chartId, data, unit, homeTxt){
	
	rmLoading(chartId);
	
    //데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
    	noDataChartMsg(chartId);
        return;
    }
	
    // create chart
    var chart = am4core.create(chartId, am4charts.TreeMap);

    // only one level visible initially
    chart.maxLevels = 1;
    // define data fields
    chart.dataFields.value = 'count';
    chart.dataFields.name = "name";
    chart.dataFields.children = "children";
    chart.homeText = homeTxt;
    chart.dataFields.color = am4core.color();
    chart.colors.step = 2;

    // enable navigation
    chart.navigationBar = new am4charts.NavigationBar();

    // level 0 series template
    var level0SeriesTemplate = chart.seriesTemplates.create("0");
    level0SeriesTemplate.strokeWidth = 3;
    level0SeriesTemplate.columns.template.column.cornerRadius(10,10,10,10);
    level0SeriesTemplate.columns.template.autoWrap = true;
    level0SeriesTemplate.columns.template.tooltipHTML = '{name} : {count}' + unit;
    // create hover state
    var columnTemplate = level0SeriesTemplate.columns.template;
    var hoverState = columnTemplate.states.create("hover");

    var parent=null;
    // darken
    hoverState.adapter.add("fill", function (fill, target) 
    {
    	parent = target;
        if (fill instanceof am4core.Color) 
        {
            return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
        }
        return fill;
    });
    
    var bullet0 = level0SeriesTemplate.bullets.push(new am4charts.LabelBullet());
    bullet0.locationX = 0.5;
    bullet0.locationY = 0.5;
    bullet0.label.text = "{name}";
    bullet0.label.fill = '#fff';
    bullet0.label.fontSize = 12;//fontSize>>
    bullet0.fill = am4core.color();
    bullet0.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    
    
    // level1 series template
    let level1SeriesTemplate = chart.seriesTemplates.create("1");
    level1SeriesTemplate.calculatePercent = true;
    let level1SeriesColumn = level1SeriesTemplate.columns.template;
    level1SeriesTemplate.strokeWidth = 5;
    level1SeriesColumn.column.cornerRadius(10,10,10,10);
    level1SeriesTemplate.columns.template.tooltipText = '{name} : {count}' + unit;
	
	 var hoverState2 = level1SeriesColumn.states.create("hover");

    // darken
    hoverState2.adapter.add("fill", function (fill, target) 
    {
        if (fill instanceof am4core.Color) 
        {
            return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
        }
        return fill;
    });

    
    var bullet1 = level1SeriesTemplate.bullets.push(new am4charts.LabelBullet());
    bullet1.locationX = 0.5;
    bullet1.locationY = 0.5;
    bullet1.label.text = "{name}";
    bullet1.label.fontSize = 12;
    bullet1.label.fill = '#fff';
    bullet1.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    
    function processData(data){
        var treeData = [];

        let cidx = 0;
        for (var brand in data){
            var brandData = { name: brand, children: [], color: chartColors[cidx], 
            		count: data[brand]['count'], sqrt: data[brand]['sqrt'], rate: data[brand]['rate'] }

            for (var model in data[brand]){
            	
            	let source = data[brand][model];
            	if(typeof source === 'string'){
            		brandData.children.push({ name : model
            			, count: parseInt(source.split(',')[0])
            			, sqrt : parseInt(source.split(',')[1])
            			, rate : parseFloat(source.split(',')[2])
            		});
            	}
                        
            }
            
            treeData.push(brandData);
            cidx++;
        }
        return treeData;
    }
    chart.data = processData(data);

    //줌버튼 설정
    chart.zoomOutButton.disabled = true;
    
    chartReg[chartId] = chart

}

function area_treemap_nonePercent_chart2(chartId, data, unit, homeTxt){
	
	rmLoading(chartId);
	
    //데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
    	noDataChartMsg(chartId);
        return;
    }
	
    // create chart
    var chart = am4core.create(chartId, am4charts.TreeMap);

    // only one level visible initially
    chart.maxLevels = 1;
    // define data fields
    chart.dataFields.value = 'count';
    chart.dataFields.name = "name";
    chart.dataFields.children = "children";
    chart.homeText = homeTxt;
    chart.dataFields.color = am4core.color();
    chart.colors.step = 2;

    // enable navigation
    chart.navigationBar = new am4charts.NavigationBar();

    // level 0 series template
    var level0SeriesTemplate = chart.seriesTemplates.create("0");
    level0SeriesTemplate.strokeWidth = 3;
    level0SeriesTemplate.columns.template.column.cornerRadius(10,10,10,10);
    level0SeriesTemplate.columns.template.autoWrap = true;
    level0SeriesTemplate.columns.template.tooltipHTML = '{name} : {count}' + unit;
    // create hover state
    var columnTemplate = level0SeriesTemplate.columns.template;
    var hoverState = columnTemplate.states.create("hover");
	
    var parent=null;
    // darken
    hoverState.adapter.add("fill", function (fill, target) 
    {
    	parent = target;
        if (fill instanceof am4core.Color) 
        {
            return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
        }
        return fill;
    });
    
    var bullet0 = level0SeriesTemplate.bullets.push(new am4charts.LabelBullet());
    bullet0.locationX = 0.5;
    bullet0.locationY = 0.5;
    bullet0.label.text = "{name}";
    bullet0.label.fill = '#fff';
    bullet0.label.fontSize = 12;//fontSize>>
    bullet0.fill = am4core.color();
    bullet0.interactionsEnabled = false;
    bullet0.label.interactionsEnabled = false;
    bullet0.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    
    
    // level1 series template
    let level1SeriesTemplate = chart.seriesTemplates.create("1");
    level1SeriesTemplate.calculatePercent = true;
    let level1SeriesColumn = level1SeriesTemplate.columns.template;
    level1SeriesTemplate.strokeWidth = 5;
    level1SeriesColumn.column.cornerRadius(10,10,10,10);
    level1SeriesTemplate.columns.template.tooltipText = '{name} : {count2}' + unit;
	
	 var hoverState2 = level1SeriesColumn.states.create("hover");

    // darken
    hoverState2.adapter.add("fill", function (fill, target) 
    {
        if (fill instanceof am4core.Color) 
        {
            return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
        }
        return fill;
    });

    
    var bullet1 = level1SeriesTemplate.bullets.push(new am4charts.LabelBullet());
    bullet1.locationX = 0.5;
    bullet1.locationY = 0.5;
    bullet1.label.text = "{name}";
    bullet1.label.fontSize = 12;
    bullet1.label.fill = '#fff';
    bullet1.interactionsEnabled = false;
    bullet1.label.interactionsEnabled = false;
    bullet1.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    
    function processData(data){
        var treeData = [];

        let cidx = 0;
        for (var brand in data){
            var brandData = { name: brand, children: [], color: chartColors[cidx], 
            		count: data[brand]['count'], sqrt: data[brand]['sqrt'], rate: data[brand]['rate'], rate: data[brand]['rate2'] }

            for (var model in data[brand]){
            	
            	let source = data[brand][model];
            	if(typeof source === 'string'){
            		brandData.children.push({ name : model
            			, count: parseInt(source.split(',')[3])
            			, sqrt : parseInt(source.split(',')[1])
            			, rate : parseFloat(source.split(',')[2])
            			, count2 : parseFloat(source.split(',')[0])
            		});
            	}
                        
            }
            
            treeData.push(brandData);
            cidx++;
        }
        return treeData;
    }
    chart.data = processData(data);

    //줌버튼 설정
    chart.zoomOutButton.disabled = true;
    
    chartReg[chartId] = chart

}

/*
//트리맵 툴팁 중 비율 제거된 버전(2024.05.14)
// var chart =  chartReg[chart] 다운로드 때문에 수정
function area_treemap_nonePercent_chart(chartId, data, unit, homeTxt){
    // create chart
    // var chart = am4core.create(chartId, am4charts.TreeMap);
	chartReg[chartId] = am4core.create(chartId, am4charts.TreeMap);
	
    // only one level visible initially
    chartReg[chartId].maxLevels = 1;
    // define data fields
    chartReg[chartId].dataFields.value = 'count';
    chartReg[chartId].dataFields.name = "name";
    chartReg[chartId].dataFields.children = "children";
    chartReg[chartId].homeText = homeTxt;
    chartReg[chartId].dataFields.color = am4core.color();
    chartReg[chartId].colors.step = 2;

    // enable navigation
    chartReg[chartId].navigationBar = new am4charts.NavigationBar();

    // level 0 series template
    var level0SeriesTemplate = chartReg[chartId].seriesTemplates.create("0");
    level0SeriesTemplate.strokeWidth = 3;
    level0SeriesTemplate.columns.template.column.cornerRadius(10,10,10,10);
    level0SeriesTemplate.columns.template.autoWrap = true;
    level0SeriesTemplate.columns.template.tooltipHTML = '{name} : {count}' + unit;
    // create hover state
    var columnTemplate = level0SeriesTemplate.columns.template;
    var hoverState = columnTemplate.states.create("hover");

    var parent=null;
    // darken
    hoverState.adapter.add("fill", function (fill, target) 
    {
    	parent = target;
        if (fill instanceof am4core.Color) 
        {
            return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
        }
        return fill;
    });
    
    var bullet0 = level0SeriesTemplate.bullets.push(new am4charts.LabelBullet());
    bullet0.locationX = 0.5;
    bullet0.locationY = 0.5;
    bullet0.label.text = "{name}";
    bullet0.label.fill = '#fff';
    bullet0.label.fontSize = 12;//fontSize>>
    bullet0.fill = am4core.color();
    bullet0.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    
    
    // level1 series template
    let level1SeriesTemplate = chartReg[chartId].seriesTemplates.create("1");
    level1SeriesTemplate.calculatePercent = true;
    let level1SeriesColumn = level1SeriesTemplate.columns.template;
    level1SeriesTemplate.strokeWidth = 5;
    level1SeriesColumn.column.cornerRadius(10,10,10,10);
    level1SeriesTemplate.columns.template.tooltipText = '{name} : {count}' + unit;
	
	 var hoverState2 = level1SeriesColumn.states.create("hover");

    // darken
    hoverState2.adapter.add("fill", function (fill, target) 
    {
        if (fill instanceof am4core.Color) 
        {
            return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
        }
        return fill;
    });

    
    var bullet1 = level1SeriesTemplate.bullets.push(new am4charts.LabelBullet());
    bullet1.locationX = 0.5;
    bullet1.locationY = 0.5;
    bullet1.label.text = "{name}";
    bullet1.label.fontSize = 12;
    bullet1.label.fill = '#fff';
    bullet1.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    
    function processData(data){
        var treeData = [];

        let cidx = 0;
        for (var brand in data){
            var brandData = { name: brand, children: [], color: chartColors[cidx], 
            		count: data[brand]['count'], sqrt: data[brand]['sqrt'], rate: data[brand]['rate'] }

            for (var model in data[brand]){
            	
            	let source = data[brand][model];
            	if(typeof source === 'string'){
            		brandData.children.push({ name : model
            			, count: parseInt(source.split(',')[0])
            			, sqrt : parseInt(source.split(',')[1])
            			, rate : parseFloat(source.split(',')[2])
            		});
            	}
                        
            }
            
            treeData.push(brandData);
            cidx++;
        }
        return treeData;
    }
    chartReg[chartId].data = processData(data);

    //줌버튼 설정
    chartReg[chartId].zoomOutButton.disabled = true;
}
*/



/*
 * 방문자기준 지역방문현황 - 방문 추이 내국인
 * */
function lineSeriesPivotRegion_areavisit_In(chartId, data, axixName , titleName, unitName, doneChkMap) {
	rmLoading(chartId);
    // 데이터의 크기가 없으면 그리지 않는다
    if (isNull(data) || data.length == 0) {
    	rmLoading(chartId);
    	noDataChartMsg(chartId);
    	
		if (typeof doneChkMap != 'undefined') {
			doneChkMap.set(chartId, true );
		}

        return;
    } 
    data = mergeRows(data, [ 'lineGroup', 'category']); // 카테고리로
																		// 값을 합침
    
    // min max
    var maxValue = 0;
    var axsValue = 0;
    var stdValue = '1';
    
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

		var el = document.getElementById(chartId);
		if (el != null) {
			el.style.display = "block";
			el.classList.add("loading");
		}
		
		maybeDisposeChart(chartId);
		chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
		chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
		if (typeof doneChkMap != 'undefined') {
			doneChkMap.set(chartId, true );
		}
		chartReg[chartId].zoomOutButton.dispatchImmediately('hit');
	});
 
    // 공통역역
  //am4core.useTheme(am4themes_animated);
  if(!isNull(titleName)){
	  var title = chartReg[chartId].titles.create();
	  title.text = "[bold font-size: 8]" + titleName;
	  title.textAlign = "middle";
  }

    var list = new Array();
    var templist = new Array();
    var ratelist = new Array();

    // 현재선택된 년도의 rows
    $.each(data, function(index, item) {
       // if (item.valueGroup == "외부방문자(b+c)" || item.valueGroup == "전체지출액(a+b+c)" || item.valueGroup == '전체') {
            list.push(item);
      //  }
    });
    var cData = mergeLineGroupData(list);
    // var cData = data;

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
	valueAxis.numberFormatter.bigNumberPrefixes = [
		 {number:1e+3,  suffix:' k'}
	];
	//valueAxis.fontSize = 13;	    
    //valueAxis.title.text = axixName;
    
    /*
     * 오른촉 x축에 표출 항목 추가 start
     */
    var valueAxis2 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
	valueAxis2.tooltip.disabled = true;
	valueAxis2.renderer.opposite = true;
	valueAxis2.renderer.grid.template.disabled = true;
	valueAxis2.min = 0;
    
    chartReg[chartId].cursor = new am4charts.XYCursor();
    chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    
    var lineSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function(index, item) {
    	lineSet.add(item.lineGroup);    	
    });
    
    let color1 = injeColor.slice();
    let color2 = injeColor.slice();
    let color3 = injeColor.slice();
    
    //var iloop = 0;
    
    lineSet.forEach(function(index, item) {
    	//iloop++;
    	
    	var sColor = color3.shift();
    	var series = null;
    	var series3 = null;
    	
        if(item.indexOf("전체") == -1) {
        	/*
             * 오른촉 x축에 표출 항목 추가 start (거주자)
             */
        	 
        	series3 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
        	
        	series3.dataFields.categoryX = "category";
        	series3.dataFields.valueY = "value2" + item; 
        	series3.dataFields.rate = "value" + item;
        	series3.yAxis = valueAxis2;
        	series3.columns.template.width = 20;   
        	//series3.columns.template.fillOpacity = 0.5; 
        	series3.tooltipText = item +": {valueY}" + " " + unitName;
            series3.tooltip.label.fill = am4core.color("#000000");              
                    	
        	series3.fill = '#145d74';
        	series3.stroke = '#145d74';
        // #5B9BD5
        	//series3.strokeWidth = 2;
        	series3.name = item;
        	
        	valueAxis2.title.text = item;
        	        	
//        	var bullet3 = series3.bullets.push(new am4charts.CircleBullet());
//        	bullet3.circle.radius = 3;
//        	bullet3.circle.strokeWidth = 2;
//        	bullet3.hoverOnFocus = true;
        } else {
        	 //전체외지인
        	series = chartReg[chartId].series.push(new am4charts.LineSeries());
        	
            series.dataFields.categoryX = "category";
            series.dataFields.valueY = "value" + item;
            series.dataFields.rate = "value2" + item;
            series.yAxis = valueAxis;    
        	series.zIndex = 10;
            series.tooltipText = item +": {valueY}" + " " + "명";
            series.tooltip.label.fill = am4core.color("#000000");
            
                        
            series.fill = '#ff8549';
        	series.stroke = '#ff8549';
        	series.strokeWidth = 2;
        	series.name = item;
        	
        	valueAxis.title.text = item;
           
            series.tooltip.getFillFromObject = false;
            series.tooltip.background.fill = sColor;
            
            var bullet = series.bullets.push(new am4charts.CircleBullet());
            bullet.circle.radius = 3;
        	bullet.circle.strokeWidth = 2;
            bullet.hoverOnFocus = true;            
        }        
    });
    

      // legend
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "bottom";
    chartReg[chartId].legend.marginBottom = 0; 
    chartReg[chartId].legend.fontSize = 14;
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
            row['value2' + item.lineGroup] = nvl(row['value2' + item.lineGroup]) * 1 + nvl(item.rate) * 1;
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

    	// 강제로 각도 처리
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });    
    
    return chartReg[chartId];
}



//드릴다운 트리맵
function area_treemap_percent_chart(chartId, data, unit, homeTxt)
{  
	rmLoading(chartId);  
		var el = document.getElementById(chartId);
		if (el != null) {
			el.style.display = "block";
			el.classList.add("loading");
		}
		// 데이터의 크기가 없으면 그리지 않는다
		if(isNull(data) || data.length == 0)
		{
			rmLoading(chartId);
			if (typeof doneChkMap != 'undefined') {
        		doneChkMap.set(chartId, true );
        	}
			
			noDataChartMsg(chartId);
			return;
		}
		
		maybeDisposeChart(chartId);
		chartReg[chartId] = am4core.create(chartId, am4charts.TreeMap); 

	chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
		if (typeof doneChkMap != 'undefined') {
        	doneChkMap.set(chartId, true );
        }
		chartReg[chartId].zoomOutButton.dispatchImmediately('hit');
	});

    // create chart	
	//chartReg[chartId] = am4core.create(chartId, am4charts.TreeMap);	
    chartReg[chartId].preloader.disabled = true;
    var indicator;
    indicator = showIndicator(chartReg[chartId], indicator)
    
    // only one level visible initially
    chartReg[chartId].maxLevels = 1;
    // define data fields
    chartReg[chartId].dataFields.value = 'count';
    chartReg[chartId].dataFields.name = "name";
    chartReg[chartId].dataFields.children = "children";
    chartReg[chartId].homeText = homeTxt;
    
    chartReg[chartId].dataFields.color = "color";
    chartReg[chartId].colors.step = 2;

    // enable navigation
    chartReg[chartId].navigationBar = new am4charts.NavigationBar();
    chartReg[chartId].numberFormatter.numberFormat = '#,###';

    // level 0 series template
    var level0SeriesTemplate = chartReg[chartId].seriesTemplates.create("0");
    level0SeriesTemplate.strokeWidth = 3;
    level0SeriesTemplate.columns.template.column.cornerRadius(10,10,10,10);
    level0SeriesTemplate.columns.template.autoWrap = true;
    level0SeriesTemplate.columns.template.tooltipHTML = '{name} : {rate}' + unit;
    level0SeriesTemplate.columns.template.hoverOnFocus = true;
      
    // create hover state
    var columnTemplate = level0SeriesTemplate.columns.template;
    var hoverState = columnTemplate.states.create("hover");

    var parent=null;
    // darken
    hoverState.adapter.add("fill", function (fill, target) 
    {
    	parent = target;
        if (fill instanceof am4core.Color) 
        {
            return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
        }
        return fill;
    });
    
    var bullet0 = level0SeriesTemplate.bullets.push(new am4charts.LabelBullet());
    bullet0.locationX = 0.5;
    bullet0.locationY = 0.5;
    bullet0.label.text = "{name}";
    bullet0.label.fill = '#000';
    bullet0.label.fontSize = 13;//fontSize>>
    bullet0.fill = am4core.color();
//    bullet0.tooltipText = '{name} : {value}' + unit + '({rate}%)';
    bullet0.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    bullet0.label.interactionsEnabled = false;
    
    // level1 series template
    let level1SeriesTemplate = chartReg[chartId].seriesTemplates.create("1");
    level1SeriesTemplate.calculatePercent = true;
    let level1SeriesColumn = level1SeriesTemplate.columns.template;
    level1SeriesTemplate.strokeWidth = 5;
    level1SeriesColumn.column.cornerRadius(10,10,10,10);
    level1SeriesTemplate.columns.template.tooltipText = '{name} : {rate2}' + unit;
    level1SeriesTemplate.columns.template.hoverOnFocus = true;
	 var hoverState2 = level1SeriesColumn.states.create("hover");

    // darken
    hoverState2.adapter.add("fill", function (fill, target) 
    {
        if (fill instanceof am4core.Color) 
        {
            return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
        }
        return fill;
    });

    
    var bullet1 = level1SeriesTemplate.bullets.push(new am4charts.LabelBullet());
    bullet1.locationX = 0.5;
    bullet1.locationY = 0.5;
    bullet1.label.text = "{name}";
    bullet1.label.fontSize = 13;
    bullet1.label.fill = '#000';
//    bullet1.tooltipText = '{name} : {value}' + unit + '({rate}%)';
    bullet1.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    bullet1.label.interactionsEnabled = false;
    function processData(data) 
    {

        var treeData = [];

        let cidx = 0;
        for (var brand in data) 
        {
            var brandData = { name: brand, children: [], color: chartColors[cidx], 
            		count: data[brand]['count'], sqrt: data[brand]['sqrt'],  rate: data[brand]['rate'], rate2: data[brand]['rate2'] }
            for (var model in data[brand]) 
            {
            	
            	let source = data[brand][model];
            	if(typeof source === 'string'){
            		brandData.children.push({ name : model
            			, count: parseInt(source.split(',')[0])
            			, sqrt: parseInt(source.split(',')[1])
            			 , rate : parseInt(source.split(',')[2])
            			 , rate2 : parseFloat(source.split(',')[3])
            			/*
            			, rate : parseFloat(source.split(',')[2])
            			, rate2 : parseFloat(source.split(',')[3])
            			*/
            		});
            	}
             
            }
            
            treeData.push(brandData);
            cidx++;
        }
        return treeData;
    }
    chartReg[chartId].data = processData(data);

    //줌버튼 설정
    chartReg[chartId].zoomOutButton.disabled = true;
//    chartReg[chartId].zoomOutButton.background.cornerRadius(5,5,5,5);
//    chartReg[chartId].zoomOutButton.background.fill = '#25283D';
//    chartReg[chartId].zoomOutButton.background.states.getKey('hover').properties.fill = '#606271';
//    chartReg[chartId].zoomOutButton.cursorOverStyle = am4core.MouseCursorStyle.pointer;
//    chartReg[chartId].zoomOutButton.icon.stroke = '#EFD9CE'
//    chartReg[chartId].zoomOutButton.icon.strokeWidth = 2;
 
	chartReg[chartId].events.on("ready", function(ev){
		indicator.hide(0);
	});    
	
	return chartReg[chartId];
    
}

//20241022 빅데이터 > 이동통신 > 지역별 방문자수 > 방문자 거주지(국가) 및 유출지  트리맵
function area_treemap_chart_NEW(chartId, data, unit, homeTxt, doneChkMap){
	var el = document.getElementById(chartId);
	if (el != null) {
		el.style.display = "block";
		el.classList.add("loading");
	}
	
	// 데이터의 크기가 없으면 그리지 않는다
	if(isNull(data) || data.length == 0){
		if (typeof doneChkMap != 'undefined') {
			doneChkMap.set(chartId, true );
		}
		noDataChartMsg(chartId);
		rmLoading(chartId);
		return;
	}
		
	// maybeDisposeChart(chartId);
	
	// Chart Create
	chartReg[chartId] = am4core.create(chartId, am4charts.TreeMap);

	chartReg[chartId].events.on("appeared", function(ev){
		if (typeof doneChkMap != 'undefined') {
			doneChkMap.set(chartId, true );
		}
		chartReg[chartId].zoomOutButton.dispatchImmediately('hit');
	});

	chartReg[chartId].preloader.disabled = true;
	var indicator = showIndicator(chartReg[chartId], indicator);

	chartReg[chartId].maxLevels = 1;
	chartReg[chartId].dataFields.value = 'count';
	chartReg[chartId].dataFields.name = "name";
	chartReg[chartId].dataFields.children = "children";
	chartReg[chartId].homeText = homeTxt;
	chartReg[chartId].dataFields.color = "color";
	chartReg[chartId].colors.step = 2;
	chartReg[chartId].navigationBar = new am4charts.NavigationBar();
	chartReg[chartId].numberFormatter.numberFormat = '#,###';

	// Depth1  차트
	var level0SeriesTemplate = chartReg[chartId].seriesTemplates.create("0");
	level0SeriesTemplate.strokeWidth = 3;
	level0SeriesTemplate.columns.template.column.cornerRadius(10,10,10,10);
	level0SeriesTemplate.columns.template.autoWrap = true;
	// level0SeriesTemplate.columns.template.tooltipHTML = '{name} : {count}' + unit + '({rate}%)';
	level0SeriesTemplate.columns.template.tooltipHTML = '{name} : {rate}%';
	level0SeriesTemplate.columns.template.hoverOnFocus = true;

	var columnTemplate = level0SeriesTemplate.columns.template;
	var hoverState = columnTemplate.states.create("hover");
	var parent=null;
	
	// darken
	hoverState.adapter.add("fill", function(fill, target){
		parent = target;
		if (fill instanceof am4core.Color){
			return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
		}
		return fill;
	});

	var bullet0 = level0SeriesTemplate.bullets.push(new am4charts.LabelBullet());
	bullet0.locationX = 0.5;
	bullet0.locationY = 0.5;
	bullet0.label.text = "{name}";
	bullet0.label.fill = '#000';
	bullet0.label.fontSize = 13;
	bullet0.fill = am4core.color();
	bullet0.cursorOverStyle = am4core.MouseCursorStyle.pointer;
	bullet0.label.interactionsEnabled = false;
	
	// Depth2  차트
	let level1SeriesTemplate = chartReg[chartId].seriesTemplates.create("1");
	let level1SeriesColumn = level1SeriesTemplate.columns.template;
	level1SeriesTemplate.calculatePercent = true;
	level1SeriesTemplate.strokeWidth = 5;
	level1SeriesColumn.column.cornerRadius(10,10,10,10);
	level1SeriesTemplate.columns.template.tooltipText = '{name} : {rate2}%';
	level1SeriesTemplate.columns.template.hoverOnFocus = true;
	
	var hoverState2 = level1SeriesColumn.states.create("hover");

	// darken
	hoverState2.adapter.add("fill", function (fill, target){
		if (fill instanceof am4core.Color){
			return am4core.color(am4core.colors.brighten(fill.rgb, -0.2));
		}
		return fill;
	});

	var bullet1 = level1SeriesTemplate.bullets.push(new am4charts.LabelBullet());
	bullet1.locationX = 0.5;
	bullet1.locationY = 0.5;
	bullet1.label.text = "{name}";
	bullet1.label.fontSize = 13;
	bullet1.label.fill = '#000';
	bullet1.cursorOverStyle = am4core.MouseCursorStyle.pointer;
	bullet1.label.interactionsEnabled = false;
	
	var processData = function(data){
		var treeData = [];
		let cidx = 0;
		for (var brand in data){
			var brandData = {
				name:brand,
				children:[],
				color:chartColors[cidx],
       		count: data[brand]['count'],
       		sqrt: data[brand]['sqrt'],
       		rate: data[brand]['rate'],
       		rate2: data[brand]['rate2']
			}
			
			for (var model in data[brand]){
				let source = data[brand][model];
				if(typeof source === 'string'){
					brandData.children.push({ 
						name : model,
						count: parseInt(source.split(',')[0]),
						sqrt : parseInt(source.split(',')[1]),
						rate2 : parseFloat(source.split(',')[2])
					});
				}
			}
			treeData.push(brandData);
			cidx++;
		}
	return treeData;
	}
	
	chartReg[chartId].data = processData(data);
	// 줌버튼 설정
	chartReg[chartId].zoomOutButton.disabled = true;
	chartReg[chartId].events.on("ready", function(ev){
		indicator.hide(0);
	});  
	
	chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId);
	});
	  
	
	return chartReg[chartId];
} 

function stackChart_1278(chartId, data, titleName, param){    
	 
	var maxValue = 0;
	var axsValue = 0;
	var stdValue = 0;
	
	  //데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
    	rmLoading(chartId); 
		noDataChartMsg(chartId);
        return;
    } 
	
	// 테이터 그룹별 구성 
	$.each(data, function (index, item)
	{ 
		stdValue++ 
	});	    
	
	
	var length = Math.ceil(maxValue).toString().length;
	
	for (var i = 1; i < length; i++) { 
	   	stdValue = stdValue;
	}
	
	var el = document.getElementById(chartId);
		if (el != null) {
			el.style.display = "block"; 
		}
			
	
	for(let i=0; i<data.length; i++){ 
		var tempMaxValue = parseFloat(data[i].value1)+parseFloat(data[i].value2);
		if(tempMaxValue > maxValue){
			maxValue = tempMaxValue;
		} 
	}
	
	var chart = am4core.create(chartId, am4charts.XYChart);
    
	chart.data = data; 
	
	var categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.dataFields.category = "category"; 
	categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.renderer.minGridDistance = 20;
	categoryAxis.dataItems.template.text = "{realName}";
	/*categoryAxis.adapter.add("tooltipText", function(tooltipText, target) {
	        return categoryAxis.tooltipDataItem.dataContext.realName;
	    }) // 이벤트추가*/
	categoryAxis.fontSize = 12;

	
	var valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
	valueAxis.min = 0;
	valueAxis.max = 100;
	//valueAxis.title.text = '숙박일수(일)'
	//valueAxis.max = 100;
	valueAxis.calculateTotals = true;
	//valueAxis.renderer.minWidth = 50;
 
		
	var series1 = chart.series.push(new am4charts.ColumnSeries());
	series1.columns.template.width = am4core.percent(50); 
	series1.columns.template.tooltipHTML ="무박 : {value1}%";
	series1.name = "무박";
	series1.dataFields.categoryX = "category";
	series1.dataFields.valueY = "value1";
	//series1.tooltipText ="{name} : {valueY}%"
	series1.dataItems.template.locations.categoryX = 0.5;
	series1.stacked = true;
	series1.tooltip.pointerOrientation = "vertical";
	series1.stroke = '#0086d2';
	series1.fill = '#0086d2';  	
	series1.tooltip.getFillFromObject = false;
    series1.tooltip.background.fill = '#0086d2';
      
		

	var series2 = chart.series.push(new am4charts.ColumnSeries());
	series2.columns.template.width = am4core.percent(50);
	series2.columns.template.tooltipHTML ="숙박 : {value2}%";
	series2.name = "숙박";
	series2.dataFields.categoryX = "category";
	series2.dataFields.valueY = "value2"; 
	series2.dataItems.template.locations.categoryX = 0.5;
	series2.stacked = true;
	series2.tooltip.pointerOrientation = "vertical";
	series2.stroke = '#e98745';
	series2.fill = '#e98745';   
	series2.tooltip.getFillFromObject = false;
    series2.tooltip.background.fill = '#e98745';
      
	
	// Legend
	chart.legend = new am4charts.Legend();	
	var markerTemplate = chart.legend.markers.template;// legend 사이즈
	markerTemplate.width = 10;
	markerTemplate.height = 10;
	chart.legend.fontSize = 12;
	// fileDownLoad(chart);

	  
    
	 var label = categoryAxis.renderer.labels.template;
	    label.wrap = true;
	    categoryAxis.events.on("sizechanged", function(ev){
	    	
	    	var axis = ev.target; 
	    	// 강제로 각도 처리
	    	axis.renderer.labels.template.rotation = -30;
			axis.renderer.labels.horizontalCenter = "right";
			axis.renderer.labels.verticalCenter = "middle";
	    });       
	chartReg[chartId] = chart;
	
	return chartReg[chartId];
}

function area_simple_group_Bar_chart_20611(chartId, data, titleName, titleName2)
{ 
	rmLoading(chartId);
	
    //데이터의 크기가 없으면 그리지 않는다
    if(isNull(data) || data.length == 0)
    {
    	rmLoading(chartId);
		if (typeof doneChkMap != 'undefined') {
			doneChkMap.set(chartId, true );
		}
		noDataChartMsg(chartId);
        return;
    }

    if (chartReg[chartId]) {
    	chartReg[chartId].data = data;
    }

    var el = document.getElementById(chartId);
	if (el != null) {
		el.style.display = "block";
		el.classList.add("loading");
	}
		
	maybeDisposeChart(chartId);
	chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	
	chartReg[chartId].events.on("appeared", function(ev){
		rmLoading(chartId); 
		chartReg[chartId].zoomOutButton.dispatchImmediately('hit');
	});
	
    chartReg[chartId].tooltip.label.wrap = false;
   
  //옵션
    var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.fontSize = 12;
    categoryAxis.dataFields.category = "category";
    categoryAxis.renderer.minGridDistance = 30;
    categoryAxis.dataItems.template.text = "{realName}";
    categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) //이벤트추가


    //Y축에 값을 넣는다
    var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
    valueAxis.cursorTooltipEnabled = false;
    valueAxis.tooltip.disabled = true;
    valueAxis.title.text = '순 방문자수(명)'
    valueAxis.fontSize = 12;
    valueAxis.numberFormatter = new am4core.NumberFormatter();
    
    var valueAxis2 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis()); 
    valueAxis2.cursorTooltipEnabled = false;
    valueAxis2.fontSize = 13;
    valueAxis2.title.text = '숙박자 비율(%)'
	valueAxis2.renderer.opposite = true;
	valueAxis2.renderer.grid.template.disabled = true;
    var barSet = new Set();

    // 테이터 그룹별 구성
    $.each(data, function (index, item)
    { 
        barSet.add(item.realName);
    });

	var columnSeries1 = chartReg[chartId].series.push(new am4charts.ColumnSeries());
    columnSeries1.columns.template.width = am4core.percent(50); //두께
    columnSeries1.dataFields.valueY = "value1";
    columnSeries1.dataFields.categoryX = "category";
    columnSeries1.yAxis  =  valueAxis;
    columnSeries1.fill   = '#ff8549';
    columnSeries1.stroke = '#ff8549';
    columnSeries1.name = '순 방문자수';
    columnSeries1.tooltipText = "{valueY.value}명";
    columnSeries1.columns.template.tooltipHTML = "{valueY.value}명";
    columnSeries1.columns.template.hoverOnFocus = true;
 
    // 세번째 컬럼을 넣는다
    var series3 = chartReg[chartId].series.push(new am4charts.LineSeries());
    series3.dataFields.valueY = "value2";
    series3.dataFields.categoryX = "category";
    series3.stroke = '#145d74';
    series3.fill = '#145d74';
    series3.name = '숙박자 비율';
    series3.strokeWidth = 2;
    series3.yAxis = valueAxis2; 
    series3.tooltipText = "{valueY}%";

    var bullet3 = series3.bullets.push(new am4charts.CircleBullet());
    bullet3.circle.radius = 3;
    bullet3.circle.strokeWidth = 2;
    bullet3.tooltipText = "{valueY}%";
    bullet3.hoverOnFocus = true;

    var clist = mergeRows(data, ['category']);
    chartReg[chartId].data = clist;
    
    var realNameSet = new Set();
    // 차트종류
    $.each(clist, function (index, item) 
    {
        realNameSet.add(item.realName);
    });
    
	chartReg[chartId].cursor = new am4charts.XYCursor();
	chartReg[chartId].cursor.xAxis = categoryAxis;
	chartReg[chartId].cursor.lineX.disabled = true;
    chartReg[chartId].cursor.lineY.disabled = true;
    chartReg[chartId].cursor.behavior = 'none';
    
    var datas = new Array(); //reference가 공유되기 때문에 복제를 해준다

    $.each(clist, function (index, item)
    {
        let ele = {};
        const yms = item.realName.split(' ');

        ele.category   = item.category;           //축
        if (yms.length >= 2) {
            ele.realName   = yms[1];
            ele.valueGroup   = yms[0];
        } else {
            ele.realName   = item.realName;
            ele.valueGroup   = item.realName;
        }
        ele.value1      = item.value1;             //값
        ele.value2      = item.value2;             //값
        ele.value3      = item.value3;             //값
        datas.push(ele);
    });
    chartReg[chartId].data = datas;

    var rangeTemplate = categoryAxis.axisRanges.template;

    let bfValueGroup = "";
    let sCategory = "";
    let eCategory = "";
    $.each(datas, function (index, e){
        if (bfValueGroup == "") {
            sCategory = e.category;
        } else if (bfValueGroup != e.valueGroup) {
            var range = categoryAxis.axisRanges.create();
            range.category = sCategory;
            range.endCategory = eCategory;
            range.label.text = bfValueGroup;
            range.label.dy = 15;
            range.label.truncate = true;
            range.label.tooltipText = bfValueGroup;

            sCategory = e.category;
        }
        eCategory = e.category;
    });

    if (bfValueGroup != "") {
        var range1 = categoryAxis.axisRanges.create();
        range1.category = sCategory;
        range1.endCategory = eCategory;
        range1.label.text = bfValueGroup;
        range1.label.dy = 15;
        range1.label.truncate = true;
        range1.label.tooltipText = bfValueGroup;
    }
    
    chartReg[chartId].legend = new am4charts.Legend();
    chartReg[chartId].legend.position = "bottom";
    chartReg[chartId].legend.marginTop = 20;
    chartReg[chartId].legend.fontSize = 14;
    //차트 공통
    
/*    chartReg[chartId].events.on("ready", function(ev){
    	if (chartId == "chart_12") {
    	   	// 페인팅이 끝나면 차트 블럭을 보여줌
        	var el = document.getElementById("chart-box-chart3");
    		if (el != null){
    			el.style.display = "block";
    		}
    	}
     }); 	*/
    
   categoryAxis.events.on("sizechanged", function(ev){ 
    	var axis = ev.target;
    	axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
    });    
	
    return chartReg[chartId];
}



// 숙박예약결제 > 업종별 평균 판매금액 비교
function lineSeriesPivot_OTA_sales_inAreaPage(chartId, data, title){
	 // data = mergeRows(data, ['lineGroup', 'category', 'valueGroup']); // 카테고리로
	 chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	 var cData = mergeLineGroupData(data);
	 chartReg[chartId].data = cData;
	 var valueSet = new Set();
	 // 테이터 그룹별 구성
	 $.each(data, function (index, item){
	     valueSet.add(item.valueGroup);
	 });
	 var cindex = 0
	
	 // 옵션
	 var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
	 categoryAxis.renderer.grid.template.location = 0;
	 categoryAxis.dataFields.category = "category";
	 categoryAxis.renderer.minGridDistance = 10;
	 categoryAxis.dataItems.template.text = "{realName}";
	 categoryAxis.fontSize = 11;
	 categoryAxis.tooltip.disabled = true;
	
	 var axsValue = 0;
	 var maxValue = 0;
	 // 테이터 그룹별 구성
	 $.each(data, function (index, item)   {
	 	if (item.value >= maxValue) maxValue = item.value;
	 });
	 maxValue += 10;
	
	 var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
	 if (!isNull(title)) {
	 	valueAxis.title.text     = title;
	     valueAxis.title.fontSize = 12;
	 }
	 valueAxis.title.fontSize = 12;
	 valueAxis.fontSize = 12;
	 valueAxis.tooltip.disabled = true;
	 valueAxis.min = 0;
	 valueAxis.max = maxValue;
		valueAxis.renderer.minWidth = 10;
	
	 chartReg[chartId].cursor = new am4charts.XYCursor();
	 chartReg[chartId].cursor.lineX.disabled = true;
	 chartReg[chartId].cursor.lineY.disabled = true;
	 chartReg[chartId].cursor.maxTooltipDistance = -1;
	 
	 var lineSet  = new Set();
	 var nameSet  = new Set();
	 var colorSet = new Set();
	 // 테이터 그룹별 구성
	 $.each(data, function (index, item){
	     lineSet.add(item.lineGroup);
	     nameSet.add(item.valueGroup);
	     colorSet.add(item.colorGroup);
	 });
	 var names = [...nameSet]; 
	 var colors = [...colorSet]; 
	 
	 lineSet.forEach(function (index, item){
	     var series = chartReg[chartId].series.push(new am4charts.LineSeries());
	     series.dataFields.categoryX = "category";
	     
	     series.dataFields.valueY = "value" + item;
	     series.dataFields.rate = "rate" + item;
	     
	     // series.yAxis = valueAxis;
	     series.name = names[index-1];
	     series.legendSettings.labelText = names[index-1];
	     series.stroke = colors[index-1];
	     series.fill = colors[index-1];
	     
	     series.tooltipHTML = ""+
		    	"<span>{category}</br></span>"+
		    	"<span>{sggNm} {name}</span>"+
		    	"<table style='text-align: center'>" +
		    	"<thead><tr>"+
		    		"<td>기간</td>" +
		    		"<td>판매금액(원) &nbsp</td>" +
		    		"<td>전년대비</td>" +
		    	"</tr></thead>" +
		    	"<tbody><tr>" +
		    		"<td>{category} &nbsp </td>" +
		    		"<td>{valueY.value} &nbsp </td>" +
		    		"<td>{rate}</td>" +
		    	"</tr></tbody>" +
		    	"</table>";
	     
	     series.strokeWidth = 2;
	     
	     var bullet = series.bullets.push(new am4charts.CircleBullet());
	     bullet.circle.radius = 3;
	     bullet.circle.strokeWidth = 2;
	     bullet.circle.fill = colors[index-1];
	     bullet.hoverOnFocus = true;
	 });
	
	 // 범위지정 옵션
	 var rangeTemplate = categoryAxis.axisRanges.template;
	
	// legend
	 chartReg[chartId].legend = new am4charts.Legend();
	 chartReg[chartId].legend.fontSize = 12;
	 chartReg[chartId].legend.Top    = -20;
	 chartReg[chartId].legend.marginTop    = 0;
	 chartReg[chartId].legend.paadingTop   = 0;
	 chartReg[chartId].legend.marginBottom = 0;
	 chartReg[chartId].legend.paadingBottom = 0;
	 
	 chartReg[chartId].legend.maxWidth  = 400;
	 
	 chartReg[chartId].legend.itemContainers.template.height = 18;
	 chartReg[chartId].legend.itemContainers.template.valign = "middle";
	 chartReg[chartId].legend.itemContainers.template.paaddingTop = 1;
	 chartReg[chartId].legend.itemContainers.template.paadingBottom = 1;
	 chartReg[chartId].legend.position = "bottom";
	 chartReg[chartId].legend.valign   = "none";
	 
	 var marketTemplate = chartReg[chartId].legend.markers.template;
	 marketTemplate.width  = 10; 
	 marketTemplate.height  = 10; 
	
	 function mergeLineGroupData(list){
	     // 선은 1개이기 때문에 나머지 데이터를 합침
	     var objtmp = {}; // 임시작업객체
	
	     // 구분값별로 처리 함
	     $.each(list, function (index, item){
	         if(isNull(objtmp[item.category])){
	             objtmp[item.category] = JSON.parse(JSON.stringify(item)); // 첫번째는 item을 넣는다 deepcopy
	         }
	         var row = objtmp[item.category]; // 종류를 가져온다.
	         row['value'+item.lineGroup] = nvl(row['value'+item.lineGroup]) * 1 + nvl(item.value) * 1;
	         
	         if(item.rate == '∞'){
	         	row['rate'+item.lineGroup] = '∞' 
	         } else if(item.rate == '-') {
	         	row['rate'+item.lineGroup] = '-'
	         } else {
	         	row['rate'+item.lineGroup]  = nvl(row['rate'+item.lineGroup]) * 1 + nvl(item.rate) * 1;
	         }
	     });
	
	     var data = new Array();
	
	     $.each(objtmp, function (index, item){
	         data.push(item);
	     });
	     
	     return data;
	 }
	 
	 // X축 라벨 겹치지 않게 처리
	 var label = valueAxis.renderer.labels.template;
	 label.wrap = true;
	 categoryAxis.events.on("sizechanged", function(ev){ 
	 	var axis = ev.target;
	 	// 사이즈봐서 각도 처리
	 	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
	 	if (cellWidth < axis.renderer.labels.template.maxWidth){
	 		axis.renderer.labels.template.rotation = -30;
	 		axis.renderer.labels.horizontalCenter = "right";
	 		axis.renderer.labels.verticalCenter = "middle";
	 	}
	 	else {
	 		axis.renderer.labels.template.rotation = 0;
	 		axis.renderer.labels.horizontalCenter = "middle";
	 		axis.renderer.labels.verticalCenter = "top";    		
	 	}
	 	// 강제로 각도 처리
	 	axis.renderer.labels.template.rotation = -30;
			axis.renderer.labels.horizontalCenter = "right";
			axis.renderer.labels.verticalCenter = "middle";
	 }); 
	
	 return chartReg[chartId];
}



// 숙박예약결제 > 업종별 평균 판매금액
function lineSeriesPivot_OTA_avg_sales_inAreaPage(chartId, data, title){
	chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	 data = mergeRows(data, ['lineGroup', 'category', 'valueGroup']); // 카테고리로
	 var cData = mergeLineGroupData(data);
	 
	 chartReg[chartId].data = cData;
	 var valueSet = new Set();
	 // 테이터 그룹별 구성
	 $.each(data, function (index, item){
	     valueSet.add(item.valueGroup);
	 });
	 var cindex = 0
	 
	 // 옵션
	 var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
	 categoryAxis.renderer.grid.template.location = 0;
	 categoryAxis.dataFields.category = "category";
	 categoryAxis.renderer.minGridDistance = 10;
	 categoryAxis.dataItems.template.text = "{realName}";
	 categoryAxis.fontSize = 11;
	 categoryAxis.tooltip.disabled = true;
	
	 var axsValue = 0;
	 var maxValue = 0;
	 // 테이터 그룹별 구성
	 $.each(data, function (index, item)   {
	 	if (item.value >= maxValue) maxValue = item.value;
	 });
	 maxValue += 10;
	
	 var valueAxis = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
	 if (!isNull(title)) {
	 	valueAxis.title.text     = title;
	     valueAxis.title.fontSize = 12;
	 }
	 valueAxis.title.fontSize = 12;
	 valueAxis.fontSize = 12;
	 valueAxis.tooltip.disabled = true;
	 valueAxis.min = 0;
	 valueAxis.max = maxValue;
		valueAxis.renderer.minWidth = 10;
	
	 chartReg[chartId].cursor = new am4charts.XYCursor();
	 chartReg[chartId].cursor.lineX.disabled = true;
	 chartReg[chartId].cursor.lineY.disabled = true;
	 chartReg[chartId].cursor.maxTooltipDistance = -1;
	 
	 var lineSet  = new Set();
	 var nameSet  = new Set();
	 var colorSet = new Set();
	 // 테이터 그룹별 구성
	 $.each(data, function (index, item){
	     lineSet.add(item.lineGroup);
	     nameSet.add(item.valueGroup);
	     colorSet.add(item.colorGroup);
	 });
	 var names = [...nameSet]; 
	 var colors = [...colorSet]; 
	 
	 var groupIdx = 0;
	 lineSet.forEach(function (index, item){
	     var series = chartReg[chartId].series.push(new am4charts.LineSeries());
	     series.dataFields.categoryX = "category";
	     
	     series.dataFields.valueY = "value" + item;
	     series.dataFields.rate = "rate" + item;
	     
	     series.name = index;
	     series.legendSettings.labelText = index;
	     series.stroke = colors[groupIdx];
	     series.fill = colors[groupIdx];
	     
	     series.tooltipHTML = ""+
		    	"<span>{category}</br></span>"+
		    	"<span>{sggNm} {typeNm} '" + item + "' 평균</span>"+
		    	"<table style='text-align:center'>" +
		    	"<thead><tr>"+
		    		"<td>기간</td>" +
		    		"<td>판매금액(원) &nbsp</td>" +
		    		"<td>전년대비</td>" +
		    	"</tr></thead>" +
		    	"<tbody><tr>" +
		    		"<td>{category} &nbsp </td>" +
		    		"<td>{valueY.value} &nbsp </td>" +
		    		"<td>{rate}</td>" +
		    	"</tr></tbody>" +
		    	"</table>";
	     
	     series.strokeWidth = 2;
	     
	     var bullet = series.bullets.push(new am4charts.CircleBullet());
	     bullet.circle.radius = 3;
	     bullet.circle.strokeWidth = 2;
	     bullet.circle.fill = colors[groupIdx];
	     bullet.hoverOnFocus = true;
	     
	     groupIdx++
	 });
	
	 // 범위지정 옵션
	 var rangeTemplate = categoryAxis.axisRanges.template;
	
	// legend
	 chartReg[chartId].legend = new am4charts.Legend();
	 chartReg[chartId].legend.fontSize = 12;
	 chartReg[chartId].legend.Top    = -20;
	 chartReg[chartId].legend.marginTop    = 0;
	 chartReg[chartId].legend.paadingTop   = 0;
	 chartReg[chartId].legend.marginBottom = 0;
	 chartReg[chartId].legend.paadingBottom = 0;
	 
	 chartReg[chartId].legend.maxWidth  = 400;
	 
	 chartReg[chartId].legend.itemContainers.template.height = 18;
	 chartReg[chartId].legend.itemContainers.template.valign = "middle";
	 chartReg[chartId].legend.itemContainers.template.paaddingTop = 1;
	 chartReg[chartId].legend.itemContainers.template.paadingBottom = 1;
	 chartReg[chartId].legend.position = "bottom";
	 chartReg[chartId].legend.valign   = "none";
	 
	 var marketTemplate = chartReg[chartId].legend.markers.template;
	 marketTemplate.width  = 10; 
	 marketTemplate.height  = 10; 
	
	 function mergeLineGroupData(list){
	     // 선은 1개이기 때문에 나머지 데이터를 합침
	     var objtmp = {}; // 임시작업객체
	
	     // 구분값별로 처리 함
	     $.each(list, function (index, item){
	         if(isNull(objtmp[item.category])){
	             objtmp[item.category] = JSON.parse(JSON.stringify(item)); // 첫번째는 item을 넣는다 deepcopy
	         }
	         
	         var row = objtmp[item.category]; // 종류를 가져온다.
	         row['value'+item.lineGroup] = nvl(row['value'+item.lineGroup]) * 1 + nvl(item.value) * 1;
	         
	         if(item.rate == '∞'){
	         	row['rate'+item.lineGroup] = '∞' 
	         } else if(item.rate == '-') {
	         	row['rate'+item.lineGroup] = '-'
	         } else {
	         	row['rate'+item.lineGroup]  = nvl(row['rate'+item.lineGroup]) * 1 + nvl(item.rate) * 1;
	         }
	     });
	
	     var data = new Array();
	
	     $.each(objtmp, function (index, item){
	         data.push(item);
	     });
	     
	     return data;
	 }
	 
	 // X축 라벨 겹치지 않게 처리
	 var label = valueAxis.renderer.labels.template;
	 label.wrap = true;
	 categoryAxis.events.on("sizechanged", function(ev){ 
	 	var axis = ev.target;
	 	// 사이즈봐서 각도 처리
	 	var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
	 	if (cellWidth < axis.renderer.labels.template.maxWidth){
	 		axis.renderer.labels.template.rotation = -30;
	 		axis.renderer.labels.horizontalCenter = "right";
	 		axis.renderer.labels.verticalCenter = "middle";
	 	}
	 	else {
	 		axis.renderer.labels.template.rotation = 0;
	 		axis.renderer.labels.horizontalCenter = "middle";
	 		axis.renderer.labels.verticalCenter = "top";    		
	 	}
	 	// 강제로 각도 처리
	 	axis.renderer.labels.template.rotation = -30;
			axis.renderer.labels.horizontalCenter = "right";
			axis.renderer.labels.verticalCenter = "middle";
	 }); 
	
	 return chartReg[chartId];
}

// 외래객 지역별 방한현황 > 관광소비 > 외국인 관광소비 추이
function lineSeriesArea_Foc_AI(chartId, data, names){

	rmLoading(chartId);
	
	// 데이터의 크기가 없으면 그리지 않는다
	if(isNull(data) || data.length == 0){
		noDataChartMsg(chartId);
		return;
	}
	// 공통역역
	
	chartReg[chartId] = am4core.create(chartId, am4charts.XYChart);
	chartReg[chartId].paddingBottom = 0;
	chartReg[chartId].tooltip.label.wrap = false;
	chartReg[chartId].numberFormatter.numberFormat = '#,###';
	
	var indicator;
	indicator = showIndicator(chartReg[chartId], indicator)
	
	// min max
	var maxValue = 0;
	var axsValue = 0;
	var stdValue = '1';
	
	var maxValue2 = 0;
	var axsValue2 = 0;
	var stdValue2 = '1';
	
	// 테이터 그룹별 구성
	$.each(data, function (index, item){
		// 외 나머지
		if (Math.abs(item.value1) >= maxValue) {
			maxValue = Math.abs(item.value1);
		}
		if (Math.abs(item.value2) >= maxValue) {
			maxValue2 = Math.abs(item.value2);
		}
	});
	
	var length = Math.ceil(maxValue).toString().length;
	var length2 = Math.ceil(maxValue2).toString().length;
	
	for (var i = 1; i < length; i++) {
		stdValue = stdValue +'0';
	}
	
	for (var i = 1; i < length2; i++) {
		stdValue2 = stdValue2 +'0';
	}
	
	var valueSet = new Set();
	
	// 테이터 그룹별 구성
	$.each(data, function (index, item){
		valueSet.add(item.valueGroup);
	});
	
	// 버튼컨테이너추가
	var valueBtnCont = addButtoncontainer(chartReg[chartId], "top");
	var buttons = new Array();
	
	// 옵션
	var categoryAxis = chartReg[chartId].xAxes.push(new am4charts.CategoryAxis());
	categoryAxis.renderer.grid.template.location = 0;
	categoryAxis.fontSize = 12;
	categoryAxis.dataFields.category = "category";
	categoryAxis.renderer.minGridDistance = 30;
	categoryAxis.dataItems.template.text = "{realName}";
	categoryAxis.adapter.add("tooltipText", function(tooltipText, target){ return categoryAxis.tooltipDataItem.dataContext.realName;}) // 이벤트추가
	
	// Y축에 값을 넣는다
	var valueAxis1 = chartReg[chartId].yAxes.push(new am4charts.ValueAxis());
	valueAxis1.tooltip.disabled = true;
	valueAxis1.min = 0;
	valueAxis1.title.text = "소비금액(백만원)"
	valueAxis1.numberFormatter = new am4core.NumberFormatter();
	
	
	var series1 = chartReg[chartId].series.push(new am4charts.LineSeries());
	series1.dataFields.valueY = "value1";
	series1.dataFields.categoryX = "category";
	series1.fill = '#145d74';
	series1.stroke = '#145d74';
	series1.name = names.shift();
	series1.tooltipHTML = "<span>{category}</span> </br>" +
	"<span>{sidoNm} {sggNm}: {value1}백만원</span></br>";
	series1.strokeWidth = 1;
	series1.yAxis = valueAxis1;
	
	var bullet1 = series1.bullets.push(new am4charts.CircleBullet());
	bullet1.circle.radius = 3;
	bullet1.circle.strokeWidth = 1;
	bullet1.hoverOnFocus = true;	

	// Add Cursor
	chartReg[chartId].cursor = new am4charts.XYCursor();
	chartReg[chartId].cursor.lineX.disabled = true;
	chartReg[chartId].cursor.lineY.disabled = true;
	// Add legend
	chartReg[chartId].legend = new am4charts.Legend();
	chartReg[chartId].legend.position = "bottom";
	chartReg[chartId].legend.marginTop = 0;
	chartReg[chartId].legend.marginBottom = 0;
	chartReg[chartId].legend.fontSize = 12;
	
	var chart_data = mergeRows(data, ['category']);
	
	if(typeof cbDataChanged != 'undefined' && cbDataChanged != null){
		cbDataChanged(chart_data);
	}
	
	var datas = new Array(); // reference가 공유되기 때문에 복제를 해준다
	
	$.each(chart_data, function (index, item){
		let ele = {};
		const yms = (item.realName).split(' ');
	
		ele.category = item.category; //축
		if (yms.length >= 2) {
			ele.realName = yms[1];
			ele.valueGroup = yms[0];
		} else {
			ele.realName = item.realName;
			ele.valueGroup = item.realName;
		}
		ele.value1 = item.value1; // 값
		ele.sggNm= item.sggNm;
		datas.push(ele);
	});
	
	chartReg[chartId].data = datas;
	
	// 범위지정 옵션
	var rangeTemplate = categoryAxis.axisRanges.template;
	
	let bfValueGroup = "";
	let sCategory = "";
	let eCategory = "";
	$.each(datas, function (index, e){
		if (bfValueGroup == "") {
			sCategory = e.category;
		} else if (bfValueGroup != e.valueGroup) {
			var range = categoryAxis.axisRanges.create();
			range.category = sCategory;
			range.endCategory = eCategory;
			range.label.text = bfValueGroup;
			range.label.dy = 15;
			range.label.truncate = true;
			range.label.tooltipText = bfValueGroup;
	
			sCategory = e.category;
		}
		eCategory = e.category;
	});
	
	if (bfValueGroup != "") {
		var range1 = categoryAxis.axisRanges.create();
		range1.category = sCategory;
		range1.endCategory = eCategory;
		range1.label.text = bfValueGroup;
		range1.label.dy = 15;
		range1.label.truncate = true;
		range1.label.tooltipText = bfValueGroup;
	}
	
	// X축 라벨 겹치지 않게 처리
	var label = valueAxis1.renderer.labels.template;
	label.wrap = true;
	
	categoryAxis.events.on("sizechanged", function(ev){
		var axis = ev.target;
		// 사이즈봐서 각도 처리
		var cellWidth = axis.pixelWidth / (axis.endIndex - axis.startIndex);
		
		if(cellWidth < axis.renderer.labels.template.maxWidth){
			axis.renderer.labels.template.rotation = -30;
			axis.renderer.labels.horizontalCenter = "right";
			axis.renderer.labels.verticalCenter = "middle";
		}
		else{
			axis.renderer.labels.template.rotation = 0;
			axis.renderer.labels.horizontalCenter = "middle";
			axis.renderer.labels.verticalCenter = "top";
		}
		// 강제로 각도 처리
		axis.renderer.labels.template.rotation = -30;
		axis.renderer.labels.horizontalCenter = "right";
		axis.renderer.labels.verticalCenter = "middle";
	});
	
	chartReg[chartId].events.on("ready", function(ev){
	
		indicator.hide(0);
		// 페인팅이 끝나면 차트 블럭을 보여줌
		var el = document.getElementById("chart-box-chart1");
		
		if (el != null) {
			el.style.display = "block";
		}
	});
	
	return chartReg[chartId];
}
