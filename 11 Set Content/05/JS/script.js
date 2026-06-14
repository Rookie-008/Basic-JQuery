$(document).ready(function(){
  $("button").click(function() {
   $("#fruit").attr("href", function(i, orginalValue){
    return orginalValue + "/data/";
   });
  });
});
