# Node JS / React JS / Django Lab: Experiments 1 to 14

Each experiment is in its own folder.

## Before you start

| Install | Needed for |
| --- | --- |
| Chrome | All web pages |
| Node.js 22 or later | Exp 9 to 14 |
| MySQL | Exp 5, 7, 10, 11, 12 |
| JDK 17 or later | Exp 5, 7, 8 |
| Maven and Tomcat 10.1 or later | Exp 7, 8 |
| Postman | Exp 10, 11 |

**Database:** run these files in MySQL once, in this order:

1. `exp5/setup.sql`
2. `exp7/setup.sql`
3. `exp11/setup.sql`

**MySQL password:** the code uses `root` as the username and password. If yours is different, change it in `exp5/StudentCRUD.java`, `exp7/src/main/java/com/example/StudentServlet.java`, `exp10/server.js` and `exp11/server.js`.

**Weather key:** put your OpenWeather key in `exp4/app.js` and `exp13/src/weatherService.js`. Do not upload your real key to GitHub.

## How to run

| Exp | Topic | How to run |
| --- | --- | --- |
| 1 | Shopping cart with CSS3 | Open `exp1/register.html` in Chrome |
| 2 | Shopping cart with Bootstrap | Open `exp2/register.html` in Chrome |
| 3 | Client-side validation | Open `exp3/register.html` (Exp 1 pages) or `exp3/bootstrap/register.html` (Exp 2 pages) |
| 4 | ES6 and weather graph | Add your key, then open `exp4/index.html` |
| 5 | Java database CRUD | See below |
| 6 | Bookstore XML | Check `bookstore.xml` in an XML validator, once with the DTD and once with the XSD |
| 7 | Servlet controller | See below |
| 8 | Cookies and HTTP session | See below |
| 9 | Custom server | In `exp9`: `node server.js`, then open http://localhost:5000 |
| 10 | Express CRUD | In `exp10`: `npm install`, then `node server.js`. Test in Postman at http://localhost:3000/students |
| 11 | JWT | Stop Exp 10 first. In `exp11`: `npm install`, then `node server.js` |
| 12 | React student app | Keep Exp 11 running. In `exp12`: `npm install`, then `npm run dev` |
| 13 | React weather charts | Add your key. In `exp13`: `npm install`, then `npm run dev` |
| 14 | React TODO app | In `exp14`: `npm install`, then `npm run dev`. Open http://localhost:5173/todo-app/ |

### Experiment 5

Copy the MySQL Connector/J `.jar` file into `exp5`. Then run these in `exp5`, with your `.jar` file name:

```bash
javac StudentCRUD.java
java -cp ".;mysql-connector-j-9.0.0.jar" StudentCRUD
```

On Mac or Linux, use `:` instead of `;`.

### Experiments 7 and 8

1. In the experiment folder, run `mvn package`.
2. Copy the `.war` file from the `target` folder to Tomcat's `webapps` folder, and start Tomcat.
3. Open the page:
   - Exp 7: http://localhost:8080/shop-servlet/register.html
   - Exp 8: http://localhost:8080/session-demo/history

### Deploy Experiment 14

GitHub Pages needs this app in its own repository.

1. Copy the `exp14` folder to another place, outside this repository, and name the copy `todo-app`.
2. On GitHub, create an empty public repository named `todo-app`.
3. In the copied folder, create a file named `.gitignore` with these two lines: `node_modules` and `dist`.
4. Run these commands, with your GitHub username:

```bash
npm install
git init -b main
git add .
git commit -m "TODO app"
git remote add origin https://github.com/YOUR-USERNAME/todo-app.git
git push -u origin main
npm run deploy
```

5. Wait a few minutes, then open `https://YOUR-USERNAME.github.io/todo-app/`.
