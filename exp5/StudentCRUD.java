import java.sql.*;
import java.util.Scanner;

public class StudentCRUD {
  public static void main(String[] args) throws Exception {
    Connection con = DriverManager.getConnection("jdbc:mysql://localhost:3306/college", "root", "root");
    Scanner sc = new Scanner(System.in);
    PreparedStatement ps;

    while (true) {
      System.out.println("1.Create 2.Read 3.Update 4.Delete 5.Exit");
      String choice = sc.nextLine();
      try {
        if (choice.equals("1")) {
          System.out.println("Enter name, email and branch, each on a new line:");
          ps = con.prepareStatement("INSERT INTO student(name, email, branch) VALUES(?, ?, ?)");
          ps.setString(1, sc.nextLine());
          ps.setString(2, sc.nextLine());
          ps.setString(3, sc.nextLine());
          System.out.println(ps.executeUpdate() + " row added");
        } else if (choice.equals("2")) {
          ps = con.prepareStatement("SELECT * FROM student");
          ResultSet rs = ps.executeQuery();
          while (rs.next())
            System.out.println(rs.getInt("id") + " " + rs.getString("name") + " " + rs.getString("email") + " " + rs.getString("branch"));
        } else if (choice.equals("3")) {
          System.out.println("Enter new branch and ID, each on a new line:");
          ps = con.prepareStatement("UPDATE student SET branch = ? WHERE id = ?");
          ps.setString(1, sc.nextLine());
          ps.setString(2, sc.nextLine());
          System.out.println(ps.executeUpdate() + " row updated");
        } else if (choice.equals("4")) {
          System.out.println("Enter ID:");
          ps = con.prepareStatement("DELETE FROM student WHERE id = ?");
          ps.setString(1, sc.nextLine());
          System.out.println(ps.executeUpdate() + " row deleted");
        } else if (choice.equals("5")) {
          break;
        }
      } catch (SQLException e) {
        System.out.println("Error: " + e.getMessage());
      }
    }
    con.close();
  }
}
