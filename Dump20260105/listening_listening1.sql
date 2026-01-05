-- MySQL dump 10.13  Distrib 8.0.42, for Win64 (x86_64)
--
-- Host: localhost    Database: listening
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
-- Table structure for table `listening1`
--

DROP TABLE IF EXISTS `listening1`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `listening1` (
  `ID` int DEFAULT NULL,
  `paragraph` mediumtext,
  `question` mediumtext,
  `answer` mediumtext,
  `correct` mediumtext
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `listening1`
--

LOCK TABLES `listening1` WRITE;
/*!40000 ALTER TABLE `listening1` DISABLE KEYS */;
INSERT INTO `listening1` VALUES (99,'I wake up at 7 o\'clock every morning. I eat breakfast and then go to school. In school, I have different classes like math, English, and science. After school, I play with my friends and then do my homework.','What time does the person wake up every morning?* Where does the person go after eating breakfast?* What subjects does the person have in school? *What does the person do after school?* When does the person do homework?','A) 6 o\'clock; B) 7 o\'clock; C) 8 o\'clock* A) School; B) Park; C) Library* A) Math, English, and science; B) History, geography, and art; C) Music, sports, and cooking* A) Play with friends and do homework; B) Watch TV all day; C) Go to bed* A) Before school; B) After school; C) During school','b*a*b*a*b'),(98,'Yesterday, my family and I went on an adventure in the forest. We saw tall trees, colorful birds, and even a deer. We took a long walk on the forest trails and had a picnic by a clear stream. It was a day filled with nature and excitement.','What did the person do yesterday?* What did the person see in the forest?* How did the person describe the walk in the forest?* Where did the person have a picnic?* How was the day described?','A) Went to the beach; B) Had a picnic in the park; C) Went on an adventure in the forest* A) Buildings; B) Tall trees, colorful birds, and a deer; C) Cars* A) Short walk; B) Long walk on forest trails; C) No walk at all* A) By the road; B) By a clear stream; C) In the car* A) Boring; B) Filled with nature and excitement; C) Stressful','c*b*c*b*b'),(97,'Maria loves to spend her afternoons at the local coffee shop, nestled in a quiet corner of the bustling city. She appreciates the cozy atmosphere, with soft jazz playing in the background, and the tantalizing aroma of freshly brewed coffee filling the air. Today, she decided to deviate from her usual routine and try a new pastry on the menu. As she savored the delicious treat, she couldn\'t help but smile at the perfect blend of flavors.','What does Maria enjoy about the coffee shop?* Why did Maria go to the coffee shop today?* What did Maria think of the new pastry?* What did Maria do as she enjoyed the pastry?* How often does Maria visit the coffee shop?','A) The loud music; B) The cozy atmosphere; C) The bright lights* A) To meet a friend; B) To try a new pastry; C) To study for exams* A) She didn\'t like it; B) She thought it was delicious; C) She found it too sweet* A) She started working on her laptop; B) She smiled; C) She left the coffee shop* A) Rarely; B) Occasionally; C) Every afternoon','b*b*b*b*c'),(96,'In a groundbreaking discovery, scientists recently identified a new species of marine life thriving in the darkest depths of the ocean\'s abyss. These previously unknown creatures possess remarkable adaptations, shedding light on the incredible diversity concealed beneath the waves. The researchers, equipped with state-of-the-art submersibles, journeyed to the mysterious depths where sunlight barely penetrates. The discovery has sparked excitement within the scientific community, as it opens up new avenues for understanding life in one of Earth\'s least explored environments.','What did researchers recently discover?* Where was the new species discovered?* What makes this discovery significant?* What do researchers hope to learn from this discovery?* How deep within the ocean was the new species found?','A) A new planet; B) A new species of marine life; C) A medical breakthrough* A) In a rainforest; B) Deep within the ocean\'s abyss; C) In a desert* A) It\'s a new type of medication; B) It provides insights into marine life diversity; C) It\'s a breakthrough in space exploration* A) The best fishing practices; B) More about life in unexplored ocean regions; C) How to cure diseases* A) Near the surface; B) In the middle layers; C) In the abyss','b*b*b*b*c');
/*!40000 ALTER TABLE `listening1` ENABLE KEYS */;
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
