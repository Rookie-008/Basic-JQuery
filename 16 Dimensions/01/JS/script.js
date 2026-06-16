$(document).ready(function(){
  $("button").click(function(){
    var data = "";
    data += "Width  : " + $("#div1").width() + "</br>";
    data += "Height : " + $("#div1").height();
    $("#div1").html(data);
  });
});