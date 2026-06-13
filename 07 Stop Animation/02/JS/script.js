$(document).ready(function(){
  $("#start").click(function(){
    $("div").animate({left: '300px'}, 2000);
    $("div").animate({fontSize: '5em'}, 2000);
    });

  $("#stop").click(function(){
    $("div").stop();
  });

  $("#stopAll").click(function(){
    $("div").stop(true);
    });

  $("#finish").click(function(){
    $("div").stop(true,true);
  });

});
