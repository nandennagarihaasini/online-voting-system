package exception;

public class UserAlreadyVotedException extends Exception {
    public UserAlreadyVotedException(String message) {
        super(message);
    }
}
