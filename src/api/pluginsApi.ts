export async function fetchUserPlugins() {
  return [
    {
      name: "WeatherPlugin",
      path: "../plugins/weather/index",
    },
    {
      name: "CalculatorPlugin",
      path: "../plugins/calculator/index",
    },
  ];
}
