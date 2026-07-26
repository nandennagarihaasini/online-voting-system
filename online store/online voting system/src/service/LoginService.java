package service;

import exception.InvalidUserException;
import model.User;

import java.util.HashMap;

public class LoginService {
    private HashMap<String, User> users;

    public LoginService() {
        this.users = new HashMap<>();
    }

    public boolean register(String studentId, String name, String password) {
        if (users.containsKey(studentId)) {
            return false; // User already exists
        }
        User newUser = new User(studentId, name, password);
        users.put(studentId, newUser);
        return true;
    }

    public User login(String studentId, String password) throws InvalidUserException {
        if (!users.containsKey(studentId)) {
            throw new InvalidUserException("Invalid User: Student ID does not exist.");
        }
        User user = users.get(studentId);
        if (!user.getPassword().equals(password)) {
            throw new InvalidUserException("Wrong Password: Authentication failed.");
        }
        return user;
    }

    public HashMap<String, User> getUsers() {
        return users;
    }
}
