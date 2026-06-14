$(document).ready(function(){
  $("button").click(function() {
    $("#paragraph").css("color","lightblue")
    .slideUp(2000)
    .slideDown(2000);
  });
});
