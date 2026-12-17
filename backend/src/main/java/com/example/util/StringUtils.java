package com.example.util;

import java.util.Scanner;

public class StringUtils {

    public static void main(String[] args) {

        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter expression (e.g. 4+5): ");
        String input = scanner.nextLine().trim();

        String[] parts = input.split("");

        System.out.println(parts[0]);
        System.out.println(parts[1]);
        System.out.println(parts[2]);

        if (parts.length != 3) {
            System.out.println("Invalid input");
            throw new IllegalArgumentException("Invalid Expression");
        }

        int result;
        int a = Integer.parseInt(parts[0]);
        String operation = parts[1];
        int b = Integer.parseInt(parts[2]);

        switch (operation) {
            case "+":
                result = a + b;
                break;
            case "-":
                result = a - b;
                break;
            case "*":
                result = a * b;
                break;
            case "/":
                if (b == 0)
                    throw new ArithmeticException("Division by zero");
                result = a / b;
                break;
            default:
                throw new IllegalArgumentException("Invalid Operation");
        }

        System.out.println(result);
    }
}
