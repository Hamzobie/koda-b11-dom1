const conversion = $("#conversion")
const result = $("#result")
const data = []

conversion.on("submit", function(event){
    event.preventDefault();
    const dat = new FormData(event.target)
    const entry = Object.fromEntries(dat.entries())
    const datint = parseInt(entry.celcius)
    if(isNaN(datint)){
        window.alert("Mohon masukan angka")
    }else{
        data.push(datint)
        $("#result>div").remove()
        data.forEach((val)=>{
            const kelvinOut = val + 273
            const rheamurOut = 4/5 * val
            const fahrenheitOut = (val*9/5)+32
            const div = $("<div>")
            $("<h3>").text("Hasil Konversi").appendTo(div)
            $("<p>").text("Suhu Celcius : "+val).appendTo(div)
            $("<p>").text("Suhu Kelvin : "+kelvinOut).appendTo(div)
            $("<p>").text("Suhu Rheamur : "+rheamurOut).appendTo(div)
            $("<p>").text("Suhu Fahrenheit : "+fahrenheitOut).appendTo(div)
            div.prependTo(result)
        })
    }
})





// const conversion = document.getElementById("conversion")
// const result = document.getElementById("result")
// const data = []

// conversion.addEventListener("submit", function(event){
//     const celcius = document.createElement("p")
//     const kelvin = document.createElement("p")
//     const rheamur = document.createElement("p")
//     const fahrenheit = document.createElement("p")
//     const divResult = document.createElement("div")
//     const h3 = document.createElement("h3")
//     h3.textContent = "\nHasil Konversi"
//     const dat = new FormData(event.target)
//     const entry = Object.fromEntries(dat.entries())
//     event.preventDefault()
//     const celciusInput = parseInt(entry.celcius)
//     if(Number.isNaN(celciusInput)){
//         window.alert("Mohon masukan angka")
//         event.target.celcius.value = ""
//     }else{
//         data.push(celciusInput)
//         data.forEach((val)=>{
//             const kelvinOut = val + 273
//             const rheamurOut = 4/5 * val
//             const fahrenheitOut = (val*9/5)+32
//             celcius.textContent = "Suhu CSelcius : "+ val
//             kelvin.textContent = "Suhu Kelvin : "+kelvinOut
//             rheamur.textContent = "Suhu Rheamur : "+rheamurOut
//             fahrenheit.textContent = "Suhu Fahrenheit : "+fahrenheitOut
//             divResult.append(h3, celcius, kelvin, rheamur, fahrenheit)
//             result.prepend(divResult)
//         })
//         event.target.celcius.value = ""
//     }
// })