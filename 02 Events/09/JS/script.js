$(document).ready(function() {
	$("p").on({
		mouseenter: function() {
			$(this).css("background-color", "lightgreen");
		},
		mouseleave: function() {
			$(this).css("background-color", "lightblue");
		},
		click: function() {
			$(this).css("background-color", "orange");
		}
	});
});
