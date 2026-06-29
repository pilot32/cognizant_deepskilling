package DataStructuresAlgorithms.EcommerceSearch;

import java.util.Arrays;
import java.util.Comparator;

public class Main {

    public static void main(String[] args) {
        Product[] products = {
                new Product(101, "Laptop", "Electronics"),
                new Product(102, "Shoes", "Fashion"),
                new Product(103, "Phone", "Electronics"),
                new Product(104, "Watch", "Accessories")
        };

        System.out.println("Linear Search");
        Product result = SearchAlgorithms.linearSearch(products, "Phone");
        if (result != null) {
            System.out.println(result);
        } else {
            System.out.println("Product not found");
        }

        Arrays.sort(products, Comparator.comparing(Product::getProductName, String.CASE_INSENSITIVE_ORDER));

        System.out.println("\nBinary Search");
        result = SearchAlgorithms.binarySearch(products, "Phone");
        if (result != null) {
            System.out.println(result);
        } else {
            System.out.println("Product not found");
        }
    }
}
