$(document).ready(function(){
  $("button").click(function(){
    $("div").animate({
      var div = $("div");
      div.animate({height:'500px', opacity: '50%'}, "slow");
      div.animate({width:'500px', opacity: '75%'}, "slow");
      div.animate({height:'200px', opacity: '50%'}, "slow");
      div.animate({width:'200px', opacity: '75%'}, "slow");
    });
  });
});
