	/* menu control */
		$(".right_menu a").click(function(event){
			event.preventDefault();
			$( ".right_menu a" ).removeClass( "on");
			$(this).addClass("on");
		});
		$(".close_pop").click(function(){
			$( ".pop_cont" ).fadeOut( "slow", function() {

			});
		});
		
		$(".rightm_01").click(function(){
			$(".left_menu").removeClass("on");
			$(".left_menu01").addClass("on");
		});
		
		$(".rightm_02").click(function(){
			$(".left_menu").removeClass("on");
			$(".left_menu02").addClass("on");
		});		
		$(".rightm_03").click(function(){
			$(".left_menu").removeClass("on");
			$(".left_menu03").addClass("on");
		});
		
		$(".rightm_04").click(function(){
			$(".left_menu").removeClass("on");
			$(".left_menu04").addClass("on");
		});
		
		$(".rightm_05").click(function(){
			$(".left_menu").removeClass("on");
			$(".left_menu05").addClass("on");
		});
		
		$(".rightm_06").click(function(){
			$(".left_menu").removeClass("on");
			$(".left_menu06").addClass("on");
		});
		
		$(".rightm_07").click(function(){
			$(".left_menu").removeClass("on");
			$(".left_menu07").addClass("on");
		});


/* ksp title */
    $(function() {
		$(".pop_btn").click(function() {
			$(".pop").fadeIn();
		});
	
    });
	
	/* down scroll btn */
    $(function () {
                 
        $(window).scroll(function () {
            if ($(this).scrollTop() < 60) { // 스크롤 내릴 표시
                $('.scroll_down').fadeIn();
            } else {
                $('.scroll_down').fadeOut();
            }
        });


//        $(".scroll_down").click(function(){
//        	$('html, body').scrollTop( $(document).height() );
//        });
//        
        
        $('.scroll_down').click(function () {
            $('body,html').animate({
                scrollTop: $(document).height()
            }, 500);  // 탑 이동 스크롤 속도
            return false;
        });
    });








$(function() {
    
    
    
 	
	$(".view_menu").click(function() {
		$(".hmenu_wrap").animate({
			opacity : 1,
			right : 0,
		}, 500, "swing");
		return false;
	});

	$(".close_menu").click(function() {
		$(".hmenu_wrap").animate({
			opacity : 0,
			right : "-640px",
		}, 500, "swing");
		return false;
	});
 
	//for (var i = 0; i < pages.length; i++) {
	//	$(".swiper-wrapper").append("<div id='page_" + i + "' class='swiper-slide'>dumy</div>");
	//	$("#page_" + i).load(pages[i]);
	//}
	
//	
	$('body').on('click', function(){
		$("#nav").animate({ 
			top : "0px",
		}, 200, "swing"); 
	})  
 
	
}); 
/*var didScroll;
var lastScrollTop = 0;
var delta = 5;
var navbarHeight = $('#nav').outerHeight();

$(window).scroll(function(event) {
	didScroll = true;
});

setInterval(function() {
	if (didScroll) {
		hasScrolled();
		didScroll = false;
	}

}, 250);

function hasScrolled() {
	var st = $(this).scrollTop();
	if (Math.abs(lastScrollTop - st) <= delta)
		return;

	if (st > lastScrollTop && st > navbarHeight) {
		//$('#nav').removeClass('nav-down').addClass('nav-up');
		$("#nav").animate({ 
			top : "-60px",
		}, 200, "swing"); 
	} else {
		if (st + $(window).height() < $(document).height()) {
			$("#nav").animate({ 
				top : "0px",
			}, 200, "swing"); 
		}
	}
	lastScrollTop = st;
} */

var SS_Flag = false;
window.onload = function(){
	$(".hmenu_wrap dd").click(function(){
		//alert("dfdf");
		SS_Flag=true; 
		
	});	
	
	if(SS_Flag){
		//alert("true");
	}
	else{
		//alert("false");
	}
	
}
function goMenu(menu, page) {
	
	$(".hmenu_wrap").css({
		opacity : 0,
		right : "-640px"
	});
	
	var url = "../" + menu +"/index.html";
	
	if(page ){
		url += '?goPage='+page;
	}
	location.href = url;
}

function Request(valuename) 
{
    var rtnval = "";
    var nowAddress = unescape(location.href);
    var parameters = (nowAddress.slice(nowAddress.indexOf("?")+1,nowAddress.length)).split("&");
   
    for(var i = 0 ; i < parameters.length ; i++){
        var varName = parameters[i].split("=")[0];
        if(varName.toUpperCase() == valuename.toUpperCase())
        {
            rtnval = parameters[i].split("=")[1];
            break;
        }
    }
    return rtnval;
} 

var audio = document.getElementById("sound"); 

/*function starting(){
	var check = confirm("Do you hear the sound?");
	
	if(check){
		audio.play();
		audio.setAttribute("autoplay","autoplay");
		audio.muted = false;
//		var page_num = Request(goPage);
//		alert(page_num);
	}
	else{
		audio.muted = true;
	}		
}
window.addEventListener('load',function(){
	starting();
},false);

*/


 
  

