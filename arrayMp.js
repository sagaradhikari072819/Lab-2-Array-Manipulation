// Task 1: Array Manipulation Basics
// Create an empty array called shoppingList.
// Write a function called addItem that takes an item as a parameter and adds it to the shoppingList array.
// Write a function called removeLastItem that removes the last item from the shoppingList array.
// Write a function called displayList that logs all items in the shoppingList array to the console.

const shoppingList = []
function addItem(item){
    shoppingList.push(item)
}
addItem("milk")
addItem("eggs")
addItem("water")
addItem("juice")
console.log(shoppingList)

function removeLastItem(item){
    shoppingList.pop(item)
}
removeLastItem()
removeLastItem()
console.log(shoppingList);



// function displayList(shoppingList){
//     for (let i = 0; i < shoppingList; i++)
//         console.log(`${shoppingList[i]}`);
        
// }
function displayList(){
    shoppingList.forEach((item) => console.log(item));
    
}


// Task 2: Filter and Search an Array
// Modify the addItem function to only add the item if it is not already in the shoppingList array.
// Write a function called filterItems that takes a search term as a parameter and returns all items in the shoppingList that contain that search term (case-insensitive).

function filterItems (item){
    const foundItems = shoppingList.filter((item) => item.includes(filterItems))

    console.log(item);
    console.log(shoppingList);
    console.log(foundItems);
}

addItem("tomato")
addItem("onionPower")
addItem("cabbage")
addItem("garlic")
addItem("onion")

filterItems("onion")

// ______________________________________________________


// Task 3: Render the List in the Browser
// Create an HTML page with an input field, an “Add Item” button, and an unordered list to display the items.
// Write a JavaScript function that adds items to the array and updates the displayed list dynamically when the button is clicked.
// Write another function that removes the last item and updates the displayed list when a “Remove Last Item” button is clicked.
const addButton = document.getElementById("add-btn")
const itemInput = document.getElementById("item-input")
function addAndDisplayItems() {
    shoppingList.push(itemInput.value)
    console.log(shoppingList);
    
}
addButton.addEventListener('click', addAndDisplayItems);
