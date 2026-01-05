-- MySQL dump 10.13  Distrib 8.0.42, for Win64 (x86_64)
--
-- Host: localhost    Database: uoe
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
-- Table structure for table `uoe1`
--

DROP TABLE IF EXISTS `uoe1`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `uoe1` (
  `ID` int DEFAULT NULL,
  `question` mediumtext,
  `answer` mediumtext,
  `correct` mediumtext
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `uoe1`
--

LOCK TABLES `uoe1` WRITE;
/*!40000 ALTER TABLE `uoe1` DISABLE KEYS */;
INSERT INTO `uoe1` VALUES (99,'When I finished university last year, I started looking __ a job as a journalist.* I never got __ job offers.* I __ to take any type of work while I continued planning my professional future.* I enjoy __ as a waitress.*What __ to do?','A) for; B) at; C) after* A) any; B) a; C) some* A) decide; B) decided; C) did decide* A) work; B) working; C) to work* A) i am going; B) do i going; C) am i going','a*a*b*b*c'),(98,'When __?*They threw a rock __the window and broke the glass.*He didn\'t speak English, __ it was difficult to make him understand what he had to do.* This is the famous wine __ is produced in this region.*I didn\'t see __ strange when I went into the room.','A) did you arrived; B) did you arrive; C) were you arrived* A) through; B) across; C) into* A) although; B) because; C) so* A) where; B) which; C) that it* A) nothing; B) anything; C) something','b*a*c*b*b'),(97,'I __ beans when I was a child, but now I love them.*Hundreds of people __ from an industrial unit.*She __ if we hadn\'t been there to take her to the hospital.* I asked him where __ but he didn\'t answer.*I want __ here until I come back.','A) did not use to like; B) did not use to liking; C) was not used to like* A) were evacuated; B) have evacuated; C) have been evacuated* A) would not survive; B) would not have survived; C) had not survived* A) was Tommy; B) Tommy was; C) did Tommy go* A) you stay; B) that you stay; C) you to stay','a*b*b*b*c'),(96,'Massachusetts is __ of becoming the first state to put a tax on carbon*__ they did when they were together was fight.*Three in ten British dads wish they __ in the delivery room when their child was born.* __ can you find good restaurants in this place.*His apology wasn\'t enough __ him.','A) on the verge; B) about; C) due to* A) All; B) Which; C) That* A) would not be; B) had not been; C) were not* A) Somewhere; B) Everywhere; C) Nowhere* A) so I forgive; B) for me to forgive; C) that I forgave','a*a*b*c*b');
/*!40000 ALTER TABLE `uoe1` ENABLE KEYS */;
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
