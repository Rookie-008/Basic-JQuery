$(document).ready(function(){
  $("button").click(function(){
    var data = "";
    data += "Document Width/Height  : " + $(document).width();
    data += "x" + $(document).height() + "\n";
    data += "Window Width/Height : " + $(window).width();
    data += "x" + $(window).height();
    alert(data);
  });
});