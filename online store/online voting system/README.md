# Online Voting System (Core Java)

A console-based Online Voting System implemented in Core Java using Object-Oriented Programming (OOP) concepts and Java Collections Framework.

## 📁 Project Structure

```text
Online_Voting_System/
├── src/
│   ├── model/
│   │   ├── User.java
│   │   └── Candidate.java
│   ├── service/
│   │   ├── LoginService.java
│   │   └── VotingService.java
│   ├── exception/
│   │   ├── UserAlreadyVotedException.java
│   │   └── InvalidUserException.java
│   ├── util/
│   │   └── VotingUtils.java
│   ├── Main.java          (Interactive Application Entry Point)
│   └── TestRunner.java    (Automated Test Suite)
└── bin/                   (Compiled Java Bytecode)
```

## 🚀 How to Run

### Method 1: Run Interactive Console Application
Open terminal in this directory and execute:
```bash
java -cp bin Main
```

### Method 2: Run Automated Verification Tests
```bash
java -cp bin TestRunner
```

### Method 3: Compile from Source Code
```bash
javac -d bin -sourcepath src src/model/*.java src/exception/*.java src/service/*.java src/util/*.java src/Main.java src/TestRunner.java
```

## ✨ Key Features
- **User Registration & Authentication**: Student ID validation & duplicate account prevention (`HashMap<String, User>`).
- **Candidate List Preloading**: Preconfigured candidates (`Rahul`, `Sneha`, `Arjun`, `Priya`, `Karthik`).
- **Single Vote Enforcement**: Duplicate voting prevention using custom `UserAlreadyVotedException`.
- **Results Engine**: Calculates maximum votes and resolves ties between winning candidates.
