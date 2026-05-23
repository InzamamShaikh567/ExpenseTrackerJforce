package com.example.expensetracker.expensetrackerbackend.controller;

import com.example.expensetracker.expensetrackerbackend.entity.Expense;
import com.example.expensetracker.expensetrackerbackend.service.ExpenseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.*;

@RestController
@RequestMapping("/api/expenses")
@RequiredArgsConstructor
public class ExpenseController {

    private final ExpenseService expenseService;

    @GetMapping
    public ResponseEntity<?> getExpenses(@RequestParam(name = "user_id", required = false) Long userId) {
        if (userId == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "userId is required"));
        }
        List<Expense> expenses = expenseService.getExpensesByUserId(userId);
        return ResponseEntity.ok(formatExpenses(expenses));
    }

    @PostMapping
    public ResponseEntity<?> createExpense(@RequestBody Map<String, Object> body) {
        try {
            Long userId = Long.valueOf(body.get("user_id").toString());
            Expense expense = expenseService.createExpense(
                    body.get("name").toString(),
                    Double.valueOf(body.get("amount").toString()),
                    LocalDate.parse(body.get("date").toString(), DateTimeFormatter.ISO_LOCAL_DATE),
                    body.getOrDefault("description", "").toString(),
                    userId
            );
            return ResponseEntity.ok(Map.of("message", "Expense created", "id", expense.getId()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateExpense(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        try {
            Long userId = body.get("userId") != null
                    ? Long.valueOf(body.get("userId").toString())
                    : Long.valueOf(body.get("user_id").toString());
            Expense expense = expenseService.updateExpense(
                    id,
                    body.get("name").toString(),
                    Double.valueOf(body.get("amount").toString()),
                    LocalDate.parse(body.get("date").toString(), DateTimeFormatter.ISO_LOCAL_DATE),
                    body.getOrDefault("description", "").toString(),
                    userId
            );
            return ResponseEntity.ok(Map.of("message", "Expense updated"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteExpense(@PathVariable Long id, @RequestParam(required = false) Long userId) {
        try {
            if (userId == null) {
                return ResponseEntity.badRequest().body(Map.of("error", "userId is required"));
            }
            expenseService.deleteExpense(id, userId);
            return ResponseEntity.ok(Map.of("message", "Expense deleted"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    private List<Map<String, Object>> formatExpenses(List<Expense> expenses) {
        List<Map<String, Object>> result = new ArrayList<>();
        for (Expense e : expenses) {
            Map<String, Object> map = new LinkedHashMap<>();
            map.put("id", e.getId());
            map.put("name", e.getName());
            map.put("amount", e.getAmount());
            map.put("date", e.getDate().toString());
            map.put("description", e.getDescription());
            map.put("user_id", e.getUser().getId());
            result.add(map);
        }
        return result;
    }
}
