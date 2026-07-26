package service;

import exception.UserAlreadyVotedException;
import model.Candidate;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class VotingService {
    private HashMap<String, Boolean> votedStatus;
    private HashMap<String, Integer> votes;
    private ArrayList<Candidate> candidates;

    public VotingService() {
        this.votedStatus = new HashMap<>();
        this.votes = new HashMap<>();
        this.candidates = new ArrayList<>();
        initializeCandidates();
    }

    private void initializeCandidates() {
        candidates.add(new Candidate(1, "Rahul", "Computer Science"));
        candidates.add(new Candidate(2, "Sneha", "Electronics"));
        candidates.add(new Candidate(3, "Arjun", "Mechanical"));
        candidates.add(new Candidate(4, "Priya", "Electrical"));
        candidates.add(new Candidate(5, "Karthik", "Information Tech"));

        for (Candidate c : candidates) {
            votes.put(c.getCandidateName(), 0);
        }
    }

    public void displayCandidates() {
        System.out.println("\n-------------------------------------------");
        System.out.println("LIST OF CANDIDATES");
        System.out.println("-------------------------------------------");
        for (Candidate c : candidates) {
            System.out.println(c);
        }
        System.out.println("-------------------------------------------");
    }

    public boolean hasUserVoted(String studentId) {
        return votedStatus.getOrDefault(studentId, false);
    }

    public void castVote(String studentId, int candidateId) throws UserAlreadyVotedException, IllegalArgumentException {
        if (hasUserVoted(studentId)) {
            throw new UserAlreadyVotedException("Voting Failed: Student with ID '" + studentId + "' has already voted!");
        }

        Candidate selectedCandidate = null;
        for (Candidate c : candidates) {
            if (c.getCandidateId() == candidateId) {
                selectedCandidate = c;
                break;
            }
        }

        if (selectedCandidate == null) {
            throw new IllegalArgumentException("Invalid Candidate ID: Candidate does not exist.");
        }

        String name = selectedCandidate.getCandidateName();
        votes.put(name, votes.get(name) + 1);
        votedStatus.put(studentId, true);
        System.out.println("Success! Your vote for " + name + " has been recorded.");
    }

    public void displayResults() {
        System.out.println("\n===========================================");
        System.out.println("ELECTION RESULTS");
        System.out.println("===========================================");
        
        int maxVotes = -1;
        for (Map.Entry<String, Integer> entry : votes.entrySet()) {
            System.out.println(entry.getKey() + " : " + entry.getValue());
            if (entry.getValue() > maxVotes) {
                maxVotes = entry.getValue();
            }
        }

        System.out.println("-------------------------------------------");
        if (maxVotes <= 0) {
            System.out.println("No votes have been cast yet.");
            return;
        }

        List<String> winners = new ArrayList<>();
        for (Map.Entry<String, Integer> entry : votes.entrySet()) {
            if (entry.getValue() == maxVotes) {
                winners.add(entry.getKey());
            }
        }

        if (winners.size() == 1) {
            System.out.println("Winner: " + winners.get(0) + " with " + maxVotes + " vote(s)!");
        } else {
            System.out.println("Tie Between: " + String.join(", ", winners) + " (" + maxVotes + " votes each)");
        }
        System.out.println("===========================================\n");
    }

    public ArrayList<Candidate> getCandidates() {
        return candidates;
    }
}
