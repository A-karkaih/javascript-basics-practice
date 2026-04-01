const apiUrl =
  "https://api.open-meteo.com/v1/forecast?latitude=40.7128&longitude=-47.0060&current_weather=true";
let isLaoding = true;
fetch(apiUrl)
  .then((response) => {
    if (!response.ok) {
      throw new Error("Network response was not ok" + response.status);
    }
    return response.json();
  })
  .then((data) => {
    console.log("temperature", data.current_weather.temperature);
  })
  .catch((error) => {
    console.error("There has been a problem with your fetch operation:", error);
  })
  .finally(() => {
    console.log("Fetch operation completed");
    isLaoding = false;
  });
