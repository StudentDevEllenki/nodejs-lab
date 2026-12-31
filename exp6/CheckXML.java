import java.io.File;
import javax.xml.parsers.*;
import javax.xml.transform.stream.StreamSource;
import javax.xml.validation.*;
import org.xml.sax.*;
import org.xml.sax.helpers.DefaultHandler;

public class CheckXML {
  public static void main(String[] args) {
    File xml = new File("bookstore.xml");

    // Check with the DTD
    try {
      SAXParserFactory factory = SAXParserFactory.newInstance();
      factory.setValidating(true);
      factory.newSAXParser().parse(xml, new DefaultHandler() {
        public void error(SAXParseException e) throws SAXException { throw e; }
      });
      System.out.println("DTD check: VALID");
    } catch (Exception e) {
      System.out.println("DTD check: NOT VALID - " + e.getMessage());
    }

    // Check with the XSD
    try {
      SchemaFactory factory = SchemaFactory.newInstance("http://www.w3.org/2001/XMLSchema");
      Schema schema = factory.newSchema(new File("bookstore.xsd"));
      schema.newValidator().validate(new StreamSource(xml));
      System.out.println("XSD check: VALID");
    } catch (Exception e) {
      System.out.println("XSD check: NOT VALID - " + e.getMessage());
    }
  }
}