
import { CodeFile, StructureNode } from './types';

// --- PHP Code Snippets ---

const DATABASE_PHP_CODE = `
<?php
// config/database.php

$host = 'localhost';
$dbname = 'crud_db';
$username = 'your_mysql_user'; // Recommended: Create a non-root user
$password = 'your_mysql_password';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$dbname;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $username, $password, $options);
} catch (\\PDOException $e) {
    throw new \\PDOException($e->getMessage(), (int)$e->getCode());
}
?>
`;

const HEADER_PHP_CODE = `
<!-- includes/header.php -->
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PHP CRUD Application</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header class="main-header">
            <h1>User Management Dashboard</h1>
        </header>
        <main>
`;

const FOOTER_PHP_CODE = `
<!-- includes/footer.php -->
        </main>
        <footer>
            <p>&copy; <?php echo date("Y"); ?> PHP CRUD App. All rights reserved.</p>
        </footer>
    </div>
</body>
</html>
`;

const INDEX_PHP_CODE = `
<?php
// public/index.php
require_once '../config/database.php';
include_once '../includes/header.php';

$stmt = $pdo->query('SELECT * FROM users ORDER BY name ASC');
$users = $stmt->fetchAll();
?>

<div class="action-bar">
    <h2>All Users</h2>
    <a href="add.php" class="btn btn-add">Add New User</a>
</div>

<table>
    <thead>
        <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
        </tr>
    </thead>
    <tbody>
        <?php if (count($users) > 0): ?>
            <?php foreach ($users as $user): ?>
                <tr>
                    <td><?php echo htmlspecialchars($user['name']); ?></td>
                    <td><?php echo htmlspecialchars($user['email']); ?></td>
                    <td><?php echo htmlspecialchars($user['phone']); ?></td>
                    <td class="actions">
                        <a href="edit.php?id=<?php echo $user['id']; ?>" class="btn btn-edit">Edit</a>
                        <a href="delete.php?id=<?php echo $user['id']; ?>" class="btn btn-delete" onclick="return confirm('Are you sure you want to delete this user?');">Delete</a>
                    </td>
                </tr>
            <?php endforeach; ?>
        <?php else: ?>
            <tr>
                <td colspan="4">No users found.</td>
            </tr>
        <?php endif; ?>
    </tbody>
</table>

<?php include_once '../includes/footer.php'; ?>
`;

const ADD_PHP_CODE = `
<?php
// public/add.php
require_once '../config/database.php';
$name = $email = $phone = '';
$errors = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name']);
    $email = trim($_POST['email']);
    $phone = trim($_POST['phone']);

    if (empty($name)) {
        $errors[] = 'Name is required.';
    }
    if (empty($email)) {
        $errors[] = 'Email is required.';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Invalid email format.';
    }
    if (empty($phone)) {
        $errors[] = 'Phone number is required.';
    }

    if (empty($errors)) {
        $sql = "INSERT INTO users (name, email, phone) VALUES (?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$name, $email, $phone]);
        header("Location: index.php");
        exit;
    }
}

include_once '../includes/header.php';
?>

<h2>Add New User</h2>

<?php if (!empty($errors)): ?>
    <div class="errors">
        <?php foreach ($errors as $error): ?>
            <p><?php echo $error; ?></p>
        <?php endforeach; ?>
    </div>
<?php endif; ?>

<form action="add.php" method="post" class="user-form">
    <div class="form-group">
        <label for="name">Name:</label>
        <input type="text" id="name" name="name" value="<?php echo htmlspecialchars($name); ?>">
    </div>
    <div class="form-group">
        <label for="email">Email:</label>
        <input type="email" id="email" name="email" value="<?php echo htmlspecialchars($email); ?>">
    </div>
    <div class="form-group">
        <label for="phone">Phone:</label>
        <input type="text" id="phone" name="phone" value="<?php echo htmlspecialchars($phone); ?>">
    </div>
    <div class="form-actions">
        <button type="submit" class="btn btn-add">Save User</button>
        <a href="index.php" class="btn btn-cancel">Cancel</a>
    </div>
</form>

<?php include_once '../includes/footer.php'; ?>
`;

