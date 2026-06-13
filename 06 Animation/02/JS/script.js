$(document).ready(function(){
  $("button").click(function(){
    $("div").animate({
      left: '300px',
      opacity: '50%',
      height: '500px',
      width: '500px'
    });
  });
});
