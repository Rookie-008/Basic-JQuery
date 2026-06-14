$(document).ready(function(){
  $("button1").click(function() {
    alert("Text: " + $("#paragraph").text());
  });

   $("button2").click(function() {
    alert("HTML: " + $("#paragraph").html());
  });
});
