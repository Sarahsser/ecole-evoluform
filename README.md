# 🎓 École ÉvoluForm

A multi-page French-language training school website offering courses in IT, Marketing, and Management — with a dynamic comment system powered by PHP and MySQL.

---

## ✨ Features

- 🏠 Landing page with course overview and comment section
- 💻 3 detailed formation pages (Informatique, Marketing, Management)
- 📚 Each page has 3 course levels: Débutant, Moyenne durée, Perfectionnement
- 🔽 Collapsible sidebar with dropdown navigation
- ➕ "En savoir plus" toggle buttons to expand course details
- 💬 Dynamic comment system (PHP + MySQL)
- 🎁 Animated promotions banner

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | PHP |
| Database | MySQL |
| Icons | Font Awesome 6 |
| Server | Apache (XAMPP) |

---

## 📁 Project Structure

```
ecole-evoluform/
├── images/                         ← all images go here
├── index.html                      ← landing page
├── formation1.html                 ← Informatique courses
├── formation2.html                 ← Marketing courses
├── formation3.html                 ← Management courses
├── styles.css                      ← base styles
├── styles2.css                     ← index page styles
├── formationinfo.css               ← formation pages styles
├── script.js                       ← comment system logic
├── script2.js                      ← promotions + toggle buttons
├── script3.js                      ← sidebar logic
├── load_comments.example.php       ← DB template (rename to load_comments.php)
└── submit_comment.example.php      ← DB template (rename to submit_comment.php)
```

---

## 🗄️ Database Setup

Create a database called `ecole_formation` and run:

```sql
CREATE DATABASE ecole_formation;
USE ecole_formation;

CREATE TABLE comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    comment TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🚀 Running the Project

1. **Clone the repository**
```bash
git clone https://github.com/Sarahsser/ecole-evoluform.git
```

2. **Set up server** — install [XAMPP](https://www.apachefriends.org) and start Apache + MySQL

3. **Place files** in `C:/xampp/htdocs/ecole-evoluform/`

4. **Set up database** — open phpMyAdmin and run the SQL above

5. **Configure PHP files:**
   - Rename `load_comments.example.php` → `load_comments.php`
   - Rename `submit_comment.example.php` → `submit_comment.php`
   - Fill in your MySQL credentials in both files

6. **Open the app** at `http://localhost/ecole-evoluform/index.html`

---

## 🎬 Preview

> Demo video coming soon

---

## 👩‍💻 Author

Made with ☕ as part of a university web development project.

**Sarah** — [@Sarahsser](https://github.com/Sarahsser)