const EDIT_PHP_CODE = `
<?php
// public/edit.php
require_once '../config/database.php';
$id = $_GET['id'] ?? null;
if (!$id) {
    header('Location: index.php');
    exit;
}

$stmt = $pdo->prepare('SELECT * FROM users WHERE id = ?');
$stmt->execute([$id]);
$user = $stmt->fetch();

if (!$user) {
    header('Location: index.php');
    exit;
}

$name = $user['name'];
$email = $user['email'];
$phone = $user['phone'];
$errors = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name']);
    $email = trim($_POST['email']);
    $phone = trim($_POST['phone']);

    if (empty($name)) $errors[] = 'Name is required.';
    if (empty($email)) $errors[] = 'Email is required.';
    if (empty($phone)) $errors[] = 'Phone is required.';
    
    if (empty($errors)) {
        $sql = "UPDATE users SET name = ?, email = ?, phone = ? WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$name, $email, $phone, $id]);
        header("Location: index.php");
        exit;
    }
}

include_once '../includes/header.php';
?>

<h2>Edit User</h2>

<?php if (!empty($errors)): ?>
    <div class="errors">
        <?php foreach ($errors as $error): ?>
            <p><?php echo $error; ?></p>
        <?php endforeach; ?>
    </div>
<?php endif; ?>

<form action="edit.php?id=<?php echo $user['id']; ?>" method="post" class="user-form">
    <div class="form-group">
        <label for="name">Name:</label>
        <input type="text" id="name" name="name" value="<?php echo htmlspecialchars($name); ?>">
    </div>
    <div class="form-group">
        <label for="email">Email:</label>
        <input type="email" id="email" name="email" value="<?php echo htmlspecialchars($email); ?>">
    </div>
    <div class="form-group">
        <label for="phone">Phone:</label>
        <input type="text" id="phone" name="phone" value="<?php echo htmlspecialchars($phone); ?>">
    </div>
    <div class="form-actions">
        <button type="submit" class="btn btn-add">Update User</button>
        <a href="index.php" class="btn btn-cancel">Cancel</a>
    </div>
</form>

<?php include_once '../includes/footer.php'; ?>
`;

const DELETE_PHP_CODE = `
<?php
// public/delete.php
require_once '../config/database.php';

$id = $_GET['id'] ?? null;

if (!$id) {
    header('Location: index.php');
    exit;
}

$sql = "DELETE FROM users WHERE id = ?";
$stmt = $pdo->prepare($sql);
$stmt->execute([$id]);

header("Location: index.php");
exit;
?>
`;


// --- CSS Code Snippet ---

const STYLE_CSS_CODE = `
/* public/style.css */
:root {
    --primary-color: #4a90e2; /* Soft Blue */
    --secondary-color: #7ed321; /* Pastel Green */
    --danger-color: #d0021b;
    --light-bg-color: #f8f9fa;
    --text-color: #333;
    --border-color: #dee2e6;
    --hover-bg-color: #e9ecef;
    --box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    --font-family: 'Poppins', sans-serif;
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: var(--font-family);
    background-color: var(--light-bg-color);
    color: var(--text-color);
    line-height: 1.6;
}

.container {
    max-width: 960px;
    margin: 2rem auto;
    padding: 2rem;
    background-color: #fff;
    border-radius: 8px;
    box-shadow: var(--box-shadow);
}

.main-header {
    text-align: center;
    margin-bottom: 2rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--border-color);
}

.main-header h1 {
    color: var(--primary-color);
}

.action-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
}

.btn {
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 5px;
    color: #fff;
    text-decoration: none;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.2s ease-in-out, transform 0.1s ease;
}

.btn:hover {
    transform: translateY(-2px);
}

.btn-add { background-color: var(--primary-color); }
.btn-add:hover { background-color: #357abd; }

.btn-edit { background-color: var(--secondary-color); }
.btn-edit:hover { background-color: #68b317; }

.btn-delete { background-color: var(--danger-color); }
.btn-delete:hover { background-color: #a80215; }

.btn-cancel { background-color: #6c757d; }
.btn-cancel:hover { background-color: #5a6268; }

table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 1rem;
}

table th, table td {
    padding: 1rem;
    text-align: left;
    border-bottom: 1px solid var(--border-color);
}

table th {
    background-color: #f2f2f2;
    font-weight: 600;
}

table tbody tr:hover {
    background-color: var(--hover-bg-color);
}

td.actions {
    display: flex;
    gap: 0.5rem;
}

.user-form {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.form-group {
    display: flex;
    flex-direction: column;
}

.form-group label {
    margin-bottom: 0.5rem;
    font-weight: 500;
}

.form-group input {
    padding: 0.75rem;
    border: 1px solid var(--border-color);
    border-radius: 5px;
    font-size: 1rem;
}

.form-group input:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 0 2px rgba(74, 144, 226, 0.25);
}

.form-actions {
    display: flex;
    gap: 1rem;
    margin-top: 1rem;
}

.errors {
    background-color: #f8d7da;
    color: #721c24;
    padding: 1rem;
    border: 1px solid #f5c6cb;
    border-radius: 5px;
    margin-bottom: 1.5rem;
}

footer {
    text-align: center;
    margin-top: 2rem;
    padding-top: 1rem;
    border-top: 1px solid var(--border-color);
    font-size: 0.9rem;
    color: #6c757d;
}

/* Responsive Design */
@media (max-width: 768px) {
    .container {
        margin: 1rem;
        padding: 1rem;
    }
    .action-bar {
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
    }
    td.actions {
        flex-direction: column;
        align-items: flex-start;
    }
}
`;


