function addEvent() {

  var title = document.getElementById("title").value;
  var date = document.getElementById("date").value;
  var category = document.getElementById("category").value;

  if (title == "" || date == "") {
    alert("Fill all fields");
    return;
  }

  var list = document.getElementById("eventList");

  var event = document.createElement("div");

  event.innerHTML =
    "<h3>" + title + "</h3>" +
    "<p>Date: " + date + "</p>" +
    "<p>Category: " + category + "</p>" +
    "<button onclick='this.parentElement.remove()'>Delete</button>";

  list.appendChild(event);

  // clear input
  document.getElementById("title").value = "";
  document.getElementById("date").value = "";
}