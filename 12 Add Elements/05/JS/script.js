function addText() {
  var data1 = "<b>Keep Struggle </b>"; // Create Element with HTML
  var data2 = $("<i></i>").text("Stay Humble ") // Create Element With JQuery
  
  var data3 = document.createElement("b"); // Create Element with DOM
  data3.innerHTML = "Keep Fighting";
  $("img").after(data1,data2,data3); // Append New Element
}