-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Server version:               8.4.3 - MySQL Community Server - GPL
-- Server OS:                    Win64
-- HeidiSQL Version:             12.8.0.6908
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- Dumping database structure for nest_react
DROP DATABASE IF EXISTS `nest_react`;
CREATE DATABASE IF NOT EXISTS `nest_react` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `nest_react`;

-- Dumping structure for table nest_react.tasks
DROP TABLE IF EXISTS `tasks`;
CREATE TABLE IF NOT EXISTS `tasks` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `description` text,
  `completed` tinyint NOT NULL DEFAULT '0',
  `priority` enum('low','normal','high') NOT NULL DEFAULT 'normal',
  `userId` int DEFAULT NULL,
  `created_at` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updated_at` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  PRIMARY KEY (`id`),
  KEY `FK_166bd96559cb38595d392f75a35` (`userId`),
  CONSTRAINT `FK_166bd96559cb38595d392f75a35` FOREIGN KEY (`userId`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=55 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table nest_react.tasks: ~34 rows (approximately)
DELETE FROM `tasks`;
INSERT INTO `tasks` (`id`, `title`, `description`, `completed`, `priority`, `userId`, `created_at`, `updated_at`) VALUES
	(1, 'tt', 'tt', 1, 'normal', 1, '2025-10-22 19:16:22.301645', '2025-10-22 19:25:10.703344'),
	(4, 'hell0', '', 0, 'normal', 1, '2025-10-22 19:51:29.652104', '2025-10-22 19:51:29.652104'),
	(5, 'hell 2', '', 0, 'normal', 1, '2025-10-22 19:59:18.730497', '2025-10-22 19:59:18.730497'),
	(6, 'hell 3', '', 0, 'normal', 1, '2025-10-22 19:59:51.788550', '2025-10-22 19:59:51.788550'),
	(7, 'hell 4', '', 0, 'normal', 1, '2025-10-22 20:00:29.216858', '2025-10-22 20:00:29.216858'),
	(25, 'test 03', 'test 01', 0, 'normal', 1, '2025-10-23 14:51:07.076256', '2025-10-23 14:51:07.076256'),
	(26, 'uit', 't', 0, 'normal', 1, '2025-10-23 15:32:14.682680', '2025-10-23 19:36:01.460996'),
	(27, 'test', 't', 0, 'normal', 1, '2025-10-23 15:35:55.870132', '2025-10-23 19:36:03.946080'),
	(28, 'New task', 'New task', 0, 'high', 1, '2025-10-23 16:55:30.637917', '2025-10-23 19:36:06.340078'),
	(29, 'Ne', 'ee', 0, 'high', 1, '2025-10-23 16:55:49.255129', '2025-10-23 19:36:09.340364'),
	(30, 't', 't', 0, 'normal', 1, '2025-10-23 18:16:25.081708', '2025-10-23 19:36:12.387728'),
	(31, '66', '66', 0, 'normal', 1, '2025-10-23 18:16:53.804642', '2025-10-23 19:36:14.420376'),
	(32, 'tt', '', 0, 'high', 1, '2025-10-23 18:26:01.988102', '2025-10-23 19:36:16.811469'),
	(33, 'rrr', 'tr', 0, 'normal', 1, '2025-10-23 18:26:07.555054', '2025-10-23 19:36:19.045866'),
	(34, 'rtrt', 'trtr', 0, 'normal', 1, '2025-10-23 18:26:13.752441', '2025-10-23 19:36:25.886414'),
	(35, 'rtrtr', 'rtrtr', 0, 'normal', 1, '2025-10-23 18:26:20.185896', '2025-10-23 19:36:28.114205'),
	(36, '34', '', 0, 'normal', 1, '2025-10-23 18:26:24.599558', '2025-10-23 19:36:31.174079'),
	(37, 'tyryrt', '', 0, 'normal', 1, '2025-10-23 18:26:26.976509', '2025-10-23 19:36:55.154099'),
	(38, 'rtyrtyr', '', 0, 'normal', 1, '2025-10-23 18:26:29.382367', '2025-10-23 19:36:58.890846'),
	(39, 'tryrty', '', 0, 'normal', 1, '2025-10-23 18:26:31.365254', '2025-10-23 19:37:06.258610'),
	(40, 'gfhfghfgh', 'gfhgfh', 0, 'normal', 1, '2025-10-23 18:26:38.474005', '2025-10-23 19:37:01.642451'),
	(41, 'gfhfghf', 'fghgfhgfh', 0, 'normal', 1, '2025-10-23 18:26:42.230839', '2025-10-23 19:37:02.762231'),
	(42, 'gfgfhgfhgfh', 'ghgfhgfh', 0, 'normal', 1, '2025-10-23 18:26:56.042539', '2025-10-23 19:37:18.561977'),
	(43, 'q', '', 0, 'normal', 1, '2025-10-23 18:27:15.459894', '2025-10-23 19:37:16.706472'),
	(44, 'w', '', 0, 'normal', 1, '2025-10-23 18:27:17.917891', '2025-10-23 19:37:15.282669'),
	(45, 'e', '', 0, 'normal', 1, '2025-10-23 18:27:19.776616', '2025-10-23 19:37:12.859593'),
	(46, 'r', '', 0, 'normal', 1, '2025-10-23 18:27:22.619634', '2025-10-23 19:37:10.251306'),
	(47, 'test', '', 0, 'normal', 1, '2025-10-23 18:45:48.068724', '2025-10-23 19:37:19.948690'),
	(48, 'test 0721', '', 0, 'normal', 1, '2025-10-23 19:21:07.065717', '2025-10-23 19:37:07.595094'),
	(49, 'test 054589', '', 0, 'normal', 1, '2025-10-23 19:23:59.743650', '2025-10-23 19:36:44.771892'),
	(50, 'tt', '', 0, 'normal', 1, '2025-10-23 19:25:38.415504', '2025-10-23 19:36:52.210587'),
	(51, 'ggg', '', 1, 'normal', 1, '2025-10-23 19:28:51.062751', '2025-10-27 15:02:29.000000'),
	(52, 'test 3333', '', 1, 'normal', 1, '2025-10-23 19:35:44.131242', '2025-10-27 15:02:28.000000'),
	(53, 'gg', 'gg', 0, 'high', 1, '2025-10-27 14:46:35.094964', '2025-10-27 15:42:20.000000'),
	(54, 'task 01', 'task 01 description', 1, 'high', 1, '2025-10-27 15:02:04.523867', '2025-10-27 15:02:18.000000');

-- Dumping structure for table nest_react.users
DROP TABLE IF EXISTS `users`;
CREATE TABLE IF NOT EXISTS `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `resetToken` varchar(255) DEFAULT NULL,
  `created_at` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updated_at` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  PRIMARY KEY (`id`),
  UNIQUE KEY `IDX_97672ac88f789774dd47f7c8be` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table nest_react.users: ~1 rows (approximately)
DELETE FROM `users`;
INSERT INTO `users` (`id`, `name`, `email`, `password`, `resetToken`, `created_at`, `updated_at`) VALUES
	(1, 'Monwara Hossain Munni', 'munni@gmail.com', '$2b$10$hDDcCE1P2Oo2Tb.gEoHUW.w8RSN2BoQPLSr9kJ9lb3dXGtcWtVmpO', NULL, '2025-10-22 15:02:03.339509', '2025-10-22 17:24:01.000000');

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
