function addText() {
  var data1 = "<p>Keep Struggle</p>"; // Create Element with HTML
  var data2 = $("<p></p>").text("Stay Humble") // Create Element With JQuery
  
  var data3 = document.createElement("p"); // Create Element with DOM
  data3.innerHTML = "Keep Fighting";
  $("body").append(data1,data2,data3); // Append New Element
}