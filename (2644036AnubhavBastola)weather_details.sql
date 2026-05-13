-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: May 08, 2026 at 12:06 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `weather_details`
--

-- --------------------------------------------------------

--
-- Table structure for table `weather_data`
--

CREATE TABLE `weather_data` (
  `Id` int(11) NOT NULL,
  `city` varchar(50) NOT NULL,
  `DATE_` varchar(50) NOT NULL,
  `Day_Today` varchar(50) NOT NULL,
  `main_weather` varchar(50) NOT NULL,
  `temperature` float NOT NULL,
  `humidity` float NOT NULL,
  `pressure` float NOT NULL,
  `wind_degree` float NOT NULL,
  `wind_speed` float NOT NULL,
  `img` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `weather_data`
--

INSERT INTO `weather_data` (`Id`, `city`, `DATE_`, `Day_Today`, `main_weather`, `temperature`, `humidity`, `pressure`, `wind_degree`, `wind_speed`, `img`) VALUES
(1, 'amsterdam', '2026-05-07', 'Thursday', 'Clear', 5.99, 84, 1015, 350, 2.24, 'https://openweathermap.org/img/wn/01d@2x.png'),
(87, 'Amsterdam', '2026-05-01', 'Friday', 'Cloudy', 23.5, 83, 1087, 15, 3.45, 'https://openweathermap.org/img/wn/04d@2x.png'),
(88, 'Amsterdam', '2026-05-02', 'Saturday', 'Cloudy', 23.5, 83, 1087, 15, 3.45, 'https://openweathermap.org/img/wn/04d@2x.png'),
(89, 'Amsterdam', '2026-05-03', 'Sunday', 'clear', 23.5, 83, 1087, 15, 3.45, 'https://openweathermap.org/img/wn/01d@2x.png'),
(90, 'Amsterdam', '2026-05-04', 'Monday', 'raining', 23.5, 83, 1087, 15, 3.45, 'https://openweathermap.org/img/wn/10d@2x.png'),
(91, 'Amsterdam', '2026-05-05', 'Tuesday', 'Clear', 23.5, 83, 1087, 15, 3.45, 'https://openweathermap.org/img/wn/01d@2x.png'),
(92, 'Amsterdam', '2026-05-06', 'Wednesday', 'Clear', 23.5, 83, 1087, 15, 3.45, 'https://openweathermap.org/img/wn/01d@2x.png'),
(182, 'amsterdam', '2026-05-08', 'Friday', 'Clear', 10.66, 71, 1017, 90, 3.6, 'https://openweathermap.org/img/wn/01n@2x.png');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `weather_data`
--
ALTER TABLE `weather_data`
  ADD PRIMARY KEY (`Id`),
  ADD UNIQUE KEY `unique_city_date` (`DATE_`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `weather_data`
--
ALTER TABLE `weather_data`
  MODIFY `Id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=196;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
