$(document).ready(function(){
  $("button").click(function(){
    $("div").animate({
      left: '200px',
      height: '+=300px',
      width: '+=300px'
    });
  });
});
