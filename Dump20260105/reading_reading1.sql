-- MySQL dump 10.13  Distrib 8.0.42, for Win64 (x86_64)
--
-- Host: localhost    Database: reading
-- ------------------------------------------------------
-- Server version	8.0.42

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `reading1`
--

DROP TABLE IF EXISTS `reading1`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `reading1` (
  `ID` int DEFAULT NULL,
  `paragraph` mediumtext,
  `question` mediumtext,
  `answer` mediumtext,
  `correct` mediumtext,
  `highlight` mediumtext
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reading1`
--

LOCK TABLES `reading1` WRITE;
/*!40000 ALTER TABLE `reading1` DISABLE KEYS */;
INSERT INTO `reading1` VALUES (99,'Meet Alex. Alex has a lovely pet cat named Whiskers. Whiskers is a cute and fluffy cat with black and white fur. Every day, Alex and Whiskers play together. They like to play with a small ball and a string. Whiskers also enjoys sleeping on Alex\'s bed. Alex takes good care of Whiskers by giving him food and water. Whiskers is Alex\'s best friend.','Who is Alex\'s best friend?* What color is Whiskers?* What do Alex and Whiskers play with?* Where does Whiskers like to sleep?* How does Alex take care of Whiskers?','A) Whiskers; B) Ball; C) Bed* A) Black and white; B) Brown; C) Gray* A) Computer; B) Ball and string; C) Books* A) Kitchen; B) Bed; C) Garden* A) Playing games; B) Giving food and water; C) Watching TV','a*a*b*b*b','Whiskers is Alex\'s best friend.*Whiskers is a cute and fluffy cat with black and white fur.*They like to play with a small ball and a string.*Whiskers also enjoys sleeping on Alex\'s bed.*Alex takes good care of Whiskers by giving him food and water.'),(98,'The field of bioethics stands at the forefront of medical and scientific advancements, addressing the ethical implications of groundbreaking discoveries. From genetic editing to organ transplants, navigating the bioethics frontier requires a delicate balance between pushing scientific boundaries and respecting moral values. As researchers explore new frontiers, the ethical considerations surrounding human experimentation, consent, and the potential for unforeseen consequences become paramount. The bioethics community plays a crucial role in establishing guidelines that ensure responsible and ethical practices, safeguarding the well-being of individuals and the integrity of scientific progress.','What does the field of bioethics address?* What requires a delicate balance according to the text?* What ethical considerations become paramount as researchers explore new frontiers?* What does the bioethics community play a crucial role in establishing?* What is the primary theme of the text?','A) Musical compositions; B) Ethical implications of groundbreaking discoveries in medical and scientific advancements; C) Historical events* A) Ignoring scientific progress; B) Navigating the bioethics frontier; C) Limiting genetic editing* A) Ignoring unforeseen consequences; B) Human experimentation, consent, and potential for unforeseen consequences; C) Bypassing moral values* A) Irresponsible practices; B) Guidelines ensuring responsible and ethical practices; C) Ignoring scientific progress* A) Musical compositions; B) Navigating the bioethics frontier and ethical considerations in medical and scientific advancements; C) Historical events','b*b*b*b*b','The field of bioethics stands at the forefront of medical and scientific advancements, addressing the ethical implications of groundbreaking discoveries.*navigating the bioethics frontier requires a delicate balance between pushing scientific boundaries and respecting moral values.*the ethical considerations surrounding human experimentation, consent, and the potential for unforeseen consequences become paramount.*The bioethics community plays a crucial role in establishing guidelines that ensure responsible and ethical practices, safeguarding the well-being of individuals and the integrity of scientific progress.*From genetic editing to organ transplants, navigating the bioethics frontier requires a delicate balance between pushing scientific boundaries and respecting moral values. As researchers explore new frontiers, the ethical considerations surrounding human experimentation, consent, and the potential for unforeseen consequences become paramount.'),(97,'The Adventure Travel Club, known for organizing thrilling experiences, recently embarked on a journey to a remote mountain range. Members hiked through dense forests, crossed cascading streams, and camped under a sky filled with stars. The club\'s mission is to connect adventure enthusiasts and provide them with unforgettable experiences. During the trip, participants not only challenged their physical limits but also formed lasting bonds with like-minded individuals. The Adventure Travel Club continues to inspire its members to explore the wonders of the world.','What does the Adventure Travel Club organize?* Where did members recently explore?* What did members do during the trip?* What kind of enthusiasts does the club aim to connect?* What does the club aim to provide its members with?','A) Book readings; B) Cooking classes; C) Adventure trips* A) A shopping mall; B) A remote mountain range; C) A city park* A) Watch TV; B) Hike through dense forests; C) Attend a music concert* A) Cooking enthusiasts; B) Adventure enthusiasts; C) Movie enthusiasts* A) Unforgettable experiences; B) Forgettable experiences; C) Ordinary experiences','c*b*b*b*a','The Adventure Travel Club, known for organizing thrilling experiences*recently embarked on a journey to a remote mountain range.*Members hiked through dense forests, crossed cascading streams, and camped under a sky filled with stars.*The club\'s mission is to connect adventure enthusiasts*provide them with unforgettable experiences.'),(96,'Meet Sarah. Sarah loves the color blue. Her room has bright blue walls, and she has a cozy blue bedspread. Sarah\'s favorite shirt is also blue, and she wears it to school every Friday. Even her school bag is blue. Blue is a calming and beautiful color that makes Sarah happy.','Who loves the color blue?* What color are Sarah\'s room walls?* What is Sarah\'s favorite shirt color?* What does Sarah wear to school every Friday?* How does Sarah feel about the color blue?','A) Sarah; B) Blue; C) Mom* A) Red; B) Blue; C) Green* A) Red; B) Blue; C) Green* A) Blue shirt; B) Red shirt; C) Green shirt* A) Sad; B) Happy; C) Angry','a*b*b*a*b','Sarah loves the color blue.*Her room has bright blue walls*Sarah\'s favorite shirt is also blue*and she wears it to school every Friday*Blue is a calming and beautiful color that makes Sarah happy');
/*!40000 ALTER TABLE `reading1` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-01-05 20:24:05
