$(document).ready(function(){
  $("button").click(function(){
    $("div").animate({
      var div = $("div");
      div.animate({left:'200px'}, "slow");
      div.animate({fontSize:'5em'}, "slow");
    });
  });
});
