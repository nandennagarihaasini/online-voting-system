package model;

public class Candidate {
    private int candidateId;
    private String candidateName;
    private String department;

    public Candidate(int candidateId, String candidateName, String department) {
        this.candidateId = candidateId;
        this.candidateName = candidateName;
        this.department = department;
    }

    public int getCandidateId() {
        return candidateId;
    }

    public void setCandidateId(int candidateId) {
        this.candidateId = candidateId;
    }

    public String getCandidateName() {
        return candidateName;
    }

    public void setCandidateName(String candidateName) {
        this.candidateName = candidateName;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    @Override
    public String toString() {
        return "Candidate ID: " + candidateId +
                " | Name: " + candidateName +
                " | Department: " + department;
    }
}
