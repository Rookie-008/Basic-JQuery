$(document).ready(function(){
  $("button").click(function(){
    var data = "";
    data += "Width  : " + $("#div1").width() + "</br>";
    data += "Height : " + $("#div1").height() + "</br>";
    data += "Outer Width : " + $("#div1").outerWidth(true) + "</br>";
    data += "Outer Height : " + $("#div1").outerHeight(true);
    $("#div1").html(data);
  });
});