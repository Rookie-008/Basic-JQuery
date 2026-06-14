$(document).ready(function() {
  $("#button1").click(function() {
    $("img").before("<b>Keep Struggle</b>");
  });

  $("#button2").click(function() {
    $("img").after("<i>Keep Fighting</i>");
  });
});