$(document).ready(function(){
  $("#button1").click(function() {
   $("p").prepend(" <b>Keep Fighting</b> ")
  });

  $("#button2").click(function() {
   $("ul").prepend(" <li>Data 0</li> ")
  });
});
