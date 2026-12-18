package com.example.util;

import java.util.Scanner;

public class PhoneValidator {

    public static void main(String[] args) {

        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter a phone number: ");
        String input = scanner.nextLine().trim();

        if (input.length() > 10)
            throw new IllegalArgumentException("phone number cant be more than 10 digits long");
        if (input.length() < 10)
            throw new IllegalArgumentException("Phone number can't be less than 10 digits long");

        if (!input.matches("\\d{10}"))
            throw new IllegalArgumentException("Phone number must contain only digits");


        char [] chars = input.toCharArray();
        for(char c:chars){
            if (!Character.isDigit(c)) {
                throw new IllegalArgumentException("Phone number must contain only digits");
            }

            /*if(Character.isLetter(c)){
                throw new IllegalArgumentException("Phone number must contain only digits");
            }*/
        }
    }
}
