

public class Test {

    public static void main(String[] args) {
        // using pdf factory to create a pdf document
        DocumentFactory factory = new PdfFactory();
        Document document = factory.createDocument();
        document.open();
    }
}
