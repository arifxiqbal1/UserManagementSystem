package com.SpringBootProject.Service;

import com.SpringBootProject.DTO.UserRequest;
import com.SpringBootProject.DTO.UserResponse;
import com.SpringBootProject.Entity.User;
import com.SpringBootProject.Exception.EmailAlreadyExistException;
import com.SpringBootProject.Exception.UserNotFoundException;
import com.SpringBootProject.Repository.UserRepository;
import org.apache.catalina.connector.Response;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class UserService {

    private final UserRepository repo;

    public  UserService(UserRepository repo) {
        this.repo = repo;
    }

    private UserResponse mapToResponse(User user) {
        UserResponse response = new UserResponse();
        response.setId(user.getId());
        response.setName(user.getName());
        response.setEmail(user.getEmail());
        return response;
    }

    //get all users
    public List<UserResponse> getAllUsers() {
        return repo.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // get user by id

    // GET BY ID
    public UserResponse getUserById(int id) {
        User user = repo.findById(id)
                .orElseThrow(() ->
                        new UserNotFoundException("User not found with id: " + id));
        return mapToResponse(user);
    }


    // upload data

    public UserResponse addUser(UserRequest request){
        if(repo.existsByEmail(request.getEmail())){
            throw new EmailAlreadyExistException("User already Exist with this email" + request.getEmail());
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());

        User saved = repo.save(user);
        return mapToResponse(saved);
    }

    //update userDetails

    public UserResponse updateUser(int id, UserRequest request){
        User user = repo.findById(id).orElseThrow (
                () -> new UserNotFoundException("User not available with id" + id)
        );

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        User updated = repo.save(user);

        return mapToResponse(updated);

    }

    //delete

    public void deleteData(int id){
        User user = repo.findById(id).orElseThrow(
                () -> new UserNotFoundException("user doesn't exist")
        );
        repo.deleteById(id);
    }

}
