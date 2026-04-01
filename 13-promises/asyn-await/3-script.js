const apiUrl =
  "https://api.open-meteo.com/v1/forecast?latitude=40.7128&longitude=-47.0060&current_weather=true";
async function myFunction() {
  try {
    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error("Network response was not ok" + response.status);
    }
    const data = await response.json();
    console.log("Temperature:", data.current_weather.temperature);
  } catch (err) {
    console.log(err);
  } finally {
    console.log("This will run regardless of the outcome");
  }
}
myFunction();
