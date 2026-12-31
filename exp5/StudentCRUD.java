import java.sql.*;

public class StudentCRUD {
  public static void main(String[] args) throws Exception {
    Connection con = DriverManager.getConnection("jdbc:mysql://localhost:3306/college", "root", "root");
    Statement st = con.createStatement();

    st.executeUpdate("INSERT INTO student(name, email, branch) VALUES('Kiran', 'kiran@example.com', 'CSE')");
    System.out.println("After insert:");
    show(st);

    st.executeUpdate("UPDATE student SET branch = 'AIML' WHERE email = 'kiran@example.com'");
    System.out.println("After update:");
    show(st);

    st.executeUpdate("DELETE FROM student WHERE email = 'kiran@example.com'");
    System.out.println("After delete:");
    show(st);

    con.close();
  }

  static void show(Statement st) throws Exception {
    ResultSet rs = st.executeQuery("SELECT * FROM student");
    while (rs.next())
      System.out.println(rs.getInt("id") + " " + rs.getString("name") + " " + rs.getString("branch"));
  }
}