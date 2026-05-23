package com.example.expensetracker.expensetrackerbackend.service;

import com.example.expensetracker.expensetrackerbackend.entity.Expense;
import com.example.expensetracker.expensetrackerbackend.entity.User;
import com.example.expensetracker.expensetrackerbackend.repository.ExpenseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final UserService userService;

    public Expense createExpense(String name, Double amount, LocalDate date, String description, Long userId) {
        User user = userService.getUserById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Expense expense = Expense.builder()
                .name(name)
                .amount(amount)
                .date(date)
                .description(description)
                .user(user)
                .build();
        return expenseRepository.save(expense);
    }

    public List<Expense> getExpensesByUserId(Long userId) {
        return expenseRepository.findByUserId(userId);
    }

    public List<Expense> getAllExpenses() {
        return expenseRepository.findAll();
    }

    public Expense updateExpense(Long id, String name, Double amount, LocalDate date, String description, Long userId) {
        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Expense not found"));
        if (!expense.getUser().getId().equals(userId)) {
            User user = userService.getUserById(userId)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            if (!Boolean.TRUE.equals(user.getIsAdmin())) {
                throw new RuntimeException("Unauthorized to update this expense");
            }
        }
        expense.setName(name);
        expense.setAmount(amount);
        expense.setDate(date);
        expense.setDescription(description);
        return expenseRepository.save(expense);
    }

    public void deleteExpense(Long id, Long userId) {
        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Expense not found"));
        if (!expense.getUser().getId().equals(userId)) {
            User user = userService.getUserById(userId)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            if (!Boolean.TRUE.equals(user.getIsAdmin())) {
                throw new RuntimeException("Unauthorized to delete this expense");
            }
        }
        expenseRepository.deleteById(id);
    }

    public void deleteExpensesByUser(Long userId) {
        List<Expense> expenses = expenseRepository.findByUserId(userId);
        expenseRepository.deleteAll(expenses);
    }
}