// --- SQL Code Snippet ---

const DATABASE_SQL_CODE = `
-- database.sql

-- Create a database (if it doesn't exist)
CREATE DATABASE IF NOT EXISTS crud_db;

-- Use the created database
USE crud_db;

-- Create the 'users' table
CREATE TABLE IF NOT EXISTS users (
    id INT(11) AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- (Optional) Insert some sample data for testing
INSERT INTO users (name, email, phone) VALUES
('Alice Johnson', 'alice.j@example.com', '123-456-7890'),
('Bob Smith', 'bob.smith@example.com', '234-567-8901'),
('Charlie Brown', 'charlie.b@example.com', '345-678-9012');
`;


// --- README.md Content ---

const README_MD_CODE = `
# PHP & MySQL CRUD Application (No Framework)

A simple, modern, and easy-to-deploy CRUD (Create, Read, Update, Delete) web application built with pure PHP and MySQL. It's designed to be deployed on an Ubuntu server and accessed securely via Tailscale.

## Features

- **No Frameworks**: Built with native PHP, HTML, CSS, and MySQL.
- **Modern UI**: Clean and responsive design using Flexbox, Google Fonts, and soft color themes.
- **CRUD Operations**: Full functionality to manage user records (Name, Email, Phone).
- **Secure**: Uses PDO with prepared statements to prevent SQL injection.
- **Easy Deployment**: Includes clear setup instructions for a LAMP stack on Ubuntu.

## Project Structure

\`\`\`
crud-php/
├── config/
│   └── database.php       # Database connection settings
├── public/
│   ├── index.php          # Display all records (Read)
│   ├── add.php            # Add new record (Create)
│   ├── edit.php           # Update existing record (Update)
│   ├── delete.php         # Delete record (Delete)
│   └── style.css          # Page styling
├── includes/
│   ├── header.php         # HTML head and header section
│   └── footer.php         # HTML footer and closing tags
├── database.sql           # SQL schema for the database
└── README.md              # This file
\`\`\`

---

## Deployment on Ubuntu Server with Tailscale

Follow these steps to get the application running on a fresh Ubuntu server.

### Step 1: Install LAMP Stack

First, update your package list and install Apache, MySQL, and PHP.

\`\`\`bash
# Update package index
sudo apt update

# Install Apache, MySQL Server, and PHP with MySQL extension
sudo apt install apache2 mysql-server php libapache2-mod-php php-mysql -y
\`\`\`

### Step 2: Secure MySQL Installation

Run the MySQL security script to set a root password and secure your installation.

\`\`\`bash
sudo mysql_secure_installation
\`\`\`
Follow the prompts. It's recommended to set a strong root password and answer 'Y' (yes) to all subsequent questions.

### Step 3: Create MySQL Database and User

1.  Log in to the MySQL shell as the root user:
    \`\`\`bash
    sudo mysql -u root -p
    \`\`\`

2.  Create the database and a dedicated user for the application. **Do not use the root user for the application.**

    \`\`\`sql
    -- Replace 'your_password' with a strong, unique password
    CREATE DATABASE crud_db;
    CREATE USER 'your_mysql_user'@'localhost' IDENTIFIED BY 'your_password';
    GRANT ALL PRIVILEGES ON crud_db.* TO 'your_mysql_user'@'localhost';
    FLUSH PRIVILEGES;
    EXIT;
    \`\`\`

### Step 4: Import the Database Schema

Import the table structure from the \`database.sql\` file into your new database.

\`\`\`bash
# Run this command from inside the project directory
sudo mysql -u your_mysql_user -p crud_db < database.sql
\`\`\`
You will be prompted for the password you created in the previous step.

### Step 5: Deploy the Application Files

1.  Place the entire \`crud-php\` project directory into Apache's web root.

    \`\`\`bash
    # Assuming your project is in your home directory
    sudo cp -R ~/crud-php /var/www/html/
    \`\`\`

2.  Update the database configuration file with the credentials you created.

    \`\`\`bash
    sudo nano /var/www/html/crud-php/config/database.php
    \`\`\`
    Update the \`$username\` and \`$password\` variables.

3.  Set the correct permissions for the web server to access the files.

    \`\`\`bash
    sudo chown -R www-data:www-data /var/www/html/crud-php
    sudo chmod -R 755 /var/www/html/crud-php
    \`\`\`

### Step 6: Start Apache and Access the App

1.  Ensure Apache is running.

    \`\`\`bash
    sudo systemctl start apache2
    sudo systemctl enable apache2  # Optional: start on boot
    \`\`\`

2.  **Install and configure Tailscale** on both your server and your local machine by following the official Tailscale documentation.

3.  Find your server's Tailscale IP address:

    \`\`\`bash
    tailscale ip -4
    \`\`\`

4.  Open your web browser and navigate to the application using your server's Tailscale IP:

    \`\`\`
    http://<YOUR_TAILSCALE_IP>/crud-php/public/
    \`\`\`

You should now see the user management dashboard!

---

## Basic Security Recommendations

- **Use a Non-Root MySQL User**: As done in the setup, always create a dedicated, non-root user for your application with privileges only for the necessary database.
- **Input Validation**: The application performs basic server-side validation (checking for empty fields). For a production environment, add more robust validation.
- **Output Escaping**: \`htmlspecialchars()\` is used to prevent XSS (Cross-Site Scripting) attacks when displaying user-provided data.
- **Error Reporting**: In a production environment, turn off detailed error reporting to the browser. Modify your \`php.ini\` to log errors to a file instead:
  - \`display_errors = Off\`
  - \`log_errors = On\`
- **Firewall**: Use a firewall (like \`ufw\`) on your server to restrict access to necessary ports (e.g., allow SSH, HTTP, HTTPS). Since you are using Tailscale, you can even block public access to your web server entirely.
`;


