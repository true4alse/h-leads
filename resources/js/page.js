var refferer = parent.document.referrer;
var currentUrl = document.location.href;  
if(refferer.indexOf("menu_02") != -1 && currentUrl.indexOf("menu_02") == -1 && backKcp){  
	$(".back_ksp").addClass("on");
	backKcp = false;
}  