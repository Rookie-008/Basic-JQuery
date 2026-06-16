$(document).ready(function(){
  $("button").click(function(){
    var data = "";
    data += "Width  : " + $("#div1").width() + "</br>";
    data += "Height : " + $("#div1").height() + "</br>";
    data += "Inner Width : " + $("#div1").innerWidth() + "</br>";
    data += "Inner Height : " + $("#div1").innerHeight();
    $("#div1").html(data);
  });
});