// --- Assembling Data Structures ---

export const PHP_FILES: CodeFile[] = [
  { name: 'index.php', path: 'public/index.php', language: 'php', content: INDEX_PHP_CODE },
  { name: 'add.php', path: 'public/add.php', language: 'php', content: ADD_PHP_CODE },
  { name: 'edit.php', path: 'public/edit.php', language: 'php', content: EDIT_PHP_CODE },
  { name: 'delete.php', path: 'public/delete.php', language: 'php', content: DELETE_PHP_CODE },
  { name: 'database.php', path: 'config/database.php', language: 'php', content: DATABASE_PHP_CODE },
  { name: 'header.php', path: 'includes/header.php', language: 'php', content: HEADER_PHP_CODE },
  { name: 'footer.php', path: 'includes/footer.php', language: 'php', content: FOOTER_PHP_CODE },
];

export const SQL_FILE: CodeFile = {
  name: 'database.sql',
  path: 'database.sql',
  language: 'sql',
  content: DATABASE_SQL_CODE,
};

export const CSS_FILE: CodeFile = {
  name: 'style.css',
  path: 'public/style.css',
  language: 'css',
  content: STYLE_CSS_CODE,
};

export const README_FILE: CodeFile = {
  name: 'README.md',
  path: 'README.md',
  language: 'markdown',
  content: README_MD_CODE,
};

export const PROJECT_STRUCTURE_DATA: StructureNode = {
  name: 'crud-php/',
  type: 'folder',
  children: [
    {
      name: 'config/',
      type: 'folder',
      children: [
        { name: 'database.php', type: 'file' }
      ]
    },
    {
      name: 'public/',
      type: 'folder',
      children: [
        { name: 'index.php', type: 'file' },
        { name: 'add.php', type: 'file' },
        { name: 'edit.php', type: 'file' },
        { name: 'delete.php', type: 'file' },
        { name: 'style.css', type: 'file' }
      ]
    },
    {
      name: 'includes/',
      type: 'folder',
      children: [
        { name: 'header.php', type: 'file' },
        { name: 'footer.php', type: 'file' }
      ]
    },
    { name: 'database.sql', type: 'file' },
    { name: 'README.md', type: 'file' },
  ]
};
