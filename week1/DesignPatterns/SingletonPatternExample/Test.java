package DesignPatterns.SingletonPatternExample;

public class Test {
    public static void main(String[] args) {
        // getting two instances
        Logger logger1 = Logger.getInstance();
        Logger logger2 = Logger.getInstance();

        // both should be the same object
        System.out.println("are both instances same? " + (logger1 == logger2));
        logger1.log("singleton Pattern Working");
    }
}
