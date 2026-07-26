import exception.InvalidUserException;
import exception.UserAlreadyVotedException;
import model.User;
import service.LoginService;
import service.VotingService;

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        LoginService loginService = new LoginService();
        VotingService votingService = new VotingService();
        User loggedInUser = null;

        while (true) {
            System.out.println("============================");
            System.out.println("   ONLINE VOTING SYSTEM");
            System.out.println("============================");
            if (loggedInUser != null) {
                System.out.println(" [ Logged in as: " + loggedInUser.getName() + " (ID: " + loggedInUser.getStudentId() + ") ]");
            }
            System.out.println("1. Register");
            System.out.println("2. Login");
            System.out.println("3. View Candidates");
            System.out.println("4. Vote");
            System.out.println("5. View Results");
            System.out.println("6. Logout / Switch User");
            System.out.println("7. Exit");
            System.out.println("============================");
            System.out.print("Enter your choice: ");

            String input = scanner.nextLine().trim();
            int choice;
            try {
                choice = Integer.parseInt(input);
            } catch (NumberFormatException e) {
                System.out.println("Error: Invalid choice. Please enter a number between 1 and 7.\n");
                continue;
            }

            switch (choice) {
                case 1:
                    System.out.println("\n--- User Registration ---");
                    System.out.print("Enter Student ID: ");
                    String regId = scanner.nextLine().trim();
                    if (regId.isEmpty()) {
                        System.out.println("Error: Student ID cannot be empty.\n");
                        break;
                    }

                    if (loginService.getUsers().containsKey(regId)) {
                        System.out.println("Error: Registration Failed! Student ID already exists.\n");
                        break;
                    }

                    System.out.print("Enter Name: ");
                    String name = scanner.nextLine().trim();
                    System.out.print("Enter Password: ");
                    String password = scanner.nextLine().trim();

                    if (loginService.register(regId, name, password)) {
                        System.out.println("Registration Successful! You can now log in.\n");
                    } else {
                        System.out.println("Error: Registration Failed!\n");
                    }
                    break;

                case 2:
                    System.out.println("\n--- User Login ---");
                    System.out.print("Enter Student ID: ");
                    String loginId = scanner.nextLine().trim();
                    System.out.print("Enter Password: ");
                    String loginPass = scanner.nextLine().trim();

                    try {
                        loggedInUser = loginService.login(loginId, loginPass);
                        System.out.println("Login Successful! Welcome, " + loggedInUser.getName() + ".\n");
                    } catch (InvalidUserException e) {
                        System.out.println("Error: " + e.getMessage() + "\n");
                    }
                    break;

                case 3:
                    votingService.displayCandidates();
                    System.out.println();
                    break;

                case 4:
                    System.out.println("\n--- Vote Module ---");
                    if (loggedInUser == null) {
                        System.out.println("You are not logged in! Please log in first (Option 2) or enter login credentials now.");
                        System.out.print("Do you want to log in now? (y/n): ");
                        String promptChoice = scanner.nextLine().trim().toLowerCase();
                        if (promptChoice.equals("y") || promptChoice.equals("yes")) {
                            System.out.print("Enter Student ID: ");
                            String id = scanner.nextLine().trim();
                            System.out.print("Enter Password: ");
                            String pass = scanner.nextLine().trim();
                            try {
                                loggedInUser = loginService.login(id, pass);
                                System.out.println("Login Successful! Welcome, " + loggedInUser.getName() + ".");
                            } catch (InvalidUserException e) {
                                System.out.println("Error: " + e.getMessage() + "\n");
                                break;
                            }
                        } else {
                            System.out.println("Voting canceled. Please log in before voting.\n");
                            break;
                        }
                    }

                    // Check if already voted
                    if (votingService.hasUserVoted(loggedInUser.getStudentId())) {
                        System.out.println("Error: Student with ID '" + loggedInUser.getStudentId() + "' has already voted!\n");
                        break;
                    }

                    votingService.displayCandidates();
                    System.out.print("Enter Candidate ID to vote for: ");
                    String candInput = scanner.nextLine().trim();
                    try {
                        int candId = Integer.parseInt(candInput);
                        votingService.castVote(loggedInUser.getStudentId(), candId);
                    } catch (NumberFormatException e) {
                        System.out.println("Error: Candidate ID must be a number.\n");
                    } catch (UserAlreadyVotedException | IllegalArgumentException e) {
                        System.out.println("Error: " + e.getMessage() + "\n");
                    }
                    System.out.println();
                    break;

                case 5:
                    votingService.displayResults();
                    break;

                case 6:
                    if (loggedInUser != null) {
                        System.out.println("User " + loggedInUser.getName() + " logged out.\n");
                        loggedInUser = null;
                    } else {
                        System.out.println("No user currently logged in.\n");
                    }
                    break;

                case 7:
                    System.out.println("Thank you for using the Online Voting System. Goodbye!");
                    scanner.close();
                    return;

                default:
                    System.out.println("Error: Invalid Menu Choice. Please enter 1-7.\n");
                    break;
            }
        }
    }
}
