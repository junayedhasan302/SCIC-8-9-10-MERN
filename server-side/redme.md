- Step 1: Initialize Project
    npm init -y
কী করছি?: একটি নতুন Node.js Project Initialize করছি।
কেন করছি?: এটি package.json তৈরি করে।
কাজ কী?:
package.json-এ থাকবে:
- Project Name
- Version
- Dependencies
- Scripts
- Project Configuration
অর্থাৎ এটি আমাদের Backend Project-এর মূল Configuration File।

- Step 2: Configure package.json
"type": "module"
কী করছি?: Project-কে ES Module Mode-এ সেট করছি।
কেন করছি?: যাতে JavaScript-এ import এবং export ব্যবহার করতে পারি।
উদাহরণ:
```js
import express from "express";
export default app;

```
আগে CommonJS-এ ব্যবহার হতো:
```js
const express = require("express");
```
আমরা এখানে Modern JavaScript Module System ব্যবহার করছি।

- Step 3: Create index.js
কী করছি?: index.js নামে একটি JavaScript File তৈরি করছি।
কেন করছি?: এখান থেকে আমাদের Backend Server-এর কাজ শুরু হবে। এটিকে Entry Point বলা হয়।

- Step 4: Install Express.js
```bash
npm install express
```
কী করছি?: Express.js Install করছি।

কেন করছি?: Node.js দিয়ে সরাসরি Server তৈরি করা যায়, কিন্তু Express ব্যবহার করলে Server ও API তৈরি করা অনেক সহজ হয়।

কোথায় কাজে লাগবে?:
- API তৈরি
- Routing
- Request Handle
- Response পাঠানো
- Middleware ব্যবহার

```js
app.get("/", (req, res) => {
  res.send("Hello World");
});
```
এখানে / Route-এ GET Request এলে Response পাঠাবে।

- Step 5: Write Server Code
```js
import express from "express";
const app = express();
const port = 8000;
app.get("/", (req, res) => {
  res.send("Hello World from PH..");
});
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
```


এবার প্রতিটি লাইন বোঝো:
- Code	                           কাজ
import express	                   Express Import
express()	                       Express Application তৈরি
const port = 8000	               Server-এর Port নির্ধারণ
app.get()	                       GET Route তৈরি
req	                               Client-এর পাঠানো Request
res                	               Client-কে Response পাঠানোর মাধ্যম
res.send()	                       Response পাঠানো
app.listen()	                   Server চালু করা


- সহজ উদাহরণ:
Browser-এ http://localhost:8000 ওপেন করলে / Route কাজ করবে এবং Hello World দেখাবে।


- Step 6: Install Nodemon
```bash
npm install -D nodemon
```
কী করছি?: Nodemon Install করছি।

কেন করছি?: আমরা Backend Code পরিবর্তন করলে যেন বারবার Server বন্ধ করে আবার চালু করতে না হয়। Nodemon স্বয়ংক্রিয়ভাবে Server Restart করে।

এখানে:
- install = Package Install
- -D = Development Dependency
```bash
nodemon index.js
```
এখন Code পরিবর্তন করলেই Nodemon Server Restart করবে।

- Step 7: Install MongoDB Driver
```bash
npm install mongodb
```
কী করছি?: MongoDB Node.js Driver Install করছি।

কেন করছি?: আমাদের Node.js Backend থেকে MongoDB Database-এর সঙ্গে যোগাযোগ করতে হবে।

কোথায় কাজে লাগবে?
- Database Connect
- Data Insert
- Data Read
- Data Update
- Data Delete
এগুলোকে CRUD Operations বলা হয়। MongoDB Atlas হলো Cloud-এ MongoDB Database Host করার একটি Service।

- Step 8: Install dotenv
```bash
npm install dotenv
```