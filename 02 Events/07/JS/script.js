$(document).ready(function() {
	$("input").focus(function() {
		$(this).css("background-color","grey");
	});
	
	$("input").blur(function(){
		$(this).css("background-color","white");
	});
});
