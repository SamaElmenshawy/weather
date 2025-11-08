
var daynum=document.getElementById('daynum')
var weatherData=[]
var countryInput=document.getElementById('countryInput')

// function test() {
//     let countryvall=countryInput.value
  
//     return countryvall
    
    
// }
    
async function search() {
let countryvall=countryInput.value
    var response= await fetch(`https://api.weatherapi.com/v1/forecast.json?key=ccdeade0a30748758fa154113250611&q=${countryvall}&days=3`)
    var response= await response.json()
    console.log(response);
    // weatherData.push(response);
    // console.log(weatherData);
    getdate()
    getweatherdata(response.location,response.current,response.forecast)
    console.log(response.location);
    console.log(response.forecast.forecastday[1].day.condition.text);  
}
async function onnloud(country) {
    var response= await fetch(`https://api.weatherapi.com/v1/forecast.json?key=ccdeade0a30748758fa154113250611&q=${country}&days=3`)
    var response= await response.json()
    console.log(response);
    // weatherData.push(response);
    // console.log(weatherData);
    getdate()
    getweatherdata(response.location,response.current,response.forecast)

}
// onnloud('cairo')

function getdate()
{
    var day =new Date().toLocaleDateString('en-US', { weekday: 'long'})
    var daynum =new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long'})
    document.getElementById('day').innerHTML=day
    document.getElementById('daynum').innerHTML=daynum
   var tomorrow=  new Date(Date.now() + 86400000).toLocaleDateString('en-US', { weekday: 'long' });
   document.getElementById('tomorrow').innerHTML=tomorrow
   var aftertomorrow=new Date(Date.now() + 86400000*2).toLocaleDateString('en-US', { weekday: 'long' });
   document.getElementById('after-tomorrow').innerHTML=aftertomorrow
}

function getweatherdata(l,t,f){
document.getElementById('box1').innerHTML=`<h2>${l.name}</h2>
                        <h1>${t.temp_c}°c</h1>
                        <img src="https:${t.condition.icon}" class="img-fluid w-25">
                        <span>${t.condition.text}</span>
                        <div class=" d-flex icon">
                            <div>
                                <img src="./imagess/icon-umberella.png" alt="umberella">20%
                            </div>
                            <div class="px-4">
                                <img src="./imagess/icon-wind.png" alt="">18Km/h
                            </div>
                            <div>
                                <img src="./imagess/icon-compass.png" alt="">East
                            </div>

                        </div>`    

                        
document.getElementById('box2').innerHTML=`<img src="http:${f.forecastday[1].day.condition.icon}" class="img-fluid ">
                        <h2>${f.forecastday[1].day.maxtemp_c}°c</h2>
                        <h6>${f.forecastday[1].day.mintemp_c}°</h6>
                        <span class="p-2">${f.forecastday[1].day.condition.text}</span>`

document.getElementById('box3').innerHTML=`<img src="http:${f.forecastday[2].day.condition.icon}" class="img-fluid ">
                        <h2>${f.forecastday[2].day.maxtemp_c}°c</h2>
                        <h6>${f.forecastday[2].day.mintemp_c}°</h6>
                        <span class="p-2">${f.forecastday[2].day.condition.text}</span>`


}

