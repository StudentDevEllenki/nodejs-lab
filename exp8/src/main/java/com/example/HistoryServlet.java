package com.example;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import java.io.*;
import java.util.*;

@WebServlet("/history")
public class HistoryServlet extends HttpServlet {

  // Shows the user's name and purchase history
  protected void doGet(HttpServletRequest req, HttpServletResponse res) throws IOException {
    res.setContentType("text/html");
    PrintWriter out = res.getWriter();

    // Read the name from the cookie
    String user = "Guest";
    if (req.getCookies() != null)
      for (Cookie c : req.getCookies())
        if (c.getName().equals("user")) user = c.getValue();

    out.println("<h2>Welcome " + user + "</h2>");
    out.println("<form method='post'>");
    out.println("Name: <input name='user' value='" + user + "'>");
    out.println("Item: <select name='item'><option>Laptop<option>Keyboard<option>Mouse</select>");
    out.println("<button>Buy</button></form>");

    // Read the history from the session
    HttpSession session = req.getSession();
    out.println("<h3>Transaction history</h3>");
    if (session.getAttribute("history") == null) out.println("<p>No purchases yet</p>");
    else out.println("<p>" + session.getAttribute("history") + "</p>");
    out.println("<p>Session ID: " + session.getId() + "</p>");
  }

  // Runs when the user clicks Buy
  protected void doPost(HttpServletRequest req, HttpServletResponse res) throws IOException {
    // Save the name in a cookie for one day (letters only)
    String user = req.getParameter("user").replaceAll("[^A-Za-z]", "");
    Cookie cookie = new Cookie("user", user);
    cookie.setMaxAge(24 * 60 * 60);
    res.addCookie(cookie);

    // Add the item to the history in the session
    HttpSession session = req.getSession();
    ArrayList<String> history = (ArrayList<String>) session.getAttribute("history");
    if (history == null) history = new ArrayList<>();
    history.add(req.getParameter("item").replaceAll("[^A-Za-z]", ""));
    session.setAttribute("history", history);

    res.sendRedirect("history");
  }
}
