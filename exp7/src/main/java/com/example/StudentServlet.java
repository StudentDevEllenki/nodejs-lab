package com.example;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import java.io.*;
import java.sql.*;

@WebServlet("/student")
public class StudentServlet extends HttpServlet {

  Connection connect() throws Exception {
    Class.forName("com.mysql.cj.jdbc.Driver");
    return DriverManager.getConnection("jdbc:mysql://localhost:3306/college", "root", "root");
  }

  // Register and Login forms come here
  protected void doPost(HttpServletRequest req, HttpServletResponse res) throws IOException {
    res.setContentType("text/html");
    PrintWriter out = res.getWriter();
    String action = req.getParameter("action");
    String email = req.getParameter("email");
    String password = req.getParameter("password");

    try (Connection con = connect()) {
      if (action.equals("register")) {
        PreparedStatement ps = con.prepareStatement(
          "INSERT INTO student(name, email, password) VALUES(?, ?, SHA2(?, 256))");
        ps.setString(1, req.getParameter("name"));
        ps.setString(2, email);
        ps.setString(3, password);
        ps.executeUpdate();
        out.println("Registration successful. <a href='login.html'>Login</a>");
      } else {
        PreparedStatement ps = con.prepareStatement(
          "SELECT * FROM student WHERE email = ? AND password = SHA2(?, 256)");
        ps.setString(1, email);
        ps.setString(2, password);
        ResultSet rs = ps.executeQuery();
        if (rs.next()) res.sendRedirect("catalog.html");
        else out.println("Wrong email or password. <a href='login.html'>Try again</a>");
      }
    } catch (Exception e) {
      out.println("Error: " + e.getMessage());
    }
  }

  // Shows all students in the database
  protected void doGet(HttpServletRequest req, HttpServletResponse res) throws IOException {
    res.setContentType("text/plain");
    PrintWriter out = res.getWriter();
    try (Connection con = connect()) {
      ResultSet rs = con.createStatement().executeQuery("SELECT * FROM student");
      while (rs.next())
        out.println(rs.getInt("id") + "  " + rs.getString("name") + "  " + rs.getString("email"));
    } catch (Exception e) {
      out.println("Error: " + e.getMessage());
    }
  }
}
