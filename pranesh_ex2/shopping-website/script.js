function allowDrop(ev) {
    ev.preventDefault();
  }
  
  function drag(ev) {
    ev.dataTransfer.setData("text", ev.target.id);
  }
  
  function drop(ev) {
    ev.preventDefault();
    const data = ev.dataTransfer.getData("text");
    const item = document.getElementById(data);
    ev.target.appendChild(item.cloneNode(true));
  }
  
  // Geolocation
  function getLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(showPos);
    } else {
      document.getElementById("location").innerText = "Geolocation not supported.";
    }
  }
  
  function showPos(position) {
    document.getElementById("location").innerText =
      "Latitude: " + position.coords.latitude + 
      ", Longitude: " + position.coords.longitude;
  }
  