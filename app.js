let qrInput = document.querySelector("#qrInput");
let qrBtn = document.querySelector("#qrBtn");
let qrImg = document.querySelector("#qrImg");
let qrBox = document.querySelector("#qrBox");


qrBtn.addEventListener("click", ()=>{
    const inputValue = qrInput.value;
    console.log(inputValue)

    if (inputValue === '') {
        alert('please enter valid url')
    } 
    // // Remove animation before regenerating
    // qrImg.classList.remove("show");

         qrImg.classList.remove("show");
         qrBox.classList.remove("show");
        
        qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${inputValue} `;
        // imgBox.classList.add("show-img");
        qrImg.onload = () => {
        qrBox.classList.add("show"); // container smoothly expands
        qrImg.classList.add("show");  // QR fade + scale
    };
})