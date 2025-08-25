// USE ELEMENT SELECTOR (getElementById or querySelector) TO GET ALL ELEMENTS THAT WE ARE GOING TO WORK WITH
const button = document.getElementById("button");
const backgroundColorPicker = document.getElementById("background-color-picker");
const textInput = document.getElementById("text-input");
const textColorPicker =document.getElementById("text-color-picker");
const textSizePicker =document.getElementById("text-size-picker");
const widthSlider =document.getElementById("width-slider");
const heightSlider =document.getElementById("height-slider");
const borderRadiusSlider =document.getElementById("border-radius-slider");
const borderWidthSlider =document.getElementById("border-width-slider");
const borderColorPicker =document.getElementById("border-color-picker");
const shadowSlider =document.getElementById("shadow-slider");
const shadowColorPicker =document.getElementById("shadow-color-picker");

// ATTACH EVENT LISTENER TO THE ELEMENTS THAT WE ARE GOING TO WORK WITH
backgroundColorPicker.addEventListener("input",(e) => {
    button.style.backgroundColor = backgroundColorPicker.value;
})
textInput.addEventListener("input",()=>{
    button.textContent = textInput.value;
})
textColorPicker.addEventListener("input", ()=>{
    button.style.color = textColorPicker.value;
})
textSizePicker.addEventListener("input", ()=>{
    button.style.fontSize = textSizePicker.value + "px";
})
widthSlider.addEventListener("input", ()=>{
    button.style.width =widthSlider.value + "px";
})
heightSlider.addEventListener("input", ()=>{
    button.style.height =heightSlider.value + "px";
})
borderRadiusSlider.addEventListener("input", ()=>{
    button.style.borderRadius= borderRadiusSlider.value + "px";
})
borderWidthSlider.addEventListener("input", ()=>{
    button.style.borderWidth= borderWidthSlider.value +"px";
})
borderColorPicker.addEventListener("input", ()=>{
    button.style.borderColor = borderColorPicker.value;
})
shadowSlider.addEventListener("input", () => {
  button.style.boxShadow = `0 0 ${shadowSlider.value}px ${shadowColorPicker.value}`;  
});
shadowColorPicker.addEventListener("input", () => {
  button.style.boxShadow = `0 0 ${shadowSlider.value}px ${shadowColorPicker.value}`;
});
button,addEventListener("Click", showAlert)

function showAlert() {
    // ! TO PRINT IN ALERT BOX WHEN BUTTON IS CLICKED
    // Text: 
    // Color: 
    // Width: 
    // Height: 
    // Border Radius: 
    // Border Width: 
    // Border Color: 
    // Shadow: 
    alert(`
        Text : ${button.textContent};
        Color : ${button.style.color};
        Width : ${button.style.witdh};
        Height : ${button.styke.height};
        Border Radius: ${button.style.borderRadius};
        Border width : ${button.style.borderWidth};
        Border Color : ${button.style.color};
        shadow  : $ 
        `)
}
