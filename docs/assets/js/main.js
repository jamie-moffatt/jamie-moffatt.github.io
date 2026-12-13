var acc = document.getElementsByClassName("title");
var i;

console.log(acc)

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    console.log("clicked");
    /* Toggle between adding and removing the "active" class,
    to highlight the button that controls the panel */
    this.classList.toggle("active");

    /* Toggle between hiding and showing the active panel */
    var panel = this.nextElementSibling;
    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
} 