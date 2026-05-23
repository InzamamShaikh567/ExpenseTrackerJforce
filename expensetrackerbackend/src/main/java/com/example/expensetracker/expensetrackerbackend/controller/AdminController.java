package com.example.expensetracker.expensetrackerbackend.controller;

import com.example.expensetracker.expensetrackerbackend.entity.Expense;
import com.example.expensetracker.expensetrackerbackend.entity.User;
import com.example.expensetracker.expensetrackerbackend.service.ExpenseService;
import com.example.expensetracker.expensetrackerbackend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class AdminController {

    private final UserService userService;
    private final ExpenseService expenseService;

    @GetMapping("/expenses/all")
    public ResponseEntity<?> getAllExpenses() {
        List<Expense> expenses = expenseService.getAllExpenses();
        List<Map<String, Object>> result = new ArrayList<>();
        for (Expense e : expenses) {
            Map<String, Object> map = new LinkedHashMap<>();
            map.put("id", e.getId());
            map.put("name", e.getName());
            map.put("amount", e.getAmount());
            map.put("date", e.getDate().toString());
            map.put("description", e.getDescription());
            map.put("user_id", e.getUser().getId());
            map.put("username", e.getUser().getUsername());
            result.add(map);
        }
        return ResponseEntity.ok(result);
    }

    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers() {
        List<User> users = userService.getAllUsers();
        List<Map<String, Object>> result = new ArrayList<>();
        for (User u : users) {
            Map<String, Object> map = new LinkedHashMap<>();
            map.put("id", u.getId());
            map.put("username", u.getUsername());
            map.put("email", u.getEmail());
            map.put("full_name", u.getFullName());
            map.put("isAdmin", u.getIsAdmin());
            result.add(map);
        }
        return ResponseEntity.ok(result);
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        try {
            expenseService.deleteExpensesByUser(id);
            userService.deleteUser(id);
            return ResponseEntity.ok(Map.of("message", "User and associated expenses deleted"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
