package DesignPatterns.SingletonPatternExample;

public class Test {
    public static void main(String[] args) {
        Logger logger1 = Logger.getInstance();
        Logger logger2 = Logger.getInstance();

        System.out.println("are both instances same? " + (logger1 == logger2));
        logger1.log("singleton Pattern Working");
    }
}
