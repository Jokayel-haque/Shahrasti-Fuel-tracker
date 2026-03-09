var map = L.map('map').setView([23.215, 90.964], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {

attribution: '© OpenStreetMap'

}).addTo(map);

L.marker([23.215, 90.964]).addTo(map)
.bindPopup("Shahrasti Petrol Pump - 🟡 অল্প লাইন");

L.marker([23.205, 90.955]).addTo(map)
.bindPopup("Meher South Pump - 🔴 অনেক লাইন");

L.marker([23.220, 90.975]).addTo(map)
.bindPopup("Suchipara Pump - 🟢 লাইন নেই");

L.marker([23.163512622222182, 90.99627975028031]).addTo(map)
.bindPopup("Chitoshi Auto Gas- ⚫ সরবরাহ বন্ধ");

L.marker([23.166198587830333, 91.00322644397454]).addTo(map)
.bindPopup("Chitoshi Filling Station- 🟢 লাইন নেই");



function findLocation(){

navigator.geolocation.getCurrentPosition(function(position){

var lat = position.coords.latitude;
var lng = position.coords.longitude;

L.marker([lat,lng])
.addTo(map)
.bindPopup("📍 আপনি এখানে আছেন")
.openPopup();

map.setView([lat,lng],15);

});

}

function submitReport(){

var pump = document.getElementById("pump").value;
var status = document.getElementById("status").value;

alert("Report submitted for "+pump+" : "+status);

}