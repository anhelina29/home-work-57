// Реалізація HTTP сервера відповідно до завдання, описаного у файлі ASSIGNMENT.md

// Імпортуємо необхідні модулі

import http from 'node:http'
import querystring from 'querystring'

// Створюємо HTTP сервер

const PORT = 3000
const userData = []
const allowedRoutes = {
  '/': ['GET'],
  '/about': ['GET'],
  '/contact': ['GET'],
  '/submit': ['POST'],
}

const server = http.createServer((req, res) => {
  try {
    if (allowedRoutes[req.url] && !allowedRoutes[req.url].includes(req.method)){
      const methodNotAllowed = '<h1>Method Not Allowed</h1>'
      res.statusCode = 405;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Content-Length', Buffer.byteLength(methodNotAllowed));
      res.setHeader('X-Content-Type-Options', 'nosniff');
      return res.end(methodNotAllowed);
    }
    if (req.method === 'GET' && req.url === '/') {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Content-Length', Buffer.byteLength(rootHtmlTemplate));
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.end(rootHtmlTemplate)
      return
    }

    if (req.method === 'GET' && req.url === '/about') {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Content-Length', Buffer.byteLength(aboutHtmlTemplate));
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.end(aboutHtmlTemplate)
      return
    }

    if (req.method === 'GET' && req.url === '/contact') {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Content-Length', Buffer.byteLength(contactHtmlTemplate));
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.end(contactHtmlTemplate)
      return
    }

    if (req.method === 'POST' && req.url === '/submit') {
      let dataJSON = ''

      req.on('data', (chunk) => (dataJSON += chunk))

      req.on('end', () => {
        try {
          const data = querystring.parse(dataJSON)

          if (!data.name || !data.email || data.name.trim() === '' || data.email.trim() === '') {
            const error = '<h1>Invalid form data</h1>'
            res.statusCode = 400;
            res.setHeader('Content-Type', 'text/html; charset=utf-8')
            res.setHeader('Content-Length', Buffer.byteLength(error));
            res.setHeader('X-Content-Type-Options', 'nosniff');
            return res.end(error)
          }
          userData.push(data)

          const submitHtmlTemplate = createHtmlTemplate('Form Submitted', `<h1>Form Submitted</h1>
      <p>Name: ${data.name}</p>
      <p>Email: ${data.email}</p>`)

          res.statusCode = 200;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.setHeader('Content-Length', Buffer.byteLength(submitHtmlTemplate));
          res.setHeader('X-Content-Type-Options', 'nosniff');
          res.end(submitHtmlTemplate)
        }
        catch (err) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.setHeader('Content-Length', Buffer.byteLength(error500Template));
            res.setHeader('X-Content-Type-Options', 'nosniff');
            res.end(error500Template)
        }
      })
      return
    }
    res.statusCode = 404
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Content-Length', Buffer.byteLength(notFoundTemplate));
    res.setHeader('X-Content-Type-Options', 'nosniff');
    return res.end(notFoundTemplate)
}
catch (error) {
  res.statusCode = 500;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Content-Length', Buffer.byteLength(error500Template));
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(error500Template)
  }
})

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})

const createHtmlTemplate = (title, htmlInjection) => {
  return `
  <!DOCTYPE html>
  <html lang="en">
    <head>
    <meta charset="UTF-8">
    <title>${title}</title>
  </head>
    <body>
    ${htmlInjection}
    </body>
  </html>`
}

const rootHtmlTemplate = createHtmlTemplate('Home', '<h1>Home</h1><p>Welcome to the Home Page</p>')
const aboutHtmlTemplate = createHtmlTemplate('About', '<h1>About</h1><p>Learn more about us</p>')
const contactHtmlTemplate = createHtmlTemplate('Contact', '<h1>Contact</h1><p>Get in touch</p>')
const notFoundTemplate = createHtmlTemplate('Page Not Found', '<h1>Page Not Found</h1>')
const error500Template = createHtmlTemplate('Error 500', '<h1>Error 500</h1> <p>Server Error</p>')

// Обов'язково експортувати створений сервер для тестів
export { server };
