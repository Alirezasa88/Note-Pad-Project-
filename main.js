let input = document.getElementById("text");
let List = document.getElementById("list");
let saveBtn = document.getElementById("save");
let clearBtn = document.getElementById("clear");

let savelist = JSON.parse(localStorage.getItem("list")) || [];
savelist.forEach((Text) => {
  let li = document.createElement("LI");
  li.textContent = Text;
  List.appendChild(li);
});

saveBtn.addEventListener("click", function () {
  if (input.value.length > 0) {
    savelist.push(input.value);
    let li = document.createElement("LI");
    li.textContent = input.value;
    List.appendChild(li);

    localStorage.setItem("list", JSON.stringify(savelist));
    input.value = "";
  }
  else{
    alert("هیچی ننوشتی")
}
});

clearBtn.addEventListener("click", function () {
  List.innerHTML = "";
  savelist = [];
  localStorage.removeItem("list");
});
