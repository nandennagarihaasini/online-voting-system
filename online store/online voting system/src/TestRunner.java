import exception.InvalidUserException;
import exception.UserAlreadyVotedException;
import service.LoginService;
import service.VotingService;

public class TestRunner {
    public static void main(String[] args) {
        System.out.println("===========================================");
        System.out.println("RUNNING AUTOMATED SYSTEM VERIFICATION TESTS");
        System.out.println("===========================================");

        LoginService loginService = new LoginService();
        VotingService votingService = new VotingService();

        int passed = 0;
        int failed = 0;

        // Test 1: New User Registration
        boolean reg1 = loginService.register("S101", "Alice", "pass123");
        if (reg1) {
            System.out.println("[PASS] Test 1: New user registration succeeded.");
            passed++;
        } else {
            System.out.println("[FAIL] Test 1: New user registration failed.");
            failed++;
        }

        // Test 2: Duplicate User Registration
        boolean reg2 = loginService.register("S101", "Alice Duplicate", "pass123");
        if (!reg2) {
            System.out.println("[PASS] Test 2: Duplicate registration blocked as expected.");
            passed++;
        } else {
            System.out.println("[FAIL] Test 2: Duplicate registration was allowed.");
            failed++;
        }

        // Test 3: Valid Login
        try {
            loginService.login("S101", "pass123");
            System.out.println("[PASS] Test 3: Valid user login succeeded.");
            passed++;
        } catch (InvalidUserException e) {
            System.out.println("[FAIL] Test 3: Valid login failed with exception: " + e.getMessage());
            failed++;
        }

        // Test 4: Wrong Password Login
        try {
            loginService.login("S101", "wrongpass");
            System.out.println("[FAIL] Test 4: Login with wrong password succeeded incorrectly.");
            failed++;
        } catch (InvalidUserException e) {
            System.out.println("[PASS] Test 4: Wrong password correctly threw InvalidUserException.");
            passed++;
        }

        // Test 5: Non-existent User Login
        try {
            loginService.login("S999", "pass123");
            System.out.println("[FAIL] Test 5: Login with invalid student ID succeeded incorrectly.");
            failed++;
        } catch (InvalidUserException e) {
            System.out.println("[PASS] Test 5: Invalid student ID correctly threw InvalidUserException.");
            passed++;
        }

        // Register more test users
        loginService.register("S102", "Bob", "pass123");
        loginService.register("S103", "Charlie", "pass123");

        // Test 6: Single Vote Success
        try {
            votingService.castVote("S101", 1); // Vote for Rahul
            System.out.println("[PASS] Test 6: Single vote for candidate 1 (Rahul) succeeded.");
            passed++;
        } catch (Exception e) {
            System.out.println("[FAIL] Test 6: Single vote failed with exception: " + e.getMessage());
            failed++;
        }

        // Test 7: Duplicate Vote (Vote Twice)
        try {
            votingService.castVote("S101", 2); // Vote again for Sneha
            System.out.println("[FAIL] Test 7: Duplicate voting allowed incorrectly.");
            failed++;
        } catch (UserAlreadyVotedException e) {
            System.out.println("[PASS] Test 7: Duplicate voting correctly threw UserAlreadyVotedException.");
            passed++;
        } catch (Exception e) {
            System.out.println("[FAIL] Test 7: Threw wrong exception: " + e.getMessage());
            failed++;
        }

        // Test 8: Invalid Candidate Vote
        try {
            votingService.castVote("S102", 99); // Invalid candidate ID
            System.out.println("[FAIL] Test 8: Voting for invalid candidate succeeded incorrectly.");
            failed++;
        } catch (IllegalArgumentException e) {
            System.out.println("[PASS] Test 8: Voting for invalid candidate correctly threw IllegalArgumentException.");
            passed++;
        } catch (Exception e) {
            System.out.println("[FAIL] Test 8: Unexpected exception: " + e.getMessage());
            failed++;
        }

        // Test 9: Voting to test winner determination
        try {
            votingService.castVote("S102", 3); // Vote for Arjun
            votingService.castVote("S103", 3); // Vote for Arjun
            System.out.println("[PASS] Test 9: Additional votes recorded.");
            passed++;
        } catch (Exception e) {
            System.out.println("[FAIL] Test 9: Additional votes failed.");
            failed++;
        }

        System.out.println("\n--- Displaying Results ---");
        votingService.displayResults();

        System.out.println("===========================================");
        System.out.println("TEST SUMMARY: Passed " + passed + " / " + (passed + failed) + " tests.");
        System.out.println("===========================================");
    }
}
