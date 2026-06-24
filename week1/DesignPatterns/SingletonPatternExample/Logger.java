// Exercise 1 - Singleton Pattern
package DesignPatterns.SingletonPatternExample;

public class Logger {

    // single instance
    private static Logger instance;

    // private constructor so no one can use new
    private Logger() {}

    // get the instance, create if not exists
    public static Logger getInstance() {
        if (instance == null) {
            instance = new Logger();
        }
        return instance;
    }

    public void log(String message) {
        System.out.println("[LOG] " + message);
    }
}
