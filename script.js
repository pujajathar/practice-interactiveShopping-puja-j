

const newItem = document.getElementById("newItem");
const addItem = document.getElementById("addItem");
const shoppingList = document.getElementById("shoppingList");

addItem.addEventListener("click", () => {
  const itemText = newItem.value; 
  if(itemText === "") {
   console.log("Please enter valid item.."); 
    return;
  }

  const li = document.createElement("li");
 const itemTextNode = document.createTextNode(itemText);
 li.appendChild(itemTextNode);




 //create remove button

 const removeButton = document.createElement("button");
 removeButton.textContent = "Remove";
 removeButton.addEventListener("click", () => li.remove());
 li.appendChild(removeButton);

 //Edit button

 const editButton = document.createElement("button");
 editButton.textContent = "Edit";
 editButton.addEventListener("click", () => {
  const newText = prompt("Edit item:", itemTextNode.nodeValue);
  if(newText && newText !== "") {
  itemTextNode.nodeValue = newText;
  }

 });
 li.appendChild(editButton);
shoppingList.appendChild(li);


  });