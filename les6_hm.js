const http = require('http');
const PORT = 3000;

const server = http.createServer((request, response) => {
  response.setHeader('Content-Type', 'text/html; charset=utf-8' );
  // для этого запроса пишем ответ text/html 
  if(request.url === '/') {
    response.statusCode = 200;
    response.write(`
      <h1>Ярослав</h1>
      <a href='/contact'>Контакты</a>`);
      response.end();
  } else if(request.url === '/contact') {
    //  теперь отдельно для этого запроса пишем ответ text/html 
    response.setHeader('Content-Type', 'text/html; charset=utf-8' );
    response.statusCode = 200;
    response.write(`
      <p>Мой email: email@gmail.com</p>
      <a href='/'>Домой</a>`);
      response.end();
  } else if(request.url === '/api/info') {
    // и тут тоже отдельно пишем
    response.setHeader('Content-Type', 'application/json; charset=utf-8' );
    response.statusCode = 200;
    const info = {
      serverName: 'MyPc',
      version: '1.0.0',
      status: 'working'
    };
    // преврщаение info в строку с помощью JSON.stringify
    response.write(JSON.stringify(info));
    response.end();
  } else  {
    response.setHeader('Content-Type', 'text/html; charset=utf-8' );
    response.statusCode = 404;
    response.write(`<img src='https://seosaitov.ru/source/files/chto-takoe-oshibka-404.jpg'>`);
    response.end();
  }

  
  
  

});


server.listen(PORT);

console.log('Сервер успешно запущен');