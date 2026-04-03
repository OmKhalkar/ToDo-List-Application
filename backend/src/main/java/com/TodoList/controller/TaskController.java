package com.TodoList.controller;

import com.TodoList.entity.Task;
import com.TodoList.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    @Autowired
    private TaskRepository taskRepo;

    @GetMapping("/{userId}")
    public List<Task> getTasks(@PathVariable Long userId) {
        return taskRepo.findByUserId(userId);
    }

    @PostMapping
    public Task addTask(@RequestBody Task task){
        return taskRepo.save(task);
    }


    @PutMapping("/{id}")
    public Task updateTask(@PathVariable Long id ,@RequestBody Task task ){
        Task existing = taskRepo.findById(id).get();
        existing.setCompleted(task.isCompleted());

        existing.setTitle(task.getTitle());

        return taskRepo.save(existing);

    }

    @DeleteMapping("/{id}")
    public void deleteTask(@PathVariable Long id){
        taskRepo.deleteById(id);

    }



}
