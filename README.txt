PROJECT: Professional Portfolio (HTML/CSS/JS)

Files included:
- index.html
- service-request.html
- projects/ (project1.html, project2.html)
- style.css
- script.js
- assets/ (hero-bg.png, myphoto.png, project1.png, project2.png)

HOW TO SETUP EMAIL SENDING (EmailJS)
1. Create a free account at https://www.emailjs.com/
2. In EmailJS dashboard:
   - Add an email service (Gmail, SMTP, etc.) and note the SERVICE ID.
   - Create an email template and note the TEMPLATE ID.
   - In Account -> API Keys, copy your PUBLIC KEY.
3. Edit "script.js" and replace:
   - YOUR_PUBLIC_KEY with your EmailJS public key
   - YOUR_SERVICE_ID with your service ID
   - YOUR_TEMPLATE_ID with your template ID
4. Customize the EmailJS template to use fields: from_name, reply_to, message, service_name (if needed).
5. Upload the project to any static host (GitHub Pages, Netlify, Vercel) or open index.html locally.

Notes:
- The project uses plain HTML/CSS/JS so you can easily edit.
- Replace the placeholder images in /assets with your real photos and screenshots.
- If you prefer another service (Formspree, Getform), you can wire the forms to those instead.

Enjoy — edit and customize as you like!
