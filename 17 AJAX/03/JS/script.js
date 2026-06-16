$(document).ready(function(){
  $("button").click(function(){
    $("div1").load("DATA/data.txt", function(responseData, statusData, xhr) {
      if(statusData == "success")
        alert("Load Data Successfully!");
      if(statusData == "error")
        alert("Error : " + xhr.status + ": " + xhr.statusData);
    });
  });
});