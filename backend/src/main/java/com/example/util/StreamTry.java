package com.example.util;

import java.util.List;
import java.util.Optional;
import java.util.function.BinaryOperator;
import java.util.stream.Collectors;

public class StreamTry {

    public static void main(String[] args) {
        List<String> names = List.of(
                "Amit", "Raj", "Rahul", "Ravi", "Kishore",
                "Vijay", "Karan", "Shekhar", "Deepak", "Sam"
        );
        BinaryOperator<String> operator = (a, b) -> a + "-" + b;
        //names.stream().filter(StreamTry::filter).forEach(System.out::println);
        // String collect = names.stream().filter(StreamTry::filter).collect(Collectors.joining("-"));
        Optional<String> reduce = names.stream().filter(StreamTry::filter).reduce(operator);
        reduce.ifPresent(System.out::println);

    }

    static boolean filter(String str) {
        return str.length() % 3 == 0 || str.length() % 5 == 0;

    }
}
