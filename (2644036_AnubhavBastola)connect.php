<?php
header('Content-Type: application/json');

$conn = mysqli_connect('localhost', 'root', '');
if (!$conn) {
    echo json_encode(["status" => "error", "message" => "Connection Failed"]);
    exit;
}
$createDb = "CREATE DATABASE IF NOT EXISTS weather_details";
if (!mysqli_query($conn,  $createDb)) {
    echo json_encode(["status" => "error", "message" => "Database Creation failed"]);
    exit;
}
if (!mysqli_select_db($conn, 'weather_details')) {
    echo json_encode(["status" => "error", "message" => "Database connection failed"]);
    exit;
}

$createTable = "CREATE TABLE IF NOT EXISTS weather_data (
    Id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    city VARCHAR(50) NOT NULL,
    DATE_ VARCHAR(50) NOT NULL,
    Day_Today VARCHAR(50) NOT NULL,
    main_weather VARCHAR(50) NOT NULL,
    temperature FLOAT NOT NULL,
    humidity FLOAT NOT NULL,
    pressure FLOAT NOT NULL,
    wind_degree FLOAT NOT NULL,
    wind_speed FLOAT NOT NULL,
    img VARCHAR(100) NOT NULL,
    UNIQUE KEY unique_city_date (DATE_)
)";

if (!mysqli_query($conn, $createTable)) {
    echo json_encode(["status" => "error", "message" => "Error creating table"]);
    exit;
}

$city = isset($_GET['city']) ? strtolower(trim($_GET['city'])) : 'amsterdam';

if (empty($city)) {
    echo json_encode(["status" => "error", "message" => "Cityname missing"]);
    exit;
}

$apiKey = "1f412f5a9165f24c9d27eab6e2a872c4";
$url = "https://api.openweathermap.org/data/2.5/weather?q=$city&units=metric&appid=$apiKey";
$response = file_get_contents($url);
$data = json_decode($response, true);

if (!$data || $data['cod'] != 200) {
    echo json_encode(["status" => "error", "message" => "Failed to fetch weather data"]);
    exit;
}

$mainWeather = $data['weather'][0]['main'];
$temperature = $data['main']['temp'];
$humidity    = $data['main']['humidity'];
$pressure    = $data['main']['pressure'];
$windSpeed   = $data['wind']['speed'];
$windDegree  = $data['wind']['deg'];
$icon        = $data['weather'][0]['icon'];
$img         = "https://openweathermap.org/img/wn/$icon@2x.png";
$nowDate     = date('Y-m-d');
$day         = date('l');


$insert = "INSERT IGNORE INTO weather_data 
    (city, DATE_, Day_Today, main_weather, temperature, humidity, pressure, wind_degree, wind_speed, img) 
    VALUES ('$city', '$nowDate', '$day', '$mainWeather', $temperature, $humidity, $pressure, $windDegree, $windSpeed, '$img')";

if (!mysqli_query($conn, $insert)) {
    echo json_encode(["status" => "error", "message" => "Error inserting data"]);
    exit;
}

$selectQuery = "SELECT * FROM weather_data";
$result = mysqli_query($conn, $selectQuery);
$rows = [];
while ($row = mysqli_fetch_assoc($result)){
    $rows[]= $row;
}
echo json_encode(["status" => "success", "response" => $rows]);
mysqli_close($conn);
exit;
?>