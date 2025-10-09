/* === DGC Site Styles === */

/* Reset & Base Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Poppins", "Segoe UI", sans-serif;
}

body {
  background-color: #f9f9f9;
  color: #333;
  line-height: 1.6;
  font-size: 16px;
}

/* Header */
header {
  background: linear-gradient(135deg, #0056b3, #009688);
  color: #fff;
  text-align: center;
  padding: 60px 20px;
}

header img {
  width: 120px;
  height: auto;
  margin-bottom: 15px;
}

header h1 {
  font-size: 2.2rem;
  font-weight: 700;
  letter-spacing: 1px;
}

header p {
  font-size: 1.1rem;
  color: #e0e0e0;
  margin-top: 8px;
}

/* Main Section */
main {
  padding: 40px 20px;
  max-width: 900px;
  margin: auto;
  text-align: center;
}

main h2 {
  font-size: 1.8rem;
  color: #0056b3;
  margin-bottom: 20px;
}

main ul {
  list-style: none;
  margin-top: 10px;
}

main ul li {
  background: #e8f5e9;
  color: #333;
  padding: 12px;
  margin: 10px 0;
  border-left: 5px solid #009688;
  border-radius: 6px;
  font-weight: 500;
  transition: all 0.3s ease;
}

main ul li:hover {
  background: #c8e6c9;
  transform: translateX(5px);
}

/* Footer */
footer {
  background: #222;
  color: #ccc;
  text-align: center;
  padding: 25px 15px;
  font-size: 0.95rem;
  margin-top: 50px;
}

footer a {
  color: #4fc3f7;
  text-decoration: none;
}

footer a:hover {
  text-decoration: underline;
}
