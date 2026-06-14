$(document).ready(function(){
  $("#button1").click(function() {
    $("#paragraph1").text(function(i, originalText) {
      return "First text: " + originalText + " Second text: Keep Struggle (index: " + i + ")";
    });
  });

  $("#button2").click(function() {
    $("#paragraph2").text(function(i, originalText) {
      return "First text: " + originalText + " Second text: Keep <b>Struggle</b> (index: " + i + ")";
    });
  });
});
